import React, { useState, useRef } from 'react';
// PENTING: Import file dari folder assets agar terbaca oleh Vite/React
import nikiAudio from '../src/assets/audio/niki.mp3';

export const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(err => {
        console.error("Playback failed. User interaction might be required.", err);
      });
    }
  };

  // Handler agar state React sinkron dengan kondisi asli Audio player
  const handlePlayStatus = (status: boolean) => {
    setIsPlaying(status);
    if (status) setHasStarted(true);
  };

  return (
    <div className="fixed bottom-10 left-10 z-50 flex items-center gap-6 group">
      <div className="relative">
        {/* Progress Circle Decoration */}
        <div 
          className={`absolute -inset-2 border border-white/20 rounded-full transition-all duration-1000 ${
            isPlaying ? 'rotate-[360deg] opacity-100' : 'rotate-0 opacity-0'
          }`}
          style={{ 
            animation: isPlaying ? 'spin 8s linear infinite' : 'none',
            borderTopColor: 'rgba(255,255,255,0.6)' 
          }}
        ></div>
        
        <button 
          onClick={togglePlay}
          className="w-14 h-14 rounded-full border border-white/10 bg-black/40 backdrop-blur-xl flex items-center justify-center hover:bg-white hover:text-black transition-all duration-700 shadow-[0_0_30px_rgba(0,0,0,0.5)] relative z-10"
          aria-label={isPlaying ? "Pause Music" : "Play Music"}
        >
          {isPlaying ? (
            <div className="flex gap-1 items-end h-3">
              <span className="w-[2px] h-3 bg-current animate-[pulse_0.8s_infinite]"></span>
              <span className="w-[2px] h-5 bg-current animate-[pulse_0.8s_infinite_0.2s]"></span>
              <span className="w-[2px] h-3 bg-current animate-[pulse_0.8s_infinite_0.4s]"></span>
            </div>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="ml-1">
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
          )}
        </button>
      </div>

      <div className={`flex flex-col overflow-hidden transition-all duration-700 ${hasStarted ? 'max-w-xs opacity-100' : 'max-w-0 opacity-0'}`}>
        <p className="text-[10px] uppercase tracking-[0.4em] text-white/40 mb-1">Atmosphere</p>
        <p className="text-[11px] uppercase tracking-widest text-white whitespace-nowrap">Take a Chance with Me</p>
      </div>

      {/* Audio Element */}
      <audio 
        ref={audioRef} 
        src={nikiAudio} 
        loop // Ini yang membuat lagu otomatis repeat
        preload="auto"
        onPlay={() => handlePlayStatus(true)}
        onPause={() => handlePlayStatus(false)}
      />

      {/* CSS Animasi Spin sederhana */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};