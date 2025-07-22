import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Dashboard from './Dashboard';
import ManageAds from './ManageAds';
import Users from './Users';
import Analytics from './Analytics';
import Payments from './Payments';
import Reports from './Reports';
import Security from './Security';
import Settings from './Settings';

const DashboardLayout = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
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
        return <Settings darkMode={darkMode} setDarkMode={setDarkMode} />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
      />
      <main className="flex-1 overflow-y-auto">{renderContent()}</main>
    </div>
  );
};

export default DashboardLayout;
