// src/components/kitchen/KitchenOrderCard.jsx
import React from 'react';
import { useKitchenStore } from '../../stores/kitchenStore';
import { useUIStore } from '../../stores/uiStore';
import KitchenStatusButton from './KitchenStatusButton';
import { CONSTANTS } from '../../utils/constants';
import { getTimeAgo, formatKitchenTime } from '../../utils/dateUtils';
import { kitchenService } from '../../services/kitchenService';

const KitchenOrderCard = ({ order }) => {
  const updateOrderStatus = useKitchenStore((state) => state.updateOrderStatus);
  const removeOrder = useKitchenStore((state) => state.removeOrder);
  const showSuccess = useUIStore((state) => state.showSuccess);
  const showError = useUIStore((state) => state.showError);

  const getStatusColor = (status) => {
    switch (status) {
      case CONSTANTS.ORDER_STATUS.PENDING:
        return 'bg-yellow-500';
      case CONSTANTS.ORDER_STATUS.PREPARING:
        return 'bg-blue-500';
      case CONSTANTS.ORDER_STATUS.READY:
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusTextColor = (status) => {
    switch (status) {
      case CONSTANTS.ORDER_STATUS.PENDING:
        return 'text-yellow-600';
      case CONSTANTS.ORDER_STATUS.PREPARING:
        return 'text-blue-600';
      case CONSTANTS.ORDER_STATUS.READY:
        return 'text-green-600';
      default:
        return 'text-gray-600';
    }
  };

  const handleStatusChange = async (newStatus) => {
    const result = await kitchenService.updateOrderStatus(order.orderId, newStatus);
    
    if (result.success) {
      updateOrderStatus(order.orderId, newStatus);
      showSuccess(`Order #${order.orderNumber} marked as ${newStatus}`);
      
      // If order is served, remove from kitchen display
      if (newStatus === CONSTANTS.ORDER_STATUS.SERVED) {
        setTimeout(() => {
          removeOrder(order.orderId);
        }, 2000);
      }
    } else {
      showError(result.error || 'Failed to update order status');
    }
  };

  // Calculate order age
  const orderAge = getTimeAgo(order.createdAt);
  const orderTime = formatKitchenTime(order.createdAt);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg overflow-hidden border-l-4 border-orange-500 hover:shadow-2xl app-motion">
      {/* Order Header */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-slate-800 dark:to-slate-900 p-4 border-b border-gray-200 dark:border-slate-700">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-slate-100">
              #{order.orderId}
            </h3>
            <p className="text-sm text-gray-600 dark:text-slate-300">Table {order.table?.number || 'N/A'}</p>
          </div>
          
          {/* Status Badge */}
          <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${getStatusColor(order.status)} bg-opacity-20`}>
            <div className={`w-2 h-2 rounded-full ${getStatusColor(order.status)}`}></div>
            <span className={`text-xs font-bold uppercase ${getStatusTextColor(order.status)}`}>
              {order.status}
            </span>
          </div>
        </div>

        {/* Time Info */}
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-slate-400">
          <span className="flex items-center space-x-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{orderTime}</span>
          </span>
          <span className="font-semibold">{orderAge}</span>
        </div>
      </div>

      {/* Order Items */}
      <div className="p-4 space-y-3 max-h-64 overflow-y-auto">
        {order.items?.map((item, idx) => (
          <div 
            key={idx} 
            className="bg-gray-50 dark:bg-slate-800 rounded-lg p-3 border border-gray-200 dark:border-slate-700"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="bg-orange-500 text-white text-xs font-bold rounded px-2 py-0.5">
                    {item.quantity}x
                  </span>
                  <h4 className="font-semibold text-gray-800 dark:text-slate-100">{item.name}</h4>
                </div>
                
                {/* Variant */}
                {item.variant && (
                  <p className="text-sm text-blue-600 ml-8">• {item.variant}</p>
                )}
                
                {/* Addons */}
                {item.addons && item.addons.length > 0 && (
                  <div className="ml-8 mt-1">
                    {item.addons.map((addon, addonIdx) => (
                      <p key={addonIdx} className="text-xs text-gray-600 dark:text-slate-300">
                        + {addon}
                      </p>
                    ))}
                  </div>
                )}

                {/* Special Instructions */}
                {item.instructions && (
                  <p className="text-xs text-orange-600 italic mt-2 ml-8">
                    Note: {item.instructions}
                  </p>
                )}
              </div>

              {/* Item Status Indicator */}
              {item.status && (
                <div className={`w-3 h-3 rounded-full ${getStatusColor(item.status)}`}></div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="p-4 bg-gray-50 dark:bg-slate-900 border-t border-gray-200 dark:border-slate-700 space-y-2">
        {order.status === CONSTANTS.ORDER_STATUS.PENDING && (
          <KitchenStatusButton
            label="Start Preparing"
            icon="play"
            color="blue"
            onClick={() => handleStatusChange(CONSTANTS.ORDER_STATUS.PREPARING)}
          />
        )}

        {order.status === CONSTANTS.ORDER_STATUS.PREPARING && (
          <KitchenStatusButton
            label="Mark as Ready"
            icon="check"
            color="green"
            onClick={() => handleStatusChange(CONSTANTS.ORDER_STATUS.READY)}
          />
        )}

        {order.status === CONSTANTS.ORDER_STATUS.READY && (
          <KitchenStatusButton
            label="Mark as Served"
            icon="done"
            color="purple"
            onClick={() => handleStatusChange(CONSTANTS.ORDER_STATUS.SERVED)}
          />
        )}
      </div>
    </div>
  );
};

export default KitchenOrderCard;