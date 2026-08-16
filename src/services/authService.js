// src/services/authService.js
import api, { 
  setAuthToken, 
  clearAuthToken, 
  storeUser, 
  getStoredUser,
  isAuthenticated 
} from './api';
import { CONSTANTS } from '../utils/constants';

const authService = {
  /**
   * Login user
   * @param {string} username - Username or email
   * @param {string} password - Password
   * @returns {Promise} User data and token
   */
login: async (username, password) => {
  try {
    const response = await api.post('/auth/login', {
      username,
      password,
    });

    const data = response.data;

    console.log('LOGIN RESPONSE:', data);

    // ✅ only token is mandatory
    if (!data?.token) {
      return {
        success: false,
        error: 'Invalid response from server',
        data: null,
      };
    }

    // ✅ build user object from flat response
    const { token, ...user } = data;

    // store auth
    setAuthToken(token);
    storeUser(user);

    console.log('✅ Login successful:', user.username);

    return {
      success: true,
      data: { token, user },
      message: 'Login successful',
    };
  } catch (error) {
    console.error('❌ Login failed:', error);

    return {
      success: false,
      error:
        error.response?.data?.message ||
        'Login failed. Please check your credentials.',
      data: null,
    };
  }
},


  /**
   * Logout user
   * @returns {Promise} Logout result
   */
  logout: async () => {
    try {
      // Optional: Call logout endpoint to invalidate token on server
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout API call failed:', error.message);
      // Continue with local logout even if API fails
    } finally {
      // Clear local storage
      clearAuthToken();
      console.log('✅ User logged out');
      
      return {
        success: true,
        message: 'Logged out successfully'
      };
    }
  },

  /**
   * Register new user (Admin only)
   * @param {object} userData - User registration data
   * @returns {Promise} Registration result
   */
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      
      return {
        success: true,
        data: response.data,
        message: 'User registered successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Registration failed',
        data: null
      };
    }
  },

  /**
   * Get current user profile
   * @returns {Promise} User profile data
   */
  getCurrentUser: async () => {
    try {
      const response = await api.get('/auth/me');
      
      // Update stored user data
      if (response.data) {
        storeUser(response.data);
      }

      return {
        success: true,
        data: response.data,
        message: 'Profile fetched successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to fetch profile',
        data: null
      };
    }
  },

  /**
   * Update user profile
   * @param {object} updates - Profile updates
   * @returns {Promise} Updated user data
   */
  updateProfile: async (updates) => {
    try {
      const response = await api.put('/auth/profile', updates);
      
      // Update stored user data
      if (response.data) {
        storeUser(response.data);
      }

      return {
        success: true,
        data: response.data,
        message: 'Profile updated successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to update profile',
        data: null
      };
    }
  },

  /**
   * Change password
   * @param {string} currentPassword - Current password
   * @param {string} newPassword - New password
   * @returns {Promise} Change password result
   */
  changePassword: async (currentPassword, newPassword) => {
    try {
      const response = await api.post('/auth/change-password', {
        currentPassword,
        newPassword
      });

      return {
        success: true,
        data: response.data,
        message: 'Password changed successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to change password',
        data: null
      };
    }
  },

  /**
   * Refresh auth token
   * @returns {Promise} New token
   */
  refreshToken: async () => {
    try {
      const response = await api.post('/auth/refresh');
      const { token } = response.data;

      if (token) {
        setAuthToken(token);
        
        return {
          success: true,
          data: { token },
          message: 'Token refreshed'
        };
      }

      return {
        success: false,
        error: 'Invalid token response',
        data: null
      };
    } catch (error) {
      // If refresh fails, logout user
      clearAuthToken();
      
      return {
        success: false,
        error: error.message || 'Session expired',
        data: null
      };
    }
  },

  /**
   * Verify if user has required role
   * @param {string|string[]} requiredRole - Required role(s)
   * @returns {boolean} Has required role
   */
  hasRole: (requiredRole) => {
    const user = getStoredUser();
    if (!user || !user.role) return false;

    if (Array.isArray(requiredRole)) {
      return requiredRole.includes(user.role);
    }

    return user.role === requiredRole;
  },

  /**
   * Check if user is admin
   * @returns {boolean} Is admin
   */
  isAdmin: () => {
    return authService.hasRole(CONSTANTS.ROLES.ADMIN);
  },

  /**
   * Check if user is cashier
   * @returns {boolean} Is cashier
   */
  isCashier: () => {
    return authService.hasRole(CONSTANTS.ROLES.CASHIER);
  },

  /**
   * Check if user is kitchen staff
   * @returns {boolean} Is kitchen staff
   */
  isKitchen: () => {
    return authService.hasRole(CONSTANTS.ROLES.KITCHEN);
  },

  /**
   * Get user's redirect path based on role
   * @param {string} role - User role
   * @returns {string} Redirect path
   */
  getRoleRedirectPath: (role) => {
    switch (role) {
      case CONSTANTS.ROLES.ADMIN:
        return '/admin';
      case CONSTANTS.ROLES.CASHIER:
        return '/pos';
      case CONSTANTS.ROLES.KITCHEN:
        return '/kitchen';
      default:
        return '/';
    }
  },

  /**
   * Check authentication status
   * @returns {boolean} Is authenticated
   */
  isAuthenticated,

  getAllUsers: async () => {
  try {
    const response = await api.get('/admin/users/all');
    return {
      success: true,
      data: response.data,
      message: 'Users fetched successfully',
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || 'Failed to fetch users',
      data: null,
    };
  }
},

createUser: async (userData) => {
  try {
    const response = await api.post('/admin/users/create', userData);
    return {
      success: true,
      data: response.data,
      message: 'User created successfully',
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || 'Failed to create user',
      data: null,
    };
  }
},


updateUser: async (userId, userData) => {
  try {
    const response = await api.put(`/admin/users/${userId}`, userData);
    return {
      success: true,
      data: response.data,
      message: 'User updated successfully',
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || 'Failed to update user',
      data: null,
    };
  }
},

  deleteUser: async (userId) => {
  try {
    const response = await api.delete(`/admin/users/${userId}`);
    return {
      success: true,
      data: response.data,
      message: 'User deleted successfully',
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || 'Failed to delete user',
      data: null,
    };
  }
},
  /**
   * Get stored user
   * @returns {object|null} User object
   */
  getUser: getStoredUser,

  /**
   * Validate session (check if token is still valid)
   * @returns {Promise} Validation result
   */
  validateSession: async () => {
    if (!isAuthenticated()) {
      return { success: false, error: 'Not authenticated' };
    }

    try {
      // Verify token with server
      const response = await api.get('/auth/validate');
      
      return {
        success: true,
        data: response.data,
        message: 'Session valid'
      };
    } catch (error) {
      // Session invalid, clear auth
      clearAuthToken();
      
      return {
        success: false,
        error: 'Session expired',
        data: null
      };
    }
  }

  
};

export default authService;