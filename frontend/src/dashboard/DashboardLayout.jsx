import React from "react";
import { Outlet, useLocation, useNavigate, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { ChevronLeft, Plus } from "lucide-react";
import Sidebar from "./Sidebar";

const ROUTE_META = {
  "my-profile": { crumb: "My Profile", title: "My Profile" },
  "update-profile": { crumb: "Edit Profile", title: "Edit Profile" },
  settings: { crumb: "Settings", title: "Settings" },
  instructor: { crumb: "Instructor", title: "Dashboard" },
  "my-courses": { crumb: "Courses", title: "My Course" },
  "enrolled-courses": { crumb: "Enrolled Courses", title: "Enrolled Courses" },
  wishlist: { crumb: "Wishlist", title: "Wishlist" },
  "purchase-history": { crumb: "Purchase History", title: "Purchase History" },
  courses: { crumb: "Courses", title: "Courses" },
};

const DashboardLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const segments = location.pathname.split("/").filter(Boolean);
  const currentSegment = segments[1] || "my-profile";

  const isCourseWizard =
    currentSegment === "add-course" || currentSegment === "edit-course";
  const isMyCoursesPage = currentSegment === "my-courses";

  const fallbackTitle = currentSegment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const meta = ROUTE_META[currentSegment] || {
    crumb: fallbackTitle,
    title: fallbackTitle,
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-[#000814] text-[#F1F2FF] flex flex-col md:flex-row">
      <Sidebar role={user?.role} />

      <main className="flex-1 overflow-y-auto px-4 sm:px-8 lg:px-12 py-8">
        <div className="max-w-[960px] mx-auto">
          {isCourseWizard ? (
            <div className="mb-6">
              <button
                type="button"
                onClick={() => navigate("/dashboard/my-courses")}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#838894] hover:text-[#FFD60A] transition cursor-pointer"
              >
                <ChevronLeft size={15} />
                <span>Back to Dashboard</span>
              </button>
            </div>
          ) : (
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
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
                  /{" "}
                  <span className="text-[#FFD60A] font-medium">
                    {meta.crumb}
                  </span>
                </p>
                <h1 className="text-2xl sm:text-3xl font-semibold text-[#F1F2FF]">
                  {meta.title}
                </h1>
              </div>

              {isMyCoursesPage && (
                <button
                  type="button"
                  onClick={() => navigate("/dashboard/add-course")}
                  className="self-start sm:self-center inline-flex items-center gap-2 rounded-lg bg-[#FFD60A] px-4 py-2 text-sm font-semibold text-[#000814] hover:bg-[#e6c200] transition cursor-pointer"
                >
                  <Plus size={16} strokeWidth={2.5} />
                  <span>New</span>
                </button>
              )}
            </div>
          )}

          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;