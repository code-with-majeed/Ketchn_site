import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', users: 400, chefs: 240 },
  { name: 'Feb', users: 300, chefs: 280 },
  { name: 'Mar', users: 500, chefs: 300 },
  { name: 'Apr', users: 450, chefs: 320 },
  { name: 'May', users: 600, chefs: 350 },
  { name: 'Jun', users: 550, chefs: 400 },
];

const ReportsAnalytics = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Reports & Analytics</h1>
      <div className="bg-gray-800 p-6 rounded-lg">
        <h2 className="text-xl font-semibold mb-4">User & Chef Growth</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="name" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none' }} />
            <Bar dataKey="users" fill="#DF6853" />
            <Bar dataKey="chefs" fill="#3B82F6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ReportsAnalytics;