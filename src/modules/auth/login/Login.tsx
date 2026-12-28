import { ActivityIndicator, Pressable, Switch, Text, TextInput, View } from 'react-native';
import { Image } from 'expo-image';
import AppToast from '@/components/app-toast';
import { SessionContext } from '@/contexts/SessionContext';
import { useLogin } from './Login.logic';
import { styles } from './Login.styles';
import type { LoginProps } from './Login.types';

export default function Login({ connection, children, onUnlink }: LoginProps) {
  const { email, setEmail, password, setPassword, busy, error, setError, remember, setRemember, restoring, session, handleLogin, handleLogout, handleUnlink } = useLogin({ connection, onUnlink });
  if (restoring) return <View style={styles.screen}><ActivityIndicator color="#00ACC1" /></View>;
  if (session) return <SessionContext.Provider value={{ ...session, empresa: connection.empresa || 'Ballfudr', handleLogout, handleUnlink }}>{children}</SessionContext.Provider>;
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
    <Image source={require('../../../../assets/images/logo-gekko.png')} style={styles.logo} contentFit="contain" accessibilityLabel="Gekko" />
  </View><AppToast message={error} onClose={() => setError('')} /></View>;
}

