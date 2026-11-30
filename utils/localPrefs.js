// Small, safe wrappers around localStorage for the preferences a member sets for themselves (theme, ...).
// localStorage can be missing or throw (a private window, blocked site data, the server render), so nothing here
// may ever break the page: every read falls back to a default and every write is best-effort.

/** Keys that start with this are kept when the rest of the browser storage is cleared at logout / session expiry. */
const PREFS_PREFIX = 'medisoft.prefs.';

export const prefKey = (name, mid) => `${PREFS_PREFIX}${name}.${mid}`;

export function readPref(name, mid, fallback) {
  try {
    const raw = window.localStorage.getItem(prefKey(name, mid));
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writePref(name, mid, value) {
  try {
    window.localStorage.setItem(prefKey(name, mid), JSON.stringify(value));
  } catch {
    // not saved: the choice still applies until the page is closed
  }
}

/**
 * Clears browser storage at logout or when the session ends, but keeps each member's preferences - they are
 * the whole point of saving them: the same theme must be there the next time that member signs in on this device.
 */
export function clearSessionStorage() {
  try {
    for (const key of Object.keys(window.localStorage)) {
      if (!key.startsWith(PREFS_PREFIX)) window.localStorage.removeItem(key);
    }
  } catch {
    // nothing to clear
  }
}
