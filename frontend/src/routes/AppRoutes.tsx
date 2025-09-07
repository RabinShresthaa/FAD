import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
} from 'react-router-dom';
import Login from '../components/auth/Login';
import DashboardLayout from '../components/DashboardLayout';
import UserDashboard from '../components/UserDashboard';
import { isAdminLoggedIn, isUserLoggedIn } from '../utils/auth.util';
import ProtectedRoute from './ProtectedRoute';

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route
          path="/dashboard"
          element={
            // <ProtectedRoute checkAuth={isAdminLoggedIn} redirectPath="/">
            <DashboardLayout />
            // </ProtectedRoute>
          }
        />

        <Route
          path="/user-dashboard"
          element={
            // <ProtectedRoute checkAuth={isUserLoggedIn} redirectPath="/">
            <UserDashboard />
            // </ProtectedRoute>
          }
        />

        <Route path="/" element={<Login />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
