import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Pressable, Text, View } from 'react-native';
import { useAppToast } from './AppToast.logic';
import { styles } from './AppToast.styles';
import type { ToastProps } from './AppToast.types';

export default function AppToast({ message, onClose }: ToastProps) {
  const { top } = useAppToast({ message, onClose });
  if (!message) return null;
  return <View pointerEvents="box-none" style={[styles.container, { top }]}>
    <View accessibilityRole="alert" accessibilityLiveRegion="assertive" style={styles.toast}>
      <View style={styles.icon}><FontAwesome name="exclamation" size={13} color="#C5333D" /></View>
      <View style={styles.content}><Text style={styles.title}>Acceso</Text><Text style={styles.message}>{message}</Text></View>
      <Pressable accessibilityRole="button" accessibilityLabel="Cerrar aviso" hitSlop={10} onPress={onClose} style={styles.close}>
        <FontAwesome name="times" size={17} color="#AF3540" />
      </Pressable>
    </View>
  </View>;
}
