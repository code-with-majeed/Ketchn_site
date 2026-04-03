// components/Dashboard/ChefDashboard/ChefBookings.jsx
import React, { useState } from 'react';

const ChefBookings = () => {
  const [bookings, setBookings] = useState([
    { id: 1, customer: 'Alice', date: '2025-03-15', status: 'pending', details: 'Birthday party for 10' },
    { id: 2, customer: 'Bob', date: '2025-03-16', status: 'confirmed', details: 'Dinner for 2' },
  ]);

  const updateStatus = (id, newStatus) => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status: newStatus } : b));
  };

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold text-white mb-6 md:mb-8">Booking Requests</h1>
      <div className="bg-gray-800 rounded-xl overflow-hidden">
        <table className="w-full text-white">
          <thead className="bg-gray-700">
            <tr>
              <th className="px-2 md:px-6 py-3 text-left text-xs md:text-base">Customer</th>
              <th className="px-2 md:px-6 py-3 text-left text-xs md:text-base">Date</th>
              <th className="px-2 md:px-6 py-3 text-left text-xs md:text-base">Details</th>
              <th className="px-2 md:px-6 py-3 text-left text-xs md:text-base">Status</th>
              <th className="px-2 md:px-6 py-3 text-left text-xs md:text-base">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map(booking => (
              <tr key={booking.id} className="border-b border-gray-700">
                <td className="px-2 md:px-6 py-3 md:py-4 text-xs md:text-base break-words max-w-[80px] md:max-w-none">{booking.customer}</td>
                <td className="px-2 md:px-6 py-3 md:py-4 text-xs md:text-base break-words max-w-[70px] md:max-w-none">{booking.date}</td>
                <td className="px-2 md:px-6 py-3 md:py-4 text-xs md:text-base break-words max-w-[100px] md:max-w-none" title={booking.details}>{booking.details}</td>
                <td className="px-2 md:px-6 py-3 md:py-4">
                  <span className={`px-1 md:px-2 py-1 rounded text-xs font-medium ${
                    booking.status === 'pending' ? 'bg-yellow-600' :
                    booking.status === 'confirmed' ? 'bg-green-600' :
                    booking.status === 'completed' ? 'bg-blue-600' : 'bg-gray-600'
                  }`}>
                    {booking.status}
                  </span>
                </td>
                <td className="px-2 md:px-6 py-3 md:py-4">
                  {booking.status === 'pending' && (
                    <div className="flex flex-col gap-1">
                      <button onClick={() => updateStatus(booking.id, 'confirmed')} className="text-green-400 hover:text-green-300 text-xs md:text-sm">Accept</button>
                      <button onClick={() => updateStatus(booking.id, 'rejected')} className="text-red-400 hover:text-red-300 text-xs md:text-sm">Reject</button>
                    </div>
                  )}
                  {booking.status === 'confirmed' && (
                    <button onClick={() => updateStatus(booking.id, 'completed')} className="text-blue-400 hover:text-blue-300 text-xs md:text-sm">Mark Completed</button>
                  )}
                  {booking.status === 'completed' && (
                    <span className="text-gray-400 text-xs md:text-sm">Completed</span>
                  )}
                  {booking.status === 'rejected' && (
                    <span className="text-red-400 text-xs md:text-sm">Rejected</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ChefBookings;