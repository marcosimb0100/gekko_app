import type { ReactNode } from 'react';
import type { Connection } from '@/services/auth/auth.types';

export type LoginProps = { connection: Connection; children: ReactNode; onUnlink: () => Promise<void> };
