// src/services/kitchenService.js
import api from './api';

const kitchenService = {
  /**
   * Get kitchen orders (pending and preparing)
   * @returns {Promise} Kitchen orders
   */
  getKitchenOrders: async () => {
    try {
      const response = await api.get('/kitchen/orders');
      return {
        success: true,
        data: response.data,
        message: 'Kitchen orders fetched successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to fetch kitchen orders',
        data: null
      };
    }
  },

  /**
   * Update order status in kitchen
   * @param {string} orderId - Order ID
   * @param {string} status - New status (preparing, ready, served)
   * @returns {Promise} Updated order
   */
  updateOrderStatus: async (orderId, status) => {
    try {
      const response = await api.patch(`/kitchen/orders/${orderId}/status`, { 
        status,
        updatedAt: new Date().toISOString()
      });
      return {
        success: true,
        data: response.data,
        message: `Order marked as ${status}`
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to update order status',
        data: null
      };
    }
  },

  /**
   * Update individual item status
   * @param {string} orderId - Order ID
   * @param {string} itemId - Item ID
   * @param {string} status - New status
   * @returns {Promise} Updated order
   */
  updateItemStatus: async (orderId, itemId, status) => {
    try {
      const response = await api.patch(
        `/kitchen/orders/${orderId}/items/${itemId}/status`, 
        { status }
      );
      return {
        success: true,
        data: response.data,
        message: 'Item status updated'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to update item status',
        data: null
      };
    }
  },

  /**
   * Mark order as preparing
   * @param {string} orderId - Order ID
   * @returns {Promise} Updated order
   */
  startPreparing: async (orderId) => {
    return kitchenService.updateOrderStatus(orderId, 'preparing');
  },

  /**
   * Mark order as ready
   * @param {string} orderId - Order ID
   * @returns {Promise} Updated order
   */
  markAsReady: async (orderId) => {
    return kitchenService.updateOrderStatus(orderId, 'ready');
  },

  /**
   * Mark order as served
   * @param {string} orderId - Order ID
   * @returns {Promise} Updated order
   */
  markAsServed: async (orderId) => {
    return kitchenService.updateOrderStatus(orderId, 'served');
  },

  /**
   * Get kitchen statistics
   * @returns {Promise} Kitchen stats
   */
  getKitchenStats: async () => {
    try {
      const response = await api.get('/kitchen/stats');
      return {
        success: true,
        data: response.data,
        message: 'Kitchen stats fetched successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to fetch kitchen stats',
        data: null
      };
    }
  }
};

export { kitchenService };