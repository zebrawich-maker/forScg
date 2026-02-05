// src/services/contactService.ts
import api from "../api/api";
import { ContactPayload } from "../types/Contact";

export const contactService = {
  async submitContact(payload: ContactPayload): Promise<{ success: boolean; id?: string }> {
    try {
      const res = await api.post("/contacts", payload);
      return res.data;
    } catch (err: any) {
      console.error("contactService.submitContact error:", err);
      throw new Error(err?.message ?? "Failed to send contact");
    }
  }
};
