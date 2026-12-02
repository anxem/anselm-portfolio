import React, { lazy, Suspense, useState } from 'react';
import { ArrowUpRight, Code2, ExternalLink, FolderGit2, Terminal } from 'lucide-react';

// Lazy load the modal so initial bundle stays lightweight
const ProjectDetailDialog = lazy(() => import('../components/ProjectDetailDialog'));

const normalizeUrl = (url) => {
  if (!url || url === 'undefined') return undefined;
  return url.startsWith('http://') || url.startsWith('https://')
    ? url
    : `https://${url}`;
};

const PROJECTS = [
  {
    title: 'Reverseit FinTech Engine',
    meta: 'main.py',
    isCodeView: false,
    description:
      'AI-powered banking dispute automation web application that parses raw debit alert strings via regex, validates structured JSON payloads with LLM fallbacks, and generates formal bank dispute letters.',
    details: [
      'Hybrid regex + LLM extraction pipeline for unstructured bank alerts.',
      'Automated schema validation and instant dispute letter generation.',
      'Built with FastAPI backend and responsive vanilla JS/CSS frontend.',
    ],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop',
    ],
    tech: ['Python', 'FastAPI', 'JavaScript', 'LLM'],
    github: 'https://github.com/anselmobilor',
    demo: 'https://reverseit-demo.example.com',
  },
  {
    title: 'Go ASCII Art CLI',
    meta: 'processor.go',
    isCodeView: true,
    terminalLines: [
      { text: 'anselm@ubuntu:~/ascii-art$ go run . --color=cyan "SYSTEMS"', color: 'text-accentCyan' },
      { text: 'Parsing banner font metrics [height: 8 lines]...', color: 'text-slate-400' },
      { text: 'Applying ANSI color escape sequences...', color: 'text-slate-400' },
      { text: 'Rendered 56 glyphs in 0.18ms (0 allocs/op)', color: 'text-accentGreen' },
    ],
    description:
      'Algorithmic command-line ASCII art rendering engine written in Go. Utilizes modular internal processor packages, file scanner APIs, and custom terminal ANSI color-coding flags.',
    details: [
      'Modular internal/processor architecture for clean separation of concerns.',
      'Custom CLI flag parsing for targeted substring ANSI colorization.',
      'Zero external dependencies using Go standard library scanner APIs.',
    ],
    image: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=1200&h=800&fit=crop',
    ],
    tech: ['Go', 'CLI', 'ANSI', 'Standard Lib'],
    github: 'https://github.com/anselmobilor',
  },
  {
    title: 'PulseCrypt Mobile',
    meta: 'app.config.ts',
    isCodeView: false,
    description:
      'Cross-platform native fitness and biometric tracking application engineered with React Native, Expo Router, and TypeScript for fluid 60fps mobile interactions.',
    details: [
      'File-based navigation powered by Expo Router and TypeScript.',
      'Responsive utility styling with NativeWind and custom Lucide iconography.',
      'Optimized state management for offline-first workout logging.',
    ],
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=1200&h=800&fit=crop',
    ],
    tech: ['React Native', 'Expo', 'TypeScript', 'NativeWind'],
    github: 'https://github.com/anselmobilor',
    demo: 'https://pulsecrypt-demo.example.com',
  },
];

const ProjectCard = ({ project, index, onOpen }) => {
  const [imgError, setImgError] = useState(false);
  const demoUrl = normalizeUrl(project.demo);
  const codeUrl = normalizeUrl(project.github);

  return (
    <article className="group bg-bgCard border border-white/5 flex flex-col justify-between hover:border-accentCyan/30 transition-all duration-300 rounded-sm overflow-hidden shadow-lg hover:shadow-accentCyan/5">
      <div>
        {/* Media / Terminal Header */}
        <div
          onClick={() => onOpen(project)}
          role="button"
          tabIndex={0}
          aria-label={`Inspect ${project.title} details`}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpen(project);
            }
          }}
          className="relative h-48 bg-[#0b0f19] border-b border-white/5 overflow-hidden cursor-pointer"
        >
          {project.isCodeView ? (
            <div className="h-full p-4 font-mono text-[11px] leading-relaxed flex flex-col justify-between select-none">
              <div className="space-y-1.5">
                {project.terminalLines?.map((line, i) => (
                  <p key={i} className={`${line.color} truncate`}>
                    {line.text}
                  </p>
                ))}
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-600 pt-2 border-t border-white/5">
                <span>MEM: 4.2MB</span>
                <span>v1.0.0-stable</span>
              </div>
            </div>
          ) : imgError ? (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-bgCard to-slate-900 text-textMuted">
              <Terminal className="w-8 h-8 text-accentCyan/40" />
              <span className="font-mono text-[11px]">{project.meta}</span>
            </div>
          ) : (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              loading="lazy"
              decoding="async"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105 opacity-85 group-hover:opacity-100"
            />
          )}

          {/* Subtle gradient & Hover Expand Pill */}
          <div className="absolute inset-0 bg-gradient-to-t from-bgCard via-transparent to-transparent opacity-60 pointer-events-none" />
          <div className="absolute inset-0 flex items-center justify-center bg-bgDark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-[2px]">
            <span className="px-3.5 py-1.5 bg-bgDark border border-accentCyan/40 text-accentCyan font-mono text-xs flex items-center gap-1.5 shadow-xl">
              Inspect Architecture <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="font-mono text-[10px] text-accentCyan/60 block mb-1">
                // {String(index + 1).padStart(2, '0')}
              </span>
              <h3
                onClick={() => onOpen(project)}
                className="text-lg sm:text-xl font-bold tracking-tight text-white group-hover:text-accentCyan transition-colors cursor-pointer"
              >
                {project.title}
              </h3>
            </div>

            {/* Quick Action Icons */}
            <div className="flex items-center gap-2.5 text-textMuted shrink-0 pt-1">
              {codeUrl && (
                <a
                  href={codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} source code`}
                  className="hover:text-accentCyan transition-colors"
                >
                  <Code2 className="w-4 h-4" />
                </a>
              )}
              {demoUrl && (
                <a
                  href={demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live demo`}
                  className="hover:text-accentCyan transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          <ul className="space-y-2 text-xs text-textMuted">
            {project.details.map((detail, idx) => (
              <li key={idx} className="flex items-start gap-2 leading-relaxed">
                <span className="text-accentCyan mt-0.5">▹</span>
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Terminal Style Tech Footer */}
      <div className="mx-5 sm:mx-6 mb-5 sm:mb-6 p-3 bg-[#0b0f19] border border-white/5 font-mono text-[11px]">
        <div className="flex justify-between items-center text-slate-500 mb-2">
          <div className="flex gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-500/50" />
            <span className="w-2 h-2 rounded-full bg-yellow-500/50" />
            <span className="w-2 h-2 rounded-full bg-green-500/50" />
          </div>
          <span className="text-[10px]">{project.meta}</span>
        </div>
        <div className="text-accentCyan flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span key={t}>[{t}]</span>
          ))}
        </div>
      </div>
    </article>
  );
};

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/5 pb-6">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-accentCyan mb-2">
            Selected Works — {String(PROJECTS.length).padStart(2, '0')} Modules
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">Featured Projects</h2>
        </div>
        <p className="text-textMuted text-xs sm:text-sm max-w-md">
          Production-grade web, mobile, and CLI systems engineered for performance and reliability.
        </p>
      </div>

      {/* Responsive Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
            onOpen={setSelectedProject}
          />
        ))}
      </div>

      {/* Lazy-Loaded Case Study Modal */}
      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectDetailDialog
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        </Suspense>
      )}
    </div>
  );
}