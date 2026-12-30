import { apiForCompany, environment } from '@/constants/connection';
import { pushService } from '@/services/notifications/push.service';
import { authService } from '@/services/auth/auth.service';
import { useEffect, useState } from 'react';
import { storageService } from '@/services/storage/storage.service';
import type { Session } from '@/services/auth/auth.types';
import type { LoginProps } from './Login.types';

export function useLogin({ connection, onUnlink }: Pick<LoginProps, 'connection' | 'onUnlink'>) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [remember, setRemember] = useState(false);
  const [restoring, setRestoring] = useState(true);
  const [session, setSession] = useState<Session | null>(null);
  const apiUrl = apiForCompany(connection);

  const sessionKey = `gekko.session.${environment}.${connection.clave}`;

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    async function handleRestore() {
      try {
        const saved = await storageService.get(sessionKey);
        if (!saved) return;
        const value: Session = JSON.parse(saved);
        if (!value.token || value.apiUrl !== apiUrl) return;
        setEmail(value.correo_electronico);
        setRemember(true);
        const response = await authService.validate(apiUrl, value.token, controller.signal);
        if (response.ok) setSession(value);
        else if (response.status === 401 || response.status === 403) {
          await storageService.remove(sessionKey);
        }
      } catch { /* Un fallo de red permite iniciar sesión manualmente. */ }
      finally { clearTimeout(timeout); setRestoring(false); }
    }
    void handleRestore();
    return () => { clearTimeout(timeout); controller.abort(); };
  }, [apiUrl, sessionKey]);

  async function handleLogin() {
    if (busy || !email.trim() || !password) return;
    setBusy(true);
    setError('');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const value = await authService.login(apiUrl, email, password, controller.signal);
      if (remember) {
        await storageService.set(sessionKey, JSON.stringify(value));
      } else {
        await storageService.remove(sessionKey);
      }
      setPassword('');
      setSession(value);
    } catch (reason) {
      setError(reason instanceof Error && reason.name !== 'AbortError'
        && reason.message !== 'Failed to fetch' ? reason.message
        : 'No fue posible conectar con el servidor. Revisa tu conexión e intenta nuevamente.');
    } finally { clearTimeout(timeout); setBusy(false); }
  }

  async function handleUnlink() {
    await storageService.remove(sessionKey);
    await onUnlink();
  }

  async function handleLogout() {
    if (session) await pushService.remove(session);
    try {
      await storageService.remove(sessionKey);
      setPassword('');
      setSession(null);
    } catch { setError('No fue posible cerrar la sesión guardada. Intenta nuevamente.'); }
  }

  return { email, setEmail, password, setPassword, busy, error, setError, remember, setRemember, restoring, session, handleLogin, handleLogout, handleUnlink };
}
