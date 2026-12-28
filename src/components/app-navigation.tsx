import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs, TabList, TabTrigger, TabSlot, type TabTriggerSlotProps } from 'expo-router/ui';
import { useContext, useEffect, useState, type ComponentProps } from 'react';
import { ActivityIndicator, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SessionContext } from './login-screen';

type Notice = { _id: string; titulo: string; mensaje: string; fecha: string; leida: boolean };
function TabButton({ children, isFocused, icon, ...props }: Omit<TabTriggerSlotProps, 'ref'> & Pick<ComponentProps<typeof Pressable>, 'ref'> & { icon: ComponentProps<typeof FontAwesome>['name'] }) {
  return <Pressable {...props} accessibilityRole="tab" accessibilityState={{ selected: isFocused }}
    style={[styles.tab, isFocused && styles.selected]}><FontAwesome name={icon} size={19} color={isFocused ? '#008CA2' : '#64748B'} /><Text style={[styles.tabText, isFocused && styles.selectedText]}>{children}</Text></Pressable>;
}
export default function AppNavigation() {
  const session = useContext(SessionContext);
  const [open, setOpen] = useState(false);
  const [logout, setLogout] = useState(false);
  const [items, setItems] = useState<Notice[]>([]);
  const [unread, setUnread] = useState(0);
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function handleNotifications(start = 0) {
    if (!session || busy) return;
    setBusy(true); setError('');
    try {
      const response = await fetch(`${session.apiUrl}/api/notificaciones/consultar`, {
        method: 'POST', headers: { Authorization: session.token, 'Content-Type': 'application/json' },
        body: JSON.stringify({ limite: 10, offset: start }), signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.mensaje || 'No fue posible consultar los avisos.');
      setItems(result.datos.notificaciones); setUnread(result.datos.sin_leer);
      setTotal(result.datos.total); setOffset(start);
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'No fue posible conectar.'); }
    finally { setBusy(false); }
  }
  useEffect(() => { const timer = setTimeout(() => void handleNotifications(), 0); return () => clearTimeout(timer); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  async function handleRead(item: Notice) {
    if (!session || busy || item.leida) return;
    setBusy(true);
    try {
      const response = await fetch(`${session.apiUrl}/api/notificaciones/leer`, {
        method: 'POST', headers: { Authorization: session.token, 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: item._id }), signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error('No fue posible marcar el aviso.');
      setItems(previous => previous.map(value => value._id === item._id ? { ...value, leida: true } : value));
      setUnread(previous => Math.max(0, previous - 1));
    } catch { setError('No fue posible marcar el aviso.'); }
    finally { setBusy(false); }
  }
  return <SafeAreaView style={styles.screen}>
    <View style={styles.header}><Text style={styles.brand}>{session?.empresa}</Text><View style={styles.actions}>
      <Pressable accessibilityRole="button" accessibilityLabel={`Notificaciones, ${unread} sin leer`}
        onPress={() => { setOpen(true); void handleNotifications(); }} style={styles.action}>
        <FontAwesome name="bell-o" size={18} color="#008CA2" /><Text style={styles.actionText}>Notificaciones{unread ? ` (${unread})` : ''}</Text>
      </Pressable>
      <Pressable accessibilityRole="button" onPress={() => setLogout(true)} style={styles.action}><FontAwesome name="sign-out" size={19} color="#B43D42" /><Text style={styles.exit}>Salir</Text></Pressable>
    </View></View>
    <Tabs style={styles.screen}><TabSlot style={styles.screen} /><TabList style={styles.bottom}>
      <TabTrigger name="home" href="/" asChild><TabButton icon="home">Inicio</TabButton></TabTrigger>
      <TabTrigger name="receipts" href="/recibos" asChild><TabButton icon="pencil-square-o">Firma de recibos</TabButton></TabTrigger>
      <TabTrigger name="others" href="/explore" asChild><TabButton icon="ellipsis-h">Otros</TabButton></TabTrigger>
    </TabList></Tabs>
    <Modal visible={open || logout} transparent animationType="fade" onRequestClose={() => { setOpen(false); setLogout(false); }}>
      <View style={styles.overlay}><View style={styles.dialog}>
        <View style={styles.actions}><Text style={styles.title}>{logout ? 'Cerrar sesi\u00f3n' : 'Notificaciones'}</Text>
          <Pressable accessibilityLabel="Cerrar ventana" onPress={() => { setOpen(false); setLogout(false); }}><FontAwesome name="times" size={18} color="#64748B" /></Pressable></View>
        {logout ? <><Text style={styles.text}>\u00bfQuieres cerrar tu sesi\u00f3n? Para volver a entrar necesitar\u00e1s tu correo y contrase\u00f1a.</Text>
          <Pressable style={styles.confirm} onPress={() => { setLogout(false); void session?.handleLogout(); }}><Text style={styles.white}>Cerrar sesi\u00f3n</Text></Pressable></> : <>
          <View style={styles.actions}><Text style={styles.text}>{unread} sin leer</Text><Pressable disabled={busy} onPress={() => void handleNotifications(offset)}><Text style={styles.actionText}>Actualizar</Text></Pressable></View>
          {error ? <Text accessibilityRole="alert" style={styles.exit}>{error}</Text> : null}
          {busy ? <ActivityIndicator color="#00ACC1" /> : null}
          <ScrollView style={styles.notices}>{items.map(item => <View key={item._id} style={[styles.notice, !item.leida && styles.newNotice]}>
            <Text style={styles.noticeTitle}>{item.titulo}</Text><Text style={styles.text}>{item.mensaje}</Text>
            <Text style={styles.date}>{item.fecha ? new Date(item.fecha).toLocaleString('es-MX') : ''}</Text>
            {!item.leida ? <Pressable disabled={busy} onPress={() => void handleRead(item)}><Text style={styles.actionText}>Marcar le\u00edda</Text></Pressable> : null}
          </View>)}{!items.length && !busy && !error ? <Text style={styles.text}>No tienes notificaciones.</Text> : null}</ScrollView>
          <View style={styles.actions}><Pressable disabled={busy || offset === 0} onPress={() => void handleNotifications(offset - 10)}><Text style={styles.text}>Anterior</Text></Pressable>
            <Text style={styles.date}>{total} avisos</Text><Pressable disabled={busy || offset + 10 >= total} onPress={() => void handleNotifications(offset + 10)}><Text style={styles.text}>Siguiente</Text></Pressable></View>
        </>}
      </View></View>
    </Modal>
  </SafeAreaView>;
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F1F5F9' },
  header: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: '#FFFFFF', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderColor: '#DDE6EF' },
  brand: { fontSize: 22, fontWeight: '700', color: '#00ACC1' },
  actions: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16 },
  action: { paddingVertical: 8, paddingHorizontal: 4, flexDirection: 'row', alignItems: 'center', gap: 8 }, actionText: { color: '#008CA2', fontSize: 13 }, exit: { color: '#B43D42', fontSize: 13 },
  bottom: { backgroundColor: '#FFFFFF', flexDirection: 'row', padding: 10, gap: 6, borderTopWidth: 1, borderColor: '#DDE6EF' },
  tab: { flex: 1, flexDirection: 'row', gap: 9, paddingVertical: 14, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  selected: { backgroundColor: '#E4F8FB' }, tabText: { color: '#64748B', fontSize: 12, fontWeight: '600', textAlign: 'center' }, selectedText: { color: '#008CA2' },
  overlay: { flex: 1, backgroundColor: '#162B4666', justifyContent: 'center', alignItems: 'center', padding: 20 },
  dialog: { width: '100%', maxWidth: 520, maxHeight: '85%', backgroundColor: '#FFFFFF', padding: 22, borderRadius: 20, gap: 20 },
  title: { fontSize: 20, fontWeight: '600', color: '#263744' }, text: { fontSize: 13, lineHeight: 21, color: '#52677B' },
  notices: { maxHeight: 450 }, notice: { padding: 16, gap: 10, borderWidth: 1, borderColor: '#DDE6EF', borderRadius: 12, marginBottom: 12 }, newNotice: { backgroundColor: '#EEFCFE' },
  noticeTitle: { fontSize: 14, fontWeight: '600', color: '#263744' }, date: { color: '#64748B', fontSize: 11 },
  confirm: { backgroundColor: '#00ACC1', borderRadius: 8, padding: 14, alignItems: 'center' }, white: { color: '#FFFFFF', fontWeight: '600' },
});
