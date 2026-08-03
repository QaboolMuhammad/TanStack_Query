import { useQuery } from "@tanstack/react-query";
import { getProductById } from "../api/productApi";
import { productKeys } from "../utils/queryKeys";

export function useProduct(productId) {
  return useQuery({
    queryKey: productKeys.detail(productId),
    queryFn: () => getProductById(productId),

    enabled: Boolean(productId),
    staleTime: 2 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    retry: 2,
  });
}