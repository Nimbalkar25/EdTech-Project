import React from 'react';
import CommonBtn from '../common/CommonBtn';
import knowYourProgress from '../../assets/knowYourProgress.png';
import compareothers from '../../assets/compareothers.png';
import planYourLessons from '../../assets/planYourLesson.png';

const LearningLanguageSection = () => {
  return (
    <section className="bg-[#F9F9F9] pt-12 sm:pt-16 pb-16 sm:pb-20 px-4 sm:px-8 lg:px-6">
      <div className="max-w-[1200px] mx-auto flex flex-col items-center text-center">
        {/* Heading */}
        <h2 className="text-[26px] sm:text-4xl font-bold text-[#000814] leading-tight">
          Your swiss knife for{' '}
          <span className="bg-[linear-gradient(118.19deg,#1FA2FF_-3.62%,#12D8FA_50.44%,#A6FFCB_104.51%)] bg-clip-text text-transparent font-bold">
            learning any language
          </span>
        </h2>

        {/* Subheading */}
        <p className="text-[#2C333F] text-[14px] sm:text-[16px] font-medium max-w-[700px] mt-3 leading-relaxed">
          Using spin making learning multiple languages easy. With 20+ languages
          realistic voice-over, progress tracking, custom schedule and more.
        </p>

        {/* Overlapping 3 Card Images */}
        <div className="w-full flex flex-col lg:flex-row items-center justify-center mt-6 sm:mt-8">
          <img
            src={knowYourProgress}
            alt="Know your progress"
            className="w-full max-w-[320px] sm:max-w-[380px] lg:w-[34%] lg:max-w-[400px] object-contain lg:-mr-24 xl:-mr-32"
          />
          <img
            src={compareothers}
            alt="Compare with others"
            className="w-full max-w-[320px] sm:max-w-[380px] lg:w-[34%] lg:max-w-[400px] object-contain -mt-8 sm:-mt-12 lg:mt-0 z-10"
          />
          <img
            src={planYourLessons}
            alt="Plan your lessons"
            className="w-full max-w-[320px] sm:max-w-[380px] lg:w-[34%] lg:max-w-[400px] object-contain -mt-10 sm:-mt-14 lg:mt-0 lg:-ml-28 xl:-ml-36 z-20"
          />
        </div>

        {/* CTA Button */}
        <div className="mt-6 sm:mt-8">
          <CommonBtn
            label="Learn More"
            textColor="text-[#000814]"
            hoverColor="hover:bg-[#FFD60A]"
            className="group flex items-center justify-center gap-2 !mt-0 !w-fit rounded-lg active:shadow-none cursor-pointer !shadow-[2px_2px_0px_0px_rgba(0,0,0,0.2)] !px-5 sm:!px-6 !py-2.5 sm:!py-3 text-[14px] sm:text-[15px] font-semibold transition-all duration-200 hover:scale-95"
          />
        </div>
      </div>
    </section>
  );
};

export default LearningLanguageSection;