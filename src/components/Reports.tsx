import React, { useState } from 'react';
import {
  Download,
  Calendar,
  FileText,
  TrendingUp,
  Users,
  DollarSign,
  Eye,
  Filter,
  BarChart3,
} from 'lucide-react';

const Reports = () => {
  const [selectedReport, setSelectedReport] = useState('overview');
  const [dateRange, setDateRange] = useState('30d');

  const reportTypes = [
    { id: 'overview', name: 'Overview Report', icon: BarChart3 },
    { id: 'revenue', name: 'Revenue Report', icon: DollarSign },
    { id: 'user-activity', name: 'User Activity', icon: Users },
    { id: 'ad-performance', name: 'Ad Performance', icon: Eye },
    { id: 'financial', name: 'Financial Summary', icon: FileText },
  ];

  const recentReports = [
    {
      id: 1,
      name: 'Monthly Revenue Report - March 2024',
      type: 'Revenue',
      generatedAt: '2024-03-15 14:30',
      size: '2.4 MB',
      status: 'completed',
    },
    {
      id: 2,
      name: 'User Activity Analysis - Q1 2024',
      type: 'User Activity',
      generatedAt: '2024-03-10 09:15',
      size: '1.8 MB',
      status: 'completed',
    },
    {
      id: 3,
      name: 'Ad Performance Weekly - Week 11',
      type: 'Ad Performance',
      generatedAt: '2024-03-08 16:45',
      size: '3.2 MB',
      status: 'completed',
    },
  ];

  const keyMetrics = {
    overview: [
      { label: 'Total Users', value: '12,847', change: '+12.5%' },
      { label: 'Active Ads', value: '234', change: '+8.2%' },
      { label: 'Total Revenue', value: 'Rs 2,45,680', change: '+15.3%' },
      { label: 'Ad Views', value: '45,892', change: '-2.1%' },
    ],
    revenue: [
      { label: 'Gross Revenue', value: 'Rs 2,45,680', change: '+15.3%' },
      { label: 'User Payouts', value: 'Rs 45,680', change: '+12.1%' },
      { label: 'Net Profit', value: 'Rs 2,00,000', change: '+16.8%' },
      { label: 'Avg. Revenue/Ad', value: 'Rs 1,048', change: '+5.2%' },
    ],
    'user-activity': [
      { label: 'Daily Active Users', value: '8,234', change: '+7.8%' },
      { label: 'Avg. Session Time', value: '12m 34s', change: '+2.1%' },
      { label: 'Ads per User', value: '3.8', change: '+0.5%' },
      { label: 'Retention Rate', value: '78.5%', change: '+4.2%' },
    ],
    'ad-performance': [
      { label: 'Total Impressions', value: '145,892', change: '+18.7%' },
      { label: 'Click-through Rate', value: '2.8%', change: '-0.3%' },
      { label: 'Completion Rate', value: '89.2%', change: '+3.1%' },
      { label: 'Avg. View Duration', value: '28s', change: '+1.2s' },
    ],
    financial: [
      { label: 'Operating Revenue', value: 'Rs2,45,680', change: '+15.3%' },
      { label: 'Operating Expenses', value: 'Rs 45,680', change: '+12.1%' },
      { label: 'EBITDA', value: 'Rs 2,00,000', change: '+16.8%' },
      { label: 'Profit Margin', value: '81.4%', change: '+1.2%' },
    ],
  };

  const currentMetrics =
    keyMetrics[selectedReport as keyof typeof keyMetrics] ||
    keyMetrics.overview;

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Reports & Analytics
          </h1>
          <p className="text-gray-600">
            Generate comprehensive reports and export data
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            <Download className="w-4 h-4" />
            <span>Generate Report</span>
          </button>
        </div>
      </div>

      {/* Report Type Selection */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Select Report Type
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {reportTypes.map((report) => {
            const Icon = report.icon;
            return (
              <button
                key={report.id}
                onClick={() => setSelectedReport(report.id)}
                className={`flex flex-col items-center space-y-2 p-4 rounded-lg border-2 transition-colors ${
                  selectedReport === report.id
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-6 h-6" />
                <span className="text-sm font-medium text-center">
                  {report.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Key Metrics for Selected Report */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {currentMetrics.map((metric, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">
                {metric.label}
              </h3>
              <div
                className={`text-sm font-medium ${
                  metric.change.startsWith('+')
                    ? 'text-green-600'
                    : 'text-red-600'
                }`}
              >
                {metric.change}
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Reports */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Recent Reports
            </h2>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {recentReports.map((report) => (
              <div
                key={report.id}
                className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 text-sm">
                      {report.name}
                    </h3>
                    <div className="flex items-center space-x-4 mt-1 text-xs text-gray-500">
                      <span>{report.generatedAt}</span>
                      <span>{report.size}</span>
                    </div>
                  </div>
                </div>
                <button className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 text-sm font-medium">
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Quick Export Options
          </h2>
          <div className="space-y-4">
            <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors">
              <div className="flex items-center space-x-3">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <div className="text-left">
                  <div className="font-medium text-gray-900">
                    Performance Summary
                  </div>
                  <div className="text-sm text-gray-500">
                    Last 30 days overview
                  </div>
                </div>
              </div>
              <Download className="w-4 h-4 text-gray-400" />
            </button>

            <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-green-50 hover:border-green-300 transition-colors">
              <div className="flex items-center space-x-3">
                <DollarSign className="w-5 h-5 text-green-600" />
                <div className="text-left">
                  <div className="font-medium text-gray-900">
                    Financial Report
                  </div>
                  <div className="text-sm text-gray-500">
                    Revenue and expenses
                  </div>
                </div>
              </div>
              <Download className="w-4 h-4 text-gray-400" />
            </button>

            <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-purple-50 hover:border-purple-300 transition-colors">
              <div className="flex items-center space-x-3">
                <Users className="w-5 h-5 text-purple-600" />
                <div className="text-left">
                  <div className="font-medium text-gray-900">
                    User Data Export
                  </div>
                  <div className="text-sm text-gray-500">
                    Complete user database
                  </div>
                </div>
              </div>
              <Download className="w-4 h-4 text-gray-400" />
            </button>

            <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-orange-50 hover:border-orange-300 transition-colors">
              <div className="flex items-center space-x-3">
                <Eye className="w-5 h-5 text-orange-600" />
                <div className="text-left">
                  <div className="font-medium text-gray-900">Ad Analytics</div>
                  <div className="text-sm text-gray-500">
                    Detailed ad performance
                  </div>
                </div>
              </div>
              <Download className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Scheduled Reports */}
      <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Scheduled Reports
          </h2>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            + Add Schedule
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span className="font-medium text-gray-900">Weekly Summary</span>
            </div>
            <p className="text-sm text-gray-600 mb-2">
              Every Monday at 9:00 AM
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                Active
              </span>
              <button className="text-blue-600 hover:text-blue-700 text-sm">
                Edit
              </button>
            </div>
          </div>

          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Calendar className="w-4 h-4 text-green-600" />
              <span className="font-medium text-gray-900">Monthly Revenue</span>
            </div>
            <p className="text-sm text-gray-600 mb-2">
              1st of every month at 8:00 AM
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                Active
              </span>
              <button className="text-blue-600 hover:text-blue-700 text-sm">
                Edit
              </button>
            </div>
          </div>

          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Calendar className="w-4 h-4 text-purple-600" />
              <span className="font-medium text-gray-900">
                Quarterly Analysis
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-2">Every quarter end</p>
            <div className="flex items-center justify-between">
              <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                Paused
              </span>
              <button className="text-blue-600 hover:text-blue-700 text-sm">
                Edit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
