// src/components/Dashboard/UserDashboard/Settings.jsx
import React, { useState } from 'react';
import toast from 'react-hot-toast';

const Settings = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true); // already dark

  // Password fields state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleUpdatePassword = (e) => {
    e.preventDefault(); // Prevent page reload

    // Basic validation
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error('All password fields are required');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error('New password and confirm password do not match');
      return;
    }

    if (newPassword.length < 6) {
      toast.error('New password must be at least 6 characters long');
      return;
    }

    // Here you would normally call an API to update the password
    toast.success('Password updated successfully!');

    // Clear fields after success
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Account Settings</h1>

      {/* Main card */}
      <div className="bg-gray-800 p-6 rounded-lg space-y-6">
        {/* Change Password Section - wrapped in a form for Enter key support */}
        <form onSubmit={handleUpdatePassword}>
          <h2 className="text-lg font-semibold mb-3">Change Password</h2>
          <div className="space-y-3">
            <input
              type="password"
              placeholder="Current Password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#DF6853]"
            />
            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#DF6853]"
            />
            <input
              type="password"
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#DF6853]"
            />
            <button
              type="submit"
              className="bg-[#DF6853] cursor-pointer hover:bg-[#b75d49] text-white px-6 py-2 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-[#DF6853]"
            >
              Update Password
            </button>
          </div>
        </form>

        {/* Preferences Section */}
        <div className="border-t border-gray-700 pt-6">
          <h2 className="text-lg font-semibold mb-3">Preferences</h2>
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) => setNotifications(e.target.checked)}
                className="w-4 h-4 rounded bg-gray-700 border-gray-600 text-[#DF6853] focus:ring-[#DF6853]"
              />
              <span className="text-white">Enable Email Notifications</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={darkMode}
                onChange={(e) => setDarkMode(e.target.checked)}
                className="w-4 h-4 rounded bg-gray-700 border-gray-600 text-[#DF6853] focus:ring-[#DF6853]"
              />
              <span className="text-white">Dark Mode (always on)</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;