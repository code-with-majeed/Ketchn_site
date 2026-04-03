// src/components/Dashboard/UserDashboard/BookingManagement.jsx
import React, { useState } from 'react';
import { FiCalendar, FiX } from 'react-icons/fi';

const BookingManagement = () => {
  const [bookings, setBookings] = useState([
    { id: 1, chef: 'Chef John', date: '2025-03-15', status: 'upcoming' },
    { id: 2, chef: 'Chef Maria', date: '2025-03-10', status: 'completed' },
    { id: 3, chef: 'Chef Lee', date: '2025-03-05', status: 'cancelled' },
  ]);

  const cancelBooking = (id) => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status: 'cancelled' } : b));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Bookings</h1>
      <button className="mb-4 bg-[#DF6853] cursor-pointer hover:bg-[#b75d49] text-white px-4 py-2 rounded-lg flex items-center gap-2">
        <FiCalendar /> New Booking
      </button>
      <div className="space-y-4">
        {bookings.map((booking) => (
          <div key={booking.id} className="bg-gray-800 p-4 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold">{booking.chef}</h3>
              <p className="text-gray-400 text-sm">{booking.date}</p>
              <span className={`inline-block mt-2 px-2 py-1 text-xs rounded ${
                booking.status === 'upcoming' ? 'bg-yellow-600' :
                booking.status === 'completed' ? 'bg-green-600' : 'bg-red-600'
              }`}>
                {booking.status}
              </span>
            </div>
            {booking.status === 'upcoming' && (
              <button
                onClick={() => cancelBooking(booking.id)}
                className="flex items-center gap-1 text-red-400 hover:text-red-300"
              >
                <FiX /> Cancel
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookingManagement;