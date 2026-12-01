/**
 * Design tokens taken from the Sign Up / Login reference images.
 * Every component reads its colours, sizes and spacing from here so the two
 * screens stay visually consistent.
 */

export const colors = {
  primary: '#1D61E7',
  primaryLight: '#4D81E7',
  link: '#4D81E7',
  text: '#1A1C1E',
  textMuted: '#6C7278',
  placeholder: '#ACB5BB',
  border: '#EDF1F3',
  outlineBorder: '#EFF0F6',
  background: '#FFFFFF',
  surface: '#F7F9FB',
  error: '#E5484D',
  white: '#FFFFFF',
  overlay: 'rgba(26, 28, 30, 0.45)',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  input: 10,
  button: 10,
  sheet: 20,
} as const;

export const fontSize = {
  caption: 12,
  body: 14,
  logo: 18,
  title: 32,
} as const;

export const sizes = {
  inputHeight: 46,
  buttonHeight: 48,
} as const;
