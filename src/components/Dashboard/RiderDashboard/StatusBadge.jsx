// src/components/Dashboard/RiderDashboard/StatusBadge.js
import React from 'react';

const StatusBadge = ({ status }) => {
  const getStatusStyles = () => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500 text-yellow-900';
      case 'picked':
        return 'bg-blue-500 text-blue-900';
      case 'on the way':
        return 'bg-purple-500 text-purple-900';
      case 'delivered':
        return 'bg-green-500 text-green-900';
      default:
        return 'bg-gray-500 text-gray-900';
    }
  };

  return (
    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusStyles()}`}>
      {status.toUpperCase()}
    </span>
  );
};

export default StatusBadge;