import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { componentMetrics, colors, spacing, typography } from '../../theme';
import { AppText } from './AppText';

export type AppInputTone = 'light' | 'dark';
export type AppInputVariant = 'default' | 'upload';

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

export interface AppInputProps extends Omit<TextInputProps, 'style' | 'placeholderTextColor'> {
  label: string;
  variant?: AppInputVariant;
  tone?: AppInputTone;
  errorMessage?: string;
  helperText?: string;
  disabled?: boolean;
  rightIconName?: IconName;
  onRightIconPress?: () => void;
  rightIconAccessibilityLabel?: string;
  uploadPrompt?: string;
  onUploadPress?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
}

const DEFAULT_UPLOAD_PROMPT = 'Upload Image and Videos';

export function AppInput({
  label,
  variant = 'default',
  tone = 'light',
  errorMessage,
  helperText,
  disabled = false,
  rightIconName,
  onRightIconPress,
  rightIconAccessibilityLabel,
  uploadPrompt = DEFAULT_UPLOAD_PROMPT,
  onUploadPress,
  multiline = false,
  numberOfLines = 1,
  placeholder,
  containerStyle,
  ...textInputProps
}: AppInputProps): React.JSX.Element {
  const hasError = Boolean(errorMessage);
  const isDark = tone === 'dark';

  const borderToneStyle = isDark ? styles.fieldBorderDark : styles.fieldBorderLight;
  const labelToneStyle = isDark ? styles.labelDark : styles.labelLight;
  const textToneStyle = isDark ? styles.inputTextDark : styles.inputTextLight;
  const placeholderColor = isDark ? colors.textInverseMuted : colors.textSecondary;
  const iconColor = hasError ? colors.error : isDark ? colors.textInverseMuted : colors.textTertiary;

  if (variant === 'upload') {
    return (
      <View style={[styles.container, containerStyle]}>
        <AppText style={[styles.labelBase, labelToneStyle]} variant="bodyStrong">
          {label}
        </AppText>
        <Pressable
          accessibilityRole="button"
          disabled={disabled}
          onPress={onUploadPress}
          style={[
            styles.uploadField,
            borderToneStyle,
            hasError ? styles.fieldBorderError : undefined,
            disabled ? styles.disabled : undefined,
          ]}
        >
          <MaterialCommunityIcons
            color={isDark ? colors.textInverse : colors.black}
            name="paperclip"
            size={componentMetrics.input.iconSize * 2}
          />
          <AppText color={placeholderColor} style={styles.uploadPrompt} variant="input">
            {uploadPrompt}
          </AppText>
        </Pressable>
        {hasError ? (
          <AppText color={colors.error} style={styles.message} variant="caption">
            {errorMessage}
          </AppText>
        ) : helperText ? (
          <AppText color={placeholderColor} style={styles.message} variant="caption">
            {helperText}
          </AppText>
        ) : null}
      </View>
    );
  }

  return (
    <View style={[styles.container, containerStyle]}>
      <AppText style={[styles.labelBase, labelToneStyle]} variant="bodyStrong">
        {label}
      </AppText>
      <View
        style={[
          styles.field,
          borderToneStyle,
          multiline ? styles.fieldMultiline : styles.fieldSingleLine,
          hasError ? styles.fieldBorderError : undefined,
          disabled ? styles.disabled : undefined,
        ]}
      >
        <TextInput
          autoCapitalize="none"
          editable={!disabled}
          multiline={multiline}
          numberOfLines={numberOfLines}
          placeholder={placeholder}
          placeholderTextColor={placeholderColor}
          style={[styles.input, textToneStyle, multiline ? styles.inputMultiline : styles.inputSingleLine]}
          {...textInputProps}
        />
        {rightIconName ? (
          <Pressable
            accessibilityLabel={rightIconAccessibilityLabel}
            accessibilityRole="button"
            disabled={!onRightIconPress || disabled}
            hitSlop={spacing.xs}
            onPress={onRightIconPress}
            style={styles.rightIconButton}
          >
            <MaterialCommunityIcons
              color={iconColor}
              name={rightIconName}
              size={componentMetrics.input.iconSize}
            />
          </Pressable>
        ) : null}
      </View>
      {hasError ? (
        <AppText color={colors.error} style={styles.message} variant="caption">
          {errorMessage}
        </AppText>
      ) : helperText ? (
        <AppText color={placeholderColor} style={styles.message} variant="caption">
          {helperText}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: componentMetrics.input.labelBottomGap,
  },
  labelBase: {
    letterSpacing: 0,
  },
  labelLight: {
    color: colors.textPrimary,
  },
  labelDark: {
    color: colors.textInverse,
  },
  field: {
    alignItems: 'center',
    borderRadius: componentMetrics.input.radius,
    borderWidth: componentMetrics.input.borderWidth,
    flexDirection: 'row',
    gap: componentMetrics.input.contentGap,
    paddingHorizontal: componentMetrics.input.horizontalPadding,
  },
  fieldSingleLine: {
    height: componentMetrics.input.fieldHeight,
  },
  fieldMultiline: {
    alignItems: 'flex-start',
    minHeight: componentMetrics.input.multilineMinHeight,
    paddingVertical: componentMetrics.input.verticalPadding,
  },
  fieldBorderLight: {
    backgroundColor: colors.surfaceWhite,
    borderColor: colors.border,
  },
  fieldBorderDark: {
    backgroundColor: 'transparent',
    borderColor: colors.borderDark,
  },
  fieldBorderError: {
    borderColor: colors.error,
  },
  input: {
    flex: 1,
    padding: 0,
    ...typography.input,
  },
  inputSingleLine: {
    height: componentMetrics.input.fieldHeight - componentMetrics.input.borderWidth * 2,
  },
  inputMultiline: {
    minHeight: componentMetrics.input.multilineMinHeight - componentMetrics.input.verticalPadding * 2,
    textAlignVertical: 'top',
  },
  inputTextLight: {
    color: colors.textPrimary,
  },
  inputTextDark: {
    color: colors.textInverse,
  },
  rightIconButton: {
    alignItems: 'center',
    height: componentMetrics.input.iconSize + spacing.sm,
    justifyContent: 'center',
    width: componentMetrics.input.iconSize + spacing.sm,
  },
  uploadField: {
    alignItems: 'center',
    borderRadius: componentMetrics.input.radius,
    borderStyle: 'dashed',
    borderWidth: componentMetrics.input.dashedBorderWidth,
    height: componentMetrics.input.uploadHeight,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  uploadPrompt: {
    textAlign: 'center',
  },
  message: {
    marginTop: 2,
  },
  disabled: {
    opacity: 0.55,
  },
});
