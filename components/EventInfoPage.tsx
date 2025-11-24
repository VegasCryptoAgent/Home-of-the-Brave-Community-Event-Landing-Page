import React, { useEffect } from 'react';
import { ArrowLeft, MapPin, Clock, Car, Shield, Star, Calendar, Coffee } from 'lucide-react';

interface EventInfoPageProps {
  onBack: () => void;
}

const EventInfoPage: React.FC<EventInfoPageProps> = ({ onBack }) => {
    // scroll to top on mount
    useEffect(() => {
        window.scrollTo(0,0);
    }, []);

    return (
        <div className="min-h-screen bg-[#020617] relative z-20 pb-20 font-sans text-slate-200">
            {/* Nav / Back Bar */}
            <div className="sticky top-0 z-50 bg-[#020617]/90 backdrop-blur-md border-b border-white/10 p-4 shadow-lg">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <button 
                        onClick={onBack}
                        className="group flex items-center gap-2 text-white hover:text-patriotic-gold transition-colors font-bold uppercase tracking-widest text-sm"
                    >
                        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> Back to Home
                    </button>
                    <span className="text-xl font-western text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-white to-blue-500">Event Info</span>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 py-12">
                {/* Header */}
                <div className="text-center mb-16 animate-in slide-in-from-bottom duration-500 fade-in">
                    <h1 className="text-4xl md:text-6xl font-western text-white mb-6 drop-shadow-lg">Know Before You Go</h1>
                    <div className="w-24 h-1 bg-patriotic-red mx-auto mb-6 rounded-full"></div>
                    <p className="text-slate-300 text-lg md:text-xl font-serif max-w-2xl mx-auto leading-relaxed">
                        Everything you need to navigate the Home of the Brave celebration with ease.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    {/* Schedule Card */}
                    <div className="bg-[#051b38]/50 border border-white/10 rounded-xl p-8 hover:border-patriotic-gold/30 transition-colors relative overflow-hidden group shadow-2xl animate-in slide-in-from-left duration-700 fade-in">
                         <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <Clock className="w-32 h-32 text-patriotic-gold" />
                         </div>
                         <h2 className="text-2xl font-western text-white mb-8 flex items-center gap-3 border-b border-white/10 pb-4">
                            <Calendar className="w-6 h-6 text-patriotic-gold" /> Run of Show
                         </h2>
                         <div className="space-y-6 relative z-10">
                            {[
                                { time: '12:00 PM', title: 'Gates Open & Welcome', desc: 'DJ Sets, Vendor Village opens' },
                                { time: '12:30 PM', title: 'Opening Ceremony', desc: 'National Anthem, Color Guard' },
                                { time: '01:30 PM', title: 'Live Performances', desc: 'Local bands and acoustic sets' },
                                { time: '02:30 PM', title: 'Veteran Honors', desc: 'Special recognition presentation' },
                                { time: '03:45 PM', title: 'Closing Remarks', desc: 'Final giveaway announcements' },
                            ].map((item, idx) => (
                                <div key={idx} className="flex gap-4 group/item">
                                    <div className="w-20 flex-shrink-0 text-right pt-0.5">
                                        <span className="text-patriotic-gold font-bold text-sm block">{item.time}</span>
                                    </div>
                                    <div className="flex-1 pb-8 border-l border-white/10 pl-6 relative last:pb-0 last:border-l-0">
                                        <div className="absolute top-1.5 -left-[5px] w-2.5 h-2.5 rounded-full bg-blue-500 ring-4 ring-[#051b38] group-hover/item:bg-patriotic-red transition-colors"></div>
                                        <h3 className="text-white font-bold text-lg leading-none mb-2">{item.title}</h3>
                                        <p className="text-slate-400 text-sm">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                         </div>
                    </div>

                    {/* Venue & Logistics */}
                    <div className="space-y-6 animate-in slide-in-from-right duration-700 fade-in">
                         {/* Location */}
                         <div className="bg-[#051b38]/50 border border-white/10 rounded-xl p-8 hover:border-blue-500/30 transition-colors shadow-xl">
                            <h2 className="text-2xl font-western text-white mb-4 flex items-center gap-3">
                                <MapPin className="w-6 h-6 text-blue-500" /> The Venue
                            </h2>
                            <p className="text-white text-lg font-bold mb-1">Downtown Container Park</p>
                            <p className="text-slate-400 mb-4">707 Fremont St, Las Vegas, NV 89101</p>
                            <p className="text-sm text-slate-400 mb-6 leading-relaxed border-t border-white/10 pt-4">
                                An open-air shopping center and entertainment venue featuring boutique retail shops, unique restaurants, and live entertainment for the whole family.
                            </p>
                            <div className="flex flex-wrap gap-3 text-[10px] font-bold uppercase tracking-wider">
                                <span className="bg-green-900/20 text-green-400 px-3 py-1 rounded-full border border-green-500/20 flex items-center gap-1">
                                    <Star className="w-3 h-3" /> All Ages
                                </span>
                                <span className="bg-blue-900/20 text-blue-400 px-3 py-1 rounded-full border border-blue-500/20 flex items-center gap-1">
                                    <Shield className="w-3 h-3" /> ADA Accessible
                                </span>
                            </div>
                         </div>

                         {/* Parking */}
                         <div className="bg-[#051b38]/50 border border-white/10 rounded-xl p-8 hover:border-patriotic-red/30 transition-colors shadow-xl">
                            <h2 className="text-2xl font-western text-white mb-4 flex items-center gap-3">
                                <Car className="w-6 h-6 text-patriotic-red" /> Parking Info
                            </h2>
                            <ul className="space-y-4 text-slate-300 text-sm">
                                <li className="flex items-start gap-3 bg-white/5 p-3 rounded-lg">
                                    <span className="w-2 h-2 rounded-full bg-patriotic-gold mt-1.5 flex-shrink-0"></span>
                                    <span><strong>Main Lot:</strong> Available at 118 S 7th St. (Approx $3/hr).</span>
                                </li>
                                <li className="flex items-start gap-3 bg-white/5 p-3 rounded-lg">
                                    <span className="w-2 h-2 rounded-full bg-patriotic-gold mt-1.5 flex-shrink-0"></span>
                                    <span><strong>Street Parking:</strong> Available along Fremont St and surrounding blocks. Pay at meter.</span>
                                </li>
                                <li className="flex items-start gap-3 bg-white/5 p-3 rounded-lg">
                                    <span className="w-2 h-2 rounded-full bg-patriotic-gold mt-1.5 flex-shrink-0"></span>
                                    <span><strong>Rideshare:</strong> Designated drop-off zone near the main praying mantis entrance.</span>
                                </li>
                            </ul>
                         </div>
                    </div>
                </div>

                {/* FAQ Grid */}
                <div className="animate-in slide-in-from-bottom duration-1000 delay-200 fade-in">
                    <h2 className="text-3xl font-western text-white mb-8 text-center">Frequently Asked Questions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { icon: <Shield className="w-6 h-6 text-blue-400" />, q: "Is entry free?", a: "Yes! This is a free community event for all veterans, families, and supporters." },
                            { icon: <Coffee className="w-6 h-6 text-patriotic-gold" />, q: "Is there food?", a: "Container Park has numerous restaurants and snack spots available on-site." },
                            { icon: <Star className="w-6 h-6 text-patriotic-red" />, q: "Are dogs allowed?", a: "Yes, leashed pets are welcome in the park until 9 PM." },
                        ].map((item, i) => (
                            <div key={i} className="bg-slate-900/50 p-6 rounded-lg border border-white/5 hover:bg-slate-800 transition-colors">
                                <div className="mb-4 bg-slate-950 w-fit p-3 rounded-full border border-white/10">{item.icon}</div>
                                <h3 className="text-white font-bold mb-2 font-serif text-lg">{item.q}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{item.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
                
                {/* Bottom CTA */}
                <div className="mt-16 text-center">
                    <p className="text-slate-500 text-sm mb-4">Have more questions?</p>
                    <button 
                        onClick={() => document.querySelector<HTMLButtonElement>('button[aria-label="Toggle chat"]')?.click()}
                        className="text-patriotic-gold hover:text-white underline underline-offset-4 transition-colors font-bold uppercase tracking-widest text-xs"
                    >
                        Ask our Patriot Bot
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EventInfoPage;