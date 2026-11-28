import React, { useRef, useState } from "react";

const OtpInput = ({ length = 6, onOtpSubmit }) => {
  const [otp, setOtp] = useState(new Array(length).fill(""));
  const inputRefs = useRef([]);

  const handleChange = (index, e) => {
    const value = e.target.value;
    // Handles multi-character SMS autofill pasted into a single box
    const digits = value.replace(/\D/g, "");

    if (digits.length > 1) {
      const newOtp = [...otp];
      digits
        .slice(0, length)
        .split("")
        .forEach((char, i) => {
          newOtp[i] = char;
        });
      setOtp(newOtp);
      onOtpSubmit?.(newOtp.join(""));

      const focusIndex = Math.min(digits.length, length - 1);
      inputRefs.current[focusIndex]?.focus();
      return;
    }

    const digit = digits.slice(-1);
    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);

    // Keep parent state in sync even when digits are cleared
    onOtpSubmit?.(newOtp.join(""));

    if (digit && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < length - 1) {
      e.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);

    if (!pastedData) return;

    const newOtp = [...otp];
    for (let i = 0; i < pastedData.length; i++) {
      newOtp[i] = pastedData[i];
    }
    setOtp(newOtp);
    onOtpSubmit?.(newOtp.join(""));

    const focusIndex = Math.min(pastedData.length, length - 1);
    inputRefs.current[focusIndex]?.focus();
  };

  return (
    <div className="flex w-full items-center justify-between gap-1.5 sm:gap-2.5 md:gap-3">
      {otp.map((data, index) => (
        <input
          key={index}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          aria-label={`OTP digit ${index + 1}`}
          placeholder="-"
          ref={(el) => (inputRefs.current[index] = el)}
          value={data}
          onChange={(e) => handleChange(index, e)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onClick={(e) => e.target.select()}
          onPaste={handlePaste}
          className="aspect-square flex-1 min-w-0 max-w-[52px] rounded-lg focus:placeholder-transparent bg-[#161D29] text-center text-[16px] sm:text-xl font-semibold text-[#F1F2FF] outline-none border border-[#2C333F] focus:border-[#FFD60A] focus:ring-1 focus:ring-[#FFD60A] transition p-0"
        />
      ))}
    </div>
  );
};

export default OtpInput;