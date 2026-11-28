import React from 'react';

const CodeTerminal = ({
  codeLines,
  glowGradient,
  glowPosition = '-top-8 -left-4 sm:-top-10 sm:-left-10',
  lineCount = 9,
}) => {
  return (
    <div className="group relative flex w-full justify-center">
      {/* Glow blooms brighter & scales on card hover */}
      <div
        className={`absolute ${glowPosition} h-[200px] w-[250px] sm:h-[260px] sm:w-[370px] rounded-full opacity-30 blur-[60px] sm:blur-[68px] pointer-events-none z-0 transition-all duration-500 group-hover:opacity-60 group-hover:scale-110`}
        style={{ background: glowGradient }}
      />

      {/* Terminal lifts up slightly and sharpens border on hover */}
      <div className="relative z-10 w-full max-w-[500px] border border-[#2C333F]/70 bg-[#0E1A2D]/40 backdrop-blur-md rounded-lg p-3 sm:p-4 flex flex-row gap-2.5 sm:gap-4 font-mono text-[12px] sm:text-[14px] leading-6 shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.08)] transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-[#2C333F] group-hover:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.7)]">
        
        {/* Line Numbers */}
        <div className="flex flex-col shrink-0 select-none text-[#424854] text-right font-medium pr-2.5 sm:pr-3 border-r border-[#2C333F]/50 transition-colors duration-200 group-hover:text-[#6E727F]">
          {Array.from({ length: lineCount }, (_, i) => (
            <span key={i + 1}>{i + 1}</span>
          ))}
        </div>

        {/* Code Content (whitespace-nowrap keeps 1:1 line-number alignment on mobile) */}
        <div className="flex-1 min-w-0 font-semibold overflow-x-auto whitespace-nowrap">
          {codeLines}
        </div>
      </div>
    </div>
  );
};

export default CodeTerminal;