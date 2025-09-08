import { useAuth } from '../contexts/AuthContext';

export const useRoleCheck = () => {
  const { user } = useAuth();
  console.log(user);

  const isAdminLoggedIn = () => user?.role === 'admin';
  const isUserLoggedIn = () => user?.role === 'user';

  return { isAdminLoggedIn, isUserLoggedIn };
};
