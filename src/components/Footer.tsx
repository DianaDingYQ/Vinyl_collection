import { motion } from 'motion/react';
import { Play, Pause, Globe } from 'lucide-react';
import { Album } from '../types';

interface FooterProps {
  album: Album;
  isPlaying: boolean;
  togglePlay: () => void;
}

export default function Footer({ album, isPlaying, togglePlay }: FooterProps) {
  return (
    <footer className="w-full bg-brand-cream/80 backdrop-blur-xl border-t border-brand-black/5 px-8 py-6 flex items-center justify-between z-50">
      <div className="flex items-center space-x-12">
        <div className="flex items-center space-x-4">
          <button 
            onClick={togglePlay}
            className="w-10 h-10 rounded-full border border-brand-black flex items-center justify-center hover:bg-brand-black hover:text-brand-cream transition-all duration-300 pointer-events-auto"
          >
            {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} className="ml-0.5" fill="currentColor" />}
          </button>
          
          <div className="space-y-0.5">
            <span className="block text-[10px] uppercase font-bold tracking-widest text-brand-black/40">Now Playing</span>
            <div className="flex items-center space-x-3">
              <span className="text-sm font-medium text-brand-black uppercase">{album.title}</span>
              <span className="text-[10px] text-brand-black/40 font-mono">03:12</span>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex w-48 h-px bg-brand-black/10 relative">
          <motion.div 
            className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-brand-black"
            animate={{ left: isPlaying ? '60%' : '20%' }}
            transition={{ duration: 2, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
          />
        </div>
      </div>

      <div className="flex items-center space-x-10 text-[10px] font-medium tracking-widest text-brand-black/60 uppercase">
        <div className="hidden sm:flex items-center space-x-2">
          <span>Stereo</span>
        </div>
        <div className="hidden sm:flex items-center space-x-2">
          <span>33 ⅓ RPM</span>
        </div>
        <Globe size={16} className="opacity-40" />
      </div>
    </footer>
  );
}
