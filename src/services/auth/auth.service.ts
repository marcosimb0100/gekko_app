import type { Session } from './auth.types';

export const authService = {
  async login(apiUrl: string, email: string, password: string, signal: AbortSignal): Promise<Session> {
    const response = await fetch(`${apiUrl}/api/usuarios/acceso`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ correo_electronico: email.trim().toLowerCase(), clave: password, acceso_app: true }),
      signal,
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.mensaje || 'No fue posible iniciar sesión.');
    if (!result.datos?.token) throw new Error('La respuesta de acceso está incompleta.');
    const value: Session = {
      token: result.datos.token, nombre_completo: result.datos.nombre_completo,
      correo_electronico: result.datos.correo_electronico, apiUrl,
    };
    return value;
  },
  async validate(apiUrl: string, token: string, signal: AbortSignal) {
    return fetch(`${apiUrl}/api/usuarios/usuario`, { headers: { Authorization: token }, signal });
  },
};
