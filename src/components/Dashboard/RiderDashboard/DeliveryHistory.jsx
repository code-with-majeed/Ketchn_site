// src/components/Dashboard/RiderDashboard/DeliveryHistory.js
import React, { useState, useEffect } from 'react';
import DeliveryCard from './DeliveryCard';
import { getDeliveryHistory } from '../../mockData';

const DeliveryHistory = () => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setHistory(getDeliveryHistory());
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Delivery History</h1>
      {history.length > 0 ? (
        history.map(order => (
          <DeliveryCard key={order.id} order={order} showActions={false} />
        ))
      ) : (
        <p className="text-gray-400">No delivery history.</p>
      )}
    </div>
  );
};

export default DeliveryHistory;