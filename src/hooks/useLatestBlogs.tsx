import { useQuery } from "@tanstack/react-query";
import { Blog , PagedResult} from "../types/Blog";
import { blogService } from "../services/blogService";

interface UseLatestBlogsParams {
  page?: number;
  size?: number;
  categoryId?: number;
  tagId?: number;
}

export default function useLatestBlogs({
  page = 1,
  size = 9,
  categoryId,
  tagId,
}: UseLatestBlogsParams = {}) {
  return useQuery<PagedResult<Blog>>({
    queryKey: ["blogs", page, size, categoryId, tagId],
    queryFn: () =>
    blogService.getAll({
      page,
      size,
    }),
   
  });
}
