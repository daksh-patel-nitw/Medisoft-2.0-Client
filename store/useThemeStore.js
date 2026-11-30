import { create } from 'zustand';
import { readPref, writePref } from '../utils/localPrefs';
import { THEME_PALETTES } from '../utils/themes.util';

/**
 * The look a member chose for themselves: light or dark, and a color theme ('auto' = the default for their role).
 * Saved in this browser's local storage under the member's id, so it is applied again automatically the next time
 * they sign in on this device, and two people sharing a computer each keep their own.
 */
const useThemeStore = create((set, get) => ({
  mid: null,
  mode: 'light',
  accent: 'auto',

  /** Called once the signed-in member is known: reads their saved choice (if any). */
  load: (mid) => {
    if (!mid || get().mid === mid) return;
    const saved = readPref('theme', mid, {});
    set({
      mid,
      mode: saved.mode === 'dark' ? 'dark' : 'light',
      accent: saved.accent === 'auto' || THEME_PALETTES[saved.accent] ? saved.accent : 'auto',
    });
  },

  setMode: (mode) => {
    set({ mode });
    const { mid, accent } = get();
    if (mid) writePref('theme', mid, { mode, accent });
  },

  toggleMode: () => get().setMode(get().mode === 'dark' ? 'light' : 'dark'),

  setAccent: (accent) => {
    set({ accent });
    const { mid, mode } = get();
    if (mid) writePref('theme', mid, { mode, accent });
  },
}));

export default useThemeStore;
