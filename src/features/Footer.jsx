import React from 'react';

export default function Footer() {
  return (
    <footer className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-12 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-slate-500 mt-32">
      <div>
        © 2026 Anselm Obilor. Built for performance.
      </div>
      <div className="flex gap-6">
        <a href="#" className="hover:text-white transition-colors">GitHub</a>
        <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
        <button 
          onClick={() => navigator.clipboard.writeText('your.email@example.com')} 
          className="hover:text-white transition-colors"
        >
          Copy Email
        </button>
      </div>
    </footer>
  );
}
