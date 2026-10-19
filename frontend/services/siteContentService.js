import api from "@/lib/axios";
import { postImageUrl } from "@/services/adminContentService";

const normalize = (post) => ({ ...post, image: postImageUrl(post.image) });

export const sitePostService = {
  getAll: async (params) => {
    const response = await api.get("/posts", { params });
    return { ...response.data, data: (response.data.data ?? []).map(normalize) };
  },
  getBySlug: async (slug) => normalize((await api.get(`/posts/${encodeURIComponent(slug)}`)).data.data),
};
