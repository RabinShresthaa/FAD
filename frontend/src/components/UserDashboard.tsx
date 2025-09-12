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
import { createViewAd, getAds } from '../actions/ads';
import { Ad, User, ViewAdType } from '../types';
import { getUser } from '../actions/users';
import Loader from './Loader';
import { requestPayment } from '../actions/payments';

export default function UserDashboard() {
  const navigate = useNavigate();
  const { darkMode, toggleDarkMode } = useDarkMode();
  const { logout, user } = useAuth();
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  type VideoQuality = '360p' | '720p' | '1080p' | '4K';
  const [selectedQuality, setSelectedQuality] = useState<VideoQuality>('1080p');

  const [showReferIcons, setShowReferIcons] = useState(false);
  const [showWalletIcons, setShowWalletIcons] = useState(false);

  const [userDetails, setUserDetails] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const [viewDuration, setViewDuration] = useState(0);
  const [ipAddress, setIpAddress] = useState('');
  const [mediaList, setMediaList] = useState<Ad[] | null>(null);

  const currentMedia = mediaList && mediaList[currentMediaIndex];
  const isVideo = currentMedia && currentMedia.ad_type === 'video';

  const { accessToken } = useAuth();

  const handleRequestPayment = async (payment_method: string) => {
    try {
      const res = (await requestPayment(accessToken!, payment_method)) as {
        success: boolean;
        message: string;
      };
      if (!res.success)
        return toast.error(res.message || 'Payment Request Failed.');

      toast.success(res.message || 'Payment Request Successful.');
    } catch (error) {
      toast.error('Payment Request Failed. Please try again.');
    }
  };

  // Detect IP Address
  useEffect(() => {
    fetch('https://api.ipify.org?format=json')
      .then((res) => res.json())
      .then((data) => setIpAddress(data.ip))
      .catch(() => setIpAddress(''));
  }, []);

  // Track video view duration
  useEffect(() => {
    if (!isVideo) return;
    const video = videoRef.current;
    if (!video) return;

    let interval: ReturnType<typeof setInterval>;

    const startTracking = () => {
      interval = setInterval(() => {
        setViewDuration(video.currentTime);
      }, 1000);
    };
    const stopTracking = () => clearInterval(interval);

    video.addEventListener('play', startTracking);
    video.addEventListener('pause', stopTracking);
    video.addEventListener('ended', stopTracking);

    return () => {
      video.removeEventListener('play', startTracking);
      video.removeEventListener('pause', stopTracking);
      video.removeEventListener('ended', stopTracking);
      clearInterval(interval);
    };
  }, [currentMediaIndex, isVideo]);

  const handleSendAdView = async () => {
    if (!user) return;

    let fullDuration = 0;
    let durationWatched = 0;
    let completionPercentage = 0;

    if (isVideo && videoRef.current) {
      fullDuration = Math.floor(videoRef.current.duration || 0);
      durationWatched = Math.floor(viewDuration);
      completionPercentage = fullDuration
        ? parseFloat(((durationWatched / fullDuration) * 100).toFixed(2))
        : 0;
    } else if (!isVideo) {
      // For images, mark full duration as 1 second and completion 100%
      fullDuration = 1;
      durationWatched = 1;
      completionPercentage = 100;
    }

    const payload = {
      user_id: user.id,
      campaign_id: currentMedia?.id,
      view_duration: durationWatched,
      full_duration: fullDuration,
      completion_percentage: completionPercentage,
      quality_watched: isVideo ? selectedQuality : null,
      device_type: /Mobi|Android/i.test(navigator.userAgent)
        ? 'mobile'
        : 'desktop',
      ip_address: ipAddress,
      is_completed: completionPercentage >= 90 ? true : false,
    };

    try {
      const res = (await createViewAd(payload as ViewAdType, accessToken!)) as {
        success: boolean;
        message: string;
        earnings: string;
      };
      console.log(res.earnings);
      if (res?.success) {
        setUserDetails((prev) => {
          if (!prev) return prev;

          return {
            ...prev,
            current_balance: (
              Number(prev.current_balance || 0) + Number(res.earnings)
            ).toString(),
          };
        });

        console.log('ADES earned successfully!');
      } else {
        console.error(res?.message || 'Failed to record ad view.');
      }
    } catch (err) {
      console.error('Failed to send ad view:', err);
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully!');
    navigate('/');
  };

  const handleNextMedia = () => {
    handleSendAdView();
    setCurrentMediaIndex((prev) => (prev + 1) % mediaList?.length!);
    setSelectedQuality('1080p');
    setViewDuration(0);
  };

  // const handleQualityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
  //   setSelectedQuality(e.target.value as VideoQuality);
  // };

  const toggleReferIcons = () => {
    setShowReferIcons((prev) => !prev);
    if (!showReferIcons) setShowWalletIcons(false);
  };

  const toggleWalletIcons = () => {
    setShowWalletIcons((prev) => !prev);
    if (!showWalletIcons) setShowReferIcons(false);
  };

  useEffect(() => {
    const fetchAds = async () => {
      const res = (await getAds(accessToken!)) as Ad[];
      if (!res) {
        toast.error('Something went wrong. Please try again.');
        return;
      }
      setMediaList(res);
    };
    fetchAds();
  }, []);

  useEffect(() => {
    const fetchUserDetails = async () => {
      setLoading(true);
      const res = (await getUser(accessToken!)) as User;
      setLoading(false);
      if (!res) {
        toast.error('Something went wrong. Please try again.');
        return;
      }
      setUserDetails(res);
    };
    fetchUserDetails();
  }, []);

  console.log(mediaList);

  if (loading) return <Loader />;

  return (
    <div
      className={
        darkMode
          ? 'bg-gray-900 text-white min-h-screen flex flex-col items-center p-6 relative'
          : 'bg-white text-gray-900 min-h-screen flex flex-col items-center p-6 relative'
      }
    >
      {/* Floating Logos */}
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
            <Video size={36} /> <span className="mt-1 text-sm">TikTok</span>
          </div>
        </div>
      )}
      {showWalletIcons && (
        <div
          className={`flex gap-8 mb-6 ${
            darkMode ? 'text-white' : 'text-black'
          }`}
        >
          <div
            onClick={() => handleRequestPayment('esewa')}
            className="flex flex-col items-center transition-colors cursor-pointer hover:text-red-600"
          >
            <CreditCard size={36} />
            <span className="mt-1 text-sm">eSewa</span>
          </div>
          <div
            onClick={() => handleRequestPayment('khalti')}
            className="flex flex-col items-center transition-colors cursor-pointer hover:text-purple-600"
          >
            <CreditCard size={36} />
            <span className="mt-1 text-sm">Khalti</span>
          </div>
        </div>
      )}
      {/* Media Card */}
      <div className="w-full max-w-2xl bg-gradient-to-br from-green-500 via-teal-600 to-blue-600 rounded-2xl p-6 shadow-lg flex flex-col justify-between min-h-[450px]">
        <h2 className="mb-2 text-2xl font-semibold text-white">
          {currentMedia?.title}
        </h2>
        <p className="mb-4 text-sm text-green-100">
          You currently have
          <span className="font-bold text-yellow-300">
            {' '}
            {Number(userDetails?.current_balance).toFixed(2)} ADES
          </span>
          .
        </p>

        {/* Video Quality Selector
        {isVideo && (
          <div className="self-end mb-3">
            <label className="mr-2 font-semibold text-white">Quality:</label>
            <select
              value={selectedQuality}
              onChange={handleQualityChange}
              className="px-3 py-2 font-semibold text-black rounded-md"
            >
              {['360p', '720p', '1080p', '4K'].map((q) => (
                <option key={q} value={q}>
                  {q === '4K' ? '4K Ultra HD' : q + ' HD'}
                </option>
              ))}
            </select>
          </div>
        )} */}

        {/* Media Display */}
        {mediaList && mediaList?.length > 0 ? (
          <>
            {isVideo && currentMedia ? (
              <video
                ref={videoRef}
                className="rounded-lg w-full h-[400px] object-cover"
                src={
                  import.meta.env.VITE_BACKEND_URL + currentMedia.content_url
                }
                controls
                autoPlay
                onEnded={handleSendAdView}
              />
            ) : (
              <img
                src={
                  import.meta.env.VITE_BACKEND_URL + currentMedia?.content_url
                }
                alt={currentMedia?.title}
                className="rounded-lg w-full h-[400px] object-cover"
                onLoad={handleSendAdView}
              />
            )}
          </>
        ) : (
          <div className="text-center">No Ads Available</div>
        )}

        {mediaList && mediaList.length > 0 && (
          <button
            onClick={handleNextMedia}
            className="flex items-center self-center gap-2 px-4 py-2 mt-6 font-semibold text-green-600 transition bg-white rounded-xl hover:bg-gray-100"
          >
            <Play size={18} /> Play Next
          </button>
        )}
      </div>
      {/* Footer */}
      <div className="mt-8 text-center">
        <p className="font-medium text-green-400">
          🎉 Welcome to your User Dashboard! Start earning ADES by viewing
          media.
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
      `}</style>
    </div>
  );
}
