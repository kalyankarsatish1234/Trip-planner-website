// API Configuration
const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:8080',
  TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
};

// API Endpoints
export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh',
    VALIDATE: '/auth/validate',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: (token) => `/auth/reset-password/${token}`,
  },
  // User endpoints (legacy - still supported)
  USER: {
    SIGNIN: '/user/signin',
    SIGNUP: '/user/signup',
    GET: (id) => `/user/${id}`,
    UPDATE: (id) => `/user/update/${id}`,
    UPDATE_PASSWORD: '/user/update',
    DELETE: (id) => `/user/delete/${id}`,
  },
  // Flight endpoints
  FLIGHT: {
    LOCATIONS: '/flight/locations',
    ALL: '/flight/all',
    SEARCH: (to, from, dep, passengers) => `/flight/${to}/${from}/${dep}/${passengers}`,
    GET: (id) => `/flight/${id}`,
    BY_DESTINATION: (dest) => `/flight/to/${dest}`,
    UPLOAD_IMAGE: (id) => `/flight/images/${id}`,
  },
  // Booking endpoints
  BOOKING: {
    CREATE: '/book/newbooking',
    GET: (id) => `/book/${id}`,
    USER_BOOKINGS: (id) => `/book/user/${id}`,
    USER_TICKETS: (id) => `/book/userTickets/${id}`,
    CANCEL: (id) => `/book/cancel/${id}`,
    CREATE_ORDER: '/book/order',
    UPDATE_ORDER: (id) => `/book/updateOrder/${id}`,
  },
  // Holiday endpoints
  HOLIDAY: {
    GET: (id) => `/holiday/${id}`,
    BY_LOCATION: (location) => `/holiday/location/${location}`,
  },
};

export default API_CONFIG;
