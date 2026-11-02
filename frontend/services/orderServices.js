import api from "@/lib/axios";

const URL = "/orders";

const orderService = {
  create: (payload) => api.post(URL, payload),
  completeMockMomoPayment: (id, result) => api.post(`/payments/momo/mock/${id}/complete`, { result }),
  getMyOrders: (params) => api.get("/user/orders", { params }),
  getMyOrderById: (id) => api.get(`/user/orders/${id}`),
  getAll: (params) => api.get(URL, { params }),
  getTrash: (params) => api.get(`${URL}/trash`, { params }),
  getById: (id) => api.get(`${URL}/${id}`),
  updateStatus: (id, status) => api.put(`${URL}/${id}`, { status }),
  updatePaymentStatus: (id, payment_status) => api.put(`${URL}/${id}`, { payment_status }),
  remove: (id) => api.delete(`${URL}/${id}`),
  restore: (id) => api.post(`${URL}/${id}/restore`),
  forceDelete: (id) => api.delete(`${URL}/trash/${id}`),
};

export default orderService;
