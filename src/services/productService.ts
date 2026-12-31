import { mockProducts } from "../mockData/MockData";
import { getCategories, getDescendantCategoryIds } from "./categoryService";

import type {
  Product,
  Category,
  GetProductsParams,
  GetProductsResponse,
  ProductFacets,
  FacetOption,
  ProductFilterOptions,
} from "../types/GlopalTypes";

// Products Map

const productsMap = new Map(
  mockProducts.map((product) => [product.id, product]),
);

// Filter Types

type ExcludedFilter =
  "category" | "price" | "rating" | "availability" | "brand" | "color" | "size";

type Filters = GetProductsParams["filters"];

// get Product Filter Options بتجيب كل البراندات الموجودة في السوق و الالوان و الاحجام

// Get all available filter options from the entire product catalog
export function getProductFilterOptions(): ProductFilterOptions {
  const brands = new Set<string>();
  const colors = new Set<string>();
  const sizes = new Set<string>();

  mockProducts.forEach((product) => {
    // Collect all brands
    brands.add(product.brand);

    // Collect all available colors
    product.colors?.forEach((color) => colors.add(color));

    // Collect all available sizes
    product.sizes?.forEach((size) => sizes.add(size));
  });

  // Calculate the minimum and maximum prices
  const priceRange = mockProducts.length
    ? mockProducts.reduce(
        (range, product) => ({
          min: Math.min(range.min, product.price),
          max: Math.max(range.max, product.price),
        }),
        { min: Infinity, max: -Infinity },
      )
    : { min: 0, max: 0 };

  return {
    brands: [...brands],
    colors: [...colors],
    sizes: [...sizes],
    priceRange,
  };
}

// Filtering بطبق كل الفلاتر ما عدا واحد

function applyFilters( // بتستخدم كدالة مساعدة ... بتجيب كل المنتجات حسب الفلتر ما عدا الفلتر الي هقيسه
  products: Product[],
  categories: Category[],
  filters: Filters,
  excludedFilter?: ExcludedFilter,
): Product[] {
  let filteredProducts = products;

  // Category Filtering
  if (excludedFilter !== "category") {
    const { mainCategoryId, subcategoryIds } = filters;

    if (mainCategoryId) {
      const selectedCategoryIds =
        subcategoryIds.length > 0
          ? subcategoryIds.flatMap((id) => [
              id,
              ...getDescendantCategoryIds(id, categories),
            ])
          : [
              mainCategoryId,
              ...getDescendantCategoryIds(mainCategoryId, categories),
            ];

      filteredProducts = filteredProducts.filter((product) =>
        selectedCategoryIds.includes(product.categoryId),
      );
    }
  }

  // Price Filtering
  if (excludedFilter !== "price") {
    const { minPrice, maxPrice } = filters;

    if (minPrice !== null) {
      filteredProducts = filteredProducts.filter(
        (product) => product.price >= minPrice,
      );
    }

    if (maxPrice !== null) {
      filteredProducts = filteredProducts.filter(
        (product) => product.price <= maxPrice,
      );
    }
  }

  // Rating Filtering
  if (excludedFilter !== "rating") {
    if (filters.minRating !== null) {
      filteredProducts = filteredProducts.filter(
        (product) => product.rating >= filters.minRating!,
      );
    }
  }

  // Availability Filtering
  if (excludedFilter !== "availability") {
    if (filters.inStockOnly) {
      filteredProducts = filteredProducts.filter((product) => product.inStock);
    }
  }

  // Brand Filtering
  if (excludedFilter !== "brand") {
    if (filters.brands.length > 0) {
      filteredProducts = filteredProducts.filter((product) =>
        filters.brands.includes(product.brand),
      );
    }
  }

  // Color Filtering
  if (excludedFilter !== "color") {
    if (filters.colors.length > 0) {
      filteredProducts = filteredProducts.filter((product) =>
        product.colors?.some((color) => filters.colors.includes(color)),
      );
    }
  }

  // Size Filtering
  if (excludedFilter !== "size") {
    if (filters.sizes.length > 0) {
      filteredProducts = filteredProducts.filter((product) =>
        product.sizes?.some((size) => filters.sizes.includes(size)),
      );
    }
  }

  return filteredProducts;
}

// Facet Helpers
//  get the result of applyFilters function and count how many product in each value

function getFacetOptions(
  products: Product[],
  values: string[],
  getProductValues: (product: Product) => string[],
): FacetOption[] {
  return values.map((value) => ({
    value,
    count: products.filter((product) =>
      getProductValues(product).includes(value),
    ).length,
  }));
}

// Calculate Facets  ( for each filter apply the two function (applyFilters , getFacetOptions ))

