// src/components/pos/PaymentModal.jsx
import React, { useState } from 'react';
import { formatCurrency, calculateGST } from '../../utils/formatCurrency';
import { CONSTANTS } from '../../utils/constants';

const PaymentModal = ({ 
  isOpen, 
  onClose, 
  orderData,
  onConfirmPayment 
}) => {
  const [paymentMethod, setPaymentMethod] = useState(CONSTANTS.PAYMENT_METHODS.CASH);
  const [cashReceived, setCashReceived] = useState('');
  const [upiTransactionId, setUpiTransactionId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen || !orderData) return null;

  const { cart, table } = orderData;
  
  // Calculate totals
  const subtotal = cart.reduce((sum, item) => {
    const itemPrice = item.selectedVariant?.price || item.price;
    const addonsPrice = item.selectedAddons?.reduce((s, addon) => s + addon.price, 0) || 0;
    return sum + (itemPrice + addonsPrice) * item.quantity;
  }, 0);

  const gstCalculation = calculateGST(subtotal);
  const total = gstCalculation.total;
  const cashReceivedAmount = parseFloat(cashReceived) || 0;
  const changeAmount = cashReceivedAmount - total;

  // Validate payment
  const canProcessPayment = () => {
    switch (paymentMethod) {
      case CONSTANTS.PAYMENT_METHODS.CASH:
        return cashReceivedAmount >= total;
      case CONSTANTS.PAYMENT_METHODS.UPI:
        return upiTransactionId.trim().length > 0;
      case CONSTANTS.PAYMENT_METHODS.CARD:
        return cardNumber.trim().length >= 4;
      default:
        return false;
    }
  };

  const handleConfirmPayment = async () => {
    if (!canProcessPayment()) return;

    setIsProcessing(true);

    // Prepare payment data
    const paymentData = {
      method: paymentMethod,
      amount: total,
      cashReceived: paymentMethod === CONSTANTS.PAYMENT_METHODS.CASH ? cashReceivedAmount : null,
      change: paymentMethod === CONSTANTS.PAYMENT_METHODS.CASH ? changeAmount : null,
      upiTransactionId: paymentMethod === CONSTANTS.PAYMENT_METHODS.UPI ? upiTransactionId : null,
      cardLast4: paymentMethod === CONSTANTS.PAYMENT_METHODS.CARD ? cardNumber.slice(-4) : null,
    };

    // Simulate processing delay
    setTimeout(() => {
      onConfirmPayment(paymentData);
      setIsProcessing(false);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Payment</h2>
              <p className="text-green-100">Table {table?.number}</p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Bill Summary */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-gray-800 mb-3">Bill Summary</h3>
            
            {/* Items */}
            <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
              {cart.map((item, idx) => {
                const itemPrice = item.selectedVariant?.price || item.price;
                const addonsPrice = item.selectedAddons?.reduce((s, addon) => s + addon.price, 0) || 0;
                const itemTotal = (itemPrice + addonsPrice) * item.quantity;
                
                return (
                  <div key={idx} className="flex justify-between text-sm">
                    <span className="text-gray-700">
                      {item.quantity}x {item.name}
                      {item.selectedVariant && ` (${item.selectedVariant.name})`}
                    </span>
                    <span className="text-gray-800 font-medium">{formatCurrency(itemTotal)}</span>
                  </div>
                );
              })}
            </div>

            {/* Totals */}
            <div className="border-t border-gray-200 pt-3 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">{formatCurrency(gstCalculation.base)}</span>
              </div>
              <div className="flex justify-between text-xs text-gray-600">
                <span>CGST (2.5%)</span>
                <span>{formatCurrency(gstCalculation.cgst)}</span>
              </div>
              <div className="flex justify-between text-xs text-gray-600">
                <span>SGST (2.5%)</span>
                <span>{formatCurrency(gstCalculation.sgst)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-300">
                <span className="text-gray-800">Total Amount</span>
                <span className="text-green-600">{formatCurrency(total)}</span>
              </div>
            </div>
          </div>

          {/* Payment Method Selection */}
          <div className="mb-6">
            <h3 className="font-semibold text-gray-800 mb-3">Select Payment Method</h3>
            <div className="grid grid-cols-3 gap-3">
              {/* Cash */}
              <button
                onClick={() => setPaymentMethod(CONSTANTS.PAYMENT_METHODS.CASH)}
                className={`
                  p-4 rounded-lg border-2 transition-all
                  ${paymentMethod === CONSTANTS.PAYMENT_METHODS.CASH
                    ? 'border-green-500 bg-green-50 shadow-md'
                    : 'border-gray-200 hover:border-gray-300'
                  }
                `}
              >
                <svg className="w-8 h-8 mx-auto mb-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <p className="font-semibold text-gray-800">Cash</p>
              </button>

              {/* UPI */}
              <button
                onClick={() => setPaymentMethod(CONSTANTS.PAYMENT_METHODS.UPI)}
                className={`
                  p-4 rounded-lg border-2 transition-all
                  ${paymentMethod === CONSTANTS.PAYMENT_METHODS.UPI
                    ? 'border-blue-500 bg-blue-50 shadow-md'
                    : 'border-gray-200 hover:border-gray-300'
                  }
                `}
              >
                <svg className="w-8 h-8 mx-auto mb-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                <p className="font-semibold text-gray-800">UPI</p>
              </button>

              {/* Card */}
              <button
                onClick={() => setPaymentMethod(CONSTANTS.PAYMENT_METHODS.CARD)}
                className={`
                  p-4 rounded-lg border-2 transition-all
                  ${paymentMethod === CONSTANTS.PAYMENT_METHODS.CARD
                    ? 'border-purple-500 bg-purple-50 shadow-md'
                    : 'border-gray-200 hover:border-gray-300'
                  }
                `}
              >
                <svg className="w-8 h-8 mx-auto mb-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
                <p className="font-semibold text-gray-800">Card</p>
              </button>
            </div>
          </div>

          {/* Payment Method Specific Fields */}
          <div className="mb-6">
            {/* Cash Payment */}
            {paymentMethod === CONSTANTS.PAYMENT_METHODS.CASH && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cash Received
                  </label>
                  <input
                    type="number"
                    value={cashReceived}
                    onChange={(e) => setCashReceived(e.target.value)}
                    placeholder="Enter amount received"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                    autoFocus
                  />
                </div>
                
                {cashReceivedAmount > 0 && (
                  <div className={`p-4 rounded-lg ${changeAmount >= 0 ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-700">Change to Return</span>
                      <span className={`text-xl font-bold ${changeAmount >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {formatCurrency(Math.abs(changeAmount))}
                      </span>
                    </div>
                    {changeAmount < 0 && (
                      <p className="text-sm text-red-600 mt-2">Insufficient amount received</p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* UPI Payment */}
            {paymentMethod === CONSTANTS.PAYMENT_METHODS.UPI && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  UPI Transaction ID
                </label>
                <input
                  type="text"
                  value={upiTransactionId}
                  onChange={(e) => setUpiTransactionId(e.target.value)}
                  placeholder="Enter UPI transaction ID"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  autoFocus
                />
                <p className="text-xs text-gray-500 mt-2">Enter the transaction ID after receiving payment</p>
              </div>
            )}

            {/* Card Payment */}
            {paymentMethod === CONSTANTS.PAYMENT_METHODS.CARD && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Card Number (Last 4 digits)
                </label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="Enter last 4 digits"
                  maxLength={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                  autoFocus
                />
                <p className="text-xs text-gray-500 mt-2">For reference only</p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              disabled={isProcessing}
              className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmPayment}
              disabled={!canProcessPayment() || isProcessing}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-semibold hover:from-green-600 hover:to-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Processing...
                </span>
              ) : (
                `Confirm Payment - ${formatCurrency(total)}`
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;