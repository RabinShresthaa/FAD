import { useState, ChangeEvent } from 'react';
import { Save } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import { SystemSettings, SystemState } from '../../types';
import { updateSystem } from '../../actions/settings';

interface SystemProps {
  systemSettings: SystemSettings | null;
}

export default function System({ systemSettings }: SystemProps) {
  if (!systemSettings) return null;

  const { accessToken } = useAuth();

  const [config, setConfig] = useState<SystemState>({
    database_type: systemSettings.database_type || 'postgresql',
    backup_frequency: systemSettings.backup_frequency || 'daily',
    api_rate_limit: Number(systemSettings.api_rate_limit) || 1000,
    session_timeout: Number(systemSettings.session_timeout) || 30,
    maintenance_mode: systemSettings.maintenance_mode === '1' ? true : false,
    debug_mode: systemSettings.debug_mode === '1' ? true : false,
  });

  const [loading, setLoading] = useState(false);

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'number') {
      setConfig((prev) => ({ ...prev, [name]: Number(value) }));
    } else {
      setConfig((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleToggle = (
    field: keyof Pick<SystemState, 'maintenance_mode' | 'debug_mode'>
  ) => {
    setConfig((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      const res = (await updateSystem(config, accessToken!)) as {
        success: boolean;
        message?: string;
      };

      if (!res.success) {
        toast.error(res.message || 'Failed to update system configuration');
        return;
      }
      toast.success(res.message || 'System configuration saved');
    } catch (err: any) {
      console.error(err);
      toast.error(
        err.response?.data?.message || 'Failed to save system configuration'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
        System Configuration
      </h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Database Type
          </label>
          <select
            name="database_type"
            value={config.database_type}
            onChange={handleInputChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          >
            <option value="postgresql">PostgreSQL</option>
            <option value="mongodb">MongoDB</option>
            <option value="mysql">MySQL</option>
          </select>
        </div>

        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Backup Frequency
          </label>
          <select
            name="backup_frequency"
            value={config.backup_frequency}
            onChange={handleInputChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            API Rate Limit
          </label>
          <input
            type="number"
            name="api_rate_limit"
            value={config.api_rate_limit}
            onChange={handleInputChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Requests per hour
          </p>
        </div>

        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Session Timeout
          </label>
          <input
            type="number"
            name="session_timeout"
            value={config.session_timeout}
            onChange={handleInputChange}
            className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-lg dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
          />
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Minutes
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {(['maintenance_mode', 'debug_mode'] as const).map((field) => (
          <div
            key={field}
            className="flex items-center justify-between p-4 border border-gray-200 rounded-lg dark:border-gray-700"
          >
            <div>
              <div className="font-medium text-gray-900 dark:text-gray-100">
                {field === 'maintenance_mode'
                  ? 'Maintenance Mode'
                  : 'Debug Mode'}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {field === 'maintenance_mode'
                  ? 'Enable maintenance mode for system updates'
                  : 'Enable detailed logging for debugging'}
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={config[field]}
                onChange={() => handleToggle(field)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        ))}
      </div>

      <div className="flex justify-end pt-6 mt-8 border-t border-gray-200">
        <button
          onClick={handleSave}
          disabled={loading}
          className={`flex items-center px-6 py-2 space-x-2 text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700 ${
            loading ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          <Save className="w-4 h-4" />
          <span>{loading ? 'Saving...' : 'Save'}</span>
        </button>
      </div>
    </div>
  );
}
