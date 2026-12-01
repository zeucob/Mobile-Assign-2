import React, { useRef, useState } from 'react';
import { StyleSheet, TextInputInstance } from 'react-native';
import { icons } from '../assets/icons';
import {
  AppButton,
  AuthFooter,
  DateField,
  IconButton,
  InputField,
  PhoneField,
  ScreenContainer,
  ScreenHeader,
} from '../components';
import { DEFAULT_COUNTRY } from '../constants/countries';
import { spacing } from '../theme';
import { Country, User } from '../types';
import {
  applyMask,
  normalizeEmail,
  SignUpErrors,
  validateSignUp,
} from '../utils/validation';

type Props = {
  /** Users registered so far (used to block duplicate emails). */
  users: User[];
  /** Called with the new user object when Register succeeds. */
  onRegister: (user: User) => void;
  /** Shows the Login screen (back arrow and "Login" link). */
  onGoToLogin: () => void;
};

export default function SignUpScreen({
  users,
  onRegister,
  onGoToLogin,
}: Props) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [country, setCountry] = useState<Country>(DEFAULT_COUNTRY);
  const [phoneDigits, setPhoneDigits] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<SignUpErrors>({});

  const emailRef = useRef<TextInputInstance>(null);

  const clearError = (field: keyof SignUpErrors) =>
    setErrors(current =>
      current[field] ? { ...current, [field]: undefined } : current,
    );

  const handleRegister = () => {
    const nextErrors = validateSignUp(
      {
        fullName,
        email,
        dob,
        phoneDigits,
        phoneMask: country.phoneMask,
        password,
      },
      users,
    );
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      return;
    }

    const newUser: User = {
      id: `${Date.now()}-${users.length + 1}`,
      fullName: fullName.trim(),
      email: normalizeEmail(email),
      password,
      phone: phoneDigits
        ? `${country.dialCode} ${applyMask(phoneDigits, country.phoneMask)}`
        : undefined,
      dob: dob || undefined,
      createdAt: new Date().toISOString(),
    };
    onRegister(newUser);
  };

  return (
    <ScreenContainer
      testID="signup-screen"
      footer={
        <AuthFooter
          prompt="Already have an account?"
          linkTitle="Login"
          onPress={onGoToLogin}
          testID="signup-login-link"
        />
      }
    >
      <IconButton
        icon={icons.back}
        onPress={onGoToLogin}
        accessibilityLabel="Go back to login"
        style={styles.back}
        testID="signup-back"
      />

      <ScreenHeader title="Sign up" subtitle="Create an account to continue!" />

      <InputField
        label="Full Name"
        placeholder="Lois Becket"
        value={fullName}
        onChangeText={text => {
          setFullName(text);
          clearError('fullName');
        }}
        autoCapitalize="words"
        autoComplete="name"
        textContentType="name"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => emailRef.current?.focus()}
        error={errors.fullName}
        testID="signup-fullname"
      />

      <InputField
        ref={emailRef}
        label="Email"
        placeholder="Loisbecket@gmail.com"
        value={email}
        onChangeText={text => {
          setEmail(text);
          clearError('email');
        }}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        textContentType="emailAddress"
        error={errors.email}
        testID="signup-email"
      />

      <DateField
        label="Birth of date"
        placeholder="18/03/2024"
        value={dob}
        onChangeText={text => {
          setDob(text);
          clearError('dob');
        }}
        error={errors.dob}
        testID="signup-dob"
      />

      <PhoneField
        label="Phone Number"
        country={country}
        onCountryChange={setCountry}
        digits={phoneDigits}
        onDigitsChange={value => {
          setPhoneDigits(value);
          clearError('phone');
        }}
        error={errors.phone}
        testID="signup-phone"
      />

      <InputField
        label="Set Password"
        placeholder="*******"
        value={password}
        onChangeText={text => {
          setPassword(text);
          clearError('password');
        }}
        secureTextEntry
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="done"
        onSubmitEditing={handleRegister}
        error={errors.password}
        testID="signup-password"
      />

      <AppButton
        title="Register"
        onPress={handleRegister}
        style={styles.submit}
        testID="signup-register"
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  back: {
    marginBottom: spacing.lg,
  },
  submit: {
    marginTop: spacing.sm,
  },
});
