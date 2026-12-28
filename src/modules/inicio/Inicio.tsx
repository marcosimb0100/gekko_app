import { styles } from './Inicio.styles';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { modules } from './Inicio.data';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.content}>
          <View style={styles.hero}>
            <View style={styles.badge}><Text style={styles.badgeText}>GEKKO · APP</Text></View>
            <Text style={styles.title}>Tu empresa,{ '\n' }más cerca de ti.</Text>
            <Text style={styles.description}>Una experiencia más simple para consultar información, dar seguimiento y mantenerte al día.</Text>
            <View style={styles.heroFooter}><View style={styles.dot} /><Text style={styles.caption}>Administración en movimiento</Text></View>
          </View>
          <View style={styles.sectionHeading}>
            <Text style={styles.heading}>Todo en un mismo lugar</Text>
            <Text style={styles.subheading}>Una primera vista de tu espacio Gekko</Text>
          </View>
          <View style={styles.modules}>
            {modules.map((item) => (
              <View key={item.title} style={styles.card}>
                <View style={styles.icon}><Text style={styles.iconText}>{item.icon}</Text></View>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardText}>{item.description}</Text>
              </View>
            ))}
          </View>
          <View style={styles.notice}>
            <Text style={styles.noticeTitle}>Tu espacio está conectado</Text>
            <Text style={styles.cardText}>Ya ingresaste con tu cuenta. Usa el menú inferior para navegar; los resúmenes operativos se integrarán en los siguientes pasos.</Text>
          </View>
          <Text style={styles.footer}>Gekko · Conecta tu operación</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

