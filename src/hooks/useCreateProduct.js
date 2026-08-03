import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { createProduct } from "../api/productApi";
import { productKeys } from "../utils/queryKeys";

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["products", "create"],

    mutationFn: createProduct,

    onSuccess: async (createdProduct) => {
      queryClient.setQueryData(
        productKeys.detail(createdProduct.id),
        createdProduct,
      );

      await queryClient.invalidateQueries({
        queryKey: productKeys.lists(),
      });
    },
  });
}