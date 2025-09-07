import {
  ArrowDownLeft,
  ArrowUpRight,
  Clock,
  CreditCard,
  Download,
  Eye,
  Filter,
  Search,
  Wallet,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';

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
        transaction.user.toLowerCase().includes(searchTerm.toLowerCase()));
    //   ||
    // (transaction.facility &&
    //   transaction.facility.toLowerCase().includes(searchTerm.toLowerCase()));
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
          <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-gray-100">
            Payment Management
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Monitor transactions, payouts, and revenue streams
          </p>
        </div>
        <button className="flex items-center px-4 py-2 space-x-2 text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700">
          <Download className="w-4 h-4" />
          <span>Export Report</span>
        </button>
      </div>

      {/* Payment Stats */}
      <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
        {paymentStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="p-6 bg-white border border-gray-100 shadow-sm dark:bg-gray-800 rounded-xl dark:border-gray-700"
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
              <h3 className="mb-1 text-2xl font-bold text-gray-900 dark:text-gray-100">
                {stat.value}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {stat.title}
              </p>
            </div>
          );
        })}
      </div>

      {/* Payment Methods Overview */}
      <div className="grid grid-cols-1 gap-6 mb-8 lg:grid-cols-3">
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
            className="p-6 bg-white border border-gray-100 shadow-sm dark:bg-gray-800 rounded-xl dark:border-gray-700"
          >
            <div className="flex items-center mb-4 space-x-3">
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
      <div className="p-6 mb-8 bg-white border border-gray-100 shadow-sm dark:bg-gray-800 rounded-xl dark:border-gray-700">
        <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute w-5 h-5 text-gray-400 transform -translate-y-1/2 left-3 top-1/2 dark:text-gray-500" />
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="py-2 pl-10 pr-4 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent w-80"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-400 dark:text-gray-500" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Types</option>
                <option value="payout">Payouts</option>
                <option value="revenue">Revenue</option>
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
      <div className="overflow-hidden bg-white border border-gray-100 shadow-sm dark:bg-gray-800 rounded-xl dark:border-gray-700">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200 bg-gray-50 dark:bg-gray-700 dark:border-gray-600">
              <tr>
                <th className="px-6 py-4 font-semibold text-left text-gray-900 dark:text-gray-100">
                  Transaction ID
                </th>
                <th className="px-6 py-4 font-semibold text-left text-gray-900 dark:text-gray-100">
                  Type
                </th>
                <th className="px-6 py-4 font-semibold text-left text-gray-900 dark:text-gray-100">
                  Recipient/Source
                </th>
                <th className="px-6 py-4 font-semibold text-left text-gray-900 dark:text-gray-100">
                  Amount
                </th>
                <th className="px-6 py-4 font-semibold text-left text-gray-900 dark:text-gray-100">
                  Method
                </th>
                <th className="px-6 py-4 font-semibold text-left text-gray-900 dark:text-gray-100">
                  Status
                </th>
                <th className="px-6 py-4 font-semibold text-left text-gray-900 dark:text-gray-100">
                  Date & Time
                </th>
                <th className="px-6 py-4 font-semibold text-left text-gray-900 dark:text-gray-100">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredTransactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm text-gray-900 dark:text-gray-100">
                      {transaction.id}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      {transaction.type === 'payout' ? (
                        <ArrowDownLeft className="w-4 h-4 text-red-500" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4 text-green-500" />
                      )}
                      <span className="text-sm text-gray-900 capitalize dark:text-gray-100">
                        {transaction.type}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-gray-900 dark:text-gray-100">
                      {/* {transaction.user || transaction.facility} */}
                      {transaction.user}
                    </span>
                  </td>
                  <td className="px-6 py-4">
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
                  <td className="px-6 py-4">
                    <span className="text-gray-900 dark:text-gray-100">
                      {transaction.method}
                    </span>
                  </td>
                  <td className="px-6 py-4">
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
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 dark:text-gray-100">
                      <div>{transaction.date}</div>
                      <div className="text-gray-500 dark:text-gray-400">
                        {transaction.time}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <button className="p-2 text-gray-400 transition-colors rounded-lg hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-800">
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
