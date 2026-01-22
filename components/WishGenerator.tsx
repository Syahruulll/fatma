
import React, { useState } from 'react';
import { generateElegantWish } from '../services/geminiService';
import confetti from 'canvas-confetti';

export const WishGenerator: React.FC = () => {
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('Sahabat');
  const [generatedWish, setGeneratedWish] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!name) return;
    setLoading(true);
    const wish = await generateElegantWish(name, relation);
    setGeneratedWish(wish);
    setLoading(false);
    
    // Elegant monochrome celebration
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ffffff', '#333333', '#999999', '#000000'],
      shapes: ['square', 'circle'],
      scalar: 0.7
    });
  };

  return (
    <section className="py-32 bg-black text-white px-6">
      <div className="max-w-5xl mx-auto border border-white/5 p-8 md:p-20 relative bg-[#050505] shadow-[0_0_100px_rgba(255,255,255,0.02)]">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        
        <div className="relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-xs uppercase tracking-[0.8em] text-gray-600 mb-4">The Oracle</h2>
            <h3 className="text-4xl font-serif italic text-white/90">Pesan dari Semesta</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <div className="space-y-4">
              <label className="text-[10px] uppercase tracking-[0.5em] text-gray-500 block">Identitas Penerima</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tuliskan Nama..."
                className="w-full bg-transparent border-b border-white/10 py-4 focus:border-white outline-none transition-all duration-700 text-lg placeholder:text-gray-800"
              />
            </div>
            <div className="space-y-4">
              <label className="text-[10px] uppercase tracking-[0.5em] text-gray-500 block">Ikatan Batin</label>
              <select 
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                className="w-full bg-transparent border-b border-white/10 py-4 focus:border-white outline-none transition-all duration-700 text-lg cursor-pointer"
              >
                <option value="Sahabat" className="bg-black">Sahabat Sejati</option>
                <option value="Saudara" className="bg-black">Belahan Jiwa</option>
                <option value="Pasangan" className="bg-black">Kekasih Hati</option>
                <option value="Keluarga" className="bg-black">Keluarga Tercinta</option>
              </select>
            </div>
          </div>
          
          <div className="flex justify-center">
            <button 
              onClick={handleGenerate}
              disabled={loading}
              className={`relative px-16 py-5 border border-white/10 overflow-hidden group transition-all duration-500 ${loading ? 'opacity-50' : 'hover:border-white'}`}
            >
              <span className="absolute inset-0 bg-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500"></span>
              <span className="relative text-[10px] tracking-[0.6em] uppercase transition-colors duration-500 group-hover:text-black font-semibold">
                {loading ? 'Sedang Merangkai Indah...' : 'Ciptakan Keajaiban'}
              </span>
            </button>
          </div>

          {generatedWish && (
            <div className="mt-20 relative p-12 border border-white/5 bg-white/[0.02] fade-in backdrop-blur-sm">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-black px-4 text-gray-600 text-[8px] tracking-[1em] uppercase">The Revelation</div>
                <div className="text-center">
                    <svg className="w-8 h-8 text-white/10 mx-auto mb-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 7.10457 14.017 6V3L21.017 3V15C21.017 18.3137 18.3307 21 15.017 21H14.017ZM3.0166 21L3.0166 18C3.0166 16.8954 3.91203 16 5.0166 16H8.0166C8.56888 16 9.0166 15.5523 9.0166 15V9C9.0166 8.44772 8.56888 8 8.0166 8H5.0166C3.91203 8 3.0166 7.10457 3.0166 6V3L10.0166 3V15C10.0166 18.3137 7.3303 21 4.0166 21H3.0166Z" />
                    </svg>
                    <p className="font-serif text-2xl md:text-3xl leading-relaxed italic text-gray-200 tracking-wide">
                        {generatedWish}
                    </p>
                    <div className="mt-8 w-12 h-px bg-white/20 mx-auto"></div>
                </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
