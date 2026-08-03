import { useEffect } from "react";
import {
  AlertTriangle,
  LoaderCircle,
  Trash2,
  X,
} from "lucide-react";

export default function DeleteProductModal({
  product,
  isDeleting,
  onClose,
  onConfirm,
}) {
  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape" && !isDeleting) {
        onClose();
      }
    }

    if (product) {
      window.addEventListener("keydown", handleEscape);
    }

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [product, isDeleting, onClose]);

  if (!product) {
    return null;
  }

  function handleBackdropClick(event) {
    if (
      event.target === event.currentTarget &&
      !isDeleting
    ) {
      onClose();
    }
  }

  return (
    <div
      className="modal-overlay"
      onMouseDown={handleBackdropClick}
    >
      <section
        className="modal-card delete-modal"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-modal-title"
      >
        <button
          type="button"
          className="modal-close-button delete-close"
          onClick={onClose}
          disabled={isDeleting}
          aria-label="Close confirmation"
        >
          <X size={21} />
        </button>

        <div className="delete-warning-icon">
          <AlertTriangle size={30} />
        </div>

        <span className="danger-label">
          DELETE CONFIRMATION
        </span>

        <h2 id="delete-modal-title">Delete product?</h2>

        <p>
          Are you sure you want to delete{" "}
          <strong>{product.title}</strong>? This product will
          also be removed from the JSON Server database.
        </p>

        <div className="delete-product-preview">
          <img
            src={product.thumbnail}
            alt={product.title}
          />

          <div>
            <strong>{product.title}</strong>
            <span>{product.brand}</span>
          </div>
        </div>

        <div className="modal-actions">
          <button
            type="button"
            className="secondary-button"
            onClick={onClose}
            disabled={isDeleting}
          >
            Keep product
          </button>

          <button
            type="button"
            className="danger-button"
            onClick={onConfirm}
            disabled={isDeleting}
          >
            {isDeleting ? (
              <>
                <LoaderCircle
                  className="spinner"
                  size={18}
                />
                Deleting...
              </>
            ) : (
              <>
                <Trash2 size={18} />
                Delete product
              </>
            )}
          </button>
        </div>
      </section>
    </div>
  );
}