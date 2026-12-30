import { DeviceEventEmitter } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { useCallback, useContext, useState } from 'react';
import { SessionContext } from '@/contexts/SessionContext';
import { firmarRecibo, consultarRecibos } from '@/services/recibos/recibos.service';
import type { GestureResponderEvent } from 'react-native';
import type { Receipt, Stroke } from './Recibos.types';

export function useRecibos() {
  const session = useContext(SessionContext);
  const [items, setItems] = useState<Receipt[]>([]);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [offset, setOffset] = useState(0);
  const [more, setMore] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const token = session?.token;
  const api = session?.apiUrl;
  useFocusEffect(useCallback(() => {
    if (!token || !api) return;
    const controller = new AbortController();
    let active = true;
    const timeout = setTimeout(() => controller.abort(), 15000);
    setBusy(true);
    setItems([]);
    setMore(false);
    setError('');
    consultarRecibos(api, token, offset, refresh, controller.signal).then(result => {
      if (active) {
        setItems(result.recibos.filter(r => r.estado === 'Pendiente de firma'));
        setMore(result.hay_mas);
      }
    }).catch(() => {
      if (active) setError('No se pudieron consultar los recibos. Desliza hacia abajo para reintentar.');
    }).finally(() => {
      clearTimeout(timeout);
      if (active) setBusy(false);
    });
    return () => { active = false; clearTimeout(timeout); controller.abort(); };
  }, [token, api, offset, refresh]));

  const [selected, setSelected] = useState<Receipt | null>(null);
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [saving, setSaving] = useState(false);
  const [warning, setWarning] = useState('');
  const [width, setWidth] = useState(0);
  const [receiver, setReceiver] = useState('');
  const valid = !!receiver.trim() && strokes.some(line => line.length > 1);
  function handleClear() {
    setStrokes([]);
    setWarning('');
  }
  function handleSelect(receipt: Receipt | null) {
    if (saving) return;
    handleClear();
    setReceiver(receipt?.acreedor ?? '');
    setSelected(receipt);
  }
  function handleDraw(event: GestureResponderEvent, start: boolean) {
    if (!width || saving) return;
    const { locationX, locationY } = event.nativeEvent;
    const point: [number, number] = [
      Math.max(0, Math.min(1000, Math.round(locationX * 1000 / width))),
      Math.max(0, Math.min(500, Math.round(locationY * 1000 / width))),
    ];
    setStrokes(lines => {
      if (lines.reduce((n, line) => n + line.length, 0) >= 3000) return lines;
      if (start) return lines.length < 64 ? [...lines, [point]] : lines;
      const last = lines[lines.length - 1];
      if (!last) return lines;
      const prev = last[last.length - 1];
      if (prev[0] === point[0] && prev[1] === point[1]) return lines;
      return [...lines.slice(0, -1), [...last, point]];
    });
  }
  async function handleSave() {
    if (!api || !token || !selected || saving || !valid) return;
    setSaving(true);
    setWarning('');
    try {
      await firmarRecibo(api, token, selected.id, strokes, receiver.trim());
      DeviceEventEmitter.emit('reciboFirmado');
      setItems(list => list.filter(r => r.id !== selected.id));
      if (items.length === 1 && !more && offset > 0) setOffset(offset - 20);
      else if (more) setRefresh(n => n + 1);
      setSelected(null);
      handleClear();
    } catch (e) {
      setWarning(e instanceof Error ? e.message : 'Revisa tu conexion y actualiza los recibos.');
    } finally {
      setSaving(false);
    }
  }
  function handleRefresh() { setOffset(0); setRefresh(n => n + 1); }
  function handlePrevious() { setOffset(offset - 20); }
  function handleNext() { setOffset(offset + 20); }
  return { receiver, setReceiver, selected, strokes, saving, warning, valid, setWidth, handleDraw, handleClear, handleSave, handleSelect, items, busy, error, more, offset, handleRefresh, handlePrevious, handleNext };
}
