// src/components/pos/TableCard.jsx
import React from 'react';
import { CONSTANTS } from '../../utils/constants';

const TableCard = ({ table, isSelected, onClick }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case CONSTANTS.TABLE_STATUS.AVAILABLE:
        return 'border-green-500 bg-green-50 hover:bg-green-100';
      case CONSTANTS.TABLE_STATUS.OCCUPIED:
        return 'border-red-500 bg-red-50 hover:bg-red-100';
      case CONSTANTS.TABLE_STATUS.RESERVED:
        return 'border-yellow-500 bg-yellow-50 hover:bg-yellow-100';
      default:
        return 'border-gray-300 bg-gray-50 hover:bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case CONSTANTS.TABLE_STATUS.AVAILABLE:
        return (
          <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        );
      case CONSTANTS.TABLE_STATUS.OCCUPIED:
        return (
          <svg className="w-4 h-4 text-red-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        );
      case CONSTANTS.TABLE_STATUS.RESERVED:
        return (
          <svg className="w-4 h-4 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <button
      onClick={onClick}
      className={`
        relative p-4 rounded-2xl border-2 app-motion shadow-sm
        ${getStatusColor(table.status)}
        ${isSelected ? 'ring-4 ring-blue-300 scale-105 shadow-lg' : 'hover:shadow-md'}
        ${table.status === CONSTANTS.TABLE_STATUS.AVAILABLE ? 'cursor-pointer' : 'cursor-not-allowed opacity-75'}
      `}
      disabled={table.status !== CONSTANTS.TABLE_STATUS.AVAILABLE}
    >
      <div className="flex flex-col items-center space-y-2">
        {/* Table Icon */}
        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
          <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        </div>

        {/* Table Number */}
        <div className="text-center">
          <p className="font-bold text-slate-800">{table.number}</p>
          <p className="text-xs text-gray-600">Capacity: {table.capacity}</p>
        </div>

        {/* Status Badge */}
        <div className="flex items-center space-x-1">
          {getStatusIcon(table.status)}
          <span className="text-xs font-medium capitalize">
            {table.status}
          </span>
        </div>
      </div>

      {/* Selected Indicator */}
      {isSelected && (
        <div className="absolute -top-2 -right-2 bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
      )}
    </button>
  );
};

export default TableCard;
