import React, { useState } from "react";
import Pratik from "../../assets/Logo.svg";
import {
  ChevronDown,
  Search,
  ShoppingCart,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const Navbar = ({ }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Check which page the user is currently on
  const isLoginPage = location.pathname === "/login" || location.pathname === "/verifyemail";
  
  const [activeTab, setActiveTab] = useState('Home');

  const navLinks = ['Home', 'Catalog', 'About', 'Contact Us'];


  return (
    <nav className="w-full bg-[rgba(0,8,20,1)] border-b border-[#2C333F] font-normal text-base text-[#DBDDEA]">
      <div className="flex items-center justify-between px-4 sm:px-8 lg:px-16 xl:px-30 py-3">

        {/* Logo */}
        <div className="shrink-0">
          <img
            src={Pratik}
            alt="Pratik"
            className="w-32 sm:w-36 lg:w-40 h-8 cursor-pointer"
          />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex">
          <ul className="flex items-center cursor-pointer">
            {navLinks.map((item) => {
              const isActive = activeTab === item;

              return (
                <li
                  key={item}
                  onClick={() => {
                    setActiveTab(item);
                    navigate(`/${item}`)
                  }}
                  className={`flex items-center gap-1 px-3 py-1 transition-colors ${isActive ? 'text-[#FFD60A]' : 'text-[#F1F2FF]'
                    }`}
                >
                  {item}
                  {/* In Pratik, usually only Catalog has a dropdown arrow, or use isActive if you want it on the active tab */}
                  {item === 'catalog' && activeTab === 'catalog' &&  <ChevronDown size={18} />}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-5">
          <Search size={20} className="cursor-pointer" />
          <ShoppingCart size={20} className="cursor-pointer" />

          <button className="border border-[#2C333F] px-3 py-2 rounded cursor-pointer" onClick={isLoginPage ? () => { navigate("/signup") } : () => { navigate("/login") }}>
            {isLoginPage ? `Sign Up` : `Log In`}
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-4">
          <Search
            size={20}
            strokeWidth={1.5}
            className="cursor-pointer"
          />

          <ShoppingCart
            size={20}
            strokeWidth={1.5}
            className="cursor-pointer"
          />

          {/* Profile */}
          <img
            src="YOUR_PROFILE_IMAGE"
            alt="Profile"
            className="w-7 h-7 rounded-full object-cover cursor-pointer"
          />
        </div>

      </div>
    </nav>
  );
};

export default Navbar;