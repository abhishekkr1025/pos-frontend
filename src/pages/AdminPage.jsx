import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import AdminDashboardView from '../components/admin/AdminDashboardView';
import AdminUsersView from '../components/admin/AdminUsersView';
import AdminMenuView from '../components/admin/AdminMenuView';
import AdminTablesView from '../components/admin/AdminTablesView';
import AdminReportsView from '../components/admin/AdminReportsView';

const AdminPage = () => {
  return (
    <Routes>
      <Route index element={<AdminDashboardView />} />
      <Route path="users" element={<AdminUsersView />} />
      <Route path="menu" element={<AdminMenuView />} />
      <Route path="tables" element={<AdminTablesView />} />
      <Route path="reports" element={<AdminReportsView />} />
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  );
};

export default AdminPage;