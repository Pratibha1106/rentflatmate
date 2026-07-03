/**
 * Axios instance for all frontend → backend API calls.
 *
 * - Automatically attaches the stored access token as a Bearer header.
 * - On 401 (token expired), attempts one silent token refresh, then
 *   retries the original request. If refresh also fails, clears storage
 *   and lets the error propagate so the UI can redirect to /auth.
 */
import axios from 'axios';

const api = axios.create({
  // Vite proxies /api → http://localhost:5000 in development,
  // so we never hard-code the backend port in frontend code.
  baseURL: '/api',
  withCredentials: true,        // send cookies (refresh token) along
  headers: { 'Content-Type': 'application/json' },
});

// ─── Request interceptor ─────────────────────────────────────────────────────
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  return config;
});

// ─── Response interceptor (silent token refresh) ─────────────────────────────
let isRefreshing = false;
let waitingQueue = []; // requests paused while refresh is in-flight

const processQueue = (error, token = null) => {
  waitingQueue.forEach((p) => (error ? p.reject(error) : p.resolve(token)));
  waitingQueue = [];
};

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;

    // Only attempt refresh for 401 errors that haven't already been retried
    if (error.response?.status !== 401 || original._retry) {
      return Promise.reject(error);
    }

    if (isRefreshing) {
      // Queue the request until the ongoing refresh resolves
      return new Promise((resolve, reject) => {
        waitingQueue.push({ resolve, reject });
      })
        .then((token) => {
          original.headers['Authorization'] = `Bearer ${token}`;
          return api(original);
        })
        .catch((err) => Promise.reject(err));
    }

    original._retry = true;
    isRefreshing = true;

    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (!refreshToken) throw new Error('No refresh token');

      const { data } = await axios.post('/api/auth/refresh', { refreshToken });
      const newAccessToken = data.data.accessToken;
      const newRefreshToken = data.data.refreshToken;

      localStorage.setItem('accessToken', newAccessToken);
      if (newRefreshToken) localStorage.setItem('refreshToken', newRefreshToken);

      api.defaults.headers['Authorization'] = `Bearer ${newAccessToken}`;
      processQueue(null, newAccessToken);

      original.headers['Authorization'] = `Bearer ${newAccessToken}`;
      return api(original);
    } catch (refreshError) {
      processQueue(refreshError, null);
      // Clear all auth state — AuthContext will react via storage events or re-render
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);

export default api;
