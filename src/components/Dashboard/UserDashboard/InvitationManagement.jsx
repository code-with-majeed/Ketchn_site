// src/components/Dashboard/UserDashboard/InvitationManagement.jsx
import React, { useState } from 'react';
import { FiSend } from 'react-icons/fi';
import toast from 'react-hot-toast'; // <-- import toast

const InvitationManagement = () => {
  const [invitations, setInvitations] = useState([
    { id: 1, chef: 'Chef John', event: 'Birthday Party', date: '2025-03-20', status: 'pending' },
    { id: 2, chef: 'Chef Maria', event: 'Anniversary', date: '2025-03-18', status: 'accepted' },
  ]);

  const handleSendInvitation = () => {
    // Here you would normally open a form/modal to create a new invitation
    // For demo, we just show a toast
    toast.success('Invitation sent successfully!');
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Invitations</h1>
      <button
        onClick={handleSendInvitation}
        className="mb-4 bg-[#DF6853] cursor-pointer hover:bg-[#b75d49] text-white px-4 py-2 rounded-lg flex items-center gap-2"
      >
        <FiSend /> Send Invitation
      </button>
      <div className="space-y-4">
        {invitations.map((inv) => (
          <div key={inv.id} className="bg-gray-800 p-4 rounded-lg">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold">{inv.chef}</h3>
                <p className="text-gray-400 text-sm">{inv.event} • {inv.date}</p>
              </div>
              <span className={`px-2 py-1 text-xs rounded ${
                inv.status === 'pending' ? 'bg-yellow-600' : 'bg-green-600'
              }`}>
                {inv.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InvitationManagement;