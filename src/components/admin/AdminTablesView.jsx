import React, { useState } from 'react';

const tables = [
  { name: 'T1', seats: 2, status: 'AVAILABLE' },
  { name: 'T2', seats: 2, status: 'AVAILABLE' },
  { name: 'T3', seats: 4, status: 'OCCUPIED' },
  { name: 'T4', seats: 4, status: 'RESERVED' },
  { name: 'T5', seats: 4, status: 'AVAILABLE' },
  { name: 'T6', seats: 6, status: 'AVAILABLE' },
];

const AdminTablesView = () => {
  const [isAddTableOpen, setIsAddTableOpen] = useState(false);

  const handleAddTable = (event) => {
    event.preventDefault();
    setIsAddTableOpen(false);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Table Management</h1>
          <p className="text-slate-600 dark:text-slate-300 mt-1">Configure seating and table availability.</p>
        </div>
        <button
          onClick={() => setIsAddTableOpen(true)}
          className="px-4 py-2 rounded-xl bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 app-motion"
        >
          Add Table
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {tables.map((table) => (
          <div
            key={table.name}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 text-center shadow-sm"
          >
            <p className="text-lg font-bold text-slate-800 dark:text-slate-100">{table.name}</p>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{table.seats} seats</p>
            <p className="text-xs mt-2 text-slate-500 dark:text-slate-400">{table.status}</p>
          </div>
        ))}
      </div>

      {isAddTableOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl p-6">
            <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-4">Add Table</h2>
            <form className="space-y-4" onSubmit={handleAddTable}>
              <input className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950" placeholder="Table name (e.g., T9)" required />
              <input type="number" min="1" className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950" placeholder="Capacity" required />
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setIsAddTableOpen(false)} className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 app-motion">
                  Save Table
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTablesView;
