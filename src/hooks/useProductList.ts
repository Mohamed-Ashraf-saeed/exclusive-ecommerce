import { useEffect, useState } from "react";
import type { Product } from "../types/GlopalTypes";

export function useProductList(fetcher: () => Promise<Product[]>) {
    
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    fetcher()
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
  }, [fetcher]);

  return { products, isLoading };
}