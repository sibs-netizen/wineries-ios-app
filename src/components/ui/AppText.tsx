import { Text, StyleSheet, type TextStyle, type StyleProp } from 'react-native';
import { colors, typography, type TypographyToken } from '../../theme';

interface AppTextProps {
  children: React.ReactNode;
  variant?: TypographyToken;
  color?: string;
  style?: StyleProp<TextStyle>;
}

export function AppText({
  children,
  variant = 'body',
  color = colors.textPrimary,
  style,
}: AppTextProps): React.JSX.Element {
  return <Text style={[styles.base, typography[variant], { color }, style]}>{children}</Text>;
}

const styles = StyleSheet.create({
  base: {
    color: colors.textPrimary,
  },
});
