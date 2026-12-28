import { createContext, useEffect, useState, type ReactNode } from 'react';
import { ActivityIndicator, Platform, Pressable, Switch, StyleSheet, Text, TextInput, View } from 'react-native';
import { Image } from 'expo-image';
import * as SecureStore from 'expo-secure-store';
import AppToast from './app-toast';

type Connection = { clave: string; url_local: string; url_https: string; empresa?: string };
type Session = { token: string; nombre_completo: string; correo_electronico: string; apiUrl: string };
export const SessionContext = createContext<(Session & { empresa: string; handleLogout: () => Promise<void> }) | null>(null);

export default function LoginScreen({ connection, children }: { connection: Connection; children: ReactNode }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [remember, setRemember] = useState(false);
  const [restoring, setRestoring] = useState(true);
  const [session, setSession] = useState<Session | null>(null);
  // Durante las pruebas se utiliza la dirección local del registro validado.
  const apiUrl = connection.url_local.replace(/\/+$/, '');

  const sessionKey = `gekko.session.${connection.clave}`;

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    async function handleRestore() {
      try {
        const saved = Platform.OS === 'web' ? localStorage.getItem(sessionKey) : await SecureStore.getItemAsync(sessionKey);
        if (!saved) return;
        const value: Session = JSON.parse(saved);
        if (!value.token || value.apiUrl !== apiUrl) return;
        setEmail(value.correo_electronico);
        setRemember(true);
        const response = await fetch(`${apiUrl}/api/usuarios/usuario`, {
          headers: { Authorization: value.token }, signal: controller.signal,
        });
        if (response.ok) setSession(value);
        else if (response.status === 401 || response.status === 403) {
          if (Platform.OS === 'web') localStorage.removeItem(sessionKey);
          else await SecureStore.deleteItemAsync(sessionKey);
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
      const response = await fetch(`${apiUrl}/api/usuarios/acceso`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo_electronico: email.trim().toLowerCase(), clave: password, acceso_app: true }),
        signal: controller.signal,
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.mensaje || 'No fue posible iniciar sesión.');
      if (!result.datos?.token) throw new Error('La respuesta de acceso está incompleta.');
      const value: Session = {
        token: result.datos.token, nombre_completo: result.datos.nombre_completo,
        correo_electronico: result.datos.correo_electronico, apiUrl,
      };
      if (remember) {
        if (Platform.OS === 'web') localStorage.setItem(sessionKey, JSON.stringify(value));
        else await SecureStore.setItemAsync(sessionKey, JSON.stringify(value));
      } else {
        if (Platform.OS === 'web') localStorage.removeItem(sessionKey);
        else await SecureStore.deleteItemAsync(sessionKey);
      }
      setPassword('');
      setSession(value);
    } catch (reason) {
      setError(reason instanceof Error && reason.name !== 'AbortError'
        && reason.message !== 'Failed to fetch' ? reason.message
        : 'No fue posible conectar con el servidor. Revisa tu conexión e intenta nuevamente.');
    } finally { clearTimeout(timeout); setBusy(false); }
  }

  async function handleLogout() {
    try {
      if (Platform.OS === 'web') localStorage.removeItem(sessionKey);
      else await SecureStore.deleteItemAsync(sessionKey);
      setPassword('');
      setSession(null);
    } catch { setError('No fue posible cerrar la sesi\u00f3n guardada. Intenta nuevamente.'); }
  }

  if (restoring) return <View style={styles.screen}><ActivityIndicator color="#00ACC1" /></View>;
  if (session) return <SessionContext.Provider value={{ ...session, empresa: connection.empresa || 'Ballfudr', handleLogout }}>{children}</SessionContext.Provider>;
  return <View style={styles.screen}><View style={styles.card}>
    {connection.empresa ? <Text style={styles.company}>{connection.empresa}</Text> : null}
    <Text style={styles.title}>Iniciar sesión</Text>
    <Text style={styles.description}>Ingresa con el correo y la contraseña de tu cuenta Gekko.</Text>
    <Text style={styles.label}>Correo electrónico</Text>
    <TextInput style={styles.input} value={email} onChangeText={setEmail} editable={!busy}
      keyboardType="email-address" autoCapitalize="none" autoCorrect={false}
      autoComplete="email" placeholder="correo@empresa.com" />
    <Text style={styles.label}>Contraseña</Text>
    <TextInput style={styles.input} value={password} onChangeText={setPassword} editable={!busy}
      secureTextEntry autoCapitalize="none" autoCorrect={false} autoComplete="current-password"
      placeholder="Ingresa tu contraseña" onSubmitEditing={() => void handleLogin()} />
    <View style={styles.remember}>
      <Switch value={remember} onValueChange={setRemember} disabled={busy} accessibilityLabel="Mantener sesión" trackColor={{ true: '#00ACC1' }} />
      <Text style={styles.label}>Mantener sesión</Text>
    </View>
    <Pressable accessibilityRole="button" disabled={busy || !email.trim() || !password}
      onPress={() => void handleLogin()} style={[styles.button, (busy || !email.trim() || !password) && styles.disabled]}>
      {busy ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.buttonText}>Ingresar</Text>}
    </Pressable>
    <Image source={require('../../assets/images/logo-gekko.png')} style={styles.logo} contentFit="contain" accessibilityLabel="Gekko" />
  </View><AppToast message={error} onClose={() => setError('')} /></View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#F1F5F9' },
  card: { width: '100%', maxWidth: 460, backgroundColor: '#FFFFFF', borderRadius: 20, padding: 28, gap: 16, borderWidth: 1, borderColor: '#DCE6EF' },
  logo: { width: 85, maxWidth: '100%', height: 29, alignSelf: 'center', marginTop: 8 },
  title: { color: '#263744', fontSize: 23, fontWeight: '600' },
  description: { color: '#64748B', fontSize: 14, lineHeight: 22 },
  company: { color: '#233047', fontSize: 28, fontWeight: '700', textAlign: 'center', marginBottom: 6 },
  remember: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  label: { color: '#334155', fontSize: 14 },
  input: { borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 8, padding: 13, color: '#263744', fontSize: 14 },
  button: { backgroundColor: '#00ACC1', borderRadius: 8, padding: 14, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontWeight: '600', fontSize: 15 },
  disabled: { opacity: 0.5 },
});
