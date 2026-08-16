// src/pages/NotFoundPage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-slate-950">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-gray-300 dark:text-slate-700">404</h1>
        <h2 className="text-3xl font-semibold text-gray-800 dark:text-slate-100 mt-4">Page Not Found</h2>
        <p className="text-gray-600 dark:text-slate-300 mt-2">The page you're looking for doesn't exist.</p>
        <button
          onClick={() => navigate('/')}
          className="mt-6 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 app-motion"
        >
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default NotFoundPage;