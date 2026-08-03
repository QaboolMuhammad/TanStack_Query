import {
  ArrowRight,
  Database,
  RefreshCw,
  Server,
} from "lucide-react";
import { Link } from "react-router-dom";
import EmptyState from "../components/common/EmptyState";
import ErrorState from "../components/common/ErrorState";
import LoadingSkeleton from "../components/common/LoadingSkeleton";
import PageHeader from "../components/common/PageHeader";
import StatsCards from "../components/dashboard/StatsCards";
import { useProducts } from "../hooks/useProducts";

export default function DashboardPage() {
  const {
    data,
    isPending,
    isFetching,
    isError,
    error,
    refetch,
  } = useProducts();

  const products = data?.products ?? [];

  return (
    <>
      <PageHeader
        eyebrow="OVERVIEW"
        title="Product Dashboard"
        description="Live statistics calculated from cached server data."
        action={
          <button
            type="button"
            className="refresh-button"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            <RefreshCw
              size={18}
              className={isFetching ? "spinner" : ""}
            />
            Refresh statistics
          </button>
        }
      />

      {isPending && <LoadingSkeleton count={3} />}

      {isError && (
        <ErrorState error={error} onRetry={refetch} />
      )}

      {!isPending &&
        !isError &&
        products.length === 0 && (
          <EmptyState
            title="No dashboard data"
            message="Add products to see dashboard statistics."
          />
        )}

      {!isPending &&
        !isError &&
        products.length > 0 && (
          <StatsCards products={products} />
        )}

      <section className="welcome-banner advanced-welcome">
        <div className="welcome-content">
          <span className="welcome-label">
            SERVER STATE CONTROL CENTER
          </span>

          <h3>
            Query cache keeps your dashboard fast and
            synchronized.
          </h3>

          <p>
            Products come from JSON Server, while TanStack
            Query handles caching, freshness, retries and
            background synchronization.
          </p>

          <Link to="/products" className="banner-button">
            Manage products
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="query-visual">
          <div className="visual-node">
            <Server size={25} />
            JSON Server
          </div>

          <div className="visual-line">
            <RefreshCw size={20} />
          </div>

          <div className="visual-node">
            <Database size={25} />
            Query Cache
          </div>
        </div>
      </section>

      <section className="concept-grid">
        <article className="concept-card">
          <span>01</span>
          <h3>Fresh data</h3>
          <p>
            Data stays fresh for two minutes because our query
            uses a two-minute staleTime.
          </p>
        </article>

        <article className="concept-card">
          <span>02</span>
          <h3>Background fetching</h3>
          <p>
            Cached products stay visible while TanStack Query
            checks the API for newer data.
          </p>
        </article>

        <article className="concept-card">
          <span>03</span>
          <h3>Derived statistics</h3>
          <p>
            Statistics are calculated from products already
            stored in query cache.
          </p>
        </article>
      </section>
    </>
  );
}