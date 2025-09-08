import {
  CreditCard,
  Facebook,
  Image,
  Instagram,
  LogOut,
  Moon,
  Play,
  Share2,
  Sun,
  Video,
  Wallet,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDarkMode } from '../contexts/ThemeContext';
import toast from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';

export default function UserDashboard() {
  const navigate = useNavigate();
  const { darkMode, toggleDarkMode } = useDarkMode();
  const { logout, user } = useAuth();
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  type VideoQuality = '360p' | '720p' | '1080p' | '4K';
  const [selectedQuality, setSelectedQuality] = useState<VideoQuality>('1080p');

  const [showReferIcons, setShowReferIcons] = useState(false);
  const [showWalletIcons, setShowWalletIcons] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const [viewDuration, setViewDuration] = useState(0);
  const [ipAddress, setIpAddress] = useState('');

  // Mock logged-in user info (replace with your login logic)

  const videos = [
    {
      id: 1,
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
      id: 2,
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
      id: 3,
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

  const currentVideo = videos[currentVideoIndex];
  const currentSrc = currentVideo.sources[selectedQuality];

  // Detect IP Address
  useEffect(() => {
    fetch('https://api.ipify.org?format=json')
      .then((res) => res.json())
      .then((data) => setIpAddress(data.ip))
      .catch(() => setIpAddress(''));
  }, []);

  // Track video view duration in seconds
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let interval: ReturnType<typeof setInterval>;

    const startTracking = () => {
      interval = setInterval(() => {
        setViewDuration(video.currentTime);
      }, 1000);
    };

    const stopTracking = () => {
      clearInterval(interval);
    };

    video.addEventListener('play', startTracking);
    video.addEventListener('pause', stopTracking);
    video.addEventListener('ended', stopTracking);

    return () => {
      video.removeEventListener('play', startTracking);
      video.removeEventListener('pause', stopTracking);
      video.removeEventListener('ended', stopTracking);
      clearInterval(interval);
    };
  }, [currentVideoIndex]);

  // Send ad view data to backend
  const handleSendAdView = async () => {
    try {
      const payload = {
        user_id: user?.id,
        campaign_id: currentVideo.id,
        view_duration: Math.floor(viewDuration),
        full_duration: Math.floor(videoRef.current?.duration || 0),
        device_type: /Mobi|Android/i.test(navigator.userAgent)
          ? 'mobile'
          : 'desktop',
        ip_address: ipAddress,
      };
      console.log(payload);

      const res = await fetch('http://localhost:5000/ad/view', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      console.log('Ad view recorded:', data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    logout();

    toast.success('Logged out successfully!');
    navigate('/');
  };

  const handleNextVideo = () => {
    handleSendAdView(); // send data for current video
    setCurrentVideoIndex((prevIndex) => (prevIndex + 1) % videos.length);
    setSelectedQuality('1080p');
    setViewDuration(0);
  };

  const handleQualityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedQuality(e.target.value as VideoQuality);
  };

  const toggleReferIcons = () => {
    setShowReferIcons((prev) => !prev);
    if (!showReferIcons) setShowWalletIcons(false);
  };

  const toggleWalletIcons = () => {
    setShowWalletIcons((prev) => !prev);
    if (!showWalletIcons) setShowReferIcons(false);
  };

  return (
    <div
      className={
        darkMode
          ? 'bg-gray-900 text-white min-h-screen flex flex-col items-center p-6 relative'
          : 'bg-white text-gray-900 min-h-screen flex flex-col items-center p-6 relative'
      }
    >
      {/* Enhanced Floating FAD Logo - Top Right */}
      <div className="fixed z-40 top-6 right-6">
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
          className="relative object-cover w-32 h-32 border-4 border-white rounded-full shadow-2xl animate-floatUpEnhanced dark:border-gray-700"
          style={{ pointerEvents: 'none' }}
        />
      </div>

      {/* Enhanced Floating FAD Logo - Top Left */}
      <div className="fixed z-40 top-6 left-6">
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
          className="relative object-cover w-32 h-32 border-4 border-white rounded-full shadow-2xl animate-floatUpEnhanced dark:border-gray-700"
          style={{ pointerEvents: 'none' }}
        />
      </div>

      {/* Header */}
      <div className="flex items-center justify-between w-full max-w-4xl mb-6">
        <h1 className="text-3xl font-bold text-green-400">
          User Dashboard - FAD
        </h1>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleReferIcons}
            className="flex items-center gap-2 px-4 py-2 font-semibold text-white transition bg-green-600 shadow hover:bg-green-700 rounded-xl"
          >
            <Share2 size={18} /> Refer & Earn
          </button>
          <button
            onClick={toggleWalletIcons}
            className="flex items-center gap-2 px-4 py-2 font-semibold text-white transition bg-yellow-600 shadow hover:bg-yellow-700 rounded-xl"
          >
            <Wallet size={18} /> Claim Wallet
          </button>
          <button
            onClick={() => toggleDarkMode()}
            className="p-2 transition rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            {darkMode ? (
              <Sun className="text-yellow-400" />
            ) : (
              <Moon className="text-gray-800" />
            )}
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 font-semibold text-white transition bg-red-600 hover:bg-red-700 rounded-xl"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>

      {/* Image Ad and Video Ad Buttons */}
      <div className="flex w-full max-w-4xl gap-4 mb-6">
        <button
          onClick={() => toast.success('🎨 Image Ad feature coming soon!')}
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
          onClick={() => toast.success('🎬 Video Ad feature coming soon!')}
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
        <div
          className={`flex gap-8 mb-6 ${
            darkMode ? 'text-white' : 'text-black'
          }`}
        >
          <div className="flex flex-col items-center transition-colors cursor-pointer hover:text-blue-600">
            <Facebook size={36} />
            <span className="mt-1 text-sm">Facebook</span>
          </div>
          <div className="flex flex-col items-center transition-colors cursor-pointer hover:text-pink-500">
            <Instagram size={36} />
            <span className="mt-1 text-sm">Instagram</span>
          </div>
          <div className="flex flex-col items-center transition-colors cursor-pointer hover:text-teal-400">
            <Video size={36} />
            <span className="mt-1 text-sm">TikTok</span>
          </div>
        </div>
      )}

      {showWalletIcons && (
        <div
          className={`flex gap-8 mb-6 ${
            darkMode ? 'text-white' : 'text-black'
          }`}
        >
          <div className="flex flex-col items-center transition-colors cursor-pointer hover:text-red-600">
            <CreditCard size={36} />
            <span className="mt-1 text-sm">eSewa</span>
          </div>
          <div className="flex flex-col items-center transition-colors cursor-pointer hover:text-purple-600">
            <CreditCard size={36} />
            <span className="mt-1 text-sm">Khalti</span>
          </div>
          <div className="flex flex-col items-center transition-colors cursor-pointer hover:text-green-600">
            <CreditCard size={36} />
            <span className="mt-1 text-sm">Bank</span>
          </div>
        </div>
      )}

      {/* Video Card */}
      <div className="w-full max-w-2xl bg-gradient-to-br from-green-500 via-teal-600 to-blue-600 rounded-2xl p-6 shadow-lg flex flex-col justify-between min-h-[450px]">
        <h2 className="mb-2 text-2xl font-semibold text-white">
          {currentVideo.title}
        </h2>
        <p className="mb-4 text-sm text-green-100">
          You currently have{' '}
          <span className="font-bold text-yellow-300">
            {currentVideo.ades} ADES
          </span>
          .
        </p>
        <div className="self-end mb-3">
          <label className="mr-2 font-semibold text-white">Quality:</label>
          <select
            value={selectedQuality}
            onChange={handleQualityChange}
            className="px-3 py-2 font-semibold text-black rounded-md"
          >
            {Object.keys(currentVideo.sources).map((quality) => (
              <option key={quality} value={quality}>
                {quality === '4K' ? '4K Ultra HD' : quality + ' HD'}
              </option>
            ))}
          </select>
        </div>
        <video
          ref={videoRef}
          className="rounded-lg w-full h-[400px] object-cover"
          key={currentSrc}
          src={currentSrc}
          controls
          autoPlay
          onEnded={handleSendAdView} // send data when video ends
        />
        <button
          onClick={handleNextVideo}
          className="flex items-center self-center gap-2 px-4 py-2 mt-6 font-semibold text-green-600 transition bg-white rounded-xl hover:bg-gray-100"
        >
          <Play size={18} /> Play Next
        </button>
      </div>
      {/* User Info Footer */}
      <div className="mt-8 text-center">
        <p className="font-medium text-green-400">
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
