import founderImg from "@assets/image 46.png";
import twitterIcon from "@assets/Icon-Twitter.png";
import instgramIcon from "@assets/icon-instagram.png";
import linkedInIcon from "@assets/Icon-Linkedin.png";

import { useState } from "react";

export default function FounderSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const founders = [
    { name: "Emma Watson", position: "Managing Director", img: founderImg },
    { name: "Tom Cruise", position: "Founder & Chairman", img: founderImg },
    { name: "Will Smith", position: "Product Designer", img: founderImg },
    { name: "Scarlett Johansson", position: "Marketing Lead", img: founderImg },
    { name: "Robert Downey Jr.", position: "Tech Advisor", img: founderImg },
    { name: "Chris Evans", position: "Operations Manager", img: founderImg },
    { name: "Jennifer Lawrence", position: "HR Director", img: founderImg },
    { name: "Leonardo DiCaprio", position: "Finance Head", img: founderImg },
    { name: "Gal Gadot", position: "Creative Director", img: founderImg },
    { name: "Emma Watson", position: "Managing Director", img: founderImg },
    { name: "Tom Cruise", position: "Founder & Chairman", img: founderImg },
    { name: "Will Smith", position: "Product Designer", img: founderImg },
    { name: "Scarlett Johansson", position: "Marketing Lead", img: founderImg },
    { name: "Robert Downey Jr.", position: "Tech Advisor", img: founderImg },
    { name: "Chris Evans", position: "Operations Manager", img: founderImg },
  ];

  const nextFounder = () => {
    setActiveIndex((prev) => (prev + 1) % founders.length);
  };

  const previousFounder = () => {
    setActiveIndex((prev) => (prev - 1 + founders.length) % founders.length);
  };
  return (
    <div className="founders-section mb-35 flex-col lg:hidden">
      <div className="arrow-slider flex items-center justify-between">
        <button className="text-primary text-[65px]" onClick={previousFounder}>
          &#129092;
        </button>
        <button className="text-primary text-[65px]" onClick={nextFounder}>
          &#129094;
        </button>
      </div>

      <div className="small-screen-cards-box flex justify-center">
        {founders.slice(activeIndex, activeIndex + 1).map((f, i) => (
          <div
            key={i}
            className="founder-card h-145 w-[90%] p-2 shadow transition hover:scale-105"
          >
            <div className="founder-image bg-muted mb-6 flex justify-center pt-10">
              <img src={f.img} alt={f.name} />
            </div>
            <h4 className="mb-2 text-[24px] font-semibold">{f.name}</h4>
            <p className="text-textmuted mb-4">{f.position}</p>
            <div className="founder-social flex justify-center gap-x-4">
              <img
                className="hover:bg-primary rounded-full p-1 hover:scale-110 hover:opacity-80"
                src={twitterIcon}
                alt="twitter"
              />
              <img
                className="hover:bg-primary rounded-full p-1 hover:scale-110 hover:opacity-80"
                src={instgramIcon}
                alt="instagram"
              />
              <img
                className="hover:bg-primary rounded-full p-1 hover:scale-110 hover:opacity-80"
                src={linkedInIcon}
                alt="linkedin"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
