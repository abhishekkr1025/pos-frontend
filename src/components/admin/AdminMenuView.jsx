import React, { useState } from 'react';

const categories = ['Burgers', 'Pizza', 'Drinks', 'Sides', 'Desserts'];

const AdminMenuView = () => {
  const [isAddMenuItemOpen, setIsAddMenuItemOpen] = useState(false);

  const handleAddMenuItem = (event) => {
    event.preventDefault();
    setIsAddMenuItemOpen(false);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Menu Management</h1>
          <p className="text-slate-600 dark:text-slate-300 mt-1">Edit categories, pricing, and item availability.</p>
        </div>
        <button
          onClick={() => setIsAddMenuItemOpen(true)}
          className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 app-motion"
        >
          Add Menu Item
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {categories.map((category) => (
          <div
            key={category}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 shadow-sm"
          >
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{category}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">Manage items under {category} category.</p>
            <button className="mt-4 text-sm text-blue-600 dark:text-blue-400 font-medium">Open category</button>
          </div>
        ))}
      </div>

      {isAddMenuItemOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl p-6">
            <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-4">Add Menu Item</h2>
            <form className="space-y-4" onSubmit={handleAddMenuItem}>
              <input className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950" placeholder="Item name" required />
              <textarea className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950" placeholder="Description" rows={3} />
              <div className="grid grid-cols-2 gap-3">
                <select className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950" defaultValue={categories[0]}>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                <input type="number" min="0" step="0.01" className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950" placeholder="Price" required />
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setIsAddMenuItemOpen(false)} className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 app-motion">
                  Save Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMenuView;
