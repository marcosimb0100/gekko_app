import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { position: 'absolute', left: 16, right: 16, alignItems: 'flex-end', zIndex: 1000 },
  toast: { width: '100%', maxWidth: 410, flexDirection: 'row', alignItems: 'flex-start', gap: 12,
    padding: 16, backgroundColor: '#FFF5F5', borderWidth: 1, borderColor: '#F6C6C8', borderLeftWidth: 4,
    borderLeftColor: '#D7444C', borderRadius: 12, boxShadow: '0px 6px 24px rgba(35, 48, 71, 0.12)' },
  icon: { width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, borderColor: '#D7444C', alignItems: 'center', justifyContent: 'center' },
  iconText: { color: '#C5333D', fontSize: 14, fontWeight: '700' },
  content: { flex: 1, gap: 5 }, title: { color: '#B4232E', fontSize: 14, fontWeight: '700' },
  message: { color: '#65434B', fontSize: 13, lineHeight: 20 }, close: { paddingHorizontal: 3 },
  closeText: { color: '#AF3540', fontSize: 23, lineHeight: 23 },
});
