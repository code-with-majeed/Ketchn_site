import React, { useState } from 'react';
import { FiBell, FiCheck, FiX } from 'react-icons/fi';

const mockNotifications = [
  { id: 1, message: 'New user signed up', time: '5 min ago', read: false },
  { id: 2, message: 'Chef application pending', time: '1 hour ago', read: false },
  { id: 3, message: 'New booking #1234', time: '2 hours ago', read: true },
];

const Notifications = () => {
  const [notifications, setNotifications] = useState(mockNotifications);

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Notifications</h1>
      <div className="bg-gray-800 rounded-lg divide-y divide-gray-700">
        {notifications.map((notif) => (
          <div key={notif.id} className={`p-4 flex items-center justify-between ${!notif.read ? 'bg-gray-700' : ''}`}>
            <div className="flex items-center gap-3">
              <FiBell className={notif.read ? 'text-gray-500' : 'text-[#DF6853]'} />
              <div>
                <p>{notif.message}</p>
                <p className="text-sm text-gray-400">{notif.time}</p>
              </div>
            </div>
            <div className="flex gap-2">
              {!notif.read && (
                <button onClick={() => markAsRead(notif.id)} className="text-green-400 hover:text-green-300">
                  <FiCheck />
                </button>
              )}
              <button onClick={() => deleteNotification(notif.id)} className="text-red-400 hover:text-red-300">
                <FiX />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;