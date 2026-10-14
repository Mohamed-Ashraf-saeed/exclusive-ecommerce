import { mockProducts } from "../../mockData/MockData";
import Break from "../atoms/Break";
import Button from "../atoms/Button";
import ProductCard from "../ProductCard";

export default function BestSellingSec() {
  return (
    <section className="BestSellingSec home-section">
      <Break titles="This Month" />
      <div className="sec-header flex justify-between pr-10">
        <h2 className="sec-title">Best Selling Products</h2>
        <Button name="View All" btnWidth="160px" type="button" />
      </div>
      <div className="sec-content flex flex-wrap justify-around">
        {mockProducts
          .filter((p) => p.tags?.includes("Best Selling"))
          .slice(0, 4)
          .map((bestSellingProduct) => {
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
