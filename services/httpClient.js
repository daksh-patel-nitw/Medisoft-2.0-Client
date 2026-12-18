import axios from 'axios';
import { toast } from 'react-toastify';
import useApiLoadingStore from '../store/useApiLoadingStore';
import { apiBase } from './apiBase';
import { clearSessionStorage } from '../utils/localPrefs';
import useAuthStore from '../store/useAuthStore';

const baseURL = apiBase();

// ==========================================
// SETTINGS
// ==========================================
// A call that gets no answer in this long is cancelled with a clear message instead of leaving the screen waiting
// for ever. Long enough for a sleeping server to wake up (a free Render instance can take about 30-50 s).
const TIMEOUT_MS = 45000;

// Automatic retries, for a dropped connection or a gateway error only (never for a 4xx answer or a validation error).
// Only calls that are safe to repeat are retried on their own: reads (GET/HEAD) and PUT. A POST or DELETE could
// have been carried out already before the connection dropped, so repeating it by itself could book, charge or
// delete twice; those show the message and the user decides. A POST that only reads (search) opts in with `retry: true`.
const MAX_RETRIES = 2;
const RETRY_BASE_DELAY_MS = 800;
const RETRYABLE_STATUS = [502, 503, 504];
const SAFE_TO_REPEAT = ['get', 'head', 'put'];

// Calls that change data show the "Please wait" card (components/GlobalProgress.jsx) until the server answers.
// Reads (GET) are not tracked - pages show their own skeletons for those. A POST that only READS (patient search,
// prescription lookups) passes `skipProgress: true` (see apis.postReadRequest) so it doesn't flash the card.
const MUTATING_METHODS = ['post', 'put', 'patch', 'delete'];

const MESSAGES = {
  network: 'Cannot reach the server. Check your internet connection and try again.',
  timeout: 'The server is taking too long to respond. Please try again in a moment.',
  expired: 'Session expired. Please log in again.',
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// One toast per message at a time: the same failure from several calls does not pile up on screen.
const notify = (type, message) => {
  if (message) toast[type](message, { toastId: `${type}:${message}` });
};

// No answer at all (offline, connection dropped, timed out), as opposed to an answer with an error status.
const hasNoAnswer = (error) => !error.response && Boolean(error.request);
const isTimeout = (error) => error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT';

const canRetry = (error) => {
  const config = error.config;
  if (!config || axios.isCancel(error)) return false;
  if ((config.__retryCount || 0) >= MAX_RETRIES) return false;
  const method = (config.method || 'get').toLowerCase();
  if (!SAFE_TO_REPEAT.includes(method) && !config.retry) return false;
  return hasNoAnswer(error) || RETRYABLE_STATUS.includes(error.response?.status);
};

let redirectingToLogin = false;

// ==========================================
// INTERCEPTORS (shared by every client below)
// ==========================================
const applyInterceptors = (instance) => {
  instance.interceptors.request.use((config) => {
    // `__tracked` is set once per call, so a retry does not count the call twice.
    if (!config.__tracked && MUTATING_METHODS.includes((config.method || '').toLowerCase()) && !config.skipProgress) {
      config.__tracked = true;
      useApiLoadingStore.getState().start();
    }
    return config;
  });

  instance.interceptors.response.use(
    (response) => {
      if (response.config?.__tracked) useApiLoadingStore.getState().finish();
      // A file download: the body is the file itself, not the { data, message, show } envelope.
      if (response.config?.responseType === 'blob') return response.data;

      const body = response.data;
      // `show: false` = no toast; 'status' = hand back the HTTP status instead of the data.
      if (body?.show !== false) notify('success', body?.message);
      return body?.show === 'status' ? response.status : body?.data;
    },

    async (error) => {
      // Try again quietly (the progress card stays up): the user never sees a blip that the second try would clear.
      if (canRetry(error)) {
        const config = error.config;
        config.__retryCount = (config.__retryCount || 0) + 1;
        await wait(RETRY_BASE_DELAY_MS * 2 ** (config.__retryCount - 1) + Math.random() * 300);
        return instance.request(config);
      }

      if (error.config?.__tracked) useApiLoadingStore.getState().finish();

      // The caller cancelled it on purpose (e.g. a newer search replaced it): nothing to tell the user.
      if (axios.isCancel(error)) return Promise.reject(error);

      if (error.response) {
        const { status, data } = error.response;

        // 401 outside /auth/ = the session ended: clear it and go to the login page. Pages under /auth/ (login,
        // first-login) expect a 401 ("Invalid credentials"), so they fall through to the normal toast below.
        if (status === 401 && !window.location.pathname.startsWith('/auth/')) {
          clearSessionStorage(); // keeps the member's saved theme
          useAuthStore.getState().clear(); // the session ended: the member is no longer verified
          notify('error', data?.message || MESSAGES.expired);
          if (!redirectingToLogin) {
            redirectingToLogin = true;
            setTimeout(() => {
              window.location.href = '/auth/login';
            }, 1000);
          }
          return Promise.reject(error);
        }

        // Proxy/gateway pages are not JSON, so there is no message in them: say it in words.
        const gatewayDown = RETRYABLE_STATUS.includes(status) && typeof data !== 'object';
        const message = data?.message || (gatewayDown ? 'The server is not available right now. Please try again.' : error.response.statusText);
        notify(data?.show === 'warn' ? 'warn' : 'error', data?.show === 'warn' ? message : `Error: ${message}`);
      } else if (hasNoAnswer(error)) {
        // code tells the causes apart in the console: ERR_NETWORK (connection dropped / offline) or ECONNABORTED (timeout)
        console.error('No answer from the server:', error.code, (error.config?.method || '').toUpperCase(), error.config?.url);
        notify('error', isTimeout(error) ? MESSAGES.timeout : MESSAGES.network);
      } else {
        console.error('Unexpected error:', error.message);
        notify('error', `Unexpected error: ${error.message}`);
      }
      return Promise.reject(error);
    }
  );

  return instance;
};

const makeClient = (options) => applyInterceptors(axios.create({ baseURL, timeout: TIMEOUT_MS, ...options }));

// 1. Standard client (login cookie sent)
export const client = makeClient({ withCredentials: true, headers: { 'Content-Type': 'application/json' } });

// 2. Public endpoints (no cookie)
export const clientNoToken = makeClient({ withCredentials: false, headers: { 'Content-Type': 'application/json' } });

// 3. File uploads (cookie + multipart). Longer, since a big file takes time to send.
export const clientFileUpload = makeClient({
  withCredentials: true,
  timeout: TIMEOUT_MS * 2,
  headers: { 'Content-Type': 'multipart/form-data' },
});
