// src/services/api.js


import axios from 'axios';


// ✅ Vite env variables
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';


// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add auth token to requests
api.interceptors.request.use(
  (config) => {
    // Get token from localStorage
    const token = localStorage.getItem('authToken');
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Add timestamp to prevent caching
    config.headers['X-Request-Time'] = new Date().getTime();

    console.log(`🚀 API Request: ${config.method.toUpperCase()} ${config.url}`);
    
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor - Handle responses and errors
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.config.url}`, response.status);
    return response;
  },
  (error) => {
    // Handle different error scenarios
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      
      console.error(`❌ API Error ${status}:`, data?.message || error.message);

      switch (status) {
        case 401:
          // Unauthorized - clear auth and redirect to login
          localStorage.removeItem('authToken');
          localStorage.removeItem('user');
          window.location.href = '/login';
          break;
        
        case 403:
          // Forbidden - insufficient permissions
          console.error('Access denied: Insufficient permissions');
          break;
        
        case 404:
          // Not found
          console.error('Resource not found');
          break;
        
        case 500:
          // Server error
          console.error('Server error occurred');
          break;
        
        default:
          console.error('API error:', data?.message || 'Unknown error');
      }

      return Promise.reject({
        status,
        message: data?.message || 'An error occurred',
        data: data
      });
    } else if (error.request) {
      // Request made but no response received
      console.error('❌ Network Error: No response from server');
      return Promise.reject({
        status: 0,
        message: 'Network error. Please check your connection.',
        data: null
      });
    } else {
      // Something else happened
      console.error('❌ Error:', error.message);
      return Promise.reject({
        status: 0,
        message: error.message || 'An unexpected error occurred',
        data: null
      });
    }
  }
);

// API helper methods
export const apiHelper = {
  /**
   * GET request
   */
  get: async (url, params = {}) => {
    try {
      const response = await api.get(url, { params });
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message, data: null };
    }
  },

  /**
   * POST request
   */
  post: async (url, data = {}) => {
    try {
      const response = await api.post(url, data);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message, data: null };
    }
  },

  /**
   * PUT request
   */
  put: async (url, data = {}) => {
    try {
      const response = await api.put(url, data);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message, data: null };
    }
  },

  /**
   * PATCH request
   */
  patch: async (url, data = {}) => {
    try {
      const response = await api.patch(url, data);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message, data: null };
    }
  },

  /**
   * DELETE request
   */
  delete: async (url) => {
    try {
      const response = await api.delete(url);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message, data: null };
    }
  }
};

// Upload file helper
export const uploadFile = async (url, file, onProgress) => {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await api.post(url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        if (onProgress) onProgress(percentCompleted);
      },
    });

    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message, data: null };
  }
};

// Set auth token manually (useful after login)
export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('authToken', token);
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    localStorage.removeItem('authToken');
    delete api.defaults.headers.common['Authorization'];
  }
};

// Clear auth token (useful for logout)
export const clearAuthToken = () => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('user');
  delete api.defaults.headers.common['Authorization'];
};

// Check if user is authenticated
export const isAuthenticated = () => {
  const token = localStorage.getItem('authToken');
  return !!token;
};

// Get stored user data
export const getStoredUser = () => {
  const userStr = localStorage.getItem('user');
  try {
    return userStr ? JSON.parse(userStr) : null;
  } catch {
    return null;
  }
};

// Store user data
export const storeUser = (user) => {
  if (user) {
    localStorage.setItem('user', JSON.stringify(user));
  } else {
    localStorage.removeItem('user');
  }
};

// WebSocket URL (for real-time features)
export const WS_BASE_URL =
  import.meta.env.VITE_WS_URL || 'http://localhost:8080/ws';


// Export default api instance
export default api;