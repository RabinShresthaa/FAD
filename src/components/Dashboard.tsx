import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  Users,
  PlayCircle,
  DollarSign,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  Palette, // added for dark mode toggle icon
} from 'lucide-react';

const rotatingWords = ['happening', 'growing', 'advancing', 'exciting'];

const Dashboard = () => {
  // Rotating word state
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  // Dark mode state
  const [darkMode, setDarkMode] = useState(() => {
    // Check localStorage or default to false
    if (typeof window !== 'undefined') {
      return localStorage.getItem('darkMode') === 'true';
    }
    return false;
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2500); // Change word every 2.5 seconds

    return () => clearInterval(interval);
  }, []);

  // Apply or remove dark mode class on body
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', darkMode.toString());
  }, [darkMode]);

  const stats = [
    {
      title: 'Total Users',
      value: '12,847',
      change: '+12.5%',
      trend: 'up',
      icon: Users,
      color: 'blue',
    },
    {
      title: 'Active Ads',
      value: '234',
      change: '+8.2%',
      trend: 'up',
      icon: PlayCircle,
      color: 'green',
    },
    {
      title: 'Total Revenue',
      value: 'Rs 2,45,680',
      change: '+15.3%',
      trend: 'up',
      icon: DollarSign,
      color: 'purple',
    },
    {
      title: 'Ad Views Today',
      value: '45,892',
      change: '-2.1%',
      trend: 'down',
      icon: Eye,
      color: 'orange',
    },
  ];

  const recentAds = [
    {
      id: 1,
      title: 'Health Supplement Campaign',
      views: 2000,
      paidToUsers: 2000,
      revenue: 10000,
      profit: 8000,
      date: '2024/02/11',
      status: 'active',
    },
    {
      id: 2,
      title: 'Add Clinic Promo',
      views: 800,
      paidToUsers: 800,
      revenue: 4000,
      profit: 3200,
      date: '2024/03/25',
      status: 'completed',
    },
  ];

  return (
    <div className="p-8 relative">
      {/* Dark Mode Toggle Button */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        aria-label="Toggle Dark Mode"
        className="fixed top-5 right-20 flex items-center space-x-2 p-2 rounded-md bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
        title="Toggle Dark Mode"
      >
        <Palette
          className={`w-8 h-8 ${darkMode ? 'text-white' : 'text-gray-900'}`}
        />
        <span
          className={`font-medium select-none ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}
        >
          Dark Mode
        </span>
      </button>

      {/* Floating FAD Logo */}
      <img
        src="/logo.jpeg"
        alt="logo.jpeg"
        className="w-40 h-40 fixed top-5 right-5 animate-floatUp opacity-90 z-50"
        style={{ pointerEvents: 'none' }}
      />

      {/* Header with video and text */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        {/* Video Player Box */}
        <div className="w-full md:w-1/3 aspect-video bg-black rounded-xl overflow-hidden shadow-lg">
          <video controls className="w-full h-full object-cover">
            <source src="/hospital.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Header Text */}
        <div className="text-center md:text-left flex-1">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Welcome back!
          </h1>
          <p className="text-gray-600 dark:text-gray-300 font-semibold">
            Here's what's{' '}
            <span className="inline-block bg-blue-400 text-white rounded px-2">
              {rotatingWords[currentWordIndex]}
            </span>{' '}
            with FAD today.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`p-3 rounded-lg bg-${stat.color}-50 dark:bg-${stat.color}-900`}
                >
                  <Icon
                    className={`w-6 h-6 text-${stat.color}-600 dark:text-${stat.color}-400`}
                  />
                </div>
                <div
                  className={`flex items-center text-sm font-medium ${
                    stat.trend === 'up'
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}
                >
                  {stat.trend === 'up' ? (
                    <ArrowUpRight className="w-4 h-4" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4" />
                  )}
                  {stat.change}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-1">
                {stat.value}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                {stat.title}
              </p>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Ads Performance */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              Recent Ad Performance
            </h2>
            <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-500 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {recentAds.map((ad) => (
              <div
                key={ad.id}
                className="border border-gray-100 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900 dark:text-gray-100">
                    {ad.title}
                  </h3>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      ad.status === 'active'
                        ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-300'
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {ad.status}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-300">
                  <div>
                    Views:{' '}
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {ad.views.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    Revenue:{' '}
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      Rs {ad.revenue.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    Paid to Users:{' '}
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      Rs {ad.paidToUsers.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    Profit:{' '}
                    <span className="font-medium text-green-600 dark:text-green-400">
                      Rs {ad.profit.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Status */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
            System Status
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="font-medium text-gray-900 dark:text-gray-100">
                  Mobile App
                </span>
              </div>
              <span className="text-green-600 dark:text-green-400 text-sm font-medium">
                Online
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-red-900 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="font-medium text-gray-900 dark:text-gray-100">
                  Backend API
                </span>
              </div>
              <span className="text-red-600 dark:text-red-400 text-sm font-medium">
                Not Made
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="font-medium text-gray-900 dark:text-gray-100">
                  Payment System
                </span>
              </div>
              <span className="text-green-600 dark:text-green-400 text-sm font-medium">
                Online
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="font-medium text-gray-900 dark:text-gray-100">
                  Database
                </span>
              </div>
              <span className="text-yellow-600 dark:text-yellow-400 text-sm font-medium">
                Maintenance
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center space-x-3 p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900 hover:border-blue-300 dark:hover:border-blue-700 transition-colors">
            <PlayCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <span className="font-medium text-gray-900 dark:text-gray-100">
              Create New Ad
            </span>
          </button>
          <button className="flex items-center space-x-3 p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-green-50 dark:hover:bg-green-900 hover:border-green-300 dark:hover:border-green-700 transition-colors">
            <Users className="w-6 h-6 text-green-600 dark:text-green-400" />
            <span className="font-medium text-gray-900 dark:text-gray-100">
              Manage Users
            </span>
          </button>
          <button className="flex items-center space-x-3 p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900 hover:border-purple-300 dark:hover:border-purple-700 transition-colors">
            <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            <span className="font-medium text-gray-900 dark:text-gray-100">
              View Analytics
            </span>
          </button>
        </div>
      </div>

      {/* Animation styles */}
      <style>
        {`
          @keyframes floatUp {
            0% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
            100% { transform: translateY(0); }
          }
          .animate-floatUp {
            animation: floatUp 3s ease-in-out infinite;
          }
        `}
      </style>
    </div>
  );
};

export default Dashboard;
