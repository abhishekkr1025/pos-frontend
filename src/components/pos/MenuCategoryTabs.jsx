// src/components/pos/MenuCategoryTabs.jsx
import React from 'react';

const MenuCategoryTabs = ({ categories, activeCategory, onSelectCategory }) => {
  return (
    <div className="bg-white border-b border-gray-200 overflow-x-auto">
      <div className="flex space-x-2 p-4">
        {/* All Items Tab */}
        <button
          onClick={() => onSelectCategory(null)}
          className={`
            px-6 py-2 rounded-lg font-medium whitespace-nowrap transition-all
            ${!activeCategory 
              ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }
          `}
        >
          All Items
        </button>

        {/* Category Tabs */}
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onSelectCategory(category)}
            className={`
              px-6 py-2 rounded-lg font-medium whitespace-nowrap transition-all
              ${activeCategory?.id === category.id
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }
            `}
          >
            {category.name}
            <span className="ml-2 text-sm opacity-75">({category.itemCount || 0})</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MenuCategoryTabs;
