import { useEffect, useMemo, useState } from "react";
import { getCategories } from "../services/categoryService";
import {
  getProductFilterOptions,
  getProducts,
} from "../services/productService";
import type {
  GetProductsResponse,
  ProductFilters,
  SortBy,
} from "../types/GlopalTypes";
import { useSearchParams } from "react-router-dom";
import {
  defaultFilters,
  parseFiltersFromURL,
  parsePageFromURL,
  parseSortByFromURL,
  updateProductsSearchParams,
} from "../utils/productUrlUtils";

const PRODUCTS_PER_PAGE = 16;

// load main data
const categories = getCategories();
const filterOptions = getProductFilterOptions();

export function useProducts() {
  // state hold page data
  const [pageData, setPageData] = useState<GetProductsResponse | null>(null);

  // sourth of truth of page num /  filters/ sortBy/ searchQuery/ tags
  const [searchParams, setSearchParams] = useSearchParams();

  // parse data from searchparam
  const filters = useMemo(
    () => parseFiltersFromURL(searchParams, categories, filterOptions),
    [searchParams],
  );
  const sortBy = parseSortByFromURL(searchParams);
  const page = parsePageFromURL(searchParams);
  const searchQuery = searchParams.get("q") ?? "";

  // helper state
  const [isLoading, setIsLoading] = useState(true);
  const [productsError, setProductsError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  function retry() {
    setRetryCount((prev) => prev + 1);
  }
  // Sync URL: remove invalid or default params
  useEffect(() => {
    const correctedSearchParams = updateProductsSearchParams(
      searchParams,
      filters,
      sortBy,
      page,
    );

    if (searchParams.toString() !== correctedSearchParams.toString()) {
      setSearchParams(correctedSearchParams, { replace: true });
    }
  }, [searchParams, filters, sortBy, page, setSearchParams]);

  // fetch product useeffect
  useEffect(() => {
    let ignore = false;
    async function fetchProducts() {
      setIsLoading(true);
      setProductsError(null);

      try {
        const result = await getProducts({
          page,
          limit: PRODUCTS_PER_PAGE,
          filters,
          sortBy,
          searchQuery,
        });
        if (!ignore) setPageData(result);
      } catch {
        if (!ignore) setProductsError("Failed to load products");
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    fetchProducts();
    return () => {
      ignore = true;
    };
  }, [page, filters, sortBy, searchQuery, retryCount]);

  // sitter
  function setFilters(newFilters: ProductFilters) {
    const newSearchParams = updateProductsSearchParams(
      searchParams,
      newFilters,
      sortBy,
      1,
    );

    setSearchParams(newSearchParams);
  }

  function setSortBy(newSortBy: SortBy) {
    const newSearchParams = updateProductsSearchParams(
      searchParams,
      filters,
      newSortBy,
      1,
    );

    setSearchParams(newSearchParams);
  }

  function setPage(newPage: number) {
    const newSearchParams = updateProductsSearchParams(
      searchParams,
      filters,
      sortBy,
      newPage,
    );

    setSearchParams(newSearchParams);
  }

  function clearFilters() {
    setFilters(defaultFilters);
  }

  function removeFilter(key: keyof ProductFilters, value?: string) {
    // Subcategories belong to the main category, so clear both
    if (key === "mainCategoryId") {
      setFilters({ ...filters, mainCategoryId: null, subcategoryIds: [] });
      return;
    }

    const current = filters[key];

    // Multi-value filter: remove only the given value
    if (Array.isArray(current)) {
      if (!value) return;
      setFilters({
        ...filters,
        [key]: current.filter((item) => item !== value),
      });
      return;
    }

    // Single-value filter: reset to default
    setFilters({ ...filters, [key]: defaultFilters[key] });
  }

  return {
    removeFilter,
    pageData,
    isLoading,
    productsError,
    retry,
    setFilters,
    filters,
    setSortBy,
    sortBy,
    setPage,
    searchQuery,
    clearFilters,
  };
}

// state for page data
// search param ( get data from it  // setters )
// useeffect handle initialization and getdata at any chang
