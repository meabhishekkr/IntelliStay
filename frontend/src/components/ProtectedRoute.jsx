// frontend/src/components/ProtectedRoute.jsx

import { Navigate } from 'react-router-dom';

// This ProtectedRoute will only allow admins to access specific pages
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');

  if (!token) {
    return <Navigate to="/login" />;
  }

  const decodedToken = JSON.parse(atob(token.split('.')[1])); // Decode JWT token
  const isAdmin = decodedToken.role === 'admin'; // Check if the role is 'admin'

  if (!isAdmin) {
    return <Navigate to="/" />; // Redirect non-admin users to the home page
  }

  return children; // If the user is admin, render the protected route (children)
};

export default ProtectedRoute;
