import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Clock, CheckCircle2, Pencil, Trash2, BookOpen } from "lucide-react";
import { toast } from "react-toastify";
import { apiConnector } from "../utils/apiConnector";
import { endpoints } from "../utils/api";
import Loader from "../components/common/Loader";

const formatCreatedDate = (isoString) => {
  if (!isoString) return "—";
  const date = new Date(isoString);
  const datePart = date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const timePart = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  return `${datePart} | ${timePart}`;
};

const formatDuration = (course) => {
  const sections = course?.courseSection || [];
  let totalSeconds = 0;

  sections.forEach((section) => {
    (section?.subSections || []).forEach((sub) => {
      if (typeof sub === "object" && sub?.timeDuration) {
        totalSeconds += Number(sub.timeDuration);
      }
    });
  });

  if (totalSeconds > 0) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  }

  const totalLectures = sections.reduce(
    (sum, sec) => sum + (sec?.subSections?.length || 0),
    0
  );
  return totalLectures > 0
    ? `${totalLectures} ${totalLectures === 1 ? "lecture" : "lectures"}`
    : "0m";
};

const MyCourses = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await apiConnector("GET", endpoints.GET_COURSES);

      if (!res?.data?.success) {
        throw new Error(res?.data?.message || "Failed to fetch courses");
      }

      const allCourses = res.data.data || [];
      const instructorCourses = allCourses.filter(
        (course) =>
          String(course?.instructor?._id || course?.instructor) ===
          String(user._id)
      );

      setCourses(instructorCourses);
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          error.message ||
          "Could not load courses."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user?._id) return;
    fetchCourses();
  }, [user?._id]);

  const handleDeleteCourse = async (courseId) => {
    try {
      setDeletingId(courseId);
      const res = await apiConnector(
        "DELETE",
        endpoints.DELETE_COURSE_API(courseId)
      );

      if (!res?.data?.success) {
        throw new Error(res?.data?.message || "Failed to delete course");
      }

      setCourses((prev) => prev.filter((c) => c._id !== courseId));
      toast.success(res?.data?.message || "Course deleted successfully");
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          error.message ||
          "Unable to delete course."
      );
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return <Loader text="Loading your courses..." />;
  }

  return (
    <div className="rounded-lg border border-[#2C333F] bg-[#000814] overflow-hidden">
      {/* Table Header */}
      <div className="hidden md:grid grid-cols-[1fr_110px_100px_90px] items-center gap-4 px-6 py-3.5 border-b border-[#2C333F] text-xs font-medium uppercase tracking-wider text-[#838894]">
        <span>Courses</span>
        <span>Duration</span>
        <span>Price</span>
        <span className="text-right pr-1">Actions</span>
      </div>

      {/* Empty State */}
      {courses.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center space-y-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#161D29] text-[#838894]">
            <BookOpen size={22} />
          </div>
          <p className="text-base font-medium text-[#F1F2FF]">
            No courses found
          </p>
          <p className="text-xs text-[#838894] max-w-xs">
            Click the <span className="text-[#FFD60A] font-medium">+ New</span>{" "}
            button above to create your first course.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-[#2C333F]">
          {courses.map((course) => {
            const isPublished =
              course?.status?.toLowerCase() === "published";

            return (
              <div
                key={course._id}
                className="grid grid-cols-1 md:grid-cols-[1fr_110px_100px_90px] items-start md:items-center gap-4 p-5 sm:px-6 hover:bg-[#161D29]/40 transition"
              >
                {/* Course Thumbnail + Info */}
                <div className="flex flex-col sm:flex-row gap-4 min-w-0">
                  <img
                    src={course?.courseThumbnail?.url}
                    alt={course?.courseTitle}
                    className="w-full sm:w-[200px] h-[132px] sm:h-[118px] shrink-0 rounded-lg object-cover border border-[#2C333F] bg-[#161D29]"
                  />

                  <div className="flex flex-col justify-between min-w-0 space-y-2">
                    <div className="space-y-1">
                      <h3 className="text-base font-semibold text-[#F1F2FF] truncate">
                        {course?.courseTitle}:
                      </h3>
                      <p className="text-xs text-[#838894] line-clamp-2 leading-relaxed">
                        {course?.courseShortDescription}
                      </p>
                    </div>

                    <p className="text-[11px] text-[#C5C7D4]">
                      Created: {formatCreatedDate(course?.createdAt)}
                    </p>

                    {/* Status Badge */}
                    <div>
                      {isPublished ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2C333F] px-2.5 py-0.5 text-[11px] font-medium text-[#FFD60A]">
                          <CheckCircle2 size={12} />
                          Published
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2C333F] px-2.5 py-0.5 text-[11px] font-medium text-[#F37290]">
                          <Clock size={12} />
                          Drafted
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Duration */}
                <div className="flex items-center justify-between md:justify-start text-sm text-[#C5C7D4]">
                  <span className="md:hidden text-xs text-[#838894] uppercase">
                    Duration
                  </span>
                  <span>{formatDuration(course)}</span>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between md:justify-start text-sm font-medium text-[#F1F2FF]">
                  <span className="md:hidden text-xs text-[#838894] uppercase">
                    Price
                  </span>
                  <span>₹{course?.price ?? 0}</span>
                </div>

                {/* Actions (Edit / Delete) */}
                <div className="flex items-center justify-end gap-3 pt-1 md:pt-0">
                  <button
                    type="button"
                    title="Edit Course"
                    onClick={() =>
                      navigate(`/dashboard/edit-course/${course._id}`)
                    }
                    className="p-1.5 rounded-md text-[#838894] hover:text-[#FFD60A] hover:bg-[#2C333F] transition cursor-pointer"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    type="button"
                    title="Delete Course"
                    disabled={deletingId === course._id}
                    onClick={() => handleDeleteCourse(course._id)}
                    className="p-1.5 rounded-md text-[#838894] hover:text-[#EF476F] hover:bg-[#2C333F] transition cursor-pointer disabled:opacity-50"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyCourses;