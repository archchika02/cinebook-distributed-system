import axios from 'axios';
import toast from 'react-hot-toast';

// Base URLs for different services
const AUTH_API_URL = 'http://localhost:3001/api';  // Auth service
const BOOKING_API_URL = 'http://localhost/api';     // NGINX load balancer

// Create separate axios instances
export const authApi = axios.create({
  baseURL: AUTH_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const bookingApi = axios.create({
  baseURL: BOOKING_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token to booking API
bookingApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
const errorHandler = (error) => {
  if (error.response) {
    switch (error.response.status) {
      case 401:
        toast.error('Session expired. Please login again.');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
        break;
      case 400:
        toast.error(error.response.data?.error || 'Bad request');
        break;
      case 500:
        toast.error('Server error. Please try again later.');
        break;
      default:
        toast.error(error.response.data?.error || 'An error occurred');
    }
  } else if (error.request) {
    toast.error('Cannot connect to server. Please check your connection.');
  } else {
    toast.error('Request configuration error.');
  }
  return Promise.reject(error);
};

authApi.interceptors.response.use(null, errorHandler);
bookingApi.interceptors.response.use(null, errorHandler);

// Auth endpoints
export const authEndpoints = {
  register: async (userData) => {
    const response = await authApi.post('/auth/register', userData);
    return response.data;
  },

  login: async (email, password, role) => {
    const response = await authApi.post('/auth/login', { email, password, role });
    return response.data;
  },

  getProfile: async () => {
    const response = await authApi.get('/auth/profile');
    return response.data;
  },

  updateProfile: async (userData) => {
    const response = await authApi.put('/users/profile', userData);
    return response.data;
  }
};

// Booking endpoints
export const bookingEndpoints = {
  getMovies: async () => {
    const response = await bookingApi.get('/movies');
    return response.data;
  },

  getShows: async (date) => {
    const response = await bookingApi.get('/shows', { params: { date } });
    return response.data;
  },

  getSeatAvailability: async (showId) => {
    const response = await bookingApi.get(`/shows/${showId}/seats`);
    return response.data;
  },

  holdSeats: async (showId, seatIds) => {
    const response = await bookingApi.post(`/shows/${showId}/hold`, { seatIds });
    return response.data;
  },

  confirmBooking: async (showId, seatIds) => {
    const response = await bookingApi.post(`/shows/${showId}/book`, { seatIds });
    return response.data;
  }
};

export default { authEndpoints, bookingEndpoints };