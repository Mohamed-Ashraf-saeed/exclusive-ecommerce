import aboutSideImg from "@assets/about-side-image.png";

import LgScreenFounderSection from "./LgScreenFounderSection";
import MobileFounderSection from "./MobileFounderSection";
import Breadcrumbs from "../atoms/BreadCramp";

import { aboutStats, aboutServices } from "../../mockData/aboutData";

export default function About() {
  return (
    <div className="about_page main-page flex flex-col pr-0">
      <Breadcrumbs items={[{ label: "Home", link: "/" }, { label: "About" }]} />

      {/* Story Section */}
      <div className="story-sec mb-35 flex flex-col items-center justify-between gap-x-10 gap-y-10 lg:flex-row">
        <div className="story-paragraph flex flex-1 flex-col">
          <h2 className="mb-10 text-[54px] font-semibold">Our Story</h2>

          <p className="mb-6 text-[16px]">
            Launched in 2015, Exclusive is South Asia’s premier online shopping
            marketplace with an active presence in Bangladesh. Supported by a
            wide range of tailored marketing, data, and service solutions,
            Exclusive has 10,500 sellers and 300 brands and serves 3 million
            customers across the region.
          </p>

          <p className="text-[16px]">
            Exclusive has more than 1 million products to offer, growing at a
            very fast pace. Exclusive offers a diverse assortment in categories
            ranging from consumer products to more.
          </p>
        </div>

        <img
          className="story_image flex-1"
          src={aboutSideImg}
          alt="About Exclusive"
        />
      </div>

      {/* Statistics Section */}
      <div className="site-info mb-35 flex flex-wrap justify-center gap-x-7.5 gap-y-10">
        {aboutStats.map((stat) => (
          <div
            key={stat.id}
            className={`border-textmuted flex h-57.5 w-67.5 flex-col items-center border py-7.5 ${
              stat.featured ? "bg-primary text-white" : ""
            }`}
          >
            <img
              className={`mb-6 rounded-full border-12 p-2 ${
                stat.featured
                  ? "border-[rgba(219,68,68,0.5)] bg-white"
                  : "bg-dark border-textmuted"
              }`}
              src={stat.icon}
              alt=""
            />

            <h4 className="mb-2.5 text-[32px] font-bold">{stat.value}</h4>

            <p>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Founders Section */}
      <LgScreenFounderSection />
      <MobileFounderSection />

      {/* Services Section */}
      <div className="services-section mb-35 flex flex-wrap justify-center gap-x-22 gap-y-20">
        {aboutServices.map((service) => (
          <div
            key={service.id}
            className="flex flex-col items-center justify-center"
          >
            <img
              className="bg-dark border-textmuted mb-6 rounded-full border-10 p-2"
              src={service.icon}
              alt=""
            />

            <p className="text-lg font-semibold">{service.title}</p>

            <p className="text-[14px]">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
