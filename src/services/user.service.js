import apiService from './api.service';
import { API_ENDPOINTS } from '../config/api.config';

const userService = {
  // Get user by ID
  getUserById: async (id) => {
    const response = await apiService.get(API_ENDPOINTS.USER.GET(id));
    return response.data;
  },

  // Update user profile
  updateUser: async (id, userData) => {
    const response = await apiService.put(API_ENDPOINTS.USER.UPDATE(id), userData);
    return response.data;
  },

  // Update password
  updatePassword: async (userId, newPassword) => {
    const response = await apiService.put(API_ENDPOINTS.USER.UPDATE_PASSWORD, {
      userId,
      newPassword,
    });
    return response.data;
  },

  // Delete user
  deleteUser: async (id) => {
    const response = await apiService.delete(API_ENDPOINTS.USER.DELETE(id));
    return response.data;
  },
};

export default userService;
