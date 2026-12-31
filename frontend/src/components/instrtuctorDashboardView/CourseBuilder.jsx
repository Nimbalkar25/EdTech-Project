import React, { useState } from "react";
import {
    Plus,
    Pencil,
    Trash2,
    Video,
    ChevronLeft,
    ChevronRight,
    UploadCloud,
    X,
} from "lucide-react";
import { toast } from "react-toastify";
import { apiConnector } from "../../utils/apiConnector";
import { endpoints } from "../../utils/api";
import Loader from "../common/Loader";

// Helper: convert total seconds -> { hh, mm, ss }
const secondsToHMS = (totalSeconds) => {
    const sec = Math.max(0, Number(totalSeconds) || 0);
    const hh = Math.floor(sec / 3600);
    const mm = Math.floor((sec % 3600) / 60);
    const ss = sec % 60;
    return {
        hh: hh > 0 ? String(hh) : "",
        mm: mm > 0 ? String(mm) : "",
        ss: ss > 0 ? String(ss) : "",
    };
};

// Helper: convert { hh, mm, ss } -> total seconds
const hmsToSeconds = (hh, mm, ss) => {
    return (
        (Number(hh) || 0) * 3600 +
        (Number(mm) || 0) * 60 +
        (Number(ss) || 0)
    );
};

