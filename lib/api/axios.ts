import axios, { AxiosError } from "axios";
import type { ApiError } from "@/types/api";

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("access_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string; code?: string }>) => {
    const normalizedError: ApiError = {
      message:
        error.response?.data?.message ||
        error.message ||
        "خطایی در ارتباط با سرور رخ داد",
      status: error.response?.status,
      code: error.response?.data?.code ?? error.code,
    };

    return Promise.reject(normalizedError);
  }
);
