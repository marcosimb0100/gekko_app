import FontAwesome from '@expo/vector-icons/FontAwesome';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Recibos from '../recibos/Recibos';
import { useFinanzas } from './Finanzas.logic';
import { styles } from './Finanzas.styles';

export default function Finanzas() {
  const { wide, recibos, handleRecibos, handleVolver } = useFinanzas();

  if (recibos) {
    return <View style={styles.screen}>
      <Pressable accessibilityRole="button" accessibilityLabel="Volver a Finanzas" onPress={handleVolver} style={styles.back}>
        <FontAwesome name="angle-left" size={22} color="#008CA2" />
        <Text style={styles.backText}>Finanzas</Text>
      </Pressable>
      <Recibos />
    </View>;
  }

  return <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
    <View style={styles.panel}>
      <View style={styles.heading}>
        <FontAwesome name="money" size={25} color="#00ACC1" />
        <Text style={styles.title}>Finanzas</Text>
      </View>
      <View style={styles.grid}>
      <Pressable accessibilityRole="button" accessibilityLabel="Recibos" onPress={handleRecibos}
        style={({ pressed }) => [styles.option, wide ? styles.optionWide : styles.optionFull, pressed && styles.optionPressed]}>
        <View style={styles.icon}><FontAwesome6 name="signature" solid size={25} color="#008CA2" /></View>
        <Text style={styles.optionText}>Recibos</Text>
        <FontAwesome name="angle-right" size={22} color="#64748B" />
      </Pressable>
      </View>
    </View>
  </ScrollView>;
}