import { createContext, useContext, useMemo, useState } from 'react';
import apiService from '../utils/api';
import { useNotification } from './NotificationContext';

const AuthContext = createContext(null);

const AUTH_STORAGE_KEY = 'tinyjoy_auth';

function getStoredAuth() {
  try {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    return stored ? JSON.parse(stored) : { user: null, token: null };
  } catch {
    return { user: null, token: null };
  }
}

export function AuthProvider({ children }) {
  const [authState, setAuthState] = useState(getStoredAuth);
  const { notify } = useNotification();

  const saveAuth = (data) => {
    setAuthState(data);
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(data));
  };

  const clearAuth = () => {
    setAuthState({ user: null, token: null });
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  const login = async ({ email, password }) => {
    const response = await apiService.post('/auth/login', { email, password });

    if (!response.success) {
      notify({
        type: 'error',
        message: response.error || 'Unable to log in. Please check your credentials.',
      });
      return response;
    }

    const { token, user } = response.data;
    saveAuth({ token, user });
    notify({
      type: 'success',
      message: `Welcome back, ${user?.name?.split(' ')[0] || user?.email || 'friend'}!`,
    });
    return { success: true, data: response.data };
  };

  const register = async ({ name, email, phone, password }) => {
    const response = await apiService.post('/auth/register', {
      name,
      email,
      phone,
      password,
    });

    if (!response.success) {
      notify({
        type: 'error',
        message: response.error || 'Unable to register. Please try again.',
      });
      return response;
    }

    const { token, user } = response.data;
    saveAuth({ token, user });
    notify({
      type: 'success',
      message: `Welcome to TinyJoy, ${user?.name?.split(' ')[0] || 'friend'}!`,
    });
    return { success: true, data: response.data };
  };

  const logout = () => {
    clearAuth();
    notify({
      type: 'success',
      message: 'You have been logged out successfully.',
    });
  };

  const value = useMemo(
    () => ({
      user: authState.user,
      token: authState.token,
      isAuthenticated: Boolean(authState.token),
      isAdmin: authState.user?.role === 'admin',
      login,
      register,
      logout,
    }),
    [authState]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
