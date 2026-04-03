// src/components/Dashboard/UserDashboard/ChefBrowsing.jsx
import React, { useState } from 'react';
import { FiSearch, FiStar, FiX } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom'; // <-- import useNavigate
import toast from 'react-hot-toast';

// Import images
import cookImg from '../../../assets/cook.png';
import boytwo1Img from '../../../assets/girl (1).png';
import boytwoImg from '../../../assets/boytwo.svg';

const ChefBrowsing = () => {
  const navigate = useNavigate(); // <-- initialize navigate
  const [search, setSearch] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [selectedChef, setSelectedChef] = useState(null);

  const chefs = [
    { id: 1, name: 'Chef John', cuisine: 'Italian', rating: 4.8, image: cookImg },
    { id: 2, name: 'Chef Maria', cuisine: 'Mexican', rating: 4.9, image: boytwo1Img },
    { id: 3, name: 'Chef Lee', cuisine: 'Asian', rating: 4.7, image: boytwoImg },
  ];

  const filtered = chefs.filter(
    (chef) =>
      chef.name.toLowerCase().includes(search.toLowerCase()) &&
      (cuisine ? chef.cuisine.toLowerCase() === cuisine.toLowerCase() : true)
  );

  const openModal = (chef) => setSelectedChef(chef);
  const closeModal = () => setSelectedChef(null);

  const handleBookNow = () => {
    if (selectedChef) {
      toast.success(`${selectedChef.name} booked successfully!`);
      closeModal(); // close the modal
      // Navigate to the user's bookings page
      navigate('/user/bookings');
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Browse Chefs</h1>

      {/* Search and filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search chefs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-[#DF6853] text-white"
          />
        </div>
        <select
          value={cuisine}
          onChange={(e) => setCuisine(e.target.value)}
          className="px-4 py-2 cursor-pointer bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-[#DF6853] text-white"
        >
          <option value="">All Cuisines</option>
          <option value="Italian">Italian</option>
          <option value="Mexican">Mexican</option>
          <option value="Asian">Asian</option>
        </select>
      </div>

      {/* Chef cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((chef) => (
          <div key={chef.id} className="bg-gray-800 rounded-lg overflow-hidden flex flex-col">
            <div className="h-48 bg-gray-700 flex items-center justify-center p-4">
              <img
                src={chef.image}
                alt={chef.name}
                className="max-h-full max-w-full object-contain"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
            <div className="p-4 flex-1">
              <h3 className="text-xl font-semibold">{chef.name}</h3>
              <p className="text-gray-400">{chef.cuisine}</p>
              <div className="flex items-center mt-2">
                <FiStar className="text-yellow-400 mr-1" />
                <span>{chef.rating}</span>
              </div>
              <button
                onClick={() => openModal(chef)}
                className="mt-4 w-full cursor-pointer bg-[#DF6853] hover:bg-[#b75d49] text-white py-2 rounded-lg transition"
              >
                View Profile
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Professional Modal */}
      {selectedChef && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          {/* Blurred backdrop */}
          <div className="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm"></div>

          {/* Modal content */}
          <div
            className="relative bg-gray-800 rounded-xl max-w-sm w-full p-5 shadow-2xl border border-gray-700"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 text-gray-400 hover:text-white transition-colors p-1 rounded-full hover:bg-gray-700"
              aria-label="Close"
            >
              <FiX size={20} />
            </button>

            <div className="flex flex-col items-center">
              <div className="w-28 h-28 bg-gray-700 rounded-full flex items-center justify-center overflow-hidden mb-4 ring-2 ring-[#DF6853] ring-offset-2 ring-offset-gray-800">
                <img
                  src={selectedChef.image}
                  alt={selectedChef.name}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>

              <h2 className="text-2xl font-bold text-white mb-1">{selectedChef.name}</h2>
              <p className="text-[#DF6853] font-medium mb-2">{selectedChef.cuisine} Cuisine</p>

              <div className="flex items-center gap-1 bg-gray-700 px-3 py-1 rounded-full mb-4">
                <FiStar className="text-yellow-400" size={18} />
                <span className="text-white font-semibold">{selectedChef.rating}</span>
                <span className="text-gray-400 text-sm">/ 5</span>
              </div>

              <p className="text-gray-300 text-center text-sm leading-relaxed">
                Chef {selectedChef.name} specializes in authentic {selectedChef.cuisine} cuisine.
                With years of experience, they bring exquisite flavors to every dish.
              </p>

              <button
                onClick={handleBookNow}
                className="mt-5 w-full bg-[#DF6853] hover:bg-[#b75d49] text-white py-2 rounded-lg transition font-medium"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChefBrowsing;