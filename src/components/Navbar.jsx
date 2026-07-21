import React, { useState } from 'react';

export default function Navbar({ activeSection, setActiveSection }) {
  const [isOpen, setIsOpen] = useState(false);
  const navItems = ['Work', 'Stack', 'About', 'Contact'];

  const scrollTo = (id) => {
    setActiveSection(id.toLowerCase());
    setIsOpen(false);
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-bgDark/90 backdrop-blur-md border-b border-white/5 px-4 sm:px-8 lg:px-24 py-4 flex items-center justify-between">
      <div 
        onClick={() => scrollTo('home')} 
        className="text-lg sm:text-xl font-bold tracking-tight cursor-pointer hover:opacity-80 transition-opacity"
      >
        {"< anXem \\ >"}
      </div>
      
      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm text-textMuted">
        {navItems.map((item) => (
          <button
            key={item}
            onClick={() => scrollTo(item)}
            className={`transition-colors relative py-1 hover:text-white ${
              activeSection === item.toLowerCase() ? 'text-white' : ''
            }`}
          >
            {item}
            {activeSection === item.toLowerCase() && (
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accentCyan" />
            )}
          </button>
        ))}
        <button 
          onClick={() => scrollTo('contact')}
          className="border border-accentCyan text-accentCyan px-4 py-1.5 rounded-sm hover:bg-accentCyan/10 transition-colors font-mono text-xs"
        >
          Hire Me
        </button>
      </div>

      {/* Mobile Hamburger Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden text-textMuted hover:text-white p-2"
        aria-label="Toggle Menu"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-bgDark/95 border-b border-white/10 p-6 flex flex-col gap-4 md:hidden shadow-2xl">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className="text-left font-mono text-sm py-2 text-textMuted hover:text-accentCyan"
            >
              // {item}
            </button>
          ))}
          <button 
            onClick={() => scrollTo('contact')}
            className="border border-accentCyan text-accentCyan w-full py-2.5 rounded-sm text-center font-mono text-xs mt-2"
          >
            Hire Me
          </button>
        </div>
      )}
    </nav>
  );
}
