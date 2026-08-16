// src/stores/posStore.js
import { create } from 'zustand';

export const usePOSStore = create((set, get) => ({
  // Current selected table
  selectedTable: null,
  
  // Cart items
  cart: [],
  
  // Tables list
  tables: [],

  // Set selected table
  setSelectedTable: (table) => set({ selectedTable: table }),

  // Clear selected table
  clearSelectedTable: () => set({ selectedTable: null, cart: [] }),

  // Add item to cart
  addToCart: (item) => set((state) => {
    const existingItem = state.cart.find(
      (cartItem) => 
        cartItem.id === item.id && 
        JSON.stringify(cartItem.selectedVariant) === JSON.stringify(item.selectedVariant) &&
        JSON.stringify(cartItem.selectedAddons) === JSON.stringify(item.selectedAddons)
    );

    if (existingItem) {
      return {
        cart: state.cart.map((cartItem) =>
          cartItem.id === existingItem.id &&
          JSON.stringify(cartItem.selectedVariant) === JSON.stringify(existingItem.selectedVariant) &&
          JSON.stringify(cartItem.selectedAddons) === JSON.stringify(existingItem.selectedAddons)
            ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
            : cartItem
        )
      };
    }

    return { cart: [...state.cart, { ...item, cartId: Date.now() }] };
  }),

  // Update cart item quantity
  updateCartItemQuantity: (cartId, quantity) => set((state) => ({
    cart: quantity > 0
      ? state.cart.map((item) =>
          item.cartId === cartId ? { ...item, quantity } : item
        )
      : state.cart.filter((item) => item.cartId !== cartId)
  })),

  // Remove item from cart
  removeFromCart: (cartId) => set((state) => ({
    cart: state.cart.filter((item) => item.cartId !== cartId)
  })),

  // Clear cart
  clearCart: () => set({ cart: [] }),

  // Get cart total
  getCartTotal: () => {
    const { cart } = get();
    return cart.reduce((total, item) => {
      const itemPrice = item.selectedVariant?.price || item.price;
      const addonsPrice = item.selectedAddons?.reduce(
        (sum, addon) => sum + addon.price, 
        0
      ) || 0;
      return total + (itemPrice + addonsPrice) * item.quantity;
    }, 0);
  },

  // Get cart item count
  getCartItemCount: () => {
    const { cart } = get();
    return cart.reduce((count, item) => count + item.quantity, 0);
  },

  // Set tables
  setTables: (tables) => set({ tables }),

  // Update table status
  updateTableStatus: (tableId, status) => set((state) => ({
    tables: state.tables.map((table) =>
      table.id === tableId ? { ...table, status } : table
    )
  }))
}));