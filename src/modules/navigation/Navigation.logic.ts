import { DeviceEventEmitter } from 'react-native';
import { notificationsService } from '@/services/notifications/notifications.service';
import { pushService } from '@/services/notifications/push.service';
import { useContext, useEffect, useEffectEvent, useState } from 'react';
import { SessionContext } from '@/contexts/SessionContext';
import type { Notice } from '@/services/notifications/notifications.types';

export function useNavigation() {
  const session = useContext(SessionContext);
  const [open, setOpen] = useState(false);
  const [logout, setLogout] = useState(false);
  const [items, setItems] = useState<Notice[]>([]);
  const [unread, setUnread] = useState(0);
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function handleNotifications(start = 0) {
    if (!session || busy) return;
    setBusy(true); setError('');
    try {
      const datos = await notificationsService.list(session, start);
      setItems(datos.notificaciones); setUnread(datos.sin_leer);
      setTotal(datos.total); setOffset(start);
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'No fue posible conectar.'); }
    finally { setBusy(false); }
  }
  useEffect(() => { const timer = setTimeout(() => void handleNotifications(), 0); return () => clearTimeout(timer); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const onNotice = useEffectEvent((pressed: boolean) => {
    if (pressed) setOpen(true);
    void handleNotifications();
  });
  useEffect(() => {
    const refresh = () => onNotice(false);
    const timer = setInterval(refresh, 30000);
    const listener = DeviceEventEmitter.addListener('reciboFirmado', refresh);
    return () => { clearInterval(timer); listener.remove(); };
  }, []);
  const token = session?.token;
  const apiUrl = session?.apiUrl;
  useEffect(() => {
    if (token && apiUrl) return pushService.listen({ token, apiUrl }, pressed => onNotice(pressed));
  }, [token, apiUrl]);
  async function handleRead(item: Notice) {
    if (!session || busy || item.leida) return;
    setBusy(true);
    try {
      await notificationsService.markRead(session, item);
      setItems(previous => previous.map(value => value._id === item._id ? { ...value, leida: true } : value));
      setUnread(previous => Math.max(0, previous - 1));
    } catch { setError('No fue posible marcar el aviso.'); }
    finally { setBusy(false); }
  }
  return { session, open, setOpen, logout, setLogout, items, unread, total, offset, busy, error, handleNotifications, handleRead };
}
