import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function Pagination({
  currentPage,
  totalPages,
  totalProducts,
  isPlaceholderData,
  onPageChange,
}) {
  if (totalPages <= 1) {
    return (
      <div className="pagination-summary">
        {totalProducts} total products
      </div>
    );
  }

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  );

  return (
    <nav
      className="pagination"
      aria-label="Products pagination"
    >
      <div className="pagination-summary">
        Page {currentPage} of {totalPages} ·{" "}
        {totalProducts} products
      </div>

      <div className="pagination-buttons">
        <button
          type="button"
          className="pagination-arrow"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={
            currentPage === 1 || isPlaceholderData
          }
          aria-label="Previous page"
        >
          <ChevronLeft size={18} />
        </button>

        {pageNumbers.map((pageNumber) => (
          <button
            type="button"
            className={`pagination-number ${
              pageNumber === currentPage ? "active" : ""
            }`}
            key={pageNumber}
            onClick={() => onPageChange(pageNumber)}
            disabled={isPlaceholderData}
            aria-current={
              pageNumber === currentPage
                ? "page"
                : undefined
            }
          >
            {pageNumber}
          </button>
        ))}

        <button
          type="button"
          className="pagination-arrow"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={
            currentPage === totalPages ||
            isPlaceholderData
          }
          aria-label="Next page"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </nav>
  );
}