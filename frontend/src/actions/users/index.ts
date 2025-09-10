import axiosInstance from '../../utils/axios.util';

export const getUser = async (token: string) => {
  try {
    const response = await axiosInstance.get(`/user`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getUsers = async (token: string) => {
  try {
    const response = await axiosInstance.get(`/user/all`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};
