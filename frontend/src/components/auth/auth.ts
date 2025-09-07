import axiosInstance from '../../utils/axios.util';

export const loginUser = async (email: string, password: string) => {
  try {
    const response = await axiosInstance.post(`/auth/login`, {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const signUpUser = async (
  name: string,
  email: string,
  password: string
) => {
  try {
    const response = await axiosInstance.post(`/auth/login`, {
      name,
      email,
      password,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const verifyEmail = async (email: string, code: string) => {
  try {
    const response = await axiosInstance.patch(`/auth/verify-email`, {
      email,
      code,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};
