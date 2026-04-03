// components/Dashboard/ChefDashboard/ChefEarnings.jsx
import React from 'react';

const ChefEarnings = () => {
  const earnings = [
    { id: 1, date: '2025-03-01', amount: 120.00, description: 'Booking #101' },
    { id: 2, date: '2025-03-05', amount: 85.50, description: 'Booking #102' },
    { id: 3, date: '2025-03-10', amount: 200.00, description: 'Booking #103' },
  ];

  const total = earnings.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Earnings</h1>
      <div className="bg-gray-800 rounded-xl p-6 mb-6">
        <p className="text-gray-400">Total Earnings</p>
        <p className="text-4xl font-bold text-[#DF6853]">${total.toFixed(2)}</p>
      </div>
      <div className="bg-gray-800 rounded-xl overflow-hidden">
        <table className="w-full text-white">
          <thead className="bg-gray-700">
            <tr>
              <th className="px-6 py-3 text-center">Date</th>
              <th className="px-6 py-3 text-center">Description</th>
              <th className="px-6 py-3 text-center">Amount</th>
            </tr>
          </thead>
          <tbody>
            {earnings.map(e => (
              <tr key={e.id} className="border-b border-gray-700">
                <td className="px-6 py-4 text-center">{e.date}</td>
                <td className="px-6 py-4 text-center">{e.description}</td>
                <td className="px-6 py-4 text-center">${e.amount.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ChefEarnings;