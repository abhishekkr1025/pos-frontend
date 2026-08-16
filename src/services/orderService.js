// src/services/orderService.js
import api from './api';

const orderService = {
  /**
   * Create new order
   * @param {object} orderData - Order data from POSPage
   * @returns {Promise} Created order
   */
  createOrder: async (orderData) => {
    try {
      const orderPayload = {
        orderType: orderData.orderType ?? 'DINE_IN',
        tableId:   orderData.table?.id,
        items: orderData.items.map((item) => {
          const mapped = {
            branchMenuItemId: item.menuItemId,   // normalizeMenuItem sets menuItemId = menuItem.id
            quantity:         item.quantity,
          };

          // only include variant if one was selected
          if (item.selectedVariant?.id) {
            mapped.branchItemVariantId = item.selectedVariant.id;
          }

          // only include addons if any were selected
          if (item.selectedAddons?.length) {
            mapped.branchItemAddonIds = item.selectedAddons.map((a) => a.id);
          }

          return mapped;
        }),
      };

      const response = await api.post('/orders', orderPayload);
      return {
        success: true,
        data: response.data,
        message: 'Order created successfully',
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to create order',
        data: null,
      };
    }
  },

  /**
   * Get all orders
   * @param {object} params - Query parameters (date, table, status, etc.)
   * @returns {Promise} Orders list
   */
  getOrders: async (params = {}) => {
    try {
      const response = await api.get('/orders', { params });
      return {
        success: true,
        data: response.data,
        message: 'Orders fetched successfully',
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to fetch orders',
        data: null,
      };
    }
  },

  /**
   * Get single order by ID
   * @param {string} orderId - Order ID
   * @returns {Promise} Order details
   */
  getOrder: async (orderId) => {
    try {
      const response = await api.get(`/orders/${orderId}`);
      return {
        success: true,
        data: response.data,
        message: 'Order fetched successfully',
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to fetch order',
        data: null,
      };
    }
  },

  /**
   * Update order
   * @param {string} orderId - Order ID
   * @param {object} updates - Updates to apply
   * @returns {Promise} Updated order
   */
  updateOrder: async (orderId, updates) => {
    try {
      const response = await api.put(`/orders/${orderId}`, updates);
      return {
        success: true,
        data: response.data,
        message: 'Order updated successfully',
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to update order',
        data: null,
      };
    }
  },

  /**
   * Update order status
   * @param {string} orderId - Order ID
   * @param {string} status - New status
   * @returns {Promise} Updated order
   */
  updateOrderStatus: async (orderId, status) => {
    try {
      const response = await api.patch(`/orders/${orderId}/status`, { status });
      return {
        success: true,
        data: response.data,
        message: 'Order status updated successfully',
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to update order status',
        data: null,
      };
    }
  },

  /**
   * Cancel order
   * @param {string} orderId - Order ID
   * @param {string} reason - Cancellation reason
   * @returns {Promise} Cancelled order
   */
  cancelOrder: async (orderId, reason = '') => {
    try {
      const response = await api.patch(`/orders/${orderId}/cancel`, { reason });
      return {
        success: true,
        data: response.data,
        message: 'Order cancelled successfully',
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to cancel order',
        data: null,
      };
    }
  },

  /**
   * Get orders by table
   * @param {string} tableId - Table ID
   * @returns {Promise} Orders for the table
   */
  getOrdersByTable: async (tableId) => {
    try {
      const response = await api.get(`/orders/table/${tableId}`);
      return {
        success: true,
        data: response.data,
        message: 'Table orders fetched successfully',
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to fetch table orders',
        data: null,
      };
    }
  },
};

export { orderService };