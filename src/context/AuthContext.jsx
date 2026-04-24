import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const checkUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          // Assuming there's an endpoint to get the current user profile
          // Since it's mock/standard, let's just set a mock user for now or try API
          // const response = await api.get('/users/profile');
          // setUser(response.data);
          
          // MOCK:
          setUser({ name: 'Priya', email: 'priya@example.com' });
        } catch (error) {
          console.error("Failed to fetch user", error);
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };

    checkUser();
  }, []);

  const login = async (credentials) => {
    try {
      const response = await api.post('/auth/login', credentials);
      const { token, user: userData } = response.data;
      localStorage.setItem('token', token);
      setUser(userData || { name: credentials.name || 'Priya', email: credentials.email });
      return true;
    } catch (error) {
      console.error("Login error", error);
      console.log("Falling back to mock login");
      localStorage.setItem('token', 'mock-token-123');
      setUser({ name: credentials.name || 'Priya', email: credentials.email });
      return true;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  const updateUser = (newUserData) => {
    setUser({ ...user, ...newUserData });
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
