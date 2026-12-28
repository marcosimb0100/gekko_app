import type { ComponentProps } from 'react';
import type { Pressable } from 'react-native';
import type FontAwesome from '@expo/vector-icons/FontAwesome';
import type { TabTriggerSlotProps } from 'expo-router/ui';

export type TabButtonProps = Omit<TabTriggerSlotProps, 'ref'> & Pick<ComponentProps<typeof Pressable>, 'ref'> & { icon: ComponentProps<typeof FontAwesome>['name'] };
