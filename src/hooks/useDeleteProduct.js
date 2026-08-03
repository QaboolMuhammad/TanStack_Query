import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { deleteProduct } from "../api/productApi";
import { productKeys } from "../utils/queryKeys";

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["products", "delete"],

    mutationFn: deleteProduct,

    onMutate: async (productId) => {
      await queryClient.cancelQueries({
        queryKey: productKeys.all,
      });

      const previousLists = queryClient.getQueriesData({
        queryKey: productKeys.lists(),
      });

      const previousDetail = queryClient.getQueryData(
        productKeys.detail(productId),
      );

      queryClient.setQueriesData(
        {
          queryKey: productKeys.lists(),
        },
        (oldData) => {
          if (!oldData?.products) {
            return oldData;
          }

          const productExists = oldData.products.some(
            (product) =>
              String(product.id) === String(productId),
          );

          return {
            ...oldData,

            products: oldData.products.filter(
              (product) =>
                String(product.id) !== String(productId),
            ),

            total: productExists
              ? Math.max(0, oldData.total - 1)
              : oldData.total,
          };
        },
      );

      queryClient.removeQueries({
        queryKey: productKeys.detail(productId),
        exact: true,
      });

      return {
        previousLists,
        previousDetail,
      };
    },

    onError: (_error, productId, onMutateResult) => {
      onMutateResult?.previousLists?.forEach(
        ([queryKey, previousData]) => {
          queryClient.setQueryData(queryKey, previousData);
        },
      );

      if (onMutateResult?.previousDetail !== undefined) {
        queryClient.setQueryData(
          productKeys.detail(productId),
          onMutateResult.previousDetail,
        );
      }
    },

    onSettled: async (_data, error, productId) => {
      await queryClient.invalidateQueries({
        queryKey: productKeys.lists(),
      });

      if (!error) {
        queryClient.removeQueries({
          queryKey: productKeys.detail(productId),
          exact: true,
        });
      }
    },
  });
}