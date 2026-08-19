import React, { useState } from 'react';
import { Mail, Phone, Linkedin, Check, ArrowUpRight, MapPin, Calendar } from 'lucide-react';
import confetti from 'canvas-confetti';
import { RESUME_DATA } from '../data/resumeData';

export default function Footer({ onBookCall }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(RESUME_DATA.personal.email);
    setCopied(true);
    try {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.85 },
        colors: ['#ffca78', '#fff066', '#cbb8d9', '#c33b2a'],
      });
    } catch (e) {}
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <footer id="contact-section" className="relative py-20 sm:py-28 bg-[#ffca78] px-4 sm:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Massive Tilted Dark Chocolate Card matching kunalrajelli.com */}
        <div className="relative bg-[#2b1a05] text-[#ffca78] rounded-2xl sm:rounded-3xl p-8 sm:p-14 lg:p-16 shadow-[8px_8px_0_rgba(43,26,5,0.35)] border border-[#ffca78]/20 rotate-[-0.8deg] hover:rotate-0 transition-transform duration-300">
          {/* Scotch Tape Accent on top */}
          <div className="absolute -top-4 left-16 w-24 h-7 bg-white/30 backdrop-blur-[2px] border-l border-r border-black/20 shadow-sm rotate-[-3deg] pointer-events-none" />

          {/* Monospace Path */}
          <div className="font-mono text-xs sm:text-sm text-[#ffca78]/60 tracking-wider mb-6">
            ~/arnold/lets-connect
          </div>

          {/* Massive Heading */}
          <h2 className="font-display italic text-4xl sm:text-6xl lg:text-7xl font-normal text-[#ffca78] leading-[1.05] tracking-tight max-w-4xl">
            Want to design space-efficient, structural layouts?
          </h2>

          <p className="mt-6 text-base sm:text-xl text-[#ffe3b0]/80 font-sans max-w-2xl font-light leading-relaxed">
            I prepare AutoCAD fit-out proposals, detailed BOQs, and ETABS structural models that translate architectural visions into solid, compliant structures.
          </p>

          {/* Action CTAs */}
          <div className="mt-10 sm:mt-12 flex flex-wrap items-center gap-4 sm:gap-6">
            {/* Book a Call Trigger Button */}
            {onBookCall && (
              <button
                onClick={onBookCall}
                className="group flex items-center gap-3 px-6 sm:px-8 py-4 rounded-full bg-white hover:bg-[#ffe3b0] text-[#2b1a05] font-mono text-sm sm:text-base font-bold tracking-wider uppercase transition-all duration-200 shadow-lg hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
              >
                <Calendar className="size-5 text-[#2b1a05]" />
                <span>BOOK A 15-MIN CALL</span>
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            )}

            {/* Primary Email / Contact Button */}
            <button
              onClick={handleCopyEmail}
              className="group flex items-center gap-3 px-6 sm:px-8 py-4 rounded-full bg-[#ffca78] hover:bg-[#ffe3b0] text-[#2b1a05] font-mono text-sm sm:text-base font-bold tracking-wider uppercase transition-all duration-200 shadow-lg hover:shadow-[0_0_30px_rgba(255,202,120,0.4)]"
            >
              {copied ? (
                <>
                  <Check className="size-5 text-emerald-800" />
                  <span>EMAIL COPIED TO CLIPBOARD!</span>
                </>
              ) : (
                <>
                  <Mail className="size-5" />
                  <span>EMAIL ARNOLD</span>
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </>
              )}
            </button>

            {/* Direct Phone Link */}
            <a
              href={`tel:${RESUME_DATA.personal.phone}`}
              className="flex items-center gap-2.5 px-6 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white font-mono text-sm sm:text-base border border-white/15 hover:border-[#ffca78]/40 transition-all duration-200"
            >
              <Phone className="size-4 text-[#ffca78]" />
              <span>{RESUME_DATA.personal.phone}</span>
            </a>

            {/* LinkedIn Profile */}
            <a
              href={RESUME_DATA.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-6 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white font-mono text-sm sm:text-base border border-white/15 hover:border-[#ffca78]/40 transition-all duration-200"
            >
              <Linkedin className="size-4 text-[#ffca78]" />
              <span>LinkedIn Profile</span>
              <ArrowUpRight className="size-4 text-white/60" />
            </a>
          </div>

          {/* Quick Direct Email Display */}
          <div className="mt-6 flex items-center gap-2 text-xs font-mono text-[#ffe3b0]/60">
            <span>Direct Email:</span>
            <a
              href={`mailto:${RESUME_DATA.personal.email}`}
              className="text-[#ffca78] underline underline-offset-4 hover:text-white"
            >
              {RESUME_DATA.personal.email}
            </a>
          </div>

          {/* Bottom Bar: Stats & Location */}
          <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-6 text-xs font-mono text-[#ffe3b0]/70">
              <div>
                <span className="text-[#ffca78] font-bold">100%</span> IS Code Compliant
              </div>
              <div>
                <span className="text-[#ffca78] font-bold">8+</span> CAD & ETABS Modules
              </div>
              <div className="flex items-center gap-1.5 text-white/60">
                <MapPin className="size-3.5 text-[#ffca78]" />
                <span>{RESUME_DATA.personal.location}</span>
              </div>
            </div>

            <div className="text-[11px] font-mono text-white/40 uppercase tracking-wider">
              © {new Date().getFullYear()} ARNOLD MUNIGETI. ALL RIGHTS RESERVED.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
