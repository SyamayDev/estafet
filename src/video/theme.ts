import { Easing } from 'remotion';

// Token sama dengan web (Bagian 5.1). Semua komponen video memakai inline style.
export const color = {
  charcoal: '#1E1E1C',
  sand: '#D8CBB3',
  blue: '#2F6BFF',
  charcoal950: '#141413',
  charcoal800: '#262624',
  charcoal700: '#302F2C',
  lineDark: '#3A3935',
  sand50: '#F1EBDF',
  sand200: '#E6DCC9',
  sand400: '#C2B496',
  lineLight: '#B9AC92',
  mutedOnDark: '#A39882',
  mutedOnSand: '#4F493E',
  blue600: '#1F55E0',
  blue300: '#6E97FF',
  blue700: '#1A44B8',
  amber: '#E3A33B',
  rust: '#E2704F',
  white: '#FFFFFF',
} as const;

export const font = {
  sans: '"IBM Plex Sans", system-ui, sans-serif',
  serif: '"Instrument Serif", Georgia, serif',
  mono: '"IBM Plex Mono", ui-monospace, monospace',
} as const;

export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);

/** Margin aman di setiap sisi frame 1920×1080. */
export const SAFE = 96;

export const eyebrowStyle = {
  fontFamily: font.mono,
  fontWeight: 500,
  fontSize: 24,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: color.mutedOnDark,
} as const;

export const serifAccent = {
  fontFamily: font.serif,
  fontStyle: 'italic',
  fontWeight: 400,
} as const;
