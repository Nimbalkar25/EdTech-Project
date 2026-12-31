import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { toast } from "react-toastify";
import { apiConnector } from "../../utils/apiConnector";
import { endpoints } from "../../utils/api";

const PublishCourse = ({ course, onBack }) => {
  const navigate = useNavigate();
  const [makePublic, setMakePublic] = useState(course?.status === "Published");
  const [publishing, setPublishing] = useState(false);

  const updateStatus = async (targetStatus) => {
    if (course?.status === targetStatus) {
      toast.info(
        targetStatus === "Published"
          ? "Course is already published."
          : "Course is already saved as draft."
      );
      navigate("/dashboard/my-courses");
      return;
    }

    try {
      setPublishing(true);
      const res = await apiConnector(
        "POST",
        endpoints.UPDATE_COURSE_STATUS_API(course._id),
        { status: targetStatus }
      );

      if (!res?.data?.success) {
        throw new Error(res?.data?.message || "Failed to update course status");
      }

      toast.success(
        targetStatus === "Published"
          ? "Course published successfully!"
          : "Course moved to draft!"
      );
      navigate("/dashboard/my-courses");
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setPublishing(false);
    }
  };

  const handleSaveAsDraft = () => {
    setMakePublic(false);
    updateStatus("Draft");
  };

  const handleSaveAndPublish = () => {
    if (!makePublic) {
      toast.error('Please check "Make this Course Public" to publish.');
      return;
    }
    updateStatus("Published");
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Publish Settings Card */}
      <div className="space-y-5 sm:space-y-6 rounded-lg border border-[#2C333F] bg-[#161D29] p-4 sm:p-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-[#F1F2FF]">
          Publish Settings
        </h2>

        <label className="inline-flex items-center gap-3 cursor-pointer text-sm text-[#838894]">
          <input
            type="checkbox"
            checked={makePublic}
            onChange={(e) => setMakePublic(e.target.checked)}
            className="h-4 w-4 shrink-0 cursor-pointer rounded border border-[#585D69] bg-transparent accent-[#FFD60A]"
          />
          <span className={makePublic ? "text-[#F1F2FF]" : "text-[#838894]"}>
            Make this Course Public
          </span>
        </label>
      </div>

      {/* Bottom Action Bar (Stacks on mobile, splits left/right on sm+) */}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <button
          type="button"
          onClick={onBack}
          disabled={publishing}
          className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-lg border border-[#2C333F] bg-[#161D29] px-5 py-2.5 text-sm font-medium text-[#C5C7D4] hover:bg-[#2C333F] transition cursor-pointer disabled:opacity-60"
        >
          <ChevronLeft size={16} />
          <span>Back</span>
        </button>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            type="button"
            onClick={handleSaveAsDraft}
            disabled={publishing}
            className="w-full sm:w-auto rounded-lg border border-[#2C333F] bg-[#161D29] px-5 py-2.5 text-sm font-medium text-[#F1F2FF] hover:bg-[#2C333F] transition cursor-pointer disabled:opacity-60"
          >
            {publishing ? "Saving..." : "Save as a Draft"}
          </button>

          <button
            type="button"
            onClick={handleSaveAndPublish}
            disabled={publishing}
            className="w-full sm:w-auto rounded-lg bg-[#FFD60A] px-5 py-2.5 text-sm font-semibold text-[#000814] hover:bg-[#e6c200] transition cursor-pointer disabled:opacity-60"
          >
            {publishing ? "Publishing..." : "Save and Publish"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PublishCourse;