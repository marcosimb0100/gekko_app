import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F1F5F9' },
  header: { paddingHorizontal: 20, paddingVertical: 14, backgroundColor: '#FFFFFF', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderColor: '#DDE6EF' },
  brand: { fontSize: 22, fontWeight: '700', color: '#00ACC1' },
  actions: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16 },
  action: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 12 }, actionText: { color: '#008CA2', fontSize: 13 }, exit: { color: '#B43D42', fontSize: 13 },
  badge: { position: 'absolute', top: 0, right: -4, minWidth: 18, height: 18, paddingHorizontal: 4, borderRadius: 9, backgroundColor: '#D7444C', alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  profileIcon: { alignItems: 'center', paddingVertical: 8 },
  profileField: { gap: 5 },
  bottom: { backgroundColor: '#FFFFFF', flexDirection: 'row', padding: 10, gap: 6, borderTopWidth: 1, borderColor: '#DDE6EF' },
  tab: { flex: 1, flexDirection: 'row', gap: 9, paddingVertical: 14, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  selected: { backgroundColor: '#E4F8FB' }, tabText: { color: '#64748B', fontSize: 12, fontWeight: '600', textAlign: 'center' }, selectedText: { color: '#008CA2' },
  overlay: { flex: 1, backgroundColor: '#162B4666', justifyContent: 'center', alignItems: 'center', padding: 20 },
  dialog: { width: '100%', maxWidth: 520, maxHeight: '85%', backgroundColor: '#FFFFFF', padding: 22, borderRadius: 20, gap: 20 },
  title: { fontSize: 20, fontWeight: '600', color: '#263744' }, text: { fontSize: 13, lineHeight: 21, color: '#52677B' },
  notices: { maxHeight: 450 }, notice: { padding: 16, gap: 10, borderWidth: 1, borderColor: '#DDE6EF', borderRadius: 12, marginBottom: 12 }, newNotice: { backgroundColor: '#EEFCFE' },
  noticeHeading: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  noticeLogo: { width: 64, height: 24 },
  noticeTitle: { fontSize: 14, fontWeight: '600', color: '#263744' }, date: { color: '#64748B', fontSize: 11 },
  confirm: { backgroundColor: '#00ACC1', borderRadius: 8, padding: 14, alignItems: 'center' }, white: { color: '#FFFFFF', fontWeight: '600' },
});
