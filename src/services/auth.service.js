import apiService, { tokenService } from './api.service';
import { API_ENDPOINTS } from '../config/api.config';

const authService = {
  // Login with email and password
  login: async (email, password) => {
    try {
      const response = await apiService.post(API_ENDPOINTS.AUTH.LOGIN, {
        email,
        password,
      });

      if (response.success && response.accessToken) {
        tokenService.setTokens(
          response.accessToken,
          response.refreshToken,
          response.user
        );
        return {
          success: true,
          user: response.user,
          message: response.message,
        };
      }

      return {
        success: false,
        message: response.message || 'Login failed',
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Login failed. Please try again.',
      };
    }
  },

  // Register new user
  register: async (userData) => {
    try {
      const response = await apiService.post(API_ENDPOINTS.AUTH.REGISTER, userData);

      if (response.success && response.accessToken) {
        tokenService.setTokens(
          response.accessToken,
          response.refreshToken,
          response.user
        );
        return {
          success: true,
          user: response.user,
          message: response.message,
        };
      }

      return {
        success: false,
        message: response.message || 'Registration failed',
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Registration failed. Please try again.',
      };
    }
  },

  // Logout
  logout: () => {
    tokenService.clearTokens();
    window.location.href = '/login';
  },

  // Refresh token
  refreshToken: async () => {
    try {
      const refreshToken = tokenService.getRefreshToken();
      if (!refreshToken) {
        return { success: false, message: 'No refresh token' };
      }

      const response = await apiService.post(
        API_ENDPOINTS.AUTH.REFRESH,
        {},
        {
          headers: {
            Authorization: `Bearer ${refreshToken}`,
          },
        }
      );

      if (response.success) {
        tokenService.setTokens(
          response.accessToken,
          response.refreshToken,
          response.user
        );
        return { success: true };
      }

      return { success: false, message: response.message };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Token refresh failed',
      };
    }
  },

  // Validate token
  validateToken: async () => {
    try {
      const token = tokenService.getAccessToken();
      if (!token) {
        return { success: false, valid: false };
      }

      const response = await apiService.post(API_ENDPOINTS.AUTH.VALIDATE);
      return {
        success: response.success,
        valid: response.success,
        user: response.data,
      };
    } catch (error) {
      return { success: false, valid: false };
    }
  },

  // Get current user
  getCurrentUser: () => {
    return tokenService.getUser();
  },

  // Check if authenticated
  isAuthenticated: () => {
    return tokenService.isAuthenticated();
  },

  // Check if user has role
  hasRole: (role) => {
    return tokenService.hasRole(role);
  },

  // Check if admin
  isAdmin: () => {
    return tokenService.isAdmin();
  },

  // Check if regular user
  isUser: () => {
    return tokenService.isUser();
  },

  // Get user role
  getUserRole: () => {
    return tokenService.getUserRole();
  },

  // Forgot password
  forgotPassword: async (email) => {
    try {
      const response = await apiService.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, { email });
      return {
        success: response.success,
        message: response.message || 'Reset link sent to your email',
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to send reset link',
      };
    }
  },

  // Reset password
  resetPassword: async (token, password) => {
    try {
      const response = await apiService.post(API_ENDPOINTS.AUTH.RESET_PASSWORD(token), { password });
      return {
        success: response.success,
        message: response.message || 'Password reset successful',
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to reset password',
      };
    }
  },
};

export default authService;
