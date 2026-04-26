import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

const normalizeUser = (userData) => ({
  ...userData,
  name: userData?.fullName || userData?.name || '',
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const response = await api.get('/api/users/me', {
          validateStatus: (status) => status === 200 || status === 401,
        });
        if (response.status === 200 && response.data?.data) {
          setUser(normalizeUser(response.data.data));
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error("Not logged in or failed to fetch user");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkUser();
  }, []);

  const parseAuthError = (error) => {
    if (!error) return 'An unexpected error occurred';

    if (error.response) {
      const { status, data } = error.response;
      const serverMessage = data?.message || data?.error;
      const validationErrors = data?.validationErrors;
      if (validationErrors && typeof validationErrors === 'object') {
        return Object.values(validationErrors).filter(Boolean).join('. ');
      }
      if (serverMessage) {
        return serverMessage;
      }
      if (status === 401) {
        return 'Invalid email or password';
      }
      if (status === 403) {
        return 'Access denied';
      }
      if (status === 409) {
        return 'A user with this email already exists';
      }
      if (status >= 500) {
        return 'Server error. Please try again later';
      }
      return `Request failed with status ${status}`;
    }

    if (error.request) {
      return 'Unable to reach the backend server. Please make sure it is running at http://localhost:8080';
    }

    return error.message || 'An unexpected error occurred';
  };

  const login = async (credentials) => {
    try {
      if (credentials.name) {
        // Registration flow
        const registerData = {
          fullName: credentials.name,
          email: credentials.email,
          password: credentials.password,
          phone: credentials.phone || '0000000000',
          address: credentials.address || '',
        };
        await api.post('/api/users/register-user', registerData);
      }

      const formData = new URLSearchParams();
      formData.append('email', credentials.email);
      formData.append('password', credentials.password);

      await api.post('/auth/login', formData.toString(), {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        },
      });

      const profileRes = await api.get('/api/users/me');
      setUser(normalizeUser(profileRes.data.data));
      return true;
    } catch (error) {
      console.error('Login/Register error', error);
      throw new Error(parseAuthError(error));
    }
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch(err) {
      console.error(err);
    }
    setUser(null);
  };

  const updateUser = async (newUserData) => {
    if (!user?.id) {
      throw new Error('User is not available');
    }

    const payload = {};

    if (typeof newUserData.fullName === 'string' && newUserData.fullName !== (user.fullName || user.name || '')) {
      payload.fullName = newUserData.fullName;
    }

    if (typeof newUserData.email === 'string' && newUserData.email !== (user.email || '')) {
      payload.email = newUserData.email;
    }

    if (typeof newUserData.phone === 'string' && newUserData.phone !== (user.phone || '')) {
      payload.phone = newUserData.phone;
    }

    if (typeof newUserData.address === 'string' && newUserData.address !== (user.address || '')) {
      payload.address = newUserData.address;
    }

    if (Object.keys(payload).length === 0) {
      return user;
    }

    const response = await api.put(`/api/users/${user.id}`, payload);
    const updatedUser = normalizeUser(response.data?.data || payload);
    setUser((prev) => ({ ...prev, ...updatedUser }));
    return updatedUser;
  };

  const addOrder = (order) => {
    if (user) {
      const currentOrders = user.orders || [];
      setUser({ ...user, orders: [order, ...currentOrders] });
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateUser, addOrder }}>
      {children}
    </AuthContext.Provider>
  );
};
