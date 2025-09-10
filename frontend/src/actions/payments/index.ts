import axiosInstance from '../../utils/axios.util';

export const getPayments = async (token: string) => {
  try {
    const response = await axiosInstance.get(`/payment`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};
