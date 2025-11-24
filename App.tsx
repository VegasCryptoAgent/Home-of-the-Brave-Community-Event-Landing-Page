import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Clock, Calendar, Music, Gift, Mic, HeartHandshake, ChevronDown, ExternalLink, Star, Heart, Menu, X } from 'lucide-react';
import StarField from './components/StarField';
import DigitalFlyer from './components/DigitalFlyer';
import ChatBot from './components/ChatBot';
import PaymentModal from './components/PaymentModal';
import Sponsors from './components/Sponsors';
import EventInfoPage from './components/EventInfoPage';
import { ACTIVITIES, EVENT_DETAILS } from './constants';

const App: React.FC = () => {
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showEventInfo, setShowEventInfo] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setMounted(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      // Calculate subtle parallax offset
      const moveX = (e.clientX - window.innerWidth / 2) * -0.015;
      const moveY = (e.clientY - window.innerHeight / 2) * -0.015;
      setParallaxOffset({ x: moveX, y: moveY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (id: string) => {
    // If we are on the info page, we need to go back home first
    if (showEventInfo) {
      setShowEventInfo(false);
      // Wait a tick for render then scroll
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleMobileNav = (id: string) => {
    scrollToSection(id);
    setIsMobileMenuOpen(false);
  };

  const IconMap: Record<string, React.ReactNode> = {
    'Mic': <Mic className="w-8 h-8 mb-4 text-patriotic-gold" />,
    'Music': <Music className="w-8 h-8 mb-4 text-patriotic-gold" />,
    'Gift': <Gift className="w-8 h-8 mb-4 text-patriotic-gold" />,
    'HeartHandshake': <HeartHandshake className="w-8 h-8 mb-4 text-patriotic-gold" />,
  };

  const StarDivider = () => (
    <div className="flex justify-center items-center gap-4 py-12 opacity-40">
      <div className="h-px w-16 md:w-32 bg-gradient-to-r from-transparent to-patriotic-gold"></div>
      <Star className="w-5 h-5 text-patriotic-red" fill="currentColor" />
      <Star className="w-8 h-8 text-white animate-pulse" fill="currentColor" />
      <Star className="w-5 h-5 text-blue-500" fill="currentColor" />
      <div className="h-px w-16 md:w-32 bg-gradient-to-l from-transparent to-patriotic-gold"></div>
    </div>
  );

  return (
    <div className="min-h-screen relative overflow-x-hidden font-sans bg-[#020617] text-slate-200 selection:bg-patriotic-red selection:text-white">
      {/* Premium Film Grain Overlay */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.04] z-[100] mix-blend-overlay"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
      ></div>

      {/* Dynamic Mouse Spotlight */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(29, 78, 216, 0.15), transparent 80%)`
        }}
      />

      {/* Patriotic Top Stripe */}
      <div className="fixed top-0 left-0 w-full h-1.5 z-[60] flex shadow-lg">
        <div className="w-full bg-patriotic-red shadow-[0_0_15px_#b91c1c]"></div>
        <div className="w-full bg-white shadow-[0_0_15px_#ffffff]"></div>
        <div className="w-full bg-blue-600 shadow-[0_0_15px_#2563eb]"></div>
      </div>

      {/* Ambient Background Glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-red-900/20 rounded-full blur-[120px]"></div>
      </div>

      <StarField />
      <ChatBot />
      <PaymentModal isOpen={isPaymentOpen} onClose={() => setIsPaymentOpen(false)} />

      {showEventInfo ? (
        <EventInfoPage onBack={() => setShowEventInfo(false)} />
      ) : (
        <>
          {/* Navigation */}
          <nav className="fixed top-0 left-0 w-full z-40 bg-[#020617]/90 backdrop-blur-md border-b border-white/5 pt-2">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                <div 
                  className="flex-shrink-0 font-western text-2xl md:text-3xl tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-white to-blue-500 cursor-pointer hover:opacity-80 transition-opacity drop-shadow-sm" 
                  onClick={() => window.scrollTo(0,0)}
                >
                  Home of the Brave
                </div>
                
                {/* Desktop Menu */}
                <div className="hidden md:block">
                  <div className="ml-10 flex items-center space-x-6">
                    <button onClick={() => scrollToSection('details')} className="hover:text-patriotic-gold transition-colors px-3 py-2 rounded-md text-sm font-medium tracking-wide uppercase">Details</button>
                    <button onClick={() => scrollToSection('activities')} className="hover:text-patriotic-gold transition-colors px-3 py-2 rounded-md text-sm font-medium tracking-wide uppercase">Activities</button>
                    <button 
                      onClick={() => setIsPaymentOpen(true)}
                      className="bg-patriotic-gold text-patriotic-navy hover:bg-white hover:text-patriotic-red px-5 py-2 rounded-sm text-sm font-bold transition-all shadow-[0_0_10px_rgba(251,191,36,0.3)] uppercase tracking-wider flex items-center gap-2"
                    >
                      <Heart className="w-4 h-4" /> Support
                    </button>
                    <a href={`https://${EVENT_DETAILS.website}`} target="_blank" rel="noreferrer" className="text-white hover:text-patriotic-gold transition-colors px-3 py-2 rounded-md text-sm font-medium tracking-wide uppercase flex items-center gap-1">
                      Visit Site <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                  <button 
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="text-white hover:text-patriotic-gold p-2 transition-colors"
                    aria-label="Toggle menu"
                  >
                    <Menu className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Menu Slide-out Drawer */}
            {isMobileMenuOpen && (
              <div className="fixed inset-0 z-50 md:hidden font-sans">
                 {/* Backdrop */}
                 <div 
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-300" 
                    onClick={() => setIsMobileMenuOpen(false)} 
                 />
                 
                 {/* Drawer */}
                 <div className="absolute right-0 top-0 h-full w-3/4 max-w-xs bg-[#051b38] border-l border-patriotic-gold/20 shadow-2xl p-6 animate-in slide-in-from-right duration-300 flex flex-col">
                    <div className="flex justify-end mb-8">
                       <button 
                          onClick={() => setIsMobileMenuOpen(false)} 
                          className="text-white hover:text-patriotic-red p-2 transition-colors bg-white/5 rounded-full"
                        >
                         <X className="w-6 h-6" />
                       </button>
                    </div>

                    <div className="space-y-6 flex flex-col items-center flex-1">
                      <div className="text-2xl font-western text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-white to-blue-500 text-center mb-6">
                        Home of the Brave
                      </div>

                      <button 
                        onClick={() => handleMobileNav('details')} 
                        className="text-white hover:text-patriotic-gold text-lg tracking-widest w-full text-center py-3 border-b border-white/5 hover:bg-white/5 transition-all rounded-sm"
                      >
                        Details
                      </button>
                      <button 
                        onClick={() => handleMobileNav('activities')} 
                        className="text-white hover:text-patriotic-gold text-lg tracking-widest w-full text-center py-3 border-b border-white/5 hover:bg-white/5 transition-all rounded-sm"
                      >
                        Activities
                      </button>
                      
                      <div className="pt-4 w-full">
                        <button 
                          onClick={() => { setIsPaymentOpen(true); setIsMobileMenuOpen(false); }}
                          className="bg-patriotic-gold text-patriotic-navy hover:bg-white hover:text-patriotic-red px-8 py-4 rounded-sm text-sm font-bold transition-all shadow-lg uppercase tracking-wider flex items-center gap-2 w-full justify-center mb-4"
                        >
                          <Heart className="w-4 h-4" /> Support
                        </button>
                        
                        <a 
                          href={`https://${EVENT_DETAILS.website}`} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="text-slate-400 hover:text-white text-xs uppercase tracking-widest flex items-center justify-center gap-2"
                        >
                          Visit Official Website <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                 </div>
              </div>
            )}
          </nav>

          {/* Hero Section */}
          <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                
                {/* Text Content */}
                <div 
                  className="space-y-8 text-center lg:text-left will-change-transform"
                  style={{ transform: `translate(${parallaxOffset.x}px, ${parallaxOffset.y}px)` }}
                >
                  <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/80 border border-slate-600 backdrop-blur-sm mb-4 group hover:border-patriotic-gold transition-all duration-1000 ease-out ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <Star className="w-3 h-3 text-patriotic-gold group-hover:animate-spin-slow" fill="currentColor" />
                    <span className="text-slate-300 text-xs font-bold tracking-[0.2em] uppercase">Official Community Event</span>
                    <Star className="w-3 h-3 text-patriotic-gold group-hover:animate-spin-slow" fill="currentColor" />
                  </div>
                  
                  <h1 className={`text-5xl md:text-7xl lg:text-8xl font-western leading-none gold-text-gradient drop-shadow-2xl pb-2 transition-all duration-1000 delay-300 ease-out ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                    Honoring <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-patriotic-red via-white to-blue-500 drop-shadow-sm">The Brave</span>
                  </h1>
                  
                  <p className={`text-xl md:text-2xl text-slate-300 max-w-2xl font-light font-serif leading-relaxed transition-all duration-1000 delay-500 ease-out ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    A spectacular tribute dedicated to our <strong className="text-patriotic-gold">Veterans & Families</strong>. Join the celebration of freedom.
                  </p>

                  <div className={`flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4 transition-all duration-1000 delay-700 ease-out ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <button 
                        onClick={() => setShowEventInfo(true)}
                        className="px-8 py-4 bg-patriotic-gold text-patriotic-navy font-black tracking-widest uppercase rounded-sm hover:bg-white hover:text-patriotic-red transition-all shadow-[0_0_20px_rgba(251,191,36,0.3)] flex items-center justify-center gap-2 group"
                    >
                       Event Info <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform"/>
                    </button>
                    <button 
                      onClick={() => setIsPaymentOpen(true)}
                      className="px-8 py-4 border border-slate-600 hover:border-patriotic-red hover:text-patriotic-red text-slate-300 rounded-sm hover:bg-white/5 transition-all font-bold uppercase tracking-widest flex items-center justify-center gap-2"
                    >
                      <Heart className="w-4 h-4" /> Donate Now
                    </button>
                  </div>
                </div>

                {/* Flyer Graphic */}
                <div className={`relative perspective-1000 transition-all duration-1000 delay-1000 ease-out ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-gradient-to-tr from-blue-600/10 via-transparent to-red-600/10 blur-[80px] rounded-full pointer-events-none"></div>
                  <DigitalFlyer />
                </div>
              </div>
            </div>
          </section>

          <StarDivider />

          {/* Details Bar */}
          <section id="details" className="py-10 relative z-20">
             <div className="max-w-6xl mx-auto px-4">
                <div className="bg-[#051b38]/80 backdrop-blur-xl border border-patriotic-gold/20 rounded-xl p-10 shadow-2xl relative overflow-hidden">
                   {/* Decorative corners */}
                   <div className="absolute top-0 left-0 w-20 h-20 border-t-4 border-l-4 border-patriotic-red/50 rounded-tl-xl"></div>
                   <div className="absolute bottom-0 right-0 w-20 h-20 border-b-4 border-r-4 border-blue-500/50 rounded-br-xl"></div>

                   <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10 relative z-10">
                      <div className="flex flex-col items-center text-center p-4 group">
                         <div className="w-16 h-16 rounded-full bg-slate-900/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform border border-white/5">
                            <Calendar className="w-8 h-8 text-patriotic-red" />
                         </div>
                         <h3 className="text-2xl font-western text-white mb-2">{EVENT_DETAILS.date}</h3>
                         <p className="text-slate-400 font-serif uppercase tracking-widest text-xs">Mark your calendar</p>
                      </div>
                      <div className="flex flex-col items-center text-center p-4 group">
                         <div className="w-16 h-16 rounded-full bg-slate-900/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform border border-white/5">
                            <Clock className="w-8 h-8 text-patriotic-gold" />
                         </div>
                         <h3 className="text-2xl font-western text-white mb-2">{EVENT_DETAILS.time}</h3>
                         <p className="text-slate-400 font-serif uppercase tracking-widest text-xs">Afternoon of fun</p>
                      </div>
                      <div className="flex flex-col items-center text-center p-4 group">
                         <div className="w-16 h-16 rounded-full bg-slate-900/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform border border-white/5">
                            <MapPin className="w-8 h-8 text-blue-400" />
                         </div>
                         <h3 className="text-xl font-bold text-white mb-2">Downtown Container Park</h3>
                         <a href="https://maps.google.com/?q=Downtown+Container+Park+Las+Vegas" target="_blank" rel="noreferrer" className="text-blue-400 hover:text-white transition-colors underline text-xs uppercase tracking-wider font-bold mt-1">Get Directions</a>
                      </div>
                   </div>
                </div>
             </div>
          </section>

          <StarDivider />

          {/* Activities Section */}
          <section id="activities" className="py-20 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16 space-y-4">
                <h2 className="text-4xl md:text-6xl font-western text-white drop-shadow-md">What to Expect</h2>
                <div className="flex justify-center items-center gap-2">
                   <div className="h-1 w-12 bg-patriotic-red"></div>
                   <Star className="w-6 h-6 text-patriotic-gold" fill="currentColor"/>
                   <div className="h-1 w-12 bg-blue-600"></div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {ACTIVITIES.map((activity, index) => (
                  <div 
                    key={activity.id} 
                    className={`group relative bg-[#0a1128] p-8 rounded-lg hover:-translate-y-2 transition-all duration-300 overflow-hidden shadow-lg border-t-4 ${index % 2 === 0 ? 'border-patriotic-red' : 'border-blue-500'}`}
                  >
                    {/* Subtle Flag BG */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#fff_10px,#fff_12px)]"></div>
                    
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                       <Star className="w-24 h-24 text-white" />
                    </div>
                    <div className="relative z-10">
                       <div className="bg-slate-900/50 w-fit p-3 rounded-lg mb-6 border border-white/10 group-hover:border-patriotic-gold/50 transition-colors">
                         {IconMap[activity.iconName]}
                       </div>
                       <h3 className="text-xl font-black font-serif text-white mb-3 uppercase tracking-wide">{activity.title}</h3>
                       <p className="text-slate-400 text-sm leading-relaxed border-l-2 border-white/10 pl-4 group-hover:border-patriotic-gold/50 transition-colors">{activity.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <StarDivider />

          {/* Sponsors Section */}
          <Sponsors />

          <StarDivider />

          {/* CTA / Footer Section */}
          <footer className="relative bg-[#020617] pt-20 pb-10">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-patriotic-red via-white to-blue-600 opacity-30"></div>
            <div className="max-w-7xl mx-auto px-4 text-center">
              
              <div className="mb-12">
                <h2 className="text-4xl md:text-5xl font-western text-white mb-8">Join the Celebration</h2>
                <p className="text-slate-400 max-w-lg mx-auto mb-10 font-serif leading-relaxed">
                  Come support our veterans and enjoy a beautiful day of community, art, and entertainment in the heart of Las Vegas.
                </p>
                <div className="flex flex-col md:flex-row justify-center items-center gap-4">
                  <a 
                    href={`https://${EVENT_DETAILS.website}`}
                    className="inline-block bg-patriotic-gold text-patriotic-navy hover:bg-white hover:text-patriotic-red font-black text-lg px-12 py-5 rounded-sm transition-all duration-300 shadow-[0_0_20px_rgba(251,191,36,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] uppercase tracking-widest"
                  >
                    Visit Official Website
                  </a>
                  <button
                    onClick={() => setIsPaymentOpen(true)}
                    className="inline-block border-2 border-patriotic-gold text-patriotic-gold hover:bg-patriotic-gold hover:text-patriotic-navy font-black text-lg px-12 py-5 rounded-sm transition-all duration-300 uppercase tracking-widest"
                  >
                    Donate
                  </button>
                </div>
              </div>

              <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-xs uppercase tracking-widest font-bold">
                <p>&copy; {new Date().getFullYear()} Home of the Brave TV.</p>
                <div className="flex space-x-6 mt-4 md:mt-0">
                   <span className="flex items-center gap-2"><Star className="w-3 h-3 text-patriotic-red"/> Las Vegas, NV</span>
                </div>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
};

export default App;