/** A registered user. Every sign up adds one of these objects to the users array. */
export interface User {
  id: string;
  fullName: string;
  email: string;
  password: string;
  /** Optional, includes the country dial code, e.g. "+1 (454) 726-0592". */
  phone?: string;
  /** Optional, stored as DD/MM/YYYY. */
  dob?: string;
  createdAt: string;
}

/** The screens the app can show. Switching happens with conditional rendering in App.tsx. */
export type Screen = 'signup' | 'login';

export interface Country {
  code: string;
  name: string;
  dialCode: string;
  flag: string;
  /** "#" is a digit, anything else is inserted as typed. */
  phoneMask: string;
}
