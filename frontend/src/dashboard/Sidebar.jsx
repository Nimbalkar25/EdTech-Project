import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  User,
  BookOpen,
  Bookmark,
  ShoppingCart,
  GraduationCap,
  Settings,
  LogOut,
  LayoutDashboard,
} from "lucide-react";
import LogoutConfirmation from "../components/common/LogoutConfirmation";
import { useLogout } from "../hooks/useLogout";

const Sidebar = ({ role = "student" }) => {
  const location = useLocation();
  const {
    isLogoutModalOpen,
    loggingOut,
    openLogoutModal,
    closeLogoutModal,
    confirmLogout,
  } = useLogout();

  const isInstructor = role?.toLowerCase().trim() === "instructor";

  const studentLinks = [
    { label: "My Profile", path: "/dashboard/my-profile", icon: User },
    { label: "Enrolled Courses", path: "/dashboard/enrolled-courses", icon: BookOpen },
    { label: "Wishlist", path: "/dashboard/wishlist", icon: Bookmark },
    { label: "Purchase History", path: "/dashboard/purchase-history", icon: ShoppingCart },
    { label: "Courses", path: "/dashboard/courses", icon: GraduationCap },
  ];

  const instructorTopLinks = [
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { label: "My Profile", path: "/dashboard/my-profile", icon: User },
  ];

  const instructorSectionLinks = [
    { label: "My Courses", path: "/dashboard/my-courses", icon: GraduationCap },
  ];

  const linkClasses = ({ isActive }) =>
    `relative flex items-center gap-3 px-6 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
      isActive
        ? "bg-[#3D2A01] text-[#FFD60A]"
        : "text-[#838894] hover:bg-[#2C333F]/50 hover:text-[#DBDDEA]"
    }`;

  const isMyCoursesActive =
    location.pathname.startsWith("/dashboard/my-courses") ||
    location.pathname.startsWith("/dashboard/add-course") ||
    location.pathname.startsWith("/dashboard/edit-course");

  return (
    <>
      <aside className="w-full md:w-[222px] shrink-0 bg-[#161D29] border-b md:border-b-0 md:border-r border-[#2C333F] flex flex-row md:flex-col justify-between overflow-x-auto no-scrollbar md:overflow-visible">
        <div className="flex flex-row md:flex-col md:pt-6">
          {isInstructor ? (
            <>
              {instructorTopLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink key={item.path} to={item.path} className={linkClasses}>
                    {({ isActive }) => (
                      <>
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

              <div className="hidden md:block my-4 mx-4 border-t border-[#2C333F]" />
              <p className="hidden md:block px-6 pb-2 text-xs font-semibold uppercase tracking-wider text-[#838894]">
                Instructor
              </p>

              {instructorSectionLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={() =>
                      `relative flex items-center gap-3 px-6 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                        isMyCoursesActive
                          ? "bg-[#3D2A01] text-[#FFD60A]"
                          : "text-[#838894] hover:bg-[#2C333F]/50 hover:text-[#DBDDEA]"
                      }`
                    }
                  >
                    {isMyCoursesActive && (
                      <span className="hidden md:block absolute left-0 top-0 bottom-0 w-[3px] bg-[#FFD60A]" />
                    )}
                    <Icon size={17} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </>
          ) : (
            studentLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink key={item.path} to={item.path} className={linkClasses}>
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <span className="hidden md:block absolute left-0 top-0 bottom-0 w-[3px] bg-[#FFD60A]" />
                      )}
                      <Icon size={17} />
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              );
            })
          )}

          <div className="hidden md:block my-4 mx-4 border-t border-[#2C333F]" />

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

          <button
            type="button"
            onClick={openLogoutModal}
            className="flex items-center gap-3 px-6 py-2.5 text-sm font-medium text-[#838894] hover:bg-[#2C333F]/50 hover:text-[#EF476F] transition-colors cursor-pointer whitespace-nowrap"
          >
            <LogOut size={17} />
            <span>Log Out</span>
          </button>
        </div>
      </aside>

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

export default Sidebar;