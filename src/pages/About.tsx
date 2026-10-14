import about_side_img from "@assets/about-side-image.png";
import shopIcon from "@assets/icon_shop.png";
import shoppingIcon from "@assets/Icon-Shopping bag.png";
import saleIcon from "@assets/Icon-Sale.png";
import moneyBagicon from "@assets/Icon-Moneybag.png";
import iconDeliveryw from "@assets/icon-delivery-w.png";
import iconSecure from "@assets/Icon-secure.png";
import iconCustomer from "@assets/Icon-Customer service.png";
import LgScreenFounderSection from "../components/about-comp/LgScreenFounderSection";
import Breadcrumbs from "../components/BreadCramp";
import MobileFounderSection from "../components/about-comp/MobileFounderSection";

export default function About() {
  return (
    <div className="about_page main-page flex flex-col pr-0">
      <Breadcrumbs items={[{ label: "Home", link: "/" }, { label: "About" }]} />

      <div className="story-sec mb-35 flex flex-col items-center justify-between gap-x-10 gap-y-10 lg:flex-row">
        <div className="story-paragraph flex flex-1 flex-col">
          <h2 className="mb-10 text-[54px] font-semibold">Our Story</h2>
          <p className="mb-6 text-[16px]">
            Launced in 2015, Exclusive is South Asia’s premier online shopping
            makterplace with an active presense in Bangladesh. Supported by wide
            range of tailored marketing, data and service solutions, Exclusive
            has 10,500 sallers and 300 brands and serves 3 millioons customers
            across the region.
          </p>
          <p className="text-[16px]">
            Exclusive has more than 1 Million products to offer, growing at a
            very fast. Exclusive offers a diverse assotment in categories
            ranging from consumer.
          </p>
        </div>
        <img
          className="story_image flex-1"
          src={about_side_img}
          alt="story image"
        />
      </div>
      <div className="site-info mb-35 flex flex-wrap justify-center gap-x-7.5 gap-y-10">
        <div className="border-textmuted flex h-57.5 w-67.5 flex-col items-center border py-7.5">
          <img
            className="bg-dark border-textmuted mb-6 rounded-full border-12 p-2"
            src={shopIcon}
            alt="iconShop"
          />
          <h4 className="mb-2.5 text-[32px] font-bold">10.5k </h4>
          <p>Sallers active our site</p>
        </div>
        <div className="bg-primary border-textmuted flex h-57.5 w-67.5 flex-col items-center border py-7.5 text-white">
          <img
            className="mb-6 rounded-full border-12 border-[rgba(219,68,68,0.5)] bg-white p-2"

            src={saleIcon}
            alt="saleIcon"
          />
          <h4 className="mb-2.5 text-[32px] font-bold">33k </h4>
          <p>Mopnthly Produduct Sale</p>
        </div>
        <div className="border-textmuted flex h-57.5 w-67.5 flex-col items-center border py-7.5">
          <img
            className="bg-dark border-textmuted mb-6 rounded-full border-12 p-2"
            src={shoppingIcon}
            alt="shoppingIcon"
          />
          <h4 className="mb-2.5 text-[32px] font-bold">45k </h4>
          <p>Customer active in our site</p>
        </div>
        <div className="border-textmuted flex h-57.5 w-67.5 flex-col items-center border py-7.5">
          <img
            className="bg-dark border-textmuted mb-6 rounded-full border-12 p-2"
            src={moneyBagicon}
            alt="iconShop"
          />
          <h4 className="mb-2.5 text-[32px] font-bold">25k </h4>
          <p>Anual gross sale in our site</p>
        </div>
      </div>
      <LgScreenFounderSection />
      <MobileFounderSection />

      <div className="services-section mb-35 flex flex-wrap justify-center gap-x-22 gap-y-20">
        <div className="delivery-section flex flex-col items-center justify-center">
          <img
            className="delivery-section-icon bg-dark border-textmuted mb-6 rounded-full border-10 p-2"
            src={iconDeliveryw}
            alt="iconDelivery"
          />
          <p className="text-lg font-semibold">FREE AND FAST DELIVERY</p>
          <p className="font text-[14px]">
            Free delivery for all orders over $140
          </p>
        </div>
        <div className="all-time-section flex flex-col items-center justify-center">
          <img
            className="bg-dark border-textmuted mb-6 rounded-full border-10 p-2"
            src={iconCustomer}
            alt="iconCustomer"
          />
          <p className="text-lg font-semibold">24/7 CUSTOMER SERVICE</p>
          <p className="font text-[14px]">Friendly 24/7 customer support </p>
        </div>
        <div className="secure-services flex flex-col items-center justify-center">
          <img
            className="bg-dark border-textmuted mb-6 rounded-full border-10 p-2"
            src={iconSecure}
            alt="iconSecure"
          />
          <p className="text-lg font-semibold">MONEY BACK GUARANTEE</p>
          <p className="font text-[14px]">We reurn money within 30 days </p>
        </div>
      </div>
    </div>
  );
}
