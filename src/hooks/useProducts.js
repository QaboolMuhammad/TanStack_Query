import {
  keepPreviousData,
  useQuery,
} from "@tanstack/react-query";
import { getProducts } from "../api/productApi";
import { productKeys } from "../utils/queryKeys";

export function useProducts(filters = {}) {
  return useQuery({
    queryKey: productKeys.list(filters),

    queryFn: () => getProducts(filters),

    staleTime: 2 * 60 * 1000,

    gcTime: 10 * 60 * 1000,

    retry: 2,

    refetchOnWindowFocus: true,

    refetchOnReconnect: true,

    placeholderData: keepPreviousData,
  });
}