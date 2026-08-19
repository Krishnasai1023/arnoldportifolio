import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Layers, Calendar, MapPin, Wrench, FileCode } from 'lucide-react';

export default function ProjectModal({ item, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!item) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0e1015]/85 backdrop-blur-md"
        />

        {/* Modal Container with Brutalist Parchment Styling */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-3xl bg-[#fffdfa] text-[#2b1a05] rounded-2xl border-[3px] border-[#2b1a05] shadow-[12px_12px_0_#2b1a05] p-6 sm:p-10 my-8 z-10 max-h-[90vh] overflow-y-auto"
        >
          {/* Header Bar */}
          <div className="flex items-start justify-between gap-4 border-b border-[#2b1a05]/15 pb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-[#2b1a05]/10 text-[#2b1a05]">
                  {item.category}
                </span>
                <span className="text-xs font-mono text-[#2b1a05]/60">
                  CASE SPECIFICATION #{item.number}
                </span>
              </div>
              <h2 className="font-display italic text-2xl sm:text-4xl text-[#2b1a05] font-bold leading-tight">
                {item.title}
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-xs font-mono text-[#2b1a05]/80">
                <div className="flex items-center gap-1.5 font-semibold text-[#c33b2a]">
                  <Layers className="size-3.5" />
                  <span>{item.role}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="size-3.5 text-[#2b1a05]/60" />
                  <span>{item.duration}</span>
                </div>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-[#2b1a05]/10 hover:bg-[#c33b2a] hover:text-white transition-colors text-[#2b1a05]"
              aria-label="Close modal"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="mt-6 space-y-6 text-[#2b1a05]">
            {/* Overview */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-[#2b1a05]/60 mb-2">
                Executive Summary
              </h4>
              <p className="text-sm sm:text-base font-sans leading-relaxed text-[#2b1a05]/90">
                {item.overview}
              </p>
            </div>

            {/* Detailed Responsibilities & Highlights (verbatim from Resume) */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-[#2b1a05]/60 mb-3">
                Key Responsibilities & Engineering Deliverables
              </h4>
              <div className="space-y-2.5">
                {item.highlights.map((bullet, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm leading-relaxed">
                    <span className="mt-1 size-2 rounded-full bg-[#c33b2a] shrink-0" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Deliverables Chips */}
            {item.deliverables && (
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-[#2b1a05]/60 mb-2.5">
                  Core Project Deliverables
                </h4>
                <div className="flex flex-wrap gap-2">
                  {item.deliverables.map((del, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded bg-[#e8d9b0]/60 border border-[#2b1a05]/15 text-xs font-mono font-medium text-[#2b1a05]"
                    >
                      ✓ {del}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Software & Standards Used */}
            <div className="pt-4 border-t border-[#2b1a05]/15 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Wrench className="size-4 text-[#2b1a05]/60" />
                <span className="text-xs font-mono text-[#2b1a05]/70">Tools Applied:</span>
                <div className="flex flex-wrap gap-1.5">
                  {item.tools.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-mono font-bold text-[#2b1a05] bg-[#2b1a05]/10 px-2 py-0.5 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={onClose}
                className="px-5 py-2 rounded-full bg-[#2b1a05] text-[#ffca78] hover:bg-[#c33b2a] hover:text-white font-mono text-xs transition-colors"
              >
                Close Specification
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
