// src/stores/uiStore.js
import { create } from 'zustand';

const getInitialTheme = () => {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return 'light';
};

const applyThemeToDocument = (theme) => {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle('dark', theme === 'dark');
  document.documentElement.setAttribute('data-theme', theme);
};

export const useUIStore = create((set, get) => ({
  // Loading states
  isLoading: false,
  loadingMessage: '',

  // Theme
  theme: getInitialTheme(),

  // Toast notifications
  toasts: [],

  // Modals
  modals: {
    itemCustomization: { isOpen: false, data: null },
    payment: { isOpen: false, data: null },
    confirmDialog: { isOpen: false, data: null }
  },

  // Set loading
  setLoading: (isLoading, message = '') => set({ 
    isLoading, 
    loadingMessage: message 
  }),

  // Theme controls
  setTheme: (theme) => {
    const resolvedTheme = theme === 'dark' ? 'dark' : 'light';
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('theme', resolvedTheme);
    }
    applyThemeToDocument(resolvedTheme);
    set({ theme: resolvedTheme });
  },

  toggleTheme: () => {
    const nextTheme = get().theme === 'dark' ? 'light' : 'dark';
    get().setTheme(nextTheme);
  },

  // Show toast
  showToast: (message, type = 'info', duration = 3000) => {
    const id = Date.now();
    set((state) => ({
      toasts: [...state.toasts, { id, message, type, duration }]
    }));

    // Auto remove after duration
    setTimeout(() => {
      get().removeToast(id);
    }, duration);

    return id;
  },

  // Remove toast
  removeToast: (id) => set((state) => ({
    toasts: state.toasts.filter((toast) => toast.id !== id)
  })),

  // Success toast
  showSuccess: (message) => get().showToast(message, 'success'),

  // Error toast
  showError: (message) => get().showToast(message, 'error'),

  // Info toast
  showInfo: (message) => get().showToast(message, 'info'),

  // Warning toast
  showWarning: (message) => get().showToast(message, 'warning'),

  // Open modal
  openModal: (modalName, data = null) => set((state) => ({
    modals: {
      ...state.modals,
      [modalName]: { isOpen: true, data }
    }
  })),

  // Close modal
  closeModal: (modalName) => set((state) => ({
    modals: {
      ...state.modals,
      [modalName]: { isOpen: false, data: null }
    }
  })),

  // Close all modals
  closeAllModals: () => set((state) => ({
    modals: Object.keys(state.modals).reduce((acc, key) => {
      acc[key] = { isOpen: false, data: null };
      return acc;
    }, {})
  }))
}));

