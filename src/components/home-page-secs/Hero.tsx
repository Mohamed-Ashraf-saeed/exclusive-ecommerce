import heroimg from "@assets/hero_endframe__cvklg0xk3w6e_large 2.png";
import iconArrow from "@assets/icons arrow-right.png";
import iconIphone from "@assets/1200px-Apple_gray_logo 1.png";

export default function Hero() {
  return (
    <section className="hero bg-dark mx-4 my-6 flex min-w-0 flex-col items-center justify-between gap-6 overflow-hidden px-5 py-8 text-white sm:mx-6 sm:px-8 md:mx-0 md:my-10 md:flex-row md:px-8 lg:px-12">
      {/* Content */}
      <div className="panner-data flex w-full flex-col items-center gap-5 text-center md:w-1/2 md:items-start md:text-left">
        <div className="flex items-center gap-x-2">
          <img src={iconIphone} alt="" className="w-8" />
          <span>iPhone 14 Series</span>
        </div>

        <h1 className="text-3xl leading-tight font-semibold sm:text-4xl lg:text-5xl">
          Up to 10% off Voucher
        </h1>

        <a
          href="/products"
          className="group flex items-center gap-x-2 underline hover:no-underline"
        >
          <span>Shop Now</span>

          <img
            src={iconArrow}
            alt=""
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>
      </div>

      {/* Image */}
      <div className="flex w-full justify-center md:w-1/2 md:justify-end">
        <img
          className="w-full max-w-70 object-contain sm:max-w-85 lg:max-w-100"
          src={heroimg}
          alt="iPhone 14 Series"
        />
      </div>
    </section>
  );
}
