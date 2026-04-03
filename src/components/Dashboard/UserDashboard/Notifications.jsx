// src/components/Dashboard/UserDashboard/Notifications.jsx
import React from 'react';
import { FiBell } from 'react-icons/fi';

const Notifications = () => {
  const notifications = [
    { id: 1, message: 'Your booking with Chef John is confirmed.', time: '2 hours ago' },
    { id: 2, message: 'Chef Maria accepted your invitation.', time: '1 day ago' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Notifications</h1>
      {notifications.map((n) => (
        <div key={n.id} className="bg-gray-800 p-4 rounded-lg mb-3 flex items-start gap-3">
          <FiBell className="text-[#DF6853] mt-1" />
          <div>
            <p>{n.message}</p>
            <p className="text-gray-500 text-sm">{n.time}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Notifications;