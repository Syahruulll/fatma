
import React, { useEffect, useRef, useState } from 'react';

export const TheLetter: React.FC = () => {
  const [visibleParagraphs, setVisibleParagraphs] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleParagraphs((prev) => new Set(prev).add(index));
          }
        });
      },
      { threshold: 0.2 }
    );

    const paragraphs = sectionRef.current?.querySelectorAll('.reveal-para');
    paragraphs?.forEach((p) => observer.observe(p));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-black text-white py-40 px-6 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/[0.02] rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-2xl mx-auto relative z-10">
        <div className="mb-24 text-center">
            <div className="w-px h-24 bg-gradient-to-b from-transparent to-white/20 mx-auto mb-8"></div>
            <h2 className="text-[10px] uppercase tracking-[0.8em] text-gray-600">Satu Ruang yang Tak Pernah Kosong</h2>
        </div>

        <div className="space-y-16 font-serif text-lg md:text-xl leading-relaxed text-gray-300 italic font-light">
          {[
            "Kepadamu, yang kini menjadi asing dalam nyata, namun tetap abadi dalam ingatan.",
            "Ada kalanya aku bertanya-tanya, apakah ruang di antara kita memang harus sejauh ini? Kita yang dulu fasih bertukar cerita, kini hanya mampu bertukar sunyi yang panjang.",
            "Hari ini adalah pengingat tentang waktu yang terus melaju, namun bagiku, ada bagian kecil darimu yang selalu tertinggal di sini. Di antara barisan kata yang tak pernah sempat terucap, dan di dalam doa-doa yang kini aku simpan rapat.",
            "Aku tidak ingin mengusik duniamu yang baru. Aku hanya ingin merayakan keberadaanmu, meski hanya dari kejauhan yang paling sunyi. Karena bagiku, mengenalmu adalah salah satu bagian terindah dari perjalanan ini, terlepas dari bagaimana akhir ceritanya.",
            "Terima kasih telah menjadi bagian dari sejarahku. Semoga semesta menjagamu sebaik aku pernah mencoba melakukannya.",
            "Selamat ulang tahun. Berbahagialah, meski itu bukan denganku."
          ].map((text, idx) => (
            <p 
              key={idx}
              data-index={idx}
              className={`reveal-para transition-all duration-1000 ease-out transform 
                ${visibleParagraphs.has(idx) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
              `}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {text}
            </p>
          ))}
        </div>

        <div className="mt-32 text-center opacity-40">
            <div className="w-8 h-px bg-white/40 mx-auto mb-4"></div>
            <p className="text-[9px] uppercase tracking-[0.5em]">Sampai Bertemu di Waktu Terbaik</p>
        </div>
      </div>
    </section>
  );
};
