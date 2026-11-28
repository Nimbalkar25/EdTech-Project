import React from "react";
import CommonBtn from "../common/CommonBtn";
import LearningCard from "./LearningCard";
import bgPattern from "../../assets/pattern.png";

const LearningSection = () => {
  return (
    <section className="pt-14 sm:pt-20 pb-16 sm:pb-[5.5rem] relative bg-[#000814] z-0">
      {/* 1. Heading */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 lg:px-6 flex items-center justify-center text-center">
        <div className="font-bold text-[26px] sm:text-4xl flex flex-col items-center gap-2 leading-tight">
          <h2 className="text-[#F1F2FF]">
            Unlock the{" "}
            <span className="bg-[linear-gradient(118.19deg,#1FA2FF_-3.62%,#12D8FA_50.44%,#A6FFCB_104.51%)] bg-clip-text text-transparent font-bold">
              Power of Code
            </span>
          </h2>
          <p className="text-[#838894] text-[14px] sm:text-[1rem] font-normal">
            Learn to Build Anything You Can Imagine
          </p>
        </div>
      </div>

      {/* 2. Cards (z-10 so they sit ON TOP of the white pattern box) */}
      <div className="relative z-10 max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-6 sm:gap-8 lg:gap-9 px-4 sm:px-8 lg:px-6 pt-8 sm:pt-12">
        <LearningCard
          title="Learn HTML"
          description="This course covers the basic concepts of HTML including creating and structuring web pages, adding text, links, images, and more."
          isActive={true}
          css="bg-white text-[#000814] shadow-[8px_8px_0px_0px_#FFD60A] sm:shadow-[12px_12px_0px_0px_#FFD60A]"
        />

        <LearningCard
          title="Learn CSS"
          description="This course explores advanced topics in HTML5 and CSS3, including animations, transitions, and layout techniques"
          css="bg-[#161D29] text-[#F1F2FF]"
        />

        <LearningCard
          title="Responsive Web Design"
          description="This course teaches responsive web design techniques, allowing web pages to adapt to different devices and screen sizes"
          css="bg-[#2C333F] text-[#F1F2FF]"
        />
      </div>

      {/* 3. White Grid Pattern Background (Anchored to bottom) */}
      <div
        className="bg-[#F9F9F9] w-full h-[380px] sm:h-[350px] lg:h-[310px] absolute bottom-0 left-0 z-0 bg-repeat"
        style={{
          backgroundImage: `url(${bgPattern})`,
          backgroundSize: "auto",
        }}
      />

      {/* 4. Buttons (z-10 so they sit ON TOP of the white pattern box) */}
      <div className="relative z-10 mt-10 sm:mt-14 px-4 flex flex-wrap items-center justify-center gap-3.5 sm:gap-6 mx-auto">
        <CommonBtn
          label="Explore Full Catalog"
          arrow={true}
          textColor="text-[#000814]"
          hoverColor="hover:bg-[#FFD60A]"
          className="group flex items-center justify-center gap-2 !mt-0 !w-fit rounded-lg active:shadow-none cursor-pointer !shadow-[2px_2px_0px_0px_rgba(0,0,0,0.2)] !px-5 sm:!px-6 !py-2.5 sm:!py-3 text-[14px] sm:text-[15px] font-semibold transition-all duration-200 hover:scale-95"
        />

        <CommonBtn
          label="Learn More"
          bgColor="bg-[#161D29]"
          textColor="text-[#F1F2FF]"
          hoverColor="hover:bg-[#161D29]"
          className="group flex items-center justify-center gap-2 !mt-0 !w-fit rounded-lg active:shadow-none cursor-pointer !shadow-[2px_2px_0px_0px_rgba(255,255,255,0.18)] !px-5 sm:!px-6 !py-2.5 sm:!py-3 text-[14px] sm:text-[15px] font-semibold transition-all duration-200 hover:scale-95"
        />
      </div>
    </section>
  );
};

export default LearningSection;