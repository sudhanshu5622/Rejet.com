import api from "./api";

export const login = (identifier, password) => api.post("/auth/login", { identifier, password });
export const fetchMe = () => api.get("/auth/me");
export const forgotPassword = (identifier) => api.post("/auth/forgot-password", { identifier });
export const changePassword = (currentPassword, newPassword) =>
  api.post("/auth/change-password", { currentPassword, newPassword });
