import { describe, it, expect } from "vitest";
import {
  defaultFilters,
  defaultPage,
  defaultSortBy,
  getValidNumber,
  parseFiltersFromURL,
  parsePageFromURL,
  parseSortByFromURL,
  updateProductsSearchParams,
} from "../utils/productUrlUtils";

import type {
  Category,
  ProductFilterOptions,
  ProductFilters,
} from "../types/GlopalTypes";

// ========================================
// Test Data
// ========================================

const mockCategories: Category[] = [
  // Main Category: Electronics
  {
    id: "electronics",
    name: "Electronics",
    parentId: null,
  },
  {
    id: "phones",
    name: "Phones",
    parentId: "electronics",
  },
  {
    id: "android",
    name: "Android Phones",
    parentId: "phones",
  },
  {
    id: "laptops",
    name: "Laptops",
    parentId: "electronics",
  },

  // Main Category: Fashion
  {
    id: "fashion",
    name: "Fashion",
    parentId: null,
  },
  {
    id: "shirts",
    name: "Shirts",
    parentId: "fashion",
  },
];

const mockFilterOptions: ProductFilterOptions = {
  brands: ["Samsung", "Apple", "Nike"],
  colors: ["Black", "White", "Red"],
  sizes: ["S", "M", "L", "XL"],

  priceRange: {
    min: 100,
    max: 15000,
  },
};

// Helper function to execute parseFiltersFromURL
const parseFilters = (query: string = "") => {
  const searchParams = new URLSearchParams(query);

  return parseFiltersFromURL(searchParams, mockCategories, mockFilterOptions);
};

// ========================================
// Default Values
// ========================================

describe("Default Values", () => {
  it("should have correct default filters", () => {
    expect(defaultFilters).toEqual({
      mainCategoryId: null,
      subcategoryIds: [],
      minPrice: null,
      maxPrice: null,
      minRating: null,
      inStockOnly: false,
      brands: [],
      colors: [],
      sizes: [],
    });
  });

  it("should have default sorting value", () => {
    expect(defaultSortBy).toBe("default");
  });

  it("should have default page value", () => {
    expect(defaultPage).toBe(1);
  });

  it("should return default filters when URL is empty", () => {
    expect(parseFilters()).toEqual(defaultFilters);
  });
});

// ========================================
// getValidNumber
// ========================================

describe("getValidNumber", () => {
  it("should convert a valid numeric string to number", () => {
    expect(getValidNumber("500")).toBe(500);
  });

  it("should return null for null value", () => {
    expect(getValidNumber(null)).toBeNull();
  });

  it("should return null for empty string", () => {
    expect(getValidNumber("")).toBeNull();
  });

  it("should return null for whitespace", () => {
    expect(getValidNumber("   ")).toBeNull();
  });

  it("should return null for non-numeric string", () => {
    expect(getValidNumber("abc")).toBeNull();
  });

  it("should return null for Infinity", () => {
    expect(getValidNumber("Infinity")).toBeNull();
  });
});

// ========================================
// Main Category
// ========================================

describe("Main Category Validation", () => {
  it("should accept an existing main category", () => {
    const filters = parseFilters("category=electronics");

    expect(filters.mainCategoryId).toBe("electronics");
  });

  it("should reject a non-existing category", () => {
    const filters = parseFilters("category=unknown");

    expect(filters.mainCategoryId).toBeNull();
  });

  it("should reject a subcategory as main category", () => {
    const filters = parseFilters("category=phones");

    expect(filters.mainCategoryId).toBeNull();
  });
});

// ========================================
// Subcategories
// ========================================

describe("Subcategory Validation", () => {
  it("should accept subcategories belonging to selected main category", () => {
    const filters = parseFilters(
      "category=electronics&subcategory=phones&subcategory=laptops",
    );

    expect(filters.subcategoryIds).toEqual(["phones", "laptops"]);
  });

  it("should accept nested descendant categories", () => {
    const filters = parseFilters("category=electronics&subcategory=android");

    expect(filters.subcategoryIds).toEqual(["android"]);
  });

  it("should reject subcategories belonging to another main category", () => {
    const filters = parseFilters("category=electronics&subcategory=shirts");

    expect(filters.subcategoryIds).toEqual([]);
  });

  it("should remove duplicate subcategories", () => {
    const filters = parseFilters(
      "category=electronics&subcategory=phones&subcategory=phones",
    );

    expect(filters.subcategoryIds).toEqual(["phones"]);
  });

  it("should ignore subcategories when no valid main category exists", () => {
    const filters = parseFilters("subcategory=phones&subcategory=laptops");

    expect(filters.subcategoryIds).toEqual([]);
  });
});

