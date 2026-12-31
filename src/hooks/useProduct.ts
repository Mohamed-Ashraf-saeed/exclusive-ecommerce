import { useEffect, useState } from "react";
import { getProductById, getRelatedProducts } from "../services/productService";
import type { Product } from "../types/GlopalTypes";

export function useProduct(id: string | undefined) {

    
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function fetchProduct() {
      setIsLoading(true);
      setError(null);

      try {
        const result = id ? await getProductById(id) : null;
        const related = result ? await getRelatedProducts(result) : [];

        if (!ignore) {
          setProduct(result);
          setRelatedProducts(related);
        }
      } catch {
        if (!ignore) setError("Failed to load product");
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    fetchProduct();
    return () => {
      ignore = true;
    };
  }, [id]);

  return { product, relatedProducts, isLoading, error };
}