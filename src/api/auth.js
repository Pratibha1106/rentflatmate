/**
 * Frontend auth API helpers.
 * Every function returns the `data` payload from the server response
 * (i.e. `response.data.data`) so callers don't have to unwrap it.
 *
 * Backend response envelope:
 *   { success: true, message: '...', data: { user, accessToken, refreshToken } }
 */
import api from './axiosInstance';

/**
 * POST /api/auth/login
 * Returns { user, accessToken, refreshToken }
 */
export const loginUser = async (email, password) => {
  const res = await api.post('/auth/login', { email, password });
  return res.data.data;
};

/**
 * POST /api/auth/register
 * Returns { user, accessToken, refreshToken }
 */
export const registerUser = async ({ name, email, password, role, phone }) => {
  const res = await api.post('/auth/register', { name, email, password, role, phone });
  return res.data.data;
};

/**
 * POST /api/auth/logout  (requires valid access token — sent automatically)
 */
export const logoutUser = async () => {
  await api.post('/auth/logout');
};

/**
 * GET /api/auth/me  — fetches current user from server using stored token
 * Returns { user } or throws if unauthenticated
 */
export const fetchMe = async () => {
  const res = await api.get('/auth/me');
  return res.data.data;
};

/**
 * POST /api/auth/refresh
 * Returns { user, accessToken, refreshToken }
 * (The axiosInstance already calls this automatically on 401;
 *  export it here for manual use if needed.)
 */
export const refreshToken = async (token) => {
  const res = await api.post('/auth/refresh', { refreshToken: token });
  return res.data.data;
};

/**
 * POST /api/auth/forgot-password
 * Always resolves (server doesn't leak whether email exists)
 */
export const forgotPassword = async (email) => {
  const res = await api.post('/auth/forgot-password', { email });
  return res.data;
};

/**
 * POST /api/auth/reset-password
 */
export const resetPassword = async (token, password) => {
  const res = await api.post('/auth/reset-password', { token, password });
  return res.data;
};

/**
 * POST /api/auth/verify-email
 */
export const verifyEmail = async (token) => {
  const res = await api.post('/auth/verify-email', { token });
  return res.data.data;
};
