import {
  applyMask,
  findUser,
  formatDateInput,
  isValidEmail,
  parseDate,
  validateSignUp,
} from '../src/utils/validation';
import { User } from '../src/types';

const users: User[] = [
  {
    id: '1',
    fullName: 'Lois Becket',
    email: 'loisbecket@gmail.com',
    password: 'secret123',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
];

const validForm = {
  fullName: 'Ali Khan',
  email: 'ali@umt.edu.pk',
  dob: '18/03/2004',
  phoneDigits: '4547260592',
  phoneMask: '(###) ###-####',
  password: 'password1',
};

test('isValidEmail', () => {
  expect(isValidEmail('loisbecket@gmail.com')).toBe(true);
  expect(isValidEmail(' ali@umt.edu.pk ')).toBe(true);
  expect(isValidEmail('loisbecket@gmail')).toBe(false);
  expect(isValidEmail('lois becket@gmail.com')).toBe(false);
});

test('applyMask and formatDateInput', () => {
  expect(applyMask('4547260592', '(###) ###-####')).toBe('(454) 726-0592');
  expect(applyMask('454', '(###) ###-####')).toBe('(454');
  expect(formatDateInput('18032024')).toBe('18/03/2024');
  expect(formatDateInput('1803')).toBe('18/03');
});

test('parseDate rejects dates that do not exist', () => {
  expect(parseDate('18/03/2024')?.getDate()).toBe(18);
  expect(parseDate('31/02/2024')).toBeNull();
  expect(parseDate('2024-03-18')).toBeNull();
});

test('validateSignUp accepts a complete form', () => {
  expect(validateSignUp(validForm, users)).toEqual({});
});

test('validateSignUp treats phone and date of birth as optional', () => {
  expect(
    validateSignUp({ ...validForm, dob: '', phoneDigits: '' }, users),
  ).toEqual({});
});

test('validateSignUp flags bad input', () => {
  const errors = validateSignUp(
    {
      fullName: ' ',
      email: 'LoisBecket@gmail.com',
      dob: '01/01/2999',
      phoneDigits: '454',
      phoneMask: '(###) ###-####',
      password: '123',
    },
    users,
  );
  expect(errors).toEqual({
    fullName: 'Full name is required',
    email: 'An account with this email already exists',
    dob: 'Date of birth cannot be in the future',
    phone: 'Enter a complete phone number',
    password: 'Password must be at least 6 characters',
  });
});

test('findUser matches email (any case) and exact password', () => {
  expect(findUser(users, ' LoisBecket@Gmail.com ', 'secret123')?.id).toBe('1');
  expect(findUser(users, 'loisbecket@gmail.com', 'Secret123')).toBeUndefined();
  expect(findUser(users, 'other@gmail.com', 'secret123')).toBeUndefined();
});
