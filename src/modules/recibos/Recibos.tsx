import Svg, { Path } from 'react-native-svg';
import { TextInput, Modal, ScrollView, FlatList, Pressable, Text, View } from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { styles } from './Recibos.styles';
import { useRecibos } from './Recibos.logic';

const money = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });

export default function ReceiptsScreen() {
  const { receiver, setReceiver, selected, strokes, saving, warning, valid, setWidth, handleDraw, handleClear, handleSave, handleSelect, items, busy, error, more, offset, handleRefresh, handlePrevious, handleNext } = useRecibos();
  return <><FlatList style={styles.screen} contentContainerStyle={styles.list}
    data={items} keyExtractor={item => item.id} refreshing={busy}
    onRefresh={handleRefresh}
    ListHeaderComponent={<Text style={styles.title}><FontAwesome6 name="signature" solid size={22} color="#00ACC1" /> Mis recibos de efectivo</Text>}
    ListEmptyComponent={<Text style={styles.text}>{busy ? 'Consultando...' : error || 'No tienes recibos en esta p\u00e1gina.'}</Text>}
    renderItem={({ item }) => <View style={styles.card}>
      <Text style={styles.status}>{item.estado}</Text>
      <Text style={styles.title}>{money.format(item.importe_centavos / 100)} MXN</Text>
      <Text style={styles.text}>{item.empresa} · {item.fecha.split('-').reverse().join('/')}</Text>
      <Text style={styles.text}>Acreedor: {item.acreedor}</Text>
      {!!item.recibido_por && <Text style={styles.text}>Recibió y firmó: {item.recibido_por}</Text>}
      <Text style={styles.text}>{item.concepto}</Text>
      <Text style={styles.text}>Caja: {item.caja}</Text>
      <Text selectable style={styles.code}>Recibo {item.id}</Text>
      {item.estado === 'Pendiente de firma' && <Pressable accessibilityRole="button" style={styles.button} onPress={() => handleSelect(item)}>
        <Text style={styles.label}><FontAwesome6 name="signature" solid size={16} color="white" /> Firmar</Text>
      </Pressable>}
    </View>}
    ListFooterComponent={<View style={styles.footer}>
      {offset > 0 && <Pressable accessibilityRole="button" disabled={busy} onPress={handlePrevious}><Text style={styles.status}>Anterior</Text></Pressable>}
      {more && <Pressable accessibilityRole="button" disabled={busy} onPress={handleNext}><Text style={styles.status}>Siguiente</Text></Pressable>}
    </View>} />
    <Modal visible={!!selected} transparent animationType="fade" onRequestClose={() => handleSelect(null)}>
      <ScrollView keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets style={styles.overlay} contentContainerStyle={styles.center}>
        {selected && <View style={styles.dialog}>
          <Text style={styles.title}>Firmar recibo</Text>
          <Text style={styles.text}>{selected.empresa} · {selected.concepto}</Text>
          <Text style={styles.text}>Acreedor: {selected.acreedor}</Text>
          <View style={{ gap: 6 }}>
            <Text style={styles.text}>Recibe y firma <Text style={styles.warning}>*</Text></Text>
            <TextInput accessibilityLabel="Recibe y firma" style={styles.input} value={receiver}
              onChangeText={setReceiver} maxLength={150} autoCapitalize="words" selectTextOnFocus
              editable={!saving && !strokes.length} placeholder="Nombre completo" placeholderTextColor="#64748B" />
            <Text style={styles.code}>{strokes.length ? 'Para cambiar el nombre, borra la firma.' : 'Si recibe otra persona, escribe su nombre completo.'}</Text>
          </View>
          <Text style={styles.text}>Confirmo que recibí {money.format(selected.importe_centavos / 100)} MXN en efectivo.</Text>
          <Text style={styles.code}>Firma dentro del recuadro con el dedo o el mouse.</Text>
          <View style={styles.pad} onLayout={e => setWidth(e.nativeEvent.layout.width)}
            onStartShouldSetResponder={() => !saving && !!receiver.trim()} onResponderTerminationRequest={() => false}
            onResponderGrant={e => handleDraw(e, true)} onResponderMove={e => handleDraw(e, false)}>
            <View pointerEvents="none" style={{ flex: 1 }}>
              <Svg width="100%" height="100%" viewBox="0 0 1000 500">
                <Path d="M60 415 H940" stroke="#B7C9D7" strokeWidth={2} />
                {strokes.map((line, i) => <Path key={i} d={'M' + line.map(p => p.join(' ')).join(' L')} fill="none"
                  stroke="#153352" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />)}
              </Svg>
            </View>
          </View>
          <View style={styles.footer}>
            <Pressable accessibilityRole="button" disabled={saving} onPress={() => handleSelect(null)}><Text style={styles.status}>Cancelar</Text></Pressable>
            <Pressable accessibilityRole="button" disabled={saving} onPress={handleClear}><Text style={styles.status}>Borrar firma</Text></Pressable>
          </View>
          {!!warning && <Text style={styles.warning}>{warning}</Text>}
          <Pressable accessibilityRole="button" disabled={!valid || saving} style={[styles.button, (!valid || saving) && styles.disabled]} onPress={handleSave}>
            <Text style={styles.label}>{saving ? 'Guardando...' : 'Guardar firma'}</Text>
          </Pressable>
        </View>}
      </ScrollView>
    </Modal></>;
}
