export default function LoadingSkeleton({ type = "table", count = 6 }) {
  if (type === "detail") {
    return (
      <div className="detail-skeleton" aria-label="Loading product details">
        <div className="skeleton skeleton-detail-image" />

        <div className="detail-skeleton-content">
          <div className="skeleton skeleton-title" />
          <div className="skeleton skeleton-line" />
          <div className="skeleton skeleton-line short" />
          <div className="skeleton skeleton-line" />
        </div>
      </div>
    );
  }

  return (
    <div className="table-skeleton" aria-label="Loading products">
      {Array.from({ length: count }).map((_, index) => (
        <div className="skeleton-row" key={index}>
          <div className="skeleton skeleton-image" />
          <div className="skeleton skeleton-text" />
          <div className="skeleton skeleton-text short" />
          <div className="skeleton skeleton-text tiny" />
        </div>
      ))}
    </div>
  );
}