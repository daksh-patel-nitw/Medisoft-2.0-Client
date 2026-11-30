import React from 'react';
import { Autocomplete, TextField } from '@mui/material';
import { COUNTRIES, countryLabel, findCountry } from '../utils/countries';

/**
 * A country picker ("India (+91)"). The country decides how the mobile number and the postal code next to it are
 * checked, so it always has a value.
 *
 * @param {string} value - ISO code, e.g. 'IN'
 * @param {(code: string) => void} onChange
 */
export default function CountryField({ value, onChange, label = 'Country', error = false, helperText = ' ', size = 'small', disabled = false }) {
  return (
    <Autocomplete
      size={size}
      fullWidth
      disableClearable
      disabled={disabled}
      options={COUNTRIES}
      value={findCountry(value) ?? COUNTRIES[0]}
      getOptionLabel={countryLabel}
      isOptionEqualToValue={(option, selected) => option.code === selected.code}
      onChange={(event, next) => onChange(next.code)}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          error={error}
          helperText={helperText}
          slotProps={{ ...params.slotProps, inputLabel: { ...params.slotProps?.inputLabel, shrink: true } }}
        />
      )}
    />
  );
}
