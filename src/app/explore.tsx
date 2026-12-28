import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ExploreScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.brand}>GEKKO</Text>
        <Text style={styles.title}>Otros</Text>
        <Text style={styles.text}>La app será una extensión de tu plataforma Gekko para consultar información y dar seguimiento desde tu celular.</Text>
        <View style={styles.divider} />
        <Text style={styles.label}>Primera etapa</Text>
        <Text style={styles.text}>Diseño inicial de la aplicación. Aquí agregaremos las siguientes herramientas de tu app.</Text>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F1F5F9' },
  content: { padding: 24, paddingTop: 112, alignItems: 'center' },
  card: { width: '100%', maxWidth: 800, padding: 28, borderRadius: 20, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DDE6EF', gap: 18 },
  brand: { color: '#00ABC4', fontWeight: '700', letterSpacing: 3, fontSize: 14 },
  title: { color: '#243746', fontSize: 28, fontWeight: '700' },
  text: { color: '#64748B', fontSize: 15, lineHeight: 25 },
  divider: { height: 1, backgroundColor: '#E3EBF2' },
  label: { color: '#243746', fontSize: 16, fontWeight: '600' },
});
