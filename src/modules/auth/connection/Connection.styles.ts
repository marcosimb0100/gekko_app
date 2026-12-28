import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#F1F5F9' },
  card: { width: '100%', maxWidth: 460, backgroundColor: '#FFFFFF', borderRadius: 20, padding: 28, gap: 16, borderWidth: 1, borderColor: '#DCE6EF' },
  logo: { width: 220, maxWidth: '100%', height: 74, alignSelf: 'center', marginBottom: 8 },
  title: { color: '#263744', fontSize: 23, fontWeight: '600' },
  description: { color: '#64748B', fontSize: 14, lineHeight: 22 },
  label: { color: '#334155', fontSize: 14 },
  input: { borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 8, padding: 13, color: '#263744', fontSize: 14 },
  error: { color: '#B42318', fontSize: 13, lineHeight: 19 },
  button: { backgroundColor: '#00ACC1', borderRadius: 8, padding: 14, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontWeight: '600', fontSize: 15 },
  disabled: { opacity: 0.5 },
});
