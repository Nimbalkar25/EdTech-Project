import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { MoreVertical, CheckCircle2, Trash2 } from "lucide-react";
import { toast } from "react-toastify";
import { apiConnector } from "../../utils/apiConnector";
import { endpoints } from "../../utils/api";
import Loader from "../common/Loader";

const TABS = ["All", "Pending", "Completed"];

// Sum all subsection timeDuration (seconds) across all sections
const getTotalDuration = (courseSections = []) => {
  const totalSeconds = courseSections.reduce((secSum, section) => {
    const subs = Array.isArray(section?.subSections) ? section.subSections : [];
    const subTotal = subs.reduce(
      (subSum, sub) => subSum + (Number(sub?.timeDuration) || 0),
      0
    );
    return secSum + subTotal;
  }, 0);

  if (totalSeconds <= 0) return "—";

  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = Math.floor(totalSeconds % 60);

  if (hrs > 0) return `${hrs}h ${mins}m`;
  if (mins > 0) return `${mins}m ${secs > 0 ? `${secs}s` : ""}`.trim();
  return `${secs}s`;
};

const EnrolledCourses = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("All");
  const [openMenuId, setOpenMenuId] = useState(null);
  const [courseToRemove, setCourseToRemove] = useState(null); // stores the clicked course object
  const [removing, setRemoving] = useState(false); // disables buttons while API runs
  const menuRef = useRef(null);

  // Close the 3-dot dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch & normalize enrolled courses according to backend response
  const fetchEnrolledCourses = async () => {
    try {
      setLoading(true);
      const res = await apiConnector("GET", endpoints.GET_ENROLLED_COURSES_API);

      if (!res?.data?.success) {
        throw new Error(res?.data?.message || "Failed to load enrolled courses");
      }

      const rawList = Array.isArray(res.data.data) ? res.data.data : [];

      const normalizedCourses = rawList
        .filter((item) => item?.course)
        .map((item) => {
          const courseObj = item.course;
          return {
            _id: courseObj._id,
            courseTitle: courseObj.courseTitle,
            courseShortDescription: courseObj.courseShortDescription,
            thumbnailUrl: courseObj?.courseThumbnail?.url || "",
            courseSection: courseObj.courseSection || [],
            computedDuration: getTotalDuration(courseObj.courseSection),
            totalLectures: item.totalLectures ?? 0,
            completedLectures: item.completedLectures ?? 0,
            pendingLectures: item.pendingLectures ?? 0,
            progressPercentage: Math.min(
              100,
              Math.max(0, Number(item.percentageCompleted ?? 0))
            ),
          };
        });

      setCourses(normalizedCourses);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnrolledCourses();
  }, []);

  // Filter courses based on active tab
  const filteredCourses = courses.filter((course) => {
    if (activeTab === "Pending") return course.progressPercentage < 100;
    if (activeTab === "Completed") return course.progressPercentage >= 100;
    return true;
  });

  // Mark course as completed (wire up to your backend endpoint when ready)
  const handleMarkCompleted = async (course) => {
    try {
      setOpenMenuId(null);

      // Collect every subsection across all sections of this course
      const allSubSections = (course?.courseSection || []).flatMap(
        (section) => section?.subSections || []
      );

      if (allSubSections.length === 0) {
        toast.error("This course has no lectures to mark as completed.");
        return;
      }

      // Call PUT /course/progress for every lecture with its full timeDuration
      await Promise.all(
        allSubSections.map((sub) =>
          apiConnector("PUT", endpoints.UPDATE_PROGRESS_OF_COURSE, {
            courseId: course._id,
            subSectionId: sub._id,
            currentTime: Number(sub.timeDuration) || 0,
          })
        )
      );

      // Update UI state to 100%
      setCourses((prev) =>
        prev.map((c) =>
          c._id === course._id
            ? {
              ...c,
              completedLectures: c.totalLectures,
              pendingLectures: 0,
              progressPercentage: 100,
            }
            : c
        )
      );

      toast.success("Course marked as completed!");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update progress");
    }
  };

  // Remove course from view (wire up to your unenroll endpoint if needed)
  // Step 1: When user clicks "Remove" in the 3-dot menu, open confirmation modal
  const handleRemoveClick = (course) => {
    setOpenMenuId(null);
    setCourseToRemove(course);
  };

  // Step 2: Only call the backend DELETE API when user clicks "Confirm"
  const confirmRemoveCourse = async () => {
    if (!courseToRemove?._id) return;

    try {
      setRemoving(true);
      const res = await apiConnector("DELETE", endpoints.REMOVE_COURSE, {
        courseId: courseToRemove._id,
      });

      if (!res?.data?.success) {
        throw new Error(res?.data?.message || "Failed to remove course");
      }

      // Update UI only after backend confirms deletion
      setCourses((prev) => prev.filter((c) => c._id !== courseToRemove._id));
      toast.success(res.data.message || "Course removed successfully.");
      setCourseToRemove(null);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setRemoving(false);
    }
  };

  // Navigate to the video player
  const handleOpenCourse = (course) => {
    const firstSection = course?.courseSection?.[0];
    const firstSubSection = firstSection?.subSections?.[0];
    if (firstSection && firstSubSection) {
      navigate(
        `/view-course/${course._id}/section/${firstSection._id}/sub-section/${firstSubSection._id}`
      );
    } else {
      navigate(`/view-course/${course._id}`);
    }
  };

  if (loading) return <Loader text="Loading enrolled courses..." />;

  return (
    <div className="w-full space-y-6 text-[#F1F2FF]">
      {/* Filter Pill Tabs */}
      <div className="inline-flex items-center rounded-full bg-[#161D29] p-1 border border-[#2C333F]">
        {TABS.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-full px-4 sm:px-5 py-1.5 text-xs sm:text-sm font-medium transition cursor-pointer ${isActive
                ? "bg-[#000814] text-[#F1F2FF] shadow-sm"
                : "text-[#838894] hover:text-[#DBDDEA]"
                }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredCourses.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-[#2C333F] bg-[#161D29] py-16 px-4 text-center">
          <p className="text-base font-medium text-[#C5C7D4]">
            No courses found in "{activeTab}".
          </p>
          <button
            type="button"
            onClick={() => navigate("/catalog")}
            className="mt-4 rounded-lg bg-[#FFD60A] px-5 py-2 text-sm font-semibold text-[#000814] hover:bg-[#e6c200] transition cursor-pointer"
          >
            Browse Courses
          </button>
        </div>
      ) : (
        <div className="rounded-lg border border-[#2C333F] bg-[#000814] overflow-visible">
          {/* Table Header (hidden on small mobile) */}
          <div className="hidden md:grid grid-cols-12 items-center bg-[#2C333F] px-5 py-3 text-xs font-medium text-[#C5C7D4] rounded-t-lg">
            <p className="col-span-6">Course Name</p>
            <p className="col-span-2">Durations</p>
            <p className="col-span-3">Progress</p>
            <p className="col-span-1 text-right" />
          </div>

          {/* Course Rows */}
          <div className="divide-y divide-[#2C333F]">
            {filteredCourses.map((course) => {
              const progress = course.progressPercentage;
              const isCompleted = progress >= 100;

              return (
                <div
                  key={course._id}
                  onClick={() => handleOpenCourse(course)}
                  className="grid grid-cols-1 md:grid-cols-12 items-start cursor-pointer md:items-center gap-4 px-4 sm:px-5 py-4 hover:bg-[#161D29]/50 transition"
                >
                  {/* Course Thumbnail + Info */}
                  <div

                    className="md:col-span-6 flex items-center gap-4  min-w-0"
                  >
                    {course.thumbnailUrl ? (
                      <img
                        src={course.thumbnailUrl}
                        alt={course.courseTitle}
                        className="h-14 w-20 sm:w-24 shrink-0 rounded-lg object-cover border border-[#2C333F]"
                      />
                    ) : (
                      <div className="h-14 w-20 sm:w-24 shrink-0 rounded-lg bg-[#2C333F] flex items-center justify-center text-[10px] text-[#838894]">
                        No Image
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="text-sm sm:text-base font-semibold text-[#F1F2FF] truncate">
                        {course.courseTitle}
                      </p>
                      <p className="text-xs text-[#838894] line-clamp-1 mt-0.5">
                        {course.courseShortDescription}
                      </p>
                    </div>
                  </div>

                  {/* Duration */}
                  <div className="md:col-span-2 flex items-center justify-between md:block text-xs sm:text-sm text-[#C5C7D4]">
                    <span className="md:hidden text-[#838894]">Duration:</span>
                    <span>{course.computedDuration}</span>
                  </div>

                  {/* Progress Bar */}
                  <div className="md:col-span-3 space-y-1.5">
                    <p
                      className={`text-xs font-medium ${isCompleted ? "text-[#06D6A0]" : "text-[#C5C7D4]"
                        }`}
                    >
                      {isCompleted ? "Completed" : `Progress ${progress}%`}
                    </p>
                    <div className="h-2 w-full rounded-full bg-[#2C333F] overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${isCompleted ? "bg-[#06D6A0]" : "bg-[#47A5C5]"
                          }`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {/* 3-Dot Action Menu */}
                  <div
                    className="md:col-span-1 flex justify-end relative"
                    ref={openMenuId === course._id ? menuRef : null}
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        setOpenMenuId((prev) =>
                          prev === course._id ? null : course._id
                        )
                      }
                      }
                      className="p-1.5 rounded-md text-[#838894] hover:text-[#F1F2FF] hover:bg-[#2C333F] transition cursor-pointer"
                    >
                      <MoreVertical size={18} />
                    </button>

                    {openMenuId === course._id && (
                      <div className="absolute right-0 top-9 z-40 w-44 rounded-lg border border-[#424854] bg-[#2C333F] py-1 shadow-xl">
                        {!isCompleted && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleMarkCompleted(course)
                            }}
                            className="flex w-full items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-[#F1F2FF] hover:bg-[#424854] transition cursor-pointer"
                          >
                            <CheckCircle2 size={14} className="text-[#06D6A0]" />
                            Mark as Completed
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveClick(course)
                          }}
                          className="flex w-full items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-[#F1F2FF] hover:bg-[#424854] transition cursor-pointer"
                        >
                          <Trash2 size={14} className="text-[#EF476F]" />
                          Remove
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}



      {/* Confirmation Modal */}
      {courseToRemove && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => !removing && setCourseToRemove(null)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-[#424854] bg-[#161D29] p-6 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-[#F1F2FF]">
                Remove Course?
              </h3>
              <p className="text-sm text-[#AFB2BF] leading-relaxed">
                Are you sure you want to remove{" "}
                <span className="font-semibold text-[#F1F2FF]">
                  "{courseToRemove.courseTitle}"
                </span>{" "}
                from your enrolled courses? Your progress for this course will also be deleted.
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                disabled={removing}
                onClick={() => setCourseToRemove(null)}
                className="rounded-lg border border-[#424854] bg-[#2C333F] px-4 py-2 text-sm font-medium text-[#F1F2FF] hover:bg-[#424854] transition cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={removing}
                onClick={confirmRemoveCourse}
                className="rounded-lg bg-[#EF476F] px-4 py-2 text-sm font-semibold text-white hover:bg-[#d93d62] transition cursor-pointer disabled:opacity-50"
              >
                {removing ? "Removing..." : "Confirm Remove"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnrolledCourses;