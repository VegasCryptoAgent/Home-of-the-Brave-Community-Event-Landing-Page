import React from 'react';
import { Star, Facebook, Twitter, Instagram } from 'lucide-react';

const DigitalFlyer: React.FC = () => {
  const shareUrl = "https://www.homeofthebravetv.com";
  const shareText = "Join us for the Home of the Brave Community Celebration! Nov 30 at Container Park.";

  const handleShare = (platform: string) => {
    let url = '';
    switch (platform) {
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
        break;
      case 'instagram':
        // Instagram web sharing is limited, pointing to main site or a placeholder
        url = 'https://www.instagram.com/';
        break;
    }
    if (url) {
      window.open(url, '_blank', 'width=600,height=400');
    }
  };

  return (
    <div className="relative w-full max-w-md mx-auto perspective-1000 group">
      {/* Card Container with Tilt/Glow Effect */}
      <div className="relative bg-gradient-to-b from-[#051b38] to-[#020617] border-4 border-double border-patriotic-gold rounded-sm shadow-[0_0_60px_rgba(251,191,36,0.15)] p-6 overflow-hidden transform transition-all duration-500 hover:scale-[1.02] hover:rotate-1">
        
        {/* Background Decorative Elements with Animation */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1535406208535-1429839cfd13?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay animate-slow-zoom"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/20 to-red-900/20 mix-blend-overlay animate-pulse-glow pointer-events-none"></div>
        
        {/* Corner Accents */}
        <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-white/30"></div>
        <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-white/30"></div>
        <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-white/30"></div>
        <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-white/30"></div>
        
        {/* Patriotic Banner Top */}
        <div className="absolute top-0 left-0 w-full h-1.5 flex">
          <div className="w-1/3 bg-patriotic-red"></div>
          <div className="w-1/3 bg-white"></div>
          <div className="w-1/3 bg-blue-600"></div>
        </div>

        {/* Logo Area */}
        <div className="relative z-10 text-center mb-8 mt-4">
          <div className="inline-block relative">
             <div className="absolute -inset-4 bg-patriotic-red transform -skew-x-12 opacity-90 border-2 border-patriotic-gold shadow-lg"></div>
             <h2 className="relative text-3xl md:text-5xl font-western text-white drop-shadow-md tracking-wider border-b-2 border-white/50 pb-1 mb-1">
               HOME
             </h2>
             <div className="relative text-xl font-serif italic text-patriotic-gold -mt-2 drop-shadow-sm">of the</div>
             <h2 className="relative text-4xl md:text-6xl font-black font-sans text-white tracking-tighter uppercase drop-shadow-[2px_2px_0_#b91c1c]">
               BRAVE
             </h2>
          </div>
          <p className="text-white/60 text-[10px] tracking-[0.4em] mt-5 uppercase font-bold">Official Invitation</p>
        </div>

        {/* Main Title */}
        <div className="relative z-10 text-center space-y-2 mb-8 border-y border-white/10 py-6 bg-white/5 backdrop-blur-sm">
          <h1 className="text-2xl font-bold text-white uppercase drop-shadow-lg leading-tight tracking-wide font-serif">
            A Community <br/>
            <span className="text-patriotic-gold text-3xl block mt-1">Celebration</span>
          </h1>
          <div className="w-16 h-0.5 bg-patriotic-red mx-auto my-3"></div>
          <p className="text-sm text-blue-200 uppercase font-semibold tracking-wider">
            Honoring <br/>
            <span className="text-lg text-white font-bold">Veterans & Families</span>
          </p>
        </div>

        {/* Date / Location Badge */}
        <div className="relative z-10 bg-gradient-to-r from-patriotic-gold via-amber-400 to-patriotic-gold rounded-sm p-0.5 shadow-lg mx-4">
            <div className="bg-[#051b38] p-4 text-center">
              <h3 className="text-2xl font-western text-white uppercase tracking-widest">Nov 30</h3>
              <p className="text-patriotic-gold font-bold text-lg font-serif">12 PM — 4 PM</p>
              <p className="text-slate-300 font-bold uppercase text-[10px] tracking-wider mt-2">Downtown Container Park</p>
            </div>
        </div>

        {/* Social Share Buttons */}
        <div className="relative z-20 mt-8 flex justify-center items-center gap-4">
          <button 
            onClick={(e) => { e.stopPropagation(); handleShare('facebook'); }}
            className="group/btn relative bg-blue-700 p-2.5 rounded-full text-white shadow-lg border border-white/20 hover:scale-110 transition-transform overflow-hidden"
            aria-label="Share on Facebook"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform"></div>
            <Facebook className="w-5 h-5 relative z-10" />
          </button>
          
          <button 
            onClick={(e) => { e.stopPropagation(); handleShare('twitter'); }}
            className="group/btn relative bg-sky-500 p-2.5 rounded-full text-white shadow-lg border border-white/20 hover:scale-110 transition-transform overflow-hidden"
            aria-label="Share on Twitter"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform"></div>
            <Twitter className="w-5 h-5 relative z-10" />
          </button>

          <button 
            onClick={(e) => { e.stopPropagation(); handleShare('instagram'); }}
            className="group/btn relative bg-gradient-to-tr from-yellow-500 via-red-500 to-purple-600 p-2.5 rounded-full text-white shadow-lg border border-white/20 hover:scale-110 transition-transform overflow-hidden"
            aria-label="Share on Instagram"
          >
             <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform"></div>
            <Instagram className="w-5 h-5 relative z-10" />
          </button>
        </div>

        {/* Footer Stars */}
        <div className="absolute bottom-3 left-0 w-full flex justify-center space-x-3 opacity-30 z-10">
           <Star className="text-white w-3 h-3" fill="currentColor" />
           <Star className="text-white w-4 h-4" fill="currentColor" />
           <Star className="text-white w-3 h-3" fill="currentColor" />
        </div>
      </div>
    </div>
  );
};

export default DigitalFlyer;