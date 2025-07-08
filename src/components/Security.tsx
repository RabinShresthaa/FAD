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
  UserX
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
      color: 'blue'
    },
    {
      title: 'Min View Duration',
      value: '15 seconds',
      status: 'active',
      description: 'Minimum viewing time required',
      icon: Clock,
      color: 'green'
    },
    {
      title: 'IP Tracking',
      value: 'Enabled',
      status: 'active',
      description: 'Prevents fake users',
      icon: Globe,
      color: 'purple'
    },
    {
      title: '2FA for Admin',
      value: 'Required',
      status: 'active',
      description: 'Two-factor authentication',
      icon: Smartphone,
      color: 'orange'
    }
  ];

  const recentAlerts = [
    {
      id: 1,
      type: 'warning',
      title: 'Multiple accounts detected',
      description: 'User +91 9876543210 has 3 accounts from same IP',
      timestamp: '2 hours ago',
      status: 'pending'
    },
    {
      id: 2,
      type: 'error',
      title: 'Suspicious viewing pattern',
      description: 'User ID 12345 watched 25 ads in 10 minutes',
      timestamp: '4 hours ago',
      status: 'resolved'
    },
    {
      id: 3,
      type: 'info',
      title: 'New device login',
      description: 'Admin login from new device detected',
      timestamp: '1 day ago',
      status: 'resolved'
    }
  ];

  const blockedUsers = [
    {
      id: 1,
      name: 'Suspicious User 1',
      phone: '+91 9876543210',
      reason: 'Multiple accounts from same IP',
      blockedAt: '2024-03-15',
      adsWatched: 150
    },
    {
      id: 2,
      name: 'Fraud Account',
      phone: '+91 9876543211',
      reason: 'Rapid ad viewing pattern',
      blockedAt: '2024-03-14',
      adsWatched: 89
    }
  ];

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'error': return <XCircle className="w-5 h-5 text-red-500" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'info': return <CheckCircle className="w-5 h-5 text-blue-500" />;
      default: return <CheckCircle className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Security & Anti-Fraud</h1>
        <p className="text-gray-600">Monitor system security and prevent fraudulent activities</p>
      </div>

      {/* Security Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {securityMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-${metric.color}-50`}>
                  <Icon className={`w-6 h-6 text-${metric.color}-600`} />
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs text-green-600 font-medium">Active</span>
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">{metric.value}</h3>
              <p className="text-gray-600 text-sm mb-1">{metric.title}</p>
              <p className="text-gray-500 text-xs">{metric.description}</p>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-8">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'overview', name: 'Security Overview', icon: Shield },
              { id: 'alerts', name: 'Security Alerts', icon: AlertTriangle },
              { id: 'blocked', name: 'Blocked Users', icon: UserX },
              { id: 'settings', name: 'Security Settings', icon: Lock }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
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
                  <h3 className="text-lg font-semibold text-gray-900">System Health</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="font-medium text-gray-900">Anti-Fraud System</span>
                      </div>
                      <span className="text-green-600 text-sm font-medium">Operational</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="font-medium text-gray-900">Rate Limiting</span>
                      </div>
                      <span className="text-green-600 text-sm font-medium">Active</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="font-medium text-gray-900">IP Monitoring</span>
                      </div>
                      <span className="text-green-600 text-sm font-medium">Enabled</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                      <Activity className="w-5 h-5 text-blue-500" />
                      <div>
                        <div className="font-medium text-gray-900">2 users blocked today</div>
                        <div className="text-sm text-gray-500">For suspicious activity</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                      <Activity className="w-5 h-5 text-green-500" />
                      <div>
                        <div className="font-medium text-gray-900">15 alerts resolved</div>
                        <div className="text-sm text-gray-500">In the last 24 hours</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                      <Activity className="w-5 h-5 text-orange-500" />
                      <div>
                        <div className="font-medium text-gray-900">3 pending reviews</div>
                        <div className="text-sm text-gray-500">Require manual verification</div>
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
                <h3 className="text-lg font-semibold text-gray-900">Security Alerts</h3>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">Mark All as Read</button>
              </div>
              <div className="space-y-3">
                {recentAlerts.map((alert) => (
                  <div key={alert.id} className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    {getAlertIcon(alert.type)}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium text-gray-900">{alert.title}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(alert.status)}`}>
                          {alert.status}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-2">{alert.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">{alert.timestamp}</span>
                        <div className="flex space-x-2">
                          <button className="text-blue-600 hover:text-blue-700 text-xs font-medium">View Details</button>
                          {alert.status === 'pending' && (
                            <button className="text-green-600 hover:text-green-700 text-xs font-medium">Resolve</button>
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
                <h3 className="text-lg font-semibold text-gray-900">Blocked Users</h3>
                <div className="text-sm text-gray-600">{blockedUsers.length} users blocked</div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">User</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Phone</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Reason</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Ads Watched</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Blocked Date</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {blockedUsers.map((user) => (
                      <tr key={user.id} className="hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                              <UserX className="w-4 h-4 text-red-600" />
                            </div>
                            <span className="font-medium text-gray-900">{user.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-900">{user.phone}</td>
                        <td className="py-3 px-4 text-gray-600">{user.reason}</td>
                        <td className="py-3 px-4 text-gray-900">{user.adsWatched}</td>
                        <td className="py-3 px-4 text-gray-600">{user.blockedAt}</td>
                        <td className="py-3 px-4">
                          <div className="flex space-x-2">
                            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">Review</button>
                            <button className="text-green-600 hover:text-green-700 text-sm font-medium">Unblock</button>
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
              <h3 className="text-lg font-semibold text-gray-900">Security Configuration</h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900">View Limits</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">Daily Ad Limit</div>
                        <div className="text-sm text-gray-500">Maximum ads per user per day</div>
                      </div>
                      <input
                        type="number"
                        defaultValue="20"
                        className="w-20 px-2 py-1 border border-gray-300 rounded text-center"
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">Minimum View Duration</div>
                        <div className="text-sm text-gray-500">Required viewing time in seconds</div>
                      </div>
                      <input
                        type="number"
                        defaultValue="15"
                        className="w-20 px-2 py-1 border border-gray-300 rounded text-center"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900">Security Features</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">IP Tracking</div>
                        <div className="text-sm text-gray-500">Track user IP addresses</div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">Multiple Account Detection</div>
                        <div className="text-sm text-gray-500">Prevent multiple accounts from same device</div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  Reset to Default
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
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