
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center bg-black text-white px-6 overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-20 left-1/4 w-64 h-64 bg-white/5 rounded-full blur-[120px] float-animation" style={{ animationDelay: '0s' }} />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-[150px] float-animation" style={{ animationDelay: '-3s' }} />
      
      {/* Decorative lines */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent to-white/30" />
      
      <div className="z-10 text-center space-y-10">
        <div className="overflow-hidden">
            <h2 className="text-sm uppercase tracking-[0.6em] text-gray-500 opacity-80 reveal-text animate-slide-up" style={{ animationDelay: '0.2s' }}>
              The Art of Being
            </h2>
        </div>
        
        <div className="relative inline-block">
<h1 className="text-5xl md:text-9xl font-serif font-light tracking-tight leading-none">
  {/* Baris Pertama: Fatma Nayla */}
  <div className="relative overflow-hidden pt-10 pb-5 -mt-10 -mb-5 md:pt-16 md:pb-10 md:-mt-16 md:-mb-10"> 
    <span className="block animate-text-emerge leading-tight">
      Fatma Nayla
    </span>
  </div>

  {/* Baris Kedua: Ramadhani */}
  <div className="relative overflow-hidden pt-10 pb-5 -mt-10 -mb-5 md:pt-16 md:pb-10 md:-mt-16 md:-mb-10">
    <span className="italic text-gray-400 pl-6 md:pl-3 block animate-text-emerge-italic leading-tight">
      Ramadhani
    </span>
  </div>
</h1>
            
            {/* Elegant Corner Accents */}
            <div className="absolute -right-6 -top-6 w-16 h-16 border-t border-r border-white/10 animate-fade-in-slow" style={{ animationDelay: '1.5s' }} />
            <div className="absolute -left-6 -bottom-6 w-16 h-16 border-b border-l border-white/10 animate-fade-in-slow" style={{ animationDelay: '1.5s' }} />
        </div>

        <div className="overflow-hidden">
          <p className="max-w-lg mx-auto text-gray-400 text-sm md:text-base leading-loose font-light tracking-wide italic animate-slide-up" style={{ animationDelay: '1.2s' }}>
            "Keindahan yang sejati tak pernah berteriak, ia bersenandung dalam keheningan yang penuh makna."
          </p>
        </div>
        
        <div className="pt-12 animate-fade-in-slow" style={{ animationDelay: '1.8s' }}>
          <a href="#memories" className="group relative inline-block px-12 py-4 overflow-hidden">
            <span className="absolute inset-0 w-full h-full border border-white/20 transition-all duration-500 group-hover:bg-white"></span>
            <span className="relative text-xs tracking-[0.4em] uppercase transition-colors duration-500 group-hover:text-black">
              Mulai Perjalanan
            </span>
          </a>
        </div>
      </div>
      
      {/* Scroll indicator with animation */}
      {/* <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-4">
        <span className="text-[9px] uppercase tracking-[0.4em] text-gray-500 vertical-text">Slide to Explore</span>
        <div className="w-px h-16 bg-gradient-to-b from-white/40 via-white/20 to-transparent relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-white" style={{animation: 'scrollDown 2.5s infinite linear'}}></div>
        </div>
      </div> */}

      <style>{`
        @keyframes textEmerge {
          from { 
            transform: translateY(110%) skewY(2deg); 
            opacity: 0;
            text-shadow: 0 0 0px rgba(255,255,255,0);
          }
          to { 
            transform: translateY(0) skewY(0deg); 
            opacity: 1;
            text-shadow: 0 10px 30px rgba(255,255,255,0.1);
          }
        }

        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        @keyframes fadeInSlow {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .animate-text-emerge {
          display: block;
          animation: textEmerge 1.5s cubic-bezier(0.19, 1, 0.22, 1) forwards;
          opacity: 0;
        }

        .animate-text-emerge-italic {
          display: block;
          animation: textEmerge 1.8s cubic-bezier(0.19, 1, 0.22, 1) forwards;
          opacity: 0;
        }

        .animate-slide-up {
          animation: slideUp 1.2s cubic-bezier(0.19, 1, 0.22, 1) forwards;
          opacity: 0;
        }

        .animate-fade-in-slow {
          animation: fadeInSlow 2s ease forwards;
          opacity: 0;
        }

        @keyframes scrollDown {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(200%); }
        }
      `}</style>
    </section>
  );
};
