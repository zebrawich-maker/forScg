// src/api/api.ts
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://gist.githubusercontent.com/zebrawich-maker/8472c9a9f22644a66de1798340744605/raw/0b0dde8836cb37364a30a995c76d0a4c3d732107/gistfile1.txt",
  timeout: 10000,
});

/* =========================
   ✅ REQUEST: attach token
   ========================= */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/* =========================
   (optional) delay response
   ========================= */
api.interceptors.response.use(
  async (response) => {
    await new Promise((r) => setTimeout(r, 1000));
    return response;
  },
  (error) => Promise.reject(error)
);

export default api;
