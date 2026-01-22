import React, { useEffect, useRef, useState } from 'react';


const memories = [
  { id: 1, url: '/images/2211.jpg' },
  { id: 2, url: '/images/2112.jpg' },
  { id: 3, url: '/images/2213.jpg' },
  { id: 4, url: '/images/2214.jpg' },
  { id: 6, url: '/images/IMG_7097.PNG',  },
  { id: 7, url: '/images/IMG_7101.PNG',  },
  { id: 8, url: '/images/IMG_8552.PNG' },
   { id: 5, url: '/images/2215.jpg' },
];

export const Gallery: React.FC = () => {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observer.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = parseInt(entry.target.getAttribute('data-id') || '0');
          setVisibleItems((prev) => new Set(prev).add(id));
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.gallery-item');
    elements.forEach((el) => observer.current?.observe(el));

    return () => observer.current?.disconnect();
  }, []);

  return (
    <section id="memories" className="py-32 bg-white text-black px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-6 italic">Kilau yang Tak Pernah Pudar</h2>
          <div className="w-16 h-px bg-black mx-auto mb-8" />
          <p className="text-gray-400 max-w-lg mx-auto italic text-sm">
           Setiap sorot mata dan senyuman di sini adalah bukti bahwa keindahan sejati tidak butuh banyak suara, cukup hadir dan menenangkan jiwa.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {memories.map((m, index) => {
            const isVisible = visibleItems.has(m.id);
            return (
              <div 
                key={m.id} 
                data-id={m.id}
                className={`gallery-item group relative overflow-hidden bg-gray-100 aspect-[3/4] transition-all duration-1000 ease-out transform
                  ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-20 scale-95'}
                `}
                style={{ 
                  transitionDelay: `${(index % 4) * 150}ms` 
                }}
              >
                <img 
                  src={m.url} 
                 
                  loading="lazy"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-[1.5s] transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-center justify-center p-6">
                   {/* <p className="text-white text-[10px] tracking-[0.4em] uppercase border border-white/20 px-4 py-2"></p> */}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
