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
  if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
    return "API phản hồi quá chậm. Đơn hàng có thể đã được cập nhật; hãy thử lại để kiểm tra trạng thái.";
  }
  return "Không nhận được phản hồi từ API. Kiểm tra URL API, kết nối mạng hoặc cấu hình CORS.";
}
 
// Lỗi 422 của Laravel: { errors: { name: ["..."] } }  ->  { name: "..." }
export function getFieldErrors(error) {
  const errors = error.response?.data?.errors || {};
  return Object.fromEntries(Object.entries(errors).map(([field, list]) => [field, list[0]]));
}
