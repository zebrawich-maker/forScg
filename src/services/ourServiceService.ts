// src/services/ourServiceService.ts
import api from "../api/api";
import { Service } from "../types/Service";

export const ourServiceService = {
  async getAll(): Promise<Service[]> {
    try {
      const res = await api.get<Service[]>("");
      return res.data.services;
    } catch (err: any) {
      console.error("ourServiceService.getAll error:", err);
      throw new Error(err?.message ?? "Failed to load services");
    }
  },

  async getById(id: string | number): Promise<Service> {
    try {
      const res = await api.get<Service>(`/services/${id}`);
      return res.data;
    } catch (err: any) {
      console.error("ourServiceService.getById error:", err);
      if (err?.response?.status === 404) throw new Error("Service not found");
      throw new Error(err?.message ?? "Failed to load service");
    }
  }
};
