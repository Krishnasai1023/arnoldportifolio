import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { GraduationCap, Briefcase, Compass } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

export default function Hero() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [activePersonaId, setActivePersonaId] = useState(RESUME_DATA.personas[0].id);

  const activePersona =
    RESUME_DATA.personas.find((p) => p.id === activePersonaId) || RESUME_DATA.personas[0];

  // Track vertical scroll progress strictly across the 300vh scroll-hijack container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Spring-smoothed scroll progress for buttery smooth video scrubbing
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 32,
    restDelta: 0.0001,
  });

  // 1. All UI Overlays fade out and slide up as scroll begins
  const heroOverlayOpacity = useTransform(smoothProgress, [0, 0.15], [1, 0]);
  const heroOverlayY = useTransform(smoothProgress, [0, 0.15], [0, -30]);
  const heroPointerEvents = useTransform(smoothProgress, (v) => (v > 0.12 ? 'none' : 'auto'));

  // 2. Seamless Handoff at final frame (naturally zooms into the yellow glowing screen)
  const yellowOverlayOpacity = useTransform(smoothProgress, [0.94, 0.99], [0, 1]);

  // 3. Frame-by-Frame Scroll-Linked Video Scrubbing (Strictly No CSS Scale)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.pause();

    let animationFrameId;

    const scrubVideo = (progress) => {
      if (video.duration && !isNaN(video.duration)) {
        // Map progress [0..1] directly to [0..duration]
        const targetTime = Math.max(0, Math.min(video.duration, progress * video.duration));
        if (Math.abs(video.currentTime - targetTime) > 0.01) {
          video.currentTime = targetTime;
        }
      }
    };

    const unsubscribe = smoothProgress.on('change', (latest) => {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(() => {
        scrubVideo(latest);
      });
    });

    const handleLoadedMetadata = () => {
      video.pause();
      video.currentTime = 0;
    };

    if (video.readyState >= 1) {
      handleLoadedMetadata();
    } else {
      video.addEventListener('loadedmetadata', handleLoadedMetadata);
    }

    return () => {
      unsubscribe();
      cancelAnimationFrame(animationFrameId);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
    };
  }, [smoothProgress]);

  const marqueeCompetencies = [
    "AutoCAD",
    "ETABS",
    "STAAD Foundation / SAFE",
    "MS Excel",
    "ISPROUT",
    "RGUKT",
  ];

  return (
    <div ref={containerRef} className="relative w-full h-[300vh] bg-[#07090e]">
      {/* Sticky Viewport Container */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col justify-between select-none">
        
        {/* ========================================================= */}
        {/* 1. SCROLL-LINKED VIDEO SCRUBBING (NO CSS ZOOM)            */}
        {/* ========================================================= */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none bg-[#07090e]">
          <video
            ref={videoRef}
            autoPlay={false}
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
          >
            <source src="/hero.webm" type="video/webm" />
            <source src="/hero.mp4" type="video/mp4" />
            Your browser does not support HTML5 video.
          </video>

          {/* Dark vignette gradient overlay for typography contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#07090e]/80 via-transparent to-[#07090e]/40 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07090e]/60 via-transparent to-transparent pointer-events-none" />

          {/* Seamless Handoff Solid Golden Yellow Layer for exact palette match at final frame */}
          <motion.div
            style={{ opacity: yellowOverlayOpacity }}
            className="absolute inset-0 bg-[#ffca78] z-20 pointer-events-none"
          />
        </div>

        {/* ========================================================= */}
        {/* 2. HERO CONTENT OVERLAY (MATCHES image_19fb6d.jpg EXACTLY)*/}
        {/* ========================================================= */}
        <motion.div
          style={{
            opacity: heroOverlayOpacity,
            y: heroOverlayY,
            pointerEvents: heroPointerEvents,
          }}
          className="relative z-30 max-w-7xl mx-auto px-4 sm:px-8 w-full pt-28 sm:pt-36 pb-8 sm:pb-10 flex-1 flex flex-col justify-between"
        >
          {/* Main Center-Left Headline Area */}
          <div className="max-w-4xl">
            {/* Tags Row matching image_19fb6d.jpg: For Everyone, Architects, Contractors, Clients, Firms */}
            <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2 mb-6 sm:mb-8 scrollbar-none no-scrollbar">
              {RESUME_DATA.personas.map((persona) => {
                const isActive = persona.id === activePersonaId;
                return (
                  <button
                    key={persona.id}
                    onClick={() => setActivePersonaId(persona.id)}
                    className={`px-3.5 py-1 rounded-full text-xs transition-all duration-200 ${
                      isActive
                        ? 'bg-white/15 text-white font-medium border border-white/25 backdrop-blur-md shadow-sm'
                        : 'text-white/50 hover:text-white/80 font-normal hover:bg-white/5'
                    }`}
                  >
                    {persona.label}
                  </button>
                );
              })}
            </div>

            {/* Main Editorial Headline */}
            <div className="min-h-[140px] sm:min-h-[180px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePersona.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h1 className="font-display italic text-4xl sm:text-6xl md:text-7xl lg:text-[5.4rem] tracking-tight leading-[1.05] text-white font-normal drop-shadow-md">
                    {activePersona.headlinePrefix}{' '}
                    <span className="text-[#ffca78] font-normal italic font-display">
                      {activePersona.headlineHighlight}
                    </span>{' '}
                    <span className="inline-block text-[#ffca78] mx-1 not-italic font-normal">
                      {activePersona.headlineSparkle || '✨'}
                    </span>{' '}
                    <span className="text-white font-display italic font-normal">
                      {activePersona.headlineSuffix}
                    </span>
                  </h1>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Overlay Area (Left: Marquee & Quotes | Right: Badges) */}
          <div className="pt-6 sm:pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
            
            {/* Left Bottom: Marquee & Testimonial Excerpts */}
            <div className="lg:col-span-8 space-y-4">
              {/* Core Competencies & Affiliations Label + Mini Ticker */}
              <div>
                <p className="text-xs sm:text-sm font-sans font-light text-white/60 mb-2 tracking-wide">
                  Core Competencies & Affiliations:
                </p>

                {/* Subtle Mini Scrolling Ribbon */}
                <div className="flex overflow-hidden py-1 border-y border-white/10 max-w-xl group">
                  <div className="flex shrink-0 items-center gap-4 animate-ticker">
                    {marqueeCompetencies.concat(marqueeCompetencies).map((item, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-mono font-semibold text-white/85 uppercase tracking-wider flex items-center gap-3"
                      >
                        <span>{item}</span>
                        <span className="text-[#ffca78] text-[9px]">✦</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quotes Row matching image_19fb6d.jpg */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl pt-1">
                {/* Quote 1 */}
                <div className="space-y-1">
                  <p className="text-xs text-white/75 italic font-light leading-relaxed">
                    "Skilled in preparing accurate 2D building plans and technical drawings."
                  </p>
                  <p className="text-[10px] font-mono text-[#ffca78]/80">
                    — AutoCAD & Fit-Out Specification
                  </p>
                </div>

                {/* Quote 2 */}
                <div className="space-y-1">
                  <p className="text-xs text-white/75 italic font-light leading-relaxed">
                    "Capable of designing foundation systems based on structural loads and soil data."
                  </p>
                  <p className="text-[10px] font-mono text-[#ffca78]/80">
                    — ETABS & SAFE Foundation Design
                  </p>
                </div>
              </div>
            </div>

            {/* Right Bottom: Badges matching image_19fb6d.jpg */}
            <div className="lg:col-span-4 flex flex-wrap lg:flex-col items-start lg:items-end justify-start lg:justify-end gap-2.5">
              {/* Badge 1: RGUKT - IIIT Srikakulam */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-xs text-white/90 font-sans shadow-md hover:border-[#ffca78]/40 transition-colors">
                <GraduationCap className="size-3.5 text-[#ffca78]" />
                <span className="font-medium">RGUKT - IIIT Srikakulam</span>
              </div>

              {/* Badge 2: ISPROUT Design Intern */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-xs text-white/90 font-sans shadow-md hover:border-[#ffca78]/40 transition-colors">
                <Briefcase className="size-3.5 text-[#ffca78]" />
                <span className="font-medium">ISPROUT Design Intern</span>
              </div>

              {/* Badge 3: ForGROMATICA Workshop */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-xs text-white/90 font-sans shadow-md hover:border-[#ffca78]/40 transition-colors">
                <Compass className="size-3.5 text-[#ffca78]" />
                <span className="font-medium">ForGROMATICA Workshop</span>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </div>
  );
}
