import React from 'react';
import CommonBtn from '../common/CommonBtn';

// Replace these imports with your actual asset paths
import Logo1 from '../../assets/leadership.png';
import Logo2 from '../../assets/fi-sr-graduation-cap.png';
import Logo3 from '../../assets/diamond.png';
import Logo4 from '../../assets/code-bracket-square.png';
import timelineMedia from "../../assets/skills.mp4"; 

const timelineData = [
  {
    logo: Logo1,
    heading: 'Leadership',
    description: 'Fully committed to the success company',
  },
  {
    logo: Logo2,
    heading: 'Responsibility',
    description: 'Students will always be our top priority',
  },
  {
    logo: Logo3,
    heading: 'Flexibility',
    description: 'The ability to switch is an important skills',
  },
  {
    logo: Logo4,
    heading: 'Solve the problem',
    description: 'Code your way to a solution',
  },
];

const SkillsPage = () => {
  return (
    <div className="bg-[#F9F9F9] flex flex-col gap-16 py-[5.5rem] px-6 sm:px-12 lg:px-[7.5rem]">
      {/* 1. TOP HEADER ROW (Your existing code refined with responsive widths) */}
      <div className="max-w-[1200px] w-full mx-auto flex flex-col lg:flex-row justify-between gap-8">
        <div className="lg:w-[45%] font-bold text-3xl sm:text-4xl leading-tight">
          <p className="text-[#000814]">
            Get the skills you need for a{' '}
            <span className="bg-[linear-gradient(118.19deg,#1FA2FF_-3.62%,#12D8FA_50.44%,#A6FFCB_104.51%)] bg-clip-text text-transparent font-bold">
              job that is in demand.
            </span>
          </p>
        </div>

        <div className="lg:w-[45%] flex flex-col items-start gap-6">
          <p className="text-[#2C333F] text-[16px] leading-relaxed">
            The modern Pratik is the dictates its own terms. Today, to be a
            competitive specialist requires more than professional skills.
          </p>

          <CommonBtn
            label="Learn More"
            textColor="text-[#000814]"
            hoverColor="hover:bg-[#FFD60A]"
            className="group flex items-center justify-center gap-2 mt-0! w-fit! rounded-lg active:shadow-none cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,0.2)]! px-6! py-3! font-semibold transition-all duration-200 hover:scale-95"
          />
        </div>
      </div>

      {/* 2. BOTTOM TIMELINE + MEDIA SECTION */}
      <div className="max-w-[1200px] w-full mx-auto flex flex-col lg:flex-row items-center justify-between gap-14 pb-12">
        {/* Left Column: Timeline List */}
        <div className="w-full lg:w-[45%] flex flex-col">
          {timelineData.map((item, index) => (
            <div key={index} className="flex flex-col">
              {/* Row: Circle Icon + Text */}
              <div className="flex items-center gap-6">
                <div className="w-[52px] h-[52px] rounded-full bg-white flex items-center justify-center shrink-0 shadow-[0_0_62px_0_rgba(0,0,0,0.12)]">
                  <img
                    src={item.logo}
                    alt={item.heading}
                    className="w-6 h-6 object-contain"
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-[18px] text-[#000814]">
                    {item.heading}
                  </h3>
                  <p className="text-[14px] text-[#2C333F]">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Vertical Dashed Connector (Hidden after the last item) */}
              {index !== timelineData.length - 1 && (
                <div className="w-[52px] flex justify-center my-1">
                  <div className="h-[42px] border-r border-dashed border-[#AFB2BF]" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right Column: Image/Video + Overlapping Green Stats Box */}
        <div className="relative w-full lg:w-[52%] shadow-[0px_0px_30px_0px_rgba(17,138,178,0.35)]">
           {/* If using a video instead of an image, swap <img> with: */}
              <video muted loop autoPlay playsInline className="w-full h-auto object-cover shadow-[20px_20px_0px_0px_#FFFFFF]">
                <source src={timelineMedia} type="video/mp4" />
              </video>
          

          {/* Overlapping Dark Green Experience Banner */}
          <div className="bg-[#014A32] text-white uppercase py-6 px-6 sm:px-10 flex flex-col sm:flex-row items-center gap-6 sm:gap-0 absolute left-1/2 -translate-x-1/2 -bottom-12 w-[90%] sm:w-max shadow-lg">
            {/* Stat 1 */}
            <div className="flex items-center gap-5 sm:pr-8 sm:border-r border-[#037957]">
              <p className="text-3xl sm:text-4xl font-bold">10</p>
              <p className="text-[#05A77B] text-xs sm:text-sm leading-snug max-w-[95px]">
                Years Experiences
              </p>
            </div>

            {/* Stat 2 */}
            <div className="flex items-center gap-5 sm:pl-8">
              <p className="text-3xl sm:text-4xl font-bold">250</p>
              <p className="text-[#05A77B] text-xs sm:text-sm leading-snug max-w-[95px]">
                Types of Courses
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsPage;