// src/services/blogService.ts
import api from "../api/api";
import {
  Blog,
  ArticleDetail,
  PagedResult,
} from "../types/Blog";

export const blogService = {
  /** 🔹 list บทความ (pagination, filter ได้) */
  async getAll(params?: {
    page?: number;
    size?: number;
    categoryId?: number;
    tagId?: number;
  }): Promise<PagedResult<Blog>> {
    const res = await api.get<PagedResult<Blog>>(
      "",
      { params }
    );
    return res.data.articles;
  },

  /** 🔹 latest articles */
  async getLatest(limit = 3): Promise<Blog[]> {
    const res = await api.get<PagedResult<Blog>>(
      "/articles",
      {
        params: {
          page: 1,
          size: limit,
        },
      }
    );
    return res.data.items;
  },

  /** 🔹 detail by slug */
  async getBySlug(slug: string): Promise<ArticleDetail> {
    const res = await api.get<ArticleDetail>(
      `/articles/slug/${slug}`
    );
    return res.data;
  },

  /** 🔹 related articles */
  async getRelated(id: number): Promise<Blog[]> {
    const res = await api.get<Blog[]>(
      `/articles/${id}/related`
    );
    return res.data;
  },
};
