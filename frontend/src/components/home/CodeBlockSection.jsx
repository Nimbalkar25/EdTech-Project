import React from 'react';
import CodeTerminal from './CodeTerminal';
import CommonBtn from '../common/CommonBtn';

const CodeBlockSection = ({
  position = 'lg:flex-row',
  heading,
  subheading,
  btn1 = { text: 'Try it Yourself', arrow: true },
  btn2 = { text: 'Learn More' },
  codeLines,
  glowGradient,
  glowPosition,
  lineCount,
}) => {
  return (
    <section className="w-full bg-[#000814] font-['Inter'] text-white py-10 sm:py-14 px-4 sm:px-8 lg:px-6 flex justify-center">
      <div
        className={`mx-auto flex w-full max-w-[1200px] flex-col ${position} items-center justify-between gap-10 sm:gap-12 lg:gap-16`}
      >
        {/* Content Column */}
        <div className="flex w-full flex-col gap-3.5 sm:gap-4 lg:w-[48%]">
          <div className="text-[26px] sm:text-4xl font-semibold text-white leading-[1.25] tracking-tight">
            {heading}
          </div>

          <p className="text-[14px] sm:text-[16px] font-medium text-[#838894] leading-relaxed max-w-[480px]">
            {subheading}
          </p>

          {/* CTA Buttons using CommonBtn */}
          <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-3.5 sm:gap-6">
            {btn1 && (
              <CommonBtn
                label={btn1.text}
                arrow={btn1.arrow}
                linkto={btn1.linkto}
                onClick={btn1.onClick}
                bgColor="bg-[#FFD60A]"
                textColor="text-[#000814]"
                hoverColor="hover:bg-[#FFD60A]"
                className="!mt-0 !w-fit shadow-[2px_2px_0px_0px_rgba(255,255,255,0.51)] hover:scale-95 active:shadow-none"
              />
            )}

            {btn2 && (
              <CommonBtn
                label={btn2.text}
                arrow={btn2.arrow}
                linkto={btn2.linkto}
                onClick={btn2.onClick}
                bgColor="bg-[#161D29]"
                textColor="text-[#F1F2FF]"
                hoverColor="hover:bg-[#161D29]"
                className="!mt-0 !w-fit shadow-[2px_2px_0px_0px_rgba(255,255,255,0.18)] hover:scale-95 active:shadow-none"
              />
            )}
          </div>
        </div>

        {/* Code Terminal Column */}
        <div className="w-full lg:w-[48%] flex justify-center">
          <CodeTerminal
            codeLines={codeLines}
            glowGradient={glowGradient}
            glowPosition={glowPosition}
            lineCount={lineCount}
          />
        </div>
      </div>
    </section>
  );
};

export default CodeBlockSection;