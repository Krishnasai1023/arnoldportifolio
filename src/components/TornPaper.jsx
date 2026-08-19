import React from 'react';

export default function TornPaper({
  text = "STRUCTURE IS ARCHITECTURE MADE SOUND.",
  subtext = "PRECISION • ESTIMATION • EXECUTION",
  rotation = "rotate-[-3deg]",
  className = ""
}) {
  return (
    <div className={`relative inline-block ${className}`}>
      {/* Scotch tape on top left */}
      <div className="absolute -top-3.5 left-4 w-16 h-6 bg-white/40 backdrop-blur-[1px] border-l border-r border-amber-900/10 shadow-sm rotate-[-4deg] z-20 pointer-events-none" />

      {/* Torn scrap body */}
      <div
        className={`w-64 sm:w-80 p-6 bg-[#cbb8d9]/70 text-[#2b1a05] torn-scrap shadow-[6px_8px_18px_rgba(80,50,0,0.18)] ${rotation} transition-transform hover:rotate-0 hover:scale-105 duration-200 cursor-default select-none border border-[#7b6690]/30`}
      >
        <p className="font-mono text-xs sm:text-sm tracking-widest font-bold text-[#2b1a05] leading-relaxed">
          {text}
        </p>
        <p className="mt-2 text-[10px] font-mono tracking-wider text-[#2b1a05]/60 uppercase">
          {subtext}
        </p>
      </div>
    </div>
  );
}
