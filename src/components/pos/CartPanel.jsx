// src/components/pos/CartPanel.jsx
import React from 'react';
import CartItem from './CartItem';
import { formatCurrency, calculateGST } from '../../utils/formatCurrency';

const CartPanel = ({ 
  cart, 
  selectedTable,
  onUpdateQuantity, 
  onRemoveItem, 
  onCheckout,
  onClearCart 
}) => {
  // Calculate totals
  const subtotal = cart.reduce((sum, item) => {
    const itemPrice = item.selectedVariant?.price || item.price;
    const addonsPrice = item.selectedAddons?.reduce((s, addon) => s + addon.price, 0) || 0;
    return sum + (itemPrice + addonsPrice) * item.quantity;
  }, 0);

  const gstCalculation = calculateGST(subtotal);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="w-96 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm border-l border-slate-200 dark:border-slate-700 flex flex-col h-full shadow-inner">
      {/* Cart Header */}
      <div className="p-4 border-b border-slate-200 bg-gradient-to-r from-slate-900 to-slate-700 text-white">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-bold">Current Order</h2>
          {cart.length > 0 && (
            <button
              onClick={onClearCart}
              className="text-sm hover:bg-white hover:bg-opacity-20 px-3 py-1 rounded-lg transition"
            >
              Clear All
            </button>
          )}
        </div>
        {selectedTable ? (
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            <span className="font-medium">Table {selectedTable.number}</span>
            <span className="text-sm opacity-75">• {selectedTable.capacity} seats</span>
          </div>
        ) : (
          <p className="text-sm opacity-90">No table selected</p>
        )}
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <svg className="w-20 h-20 mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <p className="text-lg font-medium">Cart is empty</p>
            <p className="text-sm">Add items from menu</p>
          </div>
        ) : (
          cart.map((item) => (
            <CartItem
              key={item.cartId}
              item={item}
              onUpdateQuantity={onUpdateQuantity}
              onRemove={onRemoveItem}
            />
          ))
        )}
      </div>

      {/* Cart Summary */}
      {cart.length > 0 && (
        <div className="border-t border-slate-200 p-4 space-y-3 bg-slate-50/80">
          {/* Subtotal */}
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Subtotal ({totalItems} items)</span>
            <span className="font-semibold text-gray-800">{formatCurrency(gstCalculation.base)}</span>
          </div>

          {/* GST Breakdown */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs text-gray-600">
              <span>CGST (2.5%)</span>
              <span>{formatCurrency(gstCalculation.cgst)}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-gray-600">
              <span>SGST (2.5%)</span>
              <span>{formatCurrency(gstCalculation.sgst)}</span>
            </div>
          </div>

          {/* Total */}
          <div className="flex items-center justify-between text-lg font-bold pt-2 border-t border-gray-300">
            <span className="text-gray-800">Total</span>
            <span className="text-blue-600">{formatCurrency(gstCalculation.total)}</span>
          </div>

          {/* Checkout Button */}
          <button
            onClick={onCheckout}
            disabled={!selectedTable}
            className={`
              w-full py-3 rounded-xl font-semibold transition-all
              ${selectedTable
                ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-white hover:from-emerald-600 hover:to-green-700 active:scale-95'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }
            `}
          >
            {selectedTable ? 'Proceed to Payment' : 'Select Table First'}
          </button>
        </div>
      )}
    </div>
  );
};

export default CartPanel;