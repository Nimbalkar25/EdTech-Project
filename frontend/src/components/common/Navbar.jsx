import React, { useState, useRef, useEffect } from "react";
import Pratik from "../../assets/Logo.svg";
import {
  ChevronDown,
  Search,
  ShoppingCart,
  LayoutDashboard,
  LogOut,
} from "lucide-react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import LogoutConfirmation from "./LogoutConfirmation";
import { useLogout } from "../../hooks/useLogout";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { isAuthenticated, user, loading } = useSelector((state) => state.auth);
  const {
    isLogoutModalOpen,
    loggingOut,
    openLogoutModal,
    closeLogoutModal,
    confirmLogout,
  } = useLogout();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const isLoginPage =
    location.pathname === "/login" || location.pathname === "/verifyemail";

  const navLinks = [
    { label: "Home", path: "/Home" },
    { label: "Catalog", path: "/catalog" },
    { label: "About", path: "/about" },
    { label: "Contact Us", path: "/contact" },
  ];

  const fullName =
    user?.displayName ||
    `${user?.firstName || ""} ${user?.lastName || ""}`.trim() ||
    "User";
  const initialsAvatar = `https://api.dicebear.com/5.x/initials/svg?seed=${encodeURIComponent(
    fullName
  )}`;
  const profileImg = user?.avatar?.url || initialsAvatar;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogoutClick = () => {
    setDropdownOpen(false);
    openLogoutModal();
  };

  return (
    <>
      <nav className="w-full bg-[rgba(0,8,20,1)] border-b border-[#2C333F] font-normal text-base text-[#DBDDEA] relative ">
        <div className="flex items-center justify-between px-4 sm:px-8 lg:px-16 xl:px-30 py-3 ">
          {/* Logo */}
          <div className="shrink-0" onClick={() => navigate("/Home")}>
            <img
              src={Pratik}
              alt="Pratik"
              className="w-32 sm:w-36 lg:w-40 h-8 cursor-pointer"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex">
            <ul className="flex items-center gap-1 cursor-pointer">
              {navLinks.map((item) => {
                const isActive =
                  location.pathname.toLowerCase() === item.path.toLowerCase();

                return (
                  <li
                    key={item.label}
                    onClick={() => navigate(item.path)}
                    className={`flex items-center gap-1 px-3 py-1 transition-colors ${
                      isActive
                        ? "text-[#FFD60A]"
                        : "text-[#F1F2FF] hover:text-[#FFD60A]"
                    }`}
                  >
                    {item.label}
                    {item.label === "Catalog" && <ChevronDown size={16} />}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Single Unified Right Actions (Laptop + Mobile) */}
          <div className="flex items-center gap-3.5 lg:gap-5">
            <Search
              size={20}
              strokeWidth={1.5}
              className="cursor-pointer hover:text-white"
            />
            {user?.role?.trim().toLowerCase() !== "instructor" && (
              <ShoppingCart
                size={20}
                strokeWidth={1.5}
                onClick={() => navigate("/dashboard/cart")}
                className="cursor-pointer hover:text-white"
              />
            )}

            {loading ? (
              <div className="w-8 h-8 rounded-full bg-[#2C333F] animate-pulse" />
            ) : isAuthenticated ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  className="flex items-center gap-1.5 cursor-pointer focus:outline-none"
                >
                  <img
                    src={profileImg}
                    alt={fullName}
                    onError={(e) => {
                      e.currentTarget.src = initialsAvatar;
                    }}
                    className="w-8 h-8 rounded-full object-cover border border-[#2C333F] bg-[#161D29]"
                  />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2.5 w-52 rounded-lg border border-[#2C333F] bg-[#161D29] shadow-xl z-50 overflow-hidden divide-y divide-[#2C333F]">
                    {/* User Info */}
                    <div className="px-3.5 py-2.5">
                      <p className="text-[13px] font-semibold text-[#F1F2FF] truncate">
                        {fullName}
                      </p>
                      <p className="text-[11px] text-[#838894] truncate">
                        {user?.email}
                      </p>
                    </div>

                    {/* Mobile Nav Links inside Profile Dropdown (hidden on lg+) */}
                    <div className="py-1 lg:hidden">
                      {navLinks.map((item) => {
                        const isActive =
                          location.pathname.toLowerCase() ===
                          item.path.toLowerCase();
                        return (
                          <Link
                            key={item.label}
                            to={item.path}
                            onClick={() => setDropdownOpen(false)}
                            className={`block px-3.5 py-2 text-[13px] transition ${
                              isActive
                                ? "text-[#FFD60A] bg-[#2C333F]/60"
                                : "text-[#AFB2BF] hover:bg-[#2C333F] hover:text-[#F1F2FF]"
                            }`}
                          >
                            {item.label}
                          </Link>
                        );
                      })}
                    </div>

                    {/* Dashboard & Logout */}
                    <div className="py-1">
                      <Link
                        to="/dashboard"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-3.5 py-2 text-[13px] text-[#AFB2BF] hover:bg-[#2C333F] hover:text-[#F1F2FF] transition"
                      >
                        <LayoutDashboard size={15} />
                        Dashboard
                      </Link>

                      <button
                        type="button"
                        onClick={handleLogoutClick}
                        className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] text-[#EF476F] hover:bg-[#2C333F] transition cursor-pointer"
                      >
                        <LogOut size={15} />
                        Log out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => navigate(isLoginPage ? "/signup" : "/login")}
                className="border border-[#2C333F] bg-[#161D29] text-[#F1F2FF] hover:border-[#424854] rounded-lg cursor-pointer transition px-2.5 py-1.5 text-xs lg:px-3.5 lg:py-2 lg:text-sm font-medium"
              >
                {isLoginPage ? "Sign Up" : "Log In"}
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Reusable Logout Confirmation Popup */}
      <LogoutConfirmation
        isOpen={isLogoutModalOpen}
        title="Are you sure?"
        description="You will be logged out of your account."
        confirmText="Yes, Logout"
        cancelText="No"
        loading={loggingOut}
        onConfirm={confirmLogout}
        onCancel={closeLogoutModal}
      />
    </>
  );
};

export default Navbar;