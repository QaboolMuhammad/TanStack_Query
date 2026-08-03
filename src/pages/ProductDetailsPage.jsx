import {
  ArrowLeft,
  Box,
  CalendarDays,
  Layers3,
  Star,
  Tag,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import ErrorState from "../components/common/ErrorState";
import LoadingSkeleton from "../components/common/LoadingSkeleton";
import { useProduct } from "../hooks/useProduct";
import {
  formatCurrency,
  getStockStatus,
} from "../utils/productHelpers";

export default function ProductDetailsPage() {
  const { id } = useParams();

  const {
    data: product,
    isPending,
    isFetching,
    isError,
    error,
    refetch,
  } = useProduct(id);

  if (isPending) {
    return <LoadingSkeleton type="detail" />;
  }

  if (isError) {
    return <ErrorState error={error} onRetry={refetch} />;
  }

  const stockStatus = getStockStatus(product.stock);

  return (
    <section className="product-details-page">
      <Link to="/products" className="back-link">
        <ArrowLeft size={18} />
        Back to products
      </Link>

      {isFetching && (
        <div className="fetching-banner">
          Product details are refreshing in the background...
        </div>
      )}

      <div className="product-details-card">
        <div className="product-details-image">
          <img src={product.thumbnail} alt={product.title} />
          <span className={`stock-badge ${stockStatus.className}`}>
            {stockStatus.label}
          </span>
        </div>

        <div className="product-details-content">
          <span className="category-badge">{product.category}</span>

          <h2>{product.title}</h2>
          <p className="product-description">{product.description}</p>

          <div className="product-price-row">
            <strong>{formatCurrency(product.price)}</strong>

            <span className="rating">
              <Star size={18} fill="currentColor" />
              {product.rating} rating
            </span>
          </div>

          <div className="product-metadata">
            <div>
              <Tag size={20} />
              <span>
                Brand
                <strong>{product.brand}</strong>
              </span>
            </div>

            <div>
              <Box size={20} />
              <span>
                Available stock
                <strong>{product.stock} units</strong>
              </span>
            </div>

            <div>
              <Layers3 size={20} />
              <span>
                Category
                <strong>{product.category}</strong>
              </span>
            </div>

            <div>
              <CalendarDays size={20} />
              <span>
                Created
                <strong>
                  {new Date(product.createdAt).toLocaleDateString()}
                </strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}