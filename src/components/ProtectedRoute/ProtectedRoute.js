import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/**
 * ProtectedRoute component for role-based access control
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Child components to render
 * @param {string[]} props.roles - Array of allowed roles (e.g., ['ROLE_USER', 'ROLE_ADMIN'])
 * @param {string} props.redirectTo - Path to redirect if not authorized (default: '/login')
 */
const ProtectedRoute = ({
  children,
  roles = [],
  redirectTo = '/login'
}) => {
  const { isAuthenticated, loading, user, hasRole } = useAuth();
  const location = useLocation();

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '200px' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  // Check role-based access if roles are specified
  if (roles.length > 0) {
    const hasRequiredRole = roles.some(role => hasRole(role));

    if (!hasRequiredRole) {
      // User is authenticated but doesn't have required role
      return (
        <div className="container mt-5">
          <div className="alert alert-danger" role="alert">
            <h4 className="alert-heading">Access Denied</h4>
            <p>You don't have permission to access this page.</p>
            <hr />
            <p className="mb-0">
              Please contact an administrator if you believe this is an error.
            </p>
          </div>
        </div>
      );
    }
  }

  // Render children if all checks pass
  return children;
};

/**
 * AdminRoute - Only allows ROLE_ADMIN users
 */
export const AdminRoute = ({ children }) => {
  return (
    <ProtectedRoute roles={['ROLE_ADMIN']}>
      {children}
    </ProtectedRoute>
  );
};

/**
 * UserRoute - Allows both ROLE_USER and ROLE_ADMIN users
 */
export const UserRoute = ({ children }) => {
  return (
    <ProtectedRoute roles={['ROLE_USER', 'ROLE_ADMIN']}>
      {children}
    </ProtectedRoute>
  );
};

export default ProtectedRoute;
