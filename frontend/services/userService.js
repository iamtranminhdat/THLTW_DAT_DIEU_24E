import api from "@/lib/axios";

const URL = "/admin/users";

const userService = {
  getAll: (params) => api.get(URL, { params }),
  getById: (id, params) => api.get(`${URL}/${id}`, { params }),
  toggleStatus: (id) => api.patch(`${URL}/${id}/status`),
};

export default userService;
