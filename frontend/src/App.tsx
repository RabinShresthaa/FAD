import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import { useEffect } from 'react';
import Login from './components/Login'; // Admin login
import UserLogin from './components/UserLogin'; // ✅ New component for user login
import DashboardLayout from './components/DashboardLayout';
import UserDashboard from './components/UserDashboard';
import './index.css';

// 🔐 Admin auth check
const isLoggedIn = () => localStorage.getItem('loggedIn') === 'true';

// 🔐 User auth check
const isUserLoggedIn = () => localStorage.getItem('userLoggedIn') === 'true';

// Wrapper for admin protection
const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  return isLoggedIn() ? children : <Navigate to="/" />;
};

// Wrapper for user protection
const UserProtectedRoute = ({ children }: { children: JSX.Element }) => {
  return isUserLoggedIn() ? children : <Navigate to="/user-login" />;
};

function App() {
  // Apply dark mode to html and body based on localStorage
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
          {/* Admin login */}
          <Route path="/" element={<Login />} />

          {/* User login */}
          <Route path="/user-login" element={<UserLogin />} />

          {/* Admin dashboard (protected) */}
          <Route
            path="/dashboard/*"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          />

          {/* User dashboard (protected) */}
          <Route
            path="/user"
            element={
              <UserProtectedRoute>
                <UserDashboard />
              </UserProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
