import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet } from "react-router-dom";
import { FiMenu } from "react-icons/fi";

const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  // Off-canvas sub-menu state
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(false);
  // console.log(isSubMenuOpen, "isSubMenuOpen");
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Header */}
      <div className="relative z-10">
        <Header />
        {/* Toggle button - visible only on small screens */}
        <button
          className="absolute top-4 left-4 sm:hidden text-gray-700 text-2xl"
          onClick={() => setIsSidebarOpen(true)}
        >
          <FiMenu />
        </button>
      </div>

      {/* Sidebar + Main content container */}
      <div className="flex flex-1 overflow-hidden  relative">
        {/* Overlay for sidebar on small screens */}
        {(isSidebarOpen || isSubMenuOpen) && (
          <div
            className="fixed inset-0 bg-opacity-20 z-20"
            onClick={() => {
              setIsSidebarOpen(false);
              setIsSubMenuOpen(false);
            }}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`
            fixed top-0 left-0 h-full bg-white z-20
            transform transition-transform duration-300 ease-in-out
            w-34 sm:static sm:translate-x-0 sm:w-8rem
            ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          `}
        >
          {/* We pass the sub-menu state and its setter to the Sidebar component */}
          <Sidebar
            isSubMenuOpen={isSubMenuOpen}
            setIsSubMenuOpen={setIsSubMenuOpen}
          />
        </aside>

        {/* Main Content */}
        {/* <main className="{flex-1 overflow-y-auto transition-all duration-1000 ease-in-out"> */}
        <main
          className={`${
            isSubMenuOpen ? "ml-52" : ""
          } flex-1 overflow-y-auto transition-all duration-700 ease-in-out`}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
