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
      className={`sec-slider text-primary  px-10 ${className}`}
    >
      <button
        className="h-10 w-10 rounded-full bg-gray-200 text-lg"
        onClick={() => slidingFunc("left")}
      >
        &#129092;
      </button>
      <button
        className="h-10 w-10 rounded-full bg-gray-200 text-lg"
        onClick={() => slidingFunc("right")}
      >
        &#129094;
      </button>
    </div>
  );
}
