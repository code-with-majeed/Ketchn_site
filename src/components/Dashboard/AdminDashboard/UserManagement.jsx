// src/components/Dashboard/AdminDashboard/UserManagement.jsx
import React, { useState } from 'react';
import { FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

const mockUsers = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'user' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'chef' },
  { id: 3, name: 'Alice Johnson', email: 'alice@example.com', role: 'user' },
  { id: 4, name: 'Bob Brown', email: 'bob@example.com', role: 'chef' },
];

const UserManagement = () => {
  const [users, setUsers] = useState(mockUsers);
  const [userToDelete, setUserToDelete] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', email: '', role: '' });

  // Delete modal handlers
  const openDeleteModal = (user) => setUserToDelete(user);
  const closeDeleteModal = () => setUserToDelete(null);

  const confirmDelete = () => {
    if (userToDelete) {
      setUsers(users.filter((u) => u.id !== userToDelete.id));
      toast.success(`User ${userToDelete.name} deleted successfully`);
      closeDeleteModal();
    }
  };

  // Edit modal handlers
  const openEditModal = (user) => {
    setEditingUser(user);
    setEditForm({ name: user.name, email: user.email, role: user.role });
  };
  const closeEditModal = () => {
    setEditingUser(null);
    setEditForm({ name: '', email: '', role: '' });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const saveEdit = () => {
    // Basic validation
    if (!editForm.name.trim() || !editForm.email.trim() || !editForm.role) {
      toast.error('All fields are required');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(editForm.email)) {
      toast.error('Invalid email format');
      return;
    }

    setUsers(
      users.map((u) =>
        u.id === editingUser.id ? { ...u, ...editForm } : u
      )
    );
    toast.success('User updated successfully');
    closeEditModal();
  };

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold text-white mb-6 md:mb-8">User Management</h1>

      {/* Users Table */}
      <div className="bg-gray-800 rounded-xl overflow-hidden">
        <table className="w-full text-white">
          <thead className="bg-gray-700">
            <tr>
              <th className="px-2 md:px-6 py-3 text-left text-xs md:text-base">Name</th>
              <th className="px-2 md:px-6 py-3 text-left text-xs md:text-base">Email</th>
              <th className="px-2 md:px-6 py-3 text-left text-xs md:text-base">Role</th>
              <th className="px-2 md:px-6 py-3 text-left text-xs md:text-base">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-gray-700">
                <td className="px-2 md:px-6 py-3 md:py-4 text-xs md:text-base break-words max-w-[100px] md:max-w-none">
                  {user.name}
                </td>
                <td className="px-2 md:px-6 py-3 md:py-4 text-xs md:text-base break-words max-w-[120px] md:max-w-none">
                  {user.email}
                </td>
                <td className="px-2 md:px-6 py-3 md:py-4 text-xs md:text-base capitalize break-words max-w-[70px] md:max-w-none">
                  {user.role}
                </td>
                <td className="px-2 md:px-6 py-3 md:py-4">
                  <div className="flex flex-col gap-1">
                    <button
                      onClick={() => openEditModal(user)}
                      className="text-blue-400 hover:text-blue-300 text-xs md:text-sm"
                      title="Edit user"
                    >
                      <FiEdit2 />
                    </button>
                    <button
                      onClick={() => openDeleteModal(user)}
                      className="text-red-400 hover:text-red-300 text-xs md:text-sm"
                      title="Delete user"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Delete Confirmation Modal */}
      {userToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={closeDeleteModal}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"></div>
          <div
            className="relative bg-gray-800 rounded-lg max-w-md w-full p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeDeleteModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <FiX size={24} />
            </button>
            <h2 className="text-xl font-bold text-white mb-4">Confirm Delete</h2>
            <p className="text-gray-300 mb-6">
              Are you sure you want to delete user <span className="font-semibold">{userToDelete.name}</span>? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={closeDeleteModal}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded-lg transition"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {editingUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={closeEditModal}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"></div>
          <div
            className="relative bg-gray-800 rounded-lg max-w-md w-full p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeEditModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <FiX size={24} />
            </button>
            <h2 className="text-xl font-bold text-white mb-4">Edit User</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-400 mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  value={editForm.name}
                  onChange={handleEditChange}
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-[#DF6853]"
                />
              </div>
              <div>
                <label className="block text-gray-400 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={editForm.email}
                  onChange={handleEditChange}
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-[#DF6853]"
                />
              </div>
              <div>
                <label className="block text-gray-400 mb-1">Role</label>
                <select
                  name="role"
                  value={editForm.role}
                  onChange={handleEditChange}
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-[#DF6853] cursor-pointer"
                >
                  <option value="">Select role</option>
                  <option value="user">User</option>
                  <option value="chef">Chef</option>
                  {/* Optionally add admin, but be careful */}
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={closeEditModal}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded-lg transition"
              >
                Cancel
              </button>
              <button
                onClick={saveEdit}
                className="px-4 py-2 bg-[#DF6853] hover:bg-[#b75d49] text-white rounded-lg transition"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;