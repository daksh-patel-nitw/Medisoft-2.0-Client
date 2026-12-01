import React, { useEffect, useMemo, useState } from 'react';
import { Autocomplete, Box, Button, Popover, TextField, Tooltip, Typography } from '@mui/material';
import PublicIcon from '@mui/icons-material/Public';
import { apis } from '../services/commonServices';
import useTimeZoneStore from '../store/useTimeZoneStore';
import { allTimeZones, browserTimeZone, timeZoneLabel } from '../utils/timeZone';

const RECOMMENDED = 'Recommended (this device)';
const ALL = 'All time zones';

/**
 * The time zone button in the top bar. Clicking it opens a searchable list: the zone this device is in is read
 * fresh each time and shown first as "recommended", then every zone the browser knows. Picking one saves it
 * on the member's account (PUT /users/timezone) - no separate settings page.
 */
export default function TimeZoneMenu({ anchorEl, onClose }) {
  // With onClose the list is opened from elsewhere (the phone's 3-dot menu): only the list is drawn, next to anchorEl.
  const controlled = typeof onClose === 'function';
  const timezone = useTimeZoneStore((state) => state.timezone);
  const setTimezone = useTimeZoneStore((state) => state.setTimezone);
  const [ownAnchor, setAnchor] = useState(null);
  const anchor = controlled ? anchorEl : ownAnchor;
  const [recommended, setRecommended] = useState('');
  const [saving, setSaving] = useState(false);

  const current = timezone || browserTimeZone();
  // the city part, e.g. "Kolkata" - the full name is in the tooltip and in the list
  const shortName = current.split('/').pop().replace(/_/g, ' ');

  const options = useMemo(() => {
    if (!recommended) return [];
    return [
      { id: recommended, group: RECOMMENDED },
      ...allTimeZones().filter((zone) => zone !== recommended).map((zone) => ({ id: zone, group: ALL })),
    ];
  }, [recommended]);

  const openMenu = (event) => {
    setRecommended(browserTimeZone()); // read when it is opened, so a device that moved to another zone shows the new one
    setAnchor(event.currentTarget);
  };
  const closeMenu = () => (controlled ? onClose() : setAnchor(null));
  // opened from outside: read this device's zone as it opens
  useEffect(() => {
    if (controlled && anchorEl) setRecommended(browserTimeZone());
  }, [controlled, anchorEl]);

  const choose = async (option) => {
    if (!option || saving) return;
    if (option.id === current && option.id === timezone) {
      closeMenu();
      return;
    }
    setSaving(true);
    try {
      await apis.putRequest('/users/timezone', { timezone: option.id }); // the server's own message is shown as a toast
      setTimezone(option.id);
      closeMenu();
    } catch (error) {
      // already toasted by the http client; the list stays open so another zone can be picked
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {!controlled && (
      <Tooltip title={`Time zone: ${timeZoneLabel(current)}`}>
        <Button color="inherit" size="small" onClick={openMenu} startIcon={<PublicIcon />} sx={{ mr: 1, textTransform: 'none', minWidth: 0 }}>
          <Box component="span" sx={{ display: { xs: 'none', md: 'inline' }, maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {shortName}
          </Box>
        </Button>
      </Tooltip>
      )}

      <Popover
        open={Boolean(anchor)}
        anchorEl={anchor}
        onClose={closeMenu}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Box sx={{ p: 2, width: { xs: 'min(92vw, 360px)', sm: 380 } }}>
          <Typography variant="subtitle2" sx={{ mb: 1 }}>
            Your time zone
          </Typography>
          <Autocomplete
            autoHighlight
            disableClearable
            disabled={saving}
            options={options}
            groupBy={(option) => option.group}
            getOptionLabel={(option) => timeZoneLabel(option.id)}
            isOptionEqualToValue={(option, selected) => option.id === selected.id}
            value={options.find((o) => o.id === current) ?? { id: current, group: ALL }}
            onChange={(event, next) => choose(next)}
            renderInput={(params) => (
              <TextField {...params} size="small" autoFocus label="Search time zones" helperText={`Now: ${timeZoneLabel(current)}`} />
            )}
          />
        </Box>
      </Popover>
    </>
  );
}
