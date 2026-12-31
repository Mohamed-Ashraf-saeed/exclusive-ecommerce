type SliderArrowProps = {
  slidingFunc: (direction: "left" | "right") => void;
  className?: string;
};

export default function SliderArrow({
  slidingFunc,
  className,
}: SliderArrowProps) {
  return (
    <div
      className={`sec-slider text-primary flex items-center gap-3 ${className ?? ""}`}
    >
      <button
        type="button"
        aria-label="Scroll left"
        onClick={() => slidingFunc("left")}
        className="h-10 w-10 rounded-full bg-gray-200 text-lg transition-colors hover:bg-gray-300"
      >
        &#129092;
      </button>

      <button
        type="button"
        aria-label="Scroll right"
        onClick={() => slidingFunc("right")}
        className="h-10 w-10 rounded-full bg-gray-200 text-lg transition-colors hover:bg-gray-300"
      >
        &#129094;
      </button>
    </div>
  );
}
