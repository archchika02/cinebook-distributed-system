import axios from 'axios';
import toast from 'react-hot-toast';

// Base URL for NGINX load balancer
const API_BASE_URL = 'http://localhost'; // NGINX running on port 80

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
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
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      switch (error.response.status) {
        case 401:
          toast.error('Session expired. Please login again.');
          localStorage.removeItem('token');
          window.location.href = '/login';
          break;
        case 500:
          toast.error('Server error. Please try again later.');
          break;
        default:
          toast.error(error.response.data?.message || 'An error occurred');
      }
    } else if (error.request) {
      // The request was made but no response was received
      toast.error('Network error. Please check your connection.');
    } else {
      // Something happened in setting up the request
      toast.error('Request configuration error.');
    }
    return Promise.reject(error);
  }
);

// Health check endpoints
export const checkServerHealth = async (port) => {
  try {
    const response = await axios.get(`http://localhost:${port}/health`, {
      timeout: 5000
    });
    return {
      port,
      status: 'healthy',
      responseTime: response.headers['x-response-time'],
      instance: response.data.instance
    };
  } catch (error) {
    return {
      port,
      status: 'unhealthy',
      error: error.message
    };
  }
};

// Booking endpoints
export const bookingApi = {
  // Get available shows
  getShows: async (date) => {
    const response = await api.get('/api/shows', { params: { date } });
    return response.data;
  },

  // Get seat availability for a show
  getSeatAvailability: async (showId) => {
    const response = await api.get(`/api/shows/${showId}/seats`);
    return response.data;
  },

  // Hold seats temporarily
  holdSeats: async (showId, seatIds) => {
    const response = await api.post(`/api/shows/${showId}/hold`, { seatIds });
    return response.data;
  },

  // Confirm booking
  confirmBooking: async (showId, seatIds, paymentDetails) => {
    const response = await api.post(`/api/shows/${showId}/book`, {
      seatIds,
      paymentDetails
    });
    return response.data;
  },

  // Get booking details
  getBooking: async (bookingId) => {
    const response = await api.get(`/api/bookings/${bookingId}`);
    return response.data;
  },

  // Cancel booking
  cancelBooking: async (bookingId) => {
    const response = await api.delete(`/api/bookings/${bookingId}`);
    return response.data;
  }
};

// Auth endpoints
export const authApi = {
  login: async (email, password, role) => {
    const response = await api.post('/api/auth/login', { email, password, role });
    return response.data;
  },

  register: async (userData) => {
    const response = await api.post('/api/auth/register', userData);
    return response.data;
  },

  logout: async () => {
    const response = await api.post('/api/auth/logout');
    return response.data;
  }
};

// Admin endpoints
export const adminApi = {
  getStats: async () => {
    const response = await api.get('/api/admin/stats');
    return response.data;
  },

  getServerHealth: async () => {
    const response = await api.get('/api/admin/health');
    return response.data;
  },

  getRecentBookings: async (limit = 10) => {
    const response = await api.get('/api/admin/bookings', { params: { limit } });
    return response.data;
  },

  // Simulate server failure for demo
  simulateFailure: async (port) => {
    const response = await api.post('/api/admin/simulate-failure', { port });
    return response.data;
  }
};

// Monitor endpoints for demo
export const monitorApi = {
  getActiveInstances: async () => {
    // Check both backend instances
    const instances = await Promise.all([
      checkServerHealth(3001),
      checkServerHealth(3002)
    ]);
    return instances;
  },

  getLoadBalancerStats: async () => {
    const response = await api.get('/nginx-stats');
    return response.data;
  }
};

export default api;