import React, { useState, useEffect } from 'react';
import DeliveryCard from './DeliveryCard';
import { getAssignedOrders } from '../../mockData';
import { toast } from 'react-hot-toast';

const AssignedOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchedOrders = getAssignedOrders();
    console.log('Fetched orders:', fetchedOrders);
    setOrders(fetchedOrders);
  }, []);

  const handleAccept = (id) => {
    const updated = orders.map(o =>
      o.id === id ? { ...o, status: 'picked' } : o
    );
    setOrders(updated);
    toast.success('Order accepted!');
  };

  const handleReject = (id) => {
    const updated = orders.filter(o => o.id !== id);
    setOrders(updated);
    toast.error('Order rejected');
  };

  // Filter out invalid orders before rendering
  const validOrders = orders.filter(order => order && order.id);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Assigned Orders</h1>
      {validOrders.length > 0 ? (
        validOrders.map(order => (
          <DeliveryCard
            key={order.id}
            order={order}
            onAccept={handleAccept}
            onReject={handleReject}
            showActions={true}
          />
        ))
      ) : (
        <p className="text-gray-600">No assigned orders at the moment.</p>
      )}
    </div>
  );
};

export default AssignedOrders;