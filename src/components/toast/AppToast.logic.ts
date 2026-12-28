import { useEffect } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { ToastProps } from './AppToast.types';

export function useAppToast({ message, onClose }: ToastProps) {
  const insets = useSafeAreaInsets();
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, 6500);
    return () => clearTimeout(timer);
  }, [message, onClose]);
  return { top: Math.max(18, insets.top + 10) };
}
