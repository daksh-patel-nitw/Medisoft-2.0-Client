import { create } from 'zustand';

/**
 * The signed-in member, once the app has VERIFIED them with the API (GET /users/currentuser), and when.
 *
 * It lets a click on a menu item open the next page straight away: while the verification is recent the page does not
 * wait for another round trip to the API - the member is re-checked quietly in the background instead (see _app.jsx).
 * That is only about speed: the API checks the session and the permission again on every request it serves.
 *
 * Browser only. The store is a module-level singleton, so on the Next server it would be shared by every visitor:
 * never write to it there (writes are made from the browser: effects, event handlers, the client side of getInitialProps).
 */
const useAuthStore = create((set) => ({
  user: null,
  verifiedAt: 0,
  setUser: (user) => set({ user, verifiedAt: Date.now() }),
  /** Sign-out, an ended session, or a different member signing in. */
  clear: () => set({ user: null, verifiedAt: 0 }),
}));

/** How long a verification stays good for skipping the wait; after that the next click verifies again before opening the page. */
export const VERIFIED_FRESH_MS = 5 * 60 * 1000;

export default useAuthStore;
