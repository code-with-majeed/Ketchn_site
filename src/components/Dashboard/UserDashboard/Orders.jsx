// src/components/Dashboard/UserDashboard/Orders.jsx
import React from 'react';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { FiPackage, FiClock, FiCheckCircle, FiTruck, FiXCircle } from 'react-icons/fi';

const statusIcons = {
  pending: <FiClock className="text-yellow-400" />,
  confirmed: <FiCheckCircle className="text-blue-400" />,
  preparing: <FiPackage className="text-orange-400" />,
  'out-for-delivery': <FiTruck className="text-purple-400" />,
  delivered: <FiCheckCircle className="text-green-400" />,
  cancelled: <FiXCircle className="text-red-400" />,
};

const statusColors = {
  pending: 'bg-yellow-600',
  confirmed: 'bg-blue-600',
  preparing: 'bg-orange-600',
  'out-for-delivery': 'bg-purple-600',
  delivered: 'bg-green-600',
  cancelled: 'bg-red-600',
};

const Orders = () => {
  const { orders } = useCart();
  const navigate = useNavigate();

  if (orders.length === 0) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-semibold mb-4">No orders yet</h2>
        <p className="text-gray-400 mb-6">Start by ordering some delicious food!</p>
        <button
          onClick={() => navigate('/user/menu')}
          className="bg-[#DF6853] hover:bg-[#b75d49] text-white px-6 py-3 rounded-lg"
        >
          Browse Menu
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>
      <div className="space-y-4">
        {orders.map(order => (
          <div key={order.id} className="bg-gray-800 p-4 rounded-lg">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {statusIcons[order.status] || <FiPackage />}
                <div>
                  <p className="font-semibold">Order #{order.id}</p>
                  <p className="text-sm text-gray-400">
                    {new Date(order.date).toLocaleDateString()} at {new Date(order.date).toLocaleTimeString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className={`px-3 py-1 rounded-full text-xs ${statusColors[order.status]}`}>
                  {order.status.replace('-', ' ')}
                </span>
                <span className="font-bold text-[#DF6853]">${order.total.toFixed(2)}</span>
              </div>
            </div>

            {/* Order items */}
            <div className="mt-3 pl-10 border-t border-gray-700 pt-3">
              {order.items.map(item => (
                <div key={item.id} className="flex justify-between text-sm text-gray-300">
                  <span>{item.quantity}x {item.name}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="flex justify-between text-sm mt-2 text-gray-400">
                <span>Payment: {order.paymentMethod === 'online' ? 'Online' : 'Cash on Delivery'}</span>
                <span className={order.paymentStatus === 'paid' ? 'text-green-400' : 'text-yellow-400'}>
                  {order.paymentStatus}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;