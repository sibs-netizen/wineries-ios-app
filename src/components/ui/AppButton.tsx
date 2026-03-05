import { ActivityIndicator, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { componentMetrics, colors, typography } from '../../theme';
import { AppText } from './AppText';

export type ButtonVariant = 'primary' | 'secondary' | 'outline';
export type ButtonSize = 'compact' | 'regular';

export interface AppButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  uppercase?: boolean;
  style?: StyleProp<ViewStyle>;
}

const SPINNER_COLOR_BY_VARIANT: Record<ButtonVariant, string> = {
  primary: colors.textInverse,
  secondary: colors.textInverse,
  outline: colors.accentBright,
};

const VISUAL_VARIANT_STYLE: Record<ButtonVariant, ViewStyle> = {
  primary: {
    backgroundColor: colors.accentBright,
    borderColor: colors.accentBright,
  },
  secondary: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  outline: {
    backgroundColor: 'transparent',
    borderColor: colors.accentBright,
  },
};

const VISUAL_DISABLED_VARIANT_STYLE: Record<ButtonVariant, ViewStyle> = {
  primary: {
    backgroundColor: colors.accentSoft,
    borderColor: colors.accentSoft,
  },
  secondary: {
    backgroundColor: colors.divider,
    borderColor: colors.divider,
  },
  outline: {
    backgroundColor: 'transparent',
    borderColor: colors.divider,
  },
};

const LABEL_VARIANT_COLOR: Record<ButtonVariant, string> = {
  primary: colors.textInverse,
  secondary: colors.textInverse,
  outline: colors.accentBright,
};

const LABEL_DISABLED_VARIANT_COLOR: Record<ButtonVariant, string> = {
  primary: colors.textSecondary,
  secondary: colors.textSecondary,
  outline: colors.textSecondary,
};

export function AppButton({
  label,
  onPress,
  variant = 'primary',
  size = 'compact',
  loading = false,
  disabled = false,
  fullWidth = false,
  uppercase = true,
  style,
}: AppButtonProps): React.JSX.Element {
  const isDisabled = disabled || loading;
  const displayLabel = uppercase ? label.toUpperCase() : label;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.pressable,
        fullWidth ? styles.fullWidth : styles.autoWidth,
        pressed && !isDisabled ? styles.pressed : undefined,
        style,
      ]}
    >
      <View
        style={[
          styles.visualBase,
          size === 'compact' ? styles.visualCompact : styles.visualRegular,
          variant === 'primary'
            ? styles.visualPrimary
            : variant === 'secondary'
              ? styles.visualSecondary
              : styles.visualOutline,
          isDisabled
            ? variant === 'primary'
              ? styles.visualPrimaryDisabled
              : variant === 'secondary'
                ? styles.visualSecondaryDisabled
                : styles.visualOutlineDisabled
            : undefined,
        ]}
      >
        {loading ? (
          <ActivityIndicator
            color={isDisabled ? LABEL_DISABLED_VARIANT_COLOR[variant] : SPINNER_COLOR_BY_VARIANT[variant]}
            size="small"
          />
        ) : null}
        <AppText
          color={isDisabled ? LABEL_DISABLED_VARIANT_COLOR[variant] : LABEL_VARIANT_COLOR[variant]}
          style={[
            styles.labelBase,
            size === 'compact' ? styles.labelCompact : styles.labelRegular,
          ]}
          variant={size === 'compact' ? 'buttonCompact' : 'buttonRegular'}
        >
          {displayLabel}
        </AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    justifyContent: 'center',
    minHeight: componentMetrics.button.touchTarget,
  },
  fullWidth: {
    alignSelf: 'stretch',
  },
  autoWidth: {
    alignSelf: 'flex-start',
  },
  visualBase: {
    alignItems: 'center',
    borderRadius: componentMetrics.button.pillRadius,
    borderWidth: componentMetrics.button.borderWidth,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: componentMetrics.button.contentGap,
  },
  visualCompact: {
    height: componentMetrics.button.compactHeight,
    paddingHorizontal: componentMetrics.button.compactHorizontalPadding,
  },
  visualRegular: {
    height: componentMetrics.button.regularHeight,
    paddingHorizontal: componentMetrics.button.regularHorizontalPadding,
  },
  visualPrimary: VISUAL_VARIANT_STYLE.primary,
  visualSecondary: VISUAL_VARIANT_STYLE.secondary,
  visualOutline: VISUAL_VARIANT_STYLE.outline,
  visualPrimaryDisabled: VISUAL_DISABLED_VARIANT_STYLE.primary,
  visualSecondaryDisabled: VISUAL_DISABLED_VARIANT_STYLE.secondary,
  visualOutlineDisabled: VISUAL_DISABLED_VARIANT_STYLE.outline,
  labelBase: {
    textAlign: 'center',
  },
  labelCompact: {
    ...typography.buttonCompact,
  },
  labelRegular: {
    ...typography.buttonRegular,
  },
  pressed: {
    opacity: 0.88,
  },
});
