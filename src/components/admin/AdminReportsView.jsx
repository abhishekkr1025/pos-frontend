import React from 'react';

const reportCards = [
  { title: 'Sales Report', subtitle: 'Daily and monthly sales performance' },
  { title: 'Product Report', subtitle: 'Top selling and low demand items' },
  { title: 'Operational Report', subtitle: 'Table turnover and order timings' },
];

const AdminReportsView = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Reports</h1>
      <p className="text-slate-600 dark:text-slate-300 mt-1 mb-6">Review financial and operational insights.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {reportCards.map((report) => (
          <div
            key={report.title}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 shadow-sm"
          >
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{report.title}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">{report.subtitle}</p>
            <button className="mt-4 px-3 py-2 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700 app-motion">
              Open Report
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminReportsView;
