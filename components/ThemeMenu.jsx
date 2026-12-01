import React, { useState } from 'react';
import { Box, IconButton, ListItemIcon, ListItemText, Menu, MenuItem, Tooltip } from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import PaletteIcon from '@mui/icons-material/Palette';
import CheckIcon from '@mui/icons-material/Check';
import useThemeStore from '../store/useThemeStore';
import { THEME_PALETTES } from '../utils/themes.util';

const Dot = ({ color }) => <Box component="span" sx={{ width: 16, height: 16, borderRadius: '50%', bgcolor: color, display: 'inline-block', border: '1px solid rgba(128,128,128,0.4)' }} />;

/**
 * The look buttons in the top bar: a light/dark switch, and a palette menu to pick a color theme.
 * "Automatic" is the default theme of the member's role; the choice is remembered on this device.
 *
 * @param {string} roleThemeKey - the palette key the member's role gets by default
 */
export default function ThemeMenu({ roleThemeKey, paletteAnchor, onPaletteClose }) {
  // With onPaletteClose the colour list is opened from elsewhere (the phone's 3-dot menu): only the list is drawn.
  const controlled = typeof onPaletteClose === 'function';
  const mode = useThemeStore((state) => state.mode);
  const accent = useThemeStore((state) => state.accent);
  const toggleMode = useThemeStore((state) => state.toggleMode);
  const setAccent = useThemeStore((state) => state.setAccent);
  const [ownAnchor, setAnchor] = useState(null);
  const anchor = controlled ? paletteAnchor : ownAnchor;
  const closeList = () => (controlled ? onPaletteClose() : setAnchor(null));

  const pick = (key) => {
    setAccent(key);
    closeList();
  };
  const dark = mode === 'dark';

  return (
    <>
      {!controlled && (<>
      <Tooltip title={dark ? 'Switch to the light theme' : 'Switch to the dark theme'}>
        <IconButton color="inherit" onClick={toggleMode} aria-label={dark ? 'Switch to the light theme' : 'Switch to the dark theme'}>
          {dark ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>
      </Tooltip>

      <Tooltip title="Choose a color theme">
        <IconButton color="inherit" onClick={(event) => setAnchor(event.currentTarget)} sx={{ mr: 1 }} aria-label="Choose a color theme">
          <PaletteIcon />
        </IconButton>
      </Tooltip>
      </>)}

      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={closeList}>
        <MenuItem selected={accent === 'auto'} onClick={() => pick('auto')}>
          <ListItemIcon>
            <Dot color={THEME_PALETTES[roleThemeKey]?.primary.main} />
          </ListItemIcon>
          <ListItemText primary="Automatic" secondary={`The default for your role: ${THEME_PALETTES[roleThemeKey]?.label ?? ''}`} />
          {accent === 'auto' && <CheckIcon fontSize="small" sx={{ ml: 2 }} />}
        </MenuItem>
        {Object.entries(THEME_PALETTES).map(([key, palette]) => (
          <MenuItem key={key} selected={accent === key} onClick={() => pick(key)}>
            <ListItemIcon>
              <Dot color={palette.primary.main} />
            </ListItemIcon>
            <ListItemText primary={palette.label} />
            {accent === key && <CheckIcon fontSize="small" sx={{ ml: 2 }} />}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
