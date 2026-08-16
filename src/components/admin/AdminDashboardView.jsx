import React from 'react';

const metricCards = [
  { label: 'Today Revenue', value: 'INR 42,380', trend: '+8.4%' },
  { label: 'Orders Today', value: '186', trend: '+12.1%' },
  { label: 'Active Tables', value: '6 / 8', trend: 'Stable' },
  { label: 'Kitchen Queue', value: '9', trend: '-2' },
];

const AdminDashboardView = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">Admin Dashboard</h1>
      <p className="text-slate-600 dark:text-slate-300 mb-6">Daily overview across operations, sales, and service flow.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {metricCards.map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 shadow-sm"
          >
            <p className="text-sm text-slate-500 dark:text-slate-400">{card.label}</p>
            <p className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-2">{card.value}</p>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-2">{card.trend}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboardView;
