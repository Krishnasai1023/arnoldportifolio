import React, { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

export default function Header({ onContactClick, onBookCall }) {
  const [isOverYellow, setIsOverYellow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Sticky container is 300vh, yellow transition begins around 2.2vh
      const scrollThreshold = window.innerHeight * 2.2;
      setIsOverYellow(window.scrollY > scrollThreshold);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBookCallClick = () => {
    if (onBookCall) {
      onBookCall();
    } else if (onContactClick) {
      onContactClick();
    } else {
      const footerElement = document.getElementById('contact-section');
      if (footerElement) {
        footerElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      {/* Topmost Floating "Scroll to reveal" pill badge */}
      <div
        className={`fixed top-3 left-4 sm:left-8 z-50 pointer-events-none transition-opacity duration-300 ${
          isOverYellow ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#12141c]/80 backdrop-blur-md border border-white/10 text-[11px] font-sans text-white/70 shadow-sm">
          <span>Scroll to reveal</span>
        </div>
      </div>

      {/* Main Header Bar - Adaptive Color & Highlight on Scroll */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 pt-11 pb-4 sm:pt-12 sm:pb-5 transition-all duration-300 pointer-events-auto ${
          isOverYellow
            ? 'bg-[#ffca78]/90 backdrop-blur-md border-b border-[#2b1a05]/15 shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Left: Arnold Munigeti Civil Engineering Professional (Highlighted & Blended) */}
          <div className="flex items-center gap-2">
            <a href="#" className="flex items-center gap-2 group">
              <span
                className={`font-sans font-bold text-base sm:text-lg tracking-tight transition-colors duration-300 ${
                  isOverYellow
                    ? 'text-[#2b1a05] bg-[#2b1a05]/10 px-2.5 py-0.5 rounded-full border border-[#2b1a05]/15 shadow-xs'
                    : 'text-white group-hover:text-[#ffca78]'
                }`}
              >
                {RESUME_DATA.personal.name}
              </span>
              <span
                className={`text-sm sm:text-base transition-colors duration-300 ${
                  isOverYellow
                    ? 'text-[#2b1a05]/80 font-medium'
                    : 'text-white/60 font-light'
                }`}
              >
                Civil Engineering Professional
              </span>
            </a>
          </div>

          {/* Right: Book a Call ↗ (Triggers Cal.com Style Booking Modal) */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleBookCallClick}
              className={`flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-sans font-medium transition-all duration-300 shadow-sm ${
                isOverYellow
                  ? 'text-[#2b1a05] bg-[#2b1a05]/10 hover:bg-[#2b1a05] hover:text-[#ffca78] border border-[#2b1a05]/20 shadow-xs'
                  : 'text-white hover:text-black bg-white/10 hover:bg-white border border-white/20'
              }`}
            >
              <span>Book a Call</span>
              <ArrowUpRight className="size-3.5 sm:size-4" />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
