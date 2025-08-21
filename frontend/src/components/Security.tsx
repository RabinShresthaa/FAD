import React, { useState } from 'react';
import {
  Shield,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  Clock,
  Users,
  Activity,
  Lock,
  Smartphone,
  Globe,
  UserX,
} from 'lucide-react';

const Security = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const securityMetrics = [
    {
      title: 'Daily View Limit',
      value: '20 ads/day',
      status: 'active',
      description: 'Maximum ads per user per day',
      icon: Eye,
      color: 'blue',
    },
    {
      title: 'Min View Duration',
      value: '15 seconds',
      status: 'active',
      description: 'Minimum viewing time required',
      icon: Clock,
      color: 'green',
    },
    {
      title: 'IP Tracking',
      value: 'Enabled',
      status: 'active',
      description: 'Prevents fake users',
      icon: Globe,
      color: 'purple',
    },
    {
      title: '2FA for Admin',
      value: 'Required',
      status: 'active',
      description: 'Two-factor authentication',
      icon: Smartphone,
      color: 'orange',
    },
  ];

  const recentAlerts = [
    {
      id: 1,
      type: 'warning',
      title: 'Multiple accounts detected',
      description: 'User +91 9876543210 has 3 accounts from same IP',
      timestamp: '2 hours ago',
      status: 'pending',
    },
    {
      id: 2,
      type: 'error',
      title: 'Suspicious viewing pattern',
      description: 'User ID 12345 watched 25 ads in 10 minutes',
      timestamp: '4 hours ago',
      status: 'resolved',
    },
    {
      id: 3,
      type: 'info',
      title: 'New device login',
      description: 'Admin login from new device detected',
      timestamp: '1 day ago',
      status: 'resolved',
    },
  ];

  const blockedUsers = [
    {
      id: 1,
      name: 'Suspicious User 1',
      phone: '+91 9876543210',
      reason: 'Multiple accounts from same IP',
      blockedAt: '2024-03-15',
      adsWatched: 150,
    },
    {
      id: 2,
      name: 'Fraud Account',
      phone: '+91 9876543211',
      reason: 'Rapid ad viewing pattern',
      blockedAt: '2024-03-14',
      adsWatched: 89,
    },
  ];

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'error':
        return <XCircle className="w-5 h-5 text-red-500 dark:text-red-400" />;
      case 'warning':
        return (
          <AlertTriangle className="w-5 h-5 text-yellow-500 dark:text-yellow-400" />
        );
      case 'info':
        return (
          <CheckCircle className="w-5 h-5 text-blue-500 dark:text-blue-400" />
        );
      default:
        return (
          <CheckCircle className="w-5 h-5 text-gray-500 dark:text-gray-400" />
        );
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  return (
    <div className="p-8 bg-white dark:bg-gray-900">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Security & Anti-Fraud
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Monitor system security and prevent fraudulent activities
        </p>
      </div>

      {/* Security Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {securityMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`p-3 rounded-lg bg-${metric.color}-50 dark:bg-${metric.color}-900`}
                >
                  <Icon
                    className={`w-6 h-6 text-${metric.color}-600 dark:text-${metric.color}-400`}
                  />
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs text-green-600 dark:text-green-400 font-medium">
                    Active
                  </span>
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-1">
                {metric.value}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-1">
                {metric.title}
              </p>
              <p className="text-gray-500 dark:text-gray-400 text-xs">
                {metric.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 mb-8">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'overview', name: 'Security Overview', icon: Shield },
              { id: 'alerts', name: 'Security Alerts', icon: AlertTriangle },
              { id: 'blocked', name: 'Blocked Users', icon: UserX },
              { id: 'settings', name: 'Security Settings', icon: Lock },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    System Health
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 dark:text-green-400" />
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          Anti-Fraud System
                        </span>
                      </div>
                      <span className="text-green-600 dark:text-green-400 text-sm font-medium">
                        Operational
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 dark:text-green-400" />
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          Rate Limiting
                        </span>
                      </div>
                      <span className="text-green-600 dark:text-green-400 text-sm font-medium">
                        Active
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 dark:text-green-400" />
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          IP Monitoring
                        </span>
                      </div>
                      <span className="text-green-600 dark:text-green-400 text-sm font-medium">
                        Enabled
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    Recent Activity
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <Activity className="w-5 h-5 text-blue-500 dark:text-blue-400" />
                      <div>
                        <div className="font-medium text-gray-900 dark:text-gray-100">
                          2 users blocked today
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          For suspicious activity
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <Activity className="w-5 h-5 text-green-500 dark:text-green-400" />
                      <div>
                        <div className="font-medium text-gray-900 dark:text-gray-100">
                          15 alerts resolved
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          In the last 24 hours
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <Activity className="w-5 h-5 text-orange-500 dark:text-orange-400" />
                      <div>
                        <div className="font-medium text-gray-900 dark:text-gray-100">
                          3 pending reviews
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          Require manual verification
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'alerts' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Security Alerts
                </h3>
                <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-500 text-sm font-medium">
                  Mark All as Read
                </button>
              </div>
              <div className="space-y-3">
                {recentAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="flex items-start space-x-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    {getAlertIcon(alert.type)}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium text-gray-900 dark:text-gray-100">
                          {alert.title}
                        </h4>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                            alert.status
                          )}`}
                        >
                          {alert.status}
                        </span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">
                        {alert.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {alert.timestamp}
                        </span>
                        <div className="flex space-x-2">
                          <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-500 text-xs font-medium">
                            View Details
                          </button>
                          {alert.status === 'pending' && (
                            <button className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-500 text-xs font-medium">
                              Resolve
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'blocked' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Blocked Users
                </h3>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {blockedUsers.length} users blocked
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
                    <tr>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-gray-100">
                        User
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-gray-100">
                        Phone
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-gray-100">
                        Reason
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-gray-100">
                        Ads Watched
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-gray-100">
                        Blocked Date
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-gray-100">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {blockedUsers.map((user) => (
                      <tr
                        key={user.id}
                        className="hover:bg-gray-50 dark:hover:bg-gray-700"
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center">
                              <UserX className="w-4 h-4 text-red-600 dark:text-red-400" />
                            </div>
                            <span className="font-medium text-gray-900 dark:text-gray-100">
                              {user.name}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-900 dark:text-gray-100">
                          {user.phone}
                        </td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-300">
                          {user.reason}
                        </td>
                        <td className="py-3 px-4 text-gray-900 dark:text-gray-100">
                          {user.adsWatched}
                        </td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-300">
                          {user.blockedAt}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex space-x-2">
                            <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-500 text-sm font-medium">
                              Review
                            </button>
                            <button className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-500 text-sm font-medium">
                              Unblock
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Security Configuration
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900 dark:text-gray-100">
                    View Limits
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900 dark:text-gray-100">
                          Daily Ad Limit
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          Maximum ads per user per day
                        </div>
                      </div>
                      <input
                        type="number"
                        defaultValue={20}
                        className="w-20 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-center bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900 dark:text-gray-100">
                          Minimum View Duration
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          Required viewing time in seconds
                        </div>
                      </div>
                      <input
                        type="number"
                        defaultValue={15}
                        className="w-20 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-center bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900 dark:text-gray-100">
                    Security Features
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900 dark:text-gray-100">
                          IP Tracking
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          Track user IP addresses
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 dark:after:border-gray-600 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900 dark:text-gray-100">
                          Multiple Account Detection
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          Prevent multiple accounts from same device
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 dark:after:border-gray-600 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-700">
                <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  Reset to Default
                </button>
                <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 text-white rounded-lg transition-colors">
                  Save Changes
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Security;
