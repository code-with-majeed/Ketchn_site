// src/components/Dashboard/UserDashboard/Profile.jsx
import React, { useState } from 'react';
import { FiCamera, FiUser } from 'react-icons/fi'; // <-- import FiUser
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user } = useAuth();
  const [name, setName] = useState('John Doe');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('+1234567890');
  const [avatar, setAvatar] = useState(null); // Start with null (no image)

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setAvatar(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    // Validation
    if (!name.trim()) {
      toast.error('Name is required');
      return;
    }
    if (!email.trim()) {
      toast.error('Email is required');
      return;
    }
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      toast.error('Please enter a valid email address');
      return;
    }
    if (!phone.trim()) {
      toast.error('Phone number is required');
      return;
    }

    console.log('Saving profile:', { name, email, phone, avatar });
    toast.success('Profile saved successfully!');
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Profile</h1>

      {/* Main card */}
      <div className="bg-gray-800 p-6 rounded-lg">
        {/* Avatar section */}
        <div className="flex flex-col items-center mb-6">
          <div className="relative">
            {/* Conditionally show icon or uploaded image */}
            {avatar ? (
              <img
                src={avatar}
                alt="Avatar"
                className="w-24 h-24 rounded-full object-cover"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-gray-600 flex items-center justify-center">
                <FiUser className="text-gray-300" size={48} />
              </div>
            )}
            <label
              htmlFor="avatar-upload"
              className="absolute bottom-0 right-0 bg-[#DF6853] p-2 rounded-full cursor-pointer"
            >
              <FiCamera className="text-white" />
            </label>
            <input
              id="avatar-upload"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>
        </div>

        {/* Form fields */}
        <div className="space-y-4">
          <div>
            <label className="block text-gray-400 mb-1">Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#DF6853]"
            />
          </div>
          <div>
            <label className="block text-gray-400 mb-1">Email *</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#DF6853]"
            />
          </div>
          <div>
            <label className="block text-gray-400 mb-1">Phone *</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#DF6853]"
            />
          </div>
          <button
            onClick={handleSave}
            className="bg-[#DF6853] cursor-pointer hover:bg-[#b75d49] text-white px-6 py-2 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-[#DF6853]"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;