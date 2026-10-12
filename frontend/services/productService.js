import axios from "axios";
import { apiRequest, getAxiosConfig } from "@/lib/axios";

const normalize = (product) => {
  const imagePath = product.image || "";
  const fileName = imagePath.split("/").pop();
  const isUploaded = /-\d{10,}\.[^/.]+$/.test(fileName);

  return {
    ...product,
    image: !imagePath
      ? null
      : isUploaded ||
          (/^https?:\/\//i.test(imagePath) && !imagePath.includes("/images/product/"))
        ? imagePath
        : `/images/products/${fileName}`,
    categoryName: product.category?.name ?? "Chưa phân loại",
    brandName: product.brand?.name ?? "—",
    status: Boolean(product.status),
    price_buy: Number(product.price_buy ?? 0),
    price_sale: Number(product.price_sale ?? 0),
    qty: Number(product.qty ?? 0),
  };
};

const run = apiRequest;

function toFormData({
  category_id,
  brand_id,
  name,
  slug,
  price_buy,
  price_sale,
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
  formData.append("price_sale", price_sale ?? "");
  formData.append("qty", qty);
  formData.append("detail", detail);
  formData.append("description", description ?? "");
  formData.append("status", status ? 1 : 0);
  if (imageFile) formData.append("image", imageFile);
  return formData;
}

export async function getProductsPaged({
  page = 1,
  perPage = 10,
  keyword = "",
  status = "",
  categoryId = "",
} = {}) {
  const params = { page, per_page: perPage };
  if (keyword.trim()) params.keyword = keyword.trim();
  if (status !== "") params.status = status;
  if (categoryId !== "") params.category_id = categoryId;

  const response = await apiRequest(axios.get("/admin/products", getAxiosConfig({ params })));
  return {
    items: response.data.data.map(normalize),
    meta: response.data.meta,
  };
}

export async function getProduct(id) {
  const response = await apiRequest(axios.get(`/admin/products/${id}`, getAxiosConfig()));
  return normalize(response.data.data);
}

export async function getProductOptions() {
  const response = await apiRequest(axios.get("/admin/products/options", getAxiosConfig()));
  return response.data;
}

export async function createProduct(data) {
  const response = await run(
    axios.post("/admin/products", toFormData(data), getAxiosConfig()),
  );
  const created = response.data?.data;
  if (response.status !== 201 || !created?.id) {
    throw new Error("Máy chủ chưa xác nhận lưu món ăn vào database.");
  }
  return normalize(created);
}

export async function updateProduct(id, data) {
  const formData = toFormData(data);
  formData.append("_method", "PUT");
  const response = await run(
    axios.post(`/admin/products/${id}`, formData, getAxiosConfig()),
  );
  return normalize(response.data.data);
}

export async function toggleProductStatus(id) {
  const response = await apiRequest(axios.patch(`/admin/products/${id}/status`, {}, getAxiosConfig()));
  return normalize(response.data.data);
}

export async function deleteProduct(id) {
  await apiRequest(axios.delete(`/admin/products/${id}`, getAxiosConfig()));
}

export async function getTrashedProducts() {
  const response = await apiRequest(axios.get("/admin/products/trashed", getAxiosConfig({ params: { per_page: 100 } })));
  return response.data.data.map(normalize);
}

export async function restoreProduct(id) {
  const response = await apiRequest(axios.patch(`/admin/products/${id}/restore`, {}, getAxiosConfig()));
  return normalize(response.data.data);
}

export async function forceDeleteProduct(id) {
  await apiRequest(axios.delete(`/admin/products/${id}/force`, getAxiosConfig()));
}
