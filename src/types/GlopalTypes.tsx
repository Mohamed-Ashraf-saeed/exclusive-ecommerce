export type Product = {
  id: string;
  images: string[];
  name: string;
  brand?: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewsCount: number;
  category: string;
  colors?: string[];
  sizes?: string[];
  description: string;
  inStock: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
  tags?: string[];
  countdown?: string;
};
