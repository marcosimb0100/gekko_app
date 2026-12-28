import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F1F5F9' },
  content: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 20, gap: 18 },
  heading: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  back: { minHeight: 44, minWidth: 44, alignItems: 'center', justifyContent: 'center', padding: 10 },
  title: { fontSize: 22, fontWeight: '700', color: '#233047' },
  muted: { fontSize: 13, color: '#64748B', lineHeight: 21 },
  card: { padding: 22, borderRadius: 16, borderWidth: 1, borderColor: '#DCE6EF', backgroundColor: '#FFFFFF', gap: 18 },
  avatar: { alignSelf: 'center', padding: 14, backgroundColor: '#E9FAFC', borderRadius: 44 },
  name: { fontSize: 19, fontWeight: '600', color: '#233047', textAlign: 'center' },
  field: { borderTopWidth: 1, borderColor: '#EDF1F5', paddingTop: 14, gap: 4 },
  value: { fontSize: 15, color: '#334155' }, section: { fontSize: 16, fontWeight: '600', color: '#233047' },
  description: { color: '#52677B', fontSize: 14, lineHeight: 23 },
  danger: { flexDirection: 'row', gap: 10, alignSelf: 'flex-start', alignItems: 'center', padding: 13, borderRadius: 9, borderWidth: 1, borderColor: '#F0C7CB' },
  dangerText: { color: '#B43D42', fontSize: 14, fontWeight: '600' },
  overlay: { flex: 1, padding: 24, backgroundColor: '#162B4666', alignItems: 'center', justifyContent: 'center' },
  dialog: { width: '100%', maxWidth: 460, padding: 24, borderRadius: 18, backgroundColor: '#FFFFFF', gap: 20 },
  buttons: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', gap: 14 },
  confirm: { minWidth: 120, padding: 14, borderRadius: 8, backgroundColor: '#B43D42', alignItems: 'center' },
  white: { color: '#FFFFFF', fontWeight: '600' },
});
