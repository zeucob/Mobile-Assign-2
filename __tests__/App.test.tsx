/**
 * Checks the assignment's functional requirements end to end:
 * - the app starts on Sign Up
 * - Register stores users in an array and switches to Login
 * - Login shows "User login successfully" / "User not found"
 *
 * @format
 */

import React from 'react';
import { Alert } from 'react-native';
import ReactTestRenderer, { ReactTestInstance } from 'react-test-renderer';
import App from '../App';

jest.mock('react-native-safe-area-context', () => {
  const inset = { top: 0, right: 0, bottom: 0, left: 0 };
  return {
    SafeAreaProvider: ({ children }: { children: React.ReactNode }) => children,
    useSafeAreaInsets: () => inset,
  };
});

let alertSpy: jest.SpyInstance;

beforeEach(() => {
  alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
});

afterEach(() => {
  alertSpy.mockRestore();
});

async function renderApp() {
  let renderer!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(async () => {
    renderer = ReactTestRenderer.create(<App />);
  });
  return renderer;
}

/**
 * Finds the element with this testID. With `handler`, returns the element that
 * actually receives that prop (e.g. the Pressable itself rather than its host View).
 */
function byId(
  renderer: ReactTestRenderer.ReactTestRenderer,
  testID: string,
  handler?: 'onPress' | 'onChangeText',
) {
  const matches = renderer.root.findAll(
    (node: ReactTestInstance) =>
      node.props.testID === testID &&
      (handler
        ? typeof node.props[handler] === 'function'
        : typeof node.type === 'string'),
  );
  if (matches.length === 0) {
    throw new Error(`No element with testID "${testID}"`);
  }
  // The innermost match is the real TextInput / Pressable, which is what a user's
  // typing or tap reaches (outer wrappers like DateField get their own handlers).
  return handler ? matches[matches.length - 1] : matches[0];
}

function exists(renderer: ReactTestRenderer.ReactTestRenderer, testID: string) {
  return (
    renderer.root.findAll(
      (node: ReactTestInstance) => node.props.testID === testID,
    ).length > 0
  );
}

async function type(
  renderer: ReactTestRenderer.ReactTestRenderer,
  testID: string,
  text: string,
) {
  await ReactTestRenderer.act(async () => {
    byId(renderer, testID, 'onChangeText').props.onChangeText(text);
  });
}

async function press(
  renderer: ReactTestRenderer.ReactTestRenderer,
  testID: string,
) {
  await ReactTestRenderer.act(async () => {
    byId(renderer, testID, 'onPress').props.onPress();
  });
}

async function register(
  renderer: ReactTestRenderer.ReactTestRenderer,
  user: { name: string; email: string; password: string },
) {
  await type(renderer, 'signup-fullname', user.name);
  await type(renderer, 'signup-email', user.email);
  await type(renderer, 'signup-dob', '18032004');
  await type(renderer, 'signup-phone', '4547260592');
  await type(renderer, 'signup-password', user.password);
  await press(renderer, 'signup-register');
}

test('shows the Sign Up screen first', async () => {
  const renderer = await renderApp();
  expect(exists(renderer, 'signup-screen')).toBe(true);
  expect(exists(renderer, 'login-screen')).toBe(false);
});

test('switches screens with the footer links (conditional rendering)', async () => {
  const renderer = await renderApp();
  await press(renderer, 'signup-login-link');
  expect(exists(renderer, 'login-screen')).toBe(true);
  expect(exists(renderer, 'signup-screen')).toBe(false);

  await press(renderer, 'login-signup-link');
  expect(exists(renderer, 'signup-screen')).toBe(true);
});

test('shows validation errors and stays on Sign Up when the form is empty', async () => {
  const renderer = await renderApp();
  await press(renderer, 'signup-register');

  expect(exists(renderer, 'signup-screen')).toBe(true);
  expect(byId(renderer, 'signup-fullname-error').props.children).toBe(
    'Full name is required',
  );
  expect(byId(renderer, 'signup-email-error').props.children).toBe(
    'Email is required',
  );
  expect(byId(renderer, 'signup-password-error').props.children).toBe(
    'Password is required',
  );
});

test('formats date of birth and phone number while typing', async () => {
  const renderer = await renderApp();
  await type(renderer, 'signup-dob', '18032004');
  await type(renderer, 'signup-phone', '4547260592');

  expect(byId(renderer, 'signup-dob').props.value).toBe('18/03/2004');
  expect(byId(renderer, 'signup-phone').props.value).toBe('(454) 726-0592');
});

