// src/components/Dashboard/RiderDashboard/DeliveryCard.js
import React from 'react';
import StatusBadge from './StatusBadge';
import { FiMapPin, FiClock, FiPackage } from 'react-icons/fi';

const DeliveryCard = ({ order, onAccept, onReject, onMarkPicked, onMarkDelivered, showActions }) => {
  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-4 mb-4 border border-gray-700 hover:shadow-xl transition">
      <div className="flex flex-col md:flex-row justify-between items-start gap-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <FiPackage className="text-[#DF6853]" />
            <span className="font-bold text-white">Order #{order.id}</span>
            <StatusBadge status={order.status} />
          </div>
          <div className="text-gray-300 text-sm mb-1 flex items-center gap-1">
            <FiMapPin className="text-[#DF6853]" />
            <span>{order.customerAddress}</span>
          </div>
          <div className="text-gray-300 text-sm flex items-center gap-1">
            <FiClock className="text-[#DF6853]" />
            <span>Est. delivery: {order.estimatedTime}</span>
          </div>
          <div className="mt-2 text-gray-400 text-sm">
            Customer: {order.customerName} | Phone: {order.customerPhone}
          </div>
          <div className="mt-1 text-gray-400 text-sm">
            Items: {order.items.map(item => `${item.quantity}x ${item.name}`).join(', ')}
          </div>
        </div>
        {showActions && (
          <div className="flex flex-wrap gap-2 mt-3 md:mt-0">
            {order.status === 'pending' && (
              <>
                <button
                  onClick={() => onAccept(order.id)}
                  className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-sm"
                >
                  Accept
                </button>
                <button
                  onClick={() => onReject(order.id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md text-sm"
                >
                  Reject
                </button>
              </>
            )}
            {order.status === 'picked' && (
              <button
                onClick={() => onMarkDelivered(order.id)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md text-sm"
              >
                Mark as Delivered
              </button>
            )}
            {order.status === 'on the way' && (
              <button
                onClick={() => onMarkPicked(order.id)}
                className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded-md text-sm"
              >
                Mark as Picked
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DeliveryCard;