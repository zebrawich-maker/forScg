// src/auth/authService.ts
import api from "../api/api";
import { AuthUser } from "../types/authTypes";

export const authService = {
  async login(email: string, password: string): Promise<AuthUser> {
    const res = await api.post("/auth/login", {
      email,
      password,
    });

    // accessToken มาจาก backend
    localStorage.setItem("accessToken", res.data.accessToken);

    return res.data.user;
  },

  async me(): Promise<AuthUser> {
    const res = await api.get("/auth/me");
    return res.data;
  },

  logout() {
    localStorage.removeItem("accessToken");
  },
};
