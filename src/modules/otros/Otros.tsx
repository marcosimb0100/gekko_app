import { styles } from './Otros.styles';
import { ScrollView, Text, View } from 'react-native';

export default function ExploreScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.brand}>GEKKO</Text>
        <Text style={styles.title}>Otros</Text>
        <Text style={styles.text}>La app será una extensión de tu plataforma Gekko para consultar información y dar seguimiento desde tu celular.</Text>
        <View style={styles.divider} />
        <Text style={styles.label}>Primera etapa</Text>
        <Text style={styles.text}>Diseño inicial de la aplicación. Aquí agregaremos las siguientes herramientas de tu app.</Text>
      </View>
    </ScrollView>
  );
}
