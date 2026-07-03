/**
 * AuthContext — provides authentication state and actions to the whole app.
 *
 * On mount, tries to restore the session by calling GET /api/auth/me with
 * the stored access token (the axiosInstance handles the Bearer header).
 * Falls back to logged-out state if no token exists or the token is invalid.
 */
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { loginUser, registerUser, logoutUser, fetchMe } from '../api/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);  // true until session is checked

  // ─── Session restore on page load ─────────────────────────────────────────
  useEffect(() => {
    const restore = async () => {
      const token = localStorage.getItem('accessToken');
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const { user: me } = await fetchMe();
        setUser(me);
      } catch {
        // Token expired / invalid — clear stale storage quietly
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
      } finally {
        setLoading(false);
      }
    };

    restore();
  }, []);

  // ─── Actions ──────────────────────────────────────────────────────────────

  /**
   * Sign in with email + password.
   * Stores tokens, updates user state, returns the user object.
   */
  const login = useCallback(async (email, password) => {
    const { user: loggedUser, accessToken, refreshToken } = await loginUser(email, password);
    localStorage.setItem('accessToken', accessToken);
    if (refreshToken) localStorage.setItem('refreshToken', refreshToken);
    setUser(loggedUser);
    return loggedUser;
  }, []);

  /**
   * Register a new account.
   * The server responds with tokens + user, same as login.
   */
  const register = useCallback(async ({ name, email, password, role, phone }) => {
    const { user: newUser, accessToken, refreshToken } = await registerUser({
      name,
      email,
      password,
      role,
      phone,
    });
    localStorage.setItem('accessToken', accessToken);
    if (refreshToken) localStorage.setItem('refreshToken', refreshToken);
    setUser(newUser);
    return newUser;
  }, []);

  /**
   * Sign out — tells the backend to invalidate the refresh token,
   * then clears all local auth state.
   */
  const logout = useCallback(async () => {
    try {
      await logoutUser();
    } catch {
      // Proceed with client-side logout even if the network call fails
    }
    setUser(null);
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }, []);

  /**
   * Locally merge profile updates (e.g. after editing name/avatar in Profile page).
   * Does NOT persist to the server — the calling component should handle the PUT request.
   */
  const updateUser = useCallback((data) => {
    setUser((prev) => ({ ...prev, ...data }));
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, updateUser, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
