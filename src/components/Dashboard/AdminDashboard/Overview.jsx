import React from 'react';
import { FiUsers, FiChevronDown, FiCalendar, FiDollarSign } from 'react-icons/fi';

const StatCard = ({ title, value, icon: Icon, color }) => (
  <div className="bg-gray-800 p-6 rounded-lg shadow flex items-center gap-4">
    <div className={`p-3 rounded-full ${color}`}>
      <Icon size={24} />
    </div>
    <div>
      <p className="text-gray-400 text-sm">{title}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  </div>
);

const Overview = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Users" value="1,234" icon={FiUsers} color="bg-[#DF6853]" />
        <StatCard title="Total Chefs" value="56" icon={FiChevronDown} color="bg-[#DF6853]" />
        <StatCard title="Total Bookings" value="890" icon={FiCalendar} color="bg-[#DF6853]" />
        <StatCard title="Revenue" value="$45,678" icon={FiDollarSign} color="bg-[#DF6853]" />
      </div>

      {/* Placeholder for charts (you can integrate recharts later) */}
      <div className="mt-8 bg-gray-800 p-6 rounded-lg">
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
        <p className="text-gray-400">Chart or table placeholder</p>
      </div>
    </div>
  );
};

export default Overview;