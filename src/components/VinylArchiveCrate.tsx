import { motion, AnimatePresence } from 'motion/react';
import { Album } from '../types';

interface VinylArchiveCrateProps {
  albums: Album[];
  selectedId: string;
  onSelect: (album: Album) => void;
}

export default function VinylArchiveCrate({ albums, selectedId, onSelect }: VinylArchiveCrateProps) {
  return (
    <div className="vinyl-crate-scene relative w-[540px] h-[540px] flex items-center justify-center perspective-2000">
      <div className="crate relative w-[360px] h-[360px] preserve-3d rotate-x-[20deg] -rotate-y-[25deg] translate-y-12">
        
        {/* Back Panel */}
        <div className="crate-back-panel absolute inset-0 frosted-acrylic translate-z-[-260px]">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-white/40" />
        </div>

        {/* Bottom Panel */}
        <div className="crate-bottom-panel absolute bottom-0 left-0 right-0 h-[260px] frosted-acrylic origin-bottom rotate-x-90 translate-y-[130px] translate-z-[-130px]" />

        {/* Left Panel */}
        <div className="crate-left-panel absolute top-0 bottom-0 left-0 w-[260px] frosted-acrylic origin-left -rotate-y-90 -translate-x-[130px] translate-z-[-130px]">
           <div className="absolute top-0 right-0 h-full w-[1px] bg-white/30" />
        </div>

        {/* Right Panel */}
        <div className="crate-right-panel absolute top-0 bottom-0 right-0 w-[260px] frosted-acrylic origin-right rotate-y-90 translate-x-[130px] translate-z-[-130px]">
           <div className="absolute top-0 left-0 h-full w-[1px] bg-white/30" />
        </div>

        {/* Sleeve Stack (Non-selected ones) */}
        <div className="sleeve-stack absolute inset-0 p-8 translate-z-[-200px] preserve-3d">
          {albums.map((album, idx) => {
            if (album.id === selectedId) return null;
            // Reverse index for visual stacking from back to front
            const stackPos = albums.length - idx - 1;
            return (
              <div 
                key={`sleeve-${album.id}`}
                className="absolute inset-x-8 bottom-8 aspect-square bg-[#0a0a0a] rounded-sm shadow-lg overflow-hidden group border border-white/5 cursor-pointer"
                style={{ 
                  transform: `translateZ(${stackPos * 12}px) translateY(${stackPos * -2}px)`,
                  opacity: 0.4 + (stackPos * 0.1)
                }}
                onClick={() => onSelect(album)}
              >
                <img src={album.coverUrl} className="w-full h-full object-cover opacity-60 grayscale-[0.5]" />
              </div>
            );
          })}
        </div>

        {/* Selected Sleeve Section */}
        <div className="selected-sleeve-container absolute inset-0 p-8 translate-z-[-80px] preserve-3d pointer-events-none">
          {albums.map((album) => {
            if (album.id !== selectedId) return null;
            return (
              <motion.div 
                key={`selected-${album.id}`}
                className="selected-sleeve absolute inset-x-8 bottom-8 aspect-square preserve-3d pointer-events-auto cursor-pointer"
                initial={{ z: 0, y: 0 }}
                animate={{ z: 60, y: -40 }}
                transition={{ type: "spring", stiffness: 80, damping: 20 }}
                onClick={() => onSelect(album)}
              >
                {/* Album Cover Sleeve */}
                <motion.div 
                  className="album-cover absolute inset-0 bg-[#111] rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden z-10"
                  animate={{ x: -60, rotateY: -5 }}
                >
                  <img src={album.coverUrl} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-white/5" />
                  
                  {/* Subtle Label */}
                  <div className="absolute top-4 left-4 bg-white/90 px-2 py-0.5 text-[7px] font-bold text-black uppercase tracking-tighter shadow-sm">
                    {album.id}
                  </div>
                </motion.div>

                {/* Vinyl Disc sliding out */}
                <motion.div 
                  className="vinyl-disc absolute top-4 right-[-40px] w-full aspect-square rounded-full bg-[#050505] z-0 shadow-2xl"
                  initial={{ x: 0, opacity: 0 }}
                  animate={{ x: 100, opacity: 1, rotate: 15 }}
                  style={{ 
                    background: `radial-gradient(circle at center, ${album.color}22 0%, #050505 40%, #050505 100%)`,
                  }}
                >
                   {/* Grooves */}
                   <div className="absolute inset-0 rounded-full opacity-10 border border-white/20" />
                   <div className="absolute inset-4 rounded-full opacity-5 border border-white/40" />
                   <div className="absolute inset-12 rounded-full opacity-5 border border-white/40" />
                   {/* Light sweep */}
                   <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-full" />
                   {/* Center Label */}
                   <div className="absolute inset-[33%] rounded-full bg-neutral-900 border border-white/5 flex items-center justify-center overflow-hidden">
                      <img src={album.coverUrl} className="w-full h-full object-cover opacity-50 scale-150" />
                      <div className="w-2 h-2 rounded-full bg-white/20" />
                   </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Front Panel (Notched design) */}
        <div 
          className="crate-front-panel absolute bottom-0 left-0 right-0 h-[45%] frosted-acrylic translate-z-[0px] shadow-[0_30px_60px_rgba(0,0,0,0.15)] flex flex-col justify-end p-8"
          style={{ 
            clipPath: 'polygon(0% 15%, 15% 15%, 20% 0%, 80% 0%, 85% 15%, 100% 15%, 100% 100%, 0% 100%)'
          }}
        >
          {/* Internal structure details */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-white/40" />
          
          <div className="flex justify-between items-end">
            <div className="space-y-1">
              <span className="block text-[8px] tracking-[0.4em] font-bold text-white/30 uppercase">Archive No.</span>
              <span className="block text-sm tracking-widest font-medium text-white/90">UNIT 01—025</span>
            </div>
            <div className="flex flex-col space-y-2 items-end">
               <div className="w-8 h-px bg-white/10" />
               <div className="w-12 h-px bg-white/10" />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
