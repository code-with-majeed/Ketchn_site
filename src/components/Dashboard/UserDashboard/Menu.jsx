// src/components/Dashboard/UserDashboard/Menu.jsx

import React, { useState } from 'react';
import { FiSearch, FiShoppingCart } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { chefs, menuItems } from '../../mockData';

const Menu = () => {
  const [search, setSearch] = useState('');
  const [selectedChef, setSelectedChef] = useState('');
  const { addToCart } = useCart();
  const navigate = useNavigate();

  // Filters
  const filteredItems = menuItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());

    const matchesChef = selectedChef
      ? item.chefId === Number(selectedChef)
      : true;

    return matchesSearch && matchesChef;
  });

  const handleAddToCart = (item) => {
    addToCart({
      ...item,
      image: item.image,
    });

    navigate('/user/cart');
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Our Menu</h1>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            placeholder="Search dishes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white"
          />
        </div>

        <select
          value={selectedChef}
          onChange={(e) => setSelectedChef(e.target.value)}
          className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white"
        >
          <option value="">All Chefs</option>
          {chefs.map((chef) => (
            <option key={chef.id} value={chef.id}>
              {chef.name}
            </option>
          ))}
        </select>
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div key={item.id} className="bg-gray-800 rounded-lg overflow-hidden">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-48 object-cover"
            />

            <div className="p-4">
              <h3 className="text-xl font-semibold">{item.name}</h3>
              <p className="text-gray-400 text-sm mt-1">{item.description}</p>

              <div className="flex justify-between mt-3">
                <span className="text-[#DF6853] font-bold">
                  ${item.price.toFixed(2)}
                </span>
                <span className="text-sm text-gray-400">
                  by {item.chefName}
                </span>
              </div>

              <button
                onClick={() => handleAddToCart(item)}
                className="mt-4 w-full bg-[#DF6853] cursor-pointer hover:bg-[#b75d49] text-white py-2 rounded-lg flex items-center justify-center gap-2"
              >
                <FiShoppingCart />
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;