// ========================================
// Price Validation
// ========================================

describe("Price Validation", () => {
  it("should accept valid minimum price", () => {
    const filters = parseFilters("minPrice=500");

    expect(filters.minPrice).toBe(500);
    expect(filters.maxPrice).toBeNull();
  });

  it("should accept valid maximum price", () => {
    const filters = parseFilters("maxPrice=3000");

    expect(filters.minPrice).toBeNull();
    expect(filters.maxPrice).toBe(3000);
  });

  it("should accept valid minimum and maximum prices", () => {
    const filters = parseFilters("minPrice=500&maxPrice=3000");

    expect(filters.minPrice).toBe(500);
    expect(filters.maxPrice).toBe(3000);
  });

  it("should accept price values equal to catalog boundaries", () => {
    const filters = parseFilters("minPrice=100&maxPrice=15000");

    expect(filters.minPrice).toBe(100);
    expect(filters.maxPrice).toBe(15000);
  });

  it("should ignore both prices when minimum is greater than maximum", () => {
    const filters = parseFilters("minPrice=3000&maxPrice=500");

    expect(filters.minPrice).toBeNull();
    expect(filters.maxPrice).toBeNull();
  });

  it("should reject minimum price below catalog range", () => {
    const filters = parseFilters("minPrice=50");

    expect(filters.minPrice).toBeNull();
  });

  it("should reject maximum price above catalog range", () => {
    const filters = parseFilters("maxPrice=20000");

    expect(filters.maxPrice).toBeNull();
  });

  it("should keep valid maximum when minimum is invalid", () => {
    const filters = parseFilters("minPrice=50&maxPrice=3000");

    expect(filters.minPrice).toBeNull();
    expect(filters.maxPrice).toBe(3000);
  });

  it("should keep valid minimum when maximum is invalid", () => {
    const filters = parseFilters("minPrice=500&maxPrice=20000");

    expect(filters.minPrice).toBe(500);
    expect(filters.maxPrice).toBeNull();
  });

  it("should ignore non-numeric price values", () => {
    const filters = parseFilters("minPrice=abc&maxPrice=xyz");

    expect(filters.minPrice).toBeNull();
    expect(filters.maxPrice).toBeNull();
  });

  it("should ignore negative price values", () => {
    const filters = parseFilters("minPrice=-500&maxPrice=3000");

    expect(filters.minPrice).toBeNull();
    expect(filters.maxPrice).toBe(3000);
  });
});

// ========================================
// Rating Validation
// ========================================

describe("Rating Validation", () => {
  it("should accept supported rating values", () => {
    [1, 2, 3, 4, 5].forEach((rating) => {
      const filters = parseFilters(`rating=${rating}`);

      expect(filters.minRating).toBe(rating);
    });
  });

  it("should reject rating greater than 5", () => {
    const filters = parseFilters("rating=6");

    expect(filters.minRating).toBeNull();
  });

  it("should reject rating less than 1", () => {
    const filters = parseFilters("rating=0");

    expect(filters.minRating).toBeNull();
  });

  it("should reject decimal rating", () => {
    const filters = parseFilters("rating=4.5");

    expect(filters.minRating).toBeNull();
  });

  it("should reject non-numeric rating", () => {
    const filters = parseFilters("rating=abc");

    expect(filters.minRating).toBeNull();
  });
});

// ========================================
// Availability Validation
// ========================================

describe("Availability Validation", () => {
  it("should accept true value", () => {
    const filters = parseFilters("inStock=true");

    expect(filters.inStockOnly).toBe(true);
  });

  it("should return false when value is false", () => {
    const filters = parseFilters("inStock=false");

    expect(filters.inStockOnly).toBe(false);
  });

  it("should reject invalid boolean values", () => {
    const filters = parseFilters("inStock=yes");

    expect(filters.inStockOnly).toBe(false);
  });

  it("should use false when parameter is missing", () => {
    const filters = parseFilters();

    expect(filters.inStockOnly).toBe(false);
  });
});

// ========================================
// Brands Validation
// ========================================

describe("Brands Validation", () => {
  it("should accept existing brands", () => {
    const filters = parseFilters("brand=Samsung&brand=Apple");

    expect(filters.brands).toEqual(["Samsung", "Apple"]);
  });

  it("should reject unknown brands", () => {
    const filters = parseFilters("brand=Unknown");

    expect(filters.brands).toEqual([]);
  });

  it("should remove duplicate brands", () => {
    const filters = parseFilters("brand=Samsung&brand=Samsung&brand=Apple");

    expect(filters.brands).toEqual(["Samsung", "Apple"]);
  });

  it("should keep valid brands and reject invalid ones", () => {
    const filters = parseFilters("brand=Samsung&brand=Unknown&brand=Apple");

    expect(filters.brands).toEqual(["Samsung", "Apple"]);
  });
});

