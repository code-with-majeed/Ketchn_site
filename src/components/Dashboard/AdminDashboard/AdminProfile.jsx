// src/components/Dashboard/AdminDashboard/AdminProfile.jsx
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const AdminProfile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState({
    name: 'Admin User',
    email: user?.email || 'admin@example.com',
    bio: 'Site administrator',
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!profile.name.trim()) {
      toast.error('Name is required');
      return;
    }
    if (!profile.bio.trim()) {
      toast.error('Bio is required');
      return;
    }

    // Here you would normally send the updated profile to an API
    toast.success('Profile updated successfully!');
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Admin Profile</h1>

      {/* Full-width card */}
      <div className="bg-gray-800 p-6 rounded-lg space-y-4">
        <div>
          <label className="block text-gray-400 mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleChange}
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#DF6853]"
          />
        </div>
        <div>
          <label className="block text-gray-400 mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={profile.email}
            onChange={handleChange}
            disabled
            className="w-full p-3 bg-gray-600 border border-gray-600 rounded-lg text-gray-400 cursor-not-allowed"
          />
        </div>
        <div>
          <label className="block text-gray-400 mb-1">Bio</label>
          <textarea
            name="bio"
            value={profile.bio}
            onChange={handleChange}
            rows="4"
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#DF6853] resize-y"
          />
        </div>
        <button
          type="submit"
          onClick={handleSubmit}
          className="bg-[#DF6853] cursor-pointer hover:bg-[#b75d49] text-white px-6 py-2 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-[#DF6853]"
        >
          Update Profile
        </button>
      </div>
    </div>
  );
};

export default AdminProfile;