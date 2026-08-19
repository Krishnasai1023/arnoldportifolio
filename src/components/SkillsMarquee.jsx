import React from 'react';
import { RESUME_DATA } from '../data/resumeData';

export default function SkillsMarquee({ theme = "parchment" }) {
  const marqueeItems = [...RESUME_DATA.skills, ...RESUME_DATA.skills];
  const isParchment = theme === "parchment";

  return (
    <div className={`relative py-6 sm:py-8 ${isParchment ? 'bg-[#ffca78] border-b-2 border-[#2b1a05]/15 text-[#2b1a05]' : 'bg-[#0e1015] border-y border-white/10 text-white'} overflow-hidden select-none`}>
      {/* Edge gradient blends */}
      <div className={`absolute left-0 top-0 bottom-0 w-16 sm:w-28 ${isParchment ? 'bg-gradient-to-r from-[#ffca78] to-transparent' : 'bg-gradient-to-r from-[#0e1015] to-transparent'} z-10 pointer-events-none`} />
      <div className={`absolute right-0 top-0 bottom-0 w-16 sm:w-28 ${isParchment ? 'bg-gradient-to-l from-[#ffca78] to-transparent' : 'bg-gradient-to-l from-[#0e1015] to-transparent'} z-10 pointer-events-none`} />

      <div className="max-w-7xl mx-auto px-6 mb-3 flex items-center justify-between">
        <span className={`text-[10px] sm:text-[11px] uppercase tracking-widest font-mono ${isParchment ? 'text-[#2b1a05]/60 font-bold' : 'text-white/40'}`}>
          Extracted Skills & Software Proficiency
        </span>
        <span className={`hidden sm:inline-block text-[10px] font-mono ${isParchment ? 'text-[#2b1a05]/50' : 'text-[#ffca78]/60'}`}>
          IS Codes • AutoCAD • ETABS • SAFE
        </span>
      </div>

      {/* Infinite scrolling track */}
      <div className="flex overflow-hidden group">
        <div className="flex shrink-0 items-center gap-3 sm:gap-4 animate-ticker group-hover:paused">
          {marqueeItems.map((skill, index) => (
            <div
              key={`marquee-1-${index}`}
              className={`flex items-center gap-2.5 px-4 py-2 rounded-full ${
                isParchment
                  ? 'bg-[#2b1a05]/5 hover:bg-[#2b1a05]/10 border border-[#2b1a05]/15 hover:border-[#2b1a05]/40 text-[#2b1a05]'
                  : 'bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#ffca78]/40 text-white'
              } transition-all duration-200 cursor-default`}
            >
              <span className={isParchment ? 'text-[#c33b2a] text-xs' : 'text-[#ffca78] text-xs'}>✦</span>
              <span className="font-semibold text-xs sm:text-sm font-sans tracking-wide">
                {skill.name}
              </span>
              <span className={`text-[9px] uppercase font-mono px-2 py-0.5 rounded ${
                isParchment
                  ? 'bg-[#2b1a05]/10 text-[#2b1a05]/70'
                  : 'bg-white/5 text-white/40 border border-white/10'
              }`}>
                {skill.category}
              </span>
            </div>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-3 sm:gap-4 animate-ticker group-hover:paused" aria-hidden="true">
          {marqueeItems.map((skill, index) => (
            <div
              key={`marquee-2-${index}`}
              className={`flex items-center gap-2.5 px-4 py-2 rounded-full ${
                isParchment
                  ? 'bg-[#2b1a05]/5 hover:bg-[#2b1a05]/10 border border-[#2b1a05]/15 hover:border-[#2b1a05]/40 text-[#2b1a05]'
                  : 'bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#ffca78]/40 text-white'
              } transition-all duration-200 cursor-default`}
            >
              <span className={isParchment ? 'text-[#c33b2a] text-xs' : 'text-[#ffca78] text-xs'}>✦</span>
              <span className="font-semibold text-xs sm:text-sm font-sans tracking-wide">
                {skill.name}
              </span>
              <span className={`text-[9px] uppercase font-mono px-2 py-0.5 rounded ${
                isParchment
                  ? 'bg-[#2b1a05]/10 text-[#2b1a05]/70'
                  : 'bg-white/5 text-white/40 border border-white/10'
              }`}>
                {skill.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
