// src/components/shared/LoadingSpinner.jsx
import React from 'react';

const LoadingSpinner = ({ size = 'medium', message = '' }) => {
  const sizes = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12',
    large: 'w-16 h-16'
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-3">
      <div className={`${sizes[size]} relative`}>
        <div className="absolute inset-0 border-4 border-blue-200 rounded-full" />
        <div className="absolute inset-0 border-4 border-blue-500 rounded-full border-t-transparent animate-spin" />
      </div>
      {message && (
        <p className="text-slate-600 dark:text-slate-300 text-sm font-medium">{message}</p>
      )}
    </div>
  );
};

export default LoadingSpinner;