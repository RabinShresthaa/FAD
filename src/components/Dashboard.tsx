import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  Users,
  PlayCircle,
  DollarSign,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  Moon,
  Sun,
} from 'lucide-react';
import { useDarkMode } from './DashboardLayout';

const rotatingWords = ['happening', 'growing', 'advancing', 'exciting'];

const Dashboard = () => {
  // Rotating word state
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  // Use shared dark mode context instead of local state
  const { darkMode, setDarkMode } = useDarkMode();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  // Fixed stats with proper color classes
  const stats = [
    {
      title: 'Total Users',
      value: '12,847',
      change: '+12.5%',
      trend: 'up',
      icon: Users,
      bgColor: 'bg-blue-50 dark:bg-blue-900',
      iconColor: 'text-blue-600 dark:text-blue-400',
    },
    {
      title: 'Active Ads',
      value: '234',
      change: '+8.2%',
      trend: 'up',
      icon: PlayCircle,
      bgColor: 'bg-green-50 dark:bg-green-900',
      iconColor: 'text-green-600 dark:text-green-400',
    },
    {
      title: 'Total Revenue',
      value: 'Rs 2,45,680',
      change: '+15.3%',
      trend: 'up',
      icon: DollarSign,
      bgColor: 'bg-purple-50 dark:bg-purple-900',
      iconColor: 'text-purple-600 dark:text-purple-400',
    },
    {
      title: 'Ad Views Today',
      value: '45,892',
      change: '-2.1%',
      trend: 'down',
      icon: Eye,
      bgColor: 'bg-orange-50 dark:bg-orange-900',
      iconColor: 'text-orange-600 dark:text-orange-400',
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
    <div className="p-8 relative min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Enhanced Dark Mode Toggle Button - More Visible */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        aria-label="Toggle Dark Mode"
        className={`fixed top-6 right-[280px] flex items-center space-x-3 px-4 py-3 rounded-xl shadow-2xl border-2 transition-all duration-300 z-50 transform hover:scale-105 ${
          darkMode
            ? 'bg-gray-800 border-gray-600 text-yellow-400 shadow-yellow-400/20'
            : 'bg-white border-gray-300 text-gray-700 shadow-gray-400/30'
        }`}
        title={`Switch to ${darkMode ? 'Light' : 'Dark'} Mode`}
      >
        {darkMode ? (
          <>
            <Sun
              className="w-6 h-6 animate-spin"
              style={{ animationDuration: '8s' }}
            />
            <span className="font-semibold text-yellow-400">Light Mode</span>
          </>
        ) : (
          <>
            <Moon className="w-6 h-6 text-gray-700" />
            <span className="font-semibold text-gray-700">Dark Mode</span>
          </>
        )}
      </button>

      {/* Enhanced Floating FAD Logo with Background Loop Animation */}
      <div className="fixed top-6 right-6 z-40">
        {/* Background animated circle */}
        <div
          className={`absolute inset-0 rounded-full animate-ping opacity-20 ${
            darkMode ? 'bg-blue-400' : 'bg-blue-500'
          }`}
          style={{ animationDuration: '3s' }}
        ></div>

        {/* Secondary rotating ring */}
        <div
          className={`absolute inset-0 rounded-full border-4 border-dashed animate-spin opacity-30 ${
            darkMode ? 'border-blue-400' : 'border-blue-500'
          }`}
          style={{ animationDuration: '10s' }}
        ></div>

        {/* Main logo with enhanced floating animation */}
        <img
          src="/logo.jpeg"
          alt="FAD Logo"
          className="relative w-32 h-32 rounded-full object-cover animate-floatUpEnhanced shadow-2xl border-4 border-white dark:border-gray-700"
          style={{ pointerEvents: 'none' }}
        />
      </div>

      {/* Header with video and text */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        {/* Video Player Box */}
        <div className="w-full md:w-1/3 aspect-video bg-black rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
          <video controls className="w-full h-full object-cover">
            <source src="/hospital.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Header Text */}
        <div className="text-center md:text-left flex-1">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 transition-colors">
            Welcome back!
          </h1>
          <p className="text-gray-600 dark:text-gray-300 font-semibold transition-colors">
            Here's what's{' '}
            <span className="inline-block bg-blue-500 text-white rounded px-2 py-1 transition-all animate-pulse">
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
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 hover:shadow-lg transition-all duration-200 hover:transform hover:scale-105"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`w-6 h-6 ${stat.iconColor}`} />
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
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1 transition-colors">
                {stat.value}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm transition-colors">
                {stat.title}
              </p>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Ads Performance */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 transition-colors">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white transition-colors">
              Recent Ad Performance
            </h2>
            <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm font-medium transition-colors">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {recentAds.map((ad) => (
              <div
                key={ad.id}
                className="border border-gray-100 dark:border-gray-600 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900 dark:text-white transition-colors">
                    {ad.title}
                  </h3>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium transition-colors ${
                      ad.status === 'active'
                        ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-200'
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {ad.status}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-300 transition-colors">
                  <div>
                    Views:{' '}
                    <span className="font-medium text-gray-900 dark:text-white">
                      {ad.views.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    Revenue:{' '}
                    <span className="font-medium text-gray-900 dark:text-white">
                      Rs {ad.revenue.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    Paid to Users:{' '}
                    <span className="font-medium text-gray-900 dark:text-white">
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
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 transition-colors">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 transition-colors">
            System Status
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/30 rounded-lg border border-green-200 dark:border-green-800 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="font-medium text-gray-900 dark:text-white transition-colors">
                  Mobile App
                </span>
              </div>
              <span className="text-green-600 dark:text-green-400 text-sm font-medium">
                Online
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/30 rounded-lg border border-red-200 dark:border-red-800 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="font-medium text-gray-900 dark:text-white transition-colors">
                  Backend API
                </span>
              </div>
              <span className="text-red-600 dark:text-red-400 text-sm font-medium">
                Not Made
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/30 rounded-lg border border-green-200 dark:border-green-800 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="font-medium text-gray-900 dark:text-white transition-colors">
                  Payment System
                </span>
              </div>
              <span className="text-green-600 dark:text-green-400 text-sm font-medium">
                Online
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/30 rounded-lg border border-yellow-200 dark:border-yellow-800 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                <span className="font-medium text-gray-900 dark:text-white transition-colors">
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
      <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 transition-colors">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 transition-colors">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center space-x-3 p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:border-blue-300 dark:hover:border-blue-500 transition-all duration-200 hover:transform hover:scale-105">
            <PlayCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <span className="font-medium text-gray-900 dark:text-white transition-colors">
              Create New Ad
            </span>
          </button>
          <button className="flex items-center space-x-3 p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/30 hover:border-green-300 dark:hover:border-green-500 transition-all duration-200 hover:transform hover:scale-105">
            <Users className="w-6 h-6 text-green-600 dark:text-green-400" />
            <span className="font-medium text-gray-900 dark:text-white transition-colors">
              Manage Users
            </span>
          </button>
          <button className="flex items-center space-x-3 p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/30 hover:border-purple-300 dark:hover:border-purple-500 transition-all duration-200 hover:transform hover:scale-105">
            <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            <span className="font-medium text-gray-900 dark:text-white transition-colors">
              View Analytics
            </span>
          </button>
        </div>
      </div>

      {/* Enhanced Animation Styles */}
      <style>{`
        @keyframes floatUpEnhanced {
          0% { 
            transform: translateY(0) rotate(0deg) scale(1); 
          }
          25% { 
            transform: translateY(-8px) rotate(2deg) scale(1.02); 
          }
          50% { 
            transform: translateY(-15px) rotate(0deg) scale(1.05); 
          }
          75% { 
            transform: translateY(-8px) rotate(-2deg) scale(1.02); 
          }
          100% { 
            transform: translateY(0) rotate(0deg) scale(1); 
          }
        }
        .animate-floatUpEnhanced {
          animation: floatUpEnhanced 4s ease-in-out infinite;
        }
        
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
