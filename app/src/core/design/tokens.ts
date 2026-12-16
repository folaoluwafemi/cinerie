/**
 * Cinerie UI tokens.
 *
 * The app UI is deliberately restrained: a pure grayscale (black and white), one orange for the
 * primary action and the "lit" (active / yours) state, and nothing else.
 * The brand's fancier pieces (beam, light pool, spill, image grade, tickets)
 * belong to the landing page and marketing, not to these tokens.
 *
 * Source of truth for the sheet: app/design-system/index.html
 */

/**
 * Neutral grayscale, black to white, no colour cast. 13 steps.
 * Every neutral role is a step, and dark mode is the same role at the mirrored
 * step (12 - n). Change a step here and both themes stay consistent.
 */
export const gray = {
  0: '#FFFFFF',
  1: '#F6F6F6',
  2: '#EBEBEB',
  3: '#DCDCDC',
  4: '#C4C4C4',
  5: '#A0A0A0',
  6: '#7A7A7A',
  7: '#5C5C5C',
  8: '#3F3F3F',
  9: '#2A2A2A',
  10: '#1A1A1A',
  11: '#0D0D0D',
  12: '#000000',
} as const;

type Step = keyof typeof gray;

/** neutral role -> light step (dark uses 12 - step) */
const neutralSteps = {
  bg: 0, //           white / black
  surface: 1, //      cards, sheets
  raised: 2, //       things on a surface: secondary buttons, toasts
  border: 3, //       hairlines and dividers
  borderStrong: 4, // decorative strong borders
  disabled: 5, //     disabled text and icons
  outline: 6, //      form control edges (3:1 against bg); same in both themes
  textMuted: 7, //    secondary text
  text: 11, //        primary text
} as const;

const neutrals = (mode: 'light' | 'dark') =>
  Object.fromEntries(
    Object.entries(neutralSteps).map(([role, n]) => [
      role,
      gray[(mode === 'light' ? n : 12 - n) as Step],
    ]),
  ) as Record<keyof typeof neutralSteps, string>;

export const colors = {
  light: {
    ...neutrals('light'),
    primary: '#C2431F',
    onPrimary: '#FFFFFF',
    primaryText: '#B03A18', // orange used as text or icon
    primarySubtle: '#FDEBE4', // selected-row / chip background
    success: '#2A7248',
    danger: '#B3363F',
    overlay: 'rgba(0,0,0,0.45)',
  },
  dark: {
    ...neutrals('dark'),
    primary: '#E2512C',
    onPrimary: '#0D0D0D',
    primaryText: '#EE6A43',
    primarySubtle: '#2A140D',
    success: '#5DB27C',
    danger: '#F0838A',
    overlay: 'rgba(0,0,0,0.6)',
  },
} as const;

export type ColorScheme = keyof typeof colors;
export type ColorToken = keyof (typeof colors)['dark'];

export const spacing = {
  0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 12: 48, 16: 64,
} as const;

export const radius = { sm: 8, md: 12, lg: 16, xl: 24, full: 999 } as const;

export const fonts = {
  heading: 'RadioCanadaBig', // 600
  body: 'FunnelSans', // 400, 600
  mono: 'FragmentMono', // counters, streaks, small labels
} as const;

/** size / lineHeight / weight / tracking(em) */
export const type = {
  display: { size: 34, line: 38, weight: '600', tracking: -0.02, font: 'heading' },
  h1: { size: 26, line: 30, weight: '600', tracking: -0.015, font: 'heading' },
  h2: { size: 20, line: 26, weight: '600', tracking: -0.01, font: 'heading' },
  h3: { size: 17, line: 22, weight: '600', tracking: 0, font: 'heading' },
  body: { size: 16, line: 24, weight: '400', tracking: 0, font: 'body' },
  bodyStrong: { size: 16, line: 24, weight: '600', tracking: 0, font: 'body' },
  small: { size: 14, line: 20, weight: '400', tracking: 0, font: 'body' },
  caption: { size: 12, line: 16, weight: '400', tracking: 0, font: 'body' },
  mono: { size: 13, line: 18, weight: '400', tracking: 0.02, font: 'mono' },
  monoLabel: { size: 11, line: 14, weight: '400', tracking: 0.1, font: 'mono' }, // uppercase
} as const;

export const control = {
  height: { sm: 36, md: 44, lg: 52 }, // 44 minimum touch target for md and up
  iconSize: { sm: 20, md: 24 },
} as const;

export const motion = {
  fast: 120,
  base: 180,
  slow: 280,
  easing: [0.2, 0, 0, 1] as const,
  pressScale: 0.98,
} as const;

export const poster = { ratio: 2 / 3, radius: radius.md } as const;
