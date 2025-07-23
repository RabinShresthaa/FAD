// import React, { useState } from 'react';
// import { Moon, Sun, Wallet, Share2 } from 'lucide-react';

// export default function Dashboard() {
//   const [darkMode, setDarkMode] = useState(true);

//   return (
//     <div
//       className={
//         darkMode
//           ? 'bg-gray-900 text-white min-h-screen p-6'
//           : 'bg-white text-gray-900 min-h-screen p-6'
//       }
//     >
//       {/* Header */}
//       <div className="flex justify-between items-center mb-8">
//         <h1 className="text-3xl font-bold">User Dashboard</h1>
//         <button
//           onClick={() => setDarkMode(!darkMode)}
//           className="p-2 rounded-full hover:bg-gray-700 dark:hover:bg-gray-200 transition"
//         >
//           {darkMode ? (
//             <Sun className="text-yellow-400" />
//           ) : (
//             <Moon className="text-gray-800" />
//           )}
//         </button>
//       </div>

//       {/* Cards Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {/* View ADES */}
//         <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 shadow-lg">
//           <h2 className="text-xl font-semibold mb-2">View ADES</h2>
//           <p className="text-sm">
//             You currently have <span className="font-bold">1,240 ADES</span>.
//           </p>
//         </div>

//         {/* Refer Button */}
//         <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 shadow-lg flex flex-col justify-between">
//           <h2 className="text-xl font-semibold mb-4">Refer & Earn</h2>
//           <button className="flex items-center justify-center gap-2 bg-white text-green-700 font-semibold py-2 px-4 rounded-xl hover:bg-gray-100 transition">
//             <Share2 size={18} /> Refer Now
//           </button>
//         </div>

//         {/* Claim Wallet */}
//         <div className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl p-6 shadow-lg flex flex-col justify-between">
//           <h2 className="text-xl font-semibold mb-4">Claim Wallet</h2>
//           <button className="flex items-center justify-center gap-2 bg-white text-yellow-700 font-semibold py-2 px-4 rounded-xl hover:bg-gray-100 transition">
//             <Wallet size={18} /> Claim Now
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { useState } from 'react';
import { Moon, Sun, Wallet, Share2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function UserDashboard() {
  const [darkMode, setDarkMode] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('userLoggedIn');
    navigate('/user-login');
  };

  return (
    <div
      className={
        darkMode
          ? 'bg-gray-900 text-white min-h-screen p-6'
          : 'bg-white text-gray-900 min-h-screen p-6'
      }
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">User Dashboard</h1>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full hover:bg-gray-700 dark:hover:bg-gray-200 transition"
          >
            {darkMode ? (
              <Sun className="text-yellow-400" />
            ) : (
              <Moon className="text-gray-800" />
            )}
          </button>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-xl transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* View ADES */}
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 shadow-lg">
          <h2 className="text-xl font-semibold mb-2">View ADES</h2>
          <p className="text-sm">
            You currently have <span className="font-bold">1,240 ADES</span>.
          </p>
        </div>

        {/* Refer Button */}
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 shadow-lg flex flex-col justify-between">
          <h2 className="text-xl font-semibold mb-4">Refer & Earn</h2>
          <button className="flex items-center justify-center gap-2 bg-white text-green-700 font-semibold py-2 px-4 rounded-xl hover:bg-gray-100 transition">
            <Share2 size={18} /> Refer Now
          </button>
        </div>

        {/* Claim Wallet */}
        <div className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl p-6 shadow-lg flex flex-col justify-between">
          <h2 className="text-xl font-semibold mb-4">Claim Wallet</h2>
          <button className="flex items-center justify-center gap-2 bg-white text-yellow-700 font-semibold py-2 px-4 rounded-xl hover:bg-gray-100 transition">
            <Wallet size={18} /> Claim Now
          </button>
        </div>
      </div>
    </div>
  );
}
