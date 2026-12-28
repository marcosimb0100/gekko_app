import FontAwesome from '@expo/vector-icons/FontAwesome';
import { StyleSheet, Text, View } from 'react-native';
export default function ReceiptsScreen() {
  return <View style={styles.screen}><View style={styles.card}><FontAwesome name="pencil-square-o" size={32} color="#00ACC1" />
    <Text style={styles.title}>Firma de recibos</Text><Text style={styles.text}>Aqu\u00ed podr\u00e1s revisar y firmar tus recibos de entrega de dinero.</Text>
    <Text style={styles.note}>La consulta de recibos y la firma se conectar\u00e1n en el siguiente paso.</Text></View></View>;
}
const styles = StyleSheet.create({ screen: { flex: 1, padding: 20, backgroundColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center' }, card: { padding: 28, gap: 18, borderRadius: 20, backgroundColor: '#FFFFFF', width: '100%', maxWidth: 600, borderWidth: 1, borderColor: '#DDE6EF' }, icon: { fontSize: 32, color: '#00ACC1' }, title: { fontSize: 24, fontWeight: '600', color: '#263744' }, text: { fontSize: 15, lineHeight: 24, color: '#52677B' }, note: { fontSize: 12, lineHeight: 20, color: '#64748B' } });
