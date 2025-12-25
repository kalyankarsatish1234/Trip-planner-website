import apiService from './api.service';
import { API_ENDPOINTS } from '../config/api.config';

const holidayService = {
  // Get holiday by ID
  getHolidayById: async (id) => {
    const response = await apiService.get(API_ENDPOINTS.HOLIDAY.GET(id));
    return response.data;
  },

  // Get holidays by location
  getHolidaysByLocation: async (location) => {
    const response = await apiService.get(API_ENDPOINTS.HOLIDAY.BY_LOCATION(location));
    return response.data || [];
  },
};

export default holidayService;
