import { createContext } from 'react';
import type { SessionContextValue } from '@/services/auth/auth.types';

export const SessionContext = createContext<SessionContextValue | null>(null);
