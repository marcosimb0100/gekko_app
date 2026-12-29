import type { Receipt } from '@/modules/recibos/Recibos.types';

export async function consultarRecibos(api: string, token: string, offset: number, refresh: number, signal: AbortSignal): Promise<{recibos: Receipt[]; hay_mas: boolean}> {
  const response = await fetch(api + '/api/finanzas/recibos?inicio=' + offset + '&refresh=' + refresh, {
    headers: { Authorization: token }, signal,
  });
  const result = await response.json();
  if (!response.ok || !Array.isArray(result.datos?.recibos)) throw new Error();
  return result.datos;
}

export async function firmarRecibo(api: string, token: string, id: string, trazos: number[][][], recibido_por: string) {
  const response = await fetch(api + '/api/finanzas/recibos/' + encodeURIComponent(id) + '/firma', {
    method: 'POST', headers: { Authorization: token, 'Content-Type': 'application/json' },
    body: JSON.stringify({ trazos, recibido_por }), signal: AbortSignal.timeout(20000),
  });
  const result = await response.json();
  if (!response.ok || result.datos?.estado !== 'Firmado') {
    throw new Error(result.mensaje || 'No se pudo confirmar la firma.');
  }
}
