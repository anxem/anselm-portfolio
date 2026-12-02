import React from 'react';

const history = [
  { year: "Foundations",
    tag: "Nerdyeye Institute",
    title: "Full-Stack development Training",
    desc: "Transitioned into software development through Full-Stack training at Nerdyeye, mastering core web architecture, databases, and end-to-end application logic."
  },
  { year: "Self-Driven Growth",
    tag: "Continuous Learning",
    title: "Modern Frontend, Mobile & Systems",
    desc: "Expanded my toolkit through self-directed learning and real-world projects—building native mobile apps in React Native, AI workflows in Python/FastAPI, and CLI tools in Go."
  },
  { year: "CURRENT",
    tag: "Learn2Earn Fellowship",
    title: "Software Engineer & Product Builder",
    desc: "Optimizing code matrices for collaboration, workflows, CI/CD pipelines, and production code." }
];

export default function About() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-5 space-y-4 sm:space-y-6">
        <div className="text-xs font-mono uppercase tracking-widest text-accentCyan">About Me</div>
        <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">Precision in Logic.<br/>Structure in Design.</h2>
        <p className="text-textMuted text-xs sm:text-sm leading-relaxed">
          From studying Mechanical Engineering to building software, my path has always been driven by curiosity and a desire to understand how things work under the hood. After earning my Ordinary National Diploma, I pivoted into tech with a Full-Stack Development program at Nerdyeye—and I've spent every day since sharpening my craft through self-paced learning and hands-on building.
        </p>
        <p className="text-textMuted text-xs sm:text-sm leading-relaxed">
          Today, I focus on creating responsive web and mobile experiences with React and React Native, backed by reliable APIs and CLI tools in Python and Go — applying the same structured, problem-solving discipline from my engineering background to every line of code.
        </p>
      
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/5 border border-white/5 font-mono text-xs mt-6">
          <div className="bg-bgDark p-3 sm:p-4">
            <span className="text-accentCyan block text-[10px] mb-1">SYSTEMS</span>
            C++ / Go / Linux
          </div>
          <div className="bg-bgDark p-3 sm:p-4">
            <span className="text-accentCyan block text-[10px] mb-1">ARCHITECTURE</span>
            Distributed Frameworks
          </div>
          <div className="bg-bgDark p-3 sm:p-4">
            <span className="text-accentCyan block text-[10px] mb-1">FRONTEND</span>
            React / Tailwind / TS
          </div>
          <div className="bg-bgDark p-3 sm:p-4">
            <span className="text-accentCyan block text-[10px] mb-1">DATABASE</span>
            PostgreSQL / Redis
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 relative pl-6 sm:pl-8 border-l border-white/10 space-y-8 sm:space-y-10 mt-4 lg:mt-0">
        {history.map((milestone, idx) => (
          <div key={idx} className="relative group">
            <div className="absolute -left-[31px] sm:-left-[37px] top-1.5 w-3.5 h-3.5 sm:w-4 sm:h-4 bg-bgDark border-2 border-accentCyan rotate-45 flex items-center justify-center transition-colors group-hover:bg-accentCyan" />
            
            <div className="font-mono text-[11px] sm:text-xs text-accentCyan mb-1">
              {milestone.year} — <span className="text-slate-500">{milestone.tag}</span>
            </div>
            <h3 className="text-base sm:text-lg font-bold group-hover:text-accentCyan transition-colors">{milestone.title}</h3>
            <p className="text-textMuted text-xs sm:text-sm mt-1 leading-relaxed">{milestone.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
