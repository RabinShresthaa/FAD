import axiosInstance from '../../utils/axios.util';

export const generateReport = async (token: string, data: any) => {
  try {
    const response = await axiosInstance.post(
      `/report`,
      {
        reportType: 'overview',
        dateRange: {
          start: '2025-09-01',
          end: '2025-09-11',
        },
        params: {
          timeframe: '7d',
          filter: 'all',
        },
        data,
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};
