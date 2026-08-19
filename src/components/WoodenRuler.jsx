import React from 'react';

export default function WoodenRuler({ className = "" }) {
  return (
    <div
      className={`relative w-72 sm:w-96 h-16 sm:h-20 wooden-ruler rounded-sm shadow-[4px_6px_16px_rgba(43,26,5,0.25)] select-none rotate-[2.5deg] hover:rotate-0 transition-transform duration-200 ${className}`}
    >
      {/* Top Edge Ruler Gradations */}
      <div className="absolute top-0 left-0 right-0 h-8 flex items-start justify-between px-4 border-b border-[#5a3810]/20">
        {[1, 2, 3, 4, 5, 6].map((num) => (
          <div key={num} className="relative flex flex-col items-center">
            {/* Major Centimeter Tick */}
            <div className="w-[1.5px] h-4 bg-[#2b1a05]" />
            {/* Centimeter Number */}
            <span className="font-mono text-xs sm:text-sm font-bold text-[#2b1a05] mt-0.5">
              {num}
            </span>
          </div>
        ))}
      </div>

      {/* Millimeter Ticks Row */}
      <div className="absolute top-0 left-0 right-0 h-4 flex justify-between px-2 opacity-70">
        {Array.from({ length: 48 }).map((_, i) => (
          <div
            key={i}
            className={`w-[1px] bg-[#2b1a05] ${
              i % 5 === 0 ? 'h-3' : 'h-1.5'
            }`}
          />
        ))}
      </div>

      {/* Engineering Scale Stamp */}
      <div className="absolute bottom-2 right-4 text-[9px] font-mono tracking-widest text-[#2b1a05]/60 uppercase">
        SCALE 1:100 • CIVIL ENG
      </div>
    </div>
  );
}
