// src/pages/KitchenPage.jsx
import React, { useEffect } from 'react';
import { useKitchenStore } from '../stores/kitchenStore';
import { kitchenService } from '../services/kitchenService';
import KitchenDashboard from '../components/kitchen/KitchenDashboard';

const KitchenPage = () => {
  const setOrders = useKitchenStore((state) => state.setOrders);

  useEffect(() => {
    loadKitchenOrders();
    
    // Poll for new orders every 10 seconds
    const interval = setInterval(loadKitchenOrders, 10000);
    
    return () => clearInterval(interval);
  }, []);

  const loadKitchenOrders = async () => {
    const result = await kitchenService.getKitchenOrders();
    if (result.success) {
      setOrders(result.data);
    }
  };

  return <KitchenDashboard />;
};

export default KitchenPage;