test('Register saves the user and opens Login automatically', async () => {
  const renderer = await renderApp();
  await register(renderer, {
    name: 'Lois Becket',
    email: 'Loisbecket@gmail.com',
    password: 'secret123',
  });

  expect(exists(renderer, 'login-screen')).toBe(true);
  expect(alertSpy).toHaveBeenCalledWith(
    'Account created',
    expect.stringContaining('Lois Becket'),
  );
  // The registered email is pre-filled on the Login screen.
  expect(byId(renderer, 'login-email').props.value).toBe(
    'loisbecket@gmail.com',
  );
});

test('Login alerts "User login successfully" when email and password match', async () => {
  const renderer = await renderApp();
  await register(renderer, {
    name: 'Lois Becket',
    email: 'loisbecket@gmail.com',
    password: 'secret123',
  });
  alertSpy.mockClear();

  await type(renderer, 'login-email', 'LoisBecket@gmail.com ');
  await type(renderer, 'login-password', 'secret123');
  await press(renderer, 'login-submit');

  expect(alertSpy).toHaveBeenCalledTimes(1);
  expect(alertSpy.mock.calls[0][0]).toBe('User login successfully');
});

test('Login alerts "User not found" for a wrong password or unknown email', async () => {
  const renderer = await renderApp();
  await register(renderer, {
    name: 'Lois Becket',
    email: 'loisbecket@gmail.com',
    password: 'secret123',
  });
  alertSpy.mockClear();

  await type(renderer, 'login-password', 'wrong-password');
  await press(renderer, 'login-submit');
  expect(alertSpy.mock.calls[0][0]).toBe('User not found');

  await type(renderer, 'login-email', 'nobody@gmail.com');
  await type(renderer, 'login-password', 'secret123');
  await press(renderer, 'login-submit');
  expect(alertSpy.mock.calls[1][0]).toBe('User not found');
});

test('stores multiple users in the array and each can log in', async () => {
  const renderer = await renderApp();
  await register(renderer, {
    name: 'Lois Becket',
    email: 'lois@gmail.com',
    password: 'secret123',
  });
  await press(renderer, 'login-signup-link');
  await register(renderer, {
    name: 'Ali Khan',
    email: 'ali@umt.edu.pk',
    password: 'password1',
  });
  alertSpy.mockClear();

  await type(renderer, 'login-email', 'lois@gmail.com');
  await type(renderer, 'login-password', 'secret123');
  await press(renderer, 'login-submit');

  await type(renderer, 'login-email', 'ali@umt.edu.pk');
  await type(renderer, 'login-password', 'password1');
  await press(renderer, 'login-submit');

  expect(alertSpy.mock.calls.map(call => call[0])).toEqual([
    'User login successfully',
    'User login successfully',
  ]);
});

test('does not register the same email twice', async () => {
  const renderer = await renderApp();
  await register(renderer, {
    name: 'Lois Becket',
    email: 'lois@gmail.com',
    password: 'secret123',
  });
  await press(renderer, 'login-signup-link');
  await register(renderer, {
    name: 'Someone Else',
    email: 'LOIS@gmail.com',
    password: 'another1',
  });

  expect(exists(renderer, 'signup-screen')).toBe(true);
  expect(byId(renderer, 'signup-email-error').props.children).toBe(
    'An account with this email already exists',
  );
});

test('the eye button shows and hides the password', async () => {
  const renderer = await renderApp();
  expect(byId(renderer, 'signup-password').props.secureTextEntry).toBe(true);
  await press(renderer, 'signup-password-icon');
  expect(byId(renderer, 'signup-password').props.secureTextEntry).toBe(false);
  await press(renderer, 'signup-password-icon');
  expect(byId(renderer, 'signup-password').props.secureTextEntry).toBe(true);
});

test('social and forgot password buttons respond', async () => {
  const renderer = await renderApp();
  await press(renderer, 'signup-login-link');

  await press(renderer, 'login-google');
  await press(renderer, 'login-facebook');
  expect(alertSpy.mock.calls.map(call => call[0])).toEqual([
    'Continue with Google',
    'Continue with Facebook',
  ]);

  await press(renderer, 'login-forgot');
  expect(byId(renderer, 'login-email-error').props.children).toBe(
    'Enter your email first to reset your password',
  );
});
