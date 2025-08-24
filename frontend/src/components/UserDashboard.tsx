import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Moon,
  Sun,
  Wallet,
  Share2,
  LogOut,
  Play,
  Facebook,
  Instagram,
  CreditCard,
  Image,
  Video,
} from 'lucide-react';

export default function UserDashboard() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(true);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [selectedQuality, setSelectedQuality] = useState('1080p');

  const [showReferIcons, setShowReferIcons] = useState(false);
  const [showWalletIcons, setShowWalletIcons] = useState(false);

  const videos = [
    {
      title: 'ADES Video 1',
      ades: 1240,
      sources: {
        '360p': 'https://www.w3schools.com/html/mov_bbb.mp4',
        '720p': 'https://www.w3schools.com/html/movie.mp4',
        '1080p': 'https://www.w3schools.com/html/mov_bbb.mp4',
        '4K': 'https://www.w3schools.com/html/movie.mp4',
      },
    },
    {
      title: 'ADES Video 2',
      ades: 1320,
      sources: {
        '360p': 'https://www.w3schools.com/html/movie.mp4',
        '720p': 'https://www.w3schools.com/html/mov_bbb.mp4',
        '1080p': 'https://www.w3schools.com/html/movie.mp4',
        '4K': 'https://www.w3schools.com/html/mov_bbb.mp4',
      },
    },
    {
      title: 'ADES Video 3',
      ades: 980,
      sources: {
        '360p': 'https://www.w3schools.com/html/mov_bbb.mp4',
        '720p': 'https://www.w3schools.com/html/movie.mp4',
        '1080p': 'https://www.w3schools.com/html/mov_bbb.mp4',
        '4K': 'https://www.w3schools.com/html/movie.mp4',
      },
    },
  ];

  // ✅ FIXED: Complete logout function with proper cleanup
  const handleLogout = () => {
    // Clear all user-related data from localStorage
    localStorage.removeItem('userLoggedIn');
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    localStorage.removeItem('loggedIn'); // Clear admin login too (just in case)

    // Show success message
    alert('✅ Logged out successfully!');

    // Navigate to user login page
    navigate('/userlogin');
  };

  const handleNextVideo = () => {
    setCurrentVideoIndex((prevIndex) => (prevIndex + 1) % videos.length);
    setSelectedQuality('1080p');
  };

  const handleQualityChange = (e) => {
    setSelectedQuality(e.target.value);
  };

  const toggleReferIcons = () => {
    setShowReferIcons((prev) => !prev);
    if (!showReferIcons) setShowWalletIcons(false);
  };

  const toggleWalletIcons = () => {
    setShowWalletIcons((prev) => !prev);
    if (!showWalletIcons) setShowReferIcons(false);
  };

  const currentVideo = videos[currentVideoIndex];
  const currentSrc = currentVideo.sources[selectedQuality];

  return (
    <div
      className={
        darkMode
          ? 'bg-gray-900 text-white min-h-screen flex flex-col items-center p-6 relative'
          : 'bg-white text-gray-900 min-h-screen flex flex-col items-center p-6 relative'
      }
    >
      {/* Enhanced Floating FAD Logo - Top Right */}
      <div className="fixed top-6 right-6 z-40">
        <div
          className={`absolute inset-0 rounded-full animate-ping opacity-20 ${
            darkMode ? 'bg-green-400' : 'bg-green-500'
          }`}
          style={{ animationDuration: '3s' }}
        ></div>
        <div
          className={`absolute inset-0 rounded-full border-4 border-dashed animate-spin opacity-30 ${
            darkMode ? 'border-green-400' : 'border-green-500'
          }`}
          style={{ animationDuration: '10s' }}
        ></div>
        <img
          src="/logo.jpeg"
          alt="FAD Logo"
          className="relative w-32 h-32 rounded-full object-cover animate-floatUpEnhanced shadow-2xl border-4 border-white dark:border-gray-700"
          style={{ pointerEvents: 'none' }}
        />
      </div>

      {/* Enhanced Floating FAD Logo - Top Left */}
      <div className="fixed top-6 left-6 z-40">
        <div
          className={`absolute inset-0 rounded-full animate-ping opacity-20 ${
            darkMode ? 'bg-green-400' : 'bg-green-500'
          }`}
          style={{ animationDuration: '3s' }}
        ></div>
        <div
          className={`absolute inset-0 rounded-full border-4 border-dashed animate-spin opacity-30 ${
            darkMode ? 'border-green-400' : 'border-green-500'
          }`}
          style={{ animationDuration: '10s' }}
        ></div>
        <img
          src="/FAD Logo.png"
          alt="FAD Logo"
          className="relative w-32 h-32 rounded-full object-cover animate-floatUpEnhanced shadow-2xl border-4 border-white dark:border-gray-700"
          style={{ pointerEvents: 'none' }}
        />
      </div>

      {/* Header */}
      <div className="w-full flex justify-between items-center mb-6 max-w-4xl">
        <h1 className="text-3xl font-bold text-green-400">
          User Dashboard - FAD
        </h1>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleReferIcons}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-xl shadow transition"
          >
            <Share2 size={18} /> Refer & Earn
          </button>
          <button
            onClick={toggleWalletIcons}
            className="flex items-center gap-2 bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-2 px-4 rounded-xl shadow transition"
          >
            <Wallet size={18} /> Claim Wallet
          </button>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            {darkMode ? (
              <Sun className="text-yellow-400" />
            ) : (
              <Moon className="text-gray-800" />
            )}
          </button>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-xl transition flex items-center gap-2"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>

      {/* Image Ad and Video Ad Buttons */}
      <div className="w-full max-w-4xl flex gap-4 mb-6">
        <button
          onClick={() => alert('🎨 Image Ad feature coming soon!')}
          className={`flex-1 flex items-center justify-center gap-3 py-4 px-6 rounded-2xl border-2 border-dashed transition-all duration-300 ${
            darkMode
              ? 'border-gray-600 bg-gray-800 hover:border-green-400 hover:bg-gray-700'
              : 'border-gray-300 bg-gray-50 hover:border-green-400 hover:bg-green-50'
          }`}
        >
          <Image size={24} className="text-green-500" />
          <span className="text-lg font-semibold">Image Ad</span>
        </button>

        <button
          onClick={() => alert('🎬 Video Ad feature coming soon!')}
          className={`flex-1 flex items-center justify-center gap-3 py-4 px-6 rounded-2xl border-2 border-dashed transition-all duration-300 ${
            darkMode
              ? 'border-gray-600 bg-gray-800 hover:border-purple-400 hover:bg-gray-700'
              : 'border-gray-300 bg-gray-50 hover:border-purple-400 hover:bg-purple-50'
          }`}
        >
          <Video size={24} className="text-purple-500" />
          <span className="text-lg font-semibold">Video Ad</span>
        </button>
      </div>

      {/* Social Icons */}
      {showReferIcons && (
        <div className="mb-6 flex gap-8 text-white">
          <div className="flex flex-col items-center cursor-pointer hover:text-blue-600 transition-colors">
            <Facebook size={36} />
            <span className="mt-1 text-sm">Facebook</span>
          </div>
          <div className="flex flex-col items-center cursor-pointer hover:text-pink-500 transition-colors">
            <Instagram size={36} />
            <span className="mt-1 text-sm">Instagram</span>
          </div>
          <div className="flex flex-col items-center cursor-pointer hover:text-teal-400 transition-colors">
            <Video size={36} />
            <span className="mt-1 text-sm">TikTok</span>
          </div>
        </div>
      )}

      {showWalletIcons && (
        <div className="mb-6 flex gap-8 text-white">
          <div className="flex flex-col items-center cursor-pointer hover:text-red-600 transition-colors">
            <CreditCard size={36} />
            <span className="mt-1 text-sm">eSewa</span>
          </div>
          <div className="flex flex-col items-center cursor-pointer hover:text-purple-600 transition-colors">
            <CreditCard size={36} />
            <span className="mt-1 text-sm">Khalti</span>
          </div>
          <div className="flex flex-col items-center cursor-pointer hover:text-green-600 transition-colors">
            <CreditCard size={36} />
            <span className="mt-1 text-sm">Bank</span>
          </div>
        </div>
      )}

      {/* Video Card */}
      <div className="w-full max-w-2xl bg-gradient-to-br from-green-500 via-teal-600 to-blue-600 rounded-2xl p-6 shadow-lg flex flex-col justify-between min-h-[450px]">
        <h2 className="text-2xl font-semibold mb-2 text-white">
          {currentVideo.title}
        </h2>
        <p className="text-sm mb-4 text-green-100">
          You currently have{' '}
          <span className="font-bold text-yellow-300">
            {currentVideo.ades} ADES
          </span>
          .
        </p>
        <div className="mb-3 self-end">
          <label className="mr-2 font-semibold text-white">Quality:</label>
          <select
            value={selectedQuality}
            onChange={handleQualityChange}
            className="text-black px-3 py-2 rounded-md font-semibold"
          >
            {Object.keys(currentVideo.sources).map((quality) => (
              <option key={quality} value={quality}>
                {quality === '4K' ? '4K Ultra HD' : quality + ' HD'}
              </option>
            ))}
          </select>
        </div>
        <video
          className="rounded-lg w-full h-[400px] object-cover"
          key={currentSrc}
          src={currentSrc}
          controls
          autoPlay
        />
        <button
          onClick={handleNextVideo}
          className="mt-6 bg-white text-green-600 font-semibold py-2 px-4 rounded-xl hover:bg-gray-100 transition self-center flex items-center gap-2"
        >
          <Play size={18} /> Play Next
        </button>
      </div>

      {/* User Info Footer */}
      <div className="mt-8 text-center">
        <p className="text-green-400 font-medium">
          🎉 Welcome to your User Dashboard! Start earning ADES by watching ads.
        </p>
      </div>

      {/* Floating Animations */}
      <style>{`
        @keyframes floatUpEnhanced {
          0% { transform: translateY(0) rotate(0deg) scale(1); }
          25% { transform: translateY(-8px) rotate(2deg) scale(1.02); }
          50% { transform: translateY(-15px) rotate(0deg) scale(1.05); }
          75% { transform: translateY(-8px) rotate(-2deg) scale(1.02); }
          100% { transform: translateY(0) rotate(0deg) scale(1); }
        }
        .animate-floatUpEnhanced {
          animation: floatUpEnhanced 4s ease-in-out infinite;
        }
        @keyframes floatUpEnhancedDelay {
          0% { transform: translateY(-10px) rotate(-1deg) scale(1.02); }
          25% { transform: translateY(-2px) rotate(1deg) scale(1); }
          50% { transform: translateY(-20px) rotate(-2deg) scale(1.05); }
          75% { transform: translateY(-12px) rotate(2deg) scale(1.03); }
          100% { transform: translateY(-10px) rotate(-1deg) scale(1.02); }
        }
        .animate-floatUpEnhancedDelay {
          animation: floatUpEnhancedDelay 4.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
