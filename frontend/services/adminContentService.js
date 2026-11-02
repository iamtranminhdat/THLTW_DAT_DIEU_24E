import api from "@/lib/axios";

const apiOrigin = (api.defaults.baseURL || "").replace(/\/api\/?$/, "");
const imageUrl = (value, folder) => {
  if (!value) return null;
  if (/^https?:\/\//i.test(value)) return value;
  const fileName = value.split("/").pop();
  return /-\d{10,}\.[^/.]+$/.test(fileName)
    ? `${apiOrigin}/images/${folder}/${fileName}`
    : `/images/${folder}/${fileName}`;
};

export const bannerImageUrl = (value) => imageUrl(value, "banners");
export const postImageUrl = (value) => imageUrl(value, "posts");

const createCrudService = (path, normalize = (item) => item) => ({
  getAll: async (params) => {
    const response = await api.get(path, { params });
    return { ...response.data, data: (response.data.data ?? []).map(normalize) };
  },
  getById: async (id) => {
    const response = await api.get(`${path}/${id}`);
    return normalize(response.data.data);
  },
  create: async (data) => {
    const response = await api.post(path, data);
    return normalize(response.data.data);
  },
  update: async (id, data) => {
    const response = await api.post(`${path}/${id}`, data);
    return normalize(response.data.data);
  },
  toggleStatus: async (id) => {
    const response = await api.patch(`${path}/${id}/status`);
    return normalize(response.data.data);
  },
  remove: (id) => api.delete(`${path}/${id}`),
  getTrashed: async (params) => {
    const response = await api.get(`${path}/trashed`, { params });
    return { ...response.data, data: (response.data.data ?? []).map(normalize) };
  },
  restore: (id) => api.patch(`${path}/${id}/restore`),
  forceDelete: (id) => api.delete(`${path}/${id}/force`),
});

export const bannerService = createCrudService("/admin/banners", (banner) => ({
  ...banner,
  image: bannerImageUrl(banner.image),
  status: Number(banner.status) === 1,
}));

export const postService = {
  ...createCrudService("/admin/posts", (post) => ({
    ...post,
    image: postImageUrl(post.image),
    status: Number(post.status) === 1,
    topic_name: post.topic?.name ?? "Chưa phân chủ đề",
  })),
  getOptions: async () => (await api.get("/admin/posts/options")).data,
};

export const contactService = {
  getAll: (params) => api.get("/admin/contacts", { params }),
  getTrashed: (params) => api.get("/admin/contacts/trashed", { params }),
  getById: (id) => api.get(`/admin/contacts/${id}`),
  toggleRead: (id) => api.patch(`/admin/contacts/${id}/read`),
  remove: (id) => api.delete(`/admin/contacts/${id}`),
  restore: (id) => api.patch(`/admin/contacts/${id}/restore`),
  forceDelete: (id) => api.delete(`/admin/contacts/${id}/force`),
};

export const reviewService = {
  getAll: (params) => api.get("/admin/reviews", { params }),
  getById: (id) => api.get(`/admin/reviews/${id}`),
  toggleVisibility: (id) => api.patch(`/admin/reviews/${id}/visibility`),
};
