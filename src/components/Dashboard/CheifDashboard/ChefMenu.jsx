// components/Dashboard/ChefDashboard/ChefMenu.jsx
import React, { useState } from 'react';
import { FiEdit2, FiTrash2, FiPlus, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

const ChefMenu = () => {
  const [dishes, setDishes] = useState([
    { id: 1, name: 'Pasta Carbonara', price: 12.99, category: 'Pasta', image: null },
    { id: 2, name: 'Margherita Pizza', price: 10.99, category: 'Pizza', image: null },
  ]);
  const [showModal, setShowModal] = useState(false);
  const [editingDish, setEditingDish] = useState(null);
  const [formData, setFormData] = useState({ name: '', price: '', category: '', image: null });
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, dishId: null, dishName: '' });

  // Add/Edit modal handlers
  const handleOpenModal = (dish = null) => {
    if (dish) {
      setEditingDish(dish);
      setFormData(dish);
    } else {
      setEditingDish(null);
      setFormData({ name: '', price: '', category: '', image: null });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingDish(null);
  };

  const handleSave = () => {
    // Basic validation
    if (!formData.name.trim() || !formData.category.trim() || !formData.price) {
      toast.error('All fields are required');
      return;
    }

    if (editingDish) {
      setDishes(dishes.map(d => d.id === editingDish.id ? { ...formData, id: d.id } : d));
      toast.success('Dish updated successfully');
    } else {
      setDishes([...dishes, { ...formData, id: Date.now() }]);
      toast.success('Dish added successfully');
    }
    handleCloseModal();
  };

  // Delete modal handlers
  const openDeleteModal = (id, name) => {
    setDeleteModal({ isOpen: true, dishId: id, dishName: name });
  };

  const closeDeleteModal = () => {
    setDeleteModal({ isOpen: false, dishId: null, dishName: '' });
  };

  const confirmDelete = () => {
    setDishes(dishes.filter(d => d.id !== deleteModal.dishId));
    toast.success('Dish deleted successfully');
    closeDeleteModal();
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-8 gap-4">
        <h1 className="text-2xl md:text-3xl font-bold text-white">Menu Management</h1>
        <button
          onClick={() => handleOpenModal()}
          className="bg-[#DF6853] hover:bg-[#b75d49] cursor-pointer text-white px-4 py-2 rounded flex items-center justify-center w-full sm:w-auto"
        >
          <FiPlus className="mr-2" /> Add Dish
        </button>
      </div>

      <div className="bg-gray-800 rounded-xl overflow-hidden">
        <table className="w-full text-white">
          <thead className="bg-gray-700">
            <tr>
              <th className="px-6 py-3 text-left">Name</th>
              <th className="px-6 py-3 text-left">Category</th>
              <th className="px-6 py-3 text-left">Price</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {dishes.map(dish => (
              <tr key={dish.id} className="border-b border-gray-700">
                <td className="px-6 py-4">{dish.name}</td>
                <td className="px-6 py-4">{dish.category}</td>
                <td className="px-6 py-4">${dish.price}</td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => handleOpenModal(dish)}
                    className="text-blue-400 hover:text-blue-300 mr-3"
                    title="Edit dish"
                  >
                    <FiEdit2 />
                  </button>
                  <button
                    onClick={() => openDeleteModal(dish.id, dish.name)}
                    className="text-red-400 hover:text-red-300"
                    title="Delete dish"
                  >
                    <FiTrash2 />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={handleCloseModal}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"></div>
          <div
            className="relative bg-gray-800 p-6 rounded-xl w-full max-w-md shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <FiX size={24} />
            </button>
            <h2 className="text-xl font-bold text-white mb-4">{editingDish ? 'Edit Dish' : 'Add Dish'}</h2>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Dish Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-[#DF6853]"
              />
              <input
                type="text"
                placeholder="Category"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-[#DF6853]"
              />
              <input
                type="number"
                placeholder="Price"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-[#DF6853]"
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFormData({ ...formData, image: e.target.files[0] })}
                className="text-white file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-gray-600 file:text-white hover:file:bg-gray-500"
              />
              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={handleCloseModal}
                  className="px-4 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-[#DF6853] hover:bg-[#b75d49] text-white rounded-lg transition"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModal.isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={closeDeleteModal}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"></div>
          <div
            className="relative bg-gray-800 p-6 rounded-lg max-w-md w-full shadow-xl"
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
              Are you sure you want to delete <span className="font-semibold">{deleteModal.dishName}</span>? This action cannot be undone.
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
    </div>
  );
};

export default ChefMenu;