const CourseBuilder = ({ course, setCourse, onBack, onNext }) => {
    const [sectionName, setSectionName] = useState("");
    const [editingSectionId, setEditingSectionId] = useState(null);
    const [savingSection, setSavingSection] = useState(false);

    // SubSection modal state
    const [activeSubModal, setActiveSubModal] = useState(null); // { mode: "create"|"edit", sectionId, subSection? }
    const [subForm, setSubForm] = useState({
        title: "",
        description: "",
        hh: "",
        mm: "",
        ss: "",
        videoFile: null,
        videoPreview: "",
    });
    const [savingSub, setSavingSub] = useState(false);

    const refreshCourse = async () => {
        const res = await apiConnector("GET", endpoints.GET_COURSE_BY_ID(course._id));
        if (res?.data?.success) setCourse(res.data.data);
    };

    // Create or Edit Section
    const handleSectionSubmit = async (e) => {
        e.preventDefault();
        if (!sectionName.trim()) return;

        try {
            setSavingSection(true);
            const res = editingSectionId
                ? await apiConnector(
                    "PUT",
                    endpoints.EDIT_SECTION_API(course._id, editingSectionId),
                    { sectionName }
                )
                : await apiConnector(
                    "POST",
                    endpoints.CREATE_SECTION_API(course._id),
                    { sectionName }
                );

            if (!res?.data?.success) throw new Error(res?.data?.message);
            toast.success(editingSectionId ? "Section updated!" : "Section created!");
            setSectionName("");
            setEditingSectionId(null);
            await refreshCourse();
        } catch (error) {
            toast.error(error?.response?.data?.message || error.message);
        } finally {
            setSavingSection(false);
        }
    };

    const handleDeleteSection = async (sectionId) => {
        try {
            const res = await apiConnector("DELETE", endpoints.DELETE_SECTION_API(sectionId));
            if (!res?.data?.success) throw new Error(res?.data?.message);
            toast.success("Section deleted!");
            await refreshCourse();
        } catch (error) {
            toast.error(error?.response?.data?.message || error.message);
        }
    };

    const openCreateSubModal = (sectionId) => {
        setSubForm({
            title: "",
            description: "",
            hh: "",
            mm: "",
            ss: "",
            videoFile: null,
            videoPreview: "",
        });
        setActiveSubModal({ mode: "create", sectionId });
    };

    const openEditSubModal = (sectionId, subSection) => {
        const { hh, mm, ss } = secondsToHMS(subSection.timeDuration);
        setSubForm({
            title: subSection.title || "",
            description: subSection.description || "",
            hh,
            mm,
            ss,
            videoFile: null,
            videoPreview: subSection?.videoUrl?.url || "",
        });
        setActiveSubModal({ mode: "edit", sectionId, subSection });
    };

    const handleVideoChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (!file.type.startsWith("video/")) {
            toast.error("Please select a valid video file.");
            return;
        }
        setSubForm((p) => ({
            ...p,
            videoFile: file,
            videoPreview: URL.createObjectURL(file),
        }));
    };

    // Create or Edit SubSection (Video Lecture)
    const handleSubSubmit = async (e) => {
        e.preventDefault();
        if (activeSubModal.mode === "create" && !subForm.videoFile) {
            toast.error("Please select a lecture video");
            return;
        }

        const totalDurationSeconds = hmsToSeconds(subForm.hh, subForm.mm, subForm.ss);

        const payload = new FormData();
        payload.append("title", subForm.title);
        payload.append("description", subForm.description);
        payload.append("timeDuration", totalDurationSeconds);
        if (subForm.videoFile) {
            payload.append("videoUrl", subForm.videoFile); // matches upload.single("videoUrl")
        }

        try {
            setSavingSub(true);
            const res =
                activeSubModal.mode === "edit"
                    ? await apiConnector(
                        "PUT",
                        endpoints.EDIT_SUBSECTION_API(course._id, activeSubModal.subSection._id),
                        payload
                    )
                    : await apiConnector(
                        "POST",
                        endpoints.CREATE_SUBSECTION_API(activeSubModal.sectionId),
                        payload
                    );

            if (!res?.data?.success) throw new Error(res?.data?.message);
            toast.success(
                activeSubModal.mode === "edit" ? "Lecture updated!" : "Lecture added!"
            );
            setActiveSubModal(null);
            await refreshCourse();
        } catch (error) {
            toast.error(error?.response?.data?.message || error.message);
        } finally {
            setSavingSub(false);
        }
    };

    if (savingSection) return <Loader text="Saving Section..." />;
    if (savingSub) return <Loader text="Uploading Lecture..." />;

    const inputClass =
        "w-full rounded-lg bg-[#2C333F] px-3.5 py-2.5 text-sm text-[#F1F2FF] placeholder:text-[#838894] border border-transparent focus:border-[#FFD60A] outline-none";

    return (
        <div className="space-y-6 rounded-lg border border-[#2C333F] bg-[#161D29] p-6">
            <h2 className="text-lg font-semibold text-[#F1F2FF]">Course Builder</h2>

            {/* Add / Edit Section Form */}
            <form onSubmit={handleSectionSubmit} className="space-y-3">
                <input
                    type="text"
                    value={sectionName}
                    onChange={(e) => setSectionName(e.target.value)}
                    placeholder="Add a section to build your course"
                    className={inputClass}
                />
                <div className="flex items-center gap-3">
                    <button
                        type="submit"
                        disabled={savingSection}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#FFD60A] px-4 py-2 text-xs font-semibold text-[#FFD60A] hover:bg-[#FFD60A] hover:text-[#000814] transition cursor-pointer"
                    >
                        <Plus size={14} />
                        {editingSectionId ? "Update Section" : "Create Section"}
                    </button>
                    {editingSectionId && (
                        <button
                            type="button"
                            onClick={() => {
                                setEditingSectionId(null);
                                setSectionName("");
                            }}
                            className="text-xs text-[#838894] hover:text-[#F1F2FF] underline cursor-pointer"
                        >
                            Cancel Edit
                        </button>
                    )}
                </div>
            </form>

            {/* Sections List */}
            <div className="space-y-3">
                {(course?.courseSection || []).map((section, idx) => (
                    <div
                        key={section._id || section || idx}
                        className="rounded-lg border border-[#424854] bg-[#2C333F] p-4 space-y-3"
                    >
                        <div className="flex items-center justify-between border-b border-[#424854] pb-2">
                            <p className="font-semibold text-sm text-[#F1F2FF]">
                                {section.sectionName}
                            </p>
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setEditingSectionId(section._id);
                                        setSectionName(section.sectionName);
                                    }}
                                    className="p-1 text-[#838894] hover:text-[#FFD60A] cursor-pointer"
                                >
                                    <Pencil size={15} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleDeleteSection(section._id)}
                                    className="p-1 text-[#838894] hover:text-[#EF476F] cursor-pointer"
                                >
                                    <Trash2 size={15} />
                                </button>
                            </div>
                        </div>

                        {/* SubSections (Lectures) */}
                        <div className="space-y-2 pl-2">
                            {(section.subSections || []).map((sub,subIdx) => (
                                <div
                                    key={sub._id || sub || subIdx}
                                    className="flex items-center justify-between rounded-md bg-[#161D29] px-3 py-2 text-xs text-[#DBDDEA]"
                                >
                                    <div className="flex items-center gap-2">
                                        <Video size={14} className="text-[#FFD60A]" />
                                        <span>{sub.title}</span>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => openEditSubModal(section._id, sub)}
                                        className="p-1 text-[#838894] hover:text-[#FFD60A] cursor-pointer"
                                    >
                                        <Pencil size={14} />
                                    </button>
                                </div>
                            ))}

                            <button
                                type="button"
                                onClick={() => openCreateSubModal(section._id)}
                                className="inline-flex items-center gap-1 text-xs font-medium text-[#FFD60A] hover:underline pt-1 cursor-pointer"
                            >
                                <Plus size={14} /> Add Lecture
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-end gap-3 pt-2">
                <button
                    type="button"
                    onClick={onBack}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#2C333F] px-4 py-2 text-sm text-[#F1F2FF] hover:bg-[#424854] cursor-pointer"
                >
                    <ChevronLeft size={16} /> Back
                </button>
                <button
                    type="button"
                    onClick={() => {
                        if (!course?.courseSection?.length) {
                            toast.error("Add at least one section before proceeding.");
                            return;
                        }
                        onNext();
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#FFD60A] px-5 py-2 text-sm font-semibold text-[#000814] hover:bg-[#e6c200] cursor-pointer"
                >
                    Next <ChevronRight size={16} />
                </button>
            </div>

            {/* SubSection Create / Edit Modal */}
            {activeSubModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#000814]/80 backdrop-blur-xs p-4">
                    <div className="w-full max-w-[540px] max-h-[90vh] overflow-y-auto no-scrollbar rounded-lg border border-[#424854] bg-[#161D29]">                        {/* Modal Header */}
                        <div className="flex items-center justify-between border-b border-[#424854] bg-[#2C333F] px-6 py-4">
                            <h3 className="text-lg font-semibold text-[#F1F2FF]">
                                {activeSubModal.mode === "edit"
                                    ? "Editing Lecture"
                                    : "Adding Lecture"}
                            </h3>
                            <button
                                type="button"
                                onClick={() => setActiveSubModal(null)}
                                className="text-[#C5C7D4] hover:text-[#F1F2FF] cursor-pointer"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Modal Form */}
                        <form onSubmit={handleSubSubmit} className="space-y-5 p-6">
                            {/* Lecture Video Upload */}
                            <div>
                                <label className="mb-1.5 block text-xs text-[#F1F2FF]">
                                    Lecture Video <span className="text-[#EF476F]">*</span>
                                </label>

                                {subForm.videoPreview ? (
                                    <div className="rounded-lg border border-[#424854] bg-[#2C333F] p-3">
                                        <video
                                            src={subForm.videoPreview}
                                            controls
                                            className="w-full aspect-video rounded-md bg-black object-cover"
                                        />
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setSubForm((p) => ({
                                                    ...p,
                                                    videoFile: null,
                                                    videoPreview: "",
                                                }))
                                            }
                                            className="mt-2 inline-flex items-center gap-1 text-xs text-[#EF476F] hover:underline cursor-pointer"
                                        >
                                            <X size={14} /> Cancel / Change Video
                                        </button>
                                    </div>
                                ) : (
                                    <label className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[#424854] bg-[#2C333F] px-4 py-10 text-center cursor-pointer hover:border-[#FFD60A] transition">
                                        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#161D29] text-[#FFD60A]">
                                            <UploadCloud size={22} />
                                        </div>
                                        <p className="text-xs text-[#999DAA]">
                                            Drag and drop a video, or{" "}
                                            <span className="font-semibold text-[#FFD60A]">
                                                Browse
                                            </span>
                                        </p>
                                        <p className="mt-1 text-[11px] text-[#838894]">
                                            Max 100 MB for videos
                                        </p>
                                        <div className="mt-4 flex flex-wrap justify-center gap-6 text-[11px] font-medium text-[#6E727F]">
                                            <span>• Aspect ratio 16:9</span>
                                            <span>• Recommended size 1024×576</span>
                                        </div>
                                        <input
                                            type="file"
                                            accept="video/*"
                                            onChange={handleVideoChange}
                                            className="hidden"
                                        />
                                    </label>
                                )}
                            </div>

                            {/* Lecture Title */}
                            <div>
                                <label className="mb-1.5 block text-xs text-[#F1F2FF]">
                                    Lecture Title <span className="text-[#EF476F]">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Enter Lecture Title"
                                    value={subForm.title}
                                    onChange={(e) =>
                                        setSubForm((p) => ({ ...p, title: e.target.value }))
                                    }
                                    className={inputClass}
                                />
                            </div>

                            {/* Video Playback Time (HH / MM / SS) */}
                            <div>
                                <label className="mb-1.5 block text-xs text-[#F1F2FF]">
                                    Video Playback Time <span className="text-[#EF476F]">*</span>
                                </label>
                                <div className="grid grid-cols-3 gap-3">
                                    <div>
                                        <input
                                            type="number"
                                            min="0"
                                            placeholder="HH"
                                            value={subForm.hh}
                                            onChange={(e) =>
                                                setSubForm((p) => ({ ...p, hh: e.target.value }))
                                            }
                                            className={inputClass}
                                        />
                                        <span className="mt-1 block text-[10px] text-[#838894]">
                                            HH
                                        </span>
                                    </div>
                                    <div>
                                        <input
                                            type="number"
                                            min="0"
                                            max="59"
                                            placeholder="MM"
                                            value={subForm.mm}
                                            onChange={(e) =>
                                                setSubForm((p) => ({ ...p, mm: e.target.value }))
                                            }
                                            className={inputClass}
                                        />
                                        <span className="mt-1 block text-[10px] text-[#838894]">
                                            MM
                                        </span>
                                    </div>
                                    <div>
                                        <input
                                            type="number"
                                            min="0"
                                            max="59"
                                            placeholder="SS"
                                            value={subForm.ss}
                                            onChange={(e) =>
                                                setSubForm((p) => ({ ...p, ss: e.target.value }))
                                            }
                                            className={inputClass}
                                        />
                                        <span className="mt-1 block text-[10px] text-[#838894]">
                                            SS
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Lecture Description */}
                            <div>
                                <label className="mb-1.5 block text-xs text-[#F1F2FF]">
                                    Lecture Description <span className="text-[#EF476F]">*</span>
                                </label>
                                <textarea
                                    rows={3}
                                    required
                                    placeholder="Enter Lecture Description"
                                    value={subForm.description}
                                    onChange={(e) =>
                                        setSubForm((p) => ({ ...p, description: e.target.value }))
                                    }
                                    className={inputClass}
                                />
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setActiveSubModal(null)}
                                    className="rounded-lg border border-[#424854] bg-[#2C333F] px-5 py-2.5 text-sm font-medium text-[#F1F2FF] hover:bg-[#424854] transition cursor-pointer"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={savingSub}
                                    className="rounded-lg bg-[#FFD60A] px-5 py-2.5 text-sm font-semibold text-[#000814] hover:bg-[#e6c200] transition cursor-pointer disabled:opacity-60"
                                >
                                    {activeSubModal.mode === "edit" ? "Save Edits" : "Save Lecture"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CourseBuilder;