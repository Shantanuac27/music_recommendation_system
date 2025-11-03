import { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Check if user is logged in and validate token
    const checkAuthStatus = async () => {
      const savedUser = localStorage.getItem('musicAppUser');
      if (savedUser) {
        try {
          const userData = JSON.parse(savedUser);
          if (userData.token) {
            // Validate token with backend
            const response = await authApi.getCurrentUser();
            setUser({
              ...response.user,
              token: userData.token
            });
          }
        } catch (error) {
          console.error('Token validation failed:', error);
          // Clear invalid token
          localStorage.removeItem('musicAppUser');
          setUser(null);
        }
      }
      setLoading(false);
    };

    checkAuthStatus();
  }, []);

  const login = async (email, password) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await authApi.login(email, password);
      
      const userData = {
        ...response.user,
        token: response.token
      };
      
      setUser(userData);
      localStorage.setItem('musicAppUser', JSON.stringify(userData));
      
      return userData;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (username, email, password) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await authApi.signup(username, email, password);
      
      const userData = {
        ...response.user,
        token: response.token
      };
      
      setUser(userData);
      localStorage.setItem('musicAppUser', JSON.stringify(userData));
      
      return userData;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const forgotPassword = async (email) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await authApi.forgotPassword(email);
      return response;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (token, password) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await authApi.resetPassword(token, password);
      return response;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('musicAppUser');
  };

  const value = {
    user,
    login,
    signup,
    forgotPassword,
    resetPassword,
    logout,
    loading,
    error,
    setError
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};