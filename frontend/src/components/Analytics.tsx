import {
  Calendar,
  DollarSign,
  Download,
  Eye,
  PlayCircle,
  TrendingDown,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useState } from 'react';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('7d');

  const metrics = [
    {
      title: 'Total Ad Views',
      value: '45,892',
      change: '+12.5%',
      trend: 'up',
      icon: Eye,
      color: 'blue',
    },
    {
      title: 'Active Users',
      value: '11,234',
      change: '+8.2%',
      trend: 'up',
      icon: Users,
      color: 'green',
    },
    {
      title: 'Revenue Generated',
      value: 'RS 2,45,680',
      change: '+15.3%',
      trend: 'up',
      icon: DollarSign,
      color: 'purple',
    },
    {
      title: 'Avg. CTR',
      value: '2.8%',
      change: '-0.3%',
      trend: 'down',
      icon: PlayCircle,
      color: 'orange',
    },
  ];

  const topPerformingAds = [
    {
      name: 'Health Supplement Campaign',
      views: 12500,
      ctr: '3.2%',
      revenue: 45000,
    },
    { name: 'Dental Care Special', views: 9800, ctr: '2.8%', revenue: 38000 },
    { name: 'Fitness Center Promo', views: 8200, ctr: '2.5%', revenue: 32000 },
    { name: 'Restaurant Opening', views: 7500, ctr: '2.1%', revenue: 28000 },
    { name: 'Fashion Store Sale', views: 6800, ctr: '1.9%', revenue: 25000 },
  ];

  const userEngagement = [
    { day: 'Mon', views: 3200, users: 1200 },
    { day: 'Tue', views: 3800, users: 1400 },
    { day: 'Wed', views: 4200, users: 1600 },
    { day: 'Thu', views: 3900, users: 1500 },
    { day: 'Fri', views: 4800, users: 1800 },
    { day: 'Sat', views: 5200, users: 2000 },
    { day: 'Sun', views: 4600, users: 1700 },
  ];

  return (
    <div className="p-8">
      {/* Optional dark mode toggle button here if needed */}
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-gray-100">
            Analytics Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Track performance metrics and user engagement
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <button className="flex items-center px-4 py-2 space-x-2 text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div
              key={index}
              className="p-6 bg-white border border-gray-100 shadow-sm dark:bg-gray-800 rounded-xl dark:border-gray-700"
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`p-3 rounded-lg bg-${metric.color}-50 dark:bg-${metric.color}-900`}
                >
                  <Icon
                    className={`w-6 h-6 text-${metric.color}-600 dark:text-${metric.color}-400`}
                  />
                </div>
                <div
                  className={`flex items-center text-sm font-medium ${
                    metric.trend === 'up'
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}
                >
                  {metric.trend === 'up' ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  {metric.change}
                </div>
              </div>
              <h3 className="mb-1 text-2xl font-bold text-gray-900 dark:text-gray-100">
                {metric.value}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {metric.title}
              </p>
            </div>
          );
        })}
      </div>

      {/* User Engagement Chart */}
      <div className="grid grid-cols-1 gap-8 mb-8 lg:grid-cols-2">
        <div className="p-6 bg-white border border-gray-100 shadow-sm dark:bg-gray-800 rounded-xl dark:border-gray-700">
          <h2 className="mb-6 text-xl font-semibold text-gray-900 dark:text-gray-100">
            Weekly Engagement
          </h2>
          <div className="space-y-4">
            {userEngagement.map((data, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center w-20 space-x-4">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                    {data.day}
                  </span>
                </div>
                <div className="flex-1 mx-4">
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 h-2 bg-gray-200 rounded-full dark:bg-gray-700">
                      <div
                        className="h-2 bg-blue-600 rounded-full"
                        style={{ width: `${(data.views / 5200) * 100}%` }}
                      ></div>
                    </div>
                    <span className="w-16 text-sm text-gray-600 dark:text-gray-300">
                      {data.views}
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
                  <Users className="w-4 h-4" />
                  <span>{data.users}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performing Ads */}
        <div className="p-6 bg-white border border-gray-100 shadow-sm dark:bg-gray-800 rounded-xl dark:border-gray-700">
          <h2 className="mb-6 text-xl font-semibold text-gray-900 dark:text-gray-100">
            Top Performing Ads
          </h2>
          <div className="space-y-4">
            {topPerformingAds.map((ad, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 transition-colors rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <div className="flex-1">
                  <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {ad.name}
                  </h3>
                  <div className="flex items-center mt-1 space-x-4 text-xs text-gray-500 dark:text-gray-400">
                    <span>{ad.views.toLocaleString()} views</span>
                    <span>CTR: {ad.ctr}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-green-600 dark:text-green-400">
                    Rs {ad.revenue.toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Revenue Analytics */}
      <div className="p-6 bg-white border border-gray-100 shadow-sm dark:bg-gray-800 rounded-xl dark:border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Revenue Breakdown
          </h2>
          <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
            <Calendar className="w-4 h-4" />
            <span>Last 30 days</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="p-6 text-center rounded-lg bg-blue-50 dark:bg-blue-900">
            <div className="mb-2 text-2xl font-bold text-blue-600 dark:text-blue-400">
              Rs 1,85,420
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300">
              Revenue from Facilities
            </div>
            <div className="mt-1 text-xs text-green-600 dark:text-green-400">
              +18.5% from last month
            </div>
          </div>
          <div className="p-6 text-center rounded-lg bg-green-50 dark:bg-green-900">
            <div className="mb-2 text-2xl font-bold text-green-600 dark:text-green-400">
              Rs 45,680
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300">
              Paid to Users
            </div>
            <div className="mt-1 text-xs text-blue-600 dark:text-blue-400">
              +12.3% from last month
            </div>
          </div>
          <div className="p-6 text-center rounded-lg bg-purple-50 dark:bg-purple-900">
            <div className="mb-2 text-2xl font-bold text-purple-600 dark:text-purple-400">
              Rs 1,39,740
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300">
              Net Profit
            </div>
            <div className="mt-1 text-xs text-green-600 dark:text-green-400">
              +22.1% from last month
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
