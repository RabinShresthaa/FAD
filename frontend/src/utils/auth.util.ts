// Auth helper functions
export const isAdminLoggedIn = () =>
  localStorage.getItem('loggedIn') === 'true';
export const isUserLoggedIn = () =>
  localStorage.getItem('userLoggedIn') === 'true';
