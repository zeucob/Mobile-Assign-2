/**
 * Assignment 2 - Sign Up & Login (React Native CLI)
 *
 * No navigation library, no Redux, no Context API:
 * - `currentScreen` (useState) decides which screen is rendered (conditional rendering).
 * - `users` (useState) is the array of user objects filled by the Sign Up screen
 *   and searched by the Login screen.
 *
 * @format
 */

import React, { useState } from 'react';
import { Alert, StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import LoginScreen from './src/screens/LoginScreen';
import SignUpScreen from './src/screens/SignUpScreen';
import { colors } from './src/theme';
import { Screen, User } from './src/types';

function App() {
  // The app always starts on the Sign Up screen.
  const [currentScreen, setCurrentScreen] = useState<Screen>('signup');
  // Array of objects: { id, fullName, email, password, phone?, dob?, createdAt }
  const [users, setUsers] = useState<User[]>([]);
  const [lastRegisteredEmail, setLastRegisteredEmail] = useState('');

  const handleRegister = (newUser: User) => {
    setUsers(currentUsers => [...currentUsers, newUser]);
    setLastRegisteredEmail(newUser.email);
    // After a successful sign up, show the Login screen automatically.
    setCurrentScreen('login');
    Alert.alert(
      'Account created',
      `Welcome, ${newUser.fullName}! Please log in to continue.`,
    );
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <View style={styles.app}>
        {currentScreen === 'signup' ? (
          <SignUpScreen
            users={users}
            onRegister={handleRegister}
            onGoToLogin={() => setCurrentScreen('login')}
          />
        ) : (
          <LoginScreen
            users={users}
            initialEmail={lastRegisteredEmail}
            onGoToSignUp={() => setCurrentScreen('signup')}
          />
        )}
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: colors.background,
  },
});

export default App;
