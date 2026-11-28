import React from 'react';
import { Users, Network } from 'lucide-react';

const LearningCard = ({
  title,
  description,
  css = 'bg-[#161D29] text-[#F1F2FF]',
  isActive = false,
  level = 'Beginner',
  lessonNumber = 6,
}) => {
  return (
    <div
      className={`w-full max-w-[360px] lg:w-[32%] lg:max-w-none min-h-[250px] sm:min-h-[280px] pt-6 sm:pt-7 pb-4 flex flex-col justify-between transition-all duration-200 ${css}`}
    >
      {/* Top Content */}
      <div className="px-5 sm:px-6">
        <h3 className="text-[18px] sm:text-xl font-semibold mb-2.5 sm:mb-3 leading-snug">
          {title}
        </h3>
        <p
          className={`text-[13px] sm:text-sm leading-relaxed ${
            isActive ? 'text-[#585D69]' : 'text-[#6E727F]'
          }`}
        >
          {description}
        </p>
      </div>

      {/* Bottom Section (Full-Width Dashed Line + Footer) */}
      <div>
        <div
          className="w-full h-[1px] my-3.5 sm:my-4 opacity-30"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to right, currentColor 0, currentColor 6px, transparent 6px, transparent 12px)',
          }}
        />

        {/* Footer Row */}
        <div
          className={`px-5 sm:px-6 flex items-center justify-between gap-2 text-[13px] sm:text-sm font-medium ${
            isActive ? 'text-[#0A5A72]' : 'text-[#6E727F]'
          }`}
        >
          <div className="flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
            <Users size={17} className="shrink-0" />
            <span>{level}</span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
            <Network size={17} className="shrink-0" />
            <span>{lessonNumber} Lessons</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningCard;