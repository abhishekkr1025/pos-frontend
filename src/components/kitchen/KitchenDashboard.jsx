// src/components/kitchen/KitchenDashboard.jsx
import React from 'react';
import { useKitchenStore } from '../../stores/kitchenStore';
import KitchenOrderCard from './KitchenOrderCard';
import { CONSTANTS } from '../../utils/constants';

const KitchenDashboard = () => {
  const orders = useKitchenStore((state) => state.orders);
  const statusFilter = useKitchenStore((state) => state.statusFilter);
  const setStatusFilter = useKitchenStore((state) => state.setStatusFilter);
  const getFilteredOrders = useKitchenStore((state) => state.getFilteredOrders);
  const getPendingCount = useKitchenStore((state) => state.getPendingCount);
  const getPreparingCount = useKitchenStore((state) => state.getPreparingCount);

  const filteredOrders = getFilteredOrders();
  const pendingCount = getPendingCount();
  const preparingCount = getPreparingCount();

  const filterButtons = [
    { label: 'All Orders', value: 'all', count: orders.length, color: 'bg-gray-100 text-gray-800' },
    { label: 'Pending', value: CONSTANTS.ORDER_STATUS.PENDING, count: pendingCount, color: 'bg-yellow-100 text-yellow-800' },
    { label: 'Preparing', value: CONSTANTS.ORDER_STATUS.PREPARING, count: preparingCount, color: 'bg-blue-100 text-blue-800' },
    { label: 'Ready', value: CONSTANTS.ORDER_STATUS.READY, count: orders.filter(o => o.status === CONSTANTS.ORDER_STATUS.READY).length, color: 'bg-green-100 text-green-800' }
  ];

  return (
    <div className="h-screen bg-gray-900 dark:bg-slate-950 flex flex-col">
      {/* Kitchen Header */}
      <header className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-1">Kitchen Display System</h1>
            <p className="text-orange-100">Live Order Management</p>
          </div>
          <div className="flex items-center space-x-4">
            {/* Current Time */}
            <div className="text-right">
              <p className="text-sm opacity-75">Current Time</p>
              <p className="text-2xl font-bold">
                {new Date().toLocaleTimeString('en-IN', { 
                  hour: '2-digit', 
                  minute: '2-digit',
                  hour12: true 
                })}
              </p>
            </div>
            
            {/* Total Orders Badge */}
            <div className="bg-white bg-opacity-20 rounded-lg px-6 py-3">
              <p className="text-sm opacity-75">Active Orders</p>
              <p className="text-3xl font-bold">{orders.length}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Filter Tabs */}
      <div className="bg-gray-800 dark:bg-slate-900 border-b border-gray-700 dark:border-slate-800 px-6 py-4">
        <div className="flex space-x-3 overflow-x-auto">
          {filterButtons.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setStatusFilter(filter.value)}
              className={`
                px-6 py-3 rounded-lg font-semibold whitespace-nowrap app-motion
                ${statusFilter === filter.value
                  ? 'bg-orange-500 text-white shadow-lg scale-105'
                  : `${filter.color} hover:scale-105`
                }
              `}
            >
              {filter.label}
              <span className="ml-2 text-lg">({filter.count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Orders Grid */}
      <div className="flex-1 overflow-y-auto p-6 anim-fade-in-up">
        {filteredOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <svg className="w-24 h-24 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <p className="text-2xl font-semibold text-gray-300">No Orders</p>
            <p className="text-gray-500 mt-2">
              {statusFilter === 'all' 
                ? 'Waiting for new orders...' 
                : `No ${statusFilter} orders at the moment`
              }
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredOrders.map((order) => (
              <KitchenOrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default KitchenDashboard;