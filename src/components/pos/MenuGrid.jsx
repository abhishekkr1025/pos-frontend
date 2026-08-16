// src/components/pos/MenuGrid.jsx
import React from 'react';
import MenuItemCard from './MenuItemCard';

const MenuGrid = ({ items, onAddToCart, searchQuery }) => {
  const safeItems = Array.isArray(items) ? items : [];

  // Filter items based on search query
  const filteredItems = safeItems.filter((item) => {
    const itemName = String(item?.name || '').toLowerCase();
    const itemDescription = String(item?.description || '').toLowerCase();
    const query = String(searchQuery || '').toLowerCase();
    return itemName.includes(query) || itemDescription.includes(query);
  }
  );

  return (
    <div className="h-full overflow-y-auto p-6">
      {/* Search Info */}
      {searchQuery && (
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-xl">
          <p className="text-sm text-blue-800">
            Found <strong>{filteredItems.length}</strong> items matching "{searchQuery}"
          </p>
        </div>
      )}

      {/* Menu Items Grid */}
      {filteredItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-gray-500">
          <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-lg font-medium">No items found</p>
          <p className="text-sm">Try a different search or category</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredItems.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MenuGrid;