import React, { useEffect, useState, useMemo, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { toast } from "react-toastify";
import { apiConnector } from "../../utils/apiConnector";
import { endpoints } from "../../utils/api";
import Loader from "../common/Loader";
import VideoDetailsSidebar from "./VideoDetailsSidebar";
import CourseReviewModal from "./CourseReviewModal";

const ViewCourse = () => {
    const { courseId, sectionId, subSectionId } = useParams();
    const navigate = useNavigate();

    const [course, setCourse] = useState(null);
    const [completedLectures, setCompletedLectures] = useState([]);
    const [lectureProgress, setLectureProgress] = useState([]);
    const [loading, setLoading] = useState(true);
    const [reviewModalOpen, setReviewModalOpen] = useState(false);

    // Guard so onTimeUpdate only calls the completion API once per lecture view
    const hasSentProgressRef = useRef(false);
    // Tracks the last timestamp (seconds) sent to backend for 5-second throttling
    const lastSavedTimeRef = useRef(0);

    // Reset both guards whenever the user switches to a different lecture
    useEffect(() => {
        hasSentProgressRef.current = false;
        lastSavedTimeRef.current = 0;
    }, [subSectionId]);

    // Fetch full populated course + student progress in parallel
    useEffect(() => {
        const loadCourse = async () => {
            try {
                setLoading(true);

                const [courseRes, progressRes] = await Promise.all([
                    apiConnector("GET", endpoints.GET_COURSE_BY_ID(courseId)),
                    apiConnector("GET", endpoints.GET_COURSE_PROGRESS(courseId)),
                ]);

                if (!courseRes?.data?.success) {
                    throw new Error(
                        courseRes?.data?.message || "Failed to load course"
                    );
                }

                const courseData = courseRes.data.data;
                setCourse(courseData);

                // Sync completed lectures and saved timestamps from GET /course/progress/:courseId
                if (progressRes?.data?.success) {
                    setCompletedLectures(progressRes.data.completedVideos || []);
                    setLectureProgress(progressRes.data.lectureProgress || []);
                }

                // Redirect to the first lecture if URL has only /view-course/:courseId
                if (!sectionId || !subSectionId) {
                    const firstSec = courseData?.courseSection?.[0];
                    const firstSub = firstSec?.subSections?.[0];
                    if (firstSec && firstSub) {
                        navigate(
                            `/view-course/${courseId}/section/${firstSec._id}/sub-section/${firstSub._id}`,
                            { replace: true }
                        );
                    }
                }
            } catch (error) {
                toast.error(error?.response?.data?.message || error.message);
            } finally {
                setLoading(false);
            }
        };

        if (courseId) loadCourse();
    }, [courseId]);

    const activeLecture = useMemo(() => {
        const section = course?.courseSection?.find((s) => s._id === sectionId);
        return section?.subSections?.find((sub) => sub._id === subSectionId) || null;
    }, [course, sectionId, subSectionId]);

    const handleSelectLecture = (secId, subId) => {
        navigate(`/view-course/${courseId}/section/${secId}/sub-section/${subId}`);
    };

    // Helper: send progress update to backend & keep local lectureProgress in sync
    const updateLectureProgress = async (subId, timeValue) => {
        const payload = {
            courseId,
            subSectionId: subId,
            currentTime: timeValue,
        };
        const res = await apiConnector(
            "PUT",
            endpoints.UPDATE_PROGRESS_OF_COURSE,
            payload
        );

        // Sync returned lectureProgress array if backend sends it back
        if (Array.isArray(res?.data?.data?.lectureProgress)) {
            setLectureProgress(res.data.data.lectureProgress);
        }

        return res;
    };

    // Resume video from the last saved currentTime once metadata loads
    const handleLoadedMetadata = (e) => {
        const video = e.currentTarget;
        if (!activeLecture?._id || !video.duration) return;

        // Safe comparison whether subSection is a string ID or a populated object
        const savedEntry = lectureProgress.find(
            (item) =>
                (item.subSection?._id || item.subSection)?.toString() ===
                activeLecture._id?.toString()
        );
        const savedTime = Number(savedEntry?.currentTime) || 0;

        // Only seek if they stopped somewhere in the middle (not 0 or the very end)
        if (savedTime > 0 && savedTime < video.duration - 2) {
            video.currentTime = savedTime;
            lastSavedTimeRef.current = Math.floor(savedTime);
        }
    };

    const handleToggleComplete = async (subId) => {
        const isAlreadyCompleted = completedLectures.includes(subId);

        // Optimistically update UI
        setCompletedLectures((prev) =>
            isAlreadyCompleted
                ? prev.filter((id) => id !== subId)
                : [...prev, subId]
        );

        // If marking as completed, notify backend with full duration
        if (!isAlreadyCompleted) {
            try {
                const subDuration =
                    activeLecture?._id === subId
                        ? Number(activeLecture?.timeDuration) || 0
                        : 0;

                await updateLectureProgress(subId, subDuration);
            } catch (error) {
                // Roll back UI if API call fails
                setCompletedLectures((prev) => prev.filter((id) => id !== subId));
                toast.error(
                    error?.response?.data?.message || "Failed to update progress"
                );
            }
        }
    };

    // Auto-save watch position every 5 seconds + mark completed at >= 50%
    const handleTimeUpdate = async (e) => {
        const video = e.currentTarget;
        if (!video.duration || !activeLecture?._id) return;

        const currentTime = Math.floor(video.currentTime);
        const watchedPercent = (video.currentTime / video.duration) * 100;

        // 1. Auto-save timestamp every 5 seconds (works for both forward and backward seeks)
        if (currentTime > 0 && Math.abs(currentTime - lastSavedTimeRef.current) >= 5) {
            lastSavedTimeRef.current = currentTime;

            try {
                await updateLectureProgress(activeLecture._id, currentTime);
            } catch (error) {
                console.error("Auto-save progress error:", error);
            }
        }

        // 2. Mark lecture as completed once watched >= 50%
        if (watchedPercent >= 50 && !hasSentProgressRef.current) {
            hasSentProgressRef.current = true;

            try {
                lastSavedTimeRef.current = currentTime;
                await updateLectureProgress(activeLecture._id, currentTime);

                if (!completedLectures.includes(activeLecture._id)) {
                    setCompletedLectures((prev) => [...prev, activeLecture._id]);
                    toast.success("Lecture progress updated!");
                }
            } catch (error) {
                // Allow retry if the request failed
                hasSentProgressRef.current = false;
                console.error("Progress update error:", error);
            }
        }
    };

    // Save exact timestamp whenever the user pauses the video
    const handlePause = async (e) => {
        const currentTime = Math.floor(e.currentTarget.currentTime);
        if (
            currentTime > 0 &&
            activeLecture?._id &&
            currentTime !== lastSavedTimeRef.current
        ) {
            lastSavedTimeRef.current = currentTime;
            try {
                await updateLectureProgress(activeLecture._id, currentTime);
            } catch (error) {
                console.error("Failed to save paused timestamp:", error);
            }
        }
    };

    const handleVideoEnded = () => {
        if (activeLecture?._id && !completedLectures.includes(activeLecture._id)) {
            handleToggleComplete(activeLecture._id);
            toast.success("Lecture marked as completed!");
        }
    };

    if (loading) return <Loader text="Loading course player..." />;

    const videoUrl = activeLecture?.videoUrl?.url || "";

    return (
        <div className="min-h-[calc(100vh-3.5rem)] bg-[#000814] text-[#F1F2FF] flex flex-col md:flex-row">
            <VideoDetailsSidebar
                course={course}
                completedLectures={completedLectures}
                activeSectionId={sectionId}
                activeSubSectionId={subSectionId}
                onSelectLecture={handleSelectLecture}
                onToggleComplete={handleToggleComplete}
                onOpenReviewModal={() => setReviewModalOpen(true)}
            />

            {/* Main Video Player & Lecture Details */}
            <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 space-y-6">
                {/* Back Button */}
                <button
                    type="button"
                    onClick={() => navigate("/dashboard/enrolled-courses")}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#2C333F] bg-[#161D29] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#C5C7D4] hover:text-[#F1F2FF] hover:bg-[#2C333F] transition cursor-pointer"
                >
                    <ArrowLeft size={16} />
                    Back to Enrolled Courses
                </button>

                {videoUrl ? (
                    <div className="w-full overflow-hidden rounded-lg border border-[#2C333F] bg-black">
                        <video
                            key={videoUrl}
                            src={videoUrl}
                            controls
                            onLoadedMetadata={handleLoadedMetadata}
                            onTimeUpdate={handleTimeUpdate}
                            onPause={handlePause}
                            onEnded={handleVideoEnded}
                            className="w-full aspect-video object-contain bg-black"
                        />
                    </div>
                ) : (
                    <div className="flex aspect-video w-full items-center justify-center rounded-lg border border-[#2C333F] bg-[#161D29] text-sm text-[#838894]">
                        Select a lecture from the sidebar to start watching.
                    </div>
                )}

                {activeLecture && (
                    <div className="space-y-3">
                        <h1 className="text-xl sm:text-2xl font-semibold text-[#F1F2FF]">
                            {activeLecture.title}
                        </h1>
                        <p className="text-sm text-[#C5C7D4] leading-relaxed whitespace-pre-line">
                            {activeLecture.description}
                        </p>
                        {activeLecture.createdAt && (
                            <p className="text-xs text-[#838894]">
                                {new Date(activeLecture.createdAt).toLocaleDateString("en-US", {
                                    month: "long",
                                    day: "numeric",
                                    year: "numeric",
                                })}
                            </p>
                        )}
                    </div>
                )}
            </main>

            {reviewModalOpen && (
                <CourseReviewModal
                    courseId={courseId}
                    onClose={() => setReviewModalOpen(false)}
                />
            )}
        </div>
    );
};

export default ViewCourse;