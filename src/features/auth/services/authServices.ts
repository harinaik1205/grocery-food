import axios from 'axios';
import { BASE_URL } from '../../../services/config';
import { mmkvStorage } from '../../../shared/utils/storage';
import { resetAndNavigate } from '../../../shared/utils/navigation';

export const sendOtp = async (phone: string) => {
  try {
    const response = await axios.post(`${BASE_URL}/customer/login`, {
      phone,
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error.message || error.data.message);
  }
};

export const refreshToken = async () => {
  try {
    const refreshToken = mmkvStorage.getItem('refreshToken');
    const response = await axios.post(`${BASE_URL}/refresh-token`, {
      refreshToken,
    });

    const newAccessToken = response.data.accessToken;
    const newRefreshToken = response.data.refreshToken;

    mmkvStorage.setItem('accessToken', newAccessToken);
    mmkvStorage.setItem('refreshToken', newRefreshToken);
    return newAccessToken;
  } catch (error) {
    console.log('Refresh token error', error);
    resetAndNavigate('login');
  }
};
