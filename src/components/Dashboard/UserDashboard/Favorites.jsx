// src/components/Dashboard/UserDashboard/Favorites.jsx
import React from 'react';
import { FiHeart } from 'react-icons/fi';

const Favorites = () => {
  const favorites = [
    { id: 1, name: 'Chef John', cuisine: 'Italian', rating: 4.8 },
    { id: 2, name: 'Chef Maria', cuisine: 'Mexican', rating: 4.9 },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Favorite Chefs</h1>
      {favorites.length === 0 ? (
        <p className="text-gray-400">No favorites yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {favorites.map((chef) => (
            <div key={chef.id} className="bg-gray-800 p-4 rounded-lg flex items-center justify-between">
              <div>
                <h3 className="font-semibold">{chef.name}</h3>
                <p className="text-gray-400 text-sm">{chef.cuisine} • {chef.rating} ★</p>
              </div>
              <FiHeart className="text-red-500" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;