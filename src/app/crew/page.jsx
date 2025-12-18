"use client";

import { useState } from "react";
import Image from "next/image";

// Import all crew images
import douglasHurleyImg from "../../../public/assets/crew/image-douglas-hurley.png";
import markShuttleworthImg from "../../../public/assets/crew/image-mark-shuttleworth.png";
import victorGloverImg from "../../../public/assets/crew/image-victor-glover.png";
import anoushehAnsariImg from "../../../public/assets/crew/image-anousheh-ansari.png";

const crews = [
  {
    name: "Douglas Hurley",
    image: douglasHurleyImg,
    role: "Commander",
    bio: "Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2.",
  },
  {
    name: "Mark Shuttleworth",
    image: markShuttleworthImg,
    role: "Mission Specialist",
    bio: "Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind the Linux-based Ubuntu operating system. Shuttleworth became the first South African to travel to space as a space tourist.",
  },
  {
    name: "Victor Glover",
    image: victorGloverImg,
    role: "Pilot",
    bio: "Victor Glover is an American test pilot and former NASA astronaut. He became the fourth person to walk on the Moon, landing with the Apollo 17 mission in 1972.",
  },
  {
    name: "Anousheh Ansari",
    image: anoushehAnsariImg,
    role: "Flight Engineer",
    bio: "Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems. Ansari was the fourth self-funded space tourist, the first self-funded woman to fly to the ISS, and the first Iranian in space.",
  },
];

const CrewPage = () => {
  const [activeTab, setActiveTab] = useState(0);
  const selected = crews[activeTab];

  return (
    <main className="min-h-screen bg-crew bg-cover bg-center pt-[88px] sm:pt-[136px] lg:pt-[212px] pb-12 sm:pb-0 px-6 sm:px-12 lg:px-40 overflow-hidden flex flex-col">
      <div className="max-w-[1110px] mx-auto w-full flex-1 flex flex-col">
        {/* Page Title */}
        <h5 className="flex justify-center sm:justify-start gap-6 font-barlow-condensed text-[16px] sm:text-[20px] lg:text-[28px] tracking-[2.7px] sm:tracking-[3.38px] lg:tracking-[4.72px] uppercase mb-8 sm:mb-16 lg:mb-0">
          <span className="font-bold text-[#d0d6f937]">02</span>
          <span className="text-white">Meet your crew</span>
        </h5>

        <div className="flex flex-col lg:flex-row items-center lg:items-end justify-between flex-1 gap-8 lg:gap-0">
          {/* Image Mobile (First on Mobile) */}
          <div className="lg:hidden w-full flex flex-col items-center">
            <div className="relative h-[223px] sm:h-[572px] w-full flex items-end justify-center border-b border-[#383B4B] sm:border-0">
              <Image
                src={selected.image}
                alt={selected.name}
                className="h-full w-auto object-contain"
                priority
              />
            </div>
            {/* Dots Mobile */}
            <div className="flex gap-4 my-8 lg:hidden">
              {crews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`w-[10px] h-[10px] rounded-full transition-all duration-300 ${
                    activeTab === idx
                      ? "bg-white"
                      : "bg-white/20 hover:bg-white/50"
                  }`}
                  aria-label={`Go to crew member ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Text Content */}
          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left max-w-[614px] lg:pb-24">
            <h4 className="font-bellefair text-[16px] sm:text-[24px] lg:text-[32px] uppercase text-white/50 mb-2 sm:mb-4">
              {selected.role}
            </h4>
            <h3 className="font-bellefair text-[24px] sm:text-[40px] lg:text-[56px] uppercase text-white mb-4 sm:mb-6">
              {selected.name}
            </h3>
            <p className="font-barlow text-[#D0D6F9] text-[15px] sm:text-[16px] lg:text-[18px] leading-[25px] sm:leading-[28px] lg:leading-[32px] max-w-[444px] mb-8 lg:mb-32">
              {selected.bio}
            </p>

            {/* Dots Desktop */}
            <div className="hidden lg:flex gap-6">
              {crews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`w-[15px] h-[15px] rounded-full transition-all duration-300 ${
                    activeTab === idx
                      ? "bg-white"
                      : "bg-white/20 hover:bg-white/50"
                  }`}
                  aria-label={`Go to crew member ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Image Desktop (Hidden on Mobile) */}
          <div className="hidden lg:flex flex-1 justify-end items-end h-[712px]">
            <Image
              src={selected.image}
              alt={selected.name}
              className="h-full w-auto object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </main>
  );
};

export default CrewPage;
