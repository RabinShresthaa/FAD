import React, { useState } from 'react';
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
} from 'lucide-react';
import { SiTiktok } from 'react-icons/si'; // TikTok from react-icons
import { useNavigate } from 'react-router-dom';

export default function UserDashboard() {
  const [darkMode, setDarkMode] = useState(true);
  const navigate = useNavigate();

  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [selectedQuality, setSelectedQuality] = useState('720p');

  // For showing icons under Refer & Earn or Claim Wallet
  const [showReferIcons, setShowReferIcons] = useState(false);
  const [showWalletIcons, setShowWalletIcons] = useState(false);

  const videos = [
    {
      title: 'ADES Video 1',
      ades: 1240,
      sources: {
        '360p': 'https://www.w3schools.com/html/mov_bbb.mp4',
        '720p': 'https://www.w3schools.com/html/movie.mp4',
      },
    },
    {
      title: 'ADES Video 2',
      ades: 1320,
      sources: {
        '360p': 'https://www.w3schools.com/html/movie.mp4',
        '720p': 'https://www.w3schools.com/html/mov_bbb.mp4',
      },
    },
    {
      title: 'ADES Video 3',
      ades: 980,
      sources: {
        '360p': 'https://www.w3schools.com/html/mov_bbb.mp4',
        '720p': 'https://www.w3schools.com/html/movie.mp4',
      },
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem('userLoggedIn');
    navigate('/user-login');
  };

  const handleNextVideo = () => {
    setCurrentVideoIndex((prevIndex) => (prevIndex + 1) % videos.length);
    setSelectedQuality('720p'); // reset to default quality for new video
  };

  const handleQualityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedQuality(e.target.value);
  };

  // Toggle handlers
  const toggleReferIcons = () => {
    setShowReferIcons((prev) => !prev);
    if (!showReferIcons) setShowWalletIcons(false); // hide wallet icons if showing refer icons
  };

  const toggleWalletIcons = () => {
    setShowWalletIcons((prev) => !prev);
    if (!showWalletIcons) setShowReferIcons(false); // hide refer icons if showing wallet icons
  };

  const currentVideo = videos[currentVideoIndex];
  const currentSrc = currentVideo.sources[selectedQuality];

  return (
    <div
      className={
        darkMode
          ? 'bg-gray-900 text-white min-h-screen flex flex-col items-center p-6'
          : 'bg-white text-gray-900 min-h-screen flex flex-col items-center p-6'
      }
    >
      {/* Header */}
      <div className="w-full flex justify-between items-center mb-6 max-w-4xl">
        <h1 className="text-3xl font-bold">User Dashboard</h1>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleReferIcons}
            className="flex items-center gap-2 bg-white text-green-700 font-semibold py-2 px-4 rounded-xl shadow hover:bg-gray-100 transition"
          >
            <Share2 size={18} /> Refer & Earn
          </button>
          <button
            onClick={toggleWalletIcons}
            className="flex items-center gap-2 bg-white text-yellow-700 font-semibold py-2 px-4 rounded-xl shadow hover:bg-gray-100 transition"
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
            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-xl transition"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>

      {/* Show social media icons under Refer & Earn */}
      {showReferIcons && (
        <div className="mb-6 flex gap-8 text-white">
          <div className="flex flex-col items-center cursor-pointer hover:text-blue-600">
            <Facebook size={36} />
            <span className="mt-1 text-sm">Facebook</span>
          </div>
          <div className="flex flex-col items-center cursor-pointer hover:text-pink-500">
            <Instagram size={36} />
            <span className="mt-1 text-sm">Instagram</span>
          </div>
          <div className="flex flex-col items-center cursor-pointer hover:text-teal-400">
            <SiTiktok size={36} />
            <span className="mt-1 text-sm">TikTok</span>
          </div>
        </div>
      )}

      {/* Show wallet options under Claim Wallet */}
      {showWalletIcons && (
        <div className="mb-6 flex gap-8 text-white">
          <div className="flex flex-col items-center cursor-pointer hover:text-red-600">
            <CreditCard size={36} />
            <span className="mt-1 text-sm">eSewa</span>
          </div>
          <div className="flex flex-col items-center cursor-pointer hover:text-purple-600">
            <CreditCard size={36} />
            <span className="mt-1 text-sm">Khalti</span>
          </div>
          <div className="flex flex-col items-center cursor-pointer hover:text-green-600">
            <CreditCard size={36} />
            <span className="mt-1 text-sm">Bank</span>
          </div>
        </div>
      )}

      {/* Video Card (Single Viewport) */}
      <div className="w-full max-w-2xl bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 shadow-lg flex flex-col justify-between min-h-[450px]">
        <h2 className="text-2xl font-semibold mb-2">{currentVideo.title}</h2>
        <p className="text-sm mb-4">
          You currently have{' '}
          <span className="font-bold">{currentVideo.ades} ADES</span>.
        </p>

        {/* Quality Selection */}
        <div className="mb-3 self-end">
          <label className="mr-2 font-semibold">Quality:</label>
          <select
            value={selectedQuality}
            onChange={handleQualityChange}
            className="text-black px-2 py-1 rounded-md"
          >
            {Object.keys(currentVideo.sources).map((quality) => (
              <option key={quality} value={quality}>
                {quality}
              </option>
            ))}
          </select>
        </div>

        {/* Video Element */}
        <video
          className="rounded-lg w-full h-[400px] object-cover"
          key={currentSrc} // Ensures reloading video on quality change
          src={currentSrc}
          controls
          autoPlay
        />

        {/* Next Button */}
        <button
          onClick={handleNextVideo}
          className="mt-6 bg-white text-indigo-600 font-semibold py-2 px-4 rounded-xl hover:bg-gray-100 transition self-center flex items-center gap-2"
        >
          <Play size={18} /> Play Next
        </button>
      </div>
    </div>
  );
}
