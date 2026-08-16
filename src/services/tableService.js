// src/services/tableService.js
import api from './api';

const tableService = {
  /**
   * Get all tables
   * @returns {Promise} Tables list
   */
  getTables: async () => {
    try {
      const response = await api.get('/tables');
      return {
        success: true,
        data: response.data,
        message: 'Tables fetched successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to fetch tables',
        data: null
      };
    }
  },

  /**
   * Create table (Admin only)
   * @param {object} tableData - Table data
   * @returns {Promise} Created table
   */
  createTable: async (tableData) => {
    try {
      const response = await api.post('/tables', tableData);
      return {
        success: true,
        data: response.data,
        message: 'Table created successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to create table',
        data: null
      };
    }
  },

  /**
   * Update table
   * @param {string} tableId - Table ID
   * @param {object} updates - Updates to apply
   * @returns {Promise} Updated table
   */
  updateTable: async (tableId, updates) => {
    try {
      const response = await api.put(`/tables/${tableId}`, updates);
      return {
        success: true,
        data: response.data,
        message: 'Table updated successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to update table',
        data: null
      };
    }
  },

  /**
   * Delete table (Admin only)
   * @param {string} tableId - Table ID
   * @returns {Promise} Deletion result
   */
  deleteTable: async (tableId) => {
    try {
      const response = await api.delete(`/tables/${tableId}`);
      return {
        success: true,
        data: response.data,
        message: 'Table deleted successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to delete table',
        data: null
      };
    }
  },

  /**
   * Update table status
   * @param {string} tableId - Table ID
   * @param {string} status - New status
   * @returns {Promise} Updated table
   */
  updateTableStatus: async (tableId, status) => {
    try {
      const response = await api.patch(`/tables/${tableId}/status`, { status });
      return {
        success: true,
        data: response.data,
        message: 'Table status updated'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to update table status',
        data: null
      };
    }
  }
};

export {tableService}