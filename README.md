# Assignment 2: Sign Up & Login App (React Native CLI)

**Course:** Mobile Application Development (UMT)
**Framework:** React Native CLI 0.88 (not Expo), TypeScript

A two-screen React Native app with a **Sign Up** screen and a **Login** screen, built to match the reference images in the assignment. Screens switch with **conditional rendering** (no navigation library). All state uses **`useState`** (no Redux, no Context API). Every input and button is a **reusable component** configured through props, and only **core React Native components** are used (no UI library).

## Screenshots

These were taken from the app running on an Android emulator.

| Sign Up | Sign Up (filled) | Login |
| :---: | :---: | :---: |
| ![Sign Up](docs/screenshots/1-signup.png) | ![Sign Up filled](docs/screenshots/2-signup-filled.png) | ![Login](docs/screenshots/3-login.png) |

| Correct credentials | Wrong credentials | Date picker | Country picker |
| :---: | :---: | :---: | :---: |
| ![User login successfully](docs/screenshots/4-login-success.png) | ![User not found](docs/screenshots/5-user-not-found.png) | ![Date picker](docs/screenshots/6-date-picker.png) | ![Country picker](docs/screenshots/7-country-picker.png) |

## Requirements checklist

| Requirement | Where it is done |
| --- | --- |
| Two screens: Sign Up and Login | [`SignUpScreen.tsx`](src/screens/SignUpScreen.tsx), [`LoginScreen.tsx`](src/screens/LoginScreen.tsx) |
| App opens on the Sign Up screen | `useState<Screen>('signup')` in [`App.tsx`](App.tsx) |
| No navigation library: screens switch with conditional rendering | `currentScreen === 'signup' ? <SignUpScreen/> : <LoginScreen/>` in [`App.tsx`](App.tsx) |
| Reusable inputs, with differences handled by props | [`InputField.tsx`](src/components/InputField.tsx) is used for every field (label, placeholder, `secureTextEntry`, keyboard type, icons, error). [`DateField`](src/components/DateField.tsx) and [`PhoneField`](src/components/PhoneField.tsx) are built on top of it. |
| Reusable buttons | [`AppButton.tsx`](src/components/AppButton.tsx) with `variant="primary"` (Register, Log In) or `variant="outline"` (Google, Facebook) |
| All buttons pressable and functional | Register, Log In, back arrow, Login / Sign Up links, Forgot Password, Google, Facebook, show/hide password, calendar and country picker all respond |
| Register saves the user in an array of objects | `const [users, setUsers] = useState<User[]>([])` in [`App.tsx`](App.tsx). Each object has `fullName`, `email`, `password`, plus optional `phone` and `dob`. |
| Multiple users can be stored | `setUsers(current => [...current, newUser])` |
| After sign up, the Login screen shows automatically | `setCurrentScreen('login')` in `handleRegister` |
| Login checks the email and password against the array | `findUser()` in [`validation.ts`](src/utils/validation.ts) |
| Match: alert **"User login successfully"** | `LoginScreen.handleLogin` |
| No match: alert **"User not found"** | `LoginScreen.handleLogin` |
| No React Navigation, Redux, Context API or UI libraries | Only `react`, `react-native` and the template's `react-native-safe-area-context` (for status bar / notch spacing) are dependencies. Icons are PNG files in [`src/assets/icons`](src/assets/icons). |

## Features

- **Sign Up form:** Full Name, Email, Birth of date, Phone Number (with country flag picker) and Set Password.
- **Validation messages** under each field: required fields, valid email format, password of at least 6 characters, no duplicate email, a real date that is not in the future, and a complete phone number. Phone and date of birth are optional.
- **Auto formatting:** the date becomes `DD/MM/YYYY` and the phone number becomes `(454) 726-0592` as you type.
- **Calendar picker** (tap the calendar icon), built with core components. Tap the month title to jump to a year.
- **Show/hide password** with the eye icon on both password fields.
- **Login:** email matching ignores upper/lower case and extra spaces. The password must match exactly. The email of the user who just registered is filled in for you.
- **Forgot Password, Google and Facebook** buttons show an alert explaining that these need a server, which this assignment does not include.
- The keyboard does not cover the field you are typing in.

## Project structure

```
App.tsx                      Screen switching (conditional rendering) and the users array
src/
  screens/
    SignUpScreen.tsx         Sign Up form and Register logic
    LoginScreen.tsx          Login form, credential matching and alerts
  components/                Reusable UI built from core components
    InputField.tsx           Every text field (label, placeholder, secure text, icons, errors)
    AppButton.tsx            Primary and outline buttons (with optional icon)
    DateField.tsx            InputField + calendar icon + DatePickerModal
    DatePickerModal.tsx      Calendar sheet
    PhoneField.tsx           InputField + country flag picker
    SheetModal.tsx           Bottom sheet used by both pickers
    ScreenContainer.tsx      Safe area, scrolling and keyboard handling
    ScreenHeader.tsx         Big title + subtitle
    AuthFooter.tsx           "Already have an account? Login" row
    TextLink.tsx             Blue pressable text
    OrDivider.tsx            "Or" divider
    IconButton.tsx           Back arrow
    BrandLogo.tsx            Logo on the Login screen
  utils/validation.ts        Form validation, formatting and findUser()
  constants/countries.ts     Countries for the phone field
  theme/index.ts             Colours, spacing and sizes from the reference design
  types.ts                   User, Screen and Country types
  assets/icons/              PNG icons (1x, 2x, 3x)
__tests__/                   Jest tests
```

## How to run

You need a [React Native CLI environment](https://reactnative.dev/docs/set-up-your-environment): Node 22.11 or newer, JDK 17 and Android Studio with an emulator. For iOS you need a Mac with Xcode and CocoaPods.

```sh
git clone https://github.com/zeucob/Mobile-Assign-2.git
cd Mobile-Assign-2
npm install

# Terminal 1: start Metro
npm start

# Terminal 2: build and run on Android
npm run android

# iOS (macOS only)
cd ios && bundle install && bundle exec pod install && cd ..
npm run ios
```

## Tests

```sh
npm test       # 18 Jest tests
npm run lint   # ESLint
npx tsc        # TypeScript type check
```

The tests in [`__tests__/App.test.tsx`](__tests__/App.test.tsx) check the assignment's rules directly: the app starts on Sign Up, the screens switch, Register stores users and opens Login, correct details show "User login successfully", wrong details show "User not found", several users can be stored and log in, and duplicate emails are rejected.

## Note

As the assignment asks, users are kept in a `useState` array in memory. They are cleared when the app is closed or reloaded, so register again after restarting the app.
