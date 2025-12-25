import apiService from './api.service';
import { API_ENDPOINTS } from '../config/api.config';

const flightService = {
  // Get all locations
  getLocations: async () => {
    const response = await apiService.get(API_ENDPOINTS.FLIGHT.LOCATIONS);
    return response.data || [];
  },

  // Get all flights
  getAllFlights: async () => {
    const response = await apiService.get(API_ENDPOINTS.FLIGHT.ALL);
    return response.data || [];
  },

  // Search flights
  searchFlights: async (to, from, departureDate, passengers) => {
    const response = await apiService.get(
      API_ENDPOINTS.FLIGHT.SEARCH(to, from, departureDate, passengers)
    );
    return response.data || [];
  },

  // Get single flight by ID
  getFlightById: async (id) => {
    const response = await apiService.get(API_ENDPOINTS.FLIGHT.GET(id));
    return response.data;
  },

  // Get flights by destination
  getFlightsByDestination: async (destination) => {
    const response = await apiService.get(API_ENDPOINTS.FLIGHT.BY_DESTINATION(destination));
    return response.data || [];
  },

  // Upload location image (Admin only)
  uploadImage: async (id, imageFile) => {
    const formData = new FormData();
    formData.append('imageFile', imageFile);
    const response = await apiService.upload(API_ENDPOINTS.FLIGHT.UPLOAD_IMAGE(id), formData);
    return response.data;
  },
};

export default flightService;
