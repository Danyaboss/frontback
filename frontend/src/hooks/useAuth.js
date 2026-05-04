import { useState, useEffect } from 'react';
import * as authAPI from '../api/auth';
import * as storage from '../utils/storage';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const token = storage.getToken();
    const savedUser = storage.getUser();
    if (token && savedUser) {
      setUser(savedUser);
    }
    setLoading(false);
  }, []);
  
  const register = async (username, email, password, confirmPassword) => {
    console.log('Регистрация:', { username, email, password, confirmPassword });
    try {
      const data = await authAPI.register(username, email, password, confirmPassword);
      storage.setToken(data.token);
      storage.setUser(data.user);
      setUser(data.user);
      return { success: true };
    } catch (error) {
      console.error('Ошибка регистрации:', error);
      return { success: false, error: error.message };
    }
  };
  
  const login = async (username, password) => {
    console.log('Вход:', { username, password });
    try {
      const data = await authAPI.login(username, password);
      storage.setToken(data.token);
      storage.setUser(data.user);
      setUser(data.user);
      return { success: true };
    } catch (error) {
      console.error('Ошибка входа:', error);
      return { success: false, error: error.message };
    }
  };
  
  const updateUser = (updatedUser) => {
    storage.setUser(updatedUser);
    setUser(updatedUser);
  };
  
  const logout = () => {
    storage.removeToken();
    storage.removeUser();
    setUser(null);
  };
  
  return { user, loading, register, login, logout, updateUser };
};
