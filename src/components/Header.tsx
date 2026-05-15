import { motion } from 'motion/react';
import { AppView } from '../types';
import { AudioWaveform as Waveform } from 'lucide-react';

interface HeaderProps {
  view: AppView;
  onBack: () => void;
}

export default function Header({ view, onBack }: HeaderProps) {
  return (
    <header className="px-12 py-10 w-full flex items-center justify-between z-50 fixed top-0 left-0">
      <div className="flex items-center space-x-4 cursor-pointer group" onClick={onBack}>
        <div className="w-2 h-2 rounded-full bg-brand-black group-hover:scale-125 transition-transform" />
        <h1 className="text-[10px] font-bold tracking-[0.4em] text-brand-black uppercase pt-0.5">
          Virtual Vinyl Collection
        </h1>
      </div>

      <nav className="flex items-center space-x-16">
        {['COLLECTION', 'EXHIBITS', 'ABOUT', 'CODE'].map((item) => (
          <div key={item} className="relative group cursor-pointer hidden md:block">
            <span className="text-[10px] tracking-[0.25em] font-bold text-brand-black/60 group-hover:text-brand-black transition-colors uppercase">
              {item}
            </span>
            {item === 'COLLECTION' && view === 'collection' && (
              <motion.div 
                layoutId="nav-dot"
                className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-brand-black" 
              />
            )}
          </div>
        ))}
        
        <div className="flex items-center justify-center w-10 h-10 rounded-full border border-brand-black/10 text-brand-black hover:bg-brand-black hover:text-brand-cream transition-all duration-500 cursor-pointer">
          <Waveform size={16} strokeWidth={1.5} />
        </div>
      </nav>
    </header>
  );
}
