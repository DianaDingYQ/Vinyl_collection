/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { ALBUMS } from './constants';
import { Album, AppView } from './types';

// Components
import CollectionHome from './components/CollectionHome';
import ListeningRoom from './components/ListeningRoom';

export default function App() {
  const [view, setView] = useState<AppView>('collection');
  const [selectedAlbum, setSelectedAlbum] = useState<Album>(ALBUMS[2] ?? ALBUMS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleActiveAlbumChange = (album: Album) => {
    setSelectedAlbum(album);
    setIsPlaying(false);
  };

  const handleEnterListeningRoom = (album = selectedAlbum) => {
    setSelectedAlbum(album);
    setView('listening');
    setIsPlaying(true);
  };

  const handleBackToCollection = () => {
    setView('collection');
    setIsPlaying(false);
  };

  const handleListeningAlbumChange = (album: Album) => {
    setSelectedAlbum(album);
    setIsPlaying(false);
  };

  const handlePreviousAlbum = () => {
    const currentIndex = ALBUMS.findIndex((album) => album.id === selectedAlbum.id);
    const previousIndex = (currentIndex - 1 + ALBUMS.length) % ALBUMS.length;
    handleListeningAlbumChange(ALBUMS[previousIndex]);
  };

  const handleNextAlbum = () => {
    const currentIndex = ALBUMS.findIndex((album) => album.id === selectedAlbum.id);
    const nextIndex = (currentIndex + 1) % ALBUMS.length;
    handleListeningAlbumChange(ALBUMS[nextIndex]);
  };

  const togglePlay = () => {
    if (view === 'collection') {
      handleEnterListeningRoom(selectedAlbum);
      return;
    }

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
      
      <main className="flex-1 relative flex items-center justify-center pointer-events-none sm:pointer-events-auto">
        <AnimatePresence mode="wait">
          {view === 'collection' ? (
            <CollectionHome
              albums={ALBUMS}
              selectedAlbum={selectedAlbum}
              onSelectAlbum={handleActiveAlbumChange}
              onOpenAlbum={handleEnterListeningRoom}
            />
          ) : (
            <ListeningRoom 
              key="listening"
              album={selectedAlbum}
              albums={ALBUMS}
              isPlaying={isPlaying}
              onTogglePlay={togglePlay}
              onBack={handleBackToCollection}
              onPrevious={handlePreviousAlbum}
              onNext={handleNextAlbum}
              onSelectAlbum={handleListeningAlbumChange}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Texture & Noise Overlay */}
      {view === 'listening' && (
        <>
          <div className="fixed inset-0 pointer-events-none opacity-[0.05] mix-blend-overlay z-[100] bg-[url('https://www.transparenttextures.com/patterns/p6.png')]" />
          <div className="fixed inset-0 pointer-events-none opacity-[0.02] mix-blend-soft-light z-[101] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
        </>
      )}
    </div>
  );
}
