import axios from "axios";
 
// Tạo một "bản axios" riêng cho dự án, cấu hình sẵn địa chỉ API và header chung
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL, // http://localhost:8000/api
  headers: {
    Accept: "application/json", // bắt Laravel luôn trả về JSON, kể cả khi lỗi
  },
  timeout: 10000, // quá 10 giây không phản hồi thì báo lỗi
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = window.localStorage.getItem("auth_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
 
export default api;
 
// Lấy câu thông báo lỗi dễ hiểu từ lỗi axios
export function getErrorMessage(error) {
  if (error.response) {
    // Server có trả lời nhưng mã lỗi 4xx, 5xx
    return error.response.data?.message || `Lỗi ${error.response.status}`;
  }
  // Không nhận được phản hồi: backend chưa chạy, sai địa chỉ, bị chặn CORS...
  return "Không kết nối được API. Kiểm tra backend Laravel đã chạy chưa.";
}
 
// Lỗi 422 của Laravel: { errors: { name: ["..."] } }  ->  { name: "..." }
export function getFieldErrors(error) {
  const errors = error.response?.data?.errors || {};
  return Object.fromEntries(Object.entries(errors).map(([field, list]) => [field, list[0]]));
}
