import axios from "axios";
import { apiRequest, getAxiosConfig } from "@/lib/axios";

const normalize = (c) => {
  const imagePath = c.image || "";
  const fileName = imagePath.split("/").pop();
  const isUploadedImage = /-\d{10,}\.[^/.]+$/.test(fileName);
  const image = !imagePath
    ? null
    : isUploadedImage ||
        (/^https?:\/\//i.test(imagePath) && !imagePath.includes("/images/category/"))
      ? imagePath
      : `/images/categories/${fileName}`;

  return {
    ...c,
    image,
    order: c.sort_order,
    productCount: c.products_count ?? 0,
    status: Boolean(c.status),
  };
};

const run = (promise) =>
  apiRequest(promise).catch((err) => {
    if (err.errors?.sort_order) {
      err.errors.order = err.errors.sort_order;
      delete err.errors.sort_order;
    }
    throw err;
  });

function toFormData({ name, slug, description, order, status, imageFile, parent_id }) {
  const fd = new FormData();
  fd.append("name", name);
  fd.append("slug", slug);
  fd.append("description", description ?? "");
  fd.append("parent_id", parent_id ?? 0);
  fd.append("sort_order", order);
  fd.append("status", status ? 1 : 0);
  if (imageFile) fd.append("image", imageFile);
  return fd;
}

export const getCategories = async () => {
  const res = await apiRequest(axios.get("/admin/categories", getAxiosConfig({ params: { per_page: 100 } })));
  return res.data.data.map(normalize);
};

export const getCategoriesPaged = async ({
  page = 1,
  perPage = 5,
  keyword = "",
  status = "", // "" = tất cả, "1" = hiển thị, "0" = ẩn
} = {}) => {
  const params = { page, per_page: perPage };
  if (keyword.trim()) params.keyword = keyword.trim();
  if (status !== "") params.status = status;

  const res = await apiRequest(axios.get("/admin/categories", getAxiosConfig({ params })));

  return {
    items: res.data.data.map(normalize),
    meta: res.data.meta,
  };
};

export const getCategory = async (id) => {
  const res = await apiRequest(axios.get(`/admin/categories/${id}`, getAxiosConfig()));
  return normalize(res.data.data);
};

export const createCategory = async (data) => {
  const res = await run(
    axios.post("/admin/categories", toFormData(data), getAxiosConfig()),
  );
  return normalize(res.data.data);
};

export const updateCategory = async (id, data) => {
  const fd = toFormData(data);
  fd.append("_method", "PUT");
  const res = await run(axios.post(`/admin/categories/${id}`, fd, getAxiosConfig()));
  return normalize(res.data.data);
};

export const toggleCategoryStatus = async (id) => {
  const res = await apiRequest(axios.patch(`/admin/categories/${id}/status`, {}, getAxiosConfig()));
  return normalize(res.data.data);
};

export const deleteCategory = async (id) => {
  await apiRequest(axios.delete(`/admin/categories/${id}`, getAxiosConfig()));
};

export const getTrashedCategories = async () => {
  const res = await apiRequest(axios.get("/admin/categories/trashed", getAxiosConfig({ params: { per_page: 100 } })));
  return res.data.data.map(normalize);
};

export const restoreCategory = async (id) => {
  const res = await apiRequest(axios.patch(`/admin/categories/${id}/restore`, {}, getAxiosConfig()));
  return normalize(res.data.data);
};

export const forceDeleteCategory = async (id) => {
  await apiRequest(axios.delete(`/admin/categories/${id}/force`, getAxiosConfig()));
};
