import { ArrowRight } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

const CommonBtn = ({
  label = "Click Me",
  arrow = false,
  onClick,
  linkto,
  type = "button",
  disabled = false,
  bgColor = "bg-[#FFD60A]",
  textColor = "text-[#000814]",
  hoverColor = "hover:bg-[#f5cc00]",
  className = "",
}) => {
  const baseClasses = `group mt-6 w-full inline-flex items-center justify-center gap-2 rounded-lg ${bgColor} py-2.5 sm:py-3 px-5 sm:px-6 text-[14px] sm:text-[15px] font-semibold ${textColor} shadow-[inset_-0.5px_-1.5px_0px_rgba(0,0,0,0.12)] transition-all duration-200 ${hoverColor} active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:pointer-events-none cursor-pointer ${className}`;

  const content = (
    <>
      <span className="whitespace-nowrap">{label}</span>
      {arrow && (
        <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </>
  );

  if (linkto) {
    return (
      <Link to={linkto} onClick={onClick} className={baseClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
    >
      {content}
    </button>
  );
};

export default CommonBtn;