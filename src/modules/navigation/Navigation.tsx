import { router } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs, TabList, TabTrigger, TabSlot } from 'expo-router/ui';
import { ActivityIndicator, Image, Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from './Navigation.logic';
import { styles } from './Navigation.styles';
import type { TabButtonProps } from './Navigation.types';

function TabButton({ children, isFocused, icon, ...props }: TabButtonProps) {
  return <Pressable {...props} accessibilityRole="tab" accessibilityLabel={String(children)} accessibilityHint={String(children)} accessibilityState={{ selected: isFocused }}
    style={[styles.tab, isFocused && styles.selected]}><FontAwesome name={icon} size={23} color={isFocused ? '#008CA2' : '#64748B'} /></Pressable>;
}
export default function AppNavigation() {
  const { session, open, setOpen, logout, setLogout, items, unread, total, offset, busy, error, handleNotifications, handleRead } = useNavigation();
  return <SafeAreaView style={styles.screen}>
    <View style={styles.header}><Text style={styles.brand}>{session?.empresa}</Text><View style={styles.actions}>
      <Pressable accessibilityRole="button" accessibilityLabel={`Notificaciones, ${unread} sin leer`}
        onPress={() => { setOpen(true); void handleNotifications(); }} style={styles.action}>
        <FontAwesome name="bell-o" size={19} color="#008CA2" />{unread > 0 ? <View style={styles.badge}><Text style={styles.badgeText}>{unread > 99 ? '99+' : unread}</Text></View> : null}
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel="Perfil" accessibilityHint="Ver los datos de tu cuenta" onPress={() => router.navigate('/perfil')} style={styles.action}><FontAwesome name="user-circle-o" size={20} color="#008CA2" /></Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel="Cerrar sesión" onPress={() => setLogout(true)} style={styles.action}><FontAwesome name="sign-out" size={20} color="#B43D42" /></Pressable>
    </View></View>
    <Tabs style={styles.screen}><TabSlot style={styles.screen} /><TabList style={styles.bottom}>
      <TabTrigger name="home" href="/" asChild><TabButton icon="home">Inicio</TabButton></TabTrigger>
      <TabTrigger name="finance" href="/finanzas" asChild><TabButton icon="money">Finanzas</TabButton></TabTrigger>
      <TabTrigger name="profile" href="/perfil" style={{ display: 'none' }} />
    </TabList></Tabs>
    <Modal visible={open || logout} transparent animationType="fade" onRequestClose={() => { setOpen(false); setLogout(false); }}>
      <View style={styles.overlay}><View style={styles.dialog}>
        <View style={styles.actions}><Text style={styles.title}>{logout ? 'Cerrar sesión' : 'Notificaciones'}</Text>
          <Pressable accessibilityLabel="Cerrar ventana" onPress={() => { setOpen(false); setLogout(false); }}><FontAwesome name="times" size={18} color="#64748B" /></Pressable></View>
        {logout ? <><Text style={styles.text}>¿Quieres cerrar tu sesión? Para volver a entrar necesitarás tu correo y contraseña.</Text>
          <Pressable style={styles.confirm} onPress={() => { setLogout(false); void session?.handleLogout(); }}><Text style={styles.white}>Cerrar sesión</Text></Pressable></> : <>
          <View style={styles.actions}><Text style={styles.text}>{unread} sin leer</Text><Pressable disabled={busy} onPress={() => void handleNotifications(offset)}><Text style={styles.actionText}>Actualizar</Text></Pressable></View>
          {error ? <Text accessibilityRole="alert" style={styles.exit}>{error}</Text> : null}
          {busy ? <ActivityIndicator color="#00ACC1" /> : null}
          <ScrollView style={styles.notices}>{items.map(item => <View key={item._id} style={[styles.notice, !item.leida && styles.newNotice]}>
            <View style={styles.noticeHeading}><Image source={require('../../../assets/images/logo-gekko.png')} style={styles.noticeLogo} resizeMode="contain" accessibilityLabel="Gekko" /><Text style={styles.noticeTitle}>{item.titulo}</Text></View><Text style={styles.text}>{item.mensaje}</Text>
            <Text style={styles.date}>{item.fecha ? new Date(item.fecha).toLocaleString('es-MX') : ''}</Text>
            {!item.leida ? <Pressable disabled={busy} onPress={() => void handleRead(item)}><Text style={styles.actionText}>Marcar leída</Text></Pressable> : null}
          </View>)}{!items.length && !busy && !error ? <Text style={styles.text}>No tienes notificaciones.</Text> : null}</ScrollView>
          <View style={styles.actions}><Pressable disabled={busy || offset === 0} onPress={() => void handleNotifications(offset - 10)}><Text style={styles.text}>Anterior</Text></Pressable>
            <Text style={styles.date}>{total} avisos</Text><Pressable disabled={busy || offset + 10 >= total} onPress={() => void handleNotifications(offset + 10)}><Text style={styles.text}>Siguiente</Text></Pressable></View>
        </>}
      </View></View>
    </Modal>
  </SafeAreaView>;
}
