import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import type { PropsWithChildren } from "react";
import { MemoryRouter, useLocation } from "react-router-dom";

import { useProducts } from "../hooks/useProducts";
import { getProducts } from "../services/productService";
import { defaultFilters } from "../utils/productUrlUtils";
import type {
  Category,
  GetProductsResponse,
  ProductFilterOptions,
} from "../types/GlopalTypes";

// ========================================
// 1. Mock data and services
// ========================================

// useProducts reads categories and filter options when its file is imported,
// so this data must exist before the import. vi.hoisted makes that happen.
const { mockCategories, mockFilterOptions } = vi.hoisted(() => {
  const mockCategories: Category[] = [
    { id: "electronics", name: "Electronics", parentId: null },
    { id: "phones", name: "Phones", parentId: "electronics" },
    { id: "laptops", name: "Laptops", parentId: "electronics" },
    { id: "fashion", name: "Fashion", parentId: null },
  ];

  const mockFilterOptions: ProductFilterOptions = {
    brands: ["Samsung", "Apple", "Nike"],
    colors: ["Black", "White", "Red"],
    sizes: ["S", "M", "L", "XL"],
    priceRange: { min: 100, max: 15000 },
  };

  return { mockCategories, mockFilterOptions };
});

vi.mock("../services/categoryService", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../services/categoryService")>()),
  getCategories: () => mockCategories,
}));

vi.mock("../services/productService", () => ({
  getProductFilterOptions: () => mockFilterOptions,
  getProducts: vi.fn(),
}));

const mockResponse: GetProductsResponse = {
  data: [],
  total: 0,
  page: 1,
  limit: 16,
  totalPages: 0,
  facets: {
    categories: [],
    brands: [],
    colors: [],
    sizes: [],
    ratings: [],
    inStockCount: 0,
  },
};

// ========================================
// 2. Helpers
// ========================================

// Runs the hook on a fake URL, waits for the first load,
// and returns the hook result together with the current URL params.
async function setup(url = "/products") {
  function Wrapper({ children }: PropsWithChildren) {
    return <MemoryRouter initialEntries={[url]}>{children}</MemoryRouter>;
  }

  const { result } = renderHook(
    () => ({ hook: useProducts(), location: useLocation() }),
    { wrapper: Wrapper },
  );

  await waitFor(() => expect(result.current.hook.isLoading).toBe(false));

  return {
    hook: () => result.current.hook,
    params: () => new URLSearchParams(result.current.location.search),
  };
}

function lastRequest() {
  return vi.mocked(getProducts).mock.lastCall?.[0];
}

beforeEach(() => {
  vi.mocked(getProducts).mockReset();
  vi.mocked(getProducts).mockResolvedValue(mockResponse);
});

// ========================================
// 3. Reading the URL
// ========================================

describe("useProducts - URL Reading", () => {
  it("should use default values when URL is empty", async () => {
    const { hook } = await setup();

    expect(hook().filters).toEqual(defaultFilters);
    expect(hook().sortBy).toBe("default");
    expect(hook().searchQuery).toBe("");
    expect(lastRequest()?.page).toBe(1);
  });

  it("should read filters from URL", async () => {
    const { hook } = await setup(
      "/products?category=electronics&subcategory=phones&brand=Samsung&color=Black&rating=4&inStock=true&minPrice=500&maxPrice=5000",
    );

    expect(hook().filters).toEqual({
      mainCategoryId: "electronics",
      subcategoryIds: ["phones"],
      minPrice: 500,
      maxPrice: 5000,
      minRating: 4,
      inStockOnly: true,
      brands: ["Samsung"],
      colors: ["Black"],
      sizes: [],
    });
  });

  it("should read multiple values from URL", async () => {
    const { hook } = await setup(
      "/products?brand=Samsung&brand=Apple&color=Black&color=White&size=M&size=L",
    );

    expect(hook().filters.brands).toEqual(["Samsung", "Apple"]);
    expect(hook().filters.colors).toEqual(["Black", "White"]);
    expect(hook().filters.sizes).toEqual(["M", "L"]);
  });

  it("should read sorting, page and search query from URL", async () => {
    const { hook } = await setup("/products?q=phone&sort=price-high&page=3");

    expect(hook().sortBy).toBe("price-high");
    expect(hook().searchQuery).toBe("phone");
    expect(lastRequest()?.page).toBe(3);
  });

  it("should use defaults for invalid URL values", async () => {
    const { hook } = await setup("/products?sort=invalid&page=-5&rating=10");

    expect(hook().sortBy).toBe("default");
    expect(hook().filters.minRating).toBeNull();
    expect(lastRequest()?.page).toBe(1);
  });
});

