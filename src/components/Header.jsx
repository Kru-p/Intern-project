import React from "react";
import { FaUserCircle, FaRegBell } from "react-icons/fa";
import logo from "../assets/JLogo.png";

const Header = () => {
  return (
    <header className="w-full bg-white flex flex-col sm:flex-row justify-between items-center px-2 sm:px-6 py-2 sm:py-3 border-b shadow-md">
      {/* Left: Logo */}
      <div className="flex items-center  space-x-2 sm:space-x-3 w-full sm:w-auto justify-center h-26 sm:justify-start mb-2 sm:mb-0">
        <img
          src={logo}
          alt="Jiyantech"
          className="h-16 sm:h-2rem w-auto object-contain"
        />
      </div>

      <div className="flex items-center space-x-2 sm:space-x-4 w-full sm:w-auto justify-center sm:justify-end">
        <button className="hover:text-blue-600 text-lg sm:text-xl p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400">
          <FaRegBell />
        </button>
        <div
          className="flex items-center bg-[#c1dde9]
 px-3 py-1 sm:py-2 rounded-full text-sm sm:text-base space-x-2 truncate max-w-[150px] sm:max-w-xs"
        >
          <FaUserCircle className="text-lg sm:text-xl" />
          <span className="truncate">{`Yogesh Kothiya`}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
