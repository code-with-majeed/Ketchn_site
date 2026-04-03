// src/components/Dashboard/RiderDashboard/Overview.js
import React, { useState, useEffect } from 'react';
import { FiTruck, FiCheckCircle, FiDollarSign, FiStar } from 'react-icons/fi';
import DeliveryCard from './DeliveryCard';
import { getRecentDeliveries, getActiveDeliveries } from '../../mockData';

const Overview = () => {
  const [stats, setStats] = useState({
    activeDeliveries: 0,
    completedToday: 0,
    earningsToday: 0,
    rating: 4.8,
  });
  const [recentDeliveries, setRecentDeliveries] = useState([]);
  const [activeDeliveries, setActiveDeliveries] = useState([]);

  useEffect(() => {
    const active = getActiveDeliveries();
    const recent = getRecentDeliveries();
    setActiveDeliveries(active);
    setRecentDeliveries(recent);
    setStats({
      activeDeliveries: active.length,
      completedToday: recent.filter(d => d.status === 'delivered').length,
      earningsToday: recent.reduce((sum, d) => sum + d.earnings, 0),
      rating: 4.8,
    });
  }, []);

  const handleAccept = (id) => console.log('Accept', id);
  const handleReject = (id) => console.log('Reject', id);
  const handleMarkPicked = (id) => console.log('Mark picked', id);
  const handleMarkDelivered = (id) => console.log('Mark delivered', id);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Rider Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-gray-800 p-4 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Active Deliveries</p>
              <p className="text-2xl font-bold text-white">{stats.activeDeliveries}</p>
            </div>
            <FiTruck className="text-3xl text-[#DF6853]" />
          </div>
        </div>
        <div className="bg-gray-800 p-4 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Completed Today</p>
              <p className="text-2xl font-bold text-white">{stats.completedToday}</p>
            </div>
            <FiCheckCircle className="text-3xl text-[#DF6853]" />
          </div>
        </div>
        <div className="bg-gray-800 p-4 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Earnings Today</p>
              <p className="text-2xl font-bold text-white">${stats.earningsToday.toFixed(2)}</p>
            </div>
            <FiDollarSign className="text-3xl text-[#DF6853]" />
          </div>
        </div>
        <div className="bg-gray-800 p-4 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Rating</p>
              <p className="text-2xl font-bold text-white">{stats.rating}</p>
            </div>
            <FiStar className="text-3xl text-[#DF6853]" />
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Active Deliveries</h2>
        {activeDeliveries.length > 0 ? (
          activeDeliveries.map(order => (
            <DeliveryCard
              key={order.id}
              order={order}
              onAccept={handleAccept}
              onReject={handleReject}
              onMarkPicked={handleMarkPicked}
              onMarkDelivered={handleMarkDelivered}
              showActions={true}
            />
          ))
        ) : (
          <p className="text-gray-400">No active deliveries.</p>
        )}
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Recent Deliveries</h2>
        {recentDeliveries.length > 0 ? (
          recentDeliveries.map(order => (
            <DeliveryCard key={order.id} order={order} showActions={false} />
          ))
        ) : (
          <p className="text-gray-400">No recent deliveries.</p>
        )}
      </div>
    </div>
  );
};

export default Overview;