import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans relative overflow-hidden">
      {/* Background Glitch Layer */}
      <div className="fixed inset-0 pointer-events-none opacity-20 bg-[url('https://www.transparenttextures.com/patterns/simple-dashed.png')]" />
      
      {/* Header / System Bar */}
      <header className="h-16 border-b-2 border-zinc-900 flex items-center justify-between px-10 relative z-30 bg-black">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 border-2 border-fuchsia-500 flex items-center justify-center animate-[glitch_0.5s_infinite]">
            <span className="text-fuchsia-500 font-bold text-xl">X</span>
          </div>
          <h1 className="font-black text-3xl tracking-[-0.1em] uppercase flex flex-col leading-none">
            <span className="text-cyan-400 glitch-text" data-text="NEON_PULSE">NEON_PULSE</span>
            <span className="text-[10px] tracking-[0.6em] text-zinc-600">KERNEL_v2.04</span>
          </h1>
        </div>
        
        <div className="hidden lg:flex gap-12 font-mono text-[10px] uppercase tracking-[0.4em] text-zinc-400">
          <div className="flex flex-col items-end">
            <span className="text-fuchsia-500">SYS_TEMP: 84'C</span>
            <span className="animate-pulse">STATUS: CRITICAL</span>
          </div>
          <div className="flex flex-col items-end">
            <span>UPLINK: ACTIVE</span>
            <span>OS: GLITCH_ART_DISTRO</span>
          </div>
        </div>
      </header>

      {/* Main Grid Layout */}
      <main className="flex-1 flex flex-col xl:flex-row items-center justify-center gap-16 p-12 relative z-20">
        {/* Snake Arcade Section */}
        <motion.section 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="relative"
        >
          {/* Jarring frame */}
          <div className="absolute -inset-4 border-2 border-cyan-400/20 pointer-events-none skew-x-1" />
          <div className="absolute -inset-1 border border-fuchsia-500/30 pointer-events-none -skew-y-1" />
          
          <div className="relative bg-black p-4 border border-zinc-800">
            <SnakeGame />
          </div>
        </motion.section>

        {/* Music & Stats Section */}
        <motion.aside 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="w-full max-w-[500px] space-y-12"
        >
          <MusicPlayer />
          
          {/* Registry / High Scores */}
          <div className="border-t-4 border-fuchsia-500 pt-6">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-xl font-bold uppercase tracking-[0.3em] text-cyan-400">TERM_REGISTRY</h4>
              <div className="h-px flex-1 mx-4 bg-zinc-900" />
            </div>
            
            <div className="grid grid-cols-1 gap-2 font-mono">
              {[
                { name: 'X_CR0SS_SYS', score: '001240', status: 'ONLINE' },
                { name: 'VOID_WALKER_8', score: '000980', status: 'DELETED' },
                { name: 'GHOST_ID_ROOT', score: '000750', status: 'ACTIVE' }
              ].map((entry, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-zinc-950 border border-zinc-900 hover:border-fuchsia-500 transition-colors group">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-zinc-700">0{i+1}</span>
                    <span className="text-sm font-bold group-hover:text-fuchsia-500">{entry.name}</span>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="text-xs text-zinc-500 italic">{entry.status}</span>
                    <span className="text-xl font-black text-cyan-400 tabular-nums">{entry.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.aside>
      </main>

      {/* Footer Interface */}
      <footer className="h-10 border-t border-zinc-900 flex items-center px-8 bg-zinc-950 text-[10px] font-mono text-zinc-700 uppercase tracking-[0.5em] justify-between">
        <span>// CONNECTION_ENCRYPTED</span>
        <div className="flex gap-4">
          <div className="w-2 h-2 bg-fuchsia-500 animate-ping" />
          <span>DATA_FLOW: 1.4GB/S</span>
        </div>
      </footer>
      
      {/* CRT Flicker Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.05] bg-white animate-pulse" />
    </div>
  );
}

