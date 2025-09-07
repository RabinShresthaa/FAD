import axiosInstance from '../../utils/axios.util';

export const getUsers = async () => {
  try {
    const response = await axiosInstance.get(`/user`);
    return response.data;
  } catch (error) {
    throw error;
  }
};
