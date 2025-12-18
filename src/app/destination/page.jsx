"use client";

import { useState } from "react";
import Image from "next/image";

// Import all destination images
import moonImg from "../../../public/assets/destination/image-moon.png";
import marsImg from "../../../public/assets/destination/image-mars.png";
import europaImg from "../../../public/assets/destination/image-europa.png";
import titanImg from "../../../public/assets/destination/image-titan.png";

const destinations = [
  {
    name: "Moon",
    image: moonImg,
    description:
      "See our planet as you’ve never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed. While you’re there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.",
    distance: "384,400 km",
    travel: "3 days",
  },
  {
    name: "Mars",
    image: marsImg,
    description:
      "Don’t forget to pack your hiking boots. You’ll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system. It’s two and a half times the size of Everest!",
    distance: "225 mil. km",
    travel: "9 months",
  },
  {
    name: "Europa",
    image: europaImg,
    description:
      "The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover’s dream. With an icy surface, it’s perfect for a bit of ice skating, curling, hockey, or simple relaxation in your snug wintery cabin.",
    distance: "628 mil. km",
    travel: "3 years",
  },
  {
    name: "Titan",
    image: titanImg,
    description:
      "The only moon known to have a dense atmosphere other than Earth, Titan is a home away from home (just a few hundred degrees colder!). As a bonus, you get striking views of the Rings of Saturn.",
    distance: "1.6 bil. km",
    travel: "7 years",
  },
];

const Destination = () => {
  const [activeTab, setActiveTab] = useState(1);
  const selected = destinations[activeTab];

  return (
    <main className="min-h-screen bg-destination bg-cover bg-center pt-[60px] pb-12 lg:pt-[212px] lg:pb-28 px-6 sm:px-12 lg:px-40 overflow-x-hidden">
      <div className="max-w-[1110px] mx-auto">
        {/* Page Title */}
        <h5 className="flex justify-center sm:justify-start gap-6 font-barlow-condensed text-[16px] sm:text-[20px] lg:text-[28px] tracking-[2.7px] sm:tracking-[3.38px] lg:tracking-[4.72px] uppercase mb-8 sm:mb-16 lg:mb-24">
          <span className="font-bold  text-[#d0d6f937]">01</span>
          <span className="text-white">Pick your destination</span>
        </h5>

        <div className="flex flex-col lg:flex-row items-center lg:items-end justify-between gap-8 lg:gap-32">
          {/* Planet Illustration */}
          <div className="flex-1 flex justify-center lg:justify-start w-full relative group">
            <div className="w-[170px] h-[170px] sm:w-[300px] sm:h-[300px] lg:w-[445px] lg:h-[445px] transition-transform duration-700 hover:rotate-6">
              <Image
                src={selected.image}
                alt={selected.name}
                className="w-full h-full object-contain animate-spin-slow"
              />
            </div>
          </div>

          {/* Content Section */}
          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left max-w-[445px]">
            {/* Tabs */}
            <ul className="flex gap-8 mb-8 sm:mb-10 h-8">
              {destinations.map((dest, idx) => (
                <li
                  key={dest.name}
                  onClick={() => setActiveTab(idx)}
                  className={`cursor-pointer font-barlow-condensed text-[14px] sm:text-[16px] tracking-[2.36px] sm:tracking-[2.7px] uppercase transition-all duration-300 relative py-2 ${
                    activeTab === idx
                      ? "text-white"
                      : "text-[#D0D6F9] hover:text-white"
                  }`}
                >
                  {dest.name}
                  <div
                    className={`absolute bottom-0 left-0 right-0 h-[3px] transition-all duration-300 ${
                      activeTab === idx
                        ? "bg-white"
                        : "bg-white/0 hover:bg-white/50"
                    }`}
                  ></div>
                </li>
              ))}
            </ul>

            {/* Destination Info */}
            <h1 className="font-bellefair text-[56px] sm:text-[80px] lg:text-[100px] uppercase text-white mb-4 leading-none transition-all duration-500">
              {selected.name}
            </h1>
            <p className="font-barlow text-[#D0D6F9] text-[15px] sm:text-[16px] lg:text-[18px] leading-[25px] sm:leading-[28px] lg:leading-[32px] mb-8 sm:mb-12 lg:mb-14 min-h-[140px]">
              {selected.description}
            </p>

            <div className="w-full h-px bg-[#383B4B] mb-8 sm:mb-10"></div>

            {/* Stats */}
            <div className="flex flex-col sm:flex-row gap-8 sm:gap-20 w-full">
              <div className="flex flex-col gap-3">
                <span className="font-barlow-condensed text-[14px] text-[#D0D6F9] tracking-[2.36px] uppercase">
                  Avg. Distance
                </span>
                <span className="font-bellefair text-[28px] text-white uppercase">
                  {selected.distance}
                </span>
              </div>
              <div className="flex flex-col gap-3">
                <span className="font-barlow-condensed text-[14px] text-[#D0D6F9] tracking-[2.36px] uppercase">
                  Est. Travel Time
                </span>
                <span className="font-bellefair text-[28px] text-white uppercase">
                  {selected.travel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Destination;
