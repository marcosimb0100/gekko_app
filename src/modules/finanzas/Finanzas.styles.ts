import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F1F5F9' },
  content: { flexGrow: 1, padding: 20, alignItems: 'center' },
  panel: { flex: 1, width: '100%', maxWidth: 1060, padding: 24, gap: 24, borderRadius: 20, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DDE6EF' },
  heading: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  title: { fontSize: 24, fontWeight: '600', color: '#263744' },
  option: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: 14, borderWidth: 1, borderColor: '#DDE6EF', backgroundColor: '#FFFFFF' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  optionWide: { width: '48%' },
  optionFull: { width: '100%' },
  optionPressed: { backgroundColor: '#E3F7FA' },
  icon: { width: 48, height: 48, borderRadius: 12, backgroundColor: '#E3F7FA', alignItems: 'center', justifyContent: 'center' },
  optionText: { flex: 1, fontSize: 16, fontWeight: '600', color: '#263744' },
  back: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 24, paddingVertical: 14, alignSelf: 'flex-start' },
  backText: { fontSize: 14, color: '#008CA2', fontWeight: '600' },
});