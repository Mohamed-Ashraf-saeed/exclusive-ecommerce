export type Product = {
  id: string;
  images: string[];
  name: string;
  brand: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewsCount: number;
  categoryId: string;
  colors?: string[];
  sizes?: string[];
  description: string;
  inStock: boolean;
  isNew: boolean;
  isFeatured: boolean;
  createdAt: string;
  soldCount: number;
  tags: string[];
};

export type Category = {
  id: string;
  name: string;
  parentId: string | null;
};
export type ProductFilterOptions = {
  brands: string[];
  colors: string[];
  sizes: string[];

  priceRange: {
    min: number;
    max: number;
  };
};

export type ProductFilters = {
  mainCategoryId: string | null;
  subcategoryIds: string[];

  minPrice: number | null;
  maxPrice: number | null;

  minRating: number | null;

  inStockOnly: boolean;

  brands: string[];
  colors: string[];
  sizes: string[];
};

export type SortBy =
  "default" | "price-low" | "price-high" | "rating" | "newest" | "best-selling";

export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};
// type of parameters of GetProducts functoin
export type GetProductsParams = {
  page?: number;
  limit?: number;

  // Existing features
  searchQuery?: string;
  tags?: string[];

  // Filters
  filters: {
    mainCategoryId: string | null;
    subcategoryIds: string[];

    minPrice: number | null;
    maxPrice: number | null;

    minRating: number | null;

    inStockOnly: boolean;

    brands: string[];
    colors: string[];
    sizes: string[];
  };

  // Sorting
  sortBy: SortBy;
};

// type of Response  of GetProducts functoin
export type GetProductsResponse = PaginatedResponse<Product> & {
  facets: ProductFacets;
};

// feaced option
export type ProductFacets = {
  categories: CategoryFacetOption[];
  brands: FacetOption[];
  colors: FacetOption[];
  sizes: FacetOption[];
  ratings: RatingFacetOption[];
  inStockCount: number;
};

export type FacetOption = {
  value: string;
  count: number;
};

export type CategoryFacetOption = {
  value: string;
  parentId: string | null;
  count: number;
};

export type RatingFacetOption = {
  minRating: number;
  count: number;
};
// ------------------------------------

export type OrderItem = {
  productId: string;
  name: string;
  image: string;
  quantity: number;
  price: number;
  color?: string;
  size?: string;
};

export type Order = {
  id: string;
  fname: string;
  cname?: string;
  street: string;
  appartment?: string;
  town: string;
  phone: string;
  email: string;
  createdAt: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  items: OrderItem[];
  total: number;
  paymentMethod: "Bank" | "Cash";
};
