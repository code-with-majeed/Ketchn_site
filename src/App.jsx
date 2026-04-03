// src/App.js
import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './components/context/AuthContext';
import { CartProvider } from './components/context/CartContext';
import Nav from './components/Navbar/Nav';
import Footer from './components/Footer/Footer';
import Home from './components/Homepage/Index';
import SignIn from './components/Auth/Signin';
import SignUp from './components/Auth/Signup';
import ScrollToTop from './components/ScrollToTop';
import ProtectedRoute from './components/Routes/ProtectedRoute';

// Admin imports
import AdminLayout from './components/Dashboard/AdminDashboard/Layout';
import Overview from './components/Dashboard/AdminDashboard/Overview';
import UserManagement from './components/Dashboard/AdminDashboard/UserManagement';
import ChefManagement from './components/Dashboard/AdminDashboard/ChefManagement';
import BookingManagement from './components/Dashboard/AdminDashboard/BookingManagement';
import InvitationManagement from './components/Dashboard/AdminDashboard/InvitationManagement';
import ReportsAnalytics from './components/Dashboard/AdminDashboard/ReportsAnalytics';
import Notifications from './components/Dashboard/AdminDashboard/Notifications';
import Settings from './components/Dashboard/AdminDashboard/Settings';
import AdminProfile from './components/Dashboard/AdminDashboard/AdminProfile';

// Chef imports
import ChefLayout from './components/Dashboard/CheifDashboard/ChefLayout';
import ChefOverview from './components/Dashboard/CheifDashboard/ChefOverview';
import ChefProfile from './components/Dashboard/CheifDashboard/ChefProfile';
import ChefMenu from './components/Dashboard/CheifDashboard/ChefMenu';
import ChefBookings from './components/Dashboard/CheifDashboard/ChefBookings';
import ChefInvitations from './components/Dashboard/CheifDashboard/ChefInvitations';
import ChefEarnings from './components/Dashboard/CheifDashboard/ChefEarnings';
import ChefReviews from './components/Dashboard/CheifDashboard/ChefReviews';
import ChefNotifications from './components/Dashboard/CheifDashboard/ChefNotifications';
import ChefSettings from './components/Dashboard/CheifDashboard/ChefSettings';

// User imports
import UserLayout from './components/Dashboard/UserDashboard/UserLayout';
import UserOverview from './components/Dashboard/UserDashboard/Overview';
import ChefBrowsing from './components/Dashboard/UserDashboard/ChefBrowsing';
import UserBookingManagement from './components/Dashboard/UserDashboard/BookingManagement';
import UserInvitationManagement from './components/Dashboard/UserDashboard/InvitationManagement';
import Favorites from './components/Dashboard/UserDashboard/Favorites';
import ReviewsRatings from './components/Dashboard/UserDashboard/ReviewsRatings';
import UserNotifications from './components/Dashboard/UserDashboard/Notifications';
import UserProfile from './components/Dashboard/UserDashboard/Profile';
import PaymentHistory from './components/Dashboard/UserDashboard/PaymentHistory';
import UserSettings from './components/Dashboard/UserDashboard/Settings';
import Menu from './components/Dashboard/UserDashboard/Menu';
import Cart from './components/Dashboard/UserDashboard/Cart';
import Orders from './components/Dashboard/UserDashboard/Orders';

// Rider imports
import RiderLayout from './components/Dashboard/RiderDashboard/RiderLayout';
import RiderOverview from './components/Dashboard/RiderDashboard/Overview';
import ActiveDeliveries from './components/Dashboard/RiderDashboard/ActiveDeliveries';
import AssignedOrders from './components/Dashboard/RiderDashboard/AssignedOrders';
import DeliveryHistory from './components/Dashboard/RiderDashboard/DeliveryHistory';
import EarningsSummary from './components/Dashboard/RiderDashboard/EarningsSummary';
import RiderProfile from './components/Dashboard/RiderDashboard/Profile';
import RiderNotifications from './components/Dashboard/RiderDashboard/Notifications';

const App = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const isChefRoute = location.pathname.startsWith('/chef');
  const isUserRoute = location.pathname.startsWith('/user');
  const isRiderRoute = location.pathname.startsWith('/rider');

  return (
    <AuthProvider>
      <CartProvider>
        <ScrollToTop />
        <Toaster position="top-right" />
        {!isAdminRoute && !isChefRoute && !isUserRoute && !isRiderRoute && <Nav />}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />

          {/* Admin routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<Overview />} />
            <Route path="users" element={<UserManagement />} />
            <Route path="chefs" element={<ChefManagement />} />
            <Route path="bookings" element={<BookingManagement />} />
            <Route path="invitations" element={<InvitationManagement />} />
            <Route path="reports" element={<ReportsAnalytics />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="settings" element={<Settings />} />
            <Route path="profile" element={<AdminProfile />} />
          </Route>

          {/* Chef routes */}
          <Route
            path="/chef"
            element={
              <ProtectedRoute requiredRole="chef">
                <ChefLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<ChefOverview />} />
            <Route path="profile" element={<ChefProfile />} />
            <Route path="menu" element={<ChefMenu />} />
            <Route path="bookings" element={<ChefBookings />} />
            <Route path="invitations" element={<ChefInvitations />} />
            <Route path="earnings" element={<ChefEarnings />} />
            <Route path="reviews" element={<ChefReviews />} />
            <Route path="notifications" element={<ChefNotifications />} />
            <Route path="settings" element={<ChefSettings />} />
          </Route>

          {/* User routes */}
          <Route
            path="/user"
            element={
              <ProtectedRoute requiredRole="user">
                <UserLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<UserOverview />} />
            <Route path="menu" element={<Menu />} />
            <Route path="cart" element={<Cart />} />
            <Route path="orders" element={<Orders />} />
            <Route path="chefs" element={<ChefBrowsing />} />
            <Route path="bookings" element={<UserBookingManagement />} />
            <Route path="invitations" element={<UserInvitationManagement />} />
            <Route path="favorites" element={<Favorites />} />
            <Route path="reviews" element={<ReviewsRatings />} />
            <Route path="notifications" element={<UserNotifications />} />
            <Route path="profile" element={<UserProfile />} />
            <Route path="payments" element={<PaymentHistory />} />
            <Route path="settings" element={<UserSettings />} />
          </Route>

          {/* Rider routes */}
          <Route
            path="/rider"
            element={
              <ProtectedRoute requiredRole="rider">
                <RiderLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<RiderOverview />} />
            <Route path="active-deliveries" element={<ActiveDeliveries />} />
            <Route path="assigned-orders" element={<AssignedOrders />} />
            <Route path="history" element={<DeliveryHistory />} />
            <Route path="earnings" element={<EarningsSummary />} />
            <Route path="profile" element={<RiderProfile />} />
            <Route path="notifications" element={<RiderNotifications />} />
          </Route>
        </Routes>
        {!isAdminRoute && !isChefRoute && !isUserRoute && !isRiderRoute && <Footer />}
      </CartProvider>
    </AuthProvider>
  );
};

export default App;