import React from 'react';

const galleryItems = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1596720502128-4421b8c8d8c3?q=80&w=800&auto=format&fit=crop', // US Flag waving
    alt: 'Old Glory',
    span: 'col-span-1 md:col-span-2 row-span-2'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1533230408703-09758789376d?q=80&w=800&auto=format&fit=crop', // Fireworks
    alt: 'Freedom Fireworks',
    span: 'col-span-1 row-span-1'
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1625442749557-0740d0f2b347?q=80&w=800&auto=format&fit=crop', // Sparkler
    alt: 'Celebration',
    span: 'col-span-1 row-span-1'
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1528271537-65d496c6020c?q=80&w=800&auto=format&fit=crop', // Concert/Crowd
    alt: 'Live Music',
    span: 'col-span-1 md:col-span-2 row-span-1'
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1520639958373-c82701e85507?q=80&w=800&auto=format&fit=crop', // Kid with flag
    alt: 'Future Patriots',
    span: 'col-span-1 md:col-span-1 row-span-1'
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1610996885368-466e06b98687?q=80&w=800&auto=format&fit=crop', // Veteran/Military
    alt: 'Honoring Veterans',
    span: 'col-span-1 md:col-span-1 row-span-1'
  }
];

const ImageGallery: React.FC = () => {
  return (
    <section className="py-20 relative z-10 bg-gradient-to-b from-[#020617] to-patriotic-navy/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">Gallery of Heroes</h2>
          <div className="w-20 h-1 bg-patriotic-red mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto font-light">
            Relive the spirit of our community celebrations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
          {galleryItems.map((item) => (
            <div 
              key={item.id} 
              className={`relative group overflow-hidden rounded-xl border border-white/5 ${item.span} bg-slate-800 shadow-xl`}
            >
               {/* Background Placeholder */}
               <div className="absolute inset-0 bg-slate-800 animate-pulse"></div>
               
               <img 
                src={item.url} 
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-0 transition-opacity duration-500"
                onLoad={(e) => e.currentTarget.classList.remove('opacity-0')}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-patriotic-navy via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
              
              {/* Hover Content */}
              <div className="absolute bottom-0 left-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="w-10 h-1 bg-patriotic-gold mb-2 shadow-[0_0_10px_#fbbf24]"></div>
                <p className="text-white font-serif font-bold text-lg tracking-wide drop-shadow-md">{item.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageGallery;