import { apiForCompany } from '@/constants/connection';
import { connectionService } from '@/services/connection/connection.service';
import { CONNECTION_STORAGE_KEY as STORAGE_KEY } from '@/services/connection/connection.config';
import { useEffect, useRef, useState } from 'react';
import { storageService } from '@/services/storage/storage.service';
import type { Connection } from '@/services/auth/auth.types';

export function useConnection() {
  const generation = useRef(0);
  const [ready, setReady] = useState(false);
  const [connection, setConnection] = useState<Connection | null>(null);
  const [key, setKey] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const current = generation.current;
    async function handleRestore() {
      try {
        const saved = await storageService.get(STORAGE_KEY);
        if (saved) {
          const value = JSON.parse(saved);
          if (value.clave && apiForCompany(value)) {
            setConnection(value);
            // Recupera el nombre incluso para conexiones guardadas antes de agregar empresa.
            void connectionService.resolve(value.clave).then(async updatedConnection => {
              if (current !== generation.current) return;
              if (updatedConnection.clave !== value.clave) return;
              setConnection(updatedConnection);
              const updated = JSON.stringify(updatedConnection);
              await storageService.set(STORAGE_KEY, updated);
            }).catch(() => { /* Permite continuar con la conexión guardada. */ });
          }
        }
      } catch {
        setError('No fue posible recuperar la conexión. Introduce tu clave nuevamente.');
      } finally { setReady(true); }
    }
    void handleRestore();
  }, []);

  async function handleUnlink() {
    generation.current += 1;
    await storageService.remove(STORAGE_KEY);
    setKey(''); setError(''); setConnection(null);
  }

  async function handleConnect() {
    if (busy || !key.trim()) return;
    setBusy(true);
    setError('');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const value = await connectionService.resolve(key, controller.signal);
      const saved = JSON.stringify(value);
      await storageService.set(STORAGE_KEY, saved);
      setConnection(value);
    } catch (reason) {
      setError(reason instanceof Error && reason.name !== 'AbortError'
        && reason.message !== 'Failed to fetch' ? reason.message
        : 'No fue posible conectar con la API. Revisa tu conexión de red.');
    } finally { clearTimeout(timeout); setBusy(false); }
  }

  return { ready, connection, key, setKey, busy, error, handleConnect, handleUnlink };
}
