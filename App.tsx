
import React from 'react';
import { Hero } from './components/Hero';
import { Gallery } from './components/Gallery';
import { TheLetter } from './components/TheLetter';
import { MusicPlayer } from './components/MusicPlayer';

const App: React.FC = () => {
  return (
    <main className="min-h-screen relative bg-black">
      <Hero />
      <Gallery />
      <TheLetter />
      
      <footer className="py-20 bg-black text-center text-gray-600 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[10px] uppercase tracking-[0.6em] mb-4">ssrtv &bull; MMXXIV</p>
          <div className="flex justify-center space-x-4 mb-8">
            <div className="w-1 h-1 rounded-full bg-white/20"></div>
            <div className="w-1 h-1 rounded-full bg-white/20"></div>
            <div className="w-1 h-1 rounded-full bg-white/20"></div>
          </div>
          <p className="text-[9px] text-gray-800 italic tracking-widest uppercase">Kadang kita harus saling melepaskan, untuk bisa saling menemukan kembali.</p>
        </div>
      </footer>

      {/* Floating Music Player */}
      <MusicPlayer />
    </main>
  );
};

export default App;
