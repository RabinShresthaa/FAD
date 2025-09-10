import axiosInstance from '../../utils/axios.util';

export const getUsers = async (token: string) => {
  try {
    const response = await axiosInstance.get(`/user`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};
