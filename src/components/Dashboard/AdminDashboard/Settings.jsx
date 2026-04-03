// src/components/Dashboard/AdminDashboard/Settings.jsx
import React, { useState } from 'react';
import toast from 'react-hot-toast'; // import toast

const Settings = () => {
  const [settings, setSettings] = useState({
    siteName: 'Kitchen & Chef',
    adminEmail: 'admin@example.com',
    enableNotifications: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings({
      ...settings,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would normally send the updated settings to an API
    // For demo, just show a success toast
    toast.success('Settings saved successfully!');
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      {/* Full-width card */}
      <div className="bg-gray-800 p-6 rounded-lg space-y-6">
        {/* General Settings Section */}
        <div>
          <h2 className="text-lg font-semibold mb-3">General Settings</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-400 mb-1">Site Name</label>
              <input
                type="text"
                name="siteName"
                value={settings.siteName}
                onChange={handleChange}
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#DF6853]"
              />
            </div>
            <div>
              <label className="block text-gray-400 mb-1">Admin Email</label>
              <input
                type="email"
                name="adminEmail"
                value={settings.adminEmail}
                onChange={handleChange}
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#DF6853]"
              />
            </div>
          </div>
        </div>

        {/* Preferences Section */}
        <div className="border-t border-gray-700 pt-6">
          <h2 className="text-lg font-semibold mb-3">Preferences</h2>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="enableNotifications"
              checked={settings.enableNotifications}
              onChange={handleChange}
              className="w-4 h-4 rounded bg-gray-700 border-gray-600 text-[#DF6853] focus:ring-[#DF6853]"
            />
            <span>Enable Email Notifications</span>
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          onClick={handleSubmit}
          className="bg-[#DF6853] cursor-pointer hover:bg-[#b75d49] text-white px-6 py-2 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-[#DF6853]"
        >
          Save Settings
        </button>
      </div>
    </div>
  );
};

export default Settings;