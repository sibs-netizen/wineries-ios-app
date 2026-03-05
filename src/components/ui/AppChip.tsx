import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { AppText } from './AppText';
import { colors, componentMetrics, typography } from '../../theme';

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

export type ChipTone = 'light' | 'dark';
export type ChipIntent = 'primary' | 'olive' | 'neutral';
export type ChipVariant = 'outlined' | 'filled';

export interface AppChipProps {
  label: string;
  tone?: ChipTone;
  intent?: ChipIntent;
  variant?: ChipVariant;
  selected?: boolean;
  leadingIconName?: IconName;
  trailingIconName?: IconName;
  disabled?: boolean;
  onPress?: () => void;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

export function AppChip({
  label,
  tone = 'light',
  intent = 'primary',
  variant = 'outlined',
  selected = false,
  leadingIconName,
  trailingIconName,
  disabled = false,
  onPress,
  accessibilityLabel,
  style,
}: AppChipProps): React.JSX.Element {
  const isDark = tone === 'dark';
  const isFilled = selected || variant === 'filled';

  const visualStyle = getChipVisualStyle({ intent, isDark, isFilled });
  const textColor = getChipTextColor({ intent, isDark, isFilled });

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityState={{ disabled, selected }}
      disabled={disabled || !onPress}
      onPress={onPress}
      style={({ pressed }) => [styles.touchTarget, pressed && onPress && !disabled ? styles.pressed : undefined, style]}
    >
      <View
        style={[
          styles.chip,
          visualStyle,
          disabled ? styles.disabled : undefined,
        ]}
      >
        {leadingIconName ? (
          <MaterialCommunityIcons color={textColor} name={leadingIconName} size={componentMetrics.chip.iconSize} />
        ) : null}
        <AppText color={textColor} style={styles.label} variant="chip">
          {label}
        </AppText>
        {trailingIconName ? (
          <MaterialCommunityIcons color={textColor} name={trailingIconName} size={componentMetrics.chip.iconSize} />
        ) : null}
      </View>
    </Pressable>
  );
}

function getChipVisualStyle({
  intent,
  isDark,
  isFilled,
}: {
  intent: ChipIntent;
  isDark: boolean;
  isFilled: boolean;
}): ViewStyle {
  if (isFilled) {
    if (isDark && intent === 'neutral') {
      return styles.visualFilledNeutralDark;
    }

    return styles.visualFilled;
  }

  if (isDark) {
    return styles.visualOutlinedDark;
  }

  if (intent === 'olive') {
    return styles.visualOutlinedOlive;
  }

  if (intent === 'neutral') {
    return styles.visualOutlinedNeutral;
  }

  return styles.visualOutlinedPrimary;
}

function getChipTextColor({
  intent,
  isDark,
  isFilled,
}: {
  intent: ChipIntent;
  isDark: boolean;
  isFilled: boolean;
}): string {
  if (isFilled) {
    return colors.textInverse;
  }

  if (isDark) {
    return colors.textTertiary;
  }

  if (intent === 'olive') {
    return colors.oliveTag;
  }

  if (intent === 'neutral') {
    return colors.textSecondary;
  }

  return colors.primary;
}

const styles = StyleSheet.create({
  touchTarget: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    minHeight: componentMetrics.chip.touchTarget,
  },
  chip: {
    alignItems: 'center',
    borderRadius: componentMetrics.chip.radius,
    borderWidth: componentMetrics.chip.borderWidth,
    columnGap: componentMetrics.chip.contentGap,
    flexDirection: 'row',
    height: componentMetrics.chip.height,
    paddingHorizontal: componentMetrics.chip.horizontalPadding,
  },
  visualFilled: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  visualFilledNeutralDark: {
    backgroundColor: colors.primaryDark,
    borderColor: colors.primaryDark,
  },
  visualOutlinedPrimary: {
    backgroundColor: colors.bgSurface,
    borderColor: colors.primary,
  },
  visualOutlinedOlive: {
    backgroundColor: colors.bgSurface,
    borderColor: colors.oliveTag,
  },
  visualOutlinedNeutral: {
    backgroundColor: colors.bgSurface,
    borderColor: colors.border,
  },
  visualOutlinedDark: {
    backgroundColor: 'transparent',
    borderColor: colors.borderDark,
  },
  label: {
    ...typography.chip,
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.82,
  },
});
