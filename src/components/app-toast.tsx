import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = { message: string; onClose: () => void };
export default function AppToast({ message, onClose }: Props) {
  const insets = useSafeAreaInsets();
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, 6500);
    return () => clearTimeout(timer);
  }, [message, onClose]);
  if (!message) return null;
  return <View pointerEvents="box-none" style={[styles.container, { top: Math.max(18, insets.top + 10) }]}>
    <View accessibilityRole="alert" accessibilityLiveRegion="assertive" style={styles.toast}>
      <View style={styles.icon}><FontAwesome name="exclamation" size={13} color="#C5333D" /></View>
      <View style={styles.content}><Text style={styles.title}>Acceso</Text><Text style={styles.message}>{message}</Text></View>
      <Pressable accessibilityRole="button" accessibilityLabel="Cerrar aviso" hitSlop={10} onPress={onClose} style={styles.close}>
        <FontAwesome name="times" size={17} color="#AF3540" />
      </Pressable>
    </View>
  </View>;
}
const styles = StyleSheet.create({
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
