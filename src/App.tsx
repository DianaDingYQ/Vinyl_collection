/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AudioWaveform as Waveform, 
  ArrowRight, 
  Globe, 
  RotateCcw,
  Play,
  Pause,
  SkipBack,
  SkipForward
} from 'lucide-react';
import { ALBUMS } from './constants';
import { Album, AppView } from './types';

// Components
import VinylArchiveCrate from './components/VinylArchiveCrate';
import ListeningRoom from './components/ListeningRoom';
import Header from './components/Header';
import Footer from './components/Footer';

export default function App() {
  const [view, setView] = useState<AppView>('collection');
  const [selectedAlbum, setSelectedAlbum] = useState<Album>(ALBUMS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleSelectAlbum = (album: Album) => {
    if (selectedAlbum.id === album.id) {
      setView('listening');
      setIsPlaying(true);
    } else {
      setSelectedAlbum(album);
    }
  };

  const handleEnterListeningRoom = () => {
    setView('listening');
  };

  const handleBackToCollection = () => {
    setView('collection');
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, selectedAlbum]);

  return (
    <div className="relative h-screen w-full bg-brand-orange selection:bg-brand-black selection:text-brand-cream overflow-hidden flex flex-col">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_0%,transparent_70%)] pointer-events-none" />
      
      <audio 
        ref={audioRef}
        src={selectedAlbum.audioUrl}
        loop
      />
      
      <Header view={view} onBack={handleBackToCollection} />

      <main className="flex-1 relative flex items-center justify-center pointer-events-none sm:pointer-events-auto mt-12">
        <AnimatePresence mode="wait">
          {view === 'collection' ? (
            <motion.div
              key="collection"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-7xl px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center"
            >
              {/* Left Column: Text */}
              <div className="lg:col-span-5 space-y-16">
                <div className="space-y-6">
                  <h2 className="text-6xl lg:text-[5.5rem] font-display font-medium leading-[0.95] text-brand-black tracking-[-0.03em]">
                    A DIGITAL<br />
                    ARCHIVE<br />
                    FOR VINYL
                  </h2>
                  <div className="flex flex-col space-y-2 text-brand-black/30 text-xl font-medium tracking-tight">
                    <span>Collect. Preservation. Sonic artifacts.</span>
                  </div>
                </div>

                <div className="pt-8 flex items-center group cursor-pointer pointer-events-auto" onClick={handleEnterListeningRoom}>
                  <div className="space-y-1 mr-8">
                    <span className="block text-[9px] font-bold tracking-[0.4em] text-brand-black/30 uppercase">Vault Entrance</span>
                    <span className="block text-sm font-bold tracking-[0.1em] text-brand-black uppercase">Start Playback</span>
                  </div>
                  <div className="w-16 h-16 rounded-full border border-brand-black flex items-center justify-center group-hover:bg-brand-black group-hover:text-brand-orange transition-all duration-700 shadow-2xl group-hover:shadow-brand-black/30">
                    <ArrowRight size={24} strokeWidth={1.2} />
                  </div>
                </div>
              </div>

              {/* Center/Right Column: Vinyl Box */}
              <div className="lg:col-span-12 flex justify-center pointer-events-auto">
                <VinylArchiveCrate 
                  albums={ALBUMS} 
                  selectedId={selectedAlbum.id} 
                  onSelect={handleSelectAlbum} 
                />
              </div>
            </motion.div>
          ) : (
            <ListeningRoom 
              key="listening"
              album={selectedAlbum}
              isPlaying={isPlaying}
              onTogglePlay={togglePlay}
              onBack={handleBackToCollection}
            />
          )}
        </AnimatePresence>
      </main>

      <Footer album={selectedAlbum} isPlaying={isPlaying} togglePlay={togglePlay} />
      
      {/* Texture & Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.05] mix-blend-overlay z-[100] bg-[url('https://www.transparenttextures.com/patterns/p6.png')]" />
      <div className="fixed inset-0 pointer-events-none opacity-[0.02] mix-blend-soft-light z-[101] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
    </div>
  );
}

