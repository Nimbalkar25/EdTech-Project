import React from "react";
import { Outlet, useLocation, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import Sidebar from "./Sidebar";

const DashboardLayout = () => {
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);

  // Convert URL segment (e.g. "my-profile" or "add-course") -> "My Profile" or "Add Course"
  const currentSegment = location.pathname.split("/").filter(Boolean).pop();
  const pageTitle =
    currentSegment && currentSegment.toLowerCase() !== "dashboard"
      ? currentSegment
          .split("-")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ")
      : "My Profile";

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-[#000814] text-[#F1F2FF] flex flex-col md:flex-row">
      <Sidebar role={user?.role} />

      <main className="flex-1 overflow-y-auto px-4 sm:px-8 lg:px-12 py-8">
        <div className="max-w-[900px] mx-auto">
          {/* Dynamic Breadcrumb & Heading */}
          <div className="mb-6">
            <p className="text-xs text-[#838894] mb-2">
              <Link to="/home" className="hover:text-[#DBDDEA] transition">
                Home
              </Link>{" "}
              /{" "}
              <Link
                to="/dashboard/my-profile"
                className="hover:text-[#DBDDEA] transition"
              >
                Dashboard
              </Link>{" "}
              / <span className="text-[#FFD60A] font-medium">{pageTitle}</span>
            </p>
            <h1 className="text-2xl sm:text-3xl font-semibold text-[#F1F2FF]">
              {pageTitle}
            </h1>
          </div>

          {/* Active Child Route Renders Here */}
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;