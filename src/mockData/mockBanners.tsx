import iconIphone from "@assets/1200px-Apple_gray_logo 1.png";
import heroimg from "@assets/hero_endframe__cvklg0xk3w6e_large 2.png";
import iconArrow from "@assets/icons arrow-right.png";
import hero2Img from "@assets/JBL_BOOMBOX_2_HERO_020_x1 (1) 1.png";

export const banners = [
  // Banner 1 - Text Left / Image Right
  <div className="flex h-86 w-[65vw] items-center justify-between rounded-lg bg-black p-12 text-white">
    <div>
      <span>iPhone 14 Series</span>
      <h2 className="text-5xl font-bold">Up to 10% off Voucher</h2>
      <a>Shop Now</a>
    </div>
    <img src={heroimg} alt="heroimg" />
  </div>,
  // Banner 2 - Image Left / Text Right
  <div className="flex h-86 w-[65vw] flex-row-reverse items-center justify-between rounded-lg bg-purple-700 p-12 text-white">
    <div>
      <span>Gaming Laptop</span>
      <h2 className="text-5xl font-bold">Power Your Victory</h2>
      <p>RTX Performance for Gamers</p>
    </div>
    <img src={heroimg} alt="heroimg" className="mr-10 p-5" />
  </div>,
  // Banner 3 - Centered
  <div className="flex flex-col items-center rounded-lg bg-blue-600 p-12 text-center text-white">
    <img src={heroimg} alt="heroimg" className="mb-5 h-45" />
    <h2 className="text-5xl font-bold">Feel Every Beat</h2>
    <p>Premium Audio Experience</p>
  </div>,
  // Banner 4 - Split 50/50
  <div className="grid grid-cols-2 overflow-hidden rounded-lg bg-green-600 text-white">
    <img src={heroimg} alt="heroimg" />
    <div className="flex flex-col justify-center p-12">
      <h2 className="text-4xl font-bold">Smart Watch Collection</h2>
      <p>Track Every Move</p>
    </div>
  </div>,
  // Banner 5 - Background Image
  <div
    className="relative overflow-hidden rounded-lg"
    style={{
      backgroundImage: `url(${heroimg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  >
    <div className="absolute inset-0 bg-black/50" />
    <div className="relative z-10 flex h-full flex-col justify-center px-16 text-white">
      <h2 className="text-5xl font-bold">Capture Every Moment</h2>
      <p>Professional Photography Gear</p>
    </div>
  </div>,
  // Banner 6 - Background Image
  <div className="hero bg-dark flex items-center text-white">
    <div className="panner-data flex flex-col">
      <div className="flex items-center gap-x-4">
        <img src={iconIphone} alt="apple icon" /> iPhone 14 Series
      </div>
      <div className="text-[48px] font-semibold">Up to 10% off Voucher</div>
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
    <img className="panner-img" src={heroimg} alt="hero image" />
  </div>,
  // Banner 7- Background Image
  <div className="bg-dark flex gap-x-5 p-10 text-white">
    <div className="detail flex flex-col gap-y-8">
      <div className="font-semibold text-green-400">Categories</div>
      <div className="text-5xl font-semibold">
        Enhance Your Music Experience
      </div>
      <div className="text-dark flex gap-x-5 text-[11px]">
        <div className="flex h-15.5 w-15.5 flex-col items-center justify-center gap-y-2 rounded-full bg-white font-semibold">
          <span>23</span> <span>days</span>
        </div>
        <div className="flex h-15.5 w-15.5 flex-col items-center justify-center gap-y-2 rounded-full bg-white font-semibold">
          <span>05</span> <span>hours</span>
        </div>
        <div className="flex h-15.5 w-15.5 flex-col items-center justify-center gap-y-2 rounded-full bg-white font-semibold">
          <span>59</span> <span>minutes</span>
        </div>
        <div className="flex h-15.5 w-15.5 flex-col items-center justify-center gap-y-2 rounded-full bg-white font-semibold">
          <span>35</span> <span>seconds</span>
        </div>
      </div>
      <button className="h-14 w-42.5 bg-green-400">Buy Now</button>
    </div>
    <img
      className="image rounded-full drop-shadow-[0_0_60px_rgba(180,180,180,0.35)]"
      src={hero2Img}
    />
  </div>,
];
