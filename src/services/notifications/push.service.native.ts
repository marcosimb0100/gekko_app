import Constants from 'expo-constants';
import * as Device from 'expo-device';
import { AppState, PermissionsAndroid, Platform } from 'react-native';
import type { Session } from '@/services/auth/auth.types';

type PushSession = Pick<Session, 'apiUrl' | 'token'>;
let registered: string | undefined;
let pending: Promise<void> | undefined;
let stopped = false;

async function update(session: PushSession, token: string, activo: boolean) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch(session.apiUrl + '/api/notificaciones/dispositivo', {
      method: 'POST', headers: { Authorization: session.token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, activo }), signal: controller.signal,
    });
    if (!response.ok) throw new Error('Registro rechazado');
  } finally { clearTimeout(timer); }
}

export const pushService = {
  listen(session: PushSession, notify: (pressed: boolean) => void) {
    stopped = false;
    let closed = false;
    let loading = false;
    if (!Device.isDevice || Constants.executionEnvironment === 'storeClient') return () => {};
    const fcm: typeof import('@react-native-firebase/messaging') = require('@react-native-firebase/messaging');
    const messaging = fcm.getMessaging();
    async function register() {
      if (loading || stopped || closed) return;
      loading = true;
      try {
        if (Platform.OS === 'android' && Platform.Version >= 33) {
          const result = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
          if (result !== PermissionsAndroid.RESULTS.GRANTED) return;
        } else if (Platform.OS === 'ios') {
          const status = await fcm.requestPermission(messaging);
          if (status !== fcm.AuthorizationStatus.AUTHORIZED && status !== fcm.AuthorizationStatus.PROVISIONAL) return;
        }
        const data = await fcm.getToken(messaging);
        if (closed || stopped) return;
        if (registered && registered !== data) await update(session, registered, false);
        if (closed || stopped) return;
        registered = data;
        pending = update(session, data, true);
        await pending;
      } catch { console.warn('No se pudo activar el envio de avisos al dispositivo.'); }
      finally { loading = false; }
    }
    void register();
    const state = AppState.addEventListener('change', value => {
      if (value === 'active') void register();
    });
    const rotated = fcm.onTokenRefresh(messaging, () => void register());
    const received = fcm.onMessage(messaging, async message => {
      if (message.data?.tipo === 'recibo') notify(false);
    });
    function handlePress(message: { data?: Record<string, unknown> } | null) {
      if (!closed && message?.data?.tipo === 'recibo') notify(true);
    }
    const pressed = fcm.onNotificationOpenedApp(messaging, handlePress);
    void fcm.getInitialNotification(messaging).then(handlePress).catch(() => {});
    return () => {
      closed = true;
      state.remove(); rotated(); received(); pressed();
    };
  },
  async remove(session: PushSession) {
    stopped = true;
    await pending?.catch(() => {});
    if (registered) {
      try { await update(session, registered, false); }
      catch { console.warn('No se pudo desvincular el dispositivo.'); }
    }
    registered = undefined;
  },
};
