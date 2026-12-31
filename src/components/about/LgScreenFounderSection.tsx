import founderImg from "@assets/image 46.png";
import twitterIcon from "@assets/Icon-Twitter.png";
import instgramIcon from "@assets/icon-instagram.png";
import linkedInIcon from "@assets/Icon-Linkedin.png";

import { useState } from "react";

export default function LgScreenFounderSection() {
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
  return (
    <div className="lg-screen-founders-section mb-35 hidden flex-col items-center gap-y-6 lg:flex">
      <div className="cards-box flex w-full justify-around gap-x-6 px-4">
        {founders.slice(activeIndex, activeIndex + 3).map((f, i) => (
          <div
            key={i}
            className="founder-card h-145 w-80 shadow transition hover:scale-105"
          >
            <div className="founder-image bg-muted mb-6 flex justify-center pt-10">
              <img src={f.img} alt={f.name} />
            </div>
            <h4 className="mb-2 px-4 text-[24px] font-semibold">{f.name}</h4>
            <p className="text-textmuted mb-4 px-4">{f.position}</p>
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
      {/* Controls */}
      <div className="mt-4 flex items-center gap-x-4">
        <div className="flex gap-x-2">
          {Array.from({ length: Math.ceil(founders.length / 3) }).map(
            (_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i * 3)}
                className={`h-3 w-3 rounded-full ${
                  i * 3 === activeIndex ? "bg-primary" : "bg-textmuted"
                }`}
              ></button>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
