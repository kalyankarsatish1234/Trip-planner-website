import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import authService from '../services/auth.service';
import { tokenService } from '../services/api.service';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Initialize auth state on mount
  useEffect(() => {
    const initAuth = async () => {
      try {
        const storedUser = tokenService.getUser();
        const token = tokenService.getAccessToken();

        if (token && storedUser) {
          // Validate token with backend
          const result = await authService.validateToken();
          if (result.valid) {
            setUser(result.user || storedUser);
            setIsAuthenticated(true);
          } else {
            // Token invalid, clear and logout
            tokenService.clearTokens();
            setUser(null);
            setIsAuthenticated(false);
          }
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        tokenService.clearTokens();
        setUser(null);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  // Login function
  const login = useCallback(async (email, password) => {
    try {
      const result = await authService.login(email, password);
      if (result.success) {
        setUser(result.user);
        setIsAuthenticated(true);
        return { success: true, user: result.user };
      }
      return { success: false, message: result.message };
    } catch (error) {
      return { success: false, message: error.message || 'Login failed' };
    }
  }, []);

  // Register function
  const register = useCallback(async (userData) => {
    try {
      const result = await authService.register(userData);
      if (result.success) {
        setUser(result.user);
        setIsAuthenticated(true);
        return { success: true, user: result.user };
      }
      return { success: false, message: result.message };
    } catch (error) {
      return { success: false, message: error.message || 'Registration failed' };
    }
  }, []);

  // Logout function
  const logout = useCallback(() => {
    tokenService.clearTokens();
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  // Check if user has specific role
  const hasRole = useCallback((role) => {
    return user?.role === role;
  }, [user]);

  // Check if user is admin
  const isAdmin = useCallback(() => {
    return hasRole('ROLE_ADMIN');
  }, [hasRole]);

  // Check if user is regular user
  const isUser = useCallback(() => {
    return hasRole('ROLE_USER');
  }, [hasRole]);

  // Get current user ID
  const getUserId = useCallback(() => {
    return user?.userID || null;
  }, [user]);

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    register,
    logout,
    hasRole,
    isAdmin,
    isUser,
    getUserId,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
