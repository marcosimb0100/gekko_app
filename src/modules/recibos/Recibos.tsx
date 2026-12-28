import { styles } from './Recibos.styles';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { Text, View } from 'react-native';
export default function ReceiptsScreen() {
  return <View style={styles.screen}><View style={styles.card}><FontAwesome6 name="signature" solid size={32} color="#00ACC1" />
    <Text style={styles.title}>Firma de recibos</Text><Text style={styles.text}>Aquí podrás revisar y firmar tus recibos de entrega de dinero.</Text>
    <Text style={styles.note}>La consulta de recibos y la firma se conectarán en el siguiente paso.</Text></View></View>;
}
