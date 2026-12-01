import { useEffect, useState } from 'react';
import Router from 'next/router';
import { Box, CircularProgress, LinearProgress, Typography } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import useApiLoadingStore from '../store/useApiLoadingStore';
import { createAppTheme } from '../utils/themes.util';

const theme = createAppTheme('skyBlue');

// Wait this long before showing anything, so very fast actions do not flash the bar.
const SHOW_DELAY_MS = 120;

/** True once `active` has been true for SHOW_DELAY_MS. */
function useDelayed(active) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!active) {
      setShown(false);
      return undefined;
    }
    const id = setTimeout(() => setShown(true), SHOW_DELAY_MS);
    return () => clearTimeout(id);
  }, [active]);
  return shown;
}

/** Slim indeterminate bar pinned to the top edge of the window. */
export function TopProgress({ active }) {
  const shown = useDelayed(active);
  if (!shown) return null;
  return (
    <ThemeProvider theme={theme}>
      <LinearProgress
        aria-label="Loading"
        sx={{ position: 'fixed', top: 0, left: 0, right: 0, height: 3, zIndex: (t) => t.zIndex.modal + 2 }}
      />
    </ThemeProvider>
  );
}

/**
 * Mounted once in _app.jsx. Shows
 *  - the top bar while a page is being opened (this includes the sign-in check done for every protected page), and
 *  - the top bar plus a small "Please wait" card that blocks clicks while a create/update/delete request is waiting
 *    on the server. Pages do not manage this themselves.
 */
export default function GlobalProgress({ authPending = false }) {
  const saving = useApiLoadingStore((s) => s.visible);
  const [navigating, setNavigating] = useState(false);

  useEffect(() => {
    const start = (url) => {
      if (url !== Router.asPath) setNavigating(true);
    };
    const stop = () => setNavigating(false);
    Router.events.on('routeChangeStart', start);
    Router.events.on('routeChangeComplete', stop);
    Router.events.on('routeChangeError', stop);
    return () => {
      Router.events.off('routeChangeStart', start);
      Router.events.off('routeChangeComplete', stop);
      Router.events.off('routeChangeError', stop);
    };
  }, []);

  const showCard = useDelayed(saving);

  return (
    <>
      <TopProgress active={navigating || saving || authPending} />
      {showCard && (
        <ThemeProvider theme={theme}>
          <Box
            role="status"
            aria-live="polite"
            sx={{
              position: 'fixed',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: 'rgba(15, 23, 42, 0.18)',
              zIndex: (t) => t.zIndex.modal + 1,
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                px: 2.5,
                py: 1.5,
                bgcolor: 'background.paper',
                borderRadius: 2,
                boxShadow: 3,
              }}
            >
              <CircularProgress size={20} thickness={5} />
              <Typography variant="body2" color="text.primary">
                Please wait…
              </Typography>
            </Box>
          </Box>
        </ThemeProvider>
      )}
    </>
  );
}
