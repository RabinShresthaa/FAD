// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Navigate,
// } from 'react-router-dom';
// import Login from './components/Login';
// import DashboardLayout from './components/DashboardLayout'; // We'll create this
// import './index.css'; // if you have styles

// // Protect routes using localStorage flag
// const isLoggedIn = () => localStorage.getItem('loggedIn') === 'true';

// const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
//   return isLoggedIn() ? children : <Navigate to="/" />;
// };

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Login />} />
//         <Route
//           path="/dashboard/*"
//           element={
//             <ProtectedRoute>
//               <DashboardLayout />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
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
  return (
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
  );
}

export default App;
