import { create } from 'zustand';

/**
 * The time zone the signed-in member chose (PUT /users/timezone). Empty until they have chosen one, in which case
 * the device's own zone is used (see activeTimeZone in utils/timeZone.js).
 */
const useTimeZoneStore = create((set) => ({
  timezone: '',
  setTimezone: (timezone) => set({ timezone: timezone || '' }),
}));

export default useTimeZoneStore;
