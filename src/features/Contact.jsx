import React from 'react';

export default function Contact() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start bg-bgCard/30 border border-white/5 p-8 md:p-12">
      <div className="lg:col-span-5 space-y-6">
        <div className="text-xs font-mono uppercase tracking-widest text-accentCyan">Connect</div>
        <h2 className="text-4xl font-extrabold">Initiate Contact.</h2>
        <p className="text-textMuted text-sm leading-relaxed">
          Whether it's a structural technical inquiry, a potential engineering collaboration, or an opportunity—my inbox is configured for high-signal conversation.
        </p>
        
        <div className="flex gap-3 pt-4">
          {['</>', '@', '👥'].map((icon, idx) => (
            <div key={idx} className="w-10 h-10 border border-white/5 bg-[#0b0f19] flex items-center justify-center text-xs font-mono text-textMuted hover:border-accentCyan/40 hover:text-white transition-colors cursor-pointer">
              {icon}
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-7 w-full">
        <form className="space-y-5 font-mono text-xs" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <label className="text-slate-500 uppercase tracking-wider block">Full Name</label>
            <input 
              type="text" 
              placeholder="John Doe" 
              className="w-full bg-[#0b0f19] border border-white/5 px-4 py-3 text-white focus:outline-none focus:border-accentCyan/50 transition-colors"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-slate-500 uppercase tracking-wider block">Email Address</label>
            <input 
              type="email" 
              placeholder="john@domain.com" 
              className="w-full bg-[#0b0f19] border border-white/5 px-4 py-3 text-white focus:outline-none focus:border-accentCyan/50 transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="text-slate-500 uppercase tracking-wider block">Message</label>
            <textarea 
              rows="4" 
              placeholder="Briefly describe your proposal..." 
              className="w-full bg-[#0b0f19] border border-white/5 px-4 py-3 text-white focus:outline-none focus:border-accentCyan/50 transition-colors resize-none"
            />
          </div>

          <button className="w-full border border-accentCyan bg-accentCyan/5 text-accentCyan py-3 font-bold tracking-widest hover:bg-accentCyan/10 transition-colors uppercase">
            Transmit Message
          </button>
        </form>
      </div>
    </div>
  );
}
