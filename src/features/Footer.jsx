import React, { useState } from 'react';

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const email = 'anselmco.lr@gmail.com';

  const handleCopy = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-12 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-slate-500 mt-32">
      <div>© 2026 Anselm Obilor. Built for performance.</div>
      <div className="flex flex-wrap items-center gap-6">
        <a
          href="https://github.com/anxem"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition-colors"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/chibuzor-obilor-4114421b"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition-colors"
        >
          LinkedIn
        </a>
        <a
          href="https://youtube.com/@anselmobilor"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition-colors"
        >
          YouTube
        </a>
        <button
          onClick={handleCopy}
          className="hover:text-accentCyan transition-colors cursor-pointer"
        >
          {copied ? 'Copied!' : 'Copy Email'}
        </button>
      </div>
    </footer>
  );
}