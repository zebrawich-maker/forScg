import { useQuery } from "@tanstack/react-query";
import api from "../api/api";
import { Product } from "../types/Product";
import { productService } from "../services/productService";

export default function useFeaturedProducts() {
  return useQuery<Product[]>({
    queryKey: ["featuredProducts"],
    queryFn: productService.getAll,
    staleTime: 1000 * 60 * 2
  });
}
