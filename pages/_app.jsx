
import { useEffect, useState } from 'react';
import { Box, GlobalStyles } from '@mui/material';
import DashboardLayout from '../components/DashboardLayout';
import Router from 'next/router';
import { ToastContainer, Slide } from 'react-toastify';
import axios from 'axios';
import { hasAccess } from '../utils/permissions.util';
import GlobalProgress, { TopProgress } from '../components/GlobalProgress';
import { getPageSkeleton } from '../components/skeletons/pageSkeletons';
import useAuthStore, { VERIFIED_FRESH_MS } from '../store/useAuthStore';
import AppFooter from '../components/AppFooter';
import { apiBase, proxyKeyHeader } from '../services/apiBase';
import { ThemeProvider } from '@mui/material/styles';
import { createAppTheme } from '../utils/themes.util';

// Pages outside the dashboard (login, landing, guide) use the same Sky Blue theme as the default dashboard theme.
const publicTheme = createAppTheme('skyBlue');

// Toast look: a white card with a coloured edge, centred at the top on every screen size (react-toastify's own phone
// layout stretches it edge to edge). It slides down from the top (Slide transition below).
const toastStyles = {
  ':root': {
    '--toastify-color-success': '#2E7D32',
    '--toastify-color-error': '#C62828',
    '--toastify-color-warning': '#ED6C02',
    '--toastify-color-info': '#0277BD',
    '--toastify-font-family': 'inherit',
  },
  '.Toastify .Toastify__toast-container': {
    top: 'calc(env(safe-area-inset-top, 0px) + 12px)',
    left: '50%',
    right: 'auto',
    transform: 'translateX(-50%)',
    width: 'min(480px, calc(100vw - 24px))',
    padding: 0,
    margin: 0,
  },
  '.Toastify .Toastify__toast': {
    margin: '0 0 8px',
    borderRadius: 10,
    padding: '8px 12px',
    minHeight: 48,
    fontSize: 14,
    lineHeight: 1.4,
    boxShadow: '0 8px 24px rgba(15, 23, 42, 0.16)',
    border: '1px solid rgba(15, 23, 42, 0.08)',
  },
  '.Toastify .Toastify__toast--success': { borderLeft: '4px solid var(--toastify-color-success)' },
  '.Toastify .Toastify__toast--error': { borderLeft: '4px solid var(--toastify-color-error)' },
  '.Toastify .Toastify__toast--warning': { borderLeft: '4px solid var(--toastify-color-warning)' },
  '.Toastify .Toastify__toast--info': { borderLeft: '4px solid var(--toastify-color-info)' },
  '.Toastify .Toastify__progress-bar': { height: 3 },
};

// GET /users/currentuser with whatever cookies the caller can send.
const fetchCurrentUser = async (headers = {}) => {
  const response = await axios.get(`${apiBase()}/users/currentuser`, { headers, withCredentials: true });
  return response?.data?.data ?? null;
};

// The member the app verified recently in this browser tab (see useAuthStore), or null.
const freshVerifiedUser = () => {
  const { user, verifiedAt } = useAuthStore.getState();
  return user && Date.now() - verifiedAt < VERIFIED_FRESH_MS ? user : null;
};

// Opening a page does not wait for the check when the member was verified a moment ago: the page opens and this runs
// beside it. If the session has ended or the permission is gone, the member is sent to the unauthorized page, as before.
const recheckInBackground = (requiredPermissions) => {
  fetchCurrentUser()
    .then((user) => {
      if (!user || (requiredPermissions && !hasAccess(user.permissions, requiredPermissions))) {
        useAuthStore.getState().clear();
        Router.replace('/unauthorized');
      } else {
        useAuthStore.getState().setUser(user);
      }
    })
    .catch((err) => {
      // 401 = the session ended. Anything else (the network) says nothing about the member: keep the page, the next click checks again.
      if (err?.response?.status === 401) {
        useAuthStore.getState().clear();
        Router.replace('/unauthorized');
      }
    });
};