// ========================================
// 4. Correcting the URL
// ========================================

describe("useProducts - URL Correction", () => {
  it("should remove invalid parameters and keep unrelated ones", async () => {
    const { params } = await setup(
      "/products?brand=Unknown&sort=invalid&page=0&campaign=sale&ref=home",
    );

    await waitFor(() =>
      expect(params().toString()).toBe("campaign=sale&ref=home"),
    );
  });
});

// ========================================
// 5. Fetching products
// ========================================

describe("useProducts - Products Fetching", () => {
  it("should start in the loading state", async () => {
    const { result } = renderHook(() => useProducts(), {
      wrapper: ({ children }: PropsWithChildren) => (
        <MemoryRouter>{children}</MemoryRouter>
      ),
    });

    expect(result.current.isLoading).toBe(true);
    expect(result.current.pageData).toBeNull();

    await waitFor(() => expect(result.current.isLoading).toBe(false));
  });

  it("should fetch once and return the response", async () => {
    const response = { ...mockResponse, total: 40, totalPages: 3 };
    vi.mocked(getProducts).mockResolvedValue(response);

    const { hook } = await setup();

    expect(getProducts).toHaveBeenCalledTimes(1);
    expect(hook().pageData).toEqual(response);
  });

  it("should pass the correct parameters to getProducts", async () => {
    await setup("/products?q=phone&brand=Samsung&sort=price-low&page=2");

    expect(getProducts).toHaveBeenCalledWith({
      page: 2,
      limit: 16,
      filters: { ...defaultFilters, brands: ["Samsung"] },
      sortBy: "price-low",
      searchQuery: "phone",
    });
  });

  it("should expose the real page when the URL page is too high", async () => {
    vi.mocked(getProducts).mockResolvedValue({
      ...mockResponse,
      total: 40,
      page: 3,
      totalPages: 3,
    });

    const { hook } = await setup("/products?page=999");

    expect(hook().pageData?.page).toBe(3);
  });

  it("should fetch again when retry is called", async () => {
    const { hook } = await setup();

    act(() => hook().retry());

    await waitFor(() => expect(getProducts).toHaveBeenCalledTimes(2));
    await waitFor(() => expect(hook().isLoading).toBe(false));
  });

  it("should ignore an old response that arrives after a newer one", async () => {
    let resolveOld!: (value: GetProductsResponse) => void;

    const { hook } = await setup();

    vi.mocked(getProducts)
      .mockReturnValueOnce(
        new Promise((resolve) => {
          resolveOld = resolve;
        }),
      )
      .mockResolvedValueOnce({ ...mockResponse, total: 2 });

    act(() => hook().setSortBy("price-low"));
    await waitFor(() => expect(getProducts).toHaveBeenCalledTimes(2));

    act(() => hook().setSortBy("price-high"));
    await waitFor(() => expect(hook().pageData?.total).toBe(2));

    await act(async () => resolveOld({ ...mockResponse, total: 1 }));

    expect(hook().pageData?.total).toBe(2);
  });
});

// ========================================
// 6. Handlers
// ========================================

