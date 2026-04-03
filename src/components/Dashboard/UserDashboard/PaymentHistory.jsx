// src/components/Dashboard/UserDashboard/PaymentHistory.jsx
import React from 'react';
import { FiDollarSign } from 'react-icons/fi';

const PaymentHistory = () => {
  const payments = [
    { id: 1, chef: 'Chef John', amount: 150, date: '2025-03-01', status: 'paid' },
    { id: 2, chef: 'Chef Maria', amount: 200, date: '2025-02-25', status: 'paid' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Payment History</h1>
      <div className="bg-gray-800 rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-700">
            <tr>
              <th className="p-3">Chef</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Date</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id} className="border-t border-gray-700">
                <td className="p-3">{p.chef}</td>
                <td className="p-3">${p.amount}</td>
                <td className="p-3">{p.date}</td>
                <td className="p-3">
                  <span className="px-2 py-1 bg-green-600 text-xs rounded">Paid</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentHistory;