import { useState } from 'react';
import { useWindowDimensions } from 'react-native';

export function useFinanzas() {
  const { width } = useWindowDimensions();
  const [recibos, setRecibos] = useState(false);
  const handleRecibos = () => setRecibos(true);
  const handleVolver = () => setRecibos(false);
  return { wide: width >= 768, recibos, handleRecibos, handleVolver };
}