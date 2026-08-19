import React from 'react';
import { ArrowRight, Layers, Box, FileText, CheckCircle2, ShieldCheck, Compass } from 'lucide-react';
import PaperClip from './PaperClip';

export default function BentoCard({ item, onSelect }) {
  // Render custom vector illustration depending on visualType
  const renderVisualPreview = () => {
    switch (item.visualType) {
      case 'blueprint':
        return (
          <div className="relative w-full h-44 sm:h-52 rounded-md overflow-hidden blueprint-grid p-4 flex flex-col justify-between border border-cyan-900/40 shadow-inner group-hover:scale-[1.02] transition-transform duration-300">
            <div className="flex items-center justify-between text-[10px] font-mono text-cyan-300/80">
              <span>DWG: ISPROUT_LVL4_FITOUT.dwg</span>
              <span>SCALE: 1:50</span>
            </div>
            {/* Architectural Layout schematic */}
            <div className="relative w-full h-24 border border-cyan-400/40 rounded flex items-center justify-center p-2 bg-cyan-950/40">
              <div className="grid grid-cols-3 gap-2 w-full h-full">
                <div className="border border-dashed border-cyan-300/60 p-1 flex flex-col justify-between">
                  <span className="text-[8px] font-mono text-cyan-200">CONF ROOM</span>
                  <div className="w-full h-2 bg-cyan-400/20 rounded-sm" />
                </div>
                <div className="border border-dashed border-cyan-300/60 p-1 col-span-2 flex flex-col justify-between">
                  <span className="text-[8px] font-mono text-cyan-200">OPEN WORKSTATIONS (36 SEATS)</span>
                  <div className="flex gap-1">
                    <div className="w-full h-2 bg-cyan-400/30 rounded-sm" />
                    <div className="w-full h-2 bg-cyan-400/30 rounded-sm" />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[9px] font-mono text-cyan-400/60">
              <span>AUTOCAD 2D • FIT-OUT STANDARDS</span>
              <span>QC: VERIFIED</span>
            </div>
          </div>
        );

      case 'assessment':
        return (
          <div className="relative w-full h-44 sm:h-52 rounded-md overflow-hidden bg-[#241c13] p-4 flex flex-col justify-between border border-amber-900/30 shadow-inner group-hover:scale-[1.02] transition-transform duration-300">
            <div className="flex items-center justify-between text-[10px] font-mono text-amber-200/80">
              <span>SITE ASSESSMENT LOG: 02</span>
              <span>COMMERCIAL SPACE</span>
            </div>
            <div className="space-y-1.5 p-2.5 bg-black/40 rounded border border-amber-500/20">
              <div className="flex items-center justify-between text-[10px] font-mono text-amber-100">
                <span>Existing Grid Verification</span>
                <span className="text-emerald-400 font-bold">100% MATCH</span>
              </div>
              <div className="w-full h-1.5 bg-amber-950 rounded-full overflow-hidden">
                <div className="w-full h-full bg-amber-400 rounded-full" />
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-amber-200/60 pt-1">
                <span>Client Proposal Readiness</span>
                <span className="text-[#ffca78]">APPROVED</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[9px] font-mono text-amber-300/60">
              <span>ISPROUT 3-MONTH INTERNSHIP</span>
              <span>OCT 2025 – JAN 2026</span>
            </div>
          </div>
        );

      case 'etabs':
        return (
          <div className="relative w-full h-44 sm:h-52 rounded-md overflow-hidden bg-[#111c24] p-4 flex flex-col justify-between border border-blue-900/40 shadow-inner group-hover:scale-[1.02] transition-transform duration-300">
            <div className="flex items-center justify-between text-[10px] font-mono text-sky-300/80">
              <span>ETABS 3D FRAME MODEL</span>
              <span>IS 1893:2016 SEISMIC</span>
            </div>
            {/* 3D Multi-storey wireframe schematic */}
            <div className="relative w-full h-24 flex items-center justify-center">
              <div className="w-32 h-20 border-2 border-sky-400/50 rounded flex flex-col justify-between p-1 relative">
                <div className="border-b border-sky-400/30 w-full h-1/3" />
                <div className="border-b border-sky-400/30 w-full h-1/3" />
                <div className="absolute -left-2 top-0 bottom-0 flex flex-col justify-around text-[7px] font-mono text-sky-300">
                  <span>L3</span>
                  <span>L2</span>
                  <span>L1</span>
                </div>
                <div className="text-center text-[9px] font-mono text-sky-200 font-bold bg-sky-900/60 rounded">
                  SAFE RAFT LOAD: 220 kN/m²
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[9px] font-mono text-sky-300/60">
              <span>DEAD • LIVE • SEISMIC LOAD</span>
              <span>SAFE & STAAD</span>
            </div>
          </div>
        );

      case 'residential':
        return (
          <div className="relative w-full h-44 sm:h-52 rounded-md overflow-hidden bg-[#1a201b] p-4 flex flex-col justify-between border border-emerald-900/40 shadow-inner group-hover:scale-[1.02] transition-transform duration-300">
            <div className="flex items-center justify-between text-[10px] font-mono text-emerald-300/80">
              <span>RESIDENTIAL 2D PLAN & BOQ</span>
              <span>IS 1200 QUANTITY</span>
            </div>
            <div className="p-2.5 bg-black/40 rounded border border-emerald-500/20 space-y-1">
              <div className="flex items-center justify-between text-[9px] font-mono text-emerald-200">
                <span>Total Built-up Area</span>
                <span className="font-bold text-white">2,450 SQ.FT</span>
              </div>
              <div className="flex items-center justify-between text-[9px] font-mono text-emerald-200">
                <span>RCC Concrete & Steel</span>
                <span className="font-bold text-white">SCHEDULED</span>
              </div>
              <div className="flex items-center justify-between text-[9px] font-mono text-emerald-200">
                <span>Cost Estimation Accuracy</span>
                <span className="font-bold text-[#ffca78]">±1.5% VARIANCE</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[9px] font-mono text-emerald-400/60">
              <span>AUTOCAD 2D • MS EXCEL</span>
              <span>AUG 2024 – PRESENT</span>
            </div>
          </div>
        );

      case 'workshop':
      default:
        return (
          <div className="relative w-full h-44 sm:h-52 rounded-md overflow-hidden bg-[#241a20] p-4 flex flex-col justify-between border border-purple-900/40 shadow-inner group-hover:scale-[1.02] transition-transform duration-300">
            <div className="flex items-center justify-between text-[10px] font-mono text-purple-200/80">
              <span>RGUKT IIIT SRIKAKULAM</span>
              <span>COORDINATION & TRAINING</span>
            </div>
            <div className="p-2.5 bg-black/40 rounded border border-purple-500/20 space-y-1">
              <div className="text-[10px] font-mono text-purple-100 font-semibold">
                AutoCAD & Cost Estimation Workshops
              </div>
              <div className="text-[9px] font-mono text-purple-200/70">
                Trained undergraduate civil batches in CAD standards & BOQ models.
              </div>
              <div className="text-[9px] font-mono text-amber-300 pt-0.5">
                ✦ ForGROMATICA Surveying Certified
              </div>
            </div>
            <div className="flex items-center justify-between text-[9px] font-mono text-purple-300/60">
              <span>LEADERSHIP • WORKSHOPS • SURVEY</span>
              <span>2021 – 2025</span>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      onClick={() => onSelect && onSelect(item)}
      className={`group relative ${item.cardColor} ${item.tilt} p-6 sm:p-8 rounded-xl border-[3px] border-[#2b1a05] shadow-[6px_6px_0_#2b1a05] hover:shadow-[10px_10px_0_#2b1a05] hover:-translate-y-1.5 hover:rotate-0 transition-all duration-300 cursor-pointer select-none flex flex-col justify-between`}
    >
      {/* Scotch Tape Graphic on top */}
      {item.hasTape && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-20 h-6 bg-white/45 backdrop-blur-[2px] border-l border-r border-amber-900/10 shadow-sm rotate-[1deg] z-20 pointer-events-none" />
      )}

      {/* Paper Clip Graphic on top-right */}
      {item.hasClip && (
        <div className="absolute -top-4 right-6 z-30 pointer-events-none">
          <PaperClip className="rotate-[12deg]" />
        </div>
      )}

      {/* Header Info: Category Badge & Serial Number */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span
            className={`text-[10px] sm:text-[11px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-sm border border-[#2b1a05]/20 font-bold ${item.badgeColor}`}
          >
            {item.category}
          </span>
          <div className="text-right">
            <span className="font-display italic text-lg sm:text-xl font-bold text-[#2b1a05]/80 underline decoration-[#2b1a05]/40 underline-offset-4">
              {item.number}
            </span>
          </div>
        </div>

        {/* Visual Graphic Area */}
        <div className="mb-6">{renderVisualPreview()}</div>

        {/* Title and Role */}
        <h3 className="font-display italic text-2xl sm:text-3xl text-[#2b1a05] leading-snug font-semibold group-hover:text-[#c33b2a] transition-colors">
          {item.title}
        </h3>

        <div className="mt-2 flex items-center gap-2 text-xs font-mono text-[#2b1a05]/70">
          <span className="font-semibold text-[#2b1a05]">{item.role}</span>
          <span>•</span>
          <span>{item.duration}</span>
        </div>

        <p className="mt-3 text-xs sm:text-sm text-[#2b1a05]/80 font-sans leading-relaxed">
          {item.tagline}
        </p>
      </div>

      {/* Footer Meta & Action */}
      <div className="mt-6 pt-4 border-t border-[#2b1a05]/15 flex items-center justify-between">
        <div className="flex flex-wrap gap-1.5 max-w-[70%]">
          {item.tools.slice(0, 3).map((tool, idx) => (
            <span
              key={idx}
              className="text-[10px] font-mono text-[#2b1a05]/70 bg-[#2b1a05]/5 px-2 py-0.5 rounded border border-[#2b1a05]/10"
            >
              {tool}
            </span>
          ))}
          {item.tools.length > 3 && (
            <span className="text-[10px] font-mono text-[#2b1a05]/50 px-1 py-0.5">
              +{item.tools.length - 3}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 text-xs font-mono font-bold text-[#2b1a05] group-hover:text-[#c33b2a] group-hover:translate-x-1 transition-all">
          <span>View case</span>
          <ArrowRight className="size-3.5" />
        </div>
      </div>
    </div>
  );
}
