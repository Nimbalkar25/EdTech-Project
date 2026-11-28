import React, { useState, useEffect } from "react";
import HeadingSection from "../common/HeadingSection";
import CommonBtn from "../common/CommonBtn";
import OtpInput from "./OtpInput";
import Loader from "../common/Loader";
import { toast } from "react-toastify";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { apiConnector } from "../../utils/apiConnector";
import { endpoints } from "../../utils/api";
import { useNavigate } from "react-router-dom";

const VerifyMail = ({ email, onBack }) => {
  const [otpValue, setOtpValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [verifyCooldown, setVerifyCooldown] = useState(0); // Dynamic verification lockout
  const [rateLimitMsg, setRateLimitMsg] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0); // OTP resend throttle timer

  const navigate = useNavigate();

  // Active countdown timer for verification rate-limit lockout
  useEffect(() => {
    if (verifyCooldown <= 0) {
      setRateLimitMsg("");
      return;
    }

    const timer = setInterval(() => {
      setVerifyCooldown((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [verifyCooldown]);

  // Active countdown timer for Resend button throttle
  useEffect(() => {
    if (resendCooldown <= 0) return;

    const timer = setInterval(() => {
      setResendCooldown((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [resendCooldown]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return mins > 0
      ? `${mins}m ${secs < 10 ? "0" : ""}${secs}s`
      : `${secs}s`;
  };

  const handleVerify = async (e) => {
    if (e) e.preventDefault();

    if (verifyCooldown > 0) {
      toast.warning(`Too many attempts. Please wait ${formatTime(verifyCooldown)} before trying again.`);
      return;
    }

    if (!otpValue || otpValue.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP");
      return;
    }

    try {
      setLoading(true);
      const response = await apiConnector("POST", endpoints.VERIFY_EMAIL_API, {
        email: email?.trim(),
        otp: otpValue.trim(),
      });

      if (response?.data?.success) {
        toast.success(response?.data?.message || "Email verified successfully!");
        navigate("/dashboard");
      } else {
        toast.error(response?.data?.message || "Verification failed");
      }
    } catch (error) {
      console.error("Verification Error:", error);

      if (error?.response?.status === 429) {
        const retrySeconds = error.response?.data?.retryAfter || 60;
        const serverMessage =
          error.response?.data?.message ||
          `Too many verification attempts. Please wait ${formatTime(retrySeconds)} before retrying.`;

        setVerifyCooldown(retrySeconds);
        setRateLimitMsg(serverMessage);
        toast.error(serverMessage, { autoClose: 5000 });
      } else {
        const errorMsg =
          error?.response?.data?.message ||
          "Invalid OTP. Please check the code and try again.";
        toast.error(errorMsg);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0 || verifyCooldown > 0) return;

    try {
      setLoading(true);
      const response = await apiConnector("POST", endpoints.RESEND_OTP_API, {
        email: email?.trim(),
      });

      if (response?.data?.success) {
        toast.success("A new OTP has been sent to your email.");
        setResendCooldown(60);
      } else {
        toast.error(response?.data?.message || "Failed to resend OTP");
      }
    } catch (error) {
      console.error("Resend OTP Error:", error);

      if (error?.response?.status === 429) {
        const retrySeconds = error.response?.data?.retryAfter || 60;
        const limitMsg =
          error.response?.data?.message ||
          `Too many OTP requests. Please wait ${formatTime(retrySeconds)} before trying again.`;

        setResendCooldown(retrySeconds);
        toast.error(limitMsg, { autoClose: 5000 });
      } else {
        toast.error(error?.response?.data?.message || "Failed to resend OTP");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-[calc(100dvh-57px)] md:min-h-[calc(100dvh-111px)] flex items-center justify-center bg-[#000814] px-4 sm:px-6 py-8 sm:py-12 font-['Inter']">
      {loading && <Loader text="Verifying code..." />}

      <form
        onSubmit={handleVerify}
        className="w-full max-w-[420px] mx-auto flex flex-col justify-center gap-5 sm:gap-6"
      >
        <HeadingSection
          title="Verify Email"
          description={`A verification code has been sent to ${
            email || "your email"
          }. Enter the code below.`}
        />

        {/* OTP Boxes */}
        <div className="w-full flex justify-center sm:justify-start">
          <OtpInput length={6} onOtpSubmit={(finalOtp) => setOtpValue(finalOtp)} />
        </div>

        {/* Rate Limit Alert */}
        {verifyCooldown > 0 && (
          <div className="p-3 bg-red-950/60 border border-[#EF476F]/60 rounded-lg text-red-300 text-xs sm:text-[13px] text-center leading-relaxed">
            {rateLimitMsg ||
              `Too many failed attempts. Verification locked for ${formatTime(verifyCooldown)}.`}
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-1">
          <CommonBtn
            type="submit"
            label={
              verifyCooldown > 0
                ? `Wait ${formatTime(verifyCooldown)}`
                : loading
                ? "Verifying..."
                : "Verify and Proceed"
            }
            disabled={loading || verifyCooldown > 0}
          />
        </div>

        {/* Bottom Actions: Back to Sign Up & Resend OTP */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-[13px] sm:text-[14px] text-[#F1F2FF]">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 hover:text-[#FFD60A] transition cursor-pointer bg-transparent border-none p-0"
          >
            <ArrowLeft size={16} /> Back to Sign Up
          </button>

          <button
            type="button"
            onClick={handleResendOtp}
            disabled={resendCooldown > 0 || verifyCooldown > 0 || loading}
            className={`inline-flex items-center gap-1.5 transition bg-transparent border-none p-0 ${
              resendCooldown > 0 || verifyCooldown > 0
                ? "text-[#6E727F] cursor-not-allowed"
                : "text-[#FFD60A] hover:underline cursor-pointer"
            }`}
          >
            <RotateCcw size={15} />
            {resendCooldown > 0
              ? `Resend in ${formatTime(resendCooldown)}`
              : "Resend it"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default VerifyMail;