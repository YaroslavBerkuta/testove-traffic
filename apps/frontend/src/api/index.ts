import axios, { AxiosError, AxiosInstance } from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3002/api";
const API_KEY = import.meta.env.VITE_API_KEY;

export const TOKEN_KEY = "auth_token";

export interface ApiError {
  message: string;
  status?: number;
  data?: unknown;
}

export const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10_000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

api.interceptors.request.use(
  (config) => {
    if (API_KEY) {
      config.headers["x-api-key"] = API_KEY;
    }

    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const apiError: ApiError = {
      message:
        (error.response?.data as Record<string, unknown>)?.message as string ??
        error.message ??
        "Request failed",
      status: error.response?.status,
      data: error.response?.data,
    };

    return Promise.reject(apiError);
  },
);
