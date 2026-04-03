import React, { useState } from 'react';

const mockChefs = [
  { id: 1, name: 'Chef Mario', status: 'pending' },
  { id: 2, name: 'Chef Luigi', status: 'approved' },
];

const ChefManagement = () => {
  const [chefs, setChefs] = useState(mockChefs);

  const updateStatus = (id, status) => {
    setChefs(chefs.map((c) => (c.id === id ? { ...c, status } : c)));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Chef Management</h1>

      {/* Centered container with max width for larger screens */}
      <div className="max-w-6xl mx-auto">
        <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full min-w-full table-auto text-sm md:text-base">
              <thead className="bg-gray-700">
                <tr>
                  <th className="p-4 text-center font-semibold">Name</th>
                  <th className="p-4 text-center font-semibold">Status</th>
                  <th className="p-4 text-center font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {chefs.map((chef) => (
                  <tr
                    key={chef.id}
                    className="border-t border-gray-700 hover:bg-gray-750 transition-colors"
                  >
                    <td className="p-4 text-center font-medium">{chef.name}</td>
                    <td className="p-4 text-center">
                      <span
                        className={`inline-block px-3 py-1.5 rounded-full text-xs font-semibold ${
                          chef.status === 'approved'
                            ? 'bg-green-600'
                            : chef.status === 'rejected'
                            ? 'bg-red-600'
                            : 'bg-yellow-600'
                        }`}
                      >
                        {chef.status.charAt(0).toUpperCase() + chef.status.slice(1)}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => updateStatus(chef.id, 'approved')}
                          className="bg-green-600 hover:bg-green-700 px-4 py-1.5 rounded text-sm whitespace-nowrap transition-colors"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => updateStatus(chef.id, 'rejected')}
                          className="bg-red-600 hover:bg-red-700 px-4 py-1.5 rounded text-sm whitespace-nowrap transition-colors"
                        >
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChefManagement;