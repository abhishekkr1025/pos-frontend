import api from './api';

const branchService = {
  /**
   * Get all branches by restaurant ID
   * @param {number} restaurantId - Restaurant ID
   * @returns {Promise} List of branches
   */
  getBranchesByRestaurant: async (restaurantId) => {
    try {
      const response = await api.get(`/branch/${restaurantId}`);
      return {
        success: true,
        data: response.data,
        message: 'Branches fetched successfully',
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to fetch branches',
        data: null,
      };
    }
  },

  /**
   * Get branch by ID
   * @param {number} branchId - Branch ID
   * @returns {Promise} Branch data
   */
  getBranchById: async (branchId) => {
    try {
      const response = await api.get(`/branch/details/${branchId}`);
      return {
        success: true,
        data: response.data,
        message: 'Branch fetched successfully',
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to fetch branch',
        data: null,
      };
    }
  },

  /**
   * Create a new branch
   * @param {object} branchData - Branch data
   * @returns {Promise} Created branch
   */
  createBranch: async (branchData) => {
    try {
      const response = await api.post('/branch/create', branchData);
      return {
        success: true,
        data: response.data,
        message: 'Branch created successfully',
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to create branch',
        data: null,
      };
    }
  },

  /**
   * Update a branch
   * @param {number} branchId - Branch ID
   * @param {object} branchData - Updated branch data
   * @returns {Promise} Updated branch
   */
  updateBranch: async (branchId, branchData) => {
    try {
      const response = await api.put(`/branch/${branchId}`, branchData);
      return {
        success: true,
        data: response.data,
        message: 'Branch updated successfully',
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to update branch',
        data: null,
      };
    }
  },

  /**
   * Delete a branch
   * @param {number} branchId - Branch ID
   * @returns {Promise} Deletion result
   */
  deleteBranch: async (branchId) => {
    try {
      const response = await api.delete(`/branch/${branchId}`);
      return {
        success: true,
        data: response.data,
        message: 'Branch deleted successfully',
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to delete branch',
        data: null,
      };
    }
  },
};

export default branchService;