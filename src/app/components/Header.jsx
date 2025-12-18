import Image from "next/image";
import logo from "../../../public/assets/shared/logo.svg";
import NavLinks from "./NavLinks";

const Header = () => {
  return (
    <header className="flex items-center justify-between bg-transparent absolute top-0 left-0 right-0 z-50 pt-0 sm:pt-0 lg:pt-10">
      <div className="flex items-center justify-between w-full pl-6 sm:pl-12 lg:pl-16 pr-0">
        <Image src={logo} alt="Logo" className="w-10 h-10 sm:w-12 sm:h-12" />

        {/* Decorative Line */}
        <div className="hidden lg:block flex-1 h-px bg-white/25 ml-16 -mr-8 relative z-50"></div>

        <NavLinks />
      </div>
    </header>
  );
};

export default Header;
