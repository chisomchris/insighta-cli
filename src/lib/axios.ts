import axios from "axios";
import { credentials } from "../utils/config.js";
const BASE_URL = "http://localhost:3000/api";
const api = axios.create({
  baseURL: BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = credentials.get("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = credentials.get("refreshToken");
        console.log("TRYING TO REFRESH TOKEN");
        const res = await axios.post(BASE_URL + "/auth/refresh", {
          refreshToken,
        });

        if (res.status === 200) {
          const { accessToken, refreshToken: newRefreshToken } = res.data.data;
          credentials.set("accessToken", accessToken);
          if (newRefreshToken) credentials.set("refreshToken", newRefreshToken);
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        credentials.delete("accessToken");
        credentials.delete("refreshToken");
        credentials.delete("username");

        console.error('\nSession expired. Please run "insighta login" again.');
        process.exit(1);
      }
    }

    return Promise.reject(error);
  },
);

export default api;
