// src/components/Dashboard/UserDashboard/Overview.jsx
import React from 'react';
import { FiCalendar, FiCheckCircle, FiClock, FiHeart } from 'react-icons/fi';

const Overview = () => {
  // Mock data
  const stats = [
    { label: 'Total Bookings', value: 12, icon: FiCalendar, color: 'bg-[#DF6853]' },
    { label: 'Active Orders', value: 3, icon: FiClock, color: 'bg-[#DF6853]' },
    { label: 'Completed Services', value: 9, icon: FiCheckCircle, color: 'bg-[#DF6853]' },
    { label: 'Favorite Chefs', value: 5, icon: FiHeart, color: 'bg-[#DF6853]' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">User Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-gray-800 p-6 rounded-lg flex items-center gap-4">
            <div className={`p-3 rounded-full ${stat.color}`}>
              <stat.icon className="text-white text-xl" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">{stat.label}</p>
              <p className="text-2xl font-semibold">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>
      {/* Placeholder for recent activity or charts */}
      <div className="mt-8 bg-gray-800 p-6 rounded-lg">
        <h2 className="text-lg font-semibold mb-4">Recent Bookings</h2>
        <p className="text-gray-400">No recent bookings yet.</p>
      </div>
    </div>
  );
};

export default Overview;