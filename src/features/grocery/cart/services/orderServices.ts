import { BASE_URL } from '../../../../services/config';
import { appAxios } from '../../../../shared/services/apiInterceptors';

interface CreateOrderPayload {
  items: any;
  totalPrice: number;
  branch: string;
}
export const createOrder = async (payload: CreateOrderPayload) => {
  try {
    const response = await appAxios.post(`${BASE_URL}/order`, payload);
    return response.data;
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : String(error));
  }
};

export const getOrders = async (userId: string) => {
  try {
    const response = await appAxios.get(
      `${BASE_URL}/order?customerId=${userId}`,
    );
    return response.data;
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : String(error));
  }
};

export const getOrderById = async (orderId: string) => {
  try {
    const response = await appAxios.get(`${BASE_URL}/order/${orderId}`);
    return response.data;
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : String(error));
  }
};
