import { useRef } from "react";
import Break from "../atoms/Break";
import SliderArrow from "../atoms/SliderArrow";
import { getCategories } from "../../services/categoryService";
import { Link } from "react-router-dom";

export default function BrowsCategorySec() {
  const sliderRef = useRef<HTMLDivElement>(null);
  // =====================================================================
  function sliding(direction: "right" | "left") {
    sliderRef.current?.scrollBy({
      left: direction === "right" ? 300 : -300,
      behavior: "smooth",
    });
  }

  const mainCategories = getCategories().filter(
    (category) => category.parentId === null,
  );

  // =============================================== jsx
  return (
    <section className="brows-category-Sec home-section px-5">
      <Break titles="Categories" />
      <div className="sec-header flex justify-between">
        <h2 className="sec-title">Browse By Category</h2>
        <SliderArrow
          className="hidden gap-x-10 md:flex"
          slidingFunc={sliding}
        />
      </div>

      <div
        className="sec-body hide-scrollbar flex flex-wrap justify-center gap-7.5 overflow-x-auto md:flex-nowrap md:justify-start"
        ref={sliderRef}
      >
        {mainCategories.map((category) => {
          return (
            <Link
              key={category.id}
              to={`/products?category=${category.id}`}
              className="border-textmuted hover:bg-primary flex h-37 w-42.5 shrink-0 items-center justify-center border hover:text-white"
            >
              {category.name}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