const AppComponent = ({ Component, pageProps, currentUser: serverUser, authPending }) => {
  const layoutType = Component.layout || 'default';
  const [browserUser, setBrowserUser] = useState(null);
  // The address of the page being opened, while one is (null otherwise). Next.js loads the page - and, when the member
  // was not verified a moment ago, runs the sign-in check (getInitialProps below) - before it swaps the page. Inside the
  // dashboard that wait shows the skeleton of THAT page (components/skeletons); a page without one keeps the current
  // page in view with the slim top bar.
  const [navigatingTo, setNavigatingTo] = useState(null);
  // The member as last verified in this tab (set from the browser only - see useAuthStore).
  const storeUser = useAuthStore((state) => state.user);
  useEffect(() => {
    if (serverUser) useAuthStore.getState().setUser(serverUser);
  }, [serverUser]);

  useEffect(() => {
    const pathOf = (url) => String(url).split(/[?#]/)[0];
    const start = (url) => {
      if (pathOf(url) !== pathOf(Router.asPath)) setNavigatingTo(pathOf(url));
    };
    const stop = () => setNavigatingTo(null);
    Router.events.on('routeChangeStart', start);
    Router.events.on('routeChangeComplete', stop);
    Router.events.on('routeChangeError', stop);
    return () => {
      Router.events.off('routeChangeStart', start);
      Router.events.off('routeChangeComplete', stop);
      Router.events.off('routeChangeError', stop);
    };
  }, []);

  // On a full page load (refresh, typed URL) the check below runs on the Next server, which only
  // sees the login cookie when the browser sent it to the Next host. When the API lives on another
  // domain the cookie belongs to the API's domain only, so the server cannot see it - it must not
  // read that as "logged out". It sets `authPending` instead and the BROWSER, which does send the
  // cookie to the API, makes the check here.
  useEffect(() => {
    if (!authPending) return undefined;
    let cancelled = false;
    (async () => {
      let user = null;
      try {
        user = await fetchCurrentUser();
      } catch (err) {
        // not logged in
      }
      if (cancelled) return;
      const required = Component.requiredPermissions;
      if (!user || (required && !hasAccess(user.permissions, required))) {
        Router.replace('/unauthorized');
      } else {
        useAuthStore.getState().setUser(user);
        setBrowserUser(user);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [authPending, Component]);

  // the member as last verified (kept fresh by the background re-checks), else what this page load returned
  const currentUser = authPending ? browserUser : storeUser ?? serverUser;
  const pageSkeleton = navigatingTo ? getPageSkeleton(navigatingTo) : null;

  // Fire-and-forget heartbeat, the first thing any page does on load: wakes
  // a sleeping Render instance early so the real request that follows
  // (login, etc.) isn't the one eating the cold-start delay. Deliberately a
  // raw axios call, not the shared `apis` client - a failed ping (expected
  // mid-wake-up) must stay silent, not surface the usual network-error toast.
  useEffect(() => {
    axios.get(`${apiBase()}/public/ping`).catch(() => {});
  }, []);

  if (authPending && !browserUser) {
    // Sign-in check in progress: a blank page with the slim top bar.
    return (
      <Box sx={{ height: '100dvh', bgcolor: '#f4f6f8' }}>
        <TopProgress active />
      </Box>
    );
  }

  return (
    <>
      <GlobalStyles styles={toastStyles} />
      <GlobalProgress />
      <TopProgress active={Boolean(navigatingTo) && (layoutType !== 'dashboard' || !pageSkeleton)} />
      <ToastContainer
        position="top-center"
        transition={Slide}
        autoClose={4000}
        limit={3}
        hideProgressBar={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss={false}
        draggable={false}
        pauseOnHover
        theme="light"
      />

      {layoutType === 'dashboard' ? (
        <DashboardLayout currentUser={currentUser}>
          {pageSkeleton ?? <Component currentUser={currentUser} {...pageProps} />}
        </DashboardLayout>
      ) : (
        // Page on top, footer strip at the end - login, the public landing page, etc.
        // One screen tall: the footer is always visible at the bottom and the
        // page scrolls inside <main> only when it is taller than the space left.
        <ThemeProvider theme={publicTheme}>
        <div style={{ height: '100dvh', backgroundColor: '#f4f6f8', display: 'flex', flexDirection: 'column' }}>
          <main style={{ flex: '1 1 0', minHeight: 0, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
            <Component currentUser={currentUser} {...pageProps} />
          </main>
          <AppFooter />
        </div>
        </ThemeProvider>
      )}
    </>
  );
};

AppComponent.getInitialProps = async (appContext) => {
  // Per-module bit strings the page needs, e.g. { A: '10000000001000' } -
  // see utils/pageAccess.js. A page that sets this requires login + those bits.
  const requiredPermissions = appContext.Component.requiredPermissions;
  // `requireLogin` = needs a logged-in user but no particular permission bits
  // (e.g. the post-login landing page).
  const requireLogin = appContext.Component.requireLogin;
  let currentUser = null;

  if (requiredPermissions || requireLogin) {
    try {
      // 1. Determine if we are running on the Server or the Browser
      const isServer = typeof window === 'undefined';

      // 2. If on the server, manually grab the cookie from the incoming request
      const cookie = isServer ? appContext.ctx.req?.headers.cookie || '' : '';

      if (isServer && !cookie) {
        // No cookie reached the Next server - that does not mean "logged out" (see AppComponent): let the browser check.
        return { pageProps: {}, currentUser: null, authPending: true };
      }

      // 3. Make the auth check with the forwarded cookies - unless this browser tab verified the member a moment ago:
      // then the page opens straight away and the check runs quietly beside it (the API checks every request anyway).
      const verifiedRecently = isServer ? null : freshVerifiedUser();
      if (verifiedRecently) {
        currentUser = verifiedRecently;
        recheckInBackground(requiredPermissions);
      } else {
        // On the Next server this call comes from the host, not the visitor, so the API would see the
        // host's address for every visitor (shared rate limit, wrong audit IP). Pass the visitor's address on.
        // (Behind a proxy that header holds it; with no proxy in front the connection's own address is the visitor.)
        const forwardedFor = isServer
          ? appContext.ctx.req?.headers['x-forwarded-for'] || appContext.ctx.req?.socket?.remoteAddress
          : undefined;
        currentUser = await fetchCurrentUser(isServer ? { cookie, ...proxyKeyHeader(), ...(forwardedFor ? { 'x-forwarded-for': forwardedFor } : {}) } : {});
        if (currentUser) {
          console.log('Auth Success:', currentUser.name, ' User');
          if (!isServer) useAuthStore.getState().setUser(currentUser); // browser only: the store is shared by every visitor on the server
        }
      }

    } catch (err) {
      console.log("Auth check failed. User not logged in.");
    }

    // 4. Handle Unauthorized
    // (user & page) === page for every module the page names. UX gate only -
    // the API re-checks the same bits on every request.
    if (!currentUser || (requiredPermissions && !hasAccess(currentUser.permissions, requiredPermissions))) {
      if (appContext.ctx.res) {
        // Server-side redirect
        appContext.ctx.res.writeHead(302, { Location: '/unauthorized' });
        appContext.ctx.res.end();
      } else {
        // Client-side redirect
        Router.push('/unauthorized');
      }
      // Return early so the page doesn't try to load
      return { pageProps: {}, currentUser: null }; 
    }
  }

  // 5. Load individual page props
  let pageProps = {};
  if (appContext.Component.getInitialProps) {
    pageProps = await appContext.Component.getInitialProps(appContext.ctx);
  }

  return {
    pageProps,
    currentUser
  };
};

export default AppComponent;