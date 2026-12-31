import React, { useState, useEffect } from "react";
import { ChevronDown, ChevronUp, Play, Monitor, Check } from "lucide-react";

const formatDuration = (totalSeconds) => {
  const sec = Math.max(0, Number(totalSeconds) || 0);
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  if (h > 0) return `${h}hr ${m > 0 ? `${m}min` : ""}`.trim();
  if (m > 0) return `${m}min`;
  return `${sec}s`;
};

const VideoDetailsSidebar = ({
  course,
  completedLectures,
  activeSectionId,
  activeSubSectionId,
  onSelectLecture,
  onToggleComplete,
  onOpenReviewModal,
}) => {
  const [openSections, setOpenSections] = useState({});

  // Auto-open the active section when route/course changes
  useEffect(() => {
    if (activeSectionId) {
      setOpenSections((prev) => ({ ...prev, [activeSectionId]: true }));
    }
  }, [activeSectionId]);

  const sections = course?.courseSection || [];
  const totalLectures = sections.reduce(
    (sum, sec) => sum + (sec.subSections?.length || 0),
    0
  );
  const completedCount = completedLectures.length;
  const isAllCompleted = totalLectures > 0 && completedCount >= totalLectures;

  // Show Add Review once the student watches at least 1 lecture
  // Change `>= 1` to `>= totalLectures` if you want it locked until 100%
  const canReview = completedCount >= 1;

  const toggleSection = (sectionId) => {
    setOpenSections((prev) => ({ ...prev, [sectionId]: !prev[sectionId] }));
  };

  return (
    <aside className="w-full md:w-[320px] shrink-0 bg-[#161D29] border-b md:border-b-0 md:border-r border-[#2C333F] flex flex-col">
      {/* Header: Course Title + Progress Count + Add Review */}
      <div className="p-5 border-b border-[#2C333F] space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-base font-semibold text-[#F1F2FF] truncate">
            {course?.courseTitle || "Course"}
          </h2>
          <span
            className={`text-xs font-semibold shrink-0 ${
              isAllCompleted ? "text-[#06D6A0]" : "text-[#838894]"
            }`}
          >
            {String(completedCount).padStart(2, "0")}/
            {String(totalLectures).padStart(2, "0")}
          </span>
        </div>

        {canReview && (
          <button
            type="button"
            onClick={onOpenReviewModal}
            className="rounded-lg bg-[#FFD60A] px-4 py-2 text-sm font-semibold text-[#000814] hover:bg-[#e6c200] transition cursor-pointer"
          >
            Add Review
          </button>
        )}
      </div>

      {/* Sections & Lectures Accordion */}
      <div className="flex-1 overflow-y-auto no-scrollbar divide-y divide-[#2C333F]">
        {sections.map((section) => {
          const isOpen = !!openSections[section._id];
          const sectionSeconds = (section.subSections || []).reduce(
            (sum, sub) => sum + (Number(sub.timeDuration) || 0),
            0
          );

          return (
            <div key={section._id}>
              {/* Section Header */}
              <button
                type="button"
                onClick={() => toggleSection(section._id)}
                className="w-full flex items-center justify-between gap-2 bg-[#2C333F] px-5 py-3.5 text-left hover:bg-[#363d4a] transition cursor-pointer"
              >
                <span className="text-sm font-semibold text-[#F1F2FF] truncate">
                  {section.sectionName}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs text-[#999DAA]">
                    {formatDuration(sectionSeconds)}
                  </span>
                  {isOpen ? (
                    <ChevronUp size={16} className="text-[#999DAA]" />
                  ) : (
                    <ChevronDown size={16} className="text-[#999DAA]" />
                  )}
                </div>
              </button>

              {/* Lectures List */}
              {isOpen && (
                <div className="bg-[#161D29] py-2">
                  {(section.subSections || []).map((sub) => {
                    const isCompleted = completedLectures.includes(sub._id);
                    const isActive = activeSubSectionId === sub._id;

                    return (
                      <div
                        key={sub._id}
                        className={`flex items-center gap-2.5 px-5 py-2.5 text-xs transition cursor-pointer ${
                          isActive
                            ? "bg-[#2C333F]/60 text-[#47A5C5] font-medium"
                            : isCompleted
                            ? "text-[#6E727F]"
                            : "text-[#DBDDEA] hover:bg-[#2C333F]/30"
                        }`}
                        onClick={() => onSelectLecture(section._id, sub._id)}
                      >
                        {/* Active Play Icon OR Checkbox */}
                        {isActive && !isCompleted ? (
                          <Play
                            size={14}
                            className="shrink-0 text-[#47A5C5] fill-[#47A5C5]"
                          />
                        ) : (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleComplete(sub._id);
                            }}
                            className={`h-4 w-4 shrink-0 rounded border flex items-center justify-center transition cursor-pointer ${
                              isCompleted
                                ? "border-[#6E727F] bg-[#6E727F]/30 text-[#DBDDEA]"
                                : "border-[#6E727F] bg-transparent hover:border-[#FFD60A]"
                            }`}
                          >
                            {isCompleted && <Check size={11} strokeWidth={3} />}
                          </button>
                        )}

                        <span className="flex-1 truncate">{sub.title}</span>
                        <Monitor size={13} className="shrink-0 opacity-70" />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
};

export default VideoDetailsSidebar;