// ========================================
// Colors Validation
// ========================================

describe("Colors Validation", () => {
  it("should accept existing colors", () => {
    const filters = parseFilters("color=Black&color=White");

    expect(filters.colors).toEqual(["Black", "White"]);
  });

  it("should reject unknown colors", () => {
    const filters = parseFilters("color=Blue");

    expect(filters.colors).toEqual([]);
  });

  it("should remove duplicate colors", () => {
    const filters = parseFilters("color=Black&color=Black&color=White");

    expect(filters.colors).toEqual(["Black", "White"]);
  });

  it("should keep valid colors and reject invalid ones", () => {
    const filters = parseFilters("color=Black&color=Blue&color=White");

    expect(filters.colors).toEqual(["Black", "White"]);
  });
});

// ========================================
// Sizes Validation
// ========================================

describe("Sizes Validation", () => {
  it("should accept existing sizes", () => {
    const filters = parseFilters("size=M&size=XL");

    expect(filters.sizes).toEqual(["M", "XL"]);
  });

  it("should reject unknown sizes", () => {
    const filters = parseFilters("size=XXL");

    expect(filters.sizes).toEqual([]);
  });

  it("should remove duplicate sizes", () => {
    const filters = parseFilters("size=M&size=M&size=XL");

    expect(filters.sizes).toEqual(["M", "XL"]);
  });

  it("should keep valid sizes and reject invalid ones", () => {
    const filters = parseFilters("size=M&size=XXL&size=XL");

    expect(filters.sizes).toEqual(["M", "XL"]);
  });
});
// ========================================
// parseSortByFromURL Tests
// ========================================

describe("parseSortByFromURL", () => {
  it("should return default sorting when sort parameter is missing", () => {
    const searchParams = new URLSearchParams();

    expect(parseSortByFromURL(searchParams)).toBe("default");
  });

  it("should accept default sorting", () => {
    const searchParams = new URLSearchParams("sort=default");

    expect(parseSortByFromURL(searchParams)).toBe("default");
  });

  it("should accept all valid sorting options", () => {
    const validOptions = [
      "price-low",
      "price-high",
      "rating",
      "newest",
      "best-selling",
    ] as const;

    validOptions.forEach((option) => {
      const searchParams = new URLSearchParams(`sort=${option}`);

      expect(parseSortByFromURL(searchParams)).toBe(option);
    });
  });

  it("should return default sorting for invalid values", () => {
    const searchParams = new URLSearchParams("sort=invalid");

    expect(parseSortByFromURL(searchParams)).toBe("default");
  });

  it("should return default sorting when sort is empty", () => {
    const searchParams = new URLSearchParams("sort=");

    expect(parseSortByFromURL(searchParams)).toBe("default");
  });

  it("should use the first value when sort parameter is repeated", () => {
    const searchParams = new URLSearchParams("sort=rating&sort=price-low");

    expect(parseSortByFromURL(searchParams)).toBe("rating");
  });
});
// ========================================
// parsePageFromURL Tests
// ========================================

describe("parsePageFromURL", () => {
  it("should return default page when page parameter is missing", () => {
    const searchParams = new URLSearchParams();

    expect(parsePageFromURL(searchParams)).toBe(1);
  });

  it("should return the valid page number", () => {
    const searchParams = new URLSearchParams("page=3");

    expect(parsePageFromURL(searchParams)).toBe(3);
  });

  it("should accept page 1", () => {
    const searchParams = new URLSearchParams("page=1");

    expect(parsePageFromURL(searchParams)).toBe(1);
  });

  it("should return default page for non-numeric values", () => {
    const searchParams = new URLSearchParams("page=abc");

    expect(parsePageFromURL(searchParams)).toBe(1);
  });

  it("should return default page for empty values", () => {
    const searchParams = new URLSearchParams("page=");

    expect(parsePageFromURL(searchParams)).toBe(1);
  });

  it("should return default page for zero", () => {
    const searchParams = new URLSearchParams("page=0");

    expect(parsePageFromURL(searchParams)).toBe(1);
  });

  it("should return default page for negative numbers", () => {
    const searchParams = new URLSearchParams("page=-2");

    expect(parsePageFromURL(searchParams)).toBe(1);
  });

  it("should return default page for decimal numbers", () => {
    const searchParams = new URLSearchParams("page=1.5");

    expect(parsePageFromURL(searchParams)).toBe(1);
  });

  it("should accept large positive integer values", () => {
    const searchParams = new URLSearchParams("page=999");

    expect(parsePageFromURL(searchParams)).toBe(999);
  });
});

