export const CONSTANTS = {
  // User Roles
  ROLES: {
    ADMIN: 'ADMIN',
    CASHIER: 'CASHIER',
    KITCHEN: 'KITCHEN'
  },

  // Order Status
  ORDER_STATUS: {
    PENDING: 'pending',
    PREPARING: 'preparing',
    READY: 'ready',
    SERVED: 'served',
    CANCELLED: 'cancelled'
  },

  // Table Status
  TABLE_STATUS: {
    AVAILABLE: 'available',
    OCCUPIED: 'occupied',
    RESERVED: 'reserved'
  },

  // Payment Methods
  PAYMENT_METHODS: {
    CASH: 'cash',
    UPI: 'upi',
    CARD: 'card'
  },

  // GST Rates
  GST: {
    CGST: 2.5,
    SGST: 2.5,
    TOTAL: 5
  },

  // WebSocket Events
  WS_EVENTS: {
    ORDER_CREATED: 'order:created',
    ORDER_UPDATED: 'order:updated',
    ORDER_COMPLETED: 'order:completed',
    TABLE_UPDATED: 'table:updated'
  },

  // API Routes
  API_ROUTES: {
    AUTH: '/auth',
    MENU: '/menu',
    ORDERS: '/orders',
    TABLES: '/tables',
    USERS: '/users',
    REPORTS: '/reports'
  }
};