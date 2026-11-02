import api from "@/lib/axios";
import { bannerImageUrl, postImageUrl } from "@/services/adminContentService";

const normalize = (post) => ({ ...post, image: postImageUrl(post.image) });
const normalizeBanner = (banner) => ({
  ...banner,
  title: banner.title ?? banner.name,
  image: bannerImageUrl(banner.image),
});

export const siteBannerService = {
  getAll: async () => {
    const response = await api.get("/banners");
    return (response.data.data ?? []).map(normalizeBanner);
  },
  getById: async (id) => normalizeBanner((await api.get(`/banners/${encodeURIComponent(id)}`)).data.data),
};

export const sitePostService = {
  getAll: async (params) => {
    const response = await api.get("/posts", { params });
    return { ...response.data, data: (response.data.data ?? []).map(normalize) };
  },
  getTopics: async () => (await api.get("/posts/topics")).data.topics ?? [],
  getBySlug: async (slug) => normalize((await api.get(`/posts/${encodeURIComponent(slug)}`)).data.data),
};
