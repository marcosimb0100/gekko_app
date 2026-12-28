import { styles } from './OperacionesCfdi.styles';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Text, View } from 'react-native';

export default function Screen() {
  return <View style={styles.screen}><View style={styles.card}>
    <FontAwesome name="cloud" size={32} color="#00ACC1" />
    <Text style={styles.title}>Operaciones CFDI</Text>
    <Text style={styles.text}>Próximamente encontrarás aquí las opciones de este módulo.</Text>
  </View></View>;
}
