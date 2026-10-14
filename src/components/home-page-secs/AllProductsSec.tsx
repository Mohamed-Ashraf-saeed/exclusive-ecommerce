import { useRef } from "react";
import Break from "../atoms/Break";
import SliderArrow from "../atoms/SliderArrow";
import { mockProducts } from "../../mockData/MockData";
import ProductCard from "../ProductCard";
import Button from "../atoms/Button";

export default function AllProductsSec() {
  const slideref = useRef<HTMLDivElement>(null);

  function slidScroller(direction: "left" | "right") {
    slideref.current?.scrollBy({
      left: direction === "right" ? 350 : -350,
      behavior: "smooth",
    });
  }

  return (
    <section className="AllProductsSec home-section">
      <Break titles="Our Products" />
      <div className="sec-header flex flex-col items-center md:flex-row">
        <h2 className="sec-title"> Explore Our Products</h2>
        <SliderArrow
          className="my-5 flex w-ful md:ml-auto gap-x-10"
          slidingFunc={slidScroller}
        />
      </div>
      <div
        className="sec-content hide-scrollbar grid auto-cols-67.5 grid-flow-col grid-rows-2 gap-x-20 overflow-x-auto"
        ref={slideref}
      >
        {mockProducts.map((product) => {
          return <ProductCard key={product.id} product={product} />;
        })}
      </div>
      <div className="sec-footer flex justify-center">
        <Button name="View All Products" btnWidth="234px" type="button" />
      </div>
    </section>
  );
}
