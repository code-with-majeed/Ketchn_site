// src/components/Dashboard/RiderDashboard/ActiveDeliveries.js
import React, { useState, useEffect } from 'react';
import DeliveryCard from './DeliveryCard';
import MapView from './MapView';
import { getActiveDeliveries } from '../../mockData';
import { toast } from 'react-hot-toast';

const ActiveDeliveries = () => {
  const [deliveries, setDeliveries] = useState([]);
  const [selectedDelivery, setSelectedDelivery] = useState(null);

  useEffect(() => {
    setDeliveries(getActiveDeliveries());
  }, []);

  const handleAccept = (id) => {
    const updated = deliveries.map(d =>
      d.id === id ? { ...d, status: 'picked' } : d
    );
    setDeliveries(updated);
    toast.success('Order accepted!');
  };

  const handleReject = (id) => {
    const updated = deliveries.filter(d => d.id !== id);
    setDeliveries(updated);
    toast.error('Order rejected');
  };

  const handleMarkPicked = (id) => {
    const updated = deliveries.map(d =>
      d.id === id ? { ...d, status: 'on the way' } : d
    );
    setDeliveries(updated);
    toast.success('Order marked as picked!');
  };

  const handleMarkDelivered = (id) => {
    const updated = deliveries.map(d =>
      d.id === id ? { ...d, status: 'delivered' } : d
    );
    setDeliveries(updated);
    toast.success('Order delivered!');
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Active Deliveries</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          {deliveries.length > 0 ? (
            deliveries.map(order => (
              <div key={order.id} onClick={() => setSelectedDelivery(order)}>
                <DeliveryCard
                  order={order}
                  onAccept={handleAccept}
                  onReject={handleReject}
                  onMarkPicked={handleMarkPicked}
                  onMarkDelivered={handleMarkDelivered}
                  showActions={true}
                />
              </div>
            ))
          ) : (
            <p className="text-gray-400">No active deliveries.</p>
          )}
        </div>
        <div className="bg-gray-800 p-4 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-3">Route Tracking</h2>
          {selectedDelivery ? (
            <MapView
              pickup={selectedDelivery.pickupCoordinates}
              delivery={selectedDelivery.deliveryCoordinates}
            />
          ) : (
            <p className="text-gray-400 text-center py-8">Select a delivery to view route.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ActiveDeliveries;