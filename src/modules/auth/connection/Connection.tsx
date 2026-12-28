import { ActivityIndicator, Pressable, Text, TextInput, View } from 'react-native';
import { Image } from 'expo-image';
import LoginScreen from '@/modules/auth/login/Login';
import { useConnection } from './Connection.logic';
import { styles } from './Connection.styles';
import type { ConnectionProps } from './Connection.types';

export default function ConnectionSetup({ children }: ConnectionProps) {
  const { ready, connection, key, setKey, busy, error, handleConnect, handleUnlink } = useConnection();
  if (!ready) return <View style={styles.screen}><ActivityIndicator color="#00ACC1" /></View>;
  if (connection) return <LoginScreen connection={connection} onUnlink={handleUnlink}>{children}</LoginScreen>;
  return <View style={styles.screen}><View style={styles.card}>
    <Image source={require('../../../../assets/images/logo-gekko.png')} style={styles.logo} contentFit="contain" accessibilityLabel="Gekko" />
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

