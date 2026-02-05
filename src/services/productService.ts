// src/services/productService.ts
import api from "../api/api";
import { Product } from "../types/Product";

/**
 * productService: ฟังก์ชัน CRUD / query เกี่ยวกับ product
 */
export const productService = {
  async getAll(): Promise<Product[]> {
    try {
      const res = await api.get<Product[]>("");
      return res.data.products;
    } catch (err: any) {
      console.error("productService.getAll error:", err);
      throw new Error(err?.message ?? "Failed to load products");
    }
  },

  async getFeatured(): Promise<Product[]> {
    try {
      // ถ้า mock ใช้ /featuredProducts หรือ query param ?featured=true => ปรับได้
      const res = await api.get<Product[]>("/featuredProducts");
      return res.data;
    } catch (err: any) {
      console.error("productService.getFeatured error:", err);
      throw new Error(err?.message ?? "Failed to load featured products");
    }
  },

  async getById(id: string | number): Promise<Product> {
    try {
      const res = await api.get<Product>(`/products/${id}`);
      return res.data;
    } catch (err: any) {
      console.error(`productService.getById(${id}) error:`, err);
      if (err?.response?.status === 404) throw new Error("Product not found");
      throw new Error(err?.message ?? "Failed to load product");
    }
  },

  async search(q: string, limit = 20): Promise<Product[]> {
    try {
      const res = await api.get<Product[]>("/products", { params: { q, _limit: limit } });
      return res.data;
    } catch (err: any) {
      console.error("productService.search error:", err);
      throw new Error(err?.message ?? "Search failed");
    }
  },

  // Admin / write ops (example)
  async create(payload: Partial<Product>): Promise<Product> {
    try {
      const res = await api.post<Product>("/products", payload);
      return res.data;
    } catch (err: any) {
      console.error("productService.create error:", err);
      throw new Error(err?.message ?? "Create product failed");
    }
  },

  async update(id: string | number, payload: Partial<Product>): Promise<Product> {
    try {
      const res = await api.put<Product>(`/products/${id}`, payload);
      return res.data;
    } catch (err: any) {
      console.error("productService.update error:", err);
      throw new Error(err?.message ?? "Update product failed");
    }
  },

  async remove(id: string | number): Promise<void> {
    try {
      await api.delete(`/products/${id}`);
    } catch (err: any) {
      console.error("productService.remove error:", err);
      throw new Error(err?.message ?? "Delete product failed");
    }
  },
};
