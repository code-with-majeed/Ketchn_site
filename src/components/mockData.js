// src/data/mockData.js

// ✅ IMPORT IMAGES HERE (CORRECT WAY)
import pizza from '../assets/pizza.jpg';
import pasta from '../assets/pasta.jpg';
import russian from '../assets/russian.jpg';
import soup from '../assets/soup.svg';
import burgers from '../assets/burgers.jpg';
import burger from '../assets/burger.png';

// ==================== CHEF & MENU DATA (Existing) ====================
export const chefs = [
  { id: 1, name: 'Chef John', cuisine: 'Italian', avatar: 'https://via.placeholder.com/50' },
  { id: 2, name: 'Chef Maria', cuisine: 'Mexican', avatar: 'https://via.placeholder.com/50' },
  { id: 3, name: 'Chef Lee', cuisine: 'Asian', avatar: 'https://via.placeholder.com/50' },
];

export const menuItems = [
  {
    id: 1,
    name: 'Margherita Pizza',
    description: 'Classic tomato sauce, mozzarella, fresh basil',
    price: 12.99,
    image: pizza,
    chefId: 1,
    chefName: 'Chef John',
  },
  {
    id: 2,
    name: 'Tacos al Pastor',
    description: 'Marinated pork, pineapple, cilantro, onion',
    price: 9.99,
    image: pasta,
    chefId: 2,
    chefName: 'Chef Maria',
  },
  {
    id: 3,
    name: 'Pad Thai',
    description: 'Rice noodles, tofu, peanuts, bean sprouts',
    price: 11.99,
    image: russian,
    chefId: 3,
    chefName: 'Chef Lee',
  },
  {
    id: 4,
    name: 'Spaghetti Carbonara',
    description: 'Egg, cheese, pancetta, black pepper',
    price: 13.99,
    image: soup,
    chefId: 1,
    chefName: 'Chef John',
  },
  {
    id: 5,
    name: 'Chicken Quesadilla',
    description: 'Grilled chicken, cheese, peppers, served with salsa',
    price: 10.99,
    image: burgers,
    chefId: 2,
    chefName: 'Chef Maria',
  },
  {
    id: 6,
    name: 'Sushi Roll',
    description: 'Crab, avocado, cucumber, sesame',
    price: 14.99,
    image: burger,
    chefId: 3,
    chefName: 'Chef Lee',
  },
];

// ==================== RIDER DASHBOARD MOCK DATA ====================

/**
 * Get active deliveries (pending, picked, on the way)
 */
export const getActiveDeliveries = () => [
  {
    id: 101,
    status: 'pending',
    customerName: 'John Doe',
    customerPhone: '123-456-7890',
    customerAddress: '123 Main St, City',
    items: [
      { name: 'Margherita Pizza', quantity: 2 },
      { name: 'Spaghetti Carbonara', quantity: 1 },
    ],
    estimatedTime: '30 min',
    earnings: 5.00,
    pickupCoordinates: [51.505, -0.09], // Example coordinates (London)
    deliveryCoordinates: [51.51, -0.1],
  },
  {
    id: 102,
    status: 'picked',
    customerName: 'Jane Smith',
    customerPhone: '987-654-3210',
    customerAddress: '456 Oak Ave, City',
    items: [{ name: 'Tacos al Pastor', quantity: 3 }],
    estimatedTime: '15 min',
    earnings: 4.50,
    pickupCoordinates: [51.51, -0.1],
    deliveryCoordinates: [51.52, -0.12],
  },
  {
    id: 103,
    status: 'on the way',
    customerName: 'Alice Brown',
    customerPhone: '444-555-6666',
    customerAddress: '789 Pine St, City',
    items: [{ name: 'Pad Thai', quantity: 1 }],
    estimatedTime: '10 min',
    earnings: 3.75,
    pickupCoordinates: [51.52, -0.12],
    deliveryCoordinates: [51.53, -0.13],
  },
];

/**
 * Get assigned orders (pending)
 */
export const getAssignedOrders = () => [
  {
    id: 201,
    status: 'pending',
    customerName: 'Bob Johnson',
    customerPhone: '555-123-4567',
    customerAddress: '321 Elm St, City',
    items: [{ name: 'Sushi Roll', quantity: 2 }, { name: 'Pad Thai', quantity: 1 }],
    estimatedTime: '45 min',
    earnings: 7.00,
  },
  {
    id: 202,
    status: 'pending',
    customerName: 'Charlie Wilson',
    customerPhone: '777-888-9999',
    customerAddress: '654 Maple Dr, City',
    items: [{ name: 'Chicken Quesadilla', quantity: 2 }],
    estimatedTime: '25 min',
    earnings: 5.50,
  },
];

/**
 * Get delivery history (delivered)
 */
export const getDeliveryHistory = () => [
  {
    id: 301,
    status: 'delivered',
    customerName: 'David Lee',
    customerPhone: '111-222-3333',
    customerAddress: '987 Birch Ln, City',
    items: [{ name: 'Margherita Pizza', quantity: 1 }],
    estimatedTime: '20 min',
    earnings: 6.00,
    deliveredAt: '2024-01-15T14:30:00Z',
  },
  {
    id: 302,
    status: 'delivered',
    customerName: 'Emma Watson',
    customerPhone: '222-333-4444',
    customerAddress: '123 Cedar Rd, City',
    items: [{ name: 'Spaghetti Carbonara', quantity: 1 }, { name: 'Tacos al Pastor', quantity: 2 }],
    estimatedTime: '35 min',
    earnings: 8.50,
    deliveredAt: '2024-01-15T12:15:00Z',
  },
  {
    id: 303,
    status: 'delivered',
    customerName: 'Frank Miller',
    customerPhone: '333-444-5555',
    customerAddress: '456 Walnut St, City',
    items: [{ name: 'Sushi Roll', quantity: 3 }],
    estimatedTime: '40 min',
    earnings: 12.00,
    deliveredAt: '2024-01-14T19:45:00Z',
  },
];

/**
 * Get recent deliveries (last 3 delivered orders)
 */
export const getRecentDeliveries = () => getDeliveryHistory().slice(0, 3);

/**
 * Get earnings summary
 */
export const getEarnings = () => ({
  total: 1250.75,
  weekly: 320.50,
  monthly: 1250.75,
  daily: 45.25,
});

/**
 * Get notifications for rider
 */
export const getNotifications = () => [
  {
    id: 1001,
    message: 'New order #201 assigned to you. Accept or reject now.',
    time: '5 min ago',
    read: false,
  },
  {
    id: 1002,
    message: 'Delivery #301 completed successfully. You earned $6.00.',
    time: '1 hour ago',
    read: true,
  },
  {
    id: 1003,
    message: 'Reminder: Your rating is 4.8 stars. Keep up the good work!',
    time: '2 hours ago',
    read: false,
  },
];

/**
 * Mark a notification as read
 */
export const markAsRead = (id) => {
  // In a real app, you'd call an API. Here we just simulate.
  console.log(`Mark notification ${id} as read`);
};