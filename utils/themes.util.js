import { createTheme } from '@mui/material/styles';

// Error/warning/info/success stay IDENTICAL across every theme below. A red
// alert must always mean "error" and nothing else - letting a role's brand
// color bleed into semantic colors would make the UI unreadable (e.g. a
// green-brand role showing a "green" error chip that looks like success).
const SEMANTIC_PALETTE = {
  error: { main: '#D32F2F', light: '#EF5350', dark: '#B71C1C' },
  warning: { main: '#ED6C02', light: '#FF9800', dark: '#C77700' },
  info: { main: '#0288D1', light: '#03A9F4', dark: '#01579B' },
  success: { main: '#2E7D32', light: '#4CAF50', dark: '#1B5E20' },
};

// Typography/shape/component defaults shared by every theme, so switching
// theme only ever changes color, never layout or type scale. 'Inter' is not
// loaded by this app (MUI ships Roboto); it's listed first purely so it's
// picked up automatically if you later add the Google Font link - until
// then it just falls through to Roboto in the stack, no breakage.
const SHARED_THEME_OPTIONS = {
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h6: { fontWeight: 600 },
  },
  shape: { borderRadius: 8 },
  components: {
    MuiCard: { styleOverrides: { root: { borderRadius: 12 } } },
  },
};

// The colour themes a member can pick from (kept to a few calm, professional ones). Each has its own hue; `dark` is the
// page and card background used in dark mode: a very dark shade of the palette's own hue, so the dark theme still feels
// like the chosen theme.
export const THEME_PALETTES = {
  skyBlue: {
    label: 'Sky Blue',
    primary: { main: '#0277BD', light: '#58A5F0', dark: '#004C8C' },
    secondary: { main: '#00897B', light: '#4DB6AC', dark: '#00695C' },
    background: { default: '#F1F7FB', paper: '#FFFFFF' },
    dark: { default: '#0B141A', paper: '#122029' },
  },
  forestGreen: {
    label: 'Forest Green',
    primary: { main: '#2E7D5B', light: '#62AB89', dark: '#12503A' },
    secondary: { main: '#5D4037', light: '#8B6B61', dark: '#321911' },
    background: { default: '#F2F8F5', paper: '#FFFFFF' },
    dark: { default: '#0C1713', paper: '#14251E' },
  },
  // A muted, deeper red than before, and still a different red than SEMANTIC_PALETTE.error (bright alert red), so an
  // error chip never blends into this theme's own primary color.
  rubyRed: {
    label: 'Ruby Red',
    primary: { main: '#9C3B42', light: '#C8737A', dark: '#6A1F25' },
    secondary: { main: '#455A64', light: '#718792', dark: '#1C313A' },
    background: { default: '#FAF5F5', paper: '#FFFFFF' },
    dark: { default: '#1A0F10', paper: '#291A1C' },
  },
  pharmaViolet: {
    label: 'Pharma Violet',
    primary: { main: '#5E35B1', light: '#8E67DE', dark: '#280680' },
    secondary: { main: '#00897B', light: '#4DB6AC', dark: '#00695C' },
    background: { default: '#F6F4FB', paper: '#FFFFFF' },
    dark: { default: '#120E1C', paper: '#1C1629' },
  },
  slateNeutral: {
    label: 'Slate Neutral',
    primary: { main: '#37474F', light: '#62727B', dark: '#102027' },
    secondary: { main: '#EF6C00', light: '#FF9E40', dark: '#B53D00' },
    background: { default: '#F5F6F7', paper: '#FFFFFF' },
    dark: { default: '#101315', paper: '#1A1F22' },
  },
};

export const DEFAULT_THEME_KEY = 'skyBlue';

/**
 * Builds a full MUI theme for the given palette key and mode ('light' | 'dark'), merging the palette's
 * primary/secondary/background onto the fixed semantic colors and shared typography/shape/component defaults above.
 */
export function createAppTheme(themeKey = DEFAULT_THEME_KEY, mode = 'light') {
  const palette = THEME_PALETTES[themeKey] || THEME_PALETTES[DEFAULT_THEME_KEY];
  const dark = mode === 'dark';
  return createTheme({
    ...SHARED_THEME_OPTIONS,
    palette: {
      mode: dark ? 'dark' : 'light',
      // on a dark surface the palette's lighter shade carries the color (the main one is too dim to read)
      primary: dark ? { main: palette.primary.light, light: palette.primary.light, dark: palette.primary.dark } : palette.primary,
      secondary: dark ? { main: palette.secondary.light, light: palette.secondary.light, dark: palette.secondary.dark } : palette.secondary,
      background: dark ? palette.dark : palette.background,
      ...SEMANTIC_PALETTE,
    },
    components: {
      ...SHARED_THEME_OPTIONS.components,
      // keep the top bar in the role's color in dark mode too (MUI would turn it grey), using the deep shade so white text stays readable
      MuiAppBar: dark ? { defaultProps: { enableColorOnDark: true }, styleOverrides: { colorPrimary: { backgroundColor: palette.primary.dark } } } : {},
    },
  });
}

// Which theme each default role gets, by the role's name lower-cased with its spaces removed ("IPD Ward" -> "ipdward").
// A role an admin creates is not in this list and gets the default; a member can pick any theme for themselves.
export const ROLE_THEME_MAP = {
  admin: 'skyBlue',
  doctor: 'forestGreen',
  laboratorist: 'slateNeutral',
  pharmacist: 'pharmaViolet',
  reception1: 'skyBlue',
  reception2: 'forestGreen',
  queuescreen: 'slateNeutral',
  ipdward: 'rubyRed',
  biller: 'slateNeutral',
  employee: 'slateNeutral',
  patient: 'skyBlue',
};

export function getThemeKeyForRole(roleName) {
  const key = String(roleName ?? '').toLowerCase().replace(/\s+/g, '');
  return ROLE_THEME_MAP[key] || DEFAULT_THEME_KEY;
}
