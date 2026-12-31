import SideBar from "./../layout/SideBar";
import Hero from "./Hero";
import FlashSalesSec from "./FlashSalesSec";
import BrowsCategorySec from "./BrowsCategorySec";
import BestSellingSec from "./BestSellingSec";
import { banners } from "../../mockData/mockBanners";
import AllProductsSec from "./AllProductsSec";
import NewArrivalSec from "./NewArrivalSec";

export default function Home() {
  return (
    <div className="home-page px-5 pt-4 md:pt-10">
      <div className="flex  gap-8">
        {/* Sidebar */}
        <SideBar />

        {/* Main Content */}
        <main className="min-w-0 flex-1 ">
          <Hero />

          <FlashSalesSec />

          <BrowsCategorySec />

          <BestSellingSec />

          <div className="banner-sec hidden justify-center px-6 py-12 lg:flex xl:px-20">
            <div>{banners[6]}</div>
          </div>

          <AllProductsSec />

          <NewArrivalSec />
        </main>
      </div>
    </div>
  );
}
