import { Platform, ViewStyle } from 'react-native';
import { colors } from './colors';

type ShadowMap = Record<string, ViewStyle>;

const iosShadowColor = colors.black;

export const shadows: ShadowMap = {
  none: {
    shadowColor: 'transparent',
    shadowOpacity: 0,
    shadowRadius: 0,
    shadowOffset: { width: 0, height: 0 },
    elevation: 0,
  },
  sm: {
    shadowColor: iosShadowColor,
    shadowOpacity: Platform.select({ ios: 0.08, android: 0.14 }) ?? 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  md: {
    shadowColor: iosShadowColor,
    shadowOpacity: Platform.select({ ios: 0.12, android: 0.2 }) ?? 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
} as const;
