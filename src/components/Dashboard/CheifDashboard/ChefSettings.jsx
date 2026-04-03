// components/Dashboard/ChefDashboard/ChefSettings.jsx
import React, { useState } from 'react';
import toast from 'react-hot-toast';

const ChefSettings = () => {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [language, setLanguage] = useState('en');
  const [timezone, setTimezone] = useState('UTC');

  // Password fields state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleUpdatePassword = () => {
    // Validate all fields are filled
    if (!currentPassword.trim()) {
      toast.error('Current password is required');
      return;
    }
    if (!newPassword.trim()) {
      toast.error('New password is required');
      return;
    }
    if (!confirmPassword.trim()) {
      toast.error('Please confirm your new password');
      return;
    }

    // Check if new password matches confirmation
    if (newPassword !== confirmPassword) {
      toast.error('New password and confirm password do not match');
      return;
    }

    // Optional: check password strength (minimum length)
    if (newPassword.length < 6) {
      toast.error('New password must be at least 6 characters long');
      return;
    }

    // Here you would call your API to update the password
    // For demo, show success toast and clear fields
    toast.success('Password updated successfully!');

    // Clear password fields
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Account Settings</h1>

      {/* Main card */}
      <div className="bg-gray-800 p-6 rounded-lg space-y-6">
        {/* Change Password Section */}
        <div>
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
              onClick={handleUpdatePassword}
              className="bg-[#DF6853] cursor-pointer hover:bg-[#b75d49] text-white px-6 py-2 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-[#DF6853]"
            >
              Update Password
            </button>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="border-t border-gray-700 pt-6">
          <h2 className="text-lg font-semibold mb-3">Notifications</h2>
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(e) => setEmailNotifications(e.target.checked)}
                className="w-4 h-4 rounded bg-gray-700 border-gray-600 text-[#DF6853] focus:ring-[#DF6853]"
              />
              <span className="text-white">Enable Email Notifications</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={smsNotifications}
                onChange={(e) => setSmsNotifications(e.target.checked)}
                className="w-4 h-4 rounded bg-gray-700 border-gray-600 text-[#DF6853] focus:ring-[#DF6853]"
              />
              <span className="text-white">Enable SMS Notifications</span>
            </label>
          </div>
        </div>

        {/* Preferences Section */}
        <div className="border-t border-gray-700 pt-6">
          <h2 className="text-lg font-semibold mb-3">Preferences</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 mb-1">Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#DF6853] cursor-pointer"
              >
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-400 mb-1">Timezone</label>
              <select
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#DF6853] cursor-pointer"
              >
                <option value="UTC">UTC</option>
                <option value="EST">EST</option>
                <option value="PST">PST</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChefSettings;