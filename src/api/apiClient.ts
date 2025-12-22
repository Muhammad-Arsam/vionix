import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api";

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// Optional: request interceptor to attach auth token if you use one
apiClient.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem("auth_token");
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (e) { /* ignore */ }
  return config;
});

// Optional: response interceptor for global error handling (simplified)
apiClient.interceptors.response.use(
  (res) => res,
  (err) => {
    // you can add global handling, e.g. logout on 401
    // if (err.response?.status === 401) { /* handle token expired */ }
    return Promise.reject(err);
  }
);

export default apiClient;
