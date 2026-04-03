// src/components/Dashboard/RiderDashboard/Profile.js
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FiUser, FiMail, FiPhone, FiSave } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    vehicle: user?.vehicle || '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate API call – replace with actual backend endpoint
      const response = await fetch(`${import.meta.env.VITE_API_URL}/rider/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to update profile');
      }

      const updatedUser = await response.json();

      // Update user context with new data
      if (updateUser) {
        updateUser(updatedUser);
      } else {
        // Fallback: manually update localStorage if no updateUser function
        const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
        const newUser = { ...currentUser, ...formData };
        localStorage.setItem('user', JSON.stringify(newUser));
      }

      toast.success('Profile updated successfully');
    } catch (error) {
      console.error('Profile update error:', error);
      toast.error(error.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Profile Management</h1>
      <div className="bg-gray-800 rounded-lg shadow p-6 max-w-lg">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-400 mb-1">Full Name</label>
            <div className="flex items-center gap-2 bg-gray-700 rounded-md p-2">
              <FiUser className="text-[#DF6853]" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="bg-transparent w-full focus:outline-none text-white"
                required
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-gray-400 mb-1">Email</label>
            <div className="flex items-center gap-2 bg-gray-700 rounded-md p-2">
              <FiMail className="text-[#DF6853]" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="bg-transparent w-full focus:outline-none text-white"
                required
                disabled // Usually email shouldn't be changed
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-gray-400 mb-1">Phone</label>
            <div className="flex items-center gap-2 bg-gray-700 rounded-md p-2">
              <FiPhone className="text-[#DF6853]" />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="bg-transparent w-full focus:outline-none text-white"
                required
              />
            </div>
          </div>
          <div className="mb-6">
            <label className="block text-gray-400 mb-1">Vehicle Details</label>
            <div className="flex items-center gap-2 bg-gray-700 rounded-md p-2">
              <FiUser className="text-[#DF6853]" />
              <input
                type="text"
                name="vehicle"
                value={formData.vehicle}
                onChange={handleChange}
                className="bg-transparent w-full focus:outline-none text-white"
                placeholder="e.g., Honda City (ABC-123)"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-[#DF6853] hover:bg-[#b75d49] text-white py-2 px-4 rounded-md flex items-center gap-2"
          >
            {loading ? (
              'Saving...'
            ) : (
              <>
                <FiSave /> Save Changes
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;