import { DefaultTheme, type Theme } from '@react-navigation/native';
import { colors } from './colors';
import { fontFamilies, typography, type TypographyToken } from './typography';
import { spacing } from './spacing';
import { shadows } from './shadows';
import { componentMetrics } from './components';

export const navigationTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary,
    background: colors.bgCanvas,
    card: colors.surfaceWhite,
    text: colors.textPrimary,
    border: colors.border,
    notification: colors.accent,
  },
};

export const theme = {
  colors,
  spacing,
  typography,
  fontFamilies,
  shadows,
  componentMetrics,
} as const;

export type AppTheme = typeof theme;

export { colors, fontFamilies, shadows, spacing, typography };
export type { TypographyToken };
export { componentMetrics };
