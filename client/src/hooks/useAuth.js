import { useCallback } from 'react';
import { useAuthStore } from '../stores/authStore';
import api from '../services/api';
import toast from 'react-hot-toast';

export const useAuth = () => {
  const { user, setUser, setIsAuthenticated, logout: logoutStore } = useAuthStore();

  const register = useCallback(
    async ({ name, email, password, confirmPassword }) => {
      try {
        const response = await api.post('/auth/register', {
          name,
          email,
          password,
          confirmPassword,
        });

        const { user, token } = response.data.data;
        localStorage.setItem('token', token);
        setUser(user);
        setIsAuthenticated(true);

        toast.success('Registration successful!');
        return { success: true };
      } catch (error) {
        const message = error.response?.data?.message || 'Registration failed';
        toast.error(message);
        return { success: false, error: message };
      }
    },
    [setUser, setIsAuthenticated]
  );

  const login = useCallback(
    async ({ email, password }) => {
      try {
        const response = await api.post('/auth/login', {
          email,
          password,
        });

        const { user, token } = response.data.data;
        localStorage.setItem('token', token);
        setUser(user);
        setIsAuthenticated(true);

        toast.success('Login successful!');
        return { success: true };
      } catch (error) {
        const message = error.response?.data?.message || 'Login failed';
        toast.error(message);
        return { success: false, error: message };
      }
    },
    [setUser, setIsAuthenticated]
  );

  const logout = useCallback(async () => {
    try {
      localStorage.removeItem('token');
      logoutStore();
      toast.success('Logged out successfully');
    } catch (error) {
      toast.error('Logout failed');
    }
  }, [logoutStore]);

  const fetchProfile = useCallback(async () => {
    try {
      const response = await api.get('/auth/profile');
      setUser(response.data.data);
    } catch (error) {
      console.error('Failed to fetch profile:', error);
    }
  }, [setUser]);

  return {
    user,
    register,
    login,
    logout,
    fetchProfile,
  };
};

export default useAuth;