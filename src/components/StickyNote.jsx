import React from 'react';

export default function StickyNote({
  text = "Currently designing high-efficiency workspace layouts. :)",
  author = "Arnold",
  rotation = "rotate-[-2deg]",
  className = ""
}) {
  return (
    <div className={`relative inline-block ${className}`}>
      {/* Scotch tape on top center */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-white/40 backdrop-blur-[1px] border-l border-r border-amber-900/10 shadow-sm rotate-[1deg] z-20 pointer-events-none" />

      {/* Note paper body */}
      <div
        className={`w-64 sm:w-72 p-6 bg-[#fff066] text-[#2b1a05] rounded-[2px] shadow-[4px_6px_15px_rgba(43,26,5,0.18)] ${rotation} transition-transform hover:rotate-0 hover:scale-105 duration-200 cursor-default select-none border border-amber-300/40`}
      >
        <p className="font-hand text-2xl sm:text-3xl leading-snug font-semibold text-[#2b1a05]">
          {text}
        </p>
        <div className="mt-4 flex items-center justify-between text-xs font-hand text-[#2b1a05]/70 text-lg">
          <span>~ {author}</span>
          <span className="font-mono text-[10px] uppercase opacity-60">AutoCAD & IS Codes</span>
        </div>
      </div>
    </div>
  );
}
