"use client";

import { useState } from "react";
import Image from "next/image";

// Import all technology images
import launchVehiclePortrait from "../../../public/assets/technology/image-launch-vehicle-portrait.jpg";
import launchVehicleLandscape from "../../../public/assets/technology/image-launch-vehicle-landscape.jpg";
import spaceportPortrait from "../../../public/assets/technology/image-spaceport-portrait.jpg";
import spaceportLandscape from "../../../public/assets/technology/image-spaceport-landscape.jpg";
import spaceCapsulePortrait from "../../../public/assets/technology/image-space-capsule-portrait.jpg";
import spaceCapsuleLandscape from "../../../public/assets/technology/image-space-capsule-landscape.jpg";

const techs = [
  {
    name: "Launch vehicle",
    images: {
      portrait: launchVehiclePortrait,
      landscape: launchVehicleLandscape,
    },
    description:
      "A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earth's surface to space, usually to Earth orbit or beyond. Our WEB-X carrier rocket is the most powerful in operation. Standing 150 metres tall, it's quite an awe-inspiring sight on the launch pad!",
  },
  {
    name: "Spaceport",
    images: {
      portrait: spaceportPortrait,
      landscape: spaceportLandscape,
    },
    description:
      "A spaceport or cosmodrome is a site for launching (or receiving) spacecraft, by analogy to the seaport for ships or airport for aircraft. Based in the famous Cape Canaveral, our spaceport is ideally situated to take advantage of the Earth’s rotation for launch.",
  },
  {
    name: "Space capsule",
    images: {
      portrait: spaceCapsulePortrait,
      landscape: spaceCapsuleLandscape,
    },
    description:
      "A space capsule is an often-crewed spacecraft that uses a blunt-body reentry capsule to reenter the Earth's atmosphere without wings. Our capsule is where you'll spend your time during the flight. It includes a space gym, cinema, and plenty of other activities to keep you entertained.",
  },
];

const TechnologyPage = () => {
  const [activeTech, setActiveTech] = useState(0);
  const selected = techs[activeTech];

  return (
    <main className="min-h-screen bg-tech bg-cover bg-center pt-[60px] sm:pt-[136px] lg:pt-[212px] pb-12 lg:pb-0 px-0 overflow-x-hidden flex flex-col">
      <div className="max-w-[1440px] ml-auto w-full flex-1 flex flex-col">
        {/* Page Title */}
        <h5 className="flex justify-center sm:justify-start gap-6 font-barlow-condensed text-[16px] sm:text-[20px] lg:text-[28px] tracking-[2.7px] sm:tracking-[3.38px] lg:tracking-[4.72px] uppercase mb-8 sm:mb-16 lg:mb-20 px-6 sm:px-12 lg:px-40">
          <span className="font-bold text-[#d0d6f937]">03</span>
          <span className="text-white">Space launch 101</span>
        </h5>

        <div className="flex flex-col lg:flex-row items-center lg:items-center justify-between flex-1 gap-8 lg:gap-8">
          {/* Image - Mobile/Tablet (Show first on mobile) */}
          <div className="lg:hidden w-full order-1">
            <div className="relative w-full h-[170px] sm:h-[310px]">
              <Image
                src={selected.images.landscape}
                alt={selected.name}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Content Wrapper (Lower order on mobile) */}
          <div className="flex flex-col lg:flex-row items-center lg:items-center gap-8 lg:gap-20 px-6 sm:px-12 lg:px-40 order-2 lg:order-0 transition-all duration-500">
            {/* Numbered Navigation */}
            <div className="flex flex-row lg:flex-col gap-4 sm:gap-6 lg:gap-8">
              {techs.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTech(idx)}
                  className={`w-10 h-10 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full border border-white/25 flex items-center justify-center font-bellefair text-[16px] sm:text-[24px] lg:text-[32px] transition-all duration-300 ${
                    activeTech === idx
                      ? "bg-white text-[#0B0D17]"
                      : "bg-transparent text-white hover:border-white"
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            {/* Text Information */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-[470px]">
              <span className="font-barlow-condensed text-[14px] sm:text-[16px] text-[#D0D6F9] tracking-[2.36px] sm:tracking-[2.7px] uppercase mb-2 sm:mb-4">
                The terminology...
              </span>
              <h1 className="font-bellefair text-[24px] sm:text-[40px] lg:text-[56px] uppercase text-white mb-4 leading-tight">
                {selected.name}
              </h1>
              <p className="font-barlow text-[#D0D6F9] text-[15px] sm:text-[16px] lg:text-[18px] leading-[25px] sm:leading-[28px] lg:leading-[32px]">
                {selected.description}
              </p>
            </div>
          </div>

          {/* Image - Desktop only */}
          <div className="hidden lg:block w-full max-w-[515px] h-[527px] relative order-last">
            <Image
              src={selected.images.portrait}
              alt={selected.name}
              fill
              className="object-cover object-right"
              priority
            />
          </div>
        </div>
      </div>
    </main>
  );
};

export default TechnologyPage;
