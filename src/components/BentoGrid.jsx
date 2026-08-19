import React from 'react';
import { motion } from 'framer-motion';
import { RESUME_DATA } from '../data/resumeData';
import BentoCard from './BentoCard';
import StickyNote from './StickyNote';
import TornPaper from './TornPaper';
import WoodenRuler from './WoodenRuler';
import SkillsMarquee from './SkillsMarquee';

export default function BentoGrid({ onSelectCard }) {
  return (
    <section id="works-section" className="relative bg-[#ffca78] text-[#2b1a05] overflow-hidden">
      {/* Top Skills Marquee seamlessly embedded into the parchment workspace */}
      <SkillsMarquee theme="parchment" />

      {/* Left Sketchbook Punched Holes Border */}
      <div className="absolute left-2 sm:left-4 top-0 bottom-0 w-4 sm:w-6 spiral-holes opacity-20 pointer-events-none z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 pt-16 sm:pt-24 pb-20 sm:pb-32 relative z-20">
        {/* Terminal path label */}
        <div className="mb-6 font-mono text-xs sm:text-sm text-[#2b1a05]/70 tracking-wide">
          ~/arnold/works |
        </div>

        {/* Section Header with circled "designed." text */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mb-16 sm:mb-20">
          <div className="max-w-2xl">
            <h2 className="font-display italic text-5xl sm:text-7xl lg:text-8xl tracking-tight text-[#2b1a05] leading-[0.95] font-normal">
              things
              <br />
              i've{' '}
              <span className="relative inline-block not-italic font-display italic">
                designed.
                {/* Hand-drawn red scribble loop around 'designed.' */}
                <svg
                  className="absolute -inset-x-4 -inset-y-2 w-[120%] h-[140%] pointer-events-none text-[#c33b2a]"
                  viewBox="0 0 280 80"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <motion.path
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                    d="M12 42C12 20 80 10 160 12C240 14 270 30 268 46C265 62 210 72 130 70C50 68 8 55 14 38C20 22 100 16 190 20C260 23 275 38 255 52"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="mt-8 text-base sm:text-xl text-[#2b1a05]/80 font-sans leading-relaxed max-w-xl">
              A unified collection of commercial office fit-outs, AutoCAD working drawings, ETABS structural models, and civil engineering projects from isprout & RGUKT.
            </p>
          </div>

          {/* Hand-drawn 'More projects coming soon' note with arrow */}
          <div className="flex items-center gap-3 self-start md:self-end pb-2">
            <span className="font-hand text-2xl sm:text-3xl text-[#c33b2a] font-semibold rotate-[-3deg]">
              More projects & fit-outs in progress...
            </span>
            <svg
              className="w-10 h-8 text-[#c33b2a] rotate-12"
              viewBox="0 0 50 30"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 20C15 22 30 18 42 10M42 10L34 6M42 10L36 18"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* 2-Column Bento Grid Container matching kunalrajelli.com layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 relative">
          {RESUME_DATA.bentoItems.map((item) => (
            <BentoCard key={item.id} item={item} onSelect={onSelectCard} />
          ))}
        </div>

        {/* Desk Collage Accessories: Sticky Note, Torn Paper, Wooden Ruler, Stamp */}
        <div className="mt-20 sm:mt-28 relative pt-12 border-t-2 border-dashed border-[#2b1a05]/20">
          <div className="flex flex-wrap items-center justify-around gap-8 sm:gap-12">
            {/* Torn paper scrap */}
            <TornPaper
              text="STRUCTURE IS ARCHITECTURE MADE SOUND."
              subtext="IS 456 • IS 1893 • IS 1200 STANDARDS"
              rotation="rotate-[-4deg]"
            />

            {/* Yellow Post-It Sticky Note */}
            <StickyNote
              text="Currently designing high-efficiency workspace floor plans. :)"
              author="Arnold Munigeti"
              rotation="rotate-[2deg]"
            />

            {/* Lavender Stamp Badge */}
            <div className="relative p-4 bg-[#cbb8d9] rounded border-2 border-dashed border-[#7b6690] shadow-[4px_6px_12px_rgba(80,50,0,0.15)] rotate-[-6deg] hover:rotate-0 transition-transform">
              <div className="text-center font-mono text-xs font-bold text-[#4c3963] tracking-widest uppercase">
                HANDLE WITH CARE ✻
              </div>
              <div className="text-[9px] font-mono text-[#4c3963]/70 text-center mt-1">
                CIVIL ENG SPECIFICATION
              </div>
            </div>

            {/* Realistic 3D Wooden Ruler */}
            <WoodenRuler className="mt-4" />
          </div>
        </div>
      </div>
    </section>
  );
}
