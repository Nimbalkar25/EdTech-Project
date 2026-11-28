import { ArrowRight } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';
import heroVideo from '../../assets/heroSection_video.mp4';
import CommonBtn from '../common/CommonBtn';

const HeroSection = () => {
  return (
    <section className='font-["Inter"] w-full max-w-[1200px] mx-auto px-4 sm:px-8 lg:px-6'>
      {/* Top Content */}
      <div className="flex w-full flex-col items-center mt-8 sm:mt-12 lg:mt-16 gap-3.5 sm:gap-4">
        {/* Become an Instructor Pill */}
        <Link
          to="/signup"
          className="group flex mb-2 sm:mb-3 rounded-full p-1 bg-[#161D29] text-[#999DAA] font-medium text-[13px] sm:text-[14px] shadow-[inset_0px_-1px_0px_0px_rgba(255,255,255,0.18)] hover:scale-95 transition-all duration-200"
        >
          <div className="flex items-center gap-2 rounded-full px-4 sm:px-6 py-1.5 group-hover:bg-[#000814] transition-all duration-200">
            <span>Become an Instructor</span>
            <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
          </div>
        </Link>

        {/* Hero Heading */}
        <h1 className="text-[28px] sm:text-[34px] lg:text-[38px] leading-tight font-semibold text-white text-center max-w-[900px]">
          Empower Your Future with{' '}
          <span className="bg-[linear-gradient(118.19deg,#1FA2FF_-3.62%,#12D8FA_50.44%,#A6FFCB_104.51%)] bg-clip-text text-transparent">
            Coding Skills
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-[#838894] font-medium text-[14px] sm:text-[16px] leading-relaxed text-center max-w-[820px]">
          With our online coding courses, you can learn at your own pace, from anywhere in the world, and get access to a wealth of resources, including hands-on projects, quizzes, and personalized feedback from instructors.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-6 mt-2 sm:mt-3">
          {/* Learn More */}
          <CommonBtn
            label="Learn More"
            bgColor="bg-[#FFD60A]"
            textColor="text-black"
            hoverColor="hover:bg-[#FFD60A]"
            className="!mt-0 !w-fit !py-2.5 sm:!py-3 !px-5 sm:!px-6 text-[14px] sm:text-[15px] shadow-[2px_2px_0px_0px_rgba(255,255,255,0.51)] hover:scale-95 active:scale-95 transition-all duration-200"
          />

          {/* Book a Demo */}
          <CommonBtn
            label="Book a Demo"
            bgColor="bg-[#161D29]"
            textColor="text-[#F1F2FF]"
            hoverColor="hover:bg-[#161D29]"
            className="!mt-0 !w-fit !py-2.5 sm:!py-3 !px-5 sm:!px-6 text-[14px] sm:text-[15px] shadow-[2px_2px_0px_0px_rgba(255,255,255,0.18)] hover:scale-95 active:scale-95 transition-all duration-200"
          />
        </div>
      </div>

      {/* Video Section with Blue Ambient Glow + Responsive White Offset Shadow */}
      <div className="relative w-full my-10 sm:my-14 lg:my-16 flex flex-col items-center max-w-[1035px] mx-auto pr-2.5 sm:pr-4 lg:pr-5">
        {/* Blue Ambient Glow */}
        <div
          className="w-[75%] sm:w-[60%] h-24 sm:h-40 -mb-14 sm:-mb-24 rounded-full bg-[radial-gradient(ellipse_at_center,#1FA2FF_0%,#12D8FA_40%,transparent_75%)] blur-[50px] sm:blur-[70px] opacity-60 pointer-events-none"
        />

        {/* Video Container */}
        <div className="relative z-10 w-full shadow-[10px_10px_0px_0px_rgba(245,245,245,1)] sm:shadow-[16px_16px_0px_0px_rgba(245,245,245,1)] lg:shadow-[20px_20px_0px_0px_rgba(245,245,245,1)]">
          <video
            src={heroVideo}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-auto object-cover block"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;