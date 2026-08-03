import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  CloudCog,
  LoaderCircle,
  PackagePlus,
  RefreshCw,
} from "lucide-react";
import EmptyState from "../components/common/EmptyState";
import ErrorState from "../components/common/ErrorState";
import LoadingSkeleton from "../components/common/LoadingSkeleton";
import PageHeader from "../components/common/PageHeader";
import Toast from "../components/common/Toast";
import DeleteProductModal from "../components/products/DeleteProductModal";
import Pagination from "../components/products/Pagination";
import ProductFilters from "../components/products/ProductFilters";
import ProductFormModal from "../components/products/ProductFormModal";
import ProductTable from "../components/products/ProductTable";
import { useCreateProduct } from "../hooks/useCreateProduct";
import { useDeleteProduct } from "../hooks/useDeleteProduct";
import { useProducts } from "../hooks/useProducts";
import { useUpdateProduct } from "../hooks/useUpdateProduct";

const PRODUCTS_PER_PAGE = 6;

export default function ProductsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState("desc");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] =
    useState(null);

  const [productToDelete, setProductToDelete] =
    useState(null);

  const [toast, setToast] = useState(null);

  const filters = useMemo(
    () => ({
      page,
      limit: PRODUCTS_PER_PAGE,
      search,
      category,
      sortBy,
      order,
    }),
    [page, search, category, sortBy, order],
  );

  const productsQuery = useProducts(filters);
  const createProductMutation = useCreateProduct();
  const updateProductMutation = useUpdateProduct();
  const deleteProductMutation = useDeleteProduct();

  const products = productsQuery.data?.products ?? [];
  const totalProducts = productsQuery.data?.total ?? 0;

  const totalPages = Math.max(
    1,
    Math.ceil(totalProducts / PRODUCTS_PER_PAGE),
  );

  const isSaving =
    createProductMutation.isPending ||
    updateProductMutation.isPending;

  useEffect(() => {
    if (
      !productsQuery.isPending &&
      page > totalPages
    ) {
      setPage(totalPages);
    }
  }, [page, totalPages, productsQuery.isPending]);

  const closeToast = useCallback(() => {
    setToast(null);
  }, []);

  function showToast(message, type = "success") {
    setToast({
      id: Date.now(),
      message,
      type,
    });
  }

  function handleSearch(nextSearch) {
    setSearch(nextSearch);
    setPage(1);
  }

  function handleCategoryChange(nextCategory) {
    setCategory(nextCategory);
    setPage(1);
  }

  function handleSortChange(nextSortBy, nextOrder) {
    setSortBy(nextSortBy);
    setOrder(nextOrder);
    setPage(1);
  }

  function clearFilters() {
    setSearch("");
    setCategory("all");
    setSortBy("createdAt");
    setOrder("desc");
    setPage(1);
  }

  function openAddModal() {
    setEditingProduct(null);
    setIsFormOpen(true);
  }

  function openEditModal(product) {
    setEditingProduct(product);
    setIsFormOpen(true);
  }

  function closeFormModal() {
    if (isSaving) {
      return;
    }

    setIsFormOpen(false);
    setEditingProduct(null);
  }

  function handleFormSubmit(formValues) {
    if (editingProduct) {
      updateProductMutation.mutate(
        {
          id: editingProduct.id,
          updates: formValues,
        },
        {
          onSuccess: (updatedProduct) => {
            setIsFormOpen(false);
            setEditingProduct(null);

            showToast(
              `${updatedProduct.title} was updated successfully.`,
            );
          },

          onError: (error) => {
            showToast(
              error.message ||
                "Product could not be updated.",
              "error",
            );
          },
        },
      );

      return;
    }

    createProductMutation.mutate(
      {
        ...formValues,
        createdAt: new Date().toISOString(),
      },
      {
        onSuccess: (createdProduct) => {
          setIsFormOpen(false);
          setPage(1);

          showToast(
            `${createdProduct.title} was added successfully.`,
          );
        },

        onError: (error) => {
          showToast(
            error.message ||
              "Product could not be added.",
            "error",
          );
        },
      },
    );
  }

  function handleDeleteConfirm() {
    if (!productToDelete) {
      return;
    }

    const deletedProduct = productToDelete;

    deleteProductMutation.mutate(deletedProduct.id, {
      onSuccess: () => {
        setProductToDelete(null);

        showToast(
          `${deletedProduct.title} was deleted successfully.`,
        );
      },

      onError: (error) => {
        showToast(
          error.message ||
            "Product could not be deleted. Previous cache was restored.",
          "error",
        );
      },
    });
  }

  const filtersAreActive =
    search !== "" || category !== "all";

  return (
    <>
      <PageHeader
        eyebrow="CATALOG"
        title="Product Inventory"
        description="Search, filter, sort and manage cached API products."
        action={
          <div className="page-actions">
            <button
              type="button"
              className="refresh-button"
              onClick={() => productsQuery.refetch()}
              disabled={productsQuery.isFetching}
            >
              <RefreshCw
                size={18}
                className={
                  productsQuery.isFetching
                    ? "spinner"
                    : ""
                }
              />
              Refresh
            </button>

            <button
              type="button"
              className="primary-button"
              onClick={openAddModal}
            >
              <PackagePlus size={18} />
              Add product
            </button>
          </div>
        }
      />

      <ProductFilters
        search={search}
        category={category}
        sortBy={sortBy}
        order={order}
        onSearch={handleSearch}
        onCategoryChange={handleCategoryChange}
        onSortChange={handleSortChange}
        onClear={clearFilters}
      />

      {productsQuery.isFetching &&
        !productsQuery.isPending && (
          <div className="fetching-banner" role="status">
            <CloudCog size={18} className="spinner" />

            {productsQuery.isPlaceholderData
              ? "Loading the next cached page..."
              : "Synchronizing current results with the server..."}
          </div>
        )}

      {updateProductMutation.isPending && (
        <div
          className="mutation-status mutation-update"
          role="status"
        >
          <LoaderCircle className="spinner" size={18} />
          Optimistic update applied. Waiting for server
          confirmation...
        </div>
      )}

      {deleteProductMutation.isPending && (
        <div
          className="mutation-status mutation-delete"
          role="status"
        >
          <LoaderCircle className="spinner" size={18} />
          Product removed from cache. Waiting for server
          confirmation...
        </div>
      )}

      <section className="products-panel">
        <div className="products-panel-heading">
          <div>
            <h3>
              {filtersAreActive
                ? "Filtered products"
                : "All products"}
            </h3>

            <p>
              {totalProducts} matching products · Page {page}
            </p>
          </div>

          <span className="cache-label">
            Parameterized cache
          </span>
        </div>

        {productsQuery.isPending && <LoadingSkeleton />}

        {productsQuery.isError && (
          <ErrorState
            error={productsQuery.error}
            onRetry={productsQuery.refetch}
          />
        )}

        {!productsQuery.isPending &&
          !productsQuery.isError &&
          products.length === 0 && (
            <EmptyState
              title="No matching products"
              message="Change the search or filter values and try again."
            />
          )}

        {!productsQuery.isPending &&
          !productsQuery.isError &&
          products.length > 0 && (
            <>
              <ProductTable
                products={products}
                onEdit={openEditModal}
                onDelete={setProductToDelete}
                deletingProductId={
                  deleteProductMutation.isPending
                    ? deleteProductMutation.variables
                    : null
                }
              />

              <div className="products-footer">
                <Pagination
                  currentPage={page}
                  totalPages={totalPages}
                  totalProducts={totalProducts}
                  isPlaceholderData={
                    productsQuery.isPlaceholderData
                  }
                  onPageChange={setPage}
                />
              </div>
            </>
          )}
      </section>

      <ProductFormModal
        isOpen={isFormOpen}
        mode={editingProduct ? "edit" : "add"}
        initialData={editingProduct}
        isSubmitting={isSaving}
        onClose={closeFormModal}
        onSubmit={handleFormSubmit}
      />

      <DeleteProductModal
        product={productToDelete}
        isDeleting={deleteProductMutation.isPending}
        onClose={() => {
          if (!deleteProductMutation.isPending) {
            setProductToDelete(null);
          }
        }}
        onConfirm={handleDeleteConfirm}
      />

      {toast && (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={closeToast}
        />
      )}
    </>
  );
}