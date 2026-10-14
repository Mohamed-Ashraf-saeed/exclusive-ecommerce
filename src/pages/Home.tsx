import SideBar from "./../layout/SideBar";
import Hero from "../components/home-comp/Hero";
import FlashSalesSec from "../components/home-page-secs/FlashSalesSec";
import BrowsCategorySec from "../components/home-page-secs/BrowsCategorySec";
import BestSellingSec from "../components/home-page-secs/BestSellingSec";
import { banners } from "../mockData/mockBanners";
import AllProductsSec from "../components/home-page-secs/AllProductsSec";
import NewArrivalSec from "../components/home-page-secs/NewArrivalSec";

export default function Home() {
  return (
    <div className="home-page pt-10">
      <div className="flex justify-around">
        <SideBar />
        <Hero />
      </div>
      <FlashSalesSec />
      <BrowsCategorySec />
      <BestSellingSec />
      <div className="banner-sec hidden justify-center px-20 py-20 lg:flex xl:pl-35">
        <div>{banners[6]}</div>
      </div>
      <AllProductsSec />
      <NewArrivalSec />
    </div>
  );
}
