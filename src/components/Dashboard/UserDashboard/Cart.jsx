// src/components/Dashboard/UserDashboard/Cart.jsx
import React, { useState } from 'react';
import { FiTrash2, FiPlus, FiMinus, FiCreditCard, FiDollarSign } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, clearCart, placeOrder } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;
    placeOrder(paymentMethod);
    navigate('/user/orders');
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
        <p className="text-gray-400 mb-6">Browse our menu and add some delicious items!</p>
        <button
          onClick={() => navigate('/user/menu')}
          className="bg-[#DF6853] cursor-pointer hover:bg-[#b75d49] text-white px-6 py-3 rounded-lg"
        >
          Go to Menu
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Cart Items */}
        <div className="lg:w-2/3 space-y-4">
          {cart.map(item => (
            <div key={item.id} className="bg-gray-800 p-4 rounded-lg flex items-center gap-4">
              <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
              <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-gray-400 text-sm">by {item.chefName}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-[#DF6853] font-bold">${item.price.toFixed(2)}</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-1 bg-gray-700 rounded hover:bg-gray-600"
                    >
                      <FiMinus />
                    </button>
                    <span className="w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-1 bg-gray-700 rounded hover:bg-gray-600"
                    >
                      <FiPlus />
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-1 ml-2 text-red-400 hover:text-red-300"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div className="flex justify-end">
            <button
              onClick={clearCart}
              className="text-red-400 hover:text-red-300 text-sm flex items-center gap-1"
            >
              <FiTrash2 /> Clear Cart
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:w-1/3">
          <div className="bg-gray-800 p-6 rounded-lg sticky top-4">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
            <div className="space-y-2 text-gray-300">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (10%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-700 my-2 pt-2 flex justify-between font-bold text-white">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-gray-400 mb-2">Payment Method</label>
              <div className="space-y-2">
                <label className="flex items-center gap-2 p-2 bg-gray-700 rounded cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="online"
                    checked={paymentMethod === 'online'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="text-[#DF6853]"
                  />
                  <FiCreditCard className="text-gray-300" />
                  <span>Online Payment</span>
                </label>
                <label className="flex items-center gap-2 p-2 bg-gray-700 rounded cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="text-[#DF6853]"
                  />
                  <FiDollarSign className="text-gray-300" />
                  <span>Cash on Delivery</span>
                </label>
              </div>
            </div>

            <button
              onClick={handlePlaceOrder}
              className="mt-6 w-full bg-[#DF6853] hover:bg-[#b75d49] text-white py-3 rounded-lg font-semibold transition"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;