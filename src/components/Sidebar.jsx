import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { MdSpaceDashboard } from "react-icons/md";
import { AiOutlineProduct, AiTwotoneSetting } from "react-icons/ai";
import { FaRegClock } from "react-icons/fa";
import { FiUsers } from "react-icons/fi";
import { LuClipboardCopy } from "react-icons/lu";
import { GiBowenKnot } from "react-icons/gi";

// Sub-menu component for off-canvas
const SubMenu = ({ items, onClose, navigate, location }) => {
  return (
    <div
      className={`absolute top-0 left-28 h-full rounded-r-2xl border-l-2 w-48 bg-white shadow-lg p-4 transition-transform duration-300 transform translate-x-0 z-50`}
    >
      <div className="flex flex-col space-y-2">
        <h3 className="font-bold text-lg mb-2">Productivity</h3>
        {items.map((subItem) => (
          <button
            key={subItem.label}
            onClick={() => {
              navigate(subItem.route);
              onClose(); // Close the sub-menu after navigation
            }}
            className={`flex items-center px-4 py-2 rounded-md transition-colors duration-200 ${
              location.pathname === subItem.route
                ? "bg-sky-100 text-blue-500 font-bold"
                : "text-gray-700 hover:bg-sky-100"
            }`}
          >
            <span className="text-sm">{subItem.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

const Sidebar = (props) => {
  const navigate = useNavigate();
  const location = useLocation();

  const sidebarItems = [
    { label: "Dashboard", icon: <MdSpaceDashboard />, route: "/" },
    {
      label: "Productivity",
      icon: <AiOutlineProduct />,
      route: null,
      subItems: [
        { label: "Project List", route: "/Projects/ProjectList" },
        { label: "Task List", route: "/Projects/TaskList" },
      ],
    },
    { label: "Attendance", icon: <FaRegClock /> },
    { label: "Leave", icon: <LuClipboardCopy /> },
    { label: "Master", icon: <GiBowenKnot /> },
    { label: "Users", icon: <FiUsers />, route: "/users" },
    { label: "Settings", icon: <AiTwotoneSetting /> },
  ];

  const handleNavigation = (route) => {
    if (route) {
      navigate(route);
    }
  };

  const handleProductivityToggle = () => {
    props?.setIsSubMenuOpen(!props?.isSubMenuOpen);
  };

  return (
    // Wrap both the main sidebar and the sub-menu in a new parent div.
    <div className="h-full relative">
      <nav className="h-full font-semibold rounded-e-xl shadow-[0_-3px_9px_-1px_rgba(0.8,0.6,0,0.9)] flex sm:w-32 bg-white overflow-y-auto transition-all duration-300 z-auto">
        <div className="flex flex-col divide-y  divide-gray-200 w-full">
          {sidebarItems.map((item) => (
            <div key={item.label}>
              {item.subItems ? (
                <button
                  onClick={handleProductivityToggle}
                  className={`flex flex-col items-center justify-center px-2 py-3 w-full text-gray-700 transition-colors duration-200 border-l-4 ${
                    location.pathname === item.route || props?.isSubMenuOpen
                      ? "border-[#3f7f99] bg-[#c1dde9] text-blue-500 font-bold"
                      : "border-transparent hover:border-[#81d2f5] hover:bg-[#c1dde9] focus:outline-none focus:bg-sky-200"
                  }`}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-xs md:text-sm mt-1 truncate text-center">
                    {item.label}
                  </span>
                </button>
              ) : (
                <button
                  onClick={() => handleNavigation(item.route)}
                  className={`flex flex-col items-center justify-center px-2 py-3 w-full z-50 text-gray-700 transition-colors duration-200 border-l-4 ${
                    location.pathname === item.route
                        ? "border-[#3f7f99] bg-[#c1dde9] text-blue-500 font-bold"
                      : "border-transparent hover:border-[#81d2f5] hover:bg-[#c1dde9] focus:outline-none focus:bg-sky-200"
                  }`}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-xs md:text-sm mt-1 truncate text-center">
                    {item.label}
                  </span>
                </button>
              )}
            </div>
          ))}
        </div>
      </nav>

      {/* Render the SubMenu as a sibling to the <nav> element */}
      {props?.isSubMenuOpen && (
        <SubMenu
          items={
            sidebarItems.find((item) => item.label === "Productivity").subItems
          }
          onClose={() => props?.setIsSubMenuOpen(false)}
          navigate={navigate}
          location={location}
        />
      )}
    </div>
  );
};

export default Sidebar;
