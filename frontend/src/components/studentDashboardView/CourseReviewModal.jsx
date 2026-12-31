import React, { useState } from "react";
import { Star, X } from "lucide-react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { apiConnector } from "../../utils/apiConnector";
import { endpoints } from "../../utils/api";

const CourseReviewModal = ({ courseId, onClose }) => {
  const { user } = useSelector((state) => state.auth);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [review, setReview] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fullName =
    user?.displayName ||
    `${user?.firstName || ""} ${user?.lastName || ""}`.trim() ||
    "Student";
  const avatar =
    user?.avatar?.url ||
    `https://api.dicebear.com/5.x/initials/svg?seed=${encodeURIComponent(fullName)}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) {
      toast.error("Please select a star rating.");
      return;
    }
    if (!review.trim()) {
      toast.error("Please share your experience.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await apiConnector("POST", endpoints.ADD_REVIEW, {
        courseId,
        rating,
        review: review.trim(),
      });

      if (!res?.data?.success) {
        throw new Error(res?.data?.message || "Failed to submit review");
      }

      toast.success("Review submitted! Thank you for your feedback.");
      onClose();
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#000814]/80 backdrop-blur-xs p-4">
      <div className="w-full max-w-[540px] overflow-hidden rounded-lg border border-[#424854] bg-[#161D29]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#424854] bg-[#2C333F] px-6 py-4">
          <h3 className="text-base font-semibold text-[#F1F2FF]">Add Review</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-[#C5C7D4] hover:text-[#F1F2FF] cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="space-y-6 p-6">
          {/* User Info */}
          <div className="flex items-center justify-center gap-3">
            <img
              src={avatar}
              alt={fullName}
              className="h-11 w-11 rounded-full object-cover border border-[#424854]"
            />
            <div>
              <p className="text-sm font-semibold text-[#F1F2FF]">{fullName}</p>
              <p className="text-xs text-[#838894]">Posting Publicly</p>
            </div>
          </div>

          {/* 5-Star Rating */}
          <div className="flex items-center justify-center gap-1.5">
            {[1, 2, 3, 4, 5].map((star) => {
              const active = star <= (hoverRating || rating);
              return (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                  className="p-0.5 cursor-pointer transition-transform hover:scale-110"
                >
                  <Star
                    size={22}
                    className={
                      active
                        ? "fill-[#FFD60A] text-[#FFD60A]"
                        : "text-[#6E727F]"
                    }
                  />
                </button>
              );
            })}
          </div>

          {/* Experience Textarea */}
          <div>
            <label className="mb-1.5 block text-xs text-[#F1F2FF]">
              Add Your Experience <span className="text-[#EF476F]">*</span>
            </label>
            <textarea
              rows={4}
              required
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="Share details of your own experience for this course"
              className="w-full rounded-lg bg-[#2C333F] px-3.5 py-2.5 text-sm text-[#F1F2FF] placeholder:text-[#838894] border border-transparent focus:border-[#FFD60A] outline-none"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="rounded-lg border border-[#424854] bg-[#2C333F] px-5 py-2 text-sm font-medium text-[#F1F2FF] hover:bg-[#424854] transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-[#FFD60A] px-5 py-2 text-sm font-semibold text-[#000814] hover:bg-[#e6c200] transition cursor-pointer disabled:opacity-60"
            >
              {submitting ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CourseReviewModal;