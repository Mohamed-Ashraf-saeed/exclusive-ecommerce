type SortType =
  | "default"
  | "price-low"
  | "price-high"
  | "rating"
  | "newest"
  | "best-selling";

type ProductsToolbarProps = {
  total: number;
  sortBy: SortType;
  onSortChange: (value: SortType) => void;
  onOpenFilters: () => void;
};

export default function ProductsToolbar({
  total,
  sortBy,
  onSortChange,
  onOpenFilters,
}: ProductsToolbarProps) {
  return (
    <div className="flex items-center justify-between gap-4 border-y border-gray-200 py-4">

      {/* Mobile Filters Button */}
      <button
        type="button"
        onClick={onOpenFilters}
        className="flex items-center gap-2 rounded border px-4 py-2 text-sm lg:hidden"
      >
        <span>☰</span>
        Filters
      </button>

      {/* Results Count */}
      <p className="text-sm text-textmuted">
        Showing{" "}
        <span className="font-medium text-black">{total}</span>{" "}
        products
      </p>

      {/* Sorting */}
      <div className="flex items-center gap-3">
        <label
          htmlFor="products-sort"
          className="hidden text-sm text-textmuted sm:block"
        >
          Sort by:
        </label>

        <select
          id="products-sort"
          value={sortBy}
          onChange={(event) =>
            onSortChange(event.target.value as SortType)
          }
          className="rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-primary"
        >
          <option value="default">Default</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
          <option value="newest">Newest</option>
          <option value="best-selling">Best Selling</option>
        </select>
      </div>
    </div>
  );
}