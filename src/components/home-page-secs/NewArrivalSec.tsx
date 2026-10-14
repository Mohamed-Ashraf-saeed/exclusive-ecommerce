import Break from "../atoms/Break";
import iconDeliveryw from "@assets/icon-delivery-w.png";
import iconSecure from "@assets/Icon-secure.png";
import iconCustomer from "@assets/Icon-Customer service.png";
export default function NewArrivalSec() {
  return (
    <section className="NewArrivalSec home-section hidden md:flex">
      <Break titles="Featured" />
      <h2 className="sec-title"> New Arrival</h2>

      <div className="sec-banners mb-20 flex flex-wrap justify-center gap-x-7.5 gap-y-10">
        <div className="bg-dark h-150 w-145"></div>

        <div className="flex flex-col gap-y-8">
          <div className="bg-dark flex h-70 w-xl"></div>
          <div className="flex flex-wrap gap-x-7.5">
            <div className="bg-dark h-71 w-67.5"></div>
            <div className="bg-dark h-71 w-67.5"></div>
          </div>
        </div>
      </div>

      <div className="services-section mb-35 flex flex-wrap justify-center gap-x-22">
        <div className="delivery-section flex flex-col items-center justify-center">
          <img
            className="delivery-section-icon bg-dark border-textmuted mb-6 rounded-full border-10 p-2"
            src={iconDeliveryw}
            alt="iconDelivery"
          />
          <p className="text-lg font-semibold">FREE AND FAST DELIVERY</p>
          <p className="text-[14px]">Free delivery for all orders over $140</p>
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
          <p className="font text-[14px]">We return money within 30 days </p>
        </div>
      </div>
    </section>
  );
}
