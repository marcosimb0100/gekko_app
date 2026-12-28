import type { Connection } from '@/services/auth/auth.types';
import { DIRECTORY_URL } from './connection.config';

export const connectionService = {
  async resolve(key: string, signal?: AbortSignal): Promise<Connection> {
    const response = await fetch(DIRECTORY_URL, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ clave: key.trim() }), signal,
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.mensaje || 'No fue posible validar la clave.');
    const value: Connection = result.datos;
    if (!value.clave || !value.url_local || !value.url_https) throw new Error('La conexión está incompleta.');
    return value;
  },
};
