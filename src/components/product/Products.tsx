import { useProducts } from "../../hooks/useProducts";
import Breadcrumbs from "../atoms/BreadCramp";
import CategoryFilter from "../filteration/CategoryFilter";
import FilterSection from "../filteration/FilterSection";
import ProductCard from "./ProductCard";
import ProductsToolbar from "./ProductsToolbar";
import { getCategories } from "../../services/categoryService";
import Pagination from "./Pagination";
import CheckboxFilter from "../filteration/CheckboxFilter";
import RatingFilter from "../filteration/RatingFilter";
import PriceFilter from "../filteration/PriceFilter";
import { getProductFilterOptions } from "../../services/productService";
import ActiveFilters from "../filteration/ActiveFilters";
import { useState } from "react";

const categories = getCategories();
const { priceRange } = getProductFilterOptions();

export default function Products() {
  const {
    pageData,
    retry,
    isLoading,
    productsError,
    setSortBy,
    filters,
    setFilters,
    sortBy,
    searchQuery,
    setPage,
    clearFilters,
    removeFilter,
  } = useProducts();

  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const products = pageData?.data ?? [];
  const total = pageData?.total ?? 0;
  const page = pageData?.page ?? 1;
  const totalPages = pageData?.totalPages ?? 0;

  // Handle Subcategory Selection
  const handleSubcategoryToggle = (categoryId: string) => {
    const isSelected = filters.subcategoryIds.includes(categoryId);

    setFilters({
      ...filters,
      subcategoryIds: isSelected
        ? filters.subcategoryIds.filter((id) => id !== categoryId)
        : [...filters.subcategoryIds, categoryId],
    });
  };

  const handleMainCategoryChange = (categoryId: string | null) => {
    setFilters({ ...filters, mainCategoryId: categoryId, subcategoryIds: [] });
  };

  function handlePageChange(newPage: number) {
    setPage(newPage);
    window.scrollTo({ top: 30, behavior: "smooth" });
  }

  function toggleFilter(key: "brands" | "colors" | "sizes", value: string) {
    const current = filters[key];

    setFilters({
      ...filters,
      [key]: current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
    });
  }

  return (
    <main className="main-page py-10">
      {/* Breadcrumb */}
      <Breadcrumbs
        items={[{ label: "Home", link: "/" }, { label: "Products" }]}
      />

      {/* Page Header */}
      <h1 className="mb-8 text-3xl font-semibold">
        {searchQuery ? `Results for "${searchQuery}"` : "Explore Our Products"}
      </h1>

      {/* Products Layout */}
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Sidebar */}

        {isFiltersOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={() => setIsFiltersOpen(false)}
          />
        )}

        <aside
          className={`${
            isFiltersOpen
              ? "fixed inset-y-0 left-0 z-50 w-80 max-w-[85vw] overflow-y-auto bg-white p-5"
              : "hidden"
          } lg:static lg:z-auto lg:block lg:w-64 lg:shrink-0 lg:overflow-visible lg:p-0`}
        >
          <button
            type="button"
            onClick={() => setIsFiltersOpen(false)}
            className="bg-primary mb-4 w-full rounded py-2 text-white lg:hidden"
          >
            Show {total} products
          </button>
          <FilterSection title="Categories">
            <CategoryFilter
              key={filters.mainCategoryId ?? "all"}
              categories={categories}
              facets={pageData?.facets.categories ?? []}
              selectedMainCategory={filters.mainCategoryId}
              selectedSubcategories={filters.subcategoryIds}
              onMainCategoryChange={handleMainCategoryChange}
              onSubcategoryToggle={handleSubcategoryToggle}
            />
          </FilterSection>
          <FilterSection title="Brand">
            <CheckboxFilter
              options={pageData?.facets.brands ?? []}
              selected={filters.brands}
              onToggle={(value) => toggleFilter("brands", value)}
            />
          </FilterSection>
          <FilterSection title="Color">
            <CheckboxFilter
              options={pageData?.facets.colors ?? []}
              selected={filters.colors}
              onToggle={(value) => toggleFilter("colors", value)}
            />
          </FilterSection>
          <FilterSection title="Size">
            <CheckboxFilter
              options={pageData?.facets.sizes ?? []}
              selected={filters.sizes}
              onToggle={(value) => toggleFilter("sizes", value)}
            />
          </FilterSection>
          <FilterSection title="Price">
            <PriceFilter
              key={`${filters.minPrice}-${filters.maxPrice}`}
              range={priceRange}
              minPrice={filters.minPrice}
              maxPrice={filters.maxPrice}
              onApply={(minPrice, maxPrice) =>
                setFilters({ ...filters, minPrice, maxPrice })
              }
            />
          </FilterSection>
          <FilterSection title="Rating">
            <RatingFilter
              options={pageData?.facets.ratings ?? []}
              selected={filters.minRating}
              onChange={(minRating) => setFilters({ ...filters, minRating })}
            />
          </FilterSection>
          <FilterSection title="Availability">
            <label className="flex cursor-pointer items-center justify-between text-sm">
              <span className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={filters.inStockOnly}
                  onChange={() =>
                    setFilters({
                      ...filters,
                      inStockOnly: !filters.inStockOnly,
                    })
                  }
                  className="accent-primary"
                />
                In stock only
              </span>
              <span className="text-textmuted">
                ({pageData?.facets.inStockCount ?? 0})
              </span>
            </label>
          </FilterSection>
        </aside>

        {/* Products Area */}
        <section className="min-w-0 flex-1">
          {/* Toolbar */}
          <ProductsToolbar
            total={total}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onOpenFilters={() => {
              setIsFiltersOpen(true);
            }}
          />
          <ActiveFilters
            onRemove={removeFilter}
            onClear={clearFilters}
            selectedFilter={filters}
            categories={categories}
          />

          {/* Products Content */}
          {isLoading ? (
            <div className="flex min-h-96 items-center justify-center">
              Loading products...
            </div>
          ) : productsError ? (
            <div className="flex min-h-96 flex-col items-center justify-center gap-4">
              <p>Failed to load products.</p>

              <button onClick={retry}>Try Again</button>
            </div>
          ) : products.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex min-h-96 items-center justify-center">
              No products found.
            </div>
          )}
        </section>
      </div>
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </main>
  );
}
