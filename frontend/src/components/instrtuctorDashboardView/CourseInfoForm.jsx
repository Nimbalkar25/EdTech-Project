import React, { useEffect, useState } from "react";
import { UploadCloud, X, ArrowRight } from "lucide-react";
import { toast } from "react-toastify";
import { apiConnector } from "../../utils/apiConnector";
import { endpoints } from "../../utils/api";
import Loader from "../common/Loader";

const CourseInfoForm = ({ course, isEditMode, onSuccess }) => {
    const [formData, setFormData] = useState({
        courseTitle: "",
        courseShortDescription: "",
        price: "",
        category: "",
        benefitsOfCourse: "",
        tags: "",
        requirements: "",
    });

    const [thumbnailFile, setThumbnailFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState("");
    const [submitting, setSubmitting] = useState(false);

    // Pre-fill form when editing or coming back from Step 2
    useEffect(() => {
        if (!course) return;
        setFormData({
            courseTitle: course.courseTitle || "",
            courseShortDescription: course.courseShortDescription || "",
            price: course.price ?? "",
            category: course.category || "",
            benefitsOfCourse: course.benefitsOfCourse || "",
            tags: Array.isArray(course.tags) ? course.tags.join(", ") : "",
            requirements: Array.isArray(course.requirements)
                ? course.requirements.join(", ")
                : "",
        });
        if (course?.courseThumbnail?.url) {
            setPreviewUrl(course.courseThumbnail.url);
        }
    }, [course]);

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) {
            toast.error("Please select a valid image file (16:9 ratio, min 1024×576)");
            return;
        }
        setThumbnailFile(file);
        setPreviewUrl(URL.createObjectURL(file));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();


        if (!isEditMode && !thumbnailFile) {
            toast.error("Course thumbnail is required");
            return;
        }

        const payload = new FormData();
        payload.append("courseTitle", formData.courseTitle);
        payload.append("courseShortDescription", formData.courseShortDescription);
        payload.append("price", formData.price);
        payload.append("category", formData.category);
        payload.append("benefitsOfCourse", formData.benefitsOfCourse);

        // Split comma-separated tags & requirements
        formData.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
            .forEach((tag) => payload.append("tags", tag));

        formData.requirements
            .split(",")
            .map((r) => r.trim())
            .filter(Boolean)
            .forEach((req) => payload.append("requirements", req));

        // Must match upload.single("courseThumbnail") on the backend
        if (thumbnailFile) {
            payload.append("courseThumbnail", thumbnailFile);
        }

        try {
            setSubmitting(true);
            const res = isEditMode
                ? await apiConnector("PUT", endpoints.EDIT_COURSE_API(course._id), payload)
                : await apiConnector("POST", endpoints.CREATE_COURSE_API, payload);

            if (!res?.data?.success) {
                throw new Error(res?.data?.message || "Failed to save course");
            }

            toast.success(isEditMode ? "Course updated!" : "Course created!");
            onSuccess(res.data.data);
        } catch (error) {
            toast.error(error?.response?.data?.message || error.message);
        } finally {
            setSubmitting(false);
        }
    };

    const inputClass =
        "w-full rounded-lg bg-[#2C333F] px-3.5 py-2.5 text-sm text-[#F1F2FF] placeholder:text-[#6E727F] border border-transparent focus:border-[#FFD60A] outline-none";

    if (submitting) return <Loader text="Submitting Course Details..." />;
    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-lg border border-[#2C333F] bg-[#161D29] p-6"
        >
            <div>
                <label className="block text-xs text-[#F1F2FF] mb-1.5">
                    Course Title <span className="text-[#EF476F]">*</span>
                </label>
                <input
                    type="text"
                    name="courseTitle"
                    required
                    value={formData.courseTitle}
                    onChange={handleChange}
                    placeholder="Enter Course Title"
                    className={inputClass}
                />
            </div>

            <div>
                <label className="block text-xs text-[#F1F2FF] mb-1.5">
                    Course Short Description <span className="text-[#EF476F]">*</span>
                </label>
                <textarea
                    name="courseShortDescription"
                    rows={3}
                    required
                    value={formData.courseShortDescription}
                    onChange={handleChange}
                    placeholder="Enter Description"
                    className={inputClass}
                />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label className="block text-xs text-[#F1F2FF] mb-1.5">
                        Price (₹) <span className="text-[#EF476F]">*</span>
                    </label>
                    <input
                        type="number"
                        name="price"
                        min="0"
                        required
                        value={formData.price}
                        onChange={handleChange}
                        placeholder="Enter Price"
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className="block text-xs text-[#F1F2FF] mb-1.5">
                        Category <span className="text-[#EF476F]">*</span>
                    </label>
                    <input
                        type="text"
                        name="category"
                        required
                        value={formData.category}
                        onChange={handleChange}
                        placeholder="e.g. Web Development"
                        className={inputClass}
                    />
                </div>
            </div>

            <div>
                <label className="block text-xs text-[#F1F2FF] mb-1.5">
                    Tags (comma separated)
                </label>
                <input
                    type="text"
                    name="tags"
                    value={formData.tags}
                    onChange={handleChange}
                    placeholder="react, nodejs, mern"
                    className={inputClass}
                />
            </div>

            {/* Thumbnail Upload Box */}
            <div>
                <label className="block text-xs text-[#F1F2FF] mb-1.5">
                    Course Thumbnail <span className="text-[#EF476F]">*</span>
                </label>

                {previewUrl ? (
                    <div className="relative rounded-lg border border-[#424854] bg-[#2C333F] p-3">
                        <img
                            src={previewUrl}
                            alt="Thumbnail preview"
                            className="w-full aspect-video rounded-md object-cover"
                        />
                        <button
                            type="button"
                            onClick={() => {
                                setThumbnailFile(null);
                                setPreviewUrl("");
                            }}
                            className="mt-2 inline-flex items-center gap-1 text-xs text-[#EF476F] hover:underline cursor-pointer"
                        >
                            <X size={14} /> Remove image
                        </button>
                    </div>
                ) : (
                    <label className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[#424854] bg-[#2C333F] py-10 px-4 text-center cursor-pointer hover:border-[#FFD60A] transition">
                        <div className="w-11 h-11 rounded-full bg-[#161D29] flex items-center justify-center text-[#FFD60A] mb-3">
                            <UploadCloud size={22} />
                        </div>
                        <p className="text-xs text-[#999DAA]">
                            Click to <span className="text-[#FFD60A] font-medium">Browse</span> an image
                        </p>
                        <p className="text-[11px] text-[#6E727F] mt-1">
                            Aspect ratio 16:9 • Recommended 1024×576 • Max 6 MB
                        </p>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="hidden"
                        />
                    </label>
                )}
            </div>

            <div>
                <label className="block text-xs text-[#F1F2FF] mb-1.5">
                    Benefits of the course <span className="text-[#EF476F]">*</span>
                </label>
                <textarea
                    name="benefitsOfCourse"
                    rows={3}
                    required
                    value={formData.benefitsOfCourse}
                    onChange={handleChange}
                    placeholder="Enter benefits of the course"
                    className={inputClass}
                />
            </div>

            <div>
                <label className="block text-xs text-[#F1F2FF] mb-1.5">
                    Requirements (comma separated)
                </label>
                <input
                    type="text"
                    name="requirements"
                    value={formData.requirements}
                    onChange={handleChange}
                    placeholder="Basic JavaScript, Laptop"
                    className={inputClass}
                />
            </div>

            <div className="flex justify-end pt-2">
                <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#FFD60A] px-5 py-2.5 text-sm font-semibold text-[#000814] hover:bg-[#e6c200] transition cursor-pointer disabled:opacity-60"
                >
                    <span>{submitting ? "Saving..." : isEditMode ? "Save & Next" : "Next"}</span>
                    <ArrowRight size={16} />
                </button>
            </div>
        </form>
    );
};

export default CourseInfoForm;