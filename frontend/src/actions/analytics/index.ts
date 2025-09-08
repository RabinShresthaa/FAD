import axiosInstance from '../../utils/axios.util';

export const getAnalytics = async () => {
  try {
    const response = await axiosInstance.get(`/analytics`);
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
