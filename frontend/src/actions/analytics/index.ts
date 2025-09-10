import axiosInstance from '../../utils/axios.util';

export const getAnalytics = async (timeframe: string) => {
  try {
    const response = await axiosInstance.get(`/analytics/` + timeframe);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getDashboardAnalytics = async () => {
  try {
    const response = await axiosInstance.get(`/analytics/dashboard`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getUserAnalytics = async () => {
  try {
    const response = await axiosInstance.get(`/analytics/user`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getTransactionAnalytics = async () => {
  try {
    const response = await axiosInstance.get(`/analytics/transaction`);
    return response.data;
  } catch (error) {
    throw error;
  }
};
