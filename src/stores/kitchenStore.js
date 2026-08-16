// src/stores/kitchenStore.js
import { create } from 'zustand';
import { CONSTANTS } from '../utils/constants';

export const useKitchenStore = create((set, get) => ({
  // Active orders
  orders: [],

  // Filters
  statusFilter: 'all', // 'all', 'pending', 'preparing', 'ready'

  // Set orders
  setOrders: (orders) => set({ orders }),

  // Add new order
  addOrder: (order) => set((state) => ({
    orders: [order, ...state.orders]
  })),

  // Update order
  updateOrder: (orderId, updates) => set((state) => ({
    orders: state.orders.map((order) =>
      order.orderId === orderId ? { ...order, ...updates } : order
    )
  })),

  // Update order status
  updateOrderStatus: (orderId, status) => set((state) => ({
    orders: state.orders.map((order) =>
      order.orderId === orderId 
        ? { ...order, status, updatedAt: new Date().toISOString() } 
        : order
    )
  })),

  // Update order item status
  updateOrderItemStatus: (orderId, itemId, status) => set((state) => ({
    orders: state.orders.map((order) =>
      order.orderId === orderId
        ? {
            ...order,
            items: order.items.map((item) =>
              item.id === itemId ? { ...item, status } : item
            )
          }
        : order
    )
  })),

  // Remove order (mark as completed)
  removeOrder: (orderId) => set((state) => ({
    orders: state.orders.filter((order) => order.orderId !== orderId)
  })),

  // Set status filter
  setStatusFilter: (filter) => set({ statusFilter: filter }),

  // Get filtered orders
  getFilteredOrders: () => {
    const { orders, statusFilter } = get();
    if (statusFilter === 'all') return orders;
    return orders.filter((order) => order.status === statusFilter);
  },

  // Get pending orders count
  getPendingCount: () => {
    const { orders } = get();
    return orders.filter(
      (order) => order.status === CONSTANTS.ORDER_STATUS.PENDING
    ).length;
  },

  // Get preparing orders count
  getPreparingCount: () => {
    const { orders } = get();
    return orders.filter(
      (order) => order.status === CONSTANTS.ORDER_STATUS.PREPARING
    ).length;
  }
}));