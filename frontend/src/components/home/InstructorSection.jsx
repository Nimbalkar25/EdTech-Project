import React from 'react';
import CommonBtn from '../common/CommonBtn';
import instructorImg from '../../assets/instructor.jpg';

const InstructorSection = () => {
  return (
    <section className="bg-[#000814] py-12 sm:py-16 px-4 sm:px-8 lg:px-6">
      <div className="max-w-[1150px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-10 sm:gap-12 lg:gap-16">
        
        {/* Left Column: Responsive Image + Top-Left White Offset Shadow */}
        <div className="w-full lg:w-[48%] flex justify-center pt-2.5 pl-2.5 sm:pt-4 sm:pl-4">
          <img
            src={instructorImg}
            alt="Become an instructor"
            className="w-full max-w-[460px] h-[280px] sm:h-[380px] lg:h-[420px] object-cover object-[0%_70%] shadow-[-10px_-10px_0px_0px_#FFFFFF] sm:shadow-[-16px_-16px_0px_0px_#FFFFFF]"
          />
        </div>

        {/* Right Column: Heading, Subtext, and CTA */}
        <div className="w-full lg:w-[45%] flex flex-col items-start gap-3.5 sm:gap-4">
          <h2 className="text-[28px] sm:text-4xl font-bold text-[#F1F2FF] leading-tight">
            Become an{' '}
            <br className="hidden sm:block" />
            <span className="bg-[linear-gradient(118.19deg,#1FA2FF_-3.62%,#12D8FA_50.44%,#A6FFCB_104.51%)] bg-clip-text text-transparent font-bold">
              instructor
            </span>
          </h2>

          <p className="text-[#838894] text-[14px] sm:text-[16px] font-medium leading-relaxed max-w-[460px]">
            Instructors from around the world teach millions of students on
            Pratik. We provide the tools and skills to teach what you love.
          </p>

          <div className="mt-2 sm:mt-4">
            <CommonBtn
              label="Start Teaching Today"
              arrow={true}
              textColor="text-[#000814]"
              hoverColor="hover:bg-[#FFD60A]"
              className="group flex items-center justify-center gap-2 !mt-0 !w-fit rounded-lg active:shadow-none cursor-pointer !shadow-[2px_2px_0px_0px_rgba(255,255,255,0.51)] !px-5 sm:!px-6 !py-2.5 sm:!py-3 text-[14px] sm:text-[15px] font-semibold transition-all duration-200 hover:scale-95"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default InstructorSection;