import React, { useRef, useState } from 'react';
import { Alert, StyleSheet, TextInputInstance, View } from 'react-native';
import { icons } from '../assets/icons';
import {
  AppButton,
  AuthFooter,
  BrandLogo,
  InputField,
  OrDivider,
  ScreenContainer,
  ScreenHeader,
  TextLink,
} from '../components';
import { spacing } from '../theme';
import { User } from '../types';
import { findUser, normalizeEmail } from '../utils/validation';

type Props = {
  /** The users array filled by the Sign Up screen. */
  users: User[];
  /** Shows the Sign Up screen ("Sign Up" link). */
  onGoToSignUp: () => void;
  /** Email of the user who just registered, pre-filled for convenience. */
  initialEmail?: string;
};

type LoginErrors = Partial<Record<'email' | 'password', string>>;

export default function LoginScreen({
  users,
  onGoToSignUp,
  initialEmail = '',
}: Props) {
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<LoginErrors>({});

  const passwordRef = useRef<TextInputInstance>(null);

  const handleLogin = () => {
    const nextErrors: LoginErrors = {};
    if (!email.trim()) {
      nextErrors.email = 'Email is required';
    }
    if (!password) {
      nextErrors.password = 'Password is required';
    }
    setErrors(nextErrors);
    if (nextErrors.email || nextErrors.password) {
      return;
    }

    // Match the entered email and password against the users array.
    const user = findUser(users, email, password);
    if (user) {
      Alert.alert('User login successfully', `Welcome back, ${user.fullName}!`);
    } else {
      Alert.alert(
        'User not found',
        'No account matches this email and password.',
      );
    }
  };

  const handleForgotPassword = () => {
    if (!email.trim()) {
      setErrors({ email: 'Enter your email first to reset your password' });
      return;
    }
    const exists = users.some(user => user.email === normalizeEmail(email));
    if (!exists) {
      Alert.alert(
        'User not found',
        'No account is registered with this email.',
      );
      return;
    }
    Alert.alert(
      'Forgot Password',
      `An account exists for ${normalizeEmail(
        email,
      )}. Password reset needs an email server, which this offline app does not have yet.`,
    );
  };

  const handleSocialLogin = (provider: 'Google' | 'Facebook') => {
    Alert.alert(
      `Continue with ${provider}`,
      `${provider} sign-in is not connected yet. Please log in with your email and password.`,
    );
  };

  return (
    <ScreenContainer
      testID="login-screen"
      footer={
        <AuthFooter
          prompt="Don't have an account?"
          linkTitle="Sign Up"
          onPress={onGoToSignUp}
          testID="login-signup-link"
        />
      }
    >
      <View style={styles.logo}>
        <BrandLogo />
      </View>

      <ScreenHeader
        title={'Sign in to your\nAccount'}
        subtitle="Enter your email and password to log in"
      />

      <InputField
        label="Email"
        placeholder="Loisbecket@gmail.com"
        value={email}
        onChangeText={text => {
          setEmail(text);
          setErrors(current => ({ ...current, email: undefined }));
        }}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        textContentType="emailAddress"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
        error={errors.email}
        testID="login-email"
      />

      <InputField
        ref={passwordRef}
        label="Password"
        placeholder="*******"
        value={password}
        onChangeText={text => {
          setPassword(text);
          setErrors(current => ({ ...current, password: undefined }));
        }}
        secureTextEntry
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="done"
        onSubmitEditing={handleLogin}
        error={errors.password}
        containerStyle={styles.passwordField}
        testID="login-password"
      />

      <TextLink
        title="Forgot Password ?"
        onPress={handleForgotPassword}
        style={styles.forgot}
        testID="login-forgot"
      />

      <AppButton title="Log In" onPress={handleLogin} testID="login-submit" />

      <OrDivider />

      <AppButton
        title="Continue with Google"
        variant="outline"
        icon={icons.google}
        onPress={() => handleSocialLogin('Google')}
        style={styles.social}
        testID="login-google"
      />
      <AppButton
        title="Continue with Facebook"
        variant="outline"
        icon={icons.facebook}
        onPress={() => handleSocialLogin('Facebook')}
        testID="login-facebook"
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  logo: {
    marginBottom: spacing.lg,
  },
  passwordField: {
    marginBottom: spacing.md,
  },
  forgot: {
    alignSelf: 'flex-end',
    marginBottom: spacing.lg,
  },
  social: {
    marginBottom: 15,
  },
});
