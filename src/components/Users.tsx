import React, { useState } from 'react';
import {
  Search,
  Filter,
  UserCheck,
  UserX,
  Eye,
  Edit,
  MoreHorizontal,
  Phone,
  Mail,
  Wallet,
  Shield,
} from 'lucide-react';

const Users = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const users = [
    {
      id: 1,
      name: 'Sahil Joshi',
      email: 's@email.com',
      phone: '+977-9763601501',
      balance: 450,
      totalEarned: 2340,
      adsWatched: 234,
      joinDate: '2024-01-15',
      status: 'active',
      lastActive: '2 hours ago',
      isVerified: true,
    },
    {
      id: 2,
      name: 'Khagendra Joshi',
      email: 'joshikhagendra83@email.com',
      phone: '+977-9868807315',
      balance: 280,
      totalEarned: 1890,
      adsWatched: 189,
      joinDate: '2024-02-20',
      status: 'active',
      lastActive: '1 day ago',
      isVerified: true,
    },
    {
      id: 3,
      name: 'Sonim Shrestha',
      email: 'sonim@email.com',
      phone: '+977-9876543212',
      balance: 120,
      totalEarned: 890,
      adsWatched: 89,
      joinDate: '2024-03-10',
      status: 'suspended',
      lastActive: '5 days ago',
      isVerified: false,
    },
  ];

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.phone.includes(searchTerm);
    const matchesFilter =
      filterStatus === 'all' || user.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'suspended':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  return (
    <div className="p-8 text-gray-900 dark:text-gray-100">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          User Management
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Monitor and manage user accounts, balances, and activities
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          {
            label: 'Total Users',
            value: '12,847',
            icon: <UserCheck className="w-6 h-6 text-blue-600" />,
            bg: 'bg-blue-50 dark:bg-blue-900',
          },
          {
            label: 'Active Users',
            value: '11,234',
            icon: <UserCheck className="w-6 h-6 text-green-600" />,
            bg: 'bg-green-50 dark:bg-green-900',
          },
          {
            label: 'Suspended',
            value: '156',
            icon: <UserX className="w-6 h-6 text-red-600" />,
            bg: 'bg-red-50 dark:bg-red-900',
          },
          {
            label: 'Total Payouts',
            value: 'Rs 4,56,780',
            icon: <Wallet className="w-6 h-6 text-purple-600" />,
            bg: 'bg-purple-50 dark:bg-purple-900',
          },
        ].map(({ label, value, icon, bg }) => (
          <div
            key={label}
            className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {label}
                </p>
                <p
                  className={`text-2xl font-bold ${
                    label === 'Active Users'
                      ? 'text-green-600 dark:text-green-400'
                      : label === 'Suspended'
                      ? 'text-red-600 dark:text-red-400'
                      : label === 'Total Payouts'
                      ? 'text-purple-600 dark:text-purple-400'
                      : 'text-gray-900 dark:text-gray-100'
                  }`}
                >
                  {value}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${bg}`}>{icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters and Search */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5" />
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-80"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-400 dark:text-gray-500" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="suspended">Suspended</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
              <tr>
                {[
                  'User',
                  'Contact',
                  'Balance',
                  'Total Earned',
                  'Ads Watched',
                  'Status',
                  'Last Active',
                  'Actions',
                ].map((heading) => (
                  <th
                    key={heading}
                    className="text-left py-4 px-6 font-semibold text-gray-900 dark:text-gray-100"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-medium text-sm">
                          {user.name
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-gray-900 dark:text-gray-100">
                            {user.name}
                          </span>
                          {user.isVerified && (
                            <Shield className="w-4 h-4 text-green-500" />
                          )}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          ID: {user.id}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2 text-sm text-gray-900 dark:text-gray-100">
                        <Mail className="w-4 h-4 text-gray-400 dark:text-gray-500" />
                        <span>{user.email}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-900 dark:text-gray-100">
                        <Phone className="w-4 h-4 text-gray-400 dark:text-gray-500" />
                        <span>{user.phone}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      Rs {user.balance}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="font-medium text-green-600 dark:text-green-400">
                      Rs {user.totalEarned}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-gray-900 dark:text-gray-100">
                      {user.adsWatched}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        user.status
                      )}`}
                    >
                      {user.status.charAt(0).toUpperCase() +
                        user.status.slice(1)}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {user.lastActive}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-800 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-800 rounded-lg transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Users;
