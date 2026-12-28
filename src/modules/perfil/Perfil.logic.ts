import { router } from 'expo-router';
import { useContext, useState } from 'react';
import { SessionContext } from '@/contexts/SessionContext';

export function usePerfil() {
  const session = useContext(SessionContext);
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function handleUnlink() {
    if (!session || busy) return;
    setBusy(true);
    try {
      await session.handleUnlink();
      router.replace('/');
    } catch {
      setConfirm(false);
      setError('No fue posible desvincular la empresa. Intenta nuevamente.');
    } finally { setBusy(false); }
  }
  return { session, confirm, setConfirm, busy, error, setError, handleUnlink };
}
