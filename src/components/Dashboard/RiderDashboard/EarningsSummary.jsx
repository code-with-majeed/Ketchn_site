// src/components/Dashboard/RiderDashboard/EarningsSummary.js
import React, { useState, useEffect } from 'react';
import { FiDollarSign, FiCalendar } from 'react-icons/fi';
import { getEarnings } from '../../mockData';

const EarningsSummary = () => {
  const [earnings, setEarnings] = useState({
    total: 0,
    weekly: 0,
    monthly: 0,
    daily: 0,
  });

  useEffect(() => {
    setEarnings(getEarnings());
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Earnings Summary</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-gray-800 p-4 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Earnings</p>
              <p className="text-2xl font-bold text-white">${earnings.total.toFixed(2)}</p>
            </div>
            <FiDollarSign className="text-3xl text-[#DF6853]" />
          </div>
        </div>
        <div className="bg-gray-800 p-4 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">This Week</p>
              <p className="text-2xl font-bold text-white">${earnings.weekly.toFixed(2)}</p>
            </div>
            <FiCalendar className="text-3xl text-[#DF6853]" />
          </div>
        </div>
        <div className="bg-gray-800 p-4 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">This Month</p>
              <p className="text-2xl font-bold text-white">${earnings.monthly.toFixed(2)}</p>
            </div>
            <FiCalendar className="text-3xl text-[#DF6853]" />
          </div>
        </div>
        <div className="bg-gray-800 p-4 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Today</p>
              <p className="text-2xl font-bold text-white">${earnings.daily.toFixed(2)}</p>
            </div>
            <FiDollarSign className="text-3xl text-[#DF6853]" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EarningsSummary;