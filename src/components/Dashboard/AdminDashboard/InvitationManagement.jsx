import React, { useState } from 'react';
import { FiSend } from 'react-icons/fi';

const InvitationManagement = () => {
  const [email, setEmail] = useState('');
  const [invitations, setInvitations] = useState([
    { id: 1, email: 'chef1@example.com', status: 'sent' },
    { id: 2, email: 'chef2@example.com', status: 'accepted' },
  ]);

  const sendInvitation = (e) => {
    e.preventDefault();
    if (!email) return;
    // Mock send
    setInvitations([...invitations, { id: Date.now(), email, status: 'sent' }]);
    setEmail('');
  };

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold text-white mb-6 md:mb-8">Invitation Management</h1>
      <form onSubmit={sendInvitation} className="mb-6 md:mb-8 flex gap-2">
        <input
          type="email"
          placeholder="Enter email to invite"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 p-2 md:p-3 rounded bg-gray-700 text-white outline-none focus:ring-2 focus:ring-[#DF6853] text-sm md:text-base"
        />
        <button type="submit" className="bg-[#DF6853] cursor-pointer hover:bg-[#b75d49] px-4 py-2 md:px-6 md:py-3 rounded flex items-center justify-center gap-2 text-sm md:text-base font-medium whitespace-nowrap transition-colors">
          <FiSend size={16} className="md:w-5 md:h-5" /> Send Invitation
        </button>
      </form>

      <div className="bg-gray-800 rounded-xl overflow-hidden">
        <table className="w-full text-white">
          <thead className="bg-gray-700">
            <tr>
              <th className="px-2 md:px-6 py-3 text-left text-xs md:text-base">Email</th>
              <th className="px-2 md:px-6 py-3 text-left text-xs md:text-base">Status</th>
            </tr>
          </thead>
          <tbody>
            {invitations.map((inv) => (
              <tr key={inv.id} className="border-b border-gray-700">
                <td className="px-2 md:px-6 py-3 md:py-4 text-xs md:text-base break-words max-w-[150px] md:max-w-none">{inv.email}</td>
                <td className="px-2 md:px-6 py-3 md:py-4 text-xs md:text-base capitalize break-words max-w-[80px] md:max-w-none">{inv.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InvitationManagement;