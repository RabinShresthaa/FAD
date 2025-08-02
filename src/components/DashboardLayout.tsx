import React, { useState, useEffect, createContext, useContext } from 'react';
import Sidebar from './Sidebar';
import Dashboard from './Dashboard';
import ManageAds from './ManageAds';
import Users from './Users';
import Analytics from './Analytics';
import Payments from './Payments';
import Reports from './Reports';
import Security from './Security';
import Settings from './Settings';

// Create a Dark Mode Context
export const DarkModeContext = createContext();

// Custom hook to use dark mode context
export const useDarkMode = () => {
  const context = useContext(DarkModeContext);
  if (!context) {
    throw new Error('useDarkMode must be used within DarkModeProvider');
  }
  return context;
};

const DashboardLayout = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  // Centralized dark mode state with localStorage persistence
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('darkMode') === 'true';
    }
    return false;
  });

  // Apply dark mode to document and save to localStorage
  useEffect(() => {
    const root = window.document.documentElement;
    const body = window.document.body;

    if (darkMode) {
      root.classList.add('dark');
      body.classList.add('dark');
    } else {
      root.classList.remove('dark');
      body.classList.remove('dark');
    }

    // Save to localStorage
    localStorage.setItem('darkMode', darkMode.toString());
  }, [darkMode]);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'ads':
        return <ManageAds />;
      case 'users':
        return <Users />;
      case 'analytics':
        return <Analytics />;
      case 'payments':
        return <Payments />;
      case 'reports':
        return <Reports />;
      case 'security':
        return <Security />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <DarkModeContext.Provider value={{ darkMode, setDarkMode }}>
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
          {renderContent()}
        </main>
      </div>
    </DarkModeContext.Provider>
  );
};

export default DashboardLayout;
