// src/components/pos/MenuItemCard.jsx
import React from 'react';
import { formatCurrency } from '../../utils/formatCurrency';

const MenuItemCard = ({ item, onAddToCart }) => {
  const hasVariants = item.variants && item.variants.length > 0;
  const hasAddons = item.addons && item.addons.length > 0;
  const needsCustomization = hasVariants || hasAddons;
  const isAvailable = item.available ?? item.isAvailable ?? item.active ?? true;
  const itemImage = item.image || item.imageUrl;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-xl hover:-translate-y-0.5 app-motion">
      {/* Item Image */}
      <div className="relative h-40 bg-gradient-to-br from-slate-100 to-slate-200">
        {itemImage ? (
          <img 
            src={itemImage} 
            alt={item.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        
        {/* Vegetarian Badge */}
        {item.isVeg !== undefined && (
          <div className="absolute top-2 left-2">
            <div className={`w-6 h-6 rounded-sm flex items-center justify-center ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}`}>
              <div className={`w-3 h-3 rounded-full ${item.isVeg ? 'bg-white' : 'bg-white'}`}></div>
            </div>
          </div>
        )}

        {/* Available Status */}
        {!isAvailable && (
          <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              Not Available
            </span>
          </div>
        )}
      </div>

      {/* Item Details */}
      <div className="p-4">
        <h3 className="font-semibold text-slate-800 mb-1 line-clamp-1">{item.name}</h3>
        <p className="text-xs text-slate-600 mb-2 line-clamp-2">{item.description || 'Delicious dish'}</p>
        
        {/* Price */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-lg font-bold text-gray-800">
            {formatCurrency(item.price)}
          </span>
          {hasVariants && (
            <span className="text-xs text-blue-600 font-medium">Multiple sizes</span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={() => onAddToCart(item)}
          disabled={!isAvailable}
            className={`
            w-full py-2.5 rounded-xl font-semibold transition-all
            ${isAvailable
              ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:from-blue-600 hover:to-indigo-700 active:scale-95'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }
          `}
        >
          {needsCustomization ? 'Customize & Add' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default MenuItemCard;