import { StyleSheet, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { colors, spacing, typography } from '../../theme';
import { AppText } from '../ui/AppText';

export type SectionHeaderTone = 'light' | 'dark';
export type SectionHeaderAlign = 'left' | 'center';
export type SectionHeaderSize = 'large' | 'medium';

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  tone?: SectionHeaderTone;
  align?: SectionHeaderAlign;
  size?: SectionHeaderSize;
  uppercase?: boolean;
  style?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
  subtitleStyle?: StyleProp<TextStyle>;
}

export function SectionHeader({
  title,
  subtitle,
  tone = 'light',
  align = 'center',
  size = 'large',
  uppercase = true,
  style,
  titleStyle,
  subtitleStyle,
}: SectionHeaderProps): React.JSX.Element {
  const titleColor = tone === 'dark' ? colors.textInverse : colors.primary;
  const subtitleColor = tone === 'dark' ? colors.textInverseMuted : colors.textSecondary;

  return (
    <View style={[styles.container, align === 'center' ? styles.alignCenter : styles.alignLeft, style]}>
      <AppText
        color={titleColor}
        style={[
          styles.titleBase,
          size === 'large' ? styles.titleLarge : styles.titleMedium,
          align === 'center' ? styles.textCenter : styles.textLeft,
          titleStyle,
        ]}
        variant={size === 'large' ? 'h1Section' : 'h2Card'}
      >
        {uppercase ? title.toUpperCase() : title}
      </AppText>
      {subtitle ? (
        <AppText
          color={subtitleColor}
          style={[styles.subtitle, align === 'center' ? styles.textCenter : styles.textLeft, subtitleStyle]}
          variant="body"
        >
          {subtitle}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    rowGap: spacing.xs,
    width: '100%',
  },
  alignCenter: {
    alignItems: 'center',
  },
  alignLeft: {
    alignItems: 'flex-start',
  },
  titleBase: {
    ...typography.h1Section,
  },
  titleLarge: {
    ...typography.h1Section,
  },
  titleMedium: {
    ...typography.h2Card,
  },
  subtitle: {
    maxWidth: 320,
  },
  textCenter: {
    textAlign: 'center',
  },
  textLeft: {
    textAlign: 'left',
  },
});
