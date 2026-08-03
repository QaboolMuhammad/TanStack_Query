import { useEffect, useState } from "react";
import {
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";

const categories = [
  "all",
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

export default function ProductFilters({
  search,
  category,
  sortBy,
  order,
  onSearch,
  onCategoryChange,
  onSortChange,
  onClear,
}) {
  const [searchInput, setSearchInput] = useState(search);

  useEffect(() => {
    setSearchInput(search);
  }, [search]);

  function handleSearchSubmit(event) {
    event.preventDefault();
    onSearch(searchInput.trim());
  }

  function handleSortChange(event) {
    const [nextSortBy, nextOrder] =
      event.target.value.split(":");

    onSortChange(nextSortBy, nextOrder);
  }

  function handleClear() {
    setSearchInput("");
    onClear();
  }

  return (
    <section className="filters-panel">
      <div className="filters-title">
        <SlidersHorizontal size={19} />

        <div>
          <strong>Search and filters</strong>
          <span>
            Changing a filter creates or reuses a query cache.
          </span>
        </div>
      </div>

      <div className="filters-grid">
        <form
          className="search-filter"
          onSubmit={handleSearchSubmit}
        >
          <label htmlFor="product-search">
            Search products
          </label>

          <div className="search-input-group">
            <Search size={18} />

            <input
              id="product-search"
              type="search"
              value={searchInput}
              onChange={(event) =>
                setSearchInput(event.target.value)
              }
              placeholder="Search title, brand or description..."
            />

            <button type="submit">Search</button>
          </div>
        </form>

        <div className="filter-control">
          <label htmlFor="category-filter">Category</label>

          <select
            id="category-filter"
            value={category}
            onChange={(event) =>
              onCategoryChange(event.target.value)
            }
          >
            {categories.map((categoryName) => (
              <option
                value={categoryName}
                key={categoryName}
              >
                {categoryName === "all"
                  ? "All categories"
                  : categoryName}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-control">
          <label htmlFor="sort-filter">Sort products</label>

          <select
            id="sort-filter"
            value={`${sortBy}:${order}`}
            onChange={handleSortChange}
          >
            <option value="createdAt:desc">
              Newest first
            </option>

            <option value="createdAt:asc">
              Oldest first
            </option>

            <option value="price:asc">
              Price: Low to high
            </option>

            <option value="price:desc">
              Price: High to low
            </option>

            <option value="rating:desc">
              Highest rating
            </option>

            <option value="title:asc">
              Name: A to Z
            </option>
          </select>
        </div>

        <button
          type="button"
          className="clear-filters-button"
          onClick={handleClear}
        >
          <RotateCcw size={17} />
          Clear
        </button>
      </div>
    </section>
  );
}