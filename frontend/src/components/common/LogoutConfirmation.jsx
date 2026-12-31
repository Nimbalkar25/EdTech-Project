import React from "react";
import { LogOut, X } from "lucide-react";

const LogoutConfirmation = ({
  isOpen,
  title = "Are you sure?",
  description = "You will be logged out of your account.",
  confirmText = "Logout",
  cancelText = "Cancel",
  loading = false,
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;

  return (
    <div
      onClick={() => !loading && onCancel?.()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs px-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-xl border border-[#2C333F] bg-[#161D29] p-6 shadow-2xl space-y-5"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#3D2A01] text-[#FFD60A]">
              <LogOut size={20} />
            </div>
            <h3 className="text-lg font-semibold text-[#F1F2FF]">{title}</h3>
          </div>

          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="text-[#838894] hover:text-[#F1F2FF] transition cursor-pointer disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        {/* Description */}
        <p className="text-sm text-[#AFB2BF] leading-relaxed">{description}</p>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-lg bg-[#2C333F] px-4 py-2 text-sm font-medium text-[#C5C7D4] hover:bg-[#373f4e] transition cursor-pointer disabled:opacity-50"
          >
            {cancelText}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="rounded-lg bg-[#FFD60A] px-4 py-2 text-sm font-semibold text-[#000814] hover:bg-[#e6c200] transition cursor-pointer disabled:opacity-50"
          >
            {loading ? "Logging out..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoutConfirmation;