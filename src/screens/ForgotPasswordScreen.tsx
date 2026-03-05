import { useState } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, View } from 'react-native';
import { AppButton } from '../components/ui/AppButton';
import { AppInput } from '../components/ui/AppInput';
import { AppScreen } from '../components/ui/AppScreen';
import { AppText } from '../components/ui/AppText';
import { useAuth } from '../hooks/useAuth';
import { colors, spacing } from '../theme';
import type { AuthStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<AuthStackParamList, 'ForgotPassword'>;

const STRINGS = {
  heading: 'RESET PASSWORD',
  subheading: 'Request a password reset email through Supabase.',
  email: 'Email',
  submit: 'Send Reset Email',
  toLogin: 'Back to login',
  success: 'If the account exists, a reset email has been sent.',
  genericError: 'Unable to start reset flow. Verify Supabase configuration.',
  submitting: 'Sending...',
} as const;

export function ForgotPasswordScreen({ navigation }: Props): React.JSX.Element {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleReset = async () => {
    setSubmitting(true);
    setMessage('');
    setErrorMessage('');

    try {
      await resetPassword(email);
      setMessage(STRINGS.success);
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage(STRINGS.genericError);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppScreen>
      <View style={styles.container}>
        <AppText variant="h1Section">{STRINGS.heading}</AppText>
        <AppText variant="body" color={colors.textSecondary}>
          {STRINGS.subheading}
        </AppText>
        <AppInput
          label={STRINGS.email}
          placeholder={STRINGS.email}
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        {errorMessage ? (
          <AppText variant="caption" color={colors.error}>
            {errorMessage}
          </AppText>
        ) : null}
        {message ? (
          <AppText variant="caption" color={colors.success}>
            {message}
          </AppText>
        ) : null}
        <View style={styles.actions}>
          <AppButton
            label={submitting ? STRINGS.submitting : STRINGS.submit}
            onPress={() => {
              void handleReset();
            }}
            disabled={submitting}
          />
          <AppButton
            label={STRINGS.toLogin}
            onPress={() => navigation.navigate('Login')}
            variant="secondary"
          />
        </View>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing.md,
  },
  actions: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
});
