import apiService from './api.service';
import { API_ENDPOINTS } from '../config/api.config';

const bookingService = {
  // Create new booking
  createBooking: async (bookingData) => {
    const response = await apiService.post(API_ENDPOINTS.BOOKING.CREATE, bookingData);
    return response.data;
  },

  // Get booking by ID
  getBookingById: async (id) => {
    const response = await apiService.get(API_ENDPOINTS.BOOKING.GET(id));
    return response.data;
  },

  // Get user's bookings
  getUserBookings: async (userId) => {
    const response = await apiService.get(API_ENDPOINTS.BOOKING.USER_BOOKINGS(userId));
    return response.data || [];
  },

  // Get user's tickets
  getUserTickets: async (userId) => {
    const response = await apiService.get(API_ENDPOINTS.BOOKING.USER_TICKETS(userId));
    return response.data || [];
  },

  // Cancel booking
  cancelBooking: async (id) => {
    const response = await apiService.delete(API_ENDPOINTS.BOOKING.CANCEL(id));
    return response.data;
  },

  // Create payment order
  createOrder: async (amount, bookingId) => {
    const response = await apiService.post(API_ENDPOINTS.BOOKING.CREATE_ORDER, {
      amount,
      bookingID: bookingId,
    });
    return response.data;
  },

  // Update order status
  updateOrderStatus: async (orderId) => {
    const response = await apiService.put(API_ENDPOINTS.BOOKING.UPDATE_ORDER(orderId));
    return response.data;
  },
};

export default bookingService;
