import React from 'react';
import { ExternalLink, Dumbbell, Map } from 'lucide-react';

const MVPLogo = () => (
  <svg viewBox="0 0 400 140" className="w-full h-full filter drop-shadow-md" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="mvpWhite" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="100%" stopColor="#e2e8f0" />
      </linearGradient>
    </defs>
    
    {/* M */}
    <path d="M20 100 V20 H50 L85 70 L120 20 H150 V100 H120 V55 L85 100 L50 55 V100 H20 Z" fill="url(#mvpWhite)"/>
    
    {/* Shield Icon */}
    <g transform="translate(160, 15)">
      {/* Base Shield Shape */}
      <path d="M0 0 H80 L40 85 L0 0 Z" fill="#0f172a" />
      
      {/* Top Red Section */}
      <path d="M5 5 H75 L40 45 L5 5 Z" fill="#b91c1c"/>
      
      {/* Bottom Blue Section */}
      <path d="M5 5 L40 45 L75 5 L40 80 L5 5 Z" fill="#1e40af"/>
      
      {/* Clean divide adjustment */}
      <path d="M5 5 H75 L40 42 Z" fill="#b91c1c"/> 
      
      {/* Star */}
      <path d="M40 12 L45 28 H60 L48 36 L53 50 L40 42 L27 50 L32 36 L20 28 H35 L40 12 Z" fill="white"/>
    </g>
    
    {/* P */}
    <path d="M250 100 V20 H300 C330 20 340 35 340 55 C340 75 330 90 300 90 H280 V100 H250 Z M280 45 V65 H300 C305 65 308 62 308 55 C308 48 305 45 300 45 H280 Z" fill="url(#mvpWhite)"/>

    {/* Subtitle */}
    <text x="200" y="130" textAnchor="middle" fill="#94a3b8" fontSize="14" fontFamily="sans-serif" fontWeight="bold" letterSpacing="0.25em">MERGING VETS & PLAYERS</text>
  </svg>
);

const VibeLogo = () => (
  <svg viewBox="0 0 400 140" className="w-full h-full filter drop-shadow-md" xmlns="http://www.w3.org/2000/svg">
    <style>
      {`
        .vibe-font { font-family: 'Verdana', sans-serif; font-weight: 900; font-style: italic; }
      `}
    </style>
    
    {/* 99.7 */}
    <text x="10" y="90" fill="#fbbf24" fontSize="85" className="vibe-font" stroke="#fff" strokeWidth="2">99.7</text>
    
    {/* ViBE */}
    <text x="210" y="90" fill="white" fontSize="70" className="vibe-font">ViBE</text>
    
    {/* FM */}
    <text x="365" y="45" fill="#fbbf24" fontSize="30" className="vibe-font" transform="rotate(-15 365 45)">FM</text>
    
    {/* Location Subtext */}
    <text x="285" y="125" textAnchor="middle" fill="#3b82f6" fontSize="16" fontFamily="sans-serif" letterSpacing="0.1em" fontWeight="bold">LAS VEGAS</text>
    
    {/* Swoosh */}
    <path d="M50 110 Q 200 135 350 100" stroke="#fbbf24" strokeWidth="6" fill="none" strokeLinecap="round" />
  </svg>
);

