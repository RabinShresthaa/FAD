import { ViewAdType } from '../../types';
import axiosInstance from '../../utils/axios.util';

export const getAds = async () => {
  try {
    const response = await axiosInstance.get(`/ads`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const createAds = async (formData: FormData) => {
  try {
    const response = await axiosInstance.post(`/ads/create`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const createViewAd = async (viewAd: ViewAdType) => {
  try {
    const response = await axiosInstance.post(`/ads/view`, viewAd);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateAds = async (id: number, formData: FormData) => {
  try {
    const response = await axiosInstance.patch(`/ads/` + id, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateAdStatus = async (id: number, status: string) => {
  try {
    const response = await axiosInstance.patch(`/ads/${id}/status`, { status });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteAds = async (id: number) => {
  try {
    const response = await axiosInstance.delete(`/ads/` + id);
    return response.data;
  } catch (error) {
    throw error;
  }
};
