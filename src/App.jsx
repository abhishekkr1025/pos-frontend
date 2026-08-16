import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './stores/authStore';
import { useUIStore } from './stores/uiStore';

// Components
import LoginForm from './components/auth/LoginForm';
import ProtectedRoute from './components/auth/ProtectedRoute';
import ToastContainer from './components/auth/ToastContainer';
import MainLayout from './components/layout/MainLayout';

// Pages
import POSPage from './pages/POSPage';
import KitchenPage from './pages/KitchenPage';
import AdminPage from './pages/AdminPage';
import NotFoundPage from './pages/NotFoundPage';

// Constants
import { CONSTANTS } from './utils/constants';

function App() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const theme = useUIStore((state) => state.theme);

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Get default redirect based on user role
  const getDefaultRedirect = () => {
    if (!isAuthenticated) return '/login';

    const role = typeof user?.role === 'string' ? user.role.toUpperCase() : user?.role;
    switch (role) {
      case CONSTANTS.ROLES.ADMIN:
        return '/admin';
      case CONSTANTS.ROLES.CASHIER:
        return '/pos';
      case CONSTANTS.ROLES.KITCHEN:
        return '/kitchen';
      default:
        return '/login';
    }
  };

  const redirectPath = getDefaultRedirect();
  const canRedirectFromLogin = isAuthenticated && redirectPath !== '/login';

  return (
    <Router>
      {/* Global Toast Notifications */}
      <ToastContainer />

      <Routes>
        {/* Public Route - Login */}
        <Route 
          path="/login" 
          element={
            canRedirectFromLogin ? (
              <Navigate to={redirectPath} replace />
            ) : (
              <LoginForm />
            )
          } 
        />

        {/* Protected Routes */}
        
        {/* POS Route - Cashier */}
        <Route
          path="/pos/*"
          element={
            <ProtectedRoute allowedRoles={[CONSTANTS.ROLES.CASHIER, CONSTANTS.ROLES.ADMIN]}>
              <MainLayout>
                <POSPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        {/* Kitchen Route - Kitchen Staff */}
        <Route
          path="/kitchen"
          element={
            <ProtectedRoute allowedRoles={[CONSTANTS.ROLES.KITCHEN, CONSTANTS.ROLES.ADMIN]}>
              <MainLayout>
                <KitchenPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        {/* Admin Routes - Admin Only */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute allowedRoles={[CONSTANTS.ROLES.ADMIN]}>
              <MainLayout>
                <AdminPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        {/* Default Redirect */}
        <Route 
          path="/" 
          element={<Navigate to={redirectPath} replace />} 
        />

        {/* 404 Not Found */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
}

export default App;