const handleToggleStatus = (id) => {
  setAds(
    ads.map((ad) => {
      if (ad.id === id) {
        return {
          ...ad,
          status: ad.status === 'active' ? 'paused' : 'active',
        };
      }
      return ad;
    })
  );
};
import React, { useState } from 'react';
import {
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  Play,
  Pause,
  MoreHorizontal,
  Upload,
  Image,
  Video,
  X,
} from 'lucide-react';

const ManageAds = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedAdType, setSelectedAdType] = useState('');
  const [newAdData, setNewAdData] = useState({
    title: '',
    facility: '',
    budget: '',
    targetViews: '',
    uploadedFile: null,
  });

  const [ads, setAds] = useState([
    {
      id: 1,
      title: 'Health Supplement Campaign',
      type: 'Video',
      status: 'active',
      views: 2000,
      budget: 10000,
      spent: 8000,
      ctr: '2.5%',
      createdAt: '2024-02-11',
      facility: 'HealthCare Plus',
    },
    {
      id: 2,
      title: 'Add Clinic Promo',
      type: 'Image',
      status: 'paused',
      views: 800,
      budget: 5000,
      spent: 3200,
      ctr: '1.8%',
      createdAt: '2024-03-25',
      facility: 'City Medical Center',
    },
    {
      id: 3,
      title: 'Dental Care Special',
      type: 'Video',
      status: 'completed',
      views: 1500,
      budget: 7500,
      spent: 7500,
      ctr: '3.2%',
      createdAt: '2024-01-15',
      facility: 'Smile Dental Clinic',
    },
  ]);

  const filteredAds = ads.filter((ad) => {
    const matchesSearch =
      ad.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ad.facility.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || ad.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'paused':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'completed':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  const handleCreateAd = () => {
    if (
      !newAdData.title ||
      !newAdData.facility ||
      !newAdData.budget ||
      !selectedAdType
    ) {
      alert('Please fill in all required fields');
      return;
    }

    const newAd = {
      id: ads.length + 1,
      title: newAdData.title,
      type: selectedAdType,
      status: 'active',
      views: 0,
      budget: parseInt(newAdData.budget),
      spent: 0,
      ctr: '0%',
      createdAt: new Date().toISOString().split('T')[0],
      facility: newAdData.facility,
    };

    setAds([...ads, newAd]);
    setShowCreateModal(false);
    setNewAdData({
      title: '',
      facility: '',
      budget: '',
      targetViews: '',
      uploadedFile: null,
    });
    setSelectedAdType('');
  };

  const handleDeleteAd = (id) => {
    setAds(ads.filter((ad) => ad.id !== id));
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Check file size (50MB limit)
      if (file.size > 50 * 1024 * 1024) {
        alert('File size must be less than 50MB');
        return;
      }

      // Check file type
      const allowedTypes = [
        'image/jpeg',
        'image/jpg',
        'image/png',
        'video/mp4',
        'video/mov',
        'video/quicktime',
      ];
      if (!allowedTypes.includes(file.type.toLowerCase())) {
        alert('Please upload a valid file type: JPG, PNG, MP4, or MOV');
        return;
      }

      setNewAdData({ ...newAdData, uploadedFile: file });
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      // Check file size (50MB limit)
      if (file.size > 50 * 1024 * 1024) {
        alert('File size must be less than 50MB');
        return;
      }

      // Check file type
      const allowedTypes = [
        'image/jpeg',
        'image/jpg',
        'image/png',
        'video/mp4',
        'video/mov',
        'video/quicktime',
      ];
      if (!allowedTypes.includes(file.type.toLowerCase())) {
        alert('Please upload a valid file type: JPG, PNG, MP4, or MOV');
        return;
      }

      setNewAdData({ ...newAdData, uploadedFile: file });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-6 lg:p-8 text-gray-900 dark:text-gray-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 lg:mb-8 space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Manage Ads
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
            Create, monitor, and manage advertisement campaigns
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center justify-center space-x-2 bg-blue-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg hover:bg-blue-700 transition-colors w-full sm:w-auto"
        >
          <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-sm sm:text-base">Create New Ad</span>
        </button>
      </div>

      {/* Filters and Search */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 sm:p-6 mb-6 lg:mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
              <input
                type="text"
                placeholder="Search ads or facilities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 sm:pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full sm:w-80"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="block lg:hidden space-y-4 mb-6">
        {filteredAds.map((ad) => (
          <div
            key={ad.id}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-4"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-1">
                  {ad.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {ad.facility}
                </p>
              </div>
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                  ad.status
                )}`}
              >
                {ad.status.charAt(0).toUpperCase() + ad.status.slice(1)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
              <div>
                <span className="text-gray-500 dark:text-gray-400">Type:</span>
                <div className="flex items-center space-x-1 mt-1">
                  {ad.type === 'Video' ? (
                    <Video className="w-4 h-4 text-blue-600" />
                  ) : (
                    <Image className="w-4 h-4 text-green-600" />
                  )}
                  <span>{ad.type}</span>
                </div>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">Views:</span>
                <p className="font-medium">{ad.views.toLocaleString()}</p>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">
                  Budget:
                </span>
                <p className="font-medium">Rs{ad.budget.toLocaleString()}</p>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">CTR:</span>
                <p className="font-medium">{ad.ctr}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-800 rounded-lg transition-colors">
                  <Eye className="w-4 h-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-800 rounded-lg transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleToggleStatus(ad.id)}
                  className="p-2 text-gray-400 hover:text-yellow-600 hover:bg-yellow-50 dark:hover:bg-yellow-800 rounded-lg transition-colors"
                >
                  {ad.status === 'active' ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4" />
                  )}
                </button>
                <button
                  onClick={() => handleDeleteAd(ad.id)}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-800 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Spent: Rs{ad.spent.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
              <tr>
                {[
                  'Ad Campaign',
                  'Type',
                  'Status',
                  'Views',
                  'Budget',
                  'Spent',
                  'CTR',
                  'Actions',
                ].map((heading) => (
                  <th
                    key={heading}
                    className="text-left py-4 px-6 font-semibold text-gray-900 dark:text-gray-100"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredAds.map((ad) => (
                <tr
                  key={ad.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <td className="py-4 px-6">
                    <div>
                      <div className="font-medium text-gray-900 dark:text-gray-100">
                        {ad.title}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {ad.facility}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      {ad.type === 'Video' ? (
                        <Video className="w-4 h-4 text-blue-600" />
                      ) : (
                        <Image className="w-4 h-4 text-green-600" />
                      )}
                      <span className="text-sm text-gray-900 dark:text-gray-100">
                        {ad.type}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        ad.status
                      )}`}
                    >
                      {ad.status.charAt(0).toUpperCase() + ad.status.slice(1)}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-gray-900 dark:text-gray-100">
                    {ad.views.toLocaleString()}
                  </td>
                  <td className="py-4 px-6 text-gray-900 dark:text-gray-100">
                    Rs{ad.budget.toLocaleString()}
                  </td>
                  <td className="py-4 px-6 text-gray-900 dark:text-gray-100">
                    Rs{ad.spent.toLocaleString()}
                  </td>
                  <td className="py-4 px-6 text-gray-900 dark:text-gray-100">
                    {ad.ctr}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-800 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-800 rounded-lg transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleToggleStatus(ad.id)}
                        className="p-2 text-gray-400 hover:text-yellow-600 hover:bg-yellow-50 dark:hover:bg-yellow-800 rounded-lg transition-colors"
                      >
                        {ad.status === 'active' ? (
                          <Pause className="w-4 h-4" />
                        ) : (
                          <Play className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        onClick={() => handleDeleteAd(ad.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-800 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Ad Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">
                Create New Ad Campaign
              </h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 sm:p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Campaign Title *
                </label>
                <input
                  type="text"
                  value={newAdData.title}
                  onChange={(e) =>
                    setNewAdData({ ...newAdData, title: e.target.value })
                  }
                  className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter campaign title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Facility Name *
                </label>
                <input
                  type="text"
                  value={newAdData.facility}
                  onChange={(e) =>
                    setNewAdData({ ...newAdData, facility: e.target.value })
                  }
                  className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter facility name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Ad Type *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <button
                    onClick={() => setSelectedAdType('Image')}
                    className={`flex items-center justify-center space-x-2 sm:space-x-3 p-3 sm:p-4 border-2 rounded-lg transition-all duration-200 min-h-[56px] sm:min-h-[64px] ${
                      selectedAdType === 'Image'
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 shadow-md'
                        : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 hover:shadow-sm'
                    }`}
                  >
                    <Image className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400" />
                    <span className="font-medium text-sm sm:text-base">
                      Image Ad
                    </span>
                  </button>
                  <button
                    onClick={() => setSelectedAdType('Video')}
                    className={`flex items-center justify-center space-x-2 sm:space-x-3 p-3 sm:p-4 border-2 rounded-lg transition-all duration-200 min-h-[56px] sm:min-h-[64px] ${
                      selectedAdType === 'Video'
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 shadow-md'
                        : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 hover:shadow-sm'
                    }`}
                  >
                    <Video className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400" />
                    <span className="font-medium text-sm sm:text-base">
                      Video Ad
                    </span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Upload Content
                </label>
                <div
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  onClick={() => document.getElementById('fileInput').click()}
                  className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4 sm:p-6 lg:p-8 text-center hover:border-blue-400 dark:hover:border-blue-500 transition-all duration-200 cursor-pointer group"
                >
                  {newAdData.uploadedFile ? (
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mb-3 sm:mb-4">
                        <svg
                          className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 dark:text-green-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <p className="text-green-600 dark:text-green-400 text-sm sm:text-base lg:text-lg font-medium mb-1 sm:mb-2">
                        File uploaded successfully!
                      </p>
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 px-2 mb-2">
                        {newAdData.uploadedFile.name} (
                        {(newAdData.uploadedFile.size / (1024 * 1024)).toFixed(
                          2
                        )}{' '}
                        MB)
                      </p>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setNewAdData({ ...newAdData, uploadedFile: null });
                        }}
                        className="text-xs sm:text-sm text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 underline"
                      >
                        Remove file
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                      <Upload className="w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 text-gray-400 group-hover:text-blue-500 dark:group-hover:text-blue-400 mx-auto mb-3 sm:mb-4 transition-colors duration-200" />
                      <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base lg:text-lg font-medium mb-1 sm:mb-2">
                        Drag and drop your file here, or click to browse
                      </p>
                      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 px-2">
                        Supports: JPG, PNG, MP4, MOV (Max 50MB)
                      </p>
                    </div>
                  )}
                </div>
                <input
                  id="fileInput"
                  type="file"
                  accept=".jpg,.jpeg,.png,.mp4,.mov"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Budget (Rs) *
                  </label>
                  <input
                    type="number"
                    value={newAdData.budget}
                    onChange={(e) =>
                      setNewAdData({ ...newAdData, budget: e.target.value })
                    }
                    className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="10000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Target Views
                  </label>
                  <input
                    type="number"
                    value={newAdData.targetViews}
                    onChange={(e) =>
                      setNewAdData({
                        ...newAdData,
                        targetViews: e.target.value,
                      })
                    }
                    className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="5000"
                  />
                </div>
              </div>
            </div>
            <div className="p-4 sm:p-6 border-t border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row sm:justify-end space-y-2 sm:space-y-0 sm:space-x-4">
              <button
                onClick={() => setShowCreateModal(false)}
                className="w-full sm:w-auto px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateAd}
                className="w-full sm:w-auto px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Create Campaign
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageAds;
