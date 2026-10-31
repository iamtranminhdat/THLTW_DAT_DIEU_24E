import api from "@/lib/axios";

let cachedUserId = null;
let favoriteIdsRequest = null;

const customerProductService = {
  getFavoriteIds: async (userId) => {
    if (!userId) return [];
    if (cachedUserId !== userId || !favoriteIdsRequest) {
      cachedUserId = userId;
      favoriteIdsRequest = api.get("/user/favorites/ids").then(({ data }) => (data.ids ?? []).map(Number)).catch((error) => {
        favoriteIdsRequest = null;
        throw error;
      });
    }
    return favoriteIdsRequest;
  },
  getFavorites: () => api.get("/user/favorites"),
  addFavorite: async (id) => {
    const response = await api.post(`/user/favorites/${id}`);
    favoriteIdsRequest = favoriteIdsRequest?.then((ids) => [...new Set([...ids, Number(id)])]) ?? null;
    return response;
  },
  removeFavorite: async (id) => {
    const response = await api.delete(`/user/favorites/${id}`);
    favoriteIdsRequest = favoriteIdsRequest?.then((ids) => ids.filter((favoriteId) => favoriteId !== Number(id))) ?? null;
    return response;
  },
  getReviews: (id) => api.get(`/products/${id}/reviews`),
  getMyReview: (id) => api.get(`/user/products/${id}/review`),
  saveReview: (id, payload) => api.post(`/user/products/${id}/review`, payload),
};

export default customerProductService;
