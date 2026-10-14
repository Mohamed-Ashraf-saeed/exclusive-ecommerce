import heroimg from "@assets/hero_endframe__cvklg0xk3w6e_large 2.png";
import iconArrow from "@assets/icons arrow-right.png";
import iconIphone from "@assets/1200px-Apple_gray_logo 1.png";

export default function Hero() {
  return (
    <div className="hero bg-dark mx-5 my-10 hidden flex-col self-center px-10 py-10 text-white md:flex lg:flex-row">
      <div className="panner-data">
        <div className="flex items-center gap-x-2">
          <img src={iconIphone} alt="apple icon" /> iPhone 14 Series
        </div>
        <h3 className="w-75 text-[48px] font-semibold">
          Up to 10% off Voucher
        </h3>
        <a
          href=""
          className="group flex items-center gap-x-2 underline hover:no-underline"
        >
          <span className="group-hover:underline">Shop Now</span>
          <img
            src={iconArrow}
            alt="hero link"
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>
      </div>

      <img className="panner-img w-90" src={heroimg} alt="hero image" />
    </div>
  );
}
