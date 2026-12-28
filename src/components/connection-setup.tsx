import { useEffect, useState, type ReactNode } from 'react';
import { ActivityIndicator, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Image } from 'expo-image';
import * as SecureStore from 'expo-secure-store';
import LoginScreen from '@/components/login-screen';

const STORAGE_KEY = 'gekko.connection';
const DIRECTORY_URL = 'http://17.90.1.50:7509/api/app/conexiones/resolver';
type Connection = { clave: string; url_local: string; url_https: string; empresa?: string };

export default function ConnectionSetup({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [connection, setConnection] = useState<Connection | null>(null);
  const [key, setKey] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function handleRestore() {
      try {
        const saved = Platform.OS === 'web'
          ? localStorage.getItem(STORAGE_KEY)
          : await SecureStore.getItemAsync(STORAGE_KEY);
        if (saved) {
          const value = JSON.parse(saved);
          if (value.clave && value.url_local && value.url_https) {
            setConnection(value);
            // Recupera el nombre incluso para conexiones guardadas antes de agregar empresa.
            void fetch(DIRECTORY_URL, {
              method: 'POST', headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ clave: value.clave }),
            }).then(async response => {
              if (!response.ok) return;
              const result = await response.json();
              setConnection(result.datos);
              const updated = JSON.stringify(result.datos);
              if (Platform.OS === 'web') localStorage.setItem(STORAGE_KEY, updated);
              else await SecureStore.setItemAsync(STORAGE_KEY, updated);
            }).catch(() => { /* Permite continuar con la conexión guardada. */ });
          }
        }
      } catch {
        setError('No fue posible recuperar la conexión. Introduce tu clave nuevamente.');
      } finally { setReady(true); }
    }
    void handleRestore();
  }, []);

  async function handleConnect() {
    if (busy || !key.trim()) return;
    setBusy(true);
    setError('');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(DIRECTORY_URL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clave: key.trim() }), signal: controller.signal,
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.mensaje || 'No fue posible validar la clave.');
      const value: Connection = result.datos;
      if (!value.clave || !value.url_local || !value.url_https) throw new Error('La conexión está incompleta.');
      const saved = JSON.stringify(value);
      if (Platform.OS === 'web') localStorage.setItem(STORAGE_KEY, saved);
      else await SecureStore.setItemAsync(STORAGE_KEY, saved);
      setConnection(value);
    } catch (reason) {
      setError(reason instanceof Error && reason.name !== 'AbortError'
        && reason.message !== 'Failed to fetch' ? reason.message
        : 'No fue posible conectar con la API local. Revisa tu conexión de red.');
    } finally { clearTimeout(timeout); setBusy(false); }
  }

  if (!ready) return <View style={styles.screen}><ActivityIndicator color="#00ACC1" /></View>;
  if (connection) return <LoginScreen connection={connection}>{children}</LoginScreen>;
  return <View style={styles.screen}><View style={styles.card}>
    <Image source={require('../../assets/images/logo-gekko.png')} style={styles.logo} contentFit="contain" accessibilityLabel="Gekko" />
    <Text style={styles.title}>Conecta tu empresa</Text>
    <Text style={styles.description}>Introduce la clave de conexión que te proporcionó tu administrador. Solo necesitas hacerlo la primera vez.</Text>
    <Text style={styles.label}>Clave de conexión</Text>
    <TextInput style={styles.input} value={key} onChangeText={setKey} editable={!busy}
      autoCapitalize="none" autoCorrect={false} placeholder="Introduce tu clave única"
      onSubmitEditing={() => void handleConnect()} />
    {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
    <Pressable accessibilityRole="button" disabled={busy || !key.trim()} onPress={() => void handleConnect()}
      style={[styles.button, (busy || !key.trim()) && styles.disabled]}>
      {busy ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.buttonText}>Continuar</Text>}
    </Pressable>
  </View></View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#F1F5F9' },
  card: { width: '100%', maxWidth: 460, backgroundColor: '#FFFFFF', borderRadius: 20, padding: 28, gap: 16, borderWidth: 1, borderColor: '#DCE6EF' },
  logo: { width: 220, maxWidth: '100%', height: 74, alignSelf: 'center', marginBottom: 8 },
  title: { color: '#263744', fontSize: 23, fontWeight: '600' },
  description: { color: '#64748B', fontSize: 14, lineHeight: 22 },
  label: { color: '#334155', fontSize: 14 },
  input: { borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 8, padding: 13, color: '#263744', fontSize: 14 },
  error: { color: '#B42318', fontSize: 13, lineHeight: 19 },
  button: { backgroundColor: '#00ACC1', borderRadius: 8, padding: 14, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontWeight: '600', fontSize: 15 },
  disabled: { opacity: 0.5 },
});
