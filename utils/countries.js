// The countries a member can be registered in, and what a valid mobile number and postal code look like there.
// A copy of the API's utils/countries.ts (Medisoft-2.0-Server-main) - keep the two in step; the server re-checks
// everything, this only lets the forms show a problem next to the field before the request is sent.
//
// - `mobile` is the NATIONAL number: digits only, without the dial code and without a leading trunk 0.
// - `postal` is checked after the code is upper-cased and its spaces and hyphens are removed.
// These are format checks, not proof that a number or code exists.

const c = (code, name, dial, mobile, mobileHint, postal, postalLabel, postalHint) =>
  ({ code, name, dial, mobile, mobileHint, postal, postalLabel, postalHint });

export const COUNTRIES = [
  c('IN', 'India', '+91', /^[6-9]\d{9}$/, '10 digits, starting with 6-9', /^[1-9]\d{5}$/, 'PIN code', '6 digits'),
  c('US', 'United States', '+1', /^[2-9]\d{9}$/, '10 digits', /^\d{5}$/, 'ZIP code', '5 digits'),
  c('CA', 'Canada', '+1', /^[2-9]\d{9}$/, '10 digits', /^[A-Z]\d[A-Z]\d[A-Z]\d$/, 'Postal code', 'like K1A 0B1'),
  c('GB', 'United Kingdom', '+44', /^7\d{9}$/, '10 digits, starting with 7 (without the leading 0)', /^[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2}$/, 'Postcode', 'like SW1A 1AA'),
  c('AU', 'Australia', '+61', /^4\d{8}$/, '9 digits, starting with 4 (without the leading 0)', /^\d{4}$/, 'Postcode', '4 digits'),
  c('NZ', 'New Zealand', '+64', /^2\d{7,9}$/, '8-10 digits, starting with 2 (without the leading 0)', /^\d{4}$/, 'Postcode', '4 digits'),
  c('AE', 'United Arab Emirates', '+971', /^5\d{8}$/, '9 digits, starting with 5 (without the leading 0)', /^[A-Z0-9]{3,10}$/, 'Postal code / PO box', '3-10 letters or digits'),
  c('SA', 'Saudi Arabia', '+966', /^5\d{8}$/, '9 digits, starting with 5 (without the leading 0)', /^\d{5}$/, 'Postal code', '5 digits'),
  c('SG', 'Singapore', '+65', /^[89]\d{7}$/, '8 digits, starting with 8 or 9', /^\d{6}$/, 'Postal code', '6 digits'),
  c('MY', 'Malaysia', '+60', /^1\d{8,9}$/, '9-10 digits, starting with 1 (without the leading 0)', /^\d{5}$/, 'Postcode', '5 digits'),
  c('PK', 'Pakistan', '+92', /^3\d{9}$/, '10 digits, starting with 3 (without the leading 0)', /^\d{5}$/, 'Postal code', '5 digits'),
  c('BD', 'Bangladesh', '+880', /^1[3-9]\d{8}$/, '10 digits, starting with 1 (without the leading 0)', /^\d{4}$/, 'Postcode', '4 digits'),
  c('LK', 'Sri Lanka', '+94', /^7\d{8}$/, '9 digits, starting with 7 (without the leading 0)', /^\d{5}$/, 'Postal code', '5 digits'),
  c('NP', 'Nepal', '+977', /^9[78]\d{8}$/, '10 digits, starting with 97 or 98', /^\d{5}$/, 'Postal code', '5 digits'),
  c('ZA', 'South Africa', '+27', /^[6-8]\d{8}$/, '9 digits, starting with 6-8 (without the leading 0)', /^\d{4}$/, 'Postal code', '4 digits'),
  c('NG', 'Nigeria', '+234', /^[789]\d{9}$/, '10 digits, starting with 7-9 (without the leading 0)', /^\d{6}$/, 'Postal code', '6 digits'),
  c('KE', 'Kenya', '+254', /^[17]\d{8}$/, '9 digits, starting with 1 or 7 (without the leading 0)', /^\d{5}$/, 'Postal code', '5 digits'),
  c('DE', 'Germany', '+49', /^1[567]\d{8,9}$/, '10-11 digits, starting with 15, 16 or 17 (without the leading 0)', /^\d{5}$/, 'Postleitzahl', '5 digits'),
  c('FR', 'France', '+33', /^[67]\d{8}$/, '9 digits, starting with 6 or 7 (without the leading 0)', /^\d{5}$/, 'Code postal', '5 digits'),
  c('IT', 'Italy', '+39', /^3\d{8,9}$/, '9-10 digits, starting with 3', /^\d{5}$/, 'CAP', '5 digits'),
  c('ES', 'Spain', '+34', /^[67]\d{8}$/, '9 digits, starting with 6 or 7', /^\d{5}$/, 'Código postal', '5 digits'),
  c('NL', 'Netherlands', '+31', /^6\d{8}$/, '9 digits, starting with 6 (without the leading 0)', /^\d{4}[A-Z]{2}$/, 'Postcode', 'like 1012AB'),
  c('JP', 'Japan', '+81', /^[789]0\d{8}$/, '10 digits, starting with 70, 80 or 90 (without the leading 0)', /^\d{7}$/, 'Postal code', '7 digits'),
  c('CN', 'China', '+86', /^1[3-9]\d{9}$/, '11 digits, starting with 13-19', /^\d{6}$/, 'Postal code', '6 digits'),
  // for any other country: a plausible number length and a short alphanumeric code
  c('XX', 'Other country', '', /^\d{6,14}$/, '6-14 digits, without the dial code', /^[A-Z0-9]{3,10}$/, 'Postal code', '3-10 letters or digits'),
];

/** The country every member without one belongs to (all the members created before countries existed). */
export const DEFAULT_COUNTRY = 'IN';

export const findCountry = (code) => COUNTRIES.find((x) => x.code === String(code ?? '').toUpperCase());

/** "India (+91)" - what the country pickers show. */
export const countryLabel = (country) => (country.dial ? `${country.name} (${country.dial})` : country.name);

/** Digits only: spaces, hyphens, dots and brackets are dropped. Returns '' for anything else (a letter, a "+"). */
export const cleanMobile = (value) => (/^[\d\s\-().]+$/.test(value) ? value.replace(/[\s\-().]/g, '') : '');

/** Upper-case, without spaces or hyphens. */
export const cleanPostal = (value) => value.replace(/[\s-]/g, '').toUpperCase();

/** '' when the mobile number is fine for the country, else what to tell the user. */
export function mobileError(value, countryCode) {
  const text = String(value ?? '').trim();
  if (!text) return 'Required';
  const country = findCountry(countryCode);
  if (!country) return 'Pick a country';
  const digits = cleanMobile(text);
  return digits && country.mobile.test(digits) ? '' : `${country.mobileHint}, without the dial code`;
}

/** '' when the postal code is fine for the country, else what to tell the user. */
export function postalError(value, countryCode) {
  const text = String(value ?? '').trim();
  if (!text) return 'Required';
  const country = findCountry(countryCode);
  if (!country) return 'Pick a country';
  return country.postal.test(cleanPostal(text)) ? '' : `${country.postalLabel}: ${country.postalHint}`;
}
