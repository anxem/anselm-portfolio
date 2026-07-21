import React from 'react';

const subsystems = [
  {
    cat: "FRONTEND_ENGINEERING",
    sub: "L01_SUBSYSTEM",
    items: [
      { id: "01", name: "JavaScript" },
      { id: "02", name: "React / Next.js" },
      { id: "03", name: "React Native" },
      { id: "04", name: "HTML5 / CSS3" }
    ]
  },
  {
    cat: "SYSTEMS_ARCHITECTURE",
    sub: "L02_SUBSYSTEM",
    items: [
      { id: "05", name: "Go (Golang)" },
      { id: "06", name: "C Programming" }
    ]
  },
  {
    cat: "INFRASTRUCTURE_&_OPS",
    sub: "L03_SUBSYSTEM",
    items: [
      { id: "07", name: "Git VCS" },
      { id: "08", name: "Docker / K8s" },
      { id: "09", name: "Agile / Scrum" }
    ]
  }
];

export default function Stack() {
  return (
    <div className="space-y-12">
      <div>
        <div className="text-xs font-mono uppercase tracking-widest text-accentGreen mb-2">• SYSTEM STATUS: OPTIMIZED</div>
        <h2 className="text-3xl md:text-4xl font-bold">Stack Architecture</h2>
        <p className="text-textMuted text-sm max-w-xl mt-2">A granular breakdown of competencies driving my engineering workflow.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Grid Components */}
        <div className="lg:col-span-8 space-y-8">
          {subsystems.map((section, idx) => (
            <div key={idx} className="space-y-3">
              <div className="flex justify-between font-mono text-xs text-slate-500 border-l-2 border-accentCyan pl-2">
                <span>{section.cat}</span>
                <span>{section.sub}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {section.items.map((item) => (
                  <div key={item.id} className="bg-bgCard border border-white/5 p-4 rounded-sm relative group hover:border-accentCyan/30 transition-colors">
                    <span className="absolute top-2 right-3 font-mono text-[10px] text-slate-600">{item.id}</span>
                    <div className="text-sm font-medium pt-2">{item.name}</div>
                    <div className="w-full bg-slate-800 h-[2px] mt-4 overflow-hidden">
                      <div className="bg-accentCyan h-full w-[80%] group-hover:w-full transition-all duration-500" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Right Dashboard Telemetry Widget */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#0b0f19] border border-white/5 rounded-sm p-4 font-mono text-xs text-slate-400">
            <div className="flex justify-between border-b border-white/5 pb-2 text-slate-500">
              <span className="text-accentCyan">main.go</span>
              <span>128kb</span>
            </div>
            <pre className="mt-3 text-[11px] overflow-x-auto text-slate-300">
{`package main

import "internal/stack"

func initEngine() {
  engine := stack.NewCore({
    Latency: "< 5ms",
    Optimized: true,
    Safety: "Memory-Safe",
  })
}`}
            </pre>
          </div>

          <div className="bg-bgCard border border-white/5 p-4 rounded-sm space-y-4">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-accentCyan">ANALYTICS_OVERLAY</span>
              <span className="text-accentCyan">99.8%</span>
            </div>
            <div className="h-20 flex items-end gap-2 px-2 pt-2 bg-[#0b0f19] border border-white/5">
              <div className="w-full bg-accentCyan/20 h-[40%]" />
              <div className="w-full bg-accentCyan/40 h-[60%]" />
              <div className="w-full bg-accentCyan h-[90%]" />
              <div className="w-full bg-accentCyan/60 h-[75%]" />
              <div className="w-full bg-accentCyan h-[98%]" />
            </div>
            <p className="text-[11px] text-textMuted font-mono leading-relaxed">
              Memory allocation profiles indicate near zero overhead across standard systems.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
