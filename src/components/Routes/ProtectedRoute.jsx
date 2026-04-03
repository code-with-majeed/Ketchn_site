import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, requiredRole }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="text-white text-center mt-10">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/signin" replace />;
  }

  // Ensure the user has a role
  if (!user.role) {
    console.error('User object missing role');
    return <Navigate to="/" replace />;
  }

  // If a specific role is required, check it
  if (requiredRole) {
    const allowedRoles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
    if (!allowedRoles.includes(user.role)) {
      return <Navigate to="/" replace />; // or an "unauthorized" page
    }
  }

  return children;
};

export default ProtectedRoute;