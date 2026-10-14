import { useRef } from "react";
import { mockProducts } from "../../mockData/MockData";
import Break from "../atoms/Break";
import SliderArrow from "../atoms/SliderArrow";

export default function BrowsCategorySec() {
  const sliderRef = useRef<HTMLDivElement>(null);
  // =====================================================================
  function sliding(direction: "right" | "left") {
    sliderRef.current?.scrollBy({
      left: direction === "right" ? 300 : -300,
      behavior: "smooth",
    });
  }

  const categories: string[] = Array.from(
    new Set(mockProducts.map((p) => p.category)),
  );
  // =============================================== jsx
  return (
    <section className="brows-category-Sec home-section">
      <Break titles="Categories" />
      <div className="sec-header flex justify-between">
        <h2 className="sec-title">Browse By Category</h2>
        <SliderArrow className="hidden md:flex gap-x-10" slidingFunc={sliding} />
      </div>

      <div
        className="sec-body hide-scrollbar flex flex-wrap justify-center gap-7.5 overflow-x-auto md:flex-nowrap"
        ref={sliderRef}
      >
        {categories.map((category) => {
          return (
            <div
              key={category}
              className="border-textmuted hover:bg-primary flex h-37 w-42.5 shrink-0 items-center justify-center border"
            >
              {category}
            </div>
          );
        })}
      </div>
    </section>
  );
}
