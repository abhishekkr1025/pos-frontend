import api from './api';

const restaurantService = {
  /**
   * Get all restaurants
   * @returns {Promise} List of restaurants
   */
  getAllRestaurants: async () => {
    try {
      const response = await api.get('/restaurants/all');
      return {
        success: true,
        data: response.data,
        message: 'Restaurants fetched successfully',
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to fetch restaurants',
        data: null,
      };
    }
  },

  /**
   * Get restaurant by ID
   * @param {number} restaurantId - Restaurant ID
   * @returns {Promise} Restaurant data
   */
  getRestaurantById: async (restaurantId) => {
    try {
      const response = await api.get(`/restaurants/${restaurantId}`);
      return {
        success: true,
        data: response.data,
        message: 'Restaurant fetched successfully',
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to fetch restaurant',
        data: null,
      };
    }
  },

  /**
   * Create a new restaurant
   * @param {object} restaurantData - Restaurant data
   * @returns {Promise} Created restaurant
   */
  createRestaurant: async (restaurantData) => {
    try {
      const response = await api.post('/restaurants/create', restaurantData);
      return {
        success: true,
        data: response.data,
        message: 'Restaurant created successfully',
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to create restaurant',
        data: null,
      };
    }
  },

  /**
   * Update a restaurant
   * @param {number} restaurantId - Restaurant ID
   * @param {object} restaurantData - Updated restaurant data
   * @returns {Promise} Updated restaurant
   */
  updateRestaurant: async (restaurantId, restaurantData) => {
    try {
      const response = await api.put(`/restaurants/${restaurantId}`, restaurantData);
      return {
        success: true,
        data: response.data,
        message: 'Restaurant updated successfully',
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to update restaurant',
        data: null,
      };
    }
  },

  /**
   * Delete a restaurant
   * @param {number} restaurantId - Restaurant ID
   * @returns {Promise} Deletion result
   */
  deleteRestaurant: async (restaurantId) => {
    try {
      const response = await api.delete(`/restaurants/${restaurantId}`);
      return {
        success: true,
        data: response.data,
        message: 'Restaurant deleted successfully',
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to delete restaurant',
        data: null,
      };
    }
  },
};

export default restaurantService;