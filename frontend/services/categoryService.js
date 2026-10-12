import api, { getErrorMessage } from "@/lib/axios";

const URL = "/admin/categories";

function normalize(category) {
  const imagePath = category.image || "";
  const imageName = imagePath.split("/").pop();
  const isUploadedImage = /-\d{10,}\.[^/.]+$/.test(imageName);

  return {
    ...category,
    image: !imagePath
      ? null
      : isUploadedImage || (/^https?:\/\//i.test(imagePath) && !imagePath.includes("/images/category/"))
        ? imagePath
        : imagePath.startsWith("/images/categories/")
          ? imagePath
          : `/images/categories/${imageName}`,
    parent_id: Number(category.parent_id) || null,
    order: Number(category.sort_order) || 0,
    productCount: Number(category.products_count) || 0,
    status: Number(category.status) === 1,
  };
}

function throwApiError(error) {
  const apiError = new Error(error.response?.data?.message || getErrorMessage(error));
  apiError.status = error.response?.status;
  apiError.errors = Object.fromEntries(
    Object.entries(error.response?.data?.errors || {}).map(([field, messages]) => [
      field === "sort_order" ? "order" : field,
      Array.isArray(messages) ? messages[0] : messages,
    ]),
  );
  throw apiError;
}

async function request(promise) {
  try {
    return await promise;
  } catch (error) {
    throwApiError(error);
  }
}

function toFormData({ name, slug, description, order, status, imageFile, parent_id }) {
  const formData = new FormData();
  formData.append("name", name);
  formData.append("slug", slug);
  formData.append("description", description ?? "");
  formData.append("parent_id", parent_id ?? 0);
  formData.append("sort_order", order);
  formData.append("status", status ? 1 : 0);
  if (imageFile) formData.append("image", imageFile);
  return formData;
}

export async function getCategories() {
  const response = await request(api.get(URL, { params: { per_page: 100 } }));
  return response.data.data.map(normalize);
}

export async function getCategoriesPaged({ page = 1, perPage = 10, keyword = "", status = "" } = {}) {
  const params = { page, per_page: perPage };
  if (keyword.trim()) params.keyword = keyword.trim();
  if (status !== "") params.status = status;

  const response = await request(api.get(URL, { params }));
  return { items: response.data.data.map(normalize), meta: response.data.meta };
}

export async function getCategory(id) {
  const response = await request(api.get(`${URL}/${id}`));
  return normalize(response.data.data);
}

export async function createCategory(data) {
  const response = await request(api.post(URL, toFormData(data)));
  return normalize(response.data.data);
}

export async function updateCategory(id, data) {
  const formData = toFormData(data);
  formData.append("_method", "PUT");
  const response = await request(api.post(`${URL}/${id}`, formData));
  return normalize(response.data.data);
}

export async function toggleCategoryStatus(id) {
  const response = await request(api.patch(`${URL}/${id}/status`));
  return normalize(response.data.data);
}

export async function deleteCategory(id) {
  return request(api.delete(`${URL}/${id}`));
}

export async function getTrashedCategories() {
  const response = await request(api.get(`${URL}/trashed`, { params: { per_page: 100 } }));
  return response.data.data.map(normalize);
}

export async function restoreCategory(id) {
  const response = await request(api.patch(`${URL}/${id}/restore`));
  return normalize(response.data.data);
}

export async function forceDeleteCategory(id) {
  return request(api.delete(`${URL}/${id}/force`));
}
