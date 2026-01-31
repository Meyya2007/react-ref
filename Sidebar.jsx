import React from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = ({ onClose }) => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navigationItems = [
    { name: "useState", path: "/useState", isRouterLink: true },
    { name: "useEffect", path: "/useEffect", isRouterLink: true },
    { name: "useRef", path: "#", isRouterLink: false },
    { name: "useCallback", path: "#", isRouterLink: false },
    { name: "useMemo", path: "#", isRouterLink: false },
    { name: "useContext", path: "#", isRouterLink: false },
    { name: "React PlayGround", path: "/ReactPlayground", isRouterLink: true },
  ];

  return (
    <div className="bg-white h-full w-full border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <h1 className="font-bold text-xl text-black">
          <Link to="/dashboard" className="font-ocr-large">React Hooks</Link>
        </h1>


        Close button for mobile
        <button
          onClick={onClose}
          className="lg:hidden text-gray-500 hover:text-gray-700"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 p-4">
        <ul className="flex flex-col gap-2">
          {navigationItems.map((item) => (
            <li
              key={item.name}
              className={`text-gray-700 hover:bg-gray-100 p-3 rounded-lg cursor-pointer transition-colors ${
                item.isRouterLink && isActive(item.path) ? "bg-blue-100 text-blue-700 font-medium" : ""
              }`}
            >
              {item.isRouterLink ? (
                <Link to={item.path} className="block" onClick={onClose}>
                  {item.name}
                </Link>
              ) : (
                <a href={item.path} className="block">
                  {item.name}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
