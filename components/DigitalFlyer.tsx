import React, { useRef, useState } from 'react';
import { Star, Facebook, Twitter, Instagram, Share2 } from 'lucide-react';

const DigitalFlyer: React.FC = () => {
  const shareUrl = "https://www.homeofthebravetv.com";
  const shareText = "Join us for the Home of the Brave Community Celebration! Nov 30 at Container Park.";
  
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate rotation (max 20 degrees for more drama)
    const rotateX = ((y - centerY) / centerY) * -20;
    const rotateY = ((x - centerX) / centerX) * 20;
    
    setRotate({ x: rotateX, y: rotateY });
    setGlowPos({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 });
  };

  const handleMouseEnter = () => setIsHovering(true);

  const handleMouseLeave = () => {
    setIsHovering(false);
    setRotate({ x: 0, y: 0 });
    setGlowPos({ x: 50, y: 50 });
  };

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
        url = 'https://www.instagram.com/';
        break;
    }
    if (url) {
      window.open(url, '_blank', 'width=600,height=400');
    }
  };

  return (
    <div className="relative w-full max-w-md mx-auto perspective-1000 p-4">
      {/* 3D Container */}
      <div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
           transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        }}
        className="relative bg-[#020617] rounded-sm transition-transform duration-100 ease-out transform-style-3d group select-none cursor-pointer"
      >
        {/* Animated Shadow */}
        <div className="absolute inset-0 rounded-sm bg-patriotic-gold/20 blur-xl transform translate-z-[-20px] scale-90 group-hover:scale-100 transition-all duration-300"></div>

        {/* Outer Gold Border Frame */}
        <div className="absolute inset-[-4px] rounded-lg bg-gradient-to-tr from-[#8a6e2f] via-[#fcd34d] to-[#8a6e2f] transform translate-z-[-1px]"></div>

        {/* Main Card Content Container */}
        <div className="relative h-full w-full bg-gradient-to-b from-[#051b38] to-[#020617] border border-patriotic-gold/50 rounded-sm overflow-hidden shadow-2xl">
            
            {/* --- LAYERS --- */}

            {/* 1. Base Texture */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay z-0"></div>

            {/* 2. Automatic Glint (Attract Mode) - Only visible when NOT hovering */}
            {!isHovering && (
            <div className="absolute inset-0 z-50 pointer-events-none overflow-hidden">
                <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-25deg] animate-glint blur-md"></div>
            </div>
            )}

            {/* 3. Holographic Foil Layer (Premium Rainbow Spectrum) */}
            <div 
            className="absolute inset-0 pointer-events-none z-30 opacity-0 group-hover:opacity-50 transition-opacity duration-300 mix-blend-color-dodge"
            style={{
                background: `linear-gradient(${115 + rotate.y}deg, transparent 20%, #ec4899 35%, #eab308 45%, #3b82f6 55%, transparent 70%)`,
                backgroundSize: '300% 300%',
                backgroundPosition: `${glowPos.x}% ${glowPos.y}%`
            }}
            />

            {/* 4. Spot Glare (Mouse Follow) */}
            <div 
            className="absolute inset-0 pointer-events-none z-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay"
            style={{
                background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, rgba(255,255,255,0.9) 0%, transparent 50%)`
            }}
            />

            {/* --- CONTENT --- */}
            
            <div className="p-6 relative z-20 transform-style-3d min-h-[500px] flex flex-col">

                {/* Background Image Parallax */}
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1535406208535-1429839cfd13?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-30 mix-blend-luminosity transform translate-z-[-10px] scale-110"></div>
                
                {/* Patriotic Header Stripe */}
                <div className="absolute top-0 left-0 w-full h-2 flex shadow-lg z-20">
                    <div className="w-1/3 bg-patriotic-red"></div>
                    <div className="w-1/3 bg-white"></div>
                    <div className="w-1/3 bg-blue-600"></div>
                </div>

                {/* Decorative Corners */}
                <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-patriotic-gold/70"></div>
                <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-patriotic-gold/70"></div>
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-patriotic-gold/70"></div>
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-patriotic-gold/70"></div>

                {/* Main Content Area */}
                <div className="flex-grow flex flex-col justify-center items-center text-center mt-6">
                    
                    {/* Badge */}
                    <div className="inline-block bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 mb-6 transform translate-z-20 shadow-lg group-hover:translate-z-30 transition-transform">
                        <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-patriotic-gold flex items-center gap-2">
                             <Star className="w-3 h-3 fill-current" /> Official Invite <Star className="w-3 h-3 fill-current" />
                        </span>
                    </div>

                    {/* Logo/Title Block */}
                    <div className="transform translate-z-30 group-hover:translate-z-40 transition-transform mb-8 relative">
                        <div className="absolute -inset-8 bg-patriotic-red/20 blur-2xl rounded-full"></div>
                        <h2 className="text-4xl md:text-5xl font-western text-white drop-shadow-[0_4px_0_rgba(0,0,0,1)] tracking-wider leading-none">
                            HOME
                        </h2>
                        <div className="text-xl font-serif italic text-patriotic-gold my-[-5px] drop-shadow-md relative z-10">of the</div>
                        <h2 className="text-5xl md:text-6xl font-black font-sans text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 drop-shadow-[0_4px_0_#b91c1c] tracking-tighter uppercase leading-none">
                            BRAVE
                        </h2>
                    </div>

                    {/* Event Details Box */}
                    <div className="bg-slate-900/80 backdrop-blur-xl border border-patriotic-gold/30 p-6 rounded-sm w-full transform translate-z-20 group-hover:translate-z-30 transition-all shadow-xl group-hover:border-patriotic-gold">
                        <h3 className="text-2xl font-western text-white uppercase tracking-widest drop-shadow-sm mb-2">Nov 30</h3>
                        <div className="h-px w-full bg-gradient-to-r from-transparent via-patriotic-gold to-transparent opacity-50 mb-2"></div>
                        <p className="text-patriotic-gold font-bold text-lg font-serif">12:00 PM — 4:00 PM</p>
                        <p className="text-slate-300 font-bold uppercase text-[10px] tracking-wider mt-3 flex justify-center items-center gap-1">
                             Downtown Container Park
                        </p>
                    </div>

                    {/* Social Buttons */}
                    <div className="mt-8 flex gap-4 transform translate-z-40 group-hover:translate-z-50 transition-transform">
                        {[
                            { icon: Facebook, bg: 'bg-[#1877F2]', label: 'facebook' },
                            { icon: Twitter, bg: 'bg-[#1DA1F2]', label: 'twitter' },
                            { icon: Instagram, bg: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]', label: 'instagram' },
                            { icon: Share2, bg: 'bg-slate-700', label: 'share' }
                        ].map((social, idx) => (
                            <button
                                key={idx}
                                onClick={(e) => { e.stopPropagation(); handleShare(social.label); }}
                                className={`w-10 h-10 rounded-full ${social.bg} flex items-center justify-center text-white shadow-lg border-2 border-white/20 hover:scale-125 transition-transform duration-200 hover:border-white hover:shadow-glow`}
                            >
                                <social.icon className="w-5 h-5" />
                            </button>
                        ))}
                    </div>

                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default DigitalFlyer;