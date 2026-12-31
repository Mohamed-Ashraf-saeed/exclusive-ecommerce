import Break from "../atoms/Break";
import Button from "../atoms/Button";
import ProductCard from "../product/ProductCard";
import { getBestSellingProducts } from "../../services/productService";
import { useProductList } from "../../hooks/useProductList";

export default function BestSellingSec() {
  const { products } = useProductList(getBestSellingProducts);

  return (
    <section className="BestSellingSec home-section">
      <Break titles="This Month" />
      <div className="sec-header flex justify-between pr-10">
        <h2 className="sec-title">Best Selling Products</h2>
        <Button
          name="View All"
          btnWidth="160px"
          type="button"
          to="/products?sort=best-selling"
        />
      </div>
      <div className="sec-content flex flex-wrap justify-around">
        {products.map((bestSellingProduct) => {
          return (
            <ProductCard
              key={bestSellingProduct.id}
              product={bestSellingProduct}
            />
          );
        })}
      </div>
    </section>
  );
}
