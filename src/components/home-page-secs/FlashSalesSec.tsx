import { useEffect, useRef, useState } from "react";
import ProductCard from "../product/ProductCard";
import Button from "../atoms/Button";
import Break from "../atoms/Break";
import SliderArrow from "../atoms/SliderArrow";
import { getFlashSaleProducts } from "../../services/productService";
import { useProductList } from "../../hooks/useProductList";

export default function FlashSalesSec() {
  const [timeLeft, setTimeLeft] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  // ================================================================
  const { products } = useProductList(getFlashSaleProducts);

  useEffect(() => {
    const endDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);
    const interval = setInterval(() => {
      const remaining = endDate.getTime() - new Date().getTime();
      setTimeLeft(Math.max(0, remaining));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollSlider = (direction: "left" | "right") => {
    sliderRef.current?.scrollBy({
      left: direction === "right" ? 300 : -300,
      behavior: "smooth",
    });
  };
  // ==========================================
  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);
  // ===========================================
  return (
    <section className="FlashSalesSec home-section">
      <Break titles="Today’s" />

      <div className="header flex flex-col items-center gap-y-5 md:flex-row">
        <h2 className="sec-title">Flash Sales</h2>
        {/* =========================== count down components  */}
        <div className="count-down-commponent ml-5 flex flex-col items-center gap-x-5 md:flex-row">
          <div className="count-flag flex flex-col justify-center">
            <span className="flag-title text-[12px] font-medium"> Days</span>
            <span className="flag-value px-3 text-[32px] font-bold">
              {String(days).padStart(2, "0")}
            </span>
          </div>
          {/* ======================= */}
          <span className="text-primary text-4xl font-bold">:</span>
          <div className="count-flag flex flex-col justify-center">
            <span className="flag-title text-[12px] font-medium">Hours</span>
            <span className="flag-value px-3 text-[32px] font-bold">
              {String(hours).padStart(2, "0")}
            </span>
          </div>
          {/* ======================= */}
          <span className="text-primary text-4xl font-bold">:</span>
          <div className="count-flag flex flex-col justify-center">
            <span className="flag-title text-[12px] font-medium">Miniutes</span>
            <span className="flag-value px-3 text-[32px] font-bold">
              {String(minutes).padStart(2, "0")}
            </span>
          </div>
          {/* ======================= */}
          <span className="text-primary text-4xl font-bold">:</span>
          <div className="count-flag flex flex-col justify-center">
            <span className="flag-title text-[12px] font-medium">seconds</span>
            <span className="flag-value px-3 text-[32px] font-bold">
              {String(seconds).padStart(2, "0")}
            </span>
          </div>
        </div>
        {/* ========================================================= */}

        <SliderArrow
          className="ml-auto flex w-full justify-between gap-x-10 md:w-auto"
          slidingFunc={scrollSlider}
        />
      </div>

      <div
        className="sec-content hide-scrollbar mb-15 flex w-full gap-x-10 overflow-x-auto"
        ref={sliderRef}
      >
        {products.map((p) => (
          <ProductCard product={p} key={p.id} />
        ))}
      </div>
      <div className="section-footer flex justify-center">
        <Button
          name="View All Products"
          btnWidth="234px"
          type="button"
          to="/products"
        />
      </div>
    </section>
  );
}
