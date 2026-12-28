import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const modules = [
  { icon: '01', title: 'Finanzas', description: 'Pagos, cobros y seguimiento de tus operaciones.' },
  { icon: '02', title: 'Documentos', description: 'Tu información organizada y disponible en un solo lugar.' },
  { icon: '03', title: 'Solicitudes', description: 'Consulta el avance y las respuestas de tus solicitudes.' },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.content}>
          <View style={styles.hero}>
            <View style={styles.badge}><Text style={styles.badgeText}>GEKKO · APP</Text></View>
            <Text style={styles.title}>Tu empresa,{ '\n' }más cerca de ti.</Text>
            <Text style={styles.description}>Una experiencia más simple para consultar información, dar seguimiento y mantenerte al día.</Text>
            <View style={styles.heroFooter}><View style={styles.dot} /><Text style={styles.caption}>Administración en movimiento</Text></View>
          </View>
          <View style={styles.sectionHeading}>
            <Text style={styles.heading}>Todo en un mismo lugar</Text>
            <Text style={styles.subheading}>Una primera vista de tu espacio Gekko</Text>
          </View>
          <View style={styles.modules}>
            {modules.map((item) => (
              <View key={item.title} style={styles.card}>
                <View style={styles.icon}><Text style={styles.iconText}>{item.icon}</Text></View>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardText}>{item.description}</Text>
              </View>
            ))}
          </View>
          <View style={styles.notice}>
            <Text style={styles.noticeTitle}>Tu espacio está conectado</Text>
            <Text style={styles.cardText}>Ya ingresaste con tu cuenta. Usa el menú inferior para navegar; los resúmenes operativos se integrarán en los siguientes pasos.</Text>
          </View>
          <Text style={styles.footer}>Gekko · Conecta tu operación</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F1F5F9' },
  scroll: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 36, alignItems: 'center' },
  content: { width: '100%', maxWidth: 1060, gap: 24 },
  hero: { backgroundColor: '#E4F6F8', borderRadius: 24, padding: 30, borderWidth: 1, borderColor: '#C9EAEE', gap: 18 },
  badge: { alignSelf: 'flex-start', backgroundColor: '#FFFFFF', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 7 },
  badgeText: { color: '#00879D', fontSize: 11, fontWeight: '700', letterSpacing: 2 },
  title: { color: '#243746', fontSize: 38, lineHeight: 45, fontWeight: '700' },
  description: { color: '#526D82', fontSize: 15, lineHeight: 24, maxWidth: 560 },
  heroFooter: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#00B4CF' },
  caption: { color: '#526D82', fontSize: 12 },
  sectionHeading: { gap: 6 },
  heading: { fontSize: 21, fontWeight: '600', color: '#243746' },
  subheading: { fontSize: 13, color: '#64748B' },
  modules: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  card: { flexGrow: 1, flexBasis: 260, padding: 23, borderRadius: 16, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DDE6EF', gap: 12 },
  icon: { width: 42, height: 42, borderRadius: 12, backgroundColor: '#E7FBFE', alignItems: 'center', justifyContent: 'center' },
  iconText: { color: '#00A9C2', fontSize: 14, fontWeight: '700' },
  cardTitle: { color: '#243746', fontSize: 17, fontWeight: '600' },
  cardText: { color: '#64748B', fontSize: 13, lineHeight: 21 },
  notice: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 22, borderWidth: 1, borderColor: '#DDE6EF', gap: 6 },
  noticeTitle: { color: '#243746', fontSize: 14, fontWeight: '600' },
  footer: { color: '#648093', fontSize: 12, textAlign: 'center', marginTop: 8 },
});
