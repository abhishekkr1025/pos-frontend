
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import authService from '../services/authService';

const normalizeUserRole = (user) => {
  if (!user || typeof user !== 'object') return user;
  const normalizedRole = typeof user.role === 'string' ? user.role.toUpperCase() : user.role;
  return { ...user, role: normalizedRole };
};

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      // Set user and token
      setAuth: (user, token) => set({ 
        user: normalizeUserRole(user), 
        token, 
        isAuthenticated: true 
      }),

 login: async (username, password) => {
  const result = await authService.login(username, password);

  console.log(result)

  if (result.success) {
    const { token, user } = result.data;

    set({
      user: normalizeUserRole(user),          // contains role, userId, etc.
      token,
      isAuthenticated: true,
    });
  }

  return result;
},


      // Logout action
      logout: async () => {
        await authService.logout();
        set({ 
          user: null, 
          token: null, 
          isAuthenticated: false 
        });
      },

      // Update user profile
      updateUser: (userData) => set({ user: normalizeUserRole(userData) }),

      // Check user role
      hasRole: (role) => {
        const { user } = get();
        if (!user?.role || !role) return false;
        return user.role === String(role).toUpperCase();
      }
    }),
    {
      name: 'auth-storage',
      partialState: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated
      })
    }
  )
);