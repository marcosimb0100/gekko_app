import type { Session } from '@/services/auth/auth.types';

export type PushSession = Pick<Session, 'apiUrl' | 'token'>;

// Web conserva la campana interna.
export const pushService = {
  listen(_session: PushSession, _notify: (pressed: boolean) => void) { return () => {}; },
  async remove(_session: PushSession) {},
};
