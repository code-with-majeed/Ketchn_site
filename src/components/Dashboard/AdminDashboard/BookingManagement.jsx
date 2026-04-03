import React, { useState } from 'react';

const mockBookings = [
  { id: 1, customer: 'Alice', chef: 'Chef Mario', date: '2025-03-15', status: 'confirmed' },
  { id: 2, customer: 'Bob', chef: 'Chef Luigi', date: '2025-03-16', status: 'pending' },
];

const BookingManagement = () => {
  const [bookings, setBookings] = useState(mockBookings);

  const updateStatus = (id, newStatus) => {
    setBookings(bookings.map((b) => (b.id === id ? { ...b, status: newStatus } : b)));
  };

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold text-white mb-6 md:mb-8">Booking Management</h1>
      <div className="bg-gray-800 rounded-xl overflow-hidden">
        <table className="w-full text-white">
          <thead className="bg-gray-700">
            <tr>
              <th className="px-2 md:px-6 py-3 text-left text-xs md:text-base">ID</th>
              <th className="px-2 md:px-6 py-3 text-left text-xs md:text-base">Customer</th>
              <th className="px-2 md:px-6 py-3 text-left text-xs md:text-base">Chef</th>
              <th className="px-2 md:px-6 py-3 text-left text-xs md:text-base">Date</th>
              <th className="px-2 md:px-6 py-3 text-left text-xs md:text-base">Status</th>
              <th className="px-2 md:px-6 py-3 text-left text-xs md:text-base">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id} className="border-b border-gray-700">
                <td className="px-2 md:px-6 py-3 md:py-4 text-xs md:text-base break-words max-w-[40px] md:max-w-none">{booking.id}</td>
                <td className="px-2 md:px-6 py-3 md:py-4 text-xs md:text-base break-words max-w-[70px] md:max-w-none">{booking.customer}</td>
                <td className="px-2 md:px-6 py-3 md:py-4 text-xs md:text-base break-words max-w-[80px] md:max-w-none">{booking.chef}</td>
                <td className="px-2 md:px-6 py-3 md:py-4 text-xs md:text-base break-words max-w-[65px] md:max-w-none">{booking.date}</td>
                <td className="px-2 md:px-6 py-3 md:py-4 max-w-[85px] md:max-w-none">
                  <select
                    value={booking.status}
                    onChange={(e) => updateStatus(booking.id, e.target.value)}
                    className="bg-gray-700 text-white p-1 rounded text-xs md:text-base w-full"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
                <td className="px-2 md:px-6 py-3 md:py-4 whitespace-nowrap">
                  <button className="text-blue-400 hover:text-blue-300 text-xs md:text-sm">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BookingManagement;