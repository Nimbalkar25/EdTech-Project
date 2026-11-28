import React, { useState, useEffect } from "react";
import HeadingSection from "../common/HeadingSection";
import CommonBtn from "../common/CommonBtn";
import Loader from "../common/Loader";
import { ArrowLeft } from "lucide-react";
import { apiConnector } from "../../utils/apiConnector";
import { endpoints } from "../../utils/api";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const ResetPasswordLink = ({ onBack, initialEmail = "" }) => {
  const [formData, setFormData] = useState({
    email: initialEmail || "",
  });
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [rateLimitMsg, setRateLimitMsg] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  // Dynamic 1-second countdown for rate limiting
  useEffect(() => {
    if (cooldown <= 0) {
      setRateLimitMsg("");
      return;
    }

    const timer = setInterval(() => {
      setCooldown((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [cooldown]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return mins > 0
      ? `${mins}m ${secs < 10 ? "0" : ""}${secs}s`
      : `${secs}s`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cooldown > 0) {
      toast.warning(`Please wait ${formatTime(cooldown)} before requesting again.`);
      return;
    }

    if (!formData.email.trim()) {
      toast.error("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);
      const response = await apiConnector(
        "POST",
        endpoints.RESET_PASSWORD_LINK_API,
        { email: formData.email.trim().toLowerCase() }
      );

      if (response?.data?.success) {
        toast.success(response.data.message || "Reset link sent to your email!");
        setEmailSent(true);
      } else {
        toast.error(response?.data?.message || "Failed to send reset link.");
      }
    } catch (error) {
      console.error("Reset Password Link Error:", error);

      if (error?.response?.status === 429) {
        const retrySeconds = error.response?.data?.retryAfter || 600;
        const serverMessage =
          error.response?.data?.message ||
          `Too many reset requests. Please wait ${formatTime(retrySeconds)} before retrying.`;

        setCooldown(retrySeconds);
        setRateLimitMsg(serverMessage);
        toast.error(serverMessage, { autoClose: 5000 });
      } else {
        toast.error(
          error?.response?.data?.message ||
            "Unable to send reset email. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-[calc(100dvh-57px)] md:min-h-[calc(100dvh-111px)] flex items-center justify-center bg-[#000814] px-4 sm:px-6 py-8 sm:py-12 font-['Inter']">
      {loading && <Loader text="Sending reset link..." />}

      <div className="w-full max-w-[420px] mx-auto flex flex-col justify-center gap-5 sm:gap-6">
        <HeadingSection
          title={emailSent ? "Check your email" : "Reset your Password"}
          description={
            emailSent
              ? `We have sent the reset instructions to ${formData.email}. Please check your inbox and spam folder.`
              : "Have no fear. We’ll email you instructions to reset your password. If you don't have access to your email, we can try account recovery."
          }
        />

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-5">
          {!emailSent && (
            <div>
              <label className="block text-[13px] sm:text-[14px] text-[#F1F2FF]">
                Email Address <span className="text-[#EF476F]">*</span>
              </label>
              <input
                type="email"
                name="email"
                required
                placeholder="Enter email address"
                value={formData.email}
                onChange={handleChange}
                disabled={loading || cooldown > 0}
                className="w-full mt-1.5 rounded-lg bg-[#161D29] px-3.5 py-2.5 text-[16px] sm:text-[14px] text-[#F1F2FF] placeholder:text-[#6E727F] outline-none border border-[#2C333F] focus:border-[#FFD60A] focus:ring-1 focus:ring-[#FFD60A] disabled:opacity-60 disabled:cursor-not-allowed transition"
              />
            </div>
          )}

          {/* Dynamic Rate Limit Notice */}
          {cooldown > 0 && (
            <div className="p-3 bg-red-950/60 border border-[#EF476F]/60 rounded-lg text-red-300 text-xs sm:text-[13px] text-center leading-relaxed">
              {rateLimitMsg || `Please wait ${formatTime(cooldown)} before trying again.`}
            </div>
          )}

          <div className="pt-1">
            <CommonBtn
              type="submit"
              label={
                cooldown > 0
                  ? `Wait ${formatTime(cooldown)}`
                  : emailSent
                  ? "Resend Email"
                  : "Reset Password"
              }
              disabled={loading || cooldown > 0}
            />
          </div>
        </form>

        {/* Back to Login */}
        <div>
          {onBack ? (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 text-[13px] sm:text-[14px] text-[#F1F2FF] hover:text-[#FFD60A] transition cursor-pointer bg-transparent border-none p-0"
            >
              <ArrowLeft size={16} /> Back to Login
            </button>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-[13px] sm:text-[14px] text-[#F1F2FF] hover:text-[#FFD60A] transition"
            >
              <ArrowLeft size={16} /> Back to Login
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordLink;