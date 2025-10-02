import api from './axios';

export const ordersAPI = {
  createOrder: async () => {
    const response = await api.post('/orders');
    return response.data;
  },

  getOrders: async () => {
    const response = await api.get('/orders');
    return response.data;
  },

  getOrder: async (id) => {
    const response = await api.get(`/orders/${id}`);
    return response.data;
  },

  getAllOrders: async () => {
    const response = await api.get('/orders/all');
    return response.data;
  },
};
