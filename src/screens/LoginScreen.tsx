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

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

const STRINGS = {
  heading: 'WELCOME BACK',
  subheading: 'Sign in to continue your wine journey.',
  email: 'Email',
  password: 'Password',
  signIn: 'Sign In',
  toSignUp: 'Create account',
  forgot: 'Forgot password',
  genericError: 'Unable to sign in. Check your credentials and Supabase configuration.',
} as const;

export function LoginScreen({ navigation }: Props): React.JSX.Element {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSignIn = async () => {
    setSubmitting(true);
    setErrorMessage('');

    try {
      await signIn({ email, password });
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
        </View>
        {errorMessage ? (
          <AppText variant="caption" color={colors.error}>
            {errorMessage}
          </AppText>
        ) : null}
        <View style={styles.actions}>
          <AppButton
            label={submitting ? APP_BUTTON_STRINGS.signingIn : STRINGS.signIn}
            onPress={() => {
              void handleSignIn();
            }}
            disabled={submitting}
          />
          <AppButton
            label={STRINGS.toSignUp}
            onPress={() => navigation.navigate('SignUp')}
            variant="secondary"
          />
          <AppButton
            label={STRINGS.forgot}
            onPress={() => navigation.navigate('ForgotPassword')}
            variant="outline"
            uppercase={false}
          />
        </View>
      </View>
    </AppScreen>
  );
}

const APP_BUTTON_STRINGS = {
  signingIn: 'Signing In...',
} as const;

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
