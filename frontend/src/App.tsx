import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import { useEffect } from 'react';
import Login from './components/Login'; // Admin login
import UserLogin from './components/UserLogin'; // User login
import DashboardLayout from './components/DashboardLayout'; // Admin dashboard
import UserDashboard from './components/UserDashboard'; // User dashboard
import './index.css';

// 🔐 Admin authentication check
const isAdminLoggedIn = () => localStorage.getItem('loggedIn') === 'true';

// 🔐 User authentication check
const isUserLoggedIn = () => localStorage.getItem('userLoggedIn') === 'true';

// 🛡️ Admin protected route wrapper
const AdminProtectedRoute = ({ children }: { children: JSX.Element }) => {
  return isAdminLoggedIn() ? children : <Navigate to="/" replace />;
};

// 🛡️ User protected route wrapper
const UserProtectedRoute = ({ children }: { children: JSX.Element }) => {
  return isUserLoggedIn() ? children : <Navigate to="/userlogin" replace />;
};

function App() {
  // Apply dark mode based on localStorage
  useEffect(() => {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    const root = window.document.documentElement;
    const body = window.document.body;

    if (isDarkMode) {
      root.classList.add('dark');
      body.classList.add('dark');
      body.style.backgroundColor = '#111827';
    } else {
      root.classList.remove('dark');
      body.classList.remove('dark');
      body.style.backgroundColor = 'white';
    }
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <Router>
        <Routes>
          {/* 🔵 ADMIN ROUTES */}
          {/* Admin login page (default) */}
          <Route path="/" element={<Login />} />

          {/* Alternative admin login route */}
          <Route path="/admin" element={<Login />} />
          <Route path="/admin-login" element={<Login />} />

          {/* Admin dashboard (protected) */}
          <Route
            path="/dashboard/*"
            element={
              <AdminProtectedRoute>
                <DashboardLayout />
              </AdminProtectedRoute>
            }
          />

          {/* 🟢 USER ROUTES */}
          {/* User login pages (multiple route variations) */}
          <Route path="/userlogin" element={<UserLogin />} />
          <Route path="/user-login" element={<UserLogin />} />
          <Route path="/login" element={<UserLogin />} />

          {/* User dashboard (protected) */}
          <Route
            path="/user-dashboard"
            element={
              <UserProtectedRoute>
                <UserDashboard />
              </UserProtectedRoute>
            }
          />

          {/* 🔄 REDIRECT ROUTES */}
          {/* Redirect any unknown routes to appropriate login */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
