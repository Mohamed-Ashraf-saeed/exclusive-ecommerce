import { useSearchParams } from "react-router-dom";
import type { Product } from "../types/GlopalTypes";
import { mockProducts } from "../mockData/MockData";
import ProductCard from "../components/ProductCard";

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("q") ?? "";

  function searchProducts(products: Product[], query: string): Product[] {
    const normalizedQuery = query.trim().toLowerCase();
    if (normalizedQuery === "") return [];
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(normalizedQuery) ||
        p.brand?.toLowerCase().includes(normalizedQuery) ||
        p.category.toLowerCase().includes(normalizedQuery),
    );
  }
  const searchResault = searchProducts(mockProducts, searchQuery);

  return (
    <div className="search-resault-page main-page flex flex-wrap justify-center gap-7 py-10">
      <h2 className="text-primary w-full text-xl">
        search resaults for ""
        <span className="text-textmuted"> {searchQuery} </span> ""
      </h2>

      {searchResault.length > 0 ? (
        searchResault.map((searchProduct) => (
          <ProductCard
            key={searchProduct.id}
            product={searchProduct}
          ></ProductCard>
        ))
      ) : (
        <div className="flex h-[50vh] items-center justify-center text-4xl">
          No product for your search
        </div>
      )}
    </div>
  );
}
