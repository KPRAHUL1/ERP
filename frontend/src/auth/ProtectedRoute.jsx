import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children, requiredRole = null }) => {
  const token = localStorage.getItem('token');
  const userRole = localStorage.getItem('role');
  const location = useLocation();

  // Check if user is authenticated (simulated token check)
  if (!token || token !== 'roriri-erp-solutions') {
    // Clear invalid token from localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    // Redirect to sign-in page, preserving the intended destination
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }

  // Check if the user has a valid role
  const validRoles = ['admin', 'user', 'employee', 'superAdmin', 'student', 'intern'];
  if (!userRole || !validRoles.includes(userRole)) {
    // If the role is invalid, clear credentials and redirect to sign-in
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }

  // Check for role-based authorization if a role is required for the route
  if (requiredRole && requiredRole !== userRole) {
    // Redirect to an unauthorized page if role doesn't match
    return <Navigate to="/unauthorized" state={{ from: location }} replace />;
  }

  // If all checks pass, render the child components (the protected page)
  return children;
};

export default ProtectedRoute;