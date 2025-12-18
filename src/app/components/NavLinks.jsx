"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import hamburger from "../../../public/assets/shared/icon-hamburger.svg";
import close from "../../../public/assets/shared/icon-close.svg";

const NavLinks = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navItems = [
    { href: "/", label: "Home" },
    { href: "/destination", label: "Destination" },
    { href: "/crew", label: "Crew" },
    { href: "/technology", label: "Technology" },
  ];
  const pathname = usePathname();

  // Handle body scroll locking
  if (typeof window !== "undefined") {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }

  return (
    <>
      {/* Mobile Menu Toggle Button */}
      <div className="sm:hidden relative z-100 pr-6 py-8">
        <button
          className="focus:outline-none relative z-110"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <Image
            src={isMenuOpen ? close : hamburger}
            alt={isMenuOpen ? "close menu" : "open menu"}
            width={24}
            height={21}
            className="w-6 h-5"
          />
        </button>
      </div>

      {/* Navigation Menu */}
      <nav
        className={`fixed top-0 right-0 h-full w-[254px] bg-white/5 backdrop-blur-2xl px-8 py-32 z-90 transform transition-transform duration-300 ease-in-out sm:relative sm:top-auto sm:right-auto sm:h-auto sm:w-auto sm:bg-transparent sm:backdrop-blur-none sm:p-0 sm:flex sm:items-center sm:gap-8 lg:gap-12 sm:px-12 lg:pl-32 lg:pr-40 sm:py-0 sm:transform-none ${
          isMenuOpen ? "translate-x-0" : "translate-x-full sm:translate-x-0"
        }`}
      >
        {/* Semi-transparent background for desktop bar effect if needed, but here we use the container's logic */}
        <div className="hidden sm:block absolute inset-0 -z-10 bg-white/5 backdrop-blur-2xl"></div>

        <ul className="flex flex-col gap-8 sm:flex-row sm:gap-12">
          {navItems.map((item, index) => {
            const isActive = pathname === item.href;
            return (
              <li key={index}>
                <Link
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`group relative py-2 sm:py-9 text-[16px] tracking-[2.7px] uppercase transition-all duration-300 ease-in-out flex items-center gap-3 ${
                    isActive ? "text-white" : "text-[#D0D6F9] hover:text-white"
                  } font-barlow-condensed font-normal`}
                >
                  <span className="font-bold text-white sm:hidden lg:inline-block">
                    {String(index).padStart(2, "0")}
                  </span>
                  {item.label}
                  {/* Active/Hover Indicator */}
                  <div
                    className={`absolute right-0 bottom-0 w-[6px] sm:w-auto sm:bottom-0 sm:left-0 sm:right-0 sm:h-[3px] transition-all duration-300 ${
                      isActive
                        ? "bg-white"
                        : "bg-white/0 group-hover:bg-white/50"
                    }`}
                  ></div>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
};

export default NavLinks;
