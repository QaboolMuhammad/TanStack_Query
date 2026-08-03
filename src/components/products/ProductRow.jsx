import { useQueryClient } from "@tanstack/react-query";
import {
  Eye,
  LoaderCircle,
  Pencil,
  Star,
  Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { getProductById } from "../../api/productApi";
import { productKeys } from "../../utils/queryKeys";
import {
  formatCurrency,
  getStockStatus,
} from "../../utils/productHelpers";

export default function ProductRow({
  product,
  onEdit,
  onDelete,
  isDeleting,
}) {
  const queryClient = useQueryClient();
  const stockStatus = getStockStatus(product.stock);

  function prefetchProductDetails() {
    queryClient.prefetchQuery({
      queryKey: productKeys.detail(product.id),
      queryFn: () => getProductById(product.id),
      staleTime: 2 * 60 * 1000,
    });
  }

  return (
    <tr
      onMouseEnter={prefetchProductDetails}
      onFocusCapture={prefetchProductDetails}
    >
      <td data-label="Product">
        <div className="product-cell">
          <img
            src={product.thumbnail}
            alt={product.title}
          />

          <div>
            <strong>{product.title}</strong>
            <span>{product.brand}</span>
          </div>
        </div>
      </td>

      <td data-label="Category">
        <span className="category-badge">
          {product.category}
        </span>
      </td>

      <td data-label="Price">
        <strong>{formatCurrency(product.price)}</strong>
      </td>

      <td data-label="Stock">
        <span
          className={`stock-badge ${stockStatus.className}`}
        >
          {stockStatus.label} · {product.stock}
        </span>
      </td>

      <td data-label="Rating">
        <span className="rating">
          <Star size={16} fill="currentColor" />
          {product.rating}
        </span>
      </td>

      <td data-label="Actions">
        <div className="table-actions">
          <Link
            className="table-action-button view-action"
            to={`/products/${product.id}`}
            onMouseEnter={prefetchProductDetails}
            onFocus={prefetchProductDetails}
            aria-label={`View ${product.title}`}
            title="View product"
          >
            <Eye size={17} />
          </Link>

          <button
            type="button"
            className="table-action-button edit-action"
            onClick={() => onEdit(product)}
            aria-label={`Edit ${product.title}`}
            title="Edit product"
          >
            <Pencil size={17} />
          </button>

          <button
            type="button"
            className="table-action-button delete-action"
            onClick={() => onDelete(product)}
            disabled={isDeleting}
            aria-label={`Delete ${product.title}`}
            title="Delete product"
          >
            {isDeleting ? (
              <LoaderCircle
                className="spinner"
                size={17}
              />
            ) : (
              <Trash2 size={17} />
            )}
          </button>
        </div>
      </td>
    </tr>
  );
}