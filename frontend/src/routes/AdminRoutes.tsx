import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../components/auth/Login';
import ProtectedRoute from './ProtectedRoute';
import DashboardLayout from '../components/DashboardLayout';
import { isAdminLoggedIn } from '../utils/auth.util';

const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="/admin-login" element={<Login />} />

      <Route
        path="/dashboard/*"
        element={
          <ProtectedRoute checkAuth={isAdminLoggedIn} redirectPath="/">
            <DashboardLayout />
          </ProtectedRoute>
        }
      />

      {/* Redirect unknown admin routes */}
      <Route path="*" element={<Navigate to="/admin-login" replace />} />
    </Routes>
  );
};

export default AdminRoutes;
