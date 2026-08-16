// src/components/auth/ProtectedRoute.jsx
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';
import authService from '../../services/authService';

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const location = useLocation();

  // Check if user is authenticated
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check if user has required role
  if (allowedRoles.length > 0 && user) {
    const normalizedUserRole = typeof user.role === 'string' ? user.role.toUpperCase() : user.role;
    const hasRequiredRole = allowedRoles.includes(normalizedUserRole);
    
    if (!hasRequiredRole) {
      // Redirect to user's default page based on their role
      const redirectPath = authService.getRoleRedirectPath(normalizedUserRole);
      return <Navigate to={redirectPath} replace />;
    }
  }

  return children;
};

export default ProtectedRoute;