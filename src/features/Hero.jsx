import React from 'react';
import profileImg from '../assets/anselm.jpg';

export default function Hero() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-4 sm:pt-8 min-h-[calc(100vh-100px)]">
      <div className="lg:col-span-7 space-y-6">
        <div className="inline-flex items-center gap-2 border border-accentCyan/20 bg-accentCyan/5 px-3 py-1 rounded-full text-xs font-mono text-accentCyan">
          <span className="w-2 h-2 rounded-full bg-accentCyan animate-pulse" />
          Available for select projects
        </div>
        
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight sm:leading-none">
          Hello, I'm <span className="text-accentCyan block sm:inline">Anselm Obilor</span>.
        </h1>
        
        <p className="text-textMuted text-base sm:text-lg max-w-xl leading-relaxed">
          Building highly responsive user interfaces across web and mobile, backed by efficient systems. 
          I specialize in architecting performant digital experiences with technical precision.
        </p>
        
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 pt-2 sm:pt-4 font-mono text-sm">
          <button 
            onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
            className="border border-accentCyan bg-accentCyan/5 text-accentCyan px-6 py-3 hover:bg-accentCyan/20 transition-all text-center"
          >
            View Work
          </button>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-textMuted hover:text-white transition-colors py-2 text-center"
          >
            Let's Connect
          </button>
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border border-white/5 bg-bgCard/40 p-4 sm:p-6 mt-8 sm:mt-12 max-w-2xl">
          <div className="border-b sm:border-b-0 sm:border-r border-white/5 pb-3 sm:pb-0">
            <div className="text-[10px] sm:text-xs font-mono text-textMuted uppercase">Stack</div>
            <div className="text-accentCyan font-medium mt-0.5 text-sm sm:text-base">React/Next.js</div>
          </div>
          <div className="border-b sm:border-b-0 sm:border-r border-white/5 pb-3 sm:pb-0">
            <div className="text-[10px] sm:text-xs font-mono text-textMuted uppercase">Architecture</div>
            <div className="text-accentCyan font-medium mt-0.5 text-sm sm:text-base">Headless/API</div>
          </div>
          <div>
            <div className="text-[10px] sm:text-xs font-mono text-textMuted uppercase">Efficiency</div>
            <div className="text-accentCyan font-medium mt-0.5 text-sm sm:text-base">99+ Perf</div>
          </div>
        </div>
      </div>

      {/* Profile Image & Terminal Block Container */}
      <div className="lg:col-span-5 relative flex flex-col items-center justify-center mt-6 lg:mt-0">
        <div className="relative w-64 sm:w-80 h-80 sm:h-96 overflow-hidden border-2 border-accentCyan/40 bg-slate-900 shadow-2xl [clip-path:polygon(50%_0%,_100%_25%,_100%_75%,_50%_100%,_0%_75%,_0%_25%)]">
          <img 
            src={profileImg} 
            alt="Anselm Obilor" 
            className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-500 ease-in-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bgDark via-transparent to-transparent z-10 opacity-60 pointer-events-none" />
        </div>

        
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:-left-4 w-64 sm:w-72 bg-[#121824] border border-white/10 rounded-md p-3 sm:p-4 font-mono text-[11px] sm:text-xs shadow-2xl z-20">
          <div className="flex gap-1.5 pb-2 sm:pb-3">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-red-500/80" />
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-yellow-500/80" />
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-green-500/80" />
          </div>
          <div className="text-slate-400">
            <p><span className="text-purple-400">const</span> engineer = {'{'}</p>
            <p className="pl-3 sm:pl-4">name: <span className="text-emerald-400">'Anselm'</span>,</p>
            <p className="pl-3 sm:pl-4">status: <span className="text-emerald-400">'Building'</span>,</p>
            <p className="pl-3 sm:pl-4">stack: [<span className="text-emerald-400">'React', 'Go'</span>]</p>
            <p>{'}'};</p>
          </div>
        </div>
      </div>
    </div>
  );
}
