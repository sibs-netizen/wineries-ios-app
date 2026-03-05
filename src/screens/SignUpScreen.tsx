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

type Props = NativeStackScreenProps<AuthStackParamList, 'SignUp'>;

const STRINGS = {
  heading: 'CREATE ACCOUNT',
  subheading: 'Sign up with Supabase auth.',
  email: 'Email',
  password: 'Password',
  confirmPassword: 'Confirm Password',
  signUp: 'Sign Up',
  toLogin: 'Back to login',
  mismatch: 'Passwords do not match.',
  genericError: 'Unable to sign up. Verify Supabase config and try again.',
  success: 'Account created. Check your email for confirmation if enabled.',
  submitting: 'Creating Account...',
} as const;

export function SignUpScreen({ navigation }: Props): React.JSX.Element {
  const { signUp } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSignUp = async () => {
    if (password !== confirmPassword) {
      setErrorMessage(STRINGS.mismatch);
      setMessage('');
      return;
    }

    setSubmitting(true);
    setErrorMessage('');
    setMessage('');

    try {
      await signUp({ email, password });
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
        <View style={styles.form}>
          <AppInput
            label={STRINGS.email}
            placeholder={STRINGS.email}
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          <AppInput
            label={STRINGS.password}
            placeholder={STRINGS.password}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          <AppInput
            label={STRINGS.confirmPassword}
            placeholder={STRINGS.confirmPassword}
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
        </View>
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
            label={submitting ? STRINGS.submitting : STRINGS.signUp}
            onPress={() => {
              void handleSignUp();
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
  form: {
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  actions: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
});
