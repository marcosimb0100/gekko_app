import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router } from 'expo-router';
import { ActivityIndicator, Modal, Pressable, ScrollView, Text, View } from 'react-native';
import AppToast from '@/components/app-toast';
import { usePerfil } from './Perfil.logic';
import { styles } from './Perfil.styles';

export default function Perfil() {
  const { session, confirm, setConfirm, busy, error, setError, handleUnlink } = usePerfil();
  return <View style={styles.screen}><ScrollView contentContainerStyle={styles.content}>
    <View style={styles.heading}>
      <Pressable accessibilityRole="button" accessibilityLabel="Volver al inicio" style={styles.back} onPress={() => router.replace('/')}><FontAwesome name="arrow-left" size={18} color="#008CA2" /></Pressable>
      <View><Text style={styles.title}>Mi perfil</Text><Text style={styles.muted}>Tu cuenta y empresa vinculada</Text></View>
    </View>
    <View style={styles.card}>
      <View style={styles.avatar}><FontAwesome name="user-circle-o" size={42} color="#008CA2" /></View>
      <Text style={styles.name}>{session?.nombre_completo}</Text>
      <View style={styles.field}><Text style={styles.muted}>Correo electrónico</Text><Text style={styles.value}>{session?.correo_electronico}</Text></View>
      <View style={styles.field}><Text style={styles.muted}>Empresa</Text><Text style={styles.value}>{session?.empresa}</Text></View>
    </View>
    <View style={styles.card}>
      <View style={styles.heading}><FontAwesome name="chain-broken" size={20} color="#B43D42" /><Text style={styles.section}>Empresa vinculada</Text></View>
      <Text style={styles.description}>Para conectar esta aplicación con otra empresa, desvincula la actual e introduce una nueva clave de conexión.</Text>
      <Pressable accessibilityRole="button" onPress={() => setConfirm(true)} style={styles.danger}><FontAwesome name="chain-broken" size={16} color="#B43D42" /><Text style={styles.dangerText}>Desvincular empresa</Text></Pressable>
    </View>
  </ScrollView>
  <Modal visible={confirm} transparent animationType="fade" onRequestClose={() => { if (!busy) setConfirm(false); }}>
    <View style={styles.overlay}><View style={styles.dialog}>
      <Text style={styles.title}>¿Desvincular empresa?</Text>
      <Text style={styles.description}>Se cerrará tu sesión y se quitará la conexión guardada en este dispositivo. Necesitarás la clave de conexión para volver a entrar. Los datos de la empresa no se eliminan.</Text>
      <View style={styles.buttons}>
        <Pressable disabled={busy} style={styles.back} onPress={() => setConfirm(false)}><Text style={styles.muted}>Cancelar</Text></Pressable>
        <Pressable disabled={busy} style={styles.confirm} onPress={() => void handleUnlink()}>{busy ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.white}>Desvincular</Text>}</Pressable>
      </View>
    </View></View>
  </Modal><AppToast message={error} onClose={() => setError('')} /></View>;
}
