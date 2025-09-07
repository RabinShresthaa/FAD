import { Routes, Route, Navigate } from 'react-router-dom';
import { isUserLoggedIn } from '../utils/auth.util';
import UserDashboard from '../components/UserDashboard';
import ProtectedRoute from './ProtectedRoute';
import UserLogin from '../components/UserLogin';

const UserRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<UserLogin />} />

      <Route
        path="/user-dashboard"
        element={
          <ProtectedRoute checkAuth={isUserLoggedIn} redirectPath="/userlogin">
            <UserDashboard />
          </ProtectedRoute>
        }
      />

      {/* Redirect unknown user routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default UserRoutes;
