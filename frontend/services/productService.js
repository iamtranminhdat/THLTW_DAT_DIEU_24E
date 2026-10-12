import api, { getErrorMessage } from "@/lib/axios";

const URL = "/admin/products";

function normalize(product) {
  const imagePath = product.image || "";
  const fileName = imagePath.split("/").pop();
  const isUploaded = /-\d{10,}\.[^/.]+$/.test(fileName);

  return {
    ...product,
    image: !imagePath
      ? null
      : isUploaded
        ? imagePath
        : /^https?:\/\//i.test(imagePath) && !/\/(?:brand|images\/product)\//i.test(imagePath)
          ? imagePath
          : `/images/products/${fileName}`,
    categoryName: product.category?.name ?? "Chưa phân loại",
    brandName: product.brand?.name ?? "—",
    status: Number(product.status) === 1,
    price_buy: Number(product.price_buy ?? 0),
    price_sale: product.price_sale == null ? null : Number(product.price_sale),
    is_sale: Boolean(product.is_sale),
    qty: Number(product.qty ?? 0),
  };
}

function throwApiError(error) {
  const apiError = new Error(error.response?.data?.message || getErrorMessage(error));
  apiError.status = error.response?.status;
  apiError.errors = Object.fromEntries(
    Object.entries(error.response?.data?.errors || {}).map(([field, messages]) => [
      field,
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

function toFormData({
  category_id,
  brand_id,
  name,
  slug,
  price_buy,
  price_sale,
  is_sale,
  qty,
  detail,
  description,
  status,
  imageFile,
}) {
  const formData = new FormData();
  formData.append("category_id", category_id);
  formData.append("brand_id", brand_id);
  formData.append("name", name);
  formData.append("slug", slug);
  formData.append("price_buy", price_buy);
  formData.append("is_sale", is_sale ? 1 : 0);
  formData.append("price_sale", price_sale ?? "");
  formData.append("qty", qty);
  formData.append("detail", detail);
  formData.append("description", description ?? "");
  formData.append("status", status ? 1 : 0);
  if (imageFile) formData.append("image", imageFile);
  return formData;
}

export async function getProductsPaged({ page = 1, perPage = 10, keyword = "", status = "", categoryId = "", brandId = "" } = {}) {
  const params = { page, per_page: perPage };
  if (keyword.trim()) params.keyword = keyword.trim();
  if (status !== "") params.status = status;
  if (categoryId !== "") params.category_id = categoryId;
  if (brandId !== "") params.brand_id = brandId;

  const response = await request(api.get(URL, { params }));
  return { items: response.data.data.map(normalize), meta: response.data.meta };
}

export async function getProduct(id) {
  const response = await request(api.get(`${URL}/${id}`));
  return normalize(response.data.data);
}

export async function getProductOptions() {
  const response = await request(api.get(`${URL}/options`));
  return response.data;
}

export async function getMenuOptions() {
  const response = await request(api.get("/menu/options"));
  return response.data;
}

export async function getMenuProducts(params) {
  const response = await request(api.get("/menu/products", { params }));
  return {
    items: (response.data.data ?? []).map(normalize),
    meta: response.data.meta,
  };
}

export async function createProduct(data) {
  const response = await request(api.post(URL, toFormData(data)));
  const created = response.data?.data;
  if (response.status !== 201 || !created?.id) {
    throw new Error("Máy chủ chưa xác nhận lưu món ăn vào database.");
  }
  return normalize(created);
}

export async function updateProduct(id, data) {
  const formData = toFormData(data);
  formData.append("_method", "PUT");
  const response = await request(api.post(`${URL}/${id}`, formData));
  return normalize(response.data.data);
}

export async function toggleProductStatus(id) {
  const response = await request(api.patch(`${URL}/${id}/status`));
  return normalize(response.data.data);
}

export async function toggleProductSale(id) {
  const response = await request(api.patch(`${URL}/${id}/sale`));
  return normalize(response.data.data);
}

export async function deleteProduct(id) {
  return request(api.delete(`${URL}/${id}`));
}

export async function getTrashedProducts() {
  const response = await request(api.get(`${URL}/trashed`, { params: { per_page: 100 } }));
  return response.data.data.map(normalize);
}

export async function restoreProduct(id) {
  const response = await request(api.patch(`${URL}/${id}/restore`));
  return normalize(response.data.data);
}

export async function forceDeleteProduct(id) {
  return request(api.delete(`${URL}/${id}/force`));
}
