// import React from 'react';
// import {
//   TrendingUp,
//   Users,
//   PlayCircle,
//   DollarSign,
//   Eye,
//   Clock,
//   ArrowUpRight,
//   ArrowDownRight,
// } from 'lucide-react';

// const Dashboard = () => {
//   const stats = [
//     {
//       title: 'Total Users',
//       value: '12,847',
//       change: '+12.5%',
//       trend: 'up',
//       icon: Users,
//       color: 'blue',
//     },
//     {
//       title: 'Active Ads',
//       value: '234',
//       change: '+8.2%',
//       trend: 'up',
//       icon: PlayCircle,
//       color: 'green',
//     },
//     {
//       title: 'Total Revenue',
//       value: 'Rs 2,45,680',
//       change: '+15.3%',
//       trend: 'up',
//       icon: DollarSign,
//       color: 'purple',
//     },
//     {
//       title: 'Ad Views Today',
//       value: '45,892',
//       change: '-2.1%',
//       trend: 'down',
//       icon: Eye,
//       color: 'orange',
//     },
//   ];

//   const recentAds = [
//     {
//       id: 1,
//       title: 'Health Supplement Campaign',
//       views: 2000,
//       paidToUsers: 2000,
//       revenue: 10000,
//       profit: 8000,
//       date: '2024/02/11',
//       status: 'active',
//     },
//     {
//       id: 2,
//       title: 'Add Clinic Promo',
//       views: 800,
//       paidToUsers: 800,
//       revenue: 4000,
//       profit: 3200,
//       date: '2024/03/25',
//       status: 'completed',
//     },
//   ];

//   return (

//     <div className="p-8">
//       {/* Header */}
//       <div className="mb-8 text-center">
//         <h1 className="text-3xl font-bold text-gray-900 mb-2">
//           Dashboard Overview
//         </h1>
//         <p className="text-gray-600">
//           Welcome back! Here's what's happening with FAD today.
//         </p>
//       </div>

//       {/* Stats Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//         {stats.map((stat, index) => {
//           const Icon = stat.icon;
//           return (
//             <div
//               key={index}
//               className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow"
//             >
//               <div className="flex items-center justify-between mb-4">
//                 <div className={`p-3 rounded-lg bg-${stat.color}-50`}>
//                   <Icon className={`w-6 h-6 text-${stat.color}-600`} />
//                 </div>
//                 <div
//                   className={`flex items-center text-sm font-medium ${
//                     stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
//                   }`}
//                 >
//                   {stat.trend === 'up' ? (
//                     <ArrowUpRight className="w-4 h-4" />
//                   ) : (
//                     <ArrowDownRight className="w-4 h-4" />
//                   )}
//                   {stat.change}
//                 </div>
//               </div>
//               <h3 className="text-2xl font-bold text-gray-900 mb-1">
//                 {stat.value}
//               </h3>
//               <p className="text-gray-600 text-sm">{stat.title}</p>
//             </div>
//           );
//         })}
//       </div>