// ========================================
// updateProductsSearchParams Tests
// ========================================

describe("updateProductsSearchParams", () => {
  it("should return empty search params when all values are default", () => {
    const currentParams = new URLSearchParams();

    const filters: ProductFilters = {
      ...defaultFilters,
    };

    const result = updateProductsSearchParams(
      currentParams,
      filters,
      defaultSortBy,
      defaultPage,
    );

    expect(result.toString()).toBe("");
  });

  it("should preserve unrelated search parameters", () => {
    const currentParams = new URLSearchParams(
      "campaign=sale&category=old-category&sort=rating",
    );

    const filters: ProductFilters = {
      ...defaultFilters,
    };

    const result = updateProductsSearchParams(
      currentParams,
      filters,
      "default",
      defaultPage,
    );

    expect(result.get("campaign")).toBe("sale");
    expect(result.has("category")).toBe(false);
    expect(result.has("sort")).toBe(false);
  });

  it("should correctly add all product filters", () => {
    const currentParams = new URLSearchParams();

    const filters: ProductFilters = {
      mainCategoryId: "electronics",
      subcategoryIds: ["phones", "laptops"],
      minPrice: 500,
      maxPrice: 5000,
      minRating: 4,
      inStockOnly: true,
      brands: ["Samsung", "Apple"],
      colors: ["Black", "White"],
      sizes: ["M", "L"],
    };

    const result = updateProductsSearchParams(
      currentParams,
      filters,
      "price-low",
      2,
    );

    expect(result.get("category")).toBe("electronics");
    expect(result.getAll("subcategory")).toEqual(["phones", "laptops"]);

    expect(result.get("minPrice")).toBe("500");
    expect(result.get("maxPrice")).toBe("5000");

    expect(result.get("rating")).toBe("4");
    expect(result.get("inStock")).toBe("true");

    expect(result.getAll("brand")).toEqual(["Samsung", "Apple"]);
    expect(result.getAll("color")).toEqual(["Black", "White"]);
    expect(result.getAll("size")).toEqual(["M", "L"]);

    expect(result.get("sort")).toBe("price-low");
    expect(result.get("page")).toBe("2");
  });

  it("should remove old product parameters before adding new values", () => {
    const currentParams = new URLSearchParams(
      "category=old&brand=Samsung&brand=Apple&sort=rating&page=3",
    );

    const filters: ProductFilters = {
      ...defaultFilters,
      mainCategoryId: "fashion",
      brands: ["Nike"],
    };

    const result = updateProductsSearchParams(
      currentParams,
      filters,
      "newest",
      1,
    );

    expect(result.get("category")).toBe("fashion");
    expect(result.getAll("brand")).toEqual(["Nike"]);
    expect(result.get("sort")).toBe("newest");
    expect(result.has("page")).toBe(false);
  });

  it("should not modify the original search parameters", () => {
    const currentParams = new URLSearchParams("campaign=sale&brand=Samsung");

    const originalValue = currentParams.toString();

    const filters: ProductFilters = {
      ...defaultFilters,
      brands: ["Apple"],
    };

    updateProductsSearchParams(currentParams, filters, "default", 1);

    expect(currentParams.toString()).toBe(originalValue);
  });

  it("should not include default values in the URL", () => {
    const currentParams = new URLSearchParams();

    const filters: ProductFilters = {
      ...defaultFilters,
    };

    const result = updateProductsSearchParams(
      currentParams,
      filters,
      "default",
      1,
    );

    expect(result.has("sort")).toBe(false);
    expect(result.has("page")).toBe(false);
    expect(result.has("inStock")).toBe(false);
    expect(result.has("minPrice")).toBe(false);
    expect(result.has("maxPrice")).toBe(false);
    expect(result.has("rating")).toBe(false);
  });

  it("should maintain the agreed parameter order", () => {
    const currentParams = new URLSearchParams("campaign=sale");

    const filters: ProductFilters = {
      mainCategoryId: "electronics",
      subcategoryIds: ["phones"],
      minPrice: 500,
      maxPrice: 5000,
      minRating: 4,
      inStockOnly: true,
      brands: ["Samsung"],
      colors: ["Black"],
      sizes: ["M"],
    };

    const result = updateProductsSearchParams(
      currentParams,
      filters,
      "rating",
      2,
    );

    expect([...result.keys()]).toEqual([
      "campaign",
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
    ]);
  });
});
