import { useEffect, useState } from 'react';
import { Box, CircularProgress, LinearProgress, Typography } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import useApiLoadingStore from '../store/useApiLoadingStore';
import { createAppTheme } from '../utils/themes.util';

const theme = createAppTheme('skyBlue');

// Wait this long before showing anything, so very fast actions do not flash.
const SHOW_DELAY_MS = 150;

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

/**
 * Slim bar pinned to the top edge of the window. Used only where there is no page shell to put a skeleton in:
 * opening a page from the login screen, and the very first sign-in check on a full reload.
 */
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
 * Mounted once in _app.jsx. While a create/update/delete request is waiting on the server it shows one small
 * "Please wait" card on a light dim layer (the layer blocks double clicks). Pages do not manage this themselves.
 */
export default function GlobalProgress() {
  const saving = useApiLoadingStore((s) => s.visible);
  const showCard = useDelayed(saving);
  if (!showCard) return null;

  return (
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
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 2.5, py: 1.5, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 3 }}>
          <CircularProgress size={20} thickness={5} />
          <Typography variant="body2" color="text.primary">
            Please wait…
          </Typography>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