const Sponsors: React.FC = () => {
  return (
    <section id="sponsors" className="py-20 relative z-10 bg-gradient-to-b from-[#0a1128] to-[#020617]">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-900/30 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-red-900/30 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-western text-white drop-shadow-md">Our Partners</h2>
          <div className="w-24 h-1 bg-patriotic-gold mx-auto rounded-full shadow-[0_0_10px_#fbbf24]"></div>
          <p className="text-slate-400 font-serif max-w-2xl mx-auto">
            Proudly supported by organizations dedicated to our community and heroes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          
          {/* MVP Card */}
          <div className="group relative bg-[#051b38]/60 backdrop-blur-md border border-white/10 rounded-sm p-8 md:p-10 overflow-hidden hover:border-patriotic-red/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(185,28,28,0.15)] flex flex-col h-full">
            {/* MVP Striping */}
            <div className="absolute top-0 left-0 w-2 h-full bg-patriotic-red"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-[40px] group-hover:bg-white/10 transition-all"></div>

            <div className="flex flex-col h-full">
              <div className="flex items-start justify-between mb-8">
                {/* Logo Area */}
                <div className="w-48 md:w-56 h-auto">
                   <MVPLogo />
                </div>
                <span className="hidden md:block bg-patriotic-red/20 text-patriotic-red border border-patriotic-red/30 px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest self-start">Non-Profit</span>
              </div>

              <div className="space-y-4 flex-grow relative z-10">
                <p className="text-slate-300 font-light leading-relaxed">
                  Founded by <strong className="text-white">Jay Glazer</strong> and <strong className="text-white">Nate Boyer</strong>, MVP empowers combat veterans and professional athletes to thrive when the uniform comes off.
                </p>
                <div className="bg-black/20 p-4 rounded border-l-2 border-patriotic-gold">
                  <h4 className="text-white font-bold uppercase text-xs tracking-wider mb-2 flex items-center gap-2">
                    <Dumbbell className="w-3 h-3 text-patriotic-gold" /> The Mission
                  </h4>
                  <p className="text-sm text-slate-400">
                    Connecting heroes through fitness, health, and wellness programs. Creating a new team to tackle transition together.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <a 
                  href="https://vetsandplayers.org" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-white hover:text-patriotic-red font-bold uppercase tracking-widest text-sm transition-colors group-hover:translate-x-2 duration-300"
                >
                  VetsAndPlayers.org <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* ViBE 99.7 Card */}
          <div className="group relative bg-[#051b38]/60 backdrop-blur-md border border-white/10 rounded-sm p-8 md:p-10 overflow-hidden hover:border-blue-500/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] flex flex-col h-full">
            {/* ViBE Striping */}
            <div className="absolute top-0 left-0 w-2 h-full bg-blue-600"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/5 rounded-full blur-[40px] group-hover:bg-yellow-400/10 transition-all"></div>

            <div className="flex flex-col h-full">
               <div className="flex items-start justify-between mb-8">
                 {/* Logo Area */}
                <div className="w-56 md:w-64 h-auto">
                   <VibeLogo />
                </div>
                <span className="hidden md:block bg-blue-900/40 text-blue-400 border border-blue-500/30 px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest self-start">Media Partner</span>
              </div>

              <div className="space-y-4 flex-grow relative z-10">
                <p className="text-slate-300 font-light leading-relaxed">
                  The pulse of the region. As part of the <strong className="text-white">Highway Radio Group</strong>, ViBE brings the energy to Las Vegas and beyond.
                </p>
                
                <div className="grid grid-cols-2 gap-2 mt-2">
                   <div className="bg-black/20 p-2 rounded text-center border border-white/5">
                      <p className="text-[10px] text-slate-500 uppercase font-bold">Las Vegas</p>
                      <p className="text-white font-bold">99.7 FM</p>
                   </div>
                   <div className="bg-black/20 p-2 rounded text-center border border-white/5">
                      <p className="text-[10px] text-slate-500 uppercase font-bold">Laughlin</p>
                      <p className="text-white font-bold">98.9 FM</p>
                   </div>
                </div>
                
                <div className="flex items-center gap-2 text-xs text-slate-500 font-mono mt-2">
                   <Map className="w-3 h-3" />
                   <span>Broadcasting across CA | NV | AZ</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <a 
                  href="https://www.vibefm.vegas" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-white hover:text-blue-400 font-bold uppercase tracking-widest text-sm transition-colors group-hover:translate-x-2 duration-300"
                >
                  www.vibefm.vegas <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Sponsors;