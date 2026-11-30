import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  User,
  BookOpen,
  Bookmark,
  ShoppingCart,
  GraduationCap,
  Settings,
  LogOut,
  PlusCircle,
  LayoutDashboard,
} from "lucide-react";

const Sidebar = ({ role = "student", onLogoutClick }) => {
  const navigate = useNavigate();

  // Role-based links (switch role prop to "instructor" to see Instructor menu)
  const studentLinks = [
    { label: "My Profile", path: "/dashboard/my-profile", icon: User },
    { label: "Enrolled Courses", path: "/dashboard/enrolled-courses", icon: BookOpen },
    { label: "Wishlist", path: "/dashboard/wishlist", icon: Bookmark },
    { label: "Purchase History", path: "/dashboard/purchase-history", icon: ShoppingCart },
    { label: "Courses", path: "/dashboard/courses", icon: GraduationCap },
  ];

  const instructorLinks = [
    { label: "My Profile", path: "/dashboard/my-profile", icon: User },
    { label: "Dashboard", path: "/dashboard/instructor", icon: LayoutDashboard },
    { label: "My Courses", path: "/dashboard/my-courses", icon: GraduationCap },
    { label: "Add Course", path: "/dashboard/add-course", icon: PlusCircle },
  ];

  const navItems =
    role?.toLowerCase() === "instructor" ? instructorLinks : studentLinks;

  const linkClasses = ({ isActive }) =>
    `relative flex items-center gap-3 px-6 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
      isActive
        ? "bg-[#3D2A01] text-[#FFD60A]"
        : "text-[#838894] hover:bg-[#2C333F]/50 hover:text-[#DBDDEA]"
    }`;

  return (
    <aside className="w-full md:w-[222px] shrink-0 bg-[#161D29] border-b md:border-b-0 md:border-r border-[#2C333F] flex flex-row md:flex-col justify-between overflow-x-auto md:overflow-visible">
      {/* Main Navigation Links */}
      <div className="flex flex-row md:flex-col md:pt-6">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink key={item.path} to={item.path} className={linkClasses}>
              {({ isActive }) => (
                <>
                  {/* Left Active Yellow Bar (Desktop) */}
                  {isActive && (
                    <span className="hidden md:block absolute left-0 top-0 bottom-0 w-[3px] bg-[#FFD60A]" />
                  )}
                  <Icon size={17} />
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}

        {/* Divider (Desktop) */}
        <div className="hidden md:block my-4 mx-4 border-t border-[#2C333F]" />

        {/* Settings */}
        <NavLink to="/dashboard/settings" className={linkClasses}>
          {({ isActive }) => (
            <>
              {isActive && (
                <span className="hidden md:block absolute left-0 top-0 bottom-0 w-[3px] bg-[#FFD60A]" />
              )}
              <Settings size={17} />
              <span>Settings</span>
            </>
          )}
        </NavLink>

        {/* Log Out Button */}
        <button
          type="button"
          onClick={onLogoutClick || (() => navigate("/login"))}
          className="flex items-center gap-3 px-6 py-2.5 text-sm font-medium text-[#838894] hover:bg-[#2C333F]/50 hover:text-[#EF476F] transition-colors cursor-pointer whitespace-nowrap"
        >
          <LogOut size={17} />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;