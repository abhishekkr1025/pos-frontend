// src/stores/adminStore.js
import { create } from 'zustand';

export const useAdminStore = create((set, get) => ({
  // Users management
  users: [],
  
  // Menu items
  menuItems: [],
  categories: [],
  
  // Tables
  tables: [],

  // Reports data
  salesData: null,
  
  // Selected branch (for multi-branch)
  selectedBranch: null,

  // Set users
  setUsers: (users) => set({ users }),

  // Add user
  addUser: (user) => set((state) => ({
    users: [...state.users, user]
  })),

  // Update user
  updateUser: (userId, updates) => set((state) => ({
    users: state.users.map((user) =>
      user.id === userId ? { ...user, ...updates } : user
    )
  })),

  // Delete user
  deleteUser: (userId) => set((state) => ({
    users: state.users.filter((user) => user.id !== userId)
  })),

  // Set menu items
  setMenuItems: (items) => set({ menuItems: items }),

  // Add menu item
  addMenuItem: (item) => set((state) => ({
    menuItems: [...state.menuItems, item]
  })),

  // Update menu item
  updateMenuItem: (itemId, updates) => set((state) => ({
    menuItems: state.menuItems.map((item) =>
      item.id === itemId ? { ...item, ...updates } : item
    )
  })),

  // Delete menu item
  deleteMenuItem: (itemId) => set((state) => ({
    menuItems: state.menuItems.filter((item) => item.id !== itemId)
  })),

  // Set categories
  setCategories: (categories) => set({ categories }),

  // Add category
  addCategory: (category) => set((state) => ({
    categories: [...state.categories, category]
  })),

  // Update category
  updateCategory: (categoryId, updates) => set((state) => ({
    categories: state.categories.map((cat) =>
      cat.id === categoryId ? { ...cat, ...updates } : cat
    )
  })),

  // Delete category
  deleteCategory: (categoryId) => set((state) => ({
    categories: state.categories.filter((cat) => cat.id !== categoryId)
  })),

  // Set tables
  setTables: (tables) => set({ tables }),

  // Add table
  addTable: (table) => set((state) => ({
    tables: [...state.tables, table]
  })),

  // Update table
  updateTable: (tableId, updates) => set((state) => ({
    tables: state.tables.map((table) =>
      table.id === tableId ? { ...table, ...updates } : table
    )
  })),

  // Delete table
  deleteTable: (tableId) => set((state) => ({
    tables: state.tables.filter((table) => table.id !== tableId)
  })),

  // Set sales data
  setSalesData: (data) => set({ salesData: data }),

  // Set selected branch
  setSelectedBranch: (branch) => set({ selectedBranch: branch })
}));
