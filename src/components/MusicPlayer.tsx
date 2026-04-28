import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { motion } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  duration: number;
  color: string;
}

const DUMMY_TRACKS: Track[] = [
  { id: 1, title: 'SYS_DRIFT.wav', artist: 'KERN_SYNTH_01', duration: 184, color: '#00ffff' },
  { id: 2, title: 'NEON_VOID.mp3', artist: 'PROTOCOL_R7', duration: 215, color: '#ff00ff' },
  { id: 3, title: 'GLITCH_LOG.bin', artist: 'NULL_POINTER', duration: 156, color: '#ffffff' },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            handleSkip(1);
            return 0;
          }
          return p + (100 / currentTrack.duration);
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTrack]);

  const handleTogglePlay = () => setIsPlaying(!isPlaying);
  
  const handleSkip = (direction: number) => {
    setCurrentTrackIndex(prev => (prev + direction + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const formatTime = (percent: number, total: number) => {
    const totalSeconds = Math.floor((percent / 100) * total);
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full max-w-[500px] bg-black border-2 border-zinc-800 p-8 relative overflow-hidden">
      {/* Background Static Simulation */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/60-lines.png')]" />
      
      <div className="flex flex-col gap-8 relative z-10">
        <div className="flex items-start gap-6">
          <div 
            className="w-24 h-24 border-2 flex items-center justify-center relative overflow-hidden animate-pulse"
            style={{ 
              borderColor: currentTrack.color,
              boxShadow: isPlaying ? `0 0 20px ${currentTrack.color}44` : 'none'
            }}
          >
            <Music style={{ color: currentTrack.color }} size={40} />
            <div className="absolute top-0 left-0 w-full h-px bg-white/20 animate-bounce" />
          </div>

          <div className="flex-1 space-y-1">
            <h3 className="text-white font-bold text-3xl tracking-tighter uppercase glitch-text" data-text={currentTrack.title}>
              {currentTrack.title}
            </h3>
            <p className="text-zinc-500 text-xs font-mono uppercase tracking-[0.4em]">
              SOURCE: {currentTrack.artist}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-3">
          <div className="h-4 w-full bg-zinc-900 border border-zinc-800 p-0.5 relative">
            <div 
              className="h-full bg-white transition-all duration-1000 ease-linear"
              style={{ width: `${progress}%`, backgroundColor: currentTrack.color }}
            />
            {/* Visual markers */}
            <div className="absolute inset-0 flex justify-between px-4 pointer-events-none">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="w-px h-full bg-black/40" />
              ))}
            </div>
          </div>
          <div className="flex justify-between text-[10px] font-mono text-zinc-500 tracking-widest uppercase">
            <span>ELAPSED: {formatTime(progress, currentTrack.duration)}</span>
            <span>TOTAL: {formatTime(100, currentTrack.duration)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between border-t border-zinc-900 pt-6">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => handleSkip(-1)}
              className="text-zinc-600 hover:text-cyan-400 transition-colors"
            >
              <SkipBack size={28} />
            </button>
            
            <button 
              onClick={handleTogglePlay}
              className="px-8 py-3 bg-white text-black font-black uppercase tracking-widest hover:invert transition-all flex items-center gap-2"
              style={{ backgroundColor: currentTrack.color }}
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
              <span>{isPlaying ? 'PAUSE' : 'EXECUTE'}</span>
            </button>

            <button 
              onClick={() => handleSkip(1)}
              className="text-zinc-600 hover:text-fuchsia-400 transition-colors"
            >
              <SkipForward size={28} />
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-zinc-600 font-mono text-[10px] tracking-widest border-l border-zinc-900 pl-6">
            <Volume2 size={14} />
            <span>GAIN: 82%</span>
          </div>
        </div>
      </div>

      {/* Decorative Corner */}
      <div className="absolute top-0 right-0 w-8 h-8 flex flex-col items-end p-2 pointer-events-none">
        <div className="w-4 h-[1px] bg-zinc-800" />
        <div className="w-[1px] h-4 bg-zinc-800" />
      </div>
    </div>
  );
}
