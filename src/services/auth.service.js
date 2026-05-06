import apiClient from "./apiClient";
import { API } from "../constants/api";

export const login = async (data) => {
  try {
    const res = await apiClient.post(API.AUTH.LOGIN, data);
    return res.data;
  } catch (error) {
    // MOCK DATA
    return {
      token: "mock-token",
      role: data.email.includes("principal") ? "principal" : "teacher",
    };
  }
};