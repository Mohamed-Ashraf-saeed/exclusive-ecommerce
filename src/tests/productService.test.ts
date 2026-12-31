import { describe, it, expect } from "vitest";

import {
  getProducts,
  getProductById,
  getProductsByIds,
} from "../services/productService";

import { mockProducts } from "../mockData/MockData";
import { getCategories } from "../services/categoryService";

import type { GetProductsParams } from "../types/GlopalTypes";

// ========================================
// Test Helpers
// ========================================

function createEmptyFilters(): GetProductsParams["filters"] {
  return {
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
}

describe("ProductService", () => {
  // ========================================
  // getProducts - Basic
  // ========================================

  describe("getProducts", () => {
    it("should return all products when no filters are applied", async () => {
      const result = await getProducts({
        filters: createEmptyFilters(),
        sortBy: "default",
      });

      expect(result.total).toBe(mockProducts.length);
      expect(result.data).toEqual(mockProducts.slice(0, 16));
    });

    it("should return the correct response structure", async () => {
      const result = await getProducts({
        filters: createEmptyFilters(),
        sortBy: "default",
      });

      expect(result).toHaveProperty("data");
      expect(result).toHaveProperty("total");
      expect(result).toHaveProperty("page");
      expect(result).toHaveProperty("limit");
      expect(result).toHaveProperty("totalPages");
      expect(result).toHaveProperty("facets");
    });

    it("should return an empty result when no products match", async () => {
      const result = await getProducts({
        filters: createEmptyFilters(),
        sortBy: "default",
        searchQuery: "product-that-does-not-exist-12345",
      });

      expect(result.data).toEqual([]);
      expect(result.total).toBe(0);
      expect(result.totalPages).toBe(0);
    });
  });

  // ========================================
  // Search
  // ========================================

  describe("Search", () => {
    it("should search products by name", async () => {
      const product = mockProducts[0];

      const result = await getProducts({
        filters: createEmptyFilters(),
        sortBy: "default",
        searchQuery: product.name,
      });

      expect(result.data.map((item) => item.id)).toContain(product.id);
    });

    it("should search without case sensitivity", async () => {
      const product = mockProducts[0];

      const result = await getProducts({
        filters: createEmptyFilters(),
        sortBy: "default",
        searchQuery: product.name.toUpperCase(),
      });

      expect(result.data.map((item) => item.id)).toContain(product.id);
    });

    it("should ignore leading and trailing spaces", async () => {
      const product = mockProducts[0];

      const result = await getProducts({
        filters: createEmptyFilters(),
        sortBy: "default",
        searchQuery: `  ${product.name}  `,
      });

      expect(result.data.map((item) => item.id)).toContain(product.id);
    });

    it("should search products by brand", async () => {
      const product = mockProducts[0];

      const result = await getProducts({
        filters: createEmptyFilters(),
        searchQuery: product.brand,
        sortBy: "default",
      });

      expect(result.data.length).toBeGreaterThan(0);

      result.data.forEach((item) => {
        expect(item.brand.toLowerCase()).toContain(product.brand.toLowerCase());
      });
    });

    it("should search products by category name", async () => {
      const categories = await getCategories();
      const product = mockProducts.find((item) =>
        categories.some((category) => category.id === item.categoryId),
      );

      if (!product) return;

      const category = categories.find(
        (item) => item.id === product.categoryId,
      )!;

      const result = await getProducts({
        filters: createEmptyFilters(),
        sortBy: "default",
        searchQuery: category.name,
      });

      expect(result.data.map((item) => item.id)).toContain(product.id);
    });
  });

  // ========================================
  // Tags
  // ========================================

  describe("Tags", () => {
    it("should return products matching at least one selected tag", async () => {
      const productWithTags = mockProducts.find(
        (product) => product.tags.length > 0,
      );

      if (!productWithTags) return;

      const selectedTag = productWithTags.tags[0];

      const result = await getProducts({
        filters: createEmptyFilters(),
        sortBy: "default",
        tags: [selectedTag],
      });

      expect(result.data.length).toBeGreaterThan(0);

      result.data.forEach((product) => {
        expect(product.tags).toContain(selectedTag);
      });
    });

    it("should return products matching any of multiple selected tags", async () => {
      const productsWithTags = mockProducts.filter(
        (product) => product.tags.length > 0,
      );

      if (productsWithTags.length === 0) return;

      const selectedTags = [
        ...new Set(
          productsWithTags
            .slice(0, 2)
            .flatMap((product) => product.tags.slice(0, 1)),
        ),
      ];

      const result = await getProducts({
        filters: createEmptyFilters(),
        sortBy: "default",
        tags: selectedTags,
      });

      result.data.forEach((product) => {
        expect(product.tags.some((tag) => selectedTags.includes(tag))).toBe(
          true,
        );
      });
    });
  });

  // ========================================
  // Category Filtering
  // ========================================

  describe("Category Filtering", () => {
    it("should return products belonging to the selected main category or its descendants", async () => {
      const categories = await getCategories();
      const mainCategory = categories.find(
        (category) => category.parentId === null,
      );

      if (!mainCategory) return;

      const result = await getProducts({
        filters: {
          ...createEmptyFilters(),
          mainCategoryId: mainCategory.id,
        },
        sortBy: "default",
      });

      const categoryIds = [
        mainCategory.id,
        ...categories
          .filter((category) => category.parentId === mainCategory.id)
          .map((category) => category.id),
      ];

      expect(result.data.length).toBeGreaterThan(0);

      result.data.forEach((product) => {
        expect(categoryIds).toContain(product.categoryId);
      });
    });
  });

  // ========================================
  // Price Filtering
  // ========================================

  describe("Price Filtering", () => {
    it("should return products within the selected price range", async () => {
      const product = mockProducts[0];

      const result = await getProducts({
        filters: {
          ...createEmptyFilters(),
          minPrice: product.price,
          maxPrice: product.price,
        },
        sortBy: "default",
      });

      result.data.forEach((item) => {
        expect(item.price).toBe(product.price);
      });

      expect(result.data.map((item) => item.id)).toContain(product.id);
    });

    it("should respect minimum price", async () => {
      const minPrice = Math.min(...mockProducts.map((p) => p.price));

      const result = await getProducts({
        filters: {
          ...createEmptyFilters(),
          minPrice,
        },
        sortBy: "default",
      });

      result.data.forEach((product) => {
        expect(product.price).toBeGreaterThanOrEqual(minPrice);
      });
    });

    it("should respect maximum price", async () => {
      const maxPrice = Math.max(...mockProducts.map((p) => p.price));

      const result = await getProducts({
        filters: {
          ...createEmptyFilters(),
          maxPrice,
        },
        sortBy: "default",
      });

      result.data.forEach((product) => {
        expect(product.price).toBeLessThanOrEqual(maxPrice);
      });
    });
  });

  // ========================================
  // Rating Filtering
  // ========================================

  describe("Rating Filtering", () => {
    it("should return products with rating greater than or equal to selected rating", async () => {
      const minRating = 4;

      const result = await getProducts({
        filters: {
          ...createEmptyFilters(),
          minRating,
        },
        sortBy: "default",
      });

      result.data.forEach((product) => {
        expect(product.rating).toBeGreaterThanOrEqual(minRating);
      });
    });
  });

  // ========================================
  // Availability Filtering
  // ========================================

  describe("Availability Filtering", () => {
    it("should return only in-stock products", async () => {
      const result = await getProducts({
        filters: {
          ...createEmptyFilters(),
          inStockOnly: true,
        },
        sortBy: "default",
      });

      expect(result.data.length).toBeGreaterThan(0);

      result.data.forEach((product) => {
        expect(product.inStock).toBe(true);
      });
    });
  });

  // ========================================
  // Brand Filtering
  // ========================================

  describe("Brand Filtering", () => {
    it("should return products matching selected brands", async () => {
      const selectedBrand = mockProducts[0].brand;

      const result = await getProducts({
        filters: {
          ...createEmptyFilters(),
          brands: [selectedBrand],
        },
        sortBy: "default",
      });

      expect(result.data.length).toBeGreaterThan(0);

      result.data.forEach((product) => {
        expect(product.brand).toBe(selectedBrand);
      });
    });

    it("should support multiple selected brands using OR", async () => {
      const selectedBrands = [
        ...new Set(mockProducts.map((product) => product.brand)),
      ].slice(0, 2);

      const result = await getProducts({
        filters: {
          ...createEmptyFilters(),
          brands: selectedBrands,
        },
        sortBy: "default",
      });

      result.data.forEach((product) => {
        expect(selectedBrands).toContain(product.brand);
      });
    });
  });

  // ========================================
  // Color Filtering
  // ========================================

  describe("Color Filtering", () => {
    it("should return products matching selected colors", async () => {
      const product = mockProducts.find(
        (item) => item.colors && item.colors.length > 0,
      );

      if (!product) return;

      const selectedColor = product.colors![0];

      const result = await getProducts({
        filters: {
          ...createEmptyFilters(),
          colors: [selectedColor],
        },
        sortBy: "default",
      });

      expect(result.data.map((item) => item.id)).toContain(product.id);

      result.data.forEach((item) => {
        expect(item.colors).toContain(selectedColor);
      });
    });
  });

  // ========================================
  // Size Filtering
  // ========================================

  describe("Size Filtering", () => {
    it("should return products matching selected sizes", async () => {
      const product = mockProducts.find(
        (item) => item.sizes && item.sizes.length > 0,
      );

      if (!product) return;

      const selectedSize = product.sizes![0];

      const result = await getProducts({
        filters: {
          ...createEmptyFilters(),
          sizes: [selectedSize],
        },
        sortBy: "default",
      });

      expect(result.data.map((item) => item.id)).toContain(product.id);

      result.data.forEach((item) => {
        expect(item.sizes).toContain(selectedSize);
      });
    });
  });

  // ========================================
  // Sorting
  // ========================================

  describe("Sorting", () => {
    it("should sort products by price ascending", async () => {
      const result = await getProducts({
        filters: createEmptyFilters(),
        sortBy: "price-low",
        limit: mockProducts.length,
      });

      const prices = result.data.map((product) => product.price);

      expect(prices).toEqual([...prices].sort((a, b) => a - b));
    });

    it("should sort products by price descending", async () => {
      const result = await getProducts({
        filters: createEmptyFilters(),
        sortBy: "price-high",
        limit: mockProducts.length,
      });

      const prices = result.data.map((product) => product.price);

      expect(prices).toEqual([...prices].sort((a, b) => b - a));
    });

    it("should sort products by rating descending", async () => {
      const result = await getProducts({
        filters: createEmptyFilters(),
        sortBy: "rating",
        limit: mockProducts.length,
      });

      const ratings = result.data.map((product) => product.rating);

      expect(ratings).toEqual([...ratings].sort((a, b) => b - a));
    });

    it("should sort products by newest first", async () => {
      const result = await getProducts({
        filters: createEmptyFilters(),
        sortBy: "newest",
        limit: mockProducts.length,
      });

      const dates = result.data.map((product) =>
        new Date(product.createdAt).getTime(),
      );

      expect(dates).toEqual([...dates].sort((a, b) => b - a));
    });

    it("should sort products by best selling first", async () => {
      const result = await getProducts({
        filters: createEmptyFilters(),
        sortBy: "best-selling",
        limit: mockProducts.length,
      });

      const soldCounts = result.data.map((product) => product.soldCount);

      expect(soldCounts).toEqual([...soldCounts].sort((a, b) => b - a));
    });
  });

  // ========================================
  // Pagination
  // ========================================

  describe("Pagination", () => {
    it("should return the requested page", async () => {
      const result = await getProducts({
        filters: createEmptyFilters(),
        sortBy: "default",
        page: 2,
        limit: 5,
      });

      expect(result.page).toBe(2);
      expect(result.limit).toBe(5);
      expect(result.data).toHaveLength(5);
    });

    it("should calculate total pages correctly", async () => {
      const limit = 5;

      const result = await getProducts({
        filters: createEmptyFilters(),
        sortBy: "default",
        limit,
      });

      expect(result.totalPages).toBe(Math.ceil(result.total / limit));
    });

    it("should prevent page from exceeding total pages", async () => {
      const result = await getProducts({
        filters: createEmptyFilters(),
        sortBy: "default",
        page: 999,
        limit: 5,
      });

      expect(result.page).toBe(result.totalPages);
    });

    it("should not return more products than the selected limit", async () => {
      const result = await getProducts({
        filters: createEmptyFilters(),
        sortBy: "default",
        limit: 3,
      });

      expect(result.data.length).toBeLessThanOrEqual(3);
    });
  });

  // ========================================
  // Facets
  // ========================================

  describe("Facets", () => {
    it("should return all expected facet groups", async () => {
      const result = await getProducts({
        filters: createEmptyFilters(),
        sortBy: "default",
      });

      expect(result.facets).toHaveProperty("categories");
      expect(result.facets).toHaveProperty("brands");
      expect(result.facets).toHaveProperty("colors");
      expect(result.facets).toHaveProperty("sizes");
      expect(result.facets).toHaveProperty("ratings");
      expect(result.facets).toHaveProperty("inStockCount");
    });

    it("should calculate facets before pagination", async () => {
      const firstResult = await getProducts({
        filters: createEmptyFilters(),
        sortBy: "default",
        limit: 1,
      });

      const secondResult = await getProducts({
        filters: createEmptyFilters(),
        sortBy: "default",
        limit: 10,
      });

      expect(firstResult.facets).toEqual(secondResult.facets);
    });

    it("should return rating facets from 5 down to 1", async () => {
      const result = await getProducts({
        filters: createEmptyFilters(),
        sortBy: "default",
      });

      expect(result.facets.ratings.map((item) => item.minRating)).toEqual([
        5, 4, 3, 2, 1,
      ]);
    });

    it("should return non-negative facet counts", async () => {
      const result = await getProducts({
        filters: createEmptyFilters(),
        sortBy: "default",
      });

      const allCounts = [
        ...result.facets.categories.map((item) => item.count),
        ...result.facets.brands.map((item) => item.count),
        ...result.facets.colors.map((item) => item.count),
        ...result.facets.sizes.map((item) => item.count),
        ...result.facets.ratings.map((item) => item.count),
        result.facets.inStockCount,
      ];

      allCounts.forEach((count) => {
        expect(count).toBeGreaterThanOrEqual(0);
      });
    });
  });

  // ========================================
  // Get Products By IDs
  // ========================================

  describe("getProductsByIds", () => {
    it("should return products matching the provided IDs", async () => {
      const ids = mockProducts.slice(0, 2).map((product) => product.id);

      const result = await getProductsByIds(ids);

      expect(result.map((product) => product.id)).toEqual(ids);
    });

    it("should remove duplicate IDs", async () => {
      const id = mockProducts[0].id;

      const result = await getProductsByIds([id, id]);

      expect(result).toHaveLength(1);
      expect(result[0].id).toBe(id);
    });

    it("should ignore IDs that do not exist", async () => {
      const result = await getProductsByIds([
        mockProducts[0].id,
        "unknown-product",
      ]);

      expect(result).toHaveLength(1);
      expect(result[0].id).toBe(mockProducts[0].id);
    });

    it("should return an empty array when no IDs match", async () => {
      const result = await getProductsByIds(["unknown-1", "unknown-2"]);

      expect(result).toEqual([]);
    });
  });

  // ========================================
  // Get Product By ID
  // ========================================

  describe("getProductById", () => {
    it("should return the product when ID exists", async () => {
      const expectedProduct = mockProducts[0];

      const result = await getProductById(expectedProduct.id);

      expect(result).toEqual(expectedProduct);
    });

    it("should return null when ID does not exist", async () => {
      const result = await getProductById("unknown-product");

      expect(result).toBeNull();
    });
  });
});
