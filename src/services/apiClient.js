import axios from "axios";
import { API } from "../constants/api";

const apiClient = axios.create({
  baseURL: API.BASE_URL,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default apiClient;