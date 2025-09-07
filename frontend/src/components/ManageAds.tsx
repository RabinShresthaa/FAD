import {
  Edit,
  Eye,
  Filter,
  Image,
  Pause,
  Play,
  Plus,
  Search,
  Trash2,
  Upload,
  Video,
  X,
} from 'lucide-react';
import { useState } from 'react';

const ManageAds = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedAdType, setSelectedAdType] = useState('');
  const [newAdData, setNewAdData] = useState<{
    title: string;
    facility: string;
    budget: string;
    targetViews: string;
    uploadedFile: File | null;
  }>({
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
      ad_type: 'Video',
      status: 'active',
      actual_views: 2000,
      budget: 10000,
      spent_amount: 8000,
      click_through_rate: '2.5',
      created_at: '2024-02-11',
      facility: 'HealthCare Plus',
    },
    {
      id: 2,
      title: 'Add Clinic Promo',
      ad_type: 'Image',
      status: 'paused',
      actual_views: 800,
      budget: 5000,
      spent_amount: 3200,
      click_through_rate: '1.8',
      createdAt: '2024-03-25',
      facility: 'City Medical Center',
    },
    {
      id: 3,
      title: 'Dental Care Special',
      ad_type: 'Video',
      status: 'completed',
      actual_views: 1500,
      budget: 7500,
      spent_amount: 7500,
      click_through_rate: '3.2',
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

  const handleToggleStatus = (id: number) => {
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

  const getStatusColor = (status: string) => {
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
      ad_type: selectedAdType,
      status: 'active',
      actual_views: 0,
      budget: parseInt(newAdData.budget),
      spent_amount: 0,
      click_through_rate: '0%',
      created_at: new Date().toISOString().split('T')[0],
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

  const handleDeleteAd = (id: number) => {
    setAds(ads.filter((ad) => ad.id !== id));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files && event.target.files[0];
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

  const handleDragOver = () => {
    // e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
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
    <div className="min-h-screen p-4 text-gray-900 bg-gray-50 dark:bg-gray-900 sm:p-6 lg:p-8 dark:text-gray-100">
      {/* Header */}
      <div className="flex flex-col mb-6 space-y-4 sm:flex-row sm:items-center sm:justify-between lg:mb-8 sm:space-y-0">
        <div>
          <h1 className="mb-2 text-2xl font-bold text-gray-900 sm:text-3xl dark:text-gray-100">
            Manage Ads
          </h1>
          <p className="text-sm text-gray-600 sm:text-base dark:text-gray-300">
            Create, monitor, and manage advertisement campaigns
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center justify-center w-full px-4 py-2 space-x-2 text-white transition-colors bg-blue-600 rounded-lg sm:px-6 sm:py-3 hover:bg-blue-700 sm:w-auto"
        >
          <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-sm sm:text-base">Create New Ad</span>
        </button>
      </div>

      {/* Filters and Search */}
      <div className="p-4 mb-6 bg-white border border-gray-100 shadow-sm dark:bg-gray-800 rounded-xl dark:border-gray-700 sm:p-6 lg:mb-8">
        <div className="flex flex-col space-y-4 lg:flex-row lg:items-center lg:justify-between lg:space-y-0">
          <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:space-y-0 sm:space-x-4">
            <div className="relative">
              <Search className="absolute w-4 h-4 text-gray-400 transform -translate-y-1/2 left-3 top-1/2 sm:w-5 sm:h-5" />
              <input
                type="text"
                placeholder="Search ads or facilities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full py-2 pl-8 pr-4 text-gray-900 bg-white border border-gray-300 rounded-lg sm:pl-10 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent sm:w-80"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-400 sm:w-5 sm:h-5" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent sm:text-base"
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
      <div className="block mb-6 space-y-4 lg:hidden">
        {filteredAds.map((ad) => (
          <div
            key={ad.id}
            className="p-4 bg-white border border-gray-100 shadow-sm dark:bg-gray-800 rounded-xl dark:border-gray-700"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h3 className="mb-1 font-medium text-gray-900 dark:text-gray-100">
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
                <div className="flex items-center mt-1 space-x-1">
                  {ad.ad_type === 'Video' ? (
                    <Video className="w-4 h-4 text-blue-600" />
                  ) : (
                    <Image className="w-4 h-4 text-green-600" />
                  )}
                  <span>{ad.ad_type}</span>
                </div>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">Views:</span>
                <p className="font-medium">
                  {ad.actual_views.toLocaleString()}
                </p>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">
                  Budget:
                </span>
                <p className="font-medium">Rs{ad.budget.toLocaleString()}</p>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">CTR:</span>
                <p className="font-medium">{ad.click_through_rate}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-400 transition-colors rounded-lg hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-800">
                  <Eye className="w-4 h-4" />
                </button>
                <button className="p-2 text-gray-400 transition-colors rounded-lg hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-800">
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleToggleStatus(ad.id)}
                  className="p-2 text-gray-400 transition-colors rounded-lg hover:text-yellow-600 hover:bg-yellow-50 dark:hover:bg-yellow-800"
                >
                  {ad.status === 'active' ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4" />
                  )}
                </button>
                <button
                  onClick={() => handleDeleteAd(ad.id)}
                  className="p-2 text-gray-400 transition-colors rounded-lg hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-800"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Spent: Rs{ad.spent_amount.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table View */}
      <div className="hidden overflow-hidden bg-white border border-gray-100 shadow-sm lg:block dark:bg-gray-800 rounded-xl dark:border-gray-700">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200 bg-gray-50 dark:bg-gray-700 dark:border-gray-600">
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
                    className="px-6 py-4 font-semibold text-left text-gray-900 dark:text-gray-100"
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
                  className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium text-gray-900 dark:text-gray-100">
                        {ad.title}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {ad.facility}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      {ad.ad_type === 'Video' ? (
                        <Video className="w-4 h-4 text-blue-600" />
                      ) : (
                        <Image className="w-4 h-4 text-green-600" />
                      )}
                      <span className="text-sm text-gray-900 dark:text-gray-100">
                        {ad.ad_type}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        ad.status
                      )}`}
                    >
                      {ad.status.charAt(0).toUpperCase() + ad.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-900 dark:text-gray-100">
                    {ad.actual_views.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-gray-900 dark:text-gray-100">
                    Rs{ad.budget.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-gray-900 dark:text-gray-100">
                    Rs{ad.spent_amount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-gray-900 dark:text-gray-100">
                    {ad.click_through_rate}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-400 transition-colors rounded-lg hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-800">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 transition-colors rounded-lg hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-800">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleToggleStatus(ad.id)}
                        className="p-2 text-gray-400 transition-colors rounded-lg hover:text-yellow-600 hover:bg-yellow-50 dark:hover:bg-yellow-800"
                      >
                        {ad.status === 'active' ? (
                          <Pause className="w-4 h-4" />
                        ) : (
                          <Play className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        onClick={() => handleDeleteAd(ad.id)}
                        className="p-2 text-gray-400 transition-colors rounded-lg hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-800"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 sm:p-6 dark:border-gray-700">
              <h2 className="text-xl font-bold text-gray-900 sm:text-2xl dark:text-gray-100">
                Create New Ad Campaign
              </h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-2 text-gray-400 transition-colors rounded-lg hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 space-y-6 sm:p-6">
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Campaign Title *
                </label>
                <input
                  type="text"
                  value={newAdData.title}
                  onChange={(e) =>
                    setNewAdData({ ...newAdData, title: e.target.value })
                  }
                  className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter campaign title"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Facility Name *
                </label>
                <input
                  type="text"
                  value={newAdData.facility}
                  onChange={(e) =>
                    setNewAdData({ ...newAdData, facility: e.target.value })
                  }
                  className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter facility name"
                />
              </div>

              <div>
                <label className="block mb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Ad Type *
                </label>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                  <button
                    onClick={() => setSelectedAdType('Image')}
                    className={`flex items-center justify-center space-x-2 sm:space-x-3 p-3 sm:p-4 border-2 rounded-lg transition-all duration-200 min-h-[56px] sm:min-h-[64px] ${
                      selectedAdType === 'Image'
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 shadow-md'
                        : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 hover:shadow-sm'
                    }`}
                  >
                    <Image className="w-5 h-5 text-blue-600 sm:w-6 sm:h-6 dark:text-blue-400" />
                    <span className="text-sm font-medium sm:text-base">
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
                    <Video className="w-5 h-5 text-blue-600 sm:w-6 sm:h-6 dark:text-blue-400" />
                    <span className="text-sm font-medium sm:text-base">
                      Video Ad
                    </span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block mb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Upload Content
                </label>
                <div
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  onClick={() => {
                    const fileInput = document.getElementById('fileInput');
                    if (fileInput) fileInput.click();
                  }}
                  className="p-4 text-center transition-all duration-200 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer dark:border-gray-600 sm:p-6 lg:p-8 hover:border-blue-400 dark:hover:border-blue-500 group"
                >
                  {newAdData.uploadedFile ? (
                    <div className="flex flex-col items-center">
                      <div className="flex items-center justify-center w-10 h-10 mb-3 bg-green-100 rounded-full sm:w-12 sm:h-12 lg:w-16 lg:h-16 dark:bg-green-900 sm:mb-4">
                        <svg
                          className="w-6 h-6 text-green-600 sm:w-8 sm:h-8 dark:text-green-400"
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
                      <p className="mb-1 text-sm font-medium text-green-600 dark:text-green-400 sm:text-base lg:text-lg sm:mb-2">
                        File uploaded successfully!
                      </p>
                      <p className="px-2 mb-2 text-xs text-gray-600 sm:text-sm dark:text-gray-400">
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
                        className="text-xs text-red-600 underline sm:text-sm dark:text-red-400 hover:text-red-800 dark:hover:text-red-300"
                      >
                        Remove file
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                      <Upload className="w-10 h-10 mx-auto mb-3 text-gray-400 transition-colors duration-200 sm:w-12 sm:h-12 lg:w-16 lg:h-16 group-hover:text-blue-500 dark:group-hover:text-blue-400 sm:mb-4" />
                      <p className="mb-1 text-sm font-medium text-gray-600 dark:text-gray-300 sm:text-base lg:text-lg sm:mb-2">
                        Drag and drop your file here, or click to browse
                      </p>
                      <p className="px-2 text-xs text-gray-500 sm:text-sm dark:text-gray-400">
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

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    Budget (Rs) *
                  </label>
                  <input
                    type="number"
                    value={newAdData.budget}
                    onChange={(e) =>
                      setNewAdData({ ...newAdData, budget: e.target.value })
                    }
                    className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="10000"
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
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
                    className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="5000"
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-col p-4 space-y-2 border-t border-gray-200 sm:p-6 dark:border-gray-700 sm:flex-row sm:justify-end sm:space-y-0 sm:space-x-4">
              <button
                onClick={() => setShowCreateModal(false)}
                className="w-full px-6 py-2 text-gray-700 transition-colors border border-gray-300 rounded-lg sm:w-auto dark:border-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateAd}
                className="w-full px-6 py-2 text-white transition-colors bg-blue-600 rounded-lg sm:w-auto hover:bg-blue-700"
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
