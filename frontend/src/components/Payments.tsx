import React, { useState } from 'react';
import {
  Search,
  Filter,
  Download,
  CreditCard,
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
} from 'lucide-react';

const Payments = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const transactions = [
    {
      id: 'TXN001',
      type: 'payout',
      user: 'Sahil Joshi',
      amount: 450,
      method: 'Esewa',
      status: 'completed',
      date: '2024-03-15',
      time: '14:30',
      reference: 'Esewa 123456789',
    },
    {
      id: 'TXN003',
      type: 'payout',
      user: 'Khagendra Joshi',
      amount: 280,
      method: 'Bank Transfer',
      status: 'pending',
      date: '2024-03-14',
      time: '16:45',
      reference: 'BT456789123',
    },
    {
      id: 'TXN004',
      type: 'payout',
      user: 'Sonim Shrestha',
      amount: 120,
      method: 'Esewa',
      status: 'failed',
      date: '2024-03-14',
      time: '11:20',
      reference: 'Esewa 789123456',
    },
  ];

  const paymentStats = [
    {
      title: 'Total Revenue',
      value: 'Rs 2,45,680',
      change: '+15.3%',
      icon: ArrowUpRight,
      color: 'green',
    },
    {
      title: 'Total Payouts',
      value: 'Rs 45,680',
      change: '+12.1%',
      icon: ArrowDownLeft,
      color: 'blue',
    },
    {
      title: 'Pending Payouts',
      value: 'Rs 8,450',
      change: '-5.2%',
      icon: Clock,
      color: 'yellow',
    },
    {
      title: 'Failed Transactions',
      value: '12',
      change: '-8.7%',
      icon: XCircle,
      color: 'red',
    },
  ];

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      transaction.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (transaction.user &&
        transaction.user.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (transaction.facility &&
        transaction.facility.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = filterType === 'all' || transaction.type === filterType;
    const matchesStatus =
      filterStatus === 'all' || transaction.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  return (
    <div className="p-8 text-gray-900 dark:text-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Payment Management
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Monitor transactions, payouts, and revenue streams
          </p>
        </div>
        <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          <Download className="w-4 h-4" />
          <span>Export Report</span>
        </button>
      </div>

      {/* Payment Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {paymentStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`p-3 rounded-lg bg-${stat.color}-50 dark:bg-${stat.color}-900`}
                >
                  <Icon
                    className={`w-6 h-6 text-${stat.color}-600 dark:text-${stat.color}-300`}
                  />
                </div>
                <div
                  className={`text-sm font-medium ${
                    stat.change.startsWith('+')
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}
                >
                  {stat.change}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-1">
                {stat.value}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {stat.title}
              </p>
            </div>
          );
        })}
      </div>

      {/* Payment Methods Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {[
          {
            icon: <Wallet className="w-5 h-5 text-blue-600" />,
            iconBg: 'bg-blue-50 dark:bg-blue-900',
            title: 'Esewa Payments',
            totalTransactions: '1,234',
            successRate: '98.5%',
            volume: 'Rs 1,85,420',
            successColor: 'text-green-600 dark:text-green-400',
          },
          {
            icon: <CreditCard className="w-5 h-5 text-green-600" />,
            iconBg: 'bg-green-50 dark:bg-green-900',
            title: 'Bank Transfers',
            totalTransactions: '456',
            successRate: '96.2%',
            volume: 'Rs 89,260',
            successColor: 'text-green-600 dark:text-green-400',
          },
          {
            icon: <Wallet className="w-5 h-5 text-purple-600" />,
            iconBg: 'bg-purple-50 dark:bg-purple-900',
            title: 'Digital Wallets',
            totalTransactions: '789',
            successRate: '99.1%',
            volume: 'Rs 45,680',
            successColor: 'text-green-600 dark:text-green-400',
          },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className={`p-2 rounded-lg ${item.iconBg}`}>{item.icon}</div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                {item.title}
              </h3>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">
                  Total Transactions
                </span>
                <span className="font-medium">{item.totalTransactions}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">
                  Success Rate
                </span>
                <span className={`font-medium ${item.successColor}`}>
                  {item.successRate}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Volume</span>
                <span className="font-medium">{item.volume}</span>
              </div>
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
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-80"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-400 dark:text-gray-500" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Types</option>
                <option value="payout">Payouts</option>
                <option value="revenue">Revenue</option>
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
              <tr>
                <th className="text-left py-4 px-6 font-semibold text-gray-900 dark:text-gray-100">
                  Transaction ID
                </th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900 dark:text-gray-100">
                  Type
                </th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900 dark:text-gray-100">
                  Recipient/Source
                </th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900 dark:text-gray-100">
                  Amount
                </th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900 dark:text-gray-100">
                  Method
                </th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900 dark:text-gray-100">
                  Status
                </th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900 dark:text-gray-100">
                  Date & Time
                </th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900 dark:text-gray-100">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredTransactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <td className="py-4 px-6">
                    <span className="font-mono text-sm text-gray-900 dark:text-gray-100">
                      {transaction.id}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      {transaction.type === 'payout' ? (
                        <ArrowDownLeft className="w-4 h-4 text-red-500" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4 text-green-500" />
                      )}
                      <span className="capitalize text-sm text-gray-900 dark:text-gray-100">
                        {transaction.type}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-gray-900 dark:text-gray-100">
                      {transaction.user || transaction.facility}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`font-medium ${
                        transaction.type === 'payout'
                          ? 'text-red-600 dark:text-red-400'
                          : 'text-green-600 dark:text-green-400'
                      }`}
                    >
                      {transaction.type === 'payout' ? '-' : '+'}Rs{' '}
                      {transaction.amount.toLocaleString()}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-gray-900 dark:text-gray-100">
                      {transaction.method}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                          transaction.status
                        )}`}
                      >
                        {transaction.status.charAt(0).toUpperCase() +
                          transaction.status.slice(1)}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="text-sm text-gray-900 dark:text-gray-100">
                      <div>{transaction.date}</div>
                      <div className="text-gray-500 dark:text-gray-400">
                        {transaction.time}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-800 rounded-lg transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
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

export default Payments;
