import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Code2, Terminal, X } from 'lucide-react';

export default function ProjectDetailDialog({ project, onClose }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [imgError, setImgError] = useState(false);

  const slides = project.gallery?.length ? project.gallery : [project.image];

  // Close on Escape key & lock background scroll
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && slides.length > 1) {
        setActiveSlide((prev) => (prev + 1) % slides.length);
      }
      if (e.key === 'ArrowLeft' && slides.length > 1) {
        setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, slides.length]);

  const nextSlide = () => {
    setImgError(false);
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setImgError(false);
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-bgDark border border-white/10 rounded-sm shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
      >
        {/* Top Cyan Accent Line */}
        <div className="h-[2px] w-full bg-gradient-to-r from-accentCyan via-accentGreen to-accentCyan" />

        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-white/5 bg-bgCard/50">
          <div>
            <div className="font-mono text-[11px] text-accentCyan mb-1">
              // CASE_STUDY :: {project.meta}
            </div>
            <h3 id="modal-project-title" className="text-xl sm:text-2xl font-bold text-white">
              {project.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 border border-white/10 bg-[#0b0f19] text-textMuted hover:text-accentCyan hover:border-accentCyan/40 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 sm:p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Image Carousel */}
          <div className="lg:col-span-7 space-y-3">
            <div className="relative aspect-video bg-[#0b0f19] border border-white/10 overflow-hidden">
              {imgError ? (
                <div className="w-full h-full flex flex-col items-center justify-center text-textMuted gap-2">
                  <Terminal className="w-10 h-10 text-accentCyan/40" />
                  <span className="font-mono text-xs">Preview unavailable</span>
                </div>
              ) : (
                <img
                  src={slides[activeSlide]}
                  alt={`${project.title} screenshot ${activeSlide + 1}`}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              )}

              {slides.length > 1 && (
                <>
                  <button
                    onClick={prevSlide}
                    aria-label="Previous slide"
                    className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 bg-bgDark/80 border border-white/10 text-white hover:border-accentCyan hover:text-accentCyan transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextSlide}
                    aria-label="Next slide"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-bgDark/80 border border-white/10 text-white hover:border-accentCyan hover:text-accentCyan transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            {/* Slide Indicators */}
            {slides.length > 1 && (
              <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
                <span>
                  FRAME {activeSlide + 1} / {slides.length}
                </span>
                <div className="flex gap-1.5">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setImgError(false);
                        setActiveSlide(idx);
                      }}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-1.5 transition-all ${
                        idx === activeSlide ? 'w-6 bg-accentCyan' : 'w-2 bg-white/20'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Technical Breakdown & Links */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1.5">
                  Overview
                </h4>
                <p className="text-xs sm:text-sm text-textMuted leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-2">
                  Key Highlights
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {project.details.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-accentCyan">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-2">
                  Stack Matrix
                </h4>
                <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-[#0b0f19] border border-accentCyan/20 text-accentCyan"
                    >
                      [{tech}]
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* External Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-4 border-t border-white/5 font-mono text-xs">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-white/10 bg-[#0b0f19] text-white hover:border-accentCyan/40 hover:text-accentCyan transition-colors"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  Source Code
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-accentCyan bg-accentCyan/10 text-accentCyan hover:bg-accentCyan/20 transition-colors"
                >
                  Live Demo
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}