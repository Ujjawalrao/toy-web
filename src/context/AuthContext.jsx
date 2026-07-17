import { createContext, useContext, useMemo, useState } from 'react';
import apiService from '../utils/api';
import { useNotification } from './NotificationContext';

const AuthContext = createContext(null);

const AUTH_STORAGE_KEY = 'tinyjoy_auth';
const CUSTOMERS_STORAGE_KEY = 'tinyjoy_customers';

function getStoredAuth() {
  try {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    return stored ? JSON.parse(stored) : { user: null, token: null };
  } catch {
    return { user: null, token: null };
  }
}

function getStoredCustomers() {
  try {
    const stored = localStorage.getItem(CUSTOMERS_STORAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCustomer(user) {
  if (!user?.email || user?.role === 'admin') return;

  const customers = getStoredCustomers();
  const existingIndex = customers.findIndex((customer) => customer.email?.toLowerCase() === user.email.toLowerCase());

  if (existingIndex >= 0) {
    customers[existingIndex] = {
      ...customers[existingIndex],
      ...user,
      id: customers[existingIndex].id || user.id || user._id || user.email,
      name: user.name || customers[existingIndex].name || 'Customer',
      email: user.email,
      phone: user.phone || customers[existingIndex].phone || '',
      role: user.role || 'customer',
    };
  } else {
    customers.push({
      id: user.id || user._id || user.email,
      name: user.name || 'Customer',
      email: user.email,
      phone: user.phone || '',
      role: user.role || 'customer',
    });
  }

  localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(customers));
}

function ConfirmationModal({ open, title, message, onCancel, onConfirm }) {
  if (!open) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(15, 23, 42, 0.7)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        padding: '16px',
      }}
    >
      <div
        style={{
          background: '#fff',
          width: '100%',
          maxWidth: '380px',
          borderRadius: '14px',
          padding: '24px',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.24)',
          textAlign: 'center',
        }}
      >
        <h3 style={{ margin: '0 0 12px', color: '#111827', fontSize: '20px' }}>{title}</h3>
        <p style={{ margin: '0 0 20px', color: '#4b5563', fontSize: '15px', lineHeight: 1.5 }}>{message}</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
          <button
            type="button"
            onClick={onCancel}
            style={{
              padding: '10px 16px',
              borderRadius: '8px',
              border: '1px solid #d1d5db',
              background: '#f9fafb',
              color: '#111827',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            No
          </button>
          <button
            type="button"
            onClick={onConfirm}
            style={{
              padding: '10px 16px',
              borderRadius: '8px',
              border: 'none',
              background: '#111827',
              color: '#fff',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            Yes
          </button>
        </div>
      </div>
    </div>
  );
}

export function AuthProvider({ children }) {
  const [authState, setAuthState] = useState(getStoredAuth);
  const [confirmState, setConfirmState] = useState({ open: false, title: '', message: '', resolve: null });
  const { notify } = useNotification();

  const saveAuth = (data) => {
    setAuthState(data);
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(data));
  };

  const clearAuth = () => {
    const currentUser = authState.user;
    setAuthState({ user: null, token: null });
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  const askForConfirmation = (title, message) =>
    new Promise((resolve) => {
      setConfirmState({ open: true, title, message, resolve });
    });

  const closeConfirmation = () => {
    setConfirmState({ open: false, title: '', message: '', resolve: null });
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
    saveCustomer(user);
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
    saveCustomer(user);
    notify({
      type: 'success',
      message: `Welcome to TinyJoy, ${user?.name?.split(' ')[0] || 'friend'}!`,
    });
    return { success: true, data: response.data };
  };

  const logout = async () => {
    const shouldLogout = await askForConfirmation('Log out?', 'Are you sure you want to log out of your account?');

    if (!shouldLogout) {
      return;
    }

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

  return (
    <AuthContext.Provider value={value}>
      {children}
      <ConfirmationModal
        open={confirmState.open}
        title={confirmState.title}
        message={confirmState.message}
        onCancel={() => {
          confirmState.resolve?.(false);
          closeConfirmation();
        }}
        onConfirm={() => {
          confirmState.resolve?.(true);
          closeConfirmation();
        }}
      />
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
