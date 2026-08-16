// src/services/menuService.js
import api from './api';

const menuService = {
  /**
   * Get all menu items
   * @param {object} params - Query parameters (category, search, etc.)
   * @returns {Promise} Menu items
   */
  getMenuItems: async (params = {}) => {
    try {
      const response = await api.get('/menu/items', { params });
      return {
        success: true,
        data: response.data,
        message: 'Menu items fetched successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to fetch menu items',
        data: null
      };
    }
  },

  /**
   * Get single menu item by ID
   * @param {string} itemId - Item ID
   * @returns {Promise} Menu item details
   */
  getMenuItem: async (itemId) => {
    try {
      const response = await api.get(`/menu/items/${itemId}`);
      return {
        success: true,
        data: response.data,
        message: 'Menu item fetched successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to fetch menu item',
        data: null
      };
    }
  },

  /**
   * Create new menu item (Admin only)
   * @param {object} itemData - Menu item data
   * @returns {Promise} Created menu item
   */
  createMenuItem: async (itemData) => {
    try {
      const response = await api.post('/menu/items', itemData);
      return {
        success: true,
        data: response.data,
        message: 'Menu item created successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to create menu item',
        data: null
      };
    }
  },

  /**
   * Update menu item (Admin only)
   * @param {string} itemId - Item ID
   * @param {object} updates - Updates to apply
   * @returns {Promise} Updated menu item
   */
  updateMenuItem: async (itemId, updates) => {
    try {
      const response = await api.put(`/menu/items/${itemId}`, updates);
      return {
        success: true,
        data: response.data,
        message: 'Menu item updated successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to update menu item',
        data: null
      };
    }
  },

  /**
   * Delete menu item (Admin only)
   * @param {string} itemId - Item ID
   * @returns {Promise} Deletion result
   */
  deleteMenuItem: async (itemId) => {
    try {
      const response = await api.delete(`/menu/items/${itemId}`);
      return {
        success: true,
        data: response.data,
        message: 'Menu item deleted successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to delete menu item',
        data: null
      };
    }
  },

  /**
   * Get all categories
   * @returns {Promise} Categories list
   */
  getCategories: async () => {
    try {
      const response = await api.get('/menu/categories');
      return {
        success: true,
        data: response.data,
        message: 'Categories fetched successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to fetch categories',
        data: null
      };
    }
  },

  /**
   * Create category (Admin only)
   * @param {object} categoryData - Category data
   * @returns {Promise} Created category
   */
  createCategory: async (categoryData) => {
    try {
      const response = await api.post('/menu/categories', categoryData);
      return {
        success: true,
        data: response.data,
        message: 'Category created successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to create category',
        data: null
      };
    }
  },

  /**
   * Update category (Admin only)
   * @param {string} categoryId - Category ID
   * @param {object} updates - Updates to apply
   * @returns {Promise} Updated category
   */
  updateCategory: async (categoryId, updates) => {
    try {
      const response = await api.put(`/menu/categories/${categoryId}`, updates);
      return {
        success: true,
        data: response.data,
        message: 'Category updated successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to update category',
        data: null
      };
    }
  },

  /**
   * Delete category (Admin only)
   * @param {string} categoryId - Category ID
   * @returns {Promise} Deletion result
   */
  deleteCategory: async (categoryId) => {
    try {
      const response = await api.delete(`/menu/categories/${categoryId}`);
      return {
        success: true,
        data: response.data,
        message: 'Category deleted successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to delete category',
        data: null
      };
    }
  }
};

export { menuService };