//       {/* Recent Activity */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//         {/* Recent Ads Performance */}
//         <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
//           <div className="flex items-center justify-between mb-6">
//             <h2 className="text-xl font-semibold text-gray-900">
//               Recent Ad Performance
//             </h2>
//             <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
//               View All
//             </button>
//           </div>
//           <div className="space-y-4">
//             {recentAds.map((ad) => (
//               <div
//                 key={ad.id}
//                 className="border border-gray-100 rounded-lg p-4 hover:bg-gray-50 transition-colors"
//               >
//                 <div className="flex items-center justify-between mb-2">
//                   <h3 className="font-medium text-gray-900">{ad.title}</h3>
//                   <span
//                     className={`px-2 py-1 rounded-full text-xs font-medium ${
//                       ad.status === 'active'
//                         ? 'bg-green-100 text-green-800'
//                         : 'bg-gray-100 text-gray-800'
//                     }`}
//                   >
//                     {ad.status}
//                   </span>
//                 </div>
//                 <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
//                   <div>
//                     Views:{' '}
//                     <span className="font-medium text-gray-900">
//                       {ad.views.toLocaleString()}
//                     </span>
//                   </div>
//                   <div>
//                     Revenue:{' '}
//                     <span className="font-medium text-gray-900">
//                       Rs {ad.revenue.toLocaleString()}
//                     </span>
//                   </div>
//                   <div>
//                     Paid to Users:{' '}
//                     <span className="font-medium text-gray-900">
//                       Rs {ad.paidToUsers.toLocaleString()}
//                     </span>
//                   </div>
//                   <div>
//                     Profit:{' '}
//                     <span className="font-medium text-green-600">
//                       Rs {ad.profit.toLocaleString()}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* System Status */}
//         <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
//           <h2 className="text-xl font-semibold text-gray-900 mb-6">
//             System Status
//           </h2>
//           <div className="space-y-4">
//             <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
//               <div className="flex items-center space-x-3">
//                 <div className="w-3 h-3 bg-green-500 rounded-full"></div>
//                 <span className="font-medium text-gray-900">Mobile App</span>
//               </div>
//               <span className="text-green-600 text-sm font-medium">Online</span>
//             </div>
//             <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
//               <div className="flex items-center space-x-3">
//                 <div className="w-3 h-3 bg-red-500 rounded-full"></div>
//                 <span className="font-medium text-gray-900">Backend API</span>
//               </div>
//               <span className="text-red-600 text-sm font-medium">Not Made</span>
//             </div>
//             <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
//               <div className="flex items-center space-x-3">
//                 <div className="w-3 h-3 bg-green-500 rounded-full"></div>
//                 <span className="font-medium text-gray-900">
//                   Payment System
//                 </span>
//               </div>
//               <span className="text-green-600 text-sm font-medium">Online</span>
//             </div>
//             <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
//               <div className="flex items-center space-x-3">
//                 <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
//                 <span className="font-medium text-gray-900">Database</span>
//               </div>
//               <span className="text-yellow-600 text-sm font-medium">
//                 Maintenance
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Quick Actions */}
//       <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
//         <h2 className="text-xl font-semibold text-gray-900 mb-6">
//           Quick Actions
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors">
//             <PlayCircle className="w-6 h-6 text-blue-600" />
//             <span className="font-medium text-gray-900">Create New Ad</span>
//           </button>
//           <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-green-50 hover:border-green-300 transition-colors">
//             <Users className="w-6 h-6 text-green-600" />
//             <span className="font-medium text-gray-900">Manage Users</span>
//           </button>
//           <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-purple-50 hover:border-purple-300 transition-colors">
//             <TrendingUp className="w-6 h-6 text-purple-600" />
//             <span className="font-medium text-gray-900">View Analytics</span>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;
import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  Users,
  PlayCircle,
  DollarSign,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';

const rotatingWords = ['happening', 'growing', 'advancing', 'exciting'];

const Dashboard = () => {
  // Rotating word state
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2500); // Change word every 2.5 seconds

    return () => clearInterval(interval);
  }, []);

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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back!
          </h1>
          <p className="text-gray-600 font-semibold">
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
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-${stat.color}-50`}>
                  <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
                <div
                  className={`flex items-center text-sm font-medium ${
                    stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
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
              <h3 className="text-2xl font-bold text-gray-900 mb-1">
                {stat.value}
              </h3>
              <p className="text-gray-600 text-sm">{stat.title}</p>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Ads Performance */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Recent Ad Performance
            </h2>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {recentAds.map((ad) => (
              <div
                key={ad.id}
                className="border border-gray-100 rounded-lg p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900">{ad.title}</h3>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      ad.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {ad.status}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                  <div>
                    Views:{' '}
                    <span className="font-medium text-gray-900">
                      {ad.views.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    Revenue:{' '}
                    <span className="font-medium text-gray-900">
                      Rs {ad.revenue.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    Paid to Users:{' '}
                    <span className="font-medium text-gray-900">
                      Rs {ad.paidToUsers.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    Profit:{' '}
                    <span className="font-medium text-green-600">
                      Rs {ad.profit.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Status */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            System Status
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="font-medium text-gray-900">Mobile App</span>
              </div>
              <span className="text-green-600 text-sm font-medium">Online</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="font-medium text-gray-900">Backend API</span>
              </div>
              <span className="text-blue-600 text-sm font-medium">Work In Progress</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="font-medium text-gray-900">
                  Payment System
                </span>
              </div>
              <span className="text-green-600 text-sm font-medium">Online</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="font-medium text-gray-900">Database</span>
              </div>
              <span className="text-yellow-600 text-sm font-medium">
                Maintenance
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors">
            <PlayCircle className="w-6 h-6 text-blue-600" />
            <span className="font-medium text-gray-900">Create New Ad</span>
          </button>
          <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-green-50 hover:border-green-300 transition-colors">
            <Users className="w-6 h-6 text-green-600" />
            <span className="font-medium text-gray-900">Manage Users</span>
          </button>
          <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-purple-50 hover:border-purple-300 transition-colors">
            <TrendingUp className="w-6 h-6 text-purple-600" />
            <span className="font-medium text-gray-900">View Analytics</span>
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
