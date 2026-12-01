import { User } from '../types';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const MIN_PASSWORD_LENGTH = 6;

export const normalizeEmail = (email: string): string =>
  email.trim().toLowerCase();

export const isValidEmail = (email: string): boolean =>
  EMAIL_REGEX.test(email.trim());

/** Fills the "#" slots of a mask with digits, e.g. "4547260592" + "(###) ###-####". */
export function applyMask(digits: string, mask: string): string {
  let output = '';
  let index = 0;
  for (const char of mask) {
    if (index >= digits.length) {
      break;
    }
    if (char === '#') {
      output += digits[index];
      index += 1;
    } else {
      output += char;
    }
  }
  return output;
}

export const maskDigitCount = (mask: string): number =>
  mask.split('#').length - 1;

/** Formats free typing into DD/MM/YYYY. */
export function formatDateInput(text: string): string {
  return applyMask(text.replace(/\D/g, '').slice(0, 8), '##/##/####');
}

export const pad2 = (value: number): string => String(value).padStart(2, '0');

export const formatDate = (date: Date): string =>
  `${pad2(date.getDate())}/${pad2(date.getMonth() + 1)}/${date.getFullYear()}`;

/** Parses DD/MM/YYYY into a Date, or returns null when the date does not exist. */
export function parseDate(value: string): Date | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim());
  if (!match) {
    return null;
  }
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);
  const exists =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day;
  return exists ? date : null;
}

export interface SignUpForm {
  fullName: string;
  email: string;
  dob: string;
  phoneDigits: string;
  phoneMask: string;
  password: string;
}

export type SignUpErrors = Partial<
  Record<'fullName' | 'email' | 'dob' | 'phone' | 'password', string>
>;

/** Returns an error message per invalid field. An empty object means the form is valid. */
export function validateSignUp(
  form: SignUpForm,
  users: User[],
  today: Date = new Date(),
): SignUpErrors {
  const errors: SignUpErrors = {};

  if (!form.fullName.trim()) {
    errors.fullName = 'Full name is required';
  } else if (form.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name';
  }

  if (!form.email.trim()) {
    errors.email = 'Email is required';
  } else if (!isValidEmail(form.email)) {
    errors.email = 'Enter a valid email address';
  } else if (users.some(user => user.email === normalizeEmail(form.email))) {
    errors.email = 'An account with this email already exists';
  }

  // Date of birth and phone are optional, but must be valid when filled in.
  if (form.dob.trim()) {
    const date = parseDate(form.dob);
    if (!date) {
      errors.dob = 'Use the format DD/MM/YYYY';
    } else if (date.getTime() > today.getTime()) {
      errors.dob = 'Date of birth cannot be in the future';
    }
  }

  if (
    form.phoneDigits &&
    form.phoneDigits.length !== maskDigitCount(form.phoneMask)
  ) {
    errors.phone = 'Enter a complete phone number';
  }

  if (!form.password) {
    errors.password = 'Password is required';
  } else if (form.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters`;
  }

  return errors;
}

/** Finds the user whose email and password both match. Email matching ignores case and spaces. */
export function findUser(
  users: User[],
  email: string,
  password: string,
): User | undefined {
  const target = normalizeEmail(email);
  return users.find(
    user => user.email === target && user.password === password,
  );
}
