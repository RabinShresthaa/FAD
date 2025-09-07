import { useEffect } from 'react';
import AppRoutes from './routes/AppRoutes';
import './index.css';

function App() {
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
    <div className="min-h-screen transition-colors duration-300 bg-white dark:bg-gray-900">
      <AppRoutes />
    </div>
  );
}

export default App;
