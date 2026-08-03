import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { updateProduct } from "../api/productApi";
import { productKeys } from "../utils/queryKeys";

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["products", "update"],

    mutationFn: ({ id, updates }) => {
      return updateProduct(id, updates);
    },

    onMutate: async ({ id, updates }) => {
      await queryClient.cancelQueries({
        queryKey: productKeys.all,
      });

      const previousLists = queryClient.getQueriesData({
        queryKey: productKeys.lists(),
      });

      const previousDetail = queryClient.getQueryData(
        productKeys.detail(id),
      );

      queryClient.setQueriesData(
        {
          queryKey: productKeys.lists(),
        },
        (oldData) => {
          if (!oldData?.products) {
            return oldData;
          }

          return {
            ...oldData,
            products: oldData.products.map((product) =>
              String(product.id) === String(id)
                ? {
                    ...product,
                    ...updates,
                  }
                : product,
            ),
          };
        },
      );

      queryClient.setQueryData(
        productKeys.detail(id),
        (oldProduct) => {
          if (!oldProduct) {
            return oldProduct;
          }

          return {
            ...oldProduct,
            ...updates,
          };
        },
      );

      return {
        previousLists,
        previousDetail,
      };
    },

    onError: (_error, variables, onMutateResult) => {
      onMutateResult?.previousLists?.forEach(
        ([queryKey, previousData]) => {
          queryClient.setQueryData(queryKey, previousData);
        },
      );

      if (onMutateResult?.previousDetail !== undefined) {
        queryClient.setQueryData(
          productKeys.detail(variables.id),
          onMutateResult.previousDetail,
        );
      }
    },

    onSuccess: (updatedProduct) => {
      queryClient.setQueryData(
        productKeys.detail(updatedProduct.id),
        updatedProduct,
      );
    },

    onSettled: async (_data, _error, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: productKeys.lists(),
        }),

        queryClient.invalidateQueries({
          queryKey: productKeys.detail(variables.id),
        }),
      ]);
    },
  });
}