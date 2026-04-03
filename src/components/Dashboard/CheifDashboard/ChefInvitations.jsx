// components/Dashboard/ChefDashboard/ChefInvitations.jsx
import React, { useState } from 'react';

const ChefInvitations = () => {
  const [invitations, setInvitations] = useState([
    { id: 1, from: 'Charlie', event: 'Wedding', date: '2025-04-10', status: 'pending' },
    { id: 2, from: 'Diana', event: 'Corporate Lunch', date: '2025-04-12', status: 'pending' },
  ]);

  const respond = (id, action) => {
    setInvitations(invitations.map(inv => inv.id === id ? { ...inv, status: action } : inv));
  };

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold text-white mb-6 md:mb-8">Invitations</h1>
      <div className="bg-gray-800 rounded-xl overflow-hidden">
        <table className="w-full text-white">
          <thead className="bg-gray-700">
            <tr>
              <th className="px-2 md:px-6 py-3 text-left text-xs md:text-base">From</th>
              <th className="px-2 md:px-6 py-3 text-left text-xs md:text-base">Event</th>
              <th className="px-2 md:px-6 py-3 text-left text-xs md:text-base">Date</th>
              <th className="px-2 md:px-6 py-3 text-left text-xs md:text-base">Status</th>
              <th className="px-2 md:px-6 py-3 text-left text-xs md:text-base">Actions</th>
            </tr>
          </thead>
          <tbody>
            {invitations.map(inv => (
              <tr key={inv.id} className="border-b border-gray-700">
                <td className="px-2 md:px-6 py-3 md:py-4 text-xs md:text-base break-words max-w-[80px] md:max-w-none">{inv.from}</td>
                <td className="px-2 md:px-6 py-3 md:py-4 text-xs md:text-base break-words max-w-[100px] md:max-w-none">{inv.event}</td>
                <td className="px-2 md:px-6 py-3 md:py-4 text-xs md:text-base break-words max-w-[70px] md:max-w-none">{inv.date}</td>
                <td className="px-2 md:px-6 py-3 md:py-4">
                  <span className={`px-1 md:px-2 py-1 rounded text-xs font-medium ${
                    inv.status === 'pending' ? 'bg-yellow-600' :
                    inv.status === 'accepted' ? 'bg-green-600' : 'bg-red-600'
                  }`}>
                    {inv.status}
                  </span>
                </td>
                <td className="px-2 md:px-6 py-3 md:py-4">
                  {inv.status === 'pending' && (
                    <div className="flex flex-col gap-1">
                      <button onClick={() => respond(inv.id, 'accepted')} className="text-green-400 hover:text-green-300 text-xs md:text-sm">Accept</button>
                      <button onClick={() => respond(inv.id, 'declined')} className="text-red-400 hover:text-red-300 text-xs md:text-sm">Decline</button>
                    </div>
                  )}
                  {inv.status === 'accepted' && (
                    <span className="text-green-400 text-xs md:text-sm">Accepted</span>
                  )}
                  {inv.status === 'declined' && (
                    <span className="text-red-400 text-xs md:text-sm">Declined</span>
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

export default ChefInvitations;