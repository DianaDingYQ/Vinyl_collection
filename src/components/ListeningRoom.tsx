import { motion } from 'motion/react';
import { Play, Pause, RotateCcw, ArrowLeft } from 'lucide-react';
import { Album } from '../types';

interface ListeningRoomProps {
  album: Album;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onBack: () => void;
  key?: string | number;
}

export default function ListeningRoom({ album, isPlaying, onTogglePlay, onBack }: ListeningRoomProps) {
  return (
    <motion.div 
      className="w-full max-w-7xl px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center justify-items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="absolute top-0 left-8 flex items-center space-x-3 text-brand-black/50 hover:text-brand-black transition-colors group cursor-pointer pointer-events-auto"
      >
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        <span className="text-[10px] tracking-widest font-bold uppercase">Back to Collection</span>
      </button>

      {/* Left Column: Turntable */}
      <div className="relative group">
        <div className="w-[380px] h-[380px] sm:w-[480px] sm:h-[480px] bg-brand-black/5 rounded-2xl p-8 frosted-acrylic border-transparent shadow-none relative overflow-hidden backdrop-blur-none">
          {/* Turntable Platter */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[90%] aspect-square rounded-full bg-[#111] shadow-2xl relative">
              
              {/* Rotating Disc */}
              <motion.div 
                className="absolute inset-[3%] rounded-full shadow-inner relative"
                style={{ 
                  background: `conic-gradient(from 0deg, #111, #1a1a1a, #111, #1a1a1a, #111)`,
                }}
                animate={{ rotate: isPlaying ? 360 : 0 }}
                transition={{ 
                  duration: 2, 
                  ease: "linear", 
                  repeat: Infinity,
                  repeatType: "loop"
                }}
              >
                {/* Vinyl Grooves Texture */}
                <div className="absolute inset-0 opacity-40 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/brushed-alum.png')]" />
                
                {/* Center Label */}
                <div className="absolute inset-[33%] rounded-full shadow-lg flex items-center justify-center overflow-hidden">
                  <img src={album.coverUrl} className="w-full h-full object-cover opacity-80" />
                  <div className="absolute inset-0 bg-brand-black/10" />
                  <div className="w-2 h-2 rounded-full bg-brand-cream/40 z-10" />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Tonearm */}
          <motion.div 
            className="absolute top-[10%] right-[10%] w-[120px] h-6 origin-right translate-x-[20%]"
            animate={{ rotate: isPlaying ? -15 : -35 }}
            transition={{ type: "spring", stiffness: 50, damping: 20 }}
          >
            <div className="relative w-full h-full">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-brand-black/20" />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-full h-[2px] bg-brand-black/40" />
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-6 h-4 bg-brand-black/60 rounded-sm -rotate-12" />
            </div>
          </motion.div>
        </div>
        
        {/* Shadow Overlay */}
        <div className="absolute -inset-10 bg-brand-black/10 rounded-full blur-[100px] z-[-1] opacity-50" />
      </div>

      {/* Right Column: Album Info */}
      <div className="max-w-md w-full space-y-10">
        <header className="space-y-4">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-[10px] tracking-[0.3em] font-bold text-brand-black/40 uppercase"
          >
            Curator's Archive
          </motion.div>
          <div className="space-y-2">
            <motion.h2 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-5xl font-display font-medium text-brand-black"
            >
              {album.title}
            </motion.h2>
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-brand-black/60 font-medium"
            >
              {album.artist} · {album.year}
            </motion.p>
          </div>
        </header>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="p-8 bg-brand-cream/30 border border-brand-black/5 rounded-sm relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-25 transition-opacity">
            <RotateCcw size={48} strokeWidth={1} />
          </div>
          <p className="text-sm leading-relaxed text-brand-black/70 italic font-medium">
            "{album.note}"
          </p>
        </motion.div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-center space-x-8"
        >
          <button 
            onClick={onTogglePlay}
            className="px-10 py-4 bg-brand-black text-brand-cream rounded-full flex items-center space-x-4 hover:scale-[1.02] active:scale-[0.98] transition-all pointer-events-auto"
          >
            {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
            <span className="text-xs font-bold tracking-widest uppercase">
              {isPlaying ? 'Pause Experience' : 'Resume Playback'}
            </span>
          </button>

          <div className="flex space-x-1">
            {[...Array(3)].map((_, i) => (
              <div key={i} className={`w-1 h-1 rounded-full ${i === 1 ? 'bg-brand-black' : 'bg-brand-black/20'}`} />
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
