// src/components/Dashboard/RiderDashboard/Notifications.js
import React, { useState, useEffect } from 'react';
import { FiBell, FiCheck } from 'react-icons/fi';
import { getNotifications, markAsRead } from '../../mockData';
import { toast } from 'react-hot-toast';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    setNotifications(getNotifications());
  }, []);

  const handleMarkRead = (id) => {
    markAsRead(id);
    setNotifications(notifications.map(n =>
      n.id === id ? { ...n, read: true } : n
    ));
    toast.success('Marked as read');
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Notifications</h1>
      <div className="space-y-3">
        {notifications.length > 0 ? (
          notifications.map(notif => (
            <div
              key={notif.id}
              className={`bg-gray-800 rounded-lg p-4 flex justify-between items-start ${!notif.read ? 'border-l-4 border-[#DF6853]' : ''}`}
            >
              <div className="flex-1">
                <p className="text-white">{notif.message}</p>
                <p className="text-gray-400 text-sm mt-1">{notif.time}</p>
              </div>
              {!notif.read && (
                <button
                  onClick={() => handleMarkRead(notif.id)}
                  className="text-[#DF6853] hover:text-[#b75d49]"
                >
                  <FiCheck size={20} />
                </button>
              )}
            </div>
          ))
        ) : (
          <p className="text-gray-400">No notifications.</p>
        )}
      </div>
    </div>
  );
};

export default Notifications;