// components/Dashboard/ChefDashboard/ChefNotifications.jsx
import React, { useState } from 'react';

const ChefNotifications = () => {
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'New booking request from Alice', read: false, time: '5 min ago' },
    { id: 2, message: 'Your menu item "Pasta" was viewed 20 times', read: true, time: '1 hour ago' },
    { id: 3, message: 'New review from Emily', read: false, time: '2 hours ago' },
  ]);

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Notifications</h1>
      <div className="bg-gray-800 rounded-xl divide-y divide-gray-700">
        {notifications.map(notification => (
          <div key={notification.id} className={`p-4 flex justify-between items-center ${!notification.read ? 'bg-gray-700' : ''}`}>
            <div>
              <p className="text-white">{notification.message}</p>
              <p className="text-gray-400 text-sm">{notification.time}</p>
            </div>
            {!notification.read && (
              <button onClick={() => markAsRead(notification.id)} className="text-xs bg-[#DF6853] text-white px-2 py-1 rounded">
                Mark as read
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChefNotifications;