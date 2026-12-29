import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(15,30,45,0.55)' },
  center: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 14 },
  dialog: { backgroundColor: 'white', width: '100%', maxWidth: 570, borderRadius: 18, padding: 18, gap: 12 },
  input: { paddingHorizontal: 12, minHeight: 46, borderWidth: 1, borderColor: '#9EAFBF', borderRadius: 8, fontSize: 16, color: '#153352' },
  pad: { width: '100%', aspectRatio: 2, backgroundColor: '#F1F6FA', borderRadius: 10, overflow: 'hidden', touchAction: 'none' },
  button: { backgroundColor: '#00798B', borderRadius: 10, minHeight: 46, alignItems: 'center', justifyContent: 'center', marginTop: 6 },
  label: { color: 'white', fontWeight: '600', fontSize: 16 },
  disabled: { opacity: 0.45 },
  warning: { color: '#B42318' },
  screen: { flex: 1, backgroundColor: '#F1F5F9' },
  list: { padding: 18, gap: 14 },
  card: { padding: 18, gap: 8, backgroundColor: '#FFF', borderRadius: 16 },
  title: { color: '#263744', fontSize: 22, fontWeight: '600' },
  status: { color: '#007387', fontWeight: '600', paddingVertical: 8 },
  text: { color: '#435A70', fontSize: 15 },
  code: { color: '#52677B', fontSize: 12 },
  footer: { flexDirection: 'row', justifyContent: 'space-between' },
});
