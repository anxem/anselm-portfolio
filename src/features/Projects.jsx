import React from 'react';

const projectList = [
  {
    title: "Cross-Platform Fitness App",
    isCodeView: false,
    details: [
      "End-to-end encryption for user biometrics.",
      "Real-time cloud sync with Firebase backend.",
      "Custom animation engine for workout routines."
    ],
    tech: ["React Native", "Firebase", "Tailwind"],
    meta: "stack.sh"
  },
  {
    title: "Go-Perform CLI",
    isCodeView: true,
    details: [
      "Low-latency system monitoring with zero-overhead Go.",
      "Real-time C-bindings for kernel-level metrics.",
      "Custom terminal dashboard using Termui library."
    ],
    tech: ["Go", "C", "Termui"],
    meta: "build.cmd"
  },
  {
    title: "Syntax Landing Page",
    isCodeView: false,
    details: [
      "Server-side rendering for optimal Core Web Vitals.",
      "Framer Motion orchestration for fluid layouts.",
      "Strict Type-safety across all dynamic components."
    ],
    tech: ["Next.js", "Framer Motion", "TypeScript"],
    meta: "next.config.js"
  }
];

export default function Projects() {
  return (
    <div className="space-y-8 sm:space-y-12">
      <div>
        <div className="text-xs font-mono uppercase tracking-widest text-accentCyan mb-2">Selected Works</div>
        <h2 className="text-2xl sm:text-4xl font-bold">Featured Projects</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projectList.map((proj, i) => (
          <div key={i} className="bg-bgCard border border-white/5 flex flex-col justify-between hover:border-accentCyan/20 transition-all duration-300 rounded-sm overflow-hidden">
            <div>
              {proj.isCodeView ? (
                <div className="h-44 sm:h-48 bg-[#0b0f19] p-4 font-mono text-[10px] sm:text-[11px] text-slate-400 border-b border-white/5 overflow-x-auto whitespace-pre">
                  <p className="text-accentCyan">root@anselm:~# ./go-perform --top</p>
                  <p className="mt-2">CPU USAGE:  [||||||||---] 72%</p>
                  <p>RAM:        [|||--------] 28%</p>
                  <p>DISK IO:    [||||||||||-] 89%</p>
                  <p className="text-slate-500 mt-2">Analyzing system interrupts...</p>
                  <p className="text-right text-slate-600 mt-2 sm:mt-4">v1.4.2-stable</p>
                </div>
              ) : (
                <div className="h-44 sm:h-48 bg-slate-800 border-b border-white/5 flex items-center justify-center text-xs text-textMuted bg-gradient-to-br from-bgCard to-slate-900 px-4 text-center">
                  [ Visual Mock Asset Display ]
                </div>
              )}

              <div className="p-4 sm:p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight">{proj.title}</h3>
                  <span className="text-textMuted hover:text-accentCyan text-sm font-mono cursor-pointer">&lt;&gt;</span>
                </div>

                <ul className="space-y-2 text-xs text-textMuted list-inside list-disc">
                  {proj.details.map((detail, idx) => (
                    <li key={idx} className="leading-relaxed">{detail}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mx-4 sm:mx-6 mb-4 sm:mb-6 p-3 bg-[#0b0f19] border border-white/5 font-mono text-[10px] sm:text-[11px]">
              <div className="flex justify-between text-slate-500 mb-2">
                <div className="flex gap-1"><span className="w-1.5 h-1.5 rounded-full bg-red-500/40"/><span className="w-1.5 h-1.5 rounded-full bg-yellow-500/40"/></div>
                <span>{proj.meta}</span>
              </div>
              <div className="text-accentCyan flex flex-wrap gap-1">
                {proj.tech.map((t, idx) => <span key={idx}>[{t}]</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
