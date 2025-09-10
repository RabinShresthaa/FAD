import axiosInstance from '../../utils/axios.util';

export const getPayments = async () => {
  try {
    const response = await axiosInstance.get(`/payment`);
    return response.data;
  } catch (error) {
    throw error;
  }
};
