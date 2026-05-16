import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Album } from '../types';

interface ListeningRoomProps {
  album: Album;
  albums: Album[];
  isPlaying: boolean;
  onTogglePlay: () => void;
  onBack: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onSelectAlbum: (album: Album) => void;
  key?: string | number;
}

function VinylDisc({ album }: { album: Album }) {
  return (
    <div className="lr-vinyl-disc" aria-hidden="true">
      <div className="lr-vinyl-sheen" />
      <div className="lr-vinyl-label" style={{ backgroundColor: album.color }}>
        <div className="lr-vinyl-label-ring" />
        <span>side</span>
        <strong>VV.{album.id}</strong>
      </div>
    </div>
  );
}

export default function ListeningRoom({
  album,
  albums,
  isPlaying,
  onTogglePlay,
  onBack,
  onPrevious,
  onNext,
  onSelectAlbum,
}: ListeningRoomProps) {
  const currentIndex = Math.max(0, albums.findIndex((item) => item.id === album.id));
  const catalog = `VV.${album.id}`;
  const runtime = currentIndex % 2 === 0 ? '37:14' : '44:02';
  const side = currentIndex % 2 === 0 ? 'A' : 'B';

  return (
    <section className="lr-stage pointer-events-auto">
      <div className="lr-ambient" />
      <div className="lr-vignette" />
      <div className="lr-grain" />

      <header className="lr-topbar">
        <button type="button" className="lr-back-btn" onClick={onBack}>
          <span className="lr-back-arrow">←</span>
          <span>BACK TO COLLECTION</span>
        </button>
        <div className="lr-brand-mark">
          <span className="lr-brand-dot" />
          <span>VIRTUAL VINYL · ARCHIVE NO.07</span>
        </div>
      </header>

      <main className="lr-focus">
        <div className="lr-object-col">
          <div className="lr-object-stage">
            <div className={`lr-vinyl-holder ${isPlaying ? 'spinning' : ''}`}>
              <VinylDisc album={album} />
            </div>

            <div className="lr-cover-holder" key={album.id}>
              <img className="lr-cover-image" src={album.coverUrl} alt={`${album.title} cover`} />
              <div className="lr-cover-overlay">
                <span className="lr-cover-id">{album.id}</span>
                <span className="lr-cover-dot" />
                <div className="lr-cover-title">
                  <strong>{album.title}</strong>
                  <span>{album.artist}</span>
                </div>
              </div>
              <div className="lr-cover-sheen" />
              <div className="lr-cover-edge-top" />
            </div>

            <div className={`lr-tonearm ${isPlaying ? 'engaged' : ''}`}>
              <div className="lr-arm-pivot" />
              <div className="lr-arm-shaft" />
              <div className="lr-arm-head" />
            </div>
          </div>
        </div>

        <div className="lr-text-col">
          <div className="lr-eyebrow">
            <span className="lr-eb-line" />
            <span>
              CURATOR'S ARCHIVE - {String(currentIndex + 1).padStart(2, '0')} / {String(albums.length).padStart(2, '0')}
            </span>
          </div>

          <h1 className="lr-album-title" key={`title-${album.id}`}>
            {album.title}
          </h1>

          <div className="lr-album-credit">
            <span className="lr-credit-artist">{album.artist}</span>
            <span className="lr-credit-sep">·</span>
            <span>{album.year}</span>
            <span className="lr-credit-sep">·</span>
            <span>{catalog}</span>
          </div>

          <blockquote className="lr-album-quote" key={`quote-${album.id}`}>
            <span>“</span>
            {album.note}
            <span>”</span>
          </blockquote>

          <div className="lr-controls-row">
            <button
              type="button"
              className={`lr-play-btn ${isPlaying ? 'is-playing' : ''}`}
              onClick={onTogglePlay}
            >
              <span className="lr-play-icon">
                {isPlaying ? (
                  <span className="lr-pause-bars">
                    <span />
                    <span />
                  </span>
                ) : (
                  <span className="lr-play-tri" />
                )}
              </span>
              <span>{isPlaying ? 'NOW PLAYING' : 'PLAY RECORD'}</span>
            </button>

            <div className="lr-dots" aria-label="Album selection">
              {albums.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`lr-dot ${item.id === album.id ? 'on' : ''}`}
                  onClick={() => onSelectAlbum(item)}
                  title={`${item.artist} - ${item.title}`}
                  aria-label={`Select ${item.title}`}
                />
              ))}
            </div>
          </div>

          <div className="lr-micro-meta">
            <span>SIDE {side}</span>
            <span>/</span>
            <span>{runtime}</span>
            <span>/</span>
            <span>33 1/3 RPM</span>
            <span>/</span>
            <span>STEREO · FLAC 24/96</span>
          </div>
        </div>
      </main>

      <div className="lr-side-nav">
        <button type="button" className="lr-sn-btn" onClick={onPrevious} aria-label="Previous record">
          <ChevronLeft size={18} strokeWidth={1.5} />
        </button>
        <div className="lr-sn-count">
          <span>{String(currentIndex + 1).padStart(2, '0')}</span>
          <i />
          <span>{String(albums.length).padStart(2, '0')}</span>
        </div>
        <button type="button" className="lr-sn-btn" onClick={onNext} aria-label="Next record">
          <ChevronRight size={18} strokeWidth={1.5} />
        </button>
      </div>

      <div className="lr-corner-mark">
        <span>
          <b>EXHIBIT</b>
          <i>07</i>
        </span>
        <span>
          <b>EST</b>
          <i>MMXXVI</i>
        </span>
      </div>

      <div className="lr-crosshair lr-ch-tl" />
      <div className="lr-crosshair lr-ch-tr" />
      <div className="lr-crosshair lr-ch-bl" />
      <div className="lr-crosshair lr-ch-br" />
    </section>
  );
}
