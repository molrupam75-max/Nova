
import React, { useMemo } from 'react';

interface OrbProps {
  isActive: boolean;
  isSpeaking: boolean;
}

const Orb: React.FC<OrbProps> = ({ isActive, isSpeaking }) => {
  const rings = useMemo(() => [
    { size: 'w-24 h-24', dur: '10s', op: 'opacity-40' },
    { size: 'w-48 h-48', dur: '14s', op: 'opacity-30' },
    { size: 'w-72 h-72', dur: '18s', op: 'opacity-20' },
    { size: 'w-96 h-96', dur: '22s', op: 'opacity-15' },
    { size: 'w-[32rem] h-[32rem]', dur: '26s', op: 'opacity-10' },
    { size: 'w-[42rem] h-[42rem]', dur: '30s', op: 'opacity-5' },
    { size: 'w-[52rem] h-[52rem]', dur: '34s', op: 'opacity-5' },
  ], []);

  return (
    <div className="relative flex items-center justify-center scale-90 md:scale-110">
      
      {/* Background radial glow - shifts color when speaking */}
      <div className={`absolute inset-0 w-[55rem] h-[55rem] rounded-full blur-[140px] transition-all duration-1000 ${
        isSpeaking ? 'bg-rose-500/10' : isActive ? 'bg-cyan-500/10' : 'bg-transparent'
      }`} />

      {/* Central Neural Core */}
      <div className={`relative z-30 w-16 h-16 rounded-full flex items-center justify-center transition-all duration-700 ${
        isActive ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
      }`}>
        <div className={`absolute inset-0 rounded-full blur-xl transition-colors duration-1000 ${isSpeaking ? 'bg-rose-500/60' : 'bg-cyan-400/50'} animate-pulse`} />
        <div className={`relative w-10 h-10 rounded-full shadow-[0_0_30px_rgba(34,211,238,0.8)] transition-all duration-1000 ${
          isSpeaking ? 'bg-rose-500 scale-125 shadow-rose-500' : 'bg-cyan-400 scale-100 shadow-cyan-400'
        }`}>
           {/* Inner Core Eye */}
           <div className="absolute inset-2 bg-black/40 rounded-full flex items-center justify-center">
              <div className={`w-2 h-2 rounded-full bg-white transition-all ${isSpeaking ? 'scale-150 animate-ping' : 'scale-100 animate-pulse'}`} />
           </div>
        </div>
        
        {/* Core HUD rings - fast rotating */}
        <div className="absolute w-20 h-20 border border-cyan-500/40 rounded-full animate-spin-fast" />
        <div className="absolute w-24 h-24 border border-rose-500/20 rounded-full animate-spin-slow-reverse" />
      </div>

      {/* Atmospheric Radar Rings */}
      {rings.map((ring, i) => (
        <div
          key={i}
          className={`absolute rounded-full border border-cyan-500/10 transition-all duration-1000 ${
            isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          } ${ring.size} ${ring.op}`}
          style={{ transitionDelay: `${i * 80}ms` }}
        >
          {/* Satellite points on rings */}
          {isActive && (
            <div 
              className={`absolute w-1.5 h-1.5 rounded-full transition-colors duration-1000 ${isSpeaking ? 'bg-rose-400/80 shadow-[0_0_8px_rgba(244,114,182,0.8)]' : 'bg-cyan-400/40 shadow-[0_0_8px_rgba(6,182,212,0.8)]'}`}
              style={{
                top: '50%',
                left: '-0.75px',
                animation: `orbit ${ring.dur} linear infinite`,
                transformOrigin: `${parseInt(ring.size.includes('rem') ? ring.size.match(/\d+/)?.[0] || '0' : ring.size.match(/\d+/)?.[0] || '0') / 2 * (ring.size.includes('rem') ? 16 : 1)}px center`
              }}
            />
          )}
        </div>
      ))}

      {/* HUD Scanline Overlays */}
      <div className={`absolute h-[48rem] w-[1px] bg-cyan-500/10 transition-opacity duration-1000 ${isActive ? 'opacity-100' : 'opacity-0'}`} />
      <div className={`absolute w-[48rem] h-[1px] bg-cyan-500/10 transition-opacity duration-1000 ${isActive ? 'opacity-100' : 'opacity-0'}`} />
      
      {/* Dynamic Voice Vibration Rings (Visible when speaking) */}
      {isSpeaking && [1, 2, 3].map((v, idx) => (
        <div 
          key={idx}
          className="absolute rounded-full border border-rose-500/30 animate-voice-ring"
          style={{ animationDelay: `${idx * 0.4}s` }}
        />
      ))}

      {/* Radar Sweep Effect */}
      <div className={`absolute w-[45rem] h-[45rem] rounded-full transition-opacity duration-1000 ${
        isActive ? 'opacity-100' : 'opacity-0'
      }`} 
        style={{ 
          background: 'conic-gradient(from 0deg, rgba(6,182,212,0.1) 0deg, transparent 60deg)',
          animation: 'radar-sweep 5s linear infinite'
        }} 
      />

      <style>{`
        @keyframes orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes radar-sweep {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-fast {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-slow-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes voice-ring {
          0% { width: 100px; height: 100px; opacity: 0.8; border-width: 2px; }
          100% { width: 600px; height: 600px; opacity: 0; border-width: 0px; }
        }
        .animate-spin-fast { animation: spin-fast 3s linear infinite; }
        .animate-spin-slow-reverse { animation: spin-slow-reverse 15s linear infinite; }
        .animate-voice-ring { animation: voice-ring 1.5s ease-out infinite; }
      `}</style>
    </div>
  );
};

export default Orb;
