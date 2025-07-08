import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ManageAds from './components/ManageAds';
import Users from './components/Users';
import Analytics from './components/Analytics';
import Payments from './components/Payments';
import Reports from './components/Reports';
import Security from './components/Security';
import Settings from './components/Settings';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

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
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 overflow-y-auto">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;