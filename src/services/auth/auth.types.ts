export type Connection = { clave: string; url_local: string; url_https: string; empresa?: string };
export type Session = { token: string; nombre_completo: string; correo_electronico: string; apiUrl: string };
export type SessionContextValue = Session & {
  empresa: string;
  handleLogout: () => Promise<void>;
  handleUnlink: () => Promise<void>;
};
