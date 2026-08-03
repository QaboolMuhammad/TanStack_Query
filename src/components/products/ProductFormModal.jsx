import { useEffect, useState } from "react";
import {
  Image,
  LoaderCircle,
  PackagePlus,
  Save,
  X,
} from "lucide-react";

const emptyForm = {
  title: "",
  description: "",
  category: "",
  brand: "",
  price: "",
  stock: "",
  rating: "",
  thumbnail: "",
};

const categories = [
  "Audio",
  "Wearables",
  "Computer Accessories",
  "Cameras",
  "Bags",
  "Footwear",
  "Lifestyle",
  "Home Office",
  "Displays",
  "Mobile Accessories",
];

export default function ProductFormModal({
  isOpen,
  mode = "add",
  initialData,
  isSubmitting,
  onClose,
  onSubmit,
}) {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  const isEditing = mode === "edit";

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    if (initialData) {
      setFormData({
        title: initialData.title || "",
        description: initialData.description || "",
        category: initialData.category || "",
        brand: initialData.brand || "",
        price: initialData.price ?? "",
        stock: initialData.stock ?? "",
        rating: initialData.rating ?? "",
        thumbnail: initialData.thumbnail || "",
      });
    } else {
      setFormData(emptyForm);
    }

    setErrors({});
  }, [isOpen, initialData]);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape" && !isSubmitting) {
        onClose();
      }
    }

    if (isOpen) {
      window.addEventListener("keydown", handleEscape);
    }

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) {
    return null;
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));

    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: "",
    }));
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Product title is required.";
    }

    if (formData.description.trim().length < 15) {
      newErrors.description =
        "Description must contain at least 15 characters.";
    }

    if (!formData.category) {
      newErrors.category = "Please select a category.";
    }

    if (!formData.brand.trim()) {
      newErrors.brand = "Brand name is required.";
    }

    if (
      formData.price === "" ||
      Number(formData.price) <= 0
    ) {
      newErrors.price = "Price must be greater than zero.";
    }

    if (
      formData.stock === "" ||
      Number(formData.stock) < 0
    ) {
      newErrors.stock = "Stock cannot be negative.";
    }

    if (
      formData.rating === "" ||
      Number(formData.rating) < 0 ||
      Number(formData.rating) > 5
    ) {
      newErrors.rating = "Rating must be between 0 and 5.";
    }

    if (!formData.thumbnail.trim()) {
      newErrors.thumbnail = "Thumbnail URL is required.";
    } else {
      try {
        new URL(formData.thumbnail);
      } catch {
        newErrors.thumbnail = "Enter a valid image URL.";
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    onSubmit({
      title: formData.title.trim(),
      description: formData.description.trim(),
      category: formData.category,
      brand: formData.brand.trim(),
      price: Number(formData.price),
      stock: Number(formData.stock),
      rating: Number(formData.rating),
      thumbnail: formData.thumbnail.trim(),
    });
  }

  function handleBackdropClick(event) {
    if (
      event.target === event.currentTarget &&
      !isSubmitting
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
        className="modal-card product-form-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-form-title"
      >
        <div className="modal-header">
          <div className="modal-title-group">
            <div className="modal-title-icon">
              {isEditing ? (
                <Save size={22} />
              ) : (
                <PackagePlus size={22} />
              )}
            </div>

            <div>
              <span>PRODUCT MANAGEMENT</span>
              <h2 id="product-form-title">
                {isEditing ? "Edit product" : "Add new product"}
              </h2>
            </div>
          </div>

          <button
            type="button"
            className="modal-close-button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close product form"
          >
            <X size={21} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-field form-field-full">
              <label htmlFor="product-title">
                Product title
              </label>

              <input
                id="product-title"
                name="title"
                type="text"
                value={formData.title}
                onChange={handleChange}
                placeholder="Example: Nova Wireless Headphones"
                autoFocus
              />

              {errors.title && (
                <span className="field-error">
                  {errors.title}
                </span>
              )}
            </div>

            <div className="form-field form-field-full">
              <label htmlFor="product-description">
                Description
              </label>

              <textarea
                id="product-description"
                name="description"
                rows="4"
                value={formData.description}
                onChange={handleChange}
                placeholder="Write a short product description..."
              />

              {errors.description && (
                <span className="field-error">
                  {errors.description}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="product-category">
                Category
              </label>

              <select
                id="product-category"
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="">Select category</option>

                {categories.map((category) => (
                  <option value={category} key={category}>
                    {category}
                  </option>
                ))}
              </select>

              {errors.category && (
                <span className="field-error">
                  {errors.category}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="product-brand">Brand</label>

              <input
                id="product-brand"
                name="brand"
                type="text"
                value={formData.brand}
                onChange={handleChange}
                placeholder="Example: Nova"
              />

              {errors.brand && (
                <span className="field-error">
                  {errors.brand}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="product-price">
                Price ($)
              </label>

              <input
                id="product-price"
                name="price"
                type="number"
                min="0.01"
                step="0.01"
                value={formData.price}
                onChange={handleChange}
                placeholder="99.99"
              />

              {errors.price && (
                <span className="field-error">
                  {errors.price}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="product-stock">
                Stock quantity
              </label>

              <input
                id="product-stock"
                name="stock"
                type="number"
                min="0"
                step="1"
                value={formData.stock}
                onChange={handleChange}
                placeholder="20"
              />

              {errors.stock && (
                <span className="field-error">
                  {errors.stock}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="product-rating">
                Rating
              </label>

              <input
                id="product-rating"
                name="rating"
                type="number"
                min="0"
                max="5"
                step="0.1"
                value={formData.rating}
                onChange={handleChange}
                placeholder="4.5"
              />

              {errors.rating && (
                <span className="field-error">
                  {errors.rating}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="product-thumbnail">
                Thumbnail URL
              </label>

              <div className="input-with-icon">
                <Image size={18} />

                <input
                  id="product-thumbnail"
                  name="thumbnail"
                  type="url"
                  value={formData.thumbnail}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              {errors.thumbnail && (
                <span className="field-error">
                  {errors.thumbnail}
                </span>
              )}
            </div>
          </div>

          {formData.thumbnail && !errors.thumbnail && (
            <div className="image-preview">
              <img
                src={formData.thumbnail}
                alt="Product preview"
              />

              <div>
                <strong>Image preview</strong>
                <span>
                  Confirm that the product image loads correctly.
                </span>
              </div>
            </div>
          )}

          <div className="modal-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <LoaderCircle
                    className="spinner"
                    size={18}
                  />
                  Saving...
                </>
              ) : (
                <>
                  {isEditing ? (
                    <Save size={18} />
                  ) : (
                    <PackagePlus size={18} />
                  )}

                  {isEditing ? "Update product" : "Add product"}
                </>
              )}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}