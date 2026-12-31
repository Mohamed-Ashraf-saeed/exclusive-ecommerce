import { getDescendantCategoryIds } from "../services/categoryService";
import type {
  Category,
  ProductFilterOptions,
  ProductFilters,
  SortBy,
} from "../types/GlopalTypes";

export const defaultFilters: ProductFilters = {
  mainCategoryId: null,
  subcategoryIds: [],

  minPrice: null,
  maxPrice: null,

  minRating: null,

  inStockOnly: false,

  brands: [],
  colors: [],
  sizes: [],
};

export const defaultSortBy: SortBy = "default";

export const defaultPage = 1;

// get  a  valid number
export const getValidNumber = (value: string | null): number | null => {
  if (value === null || value.trim() === "") {
    return null;
  }

  const numberValue = Number(value);

  if (!Number.isFinite(numberValue)) {
    return null;
  }

  return numberValue;
};

// Parse and validate all product filters from URL
export function parseFiltersFromURL(
  searchParams: URLSearchParams,
  categories: Category[],
  filterOptions: ProductFilterOptions,
): ProductFilters {
  // Start with default filter values
  const filters = { ...defaultFilters };

  // 1. Validate Main Category

  const mainCategoryId = searchParams.get("category");

  if (mainCategoryId) {
    const mainCategory = categories.find(
      (category) => category.id === mainCategoryId,
    );

    // Accept only existing main categories
    if (mainCategory && mainCategory.parentId === null) {
      filters.mainCategoryId = mainCategoryId;
    }
  }

  // ========================================
  // 2. Validate Subcategories
  // ========================================

  if (filters.mainCategoryId) {
    // Get all descendants of the selected main category
    const availableSubcategories = new Set(
      getDescendantCategoryIds(filters.mainCategoryId, categories),
    );

    // Read all selected subcategories from URL
    const selectedSubcategories = searchParams.getAll("subcategory");

    // Keep only existing descendants and remove duplicates
    filters.subcategoryIds = [
      ...new Set(
        selectedSubcategories.filter((id) => availableSubcategories.has(id)),
      ),
    ];
  }
  // ========================================
  // 3. Validate Price
  // ========================================

  const minPrice = getValidNumber(searchParams.get("minPrice"));
  const maxPrice = getValidNumber(searchParams.get("maxPrice"));

  const isMinPriceValid =
    minPrice !== null &&
    minPrice >= filterOptions.priceRange.min &&
    minPrice <= filterOptions.priceRange.max;

  const isMaxPriceValid =
    maxPrice !== null &&
    maxPrice >= filterOptions.priceRange.min &&
    maxPrice <= filterOptions.priceRange.max;

  if (isMinPriceValid && isMaxPriceValid) {
    if (minPrice <= maxPrice) {
      filters.minPrice = minPrice;
      filters.maxPrice = maxPrice;
    }
  } else {
    if (isMinPriceValid) {
      filters.minPrice = minPrice;
    }

    if (isMaxPriceValid) {
      filters.maxPrice = maxPrice;
    }
  }

  // ========================================
  // 4. Validate Rating
  // ========================================

  const rating = getValidNumber(searchParams.get("rating"));

  // Accept only supported minimum rating values
  const allowedRatings = [1, 2, 3, 4, 5];

  if (rating !== null && allowedRatings.includes(rating)) {
    filters.minRating = rating;
  }

  // ========================================
  // 5. Validate Availability
  // ========================================

  const inStock = searchParams.get("inStock");

  // Accept only explicit boolean values
  if (inStock === "true") {
    filters.inStockOnly = true;
  }

  // ========================================
  // 6. Validate Brands
  // ========================================

  const availableBrands = new Set(filterOptions.brands);

  filters.brands = [
    ...new Set(
      searchParams
        .getAll("brand")
        .filter((brand) => availableBrands.has(brand)),
    ),
  ];

  // ========================================
  // 7. Validate Colors
  // ========================================

  const availableColors = new Set(filterOptions.colors);

  filters.colors = [
    ...new Set(
      searchParams
        .getAll("color")
        .filter((color) => availableColors.has(color)),
    ),
  ];

  // ========================================
  // 8. Validate Sizes
  // ========================================

  const availableSizes = new Set(filterOptions.sizes);

  filters.sizes = [
    ...new Set(
      searchParams.getAll("size").filter((size) => availableSizes.has(size)),
    ),
  ];

  return filters;
}
// Allowed sorting options
const allowedSortOptions: SortBy[] = [
  "default",
  "price-low",
  "price-high",
  "rating",
  "newest",
  "best-selling",
];
// Parse and validate sorting option from URL
export function parseSortByFromURL(searchParams: URLSearchParams): SortBy {
  const sortBy = searchParams.get("sort");

  if (sortBy && allowedSortOptions.includes(sortBy as SortBy)) {
    return sortBy as SortBy;
  }

  return defaultSortBy;
}
// parse Page number From URL
export function parsePageFromURL(searchParams: URLSearchParams): number {
  const page = getValidNumber(searchParams.get("page"));

  if (page === null || !Number.isInteger(page) || page < 1) {
    return defaultPage;
  }

  return page;
}
// Update product-related search parameters

export function updateProductsSearchParams(
  currentSearchParams: URLSearchParams,
  filters: ProductFilters,
  sortBy: SortBy,
  page: number,
): URLSearchParams {
  // Preserve existing parameters
  const searchParams = new URLSearchParams(currentSearchParams);

  // Remove old product-related parameters   // المرحلة الاولي مسح القديم
  const productParams = [
    "category",
    "subcategory",
    "minPrice",
    "maxPrice",
    "rating",
    "inStock",
    "brand",
    "color",
    "size",
    "sort",
    "page",
  ];
  productParams.forEach((param) => searchParams.delete(param));

  // المرحلة الثانية تكوين الاحدث من الفلاتر المختارة
  // 1. Main Category
  if (filters.mainCategoryId) {
    searchParams.set("category", filters.mainCategoryId);
  }

  // 2. Subcategories
  filters.subcategoryIds.forEach((id) => {
    searchParams.append("subcategory", id);
  });

  // 3. Price Range
  if (filters.minPrice !== null) {
    searchParams.set("minPrice", String(filters.minPrice));
  }

  if (filters.maxPrice !== null) {
    searchParams.set("maxPrice", String(filters.maxPrice));
  }

  // 4. Rating
  if (filters.minRating !== null) {
    searchParams.set("rating", String(filters.minRating));
  }

  // 5. Availability
  if (filters.inStockOnly) {
    searchParams.set("inStock", "true");
  }

  // 6. Brands
  filters.brands.forEach((brand) => {
    searchParams.append("brand", brand);
  });

  // 7. Colors
  filters.colors.forEach((color) => {
    searchParams.append("color", color);
  });

  // 8. Sizes
  filters.sizes.forEach((size) => {
    searchParams.append("size", size);
  });

  // 9. Sorting
  if (sortBy !== defaultSortBy) {
    searchParams.set("sort", sortBy);
  }

  // 10. Pagination
  if (page !== defaultPage) {
    searchParams.set("page", String(page));
  }

  return searchParams;
}
