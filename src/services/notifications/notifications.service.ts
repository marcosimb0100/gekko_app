import type { Session } from '@/services/auth/auth.types';
import type { Notice } from './notifications.types';

type NoticePage = { notificaciones: Notice[]; sin_leer: number; total: number };

export const notificationsService = {
  async list(session: Session, start: number): Promise<NoticePage> {
    const response = await fetch(`${session.apiUrl}/api/finanzas/recibos/avisos/consultar`, {
      method: 'POST', headers: { Authorization: session.token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ limite: 10, offset: start }), signal: AbortSignal.timeout(15000),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.mensaje || 'No fue posible consultar los avisos.');
    return result.datos;
  },
  async markRead(session: Session, item: Notice): Promise<void> {
    const response = await fetch(`${session.apiUrl}/api/finanzas/recibos/avisos/leer`, {
      method: 'POST', headers: { Authorization: session.token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: item._id }), signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error('No fue posible marcar el aviso.');
  },
};
