// src/components/pos/TableGrid.jsx
import React from 'react';
import TableCard from './TableCard';
import { CONSTANTS } from '../../utils/constants';

const TableGrid = ({ tables, onSelectTable, selectedTable }) => {
  // Group tables by status for better organization
  const availableTables = tables.filter(t => t.status === CONSTANTS.TABLE_STATUS.AVAILABLE);
  const occupiedTables = tables.filter(t => t.status === CONSTANTS.TABLE_STATUS.OCCUPIED);
  const reservedTables = tables.filter(t => t.status === CONSTANTS.TABLE_STATUS.RESERVED);

  const TableSection = ({ title, tables, color }) => {
    if (tables.length === 0) return null;
    
    return (
      <div className="mb-6">
        <div className="flex items-center space-x-2 mb-3">
          <div className={`w-3 h-3 rounded-full ${color}`}></div>
          <h3 className="text-sm font-semibold text-gray-700">{title} ({tables.length})</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {tables.map((table) => (
            <TableCard
              key={table.id}
              table={table}
              isSelected={selectedTable?.id === table.id}
              onClick={() => onSelectTable(table)}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="h-full overflow-y-auto p-6">
      <div className="mb-6 p-5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm">
        <h2 className="text-2xl font-bold mb-1">Select Table</h2>
        <p className="text-blue-100">Choose a table to start taking orders</p>
      </div>

      {tables.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-gray-500">
          <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          <p className="text-lg font-medium">No tables available</p>
          <p className="text-sm">Contact admin to add tables</p>
        </div>
      ) : (
        <>
          <TableSection 
            title="Available" 
            tables={availableTables} 
            color="bg-green-500"
          />
          <TableSection 
            title="Occupied" 
            tables={occupiedTables} 
            color="bg-red-500"
          />
          <TableSection 
            title="Reserved" 
            tables={reservedTables} 
            color="bg-yellow-500"
          />
        </>
      )}
    </div>
  );
};

export default TableGrid;