import { BrowserRouter as Router } from 'react-router-dom';
import AdminRoutes from './AdminRoutes';
import UserRoutes from './UserRoutes';

const AppRoutes = () => {
  return (
    <Router>
      <AdminRoutes />
      <UserRoutes />
    </Router>
  );
};

export default AppRoutes;
