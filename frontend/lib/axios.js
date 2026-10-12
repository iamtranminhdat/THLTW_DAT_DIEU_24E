export function getAxiosConfig(options = {}) {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  return {
    ...options,
    baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api",
    timeout: options.timeout ?? 15000,
    headers: {
      Accept: "application/json",
      ...options.headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  };
}

export async function apiRequest(request) {
  try {
    return await request;
  } catch (error) {
    const status = error.response?.status ?? 0;
    const data = error.response?.data ?? {};
    const errors = Object.fromEntries(
      Object.entries(data.errors ?? {}).map(([field, messages]) => [
        field,
        Array.isArray(messages) ? messages[0] : messages,
      ]),
    );

    const message = status === 0
      ? error.code === "ECONNABORTED"
        ? "Máy chủ phản hồi quá lâu. Hãy thử lại."
        : "Không kết nối được máy chủ. Hãy kiểm tra backend đã chạy chưa (hoặc cấu hình CORS)."
      : data.message ?? error.message ?? "Có lỗi xảy ra.";

    throw Object.assign(new Error(message, { cause: error }), { status, errors });
  }
}

export function getErrorMessage(error, fallback = "Có lỗi xảy ra.") {
  return error?.message || fallback;
}

export function getFieldErrors(error) {
  return error?.errors ?? {};
}
