import api from "@/lib/axios"

const URL = "/brands";

const brandService = {
    getAll: (params) => api.get(URL, { params }),
    getTrash: (params) => api.get(`${URL}/trash`, { params }),
    getById: (id) => api.get(`${URL}/${id}`),
    create: (data) => api.post(URL, data),
    update: (id, data) => {
        data.set("_method", "PUT");
        return api.post(`${URL}/${id}`, data);
    },
    remove: (id) => api.delete(`${URL}/${id}`),
    restore: (id) => api.post(`${URL}/${id}/restore`),
    forceDelete: (id) => api.delete(`${URL}/trash/${id}`),
}
export default brandService;
