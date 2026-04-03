// components/Dashboard/ChefDashboard/ChefOverview.jsx
import React from 'react';
import { FiBookOpen, FiMail, FiCheckCircle, FiDollarSign } from 'react-icons/fi';

const ChefOverview = () => {
  // Dummy data – replace with API calls
  const stats = [
    { label: 'Total Bookings', value: 24, icon: FiBookOpen, color: 'bg-[#DF6853]' },
    { label: 'Pending Invitations', value: 3, icon: FiMail, color: 'bg-[#DF6853]' },
    { label: 'Completed Orders', value: 18, icon: FiCheckCircle, color: 'bg-[#DF6853]' },
    { label: 'Earnings (This Month)', value: '$1,240', icon: FiDollarSign, color: 'bg-[#DF6853]' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Chef Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-gray-800 rounded-xl p-6 flex items-center">
            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full ${stat.color} flex items-center justify-center mr-3 md:mr-4`}>
              <stat.icon className="text-white text-lg md:text-xl" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">{stat.label}</p>
              <p className="text-xl md:text-2xl font-semibold text-white">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Additional sections (recent bookings, etc.) can be added here */}
    </div>
  );
};

export default ChefOverview;