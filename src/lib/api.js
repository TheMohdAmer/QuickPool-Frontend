import axios from "axios";

const BACKEND_URL =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:8086";

export const API_BASE = `${BACKEND_URL}/api`;
const apiBaseUrl = import.meta.env.DEV ? "/api" : API_BASE;

const api = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: false,
});

// Attach JWT token if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("qpr_token");

  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export function formatApiError(err) {
  const responseData = err?.response?.data;
  const detail = responseData?.detail ?? responseData?.message;

  if (detail == null) {
    return (
      err?.message ||
      "Something went wrong"
    );
  }

  if (typeof detail === "string") return detail;

  if (Array.isArray(detail)) {
    return detail
      .map((e) =>
        e && typeof e.msg === "string"
          ? e.msg
          : typeof e === "string"
          ? e
          : JSON.stringify(e)
      )
      .join(" ");
  }

  if (typeof detail === "object") {
    if (typeof detail.msg === "string") return detail.msg;

    return Object.entries(detail)
      .map(([field, message]) => {
        const readableField = field.replace(/([A-Z])/g, " $1");
        const readableMessage =
          typeof message === "string" ? message : JSON.stringify(message);
        return `${readableField}: ${readableMessage}`;
      })
      .join("; ");
  }

  return String(detail);
}

export default api;