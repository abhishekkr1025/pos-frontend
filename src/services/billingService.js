// src/services/billingService.js
import api from './api';

const billingService = {
  /**
   * Create bill/invoice
   * @param {object} billData - Bill data
   * @returns {Promise} Created bill
   */
  createBill: async (billData) => {
    try {
      const response = await api.post('/billing/bills', billData);
      return {
        success: true,
        data: response.data,
        message: 'Bill created successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to create bill',
        data: null
      };
    }
  },

  /**
   * Process payment
   * @param {string} orderId - Order ID
   * @param {object} paymentData - Payment details
   * @returns {Promise} Payment result
   */
  processPayment: async (orderId, paymentData) => {
    try {
      const response = await api.post(`/billing/orders/${orderId}/payment`, paymentData);
      return {
        success: true,
        data: response.data,
        message: 'Payment processed successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to process payment',
        data: null
      };
    }
  },

  /**
   * Get bill by order ID
   * @param {string} orderId - Order ID
   * @returns {Promise} Bill details
   */
  getBillByOrder: async (orderId) => {
    try {
      const response = await api.get(`/billing/orders/${orderId}/bill`);
      return {
        success: true,
        data: response.data,
        message: 'Bill fetched successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to fetch bill',
        data: null
      };
    }
  },

  /**
   * Apply discount
   * @param {string} orderId - Order ID
   * @param {object} discountData - Discount details
   * @returns {Promise} Updated bill
   */
  applyDiscount: async (orderId, discountData) => {
    try {
      const response = await api.post(`/billing/orders/${orderId}/discount`, discountData);
      return {
        success: true,
        data: response.data,
        message: 'Discount applied successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to apply discount',
        data: null
      };
    }
  }
};

export { billingService };