// src/components/pos/CartItem.jsx
import React from 'react';
import { formatCurrency } from '../../utils/formatCurrency';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const itemPrice = item.selectedVariant?.price || item.price;
  const addonsPrice = item.selectedAddons?.reduce((sum, addon) => sum + addon.price, 0) || 0;
  const totalPrice = (itemPrice + addonsPrice) * item.quantity;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-3 hover:shadow-md transition-shadow">
      {/* Item Header */}
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <h4 className="font-semibold text-gray-800 text-sm">{item.name}</h4>
          
          {/* Selected Variant */}
          {item.selectedVariant && (
            <p className="text-xs text-blue-600 mt-1">
              {item.selectedVariant.name} • {formatCurrency(item.selectedVariant.price)}
            </p>
          )}
          
          {/* Selected Addons */}
          {item.selectedAddons && item.selectedAddons.length > 0 && (
            <div className="mt-1">
              <p className="text-xs text-gray-500">Add-ons:</p>
              {item.selectedAddons.map((addon, idx) => (
                <p key={idx} className="text-xs text-gray-600 ml-2">
                  + {addon.name} ({formatCurrency(addon.price)})
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Remove Button */}
        <button
          onClick={() => onRemove(item.cartId)}
          className="text-red-500 hover:bg-red-50 p-1 rounded transition"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>

      {/* Quantity Controls & Price */}
      <div className="flex items-center justify-between">
        {/* Quantity Controls */}
        <div className="flex items-center space-x-2 bg-gray-100 rounded-lg">
          <button
            onClick={() => onUpdateQuantity(item.cartId, item.quantity - 1)}
            className="px-3 py-1 hover:bg-gray-200 rounded-l-lg transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          </button>
          <span className="font-semibold px-2 min-w-[2rem] text-center">{item.quantity}</span>
          <button
            onClick={() => onUpdateQuantity(item.cartId, item.quantity + 1)}
            className="px-3 py-1 hover:bg-gray-200 rounded-r-lg transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>

        {/* Item Total Price */}
        <span className="font-bold text-gray-800">{formatCurrency(totalPrice)}</span>
      </div>
    </div>
  );
};

export default CartItem;