describe("useProducts - Handlers", () => {
  it("should update filters, reset page and keep sort and search", async () => {
    const { hook, params } = await setup(
      "/products?q=phone&sort=rating&page=3",
    );

    act(() => hook().setFilters({ ...defaultFilters, brands: ["Samsung"] }));

    await waitFor(() => expect(hook().filters.brands).toEqual(["Samsung"]));
    expect(params().has("page")).toBe(false);
    expect(hook().sortBy).toBe("rating");
    expect(hook().searchQuery).toBe("phone");
    await waitFor(() => expect(lastRequest()?.page).toBe(1));
  });

  it("should change sorting, reset page and keep filters", async () => {
    const { hook, params } = await setup("/products?page=3&brand=Samsung");

    act(() => hook().setSortBy("price-high"));

    await waitFor(() => expect(hook().sortBy).toBe("price-high"));
    expect(params().has("page")).toBe(false);
    expect(hook().filters.brands).toEqual(["Samsung"]);
  });

  it("should change page without modifying filters", async () => {
    const { hook, params } = await setup("/products?brand=Samsung");

    act(() => hook().setPage(2));

    await waitFor(() => expect(params().get("page")).toBe("2"));
    expect(hook().filters.brands).toEqual(["Samsung"]);
    await waitFor(() => expect(lastRequest()?.page).toBe(2));
  });

  it.each([0, -1, 1.5])("should fall back to page 1 for %s", async (page) => {
    const { hook, params } = await setup("/products?page=2");

    act(() => hook().setPage(page));

    await waitFor(() => expect(params().has("page")).toBe(false));
    await waitFor(() => expect(lastRequest()?.page).toBe(1));
  });

  it("should clear all filters but keep sort and search", async () => {
    const { hook, params } = await setup(
      "/products?q=phone&category=electronics&subcategory=phones&brand=Samsung&color=Black&minPrice=500&rating=4&inStock=true&sort=rating&page=3",
    );

    act(() => hook().clearFilters());

    await waitFor(() => expect(hook().filters).toEqual(defaultFilters));
    expect(params().has("page")).toBe(false);
    expect(hook().sortBy).toBe("rating");
    expect(hook().searchQuery).toBe("phone");
  });
});

describe("useProducts - removeFilter", () => {
  it("should remove one brand without removing other brands", async () => {
    const { hook } = await setup("/products?brand=Samsung&brand=Apple");

    act(() => hook().removeFilter("brands", "Samsung"));

    await waitFor(() => expect(hook().filters.brands).toEqual(["Apple"]));
  });

  it("should remove min price and keep max price", async () => {
    const { hook } = await setup("/products?minPrice=500&maxPrice=5000");

    act(() => hook().removeFilter("minPrice"));

    await waitFor(() => expect(hook().filters.minPrice).toBeNull());
    expect(hook().filters.maxPrice).toBe(5000);
  });

  it("should remove rating filter", async () => {
    const { hook } = await setup("/products?rating=4");

    act(() => hook().removeFilter("minRating"));

    await waitFor(() => expect(hook().filters.minRating).toBeNull());
  });

  it("should remove availability filter", async () => {
    const { hook } = await setup("/products?inStock=true");

    act(() => hook().removeFilter("inStockOnly"));

    await waitFor(() => expect(hook().filters.inStockOnly).toBe(false));
  });

  it("should not change a multi-value filter without a value", async () => {
    const { hook } = await setup("/products?brand=Samsung");

    act(() => hook().removeFilter("brands"));

    expect(hook().filters.brands).toEqual(["Samsung"]);
  });
});

// ========================================
// 7. Error handling
// ========================================

describe("useProducts - Error Handling", () => {
  it("should show an error, then clear it after a successful retry", async () => {
    vi.mocked(getProducts).mockRejectedValueOnce(new Error("Network error"));

    const { hook } = await setup();

    expect(hook().productsError).toBe("Failed to load products");

    act(() => hook().retry());

    await waitFor(() => expect(hook().pageData).toEqual(mockResponse));
    expect(hook().productsError).toBeNull();
  });
});
