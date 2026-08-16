// src/components/layout/MainLayout.jsx
import React from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';

const MainLayout = ({ children }) => {
  const location = useLocation();
  
  // Kitchen page runs full-screen without sidebar
  const isKitchenPage = location.pathname.includes('/kitchen');
  
  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 overflow-hidden">
      {/* Sidebar - Hidden on kitchen page */}
      {!isKitchenPage && <Sidebar />}
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden p-3 gap-token-md">
        {/* Header */}
        <Header />
        
        {/* Page Content */}
        <main className="flex-1 overflow-auto app-surface shadow-sm">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
