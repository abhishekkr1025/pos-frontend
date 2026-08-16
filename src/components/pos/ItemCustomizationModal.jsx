// src/components/pos/ItemCustomizationModal.jsx
import React, { useState } from 'react';
import { formatCurrency } from '../../utils/formatCurrency';

const ItemCustomizationModal = ({ item, isOpen, onClose, onAddToCart }) => {
  const [selectedVariant, setSelectedVariant] = useState(item.variants?.[0] || null);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [quantity, setQuantity] = useState(1);

  if (!isOpen) return null;

  const handleAddonToggle = (addon) => {
    setSelectedAddons(prev => {
      const exists = prev.find(a => a.id === addon.id);
      if (exists) {
        return prev.filter(a => a.id !== addon.id);
      }
      return [...prev, addon];
    });
  };

  const calculateTotal = () => {
    const basePrice = selectedVariant?.price || item.price;
    const addonsPrice = selectedAddons.reduce((sum, addon) => sum + addon.price, 0);
    return (basePrice + addonsPrice) * quantity;
  };

  const handleAddToCart = () => {
    const cartItem = {
      ...item,
      selectedVariant,
      selectedAddons,
      quantity
    };
    onAddToCart(cartItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-start justify-between">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-800 mb-1">{item.name}</h2>
            <p className="text-gray-600 text-sm">{item.description}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-lg transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Variants Selection */}
          {item.variants && item.variants.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Select Size</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {item.variants.map((variant) => (
                  <button
                    key={variant.id}
                    onClick={() => setSelectedVariant(variant)}
                    className={`
                      p-4 rounded-lg border-2 transition-all
                      ${selectedVariant?.id === variant.id
                        ? 'border-blue-500 bg-blue-50 shadow-md'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }
                    `}
                  >
                    <div className="text-center">
                      <p className="font-semibold text-gray-800">{variant.name}</p>
                      <p className="text-blue-600 font-bold mt-1">{formatCurrency(variant.price)}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Add-ons Selection */}
          {item.addons && item.addons.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Add-ons (Optional)</h3>
              <div className="space-y-2">
                {item.addons.map((addon) => {
                  const isSelected = selectedAddons.find(a => a.id === addon.id);
                  return (
                    <button
                      key={addon.id}
                      onClick={() => handleAddonToggle(addon)}
                      className={`
                        w-full p-4 rounded-lg border-2 transition-all flex items-center justify-between
                        ${isSelected
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                        }
                      `}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`
                          w-6 h-6 rounded border-2 flex items-center justify-center transition
                          ${isSelected ? 'bg-green-500 border-green-500' : 'border-gray-300'}
                        `}>
                          {isSelected && (
                            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                        <span className="font-medium text-gray-800">{addon.name}</span>
                      </div>
                      <span className="font-bold text-gray-800">{formatCurrency(addon.price)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity Selector */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Quantity</h3>
            <div className="flex items-center space-x-4 bg-gray-100 rounded-lg p-2 w-fit">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center hover:bg-gray-200 rounded-lg transition"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </button>
              <span className="text-xl font-bold px-4 min-w-[3rem] text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center hover:bg-gray-200 rounded-lg transition"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-600">Total</span>
            <span className="text-2xl font-bold text-blue-600">{formatCurrency(calculateTotal())}</span>
          </div>
          <button
            onClick={handleAddToCart}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition-all active:scale-95"
          >
            Add to Cart - {formatCurrency(calculateTotal())}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemCustomizationModal;