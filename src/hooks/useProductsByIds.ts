import { useEffect, useState } from "react";
import { getProductsByIds } from "../services/productService";
import type { Product } from "../types/GlopalTypes";

export function useProductsByIds(ids: string[]) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    getProductsByIds(ids)
      .then((result) => {
        if (!ignore) setProducts(result);
      })
      .catch(() => {
        if (!ignore) setProducts([]);
      })
      .finally(() => {
        if (!ignore) setIsLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [ids]);

  return { products, isLoading };
}