function calculateFacets( // بترجع vlue and count  ...... في حجات بترجع حاجة مختلفة
  products: Product[],
  categories: Category[],
  filters: Filters,
): ProductFacets {
  // Category Facets
  const categoryProducts = applyFilters(
    products,
    categories,
    filters,
    "category",
  );

  const categoryFacets = categories.map((category) => {
    // بتحسب لكل الفرعيات الي في التطبيق
    const categoryIds = [
      category.id,
      ...getDescendantCategoryIds(category.id, categories),
    ];

    return {
      value: category.id,
      parentId: category.parentId,
      count: categoryProducts.filter((product) =>
        categoryIds.includes(product.categoryId),
      ).length,
    };
  });

  // Brand Facets
  const brandProducts = applyFilters(products, categories, filters, "brand");

  const brands = getFacetOptions(
    brandProducts,
    [...new Set(products.map((product) => product.brand))].sort(),
    (product) => [product.brand],
  );

  // Color Facets
  const colorProducts = applyFilters(products, categories, filters, "color");

  const allColors = [
    ...new Set(products.flatMap((product) => product.colors ?? [])),
  ].sort();

  const colors = getFacetOptions(
    colorProducts,
    allColors,
    (product) => product.colors ?? [],
  );

  // Size Facets
  const sizeProducts = applyFilters(products, categories, filters, "size");

  const allSizes = [
    ...new Set(products.flatMap((product) => product.sizes ?? [])),
  ].sort();

  const sizes = getFacetOptions(
    sizeProducts,
    allSizes,
    (product) => product.sizes ?? [],
  );

  // Rating Facets
  const ratingProducts = applyFilters(products, categories, filters, "rating");

  const ratings = [5, 4, 3, 2, 1].map((minRating) => ({
    minRating,
    count: ratingProducts.filter((product) => product.rating >= minRating)
      .length,
  }));

  // Availability Facet
  const availabilityProducts = applyFilters(
    products,
    categories,
    filters,
    "availability",
  );

  const inStockCount = availabilityProducts.filter(
    (product) => product.inStock,
  ).length;

  return {
    categories: categoryFacets,
    brands,
    colors,
    sizes,
    ratings,
    inStockCount,
  };
}

// Get Products

export async function getProducts({
  page = 1,
  limit = 16,
  filters,
  sortBy,
  searchQuery,
  tags,
}: GetProductsParams): Promise<GetProductsResponse> {
  // 1. Get categories once
  const categories = getCategories();

  // 2. Get all products
  let products = [...mockProducts];

  // 3. Search
  products = applySearch(products, searchQuery, categories);

  // 4. Tags
  products = applyTags(products, tags);

  // 5. Apply all filters
  products = applyFilters(products, categories, filters);

  // 6. Calculate Facets BEFORE Pagination
  const facetProducts = applyTags([...mockProducts], tags);
  const searchedFacetProducts = applySearch(
    facetProducts,
    searchQuery,
    categories,
  );

  const facets = calculateFacets(searchedFacetProducts, categories, filters);

  // 7. Sorting
  products = applySorting(products, sortBy);

  // 8. Pagination
  const safeLimit = Math.max(1, Math.floor(limit));

  const total = products.length;
  const totalPages = Math.ceil(total / safeLimit);

  const safePage =
    totalPages === 0 ? 1 : Math.min(Math.max(1, Math.floor(page)), totalPages);

  const startIndex = (safePage - 1) * safeLimit;

  const data = products.slice(startIndex, startIndex + safeLimit);

  // 9. Return Response
  return {
    data,
    total,
    page: safePage,
    limit: safeLimit,
    totalPages,
    facets,
  };
}

// Sorting

function applySorting(
  products: Product[],
  sortBy: GetProductsParams["sortBy"],
): Product[] {
  const sortedProducts = [...products];

  switch (sortBy) {
    case "price-low":
      sortedProducts.sort((a, b) => a.price - b.price);
      break;

    case "price-high":
      sortedProducts.sort((a, b) => b.price - a.price);
      break;

    case "rating":
      sortedProducts.sort((a, b) => b.rating - a.rating);
      break;

    case "newest":
      sortedProducts.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
      break;

    case "best-selling":
      sortedProducts.sort((a, b) => b.soldCount - a.soldCount);
      break;

    case "default":
      break;
  }

  return sortedProducts;
}

// Search & Tags

function applySearch(
  products: Product[],
  searchquerry: string | undefined,
  categories: Category[],
): Product[] {
  if (!searchquerry?.trim()) return products;

  const query = searchquerry.trim().toLowerCase();

  const categoriesMap = new Map(
    categories.map((category) => [category.id, category.name]),
  );

  return products.filter((product) => {
    const categoryName = categoriesMap.get(product.categoryId);

    return (
      product.name.toLowerCase().includes(query) ||
      product.brand.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      categoryName?.toLowerCase().includes(query)
    );
  });
}

function applyTags(products: Product[], tags?: string[]): Product[] {
  if (!tags?.length) return products;

  return products.filter((product) =>
    tags.some((tag) => product.tags.includes(tag)),
  );
}

// Get Products By IDs
export async function getProductsByIds(ids: string[]): Promise<Product[]> {
  const uniqueIds = [...new Set(ids)];

  return uniqueIds
    .map((id) => productsMap.get(id))
    .filter((product): product is Product => product !== undefined);
}
// Get Product By ID
export async function getProductById(id: string): Promise<Product | null> {
  return productsMap.get(id) ?? null;
}

export async function getRelatedProducts(
  product: Product,
  limit = 4,
): Promise<Product[]> {
  return mockProducts
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, limit);
}

export async function getFlashSaleProducts(limit = 8): Promise<Product[]> {
  return mockProducts.filter((p) => p.oldPrice !== undefined).slice(0, limit);
}
export async function getBestSellingProducts(limit = 4): Promise<Product[]> {
  return [...mockProducts]
    .sort((a, b) => b.soldCount - a.soldCount)
    .slice(0, limit);
}

export async function getExploreProducts(limit = 16): Promise<Product[]> {
  return mockProducts.slice(0, limit);
}
