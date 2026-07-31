import axios from "axios";
import { CreateUserDto, TestData } from "@/types/api.types";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api",
});

axiosInstance.interceptors.request.use((config) => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("access_token") : null;
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const apiClient = Object.assign(axiosInstance, {
  users: {
    getAll: () => axiosInstance.get("/users").then((res) => res.data),
    create: (data: CreateUserDto) =>
      axiosInstance.post("/users", data).then((res) => res.data),
  },
  test: {
    getTestData: () => axiosInstance.get("/test").then((res) => res.data),
  },
});
