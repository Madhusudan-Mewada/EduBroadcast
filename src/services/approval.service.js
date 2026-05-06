import apiClient from "./apiClient";

export const approveContent = async (id) => {
  try {
    const res = await apiClient.post(`/api/content/${id}/approve`);
    return res.data;
  } catch (err) {
    // Mock network delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { success: true, id };
  }
};

export const rejectContent = async (id, reason) => {
  try {
    const res = await apiClient.post(`/api/content/${id}/reject`, { reason });
    return res.data;
  } catch (err) {
    // Mock network delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { success: true, id, reason };
  }
};