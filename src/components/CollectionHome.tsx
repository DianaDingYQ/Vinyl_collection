import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Album } from '../types';

interface CollectionHomeProps {
  albums: Album[];
  selectedAlbum: Album;
  onSelectAlbum: (album: Album) => void;
  onOpenAlbum: (album: Album) => void;
}

function CollectionVinylDisc({ album, size = 400 }: { album: Album; size?: number }) {
  const r = size / 2;
  const labelR = size * 0.2;
  const catalog = `VV.${album.id}`;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="cv-vinyl-svg" aria-hidden="true">
      <defs>
        <radialGradient id={`cv-body-${album.id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#1a1612" />
          <stop offset="0.55" stopColor="#0a0807" />
          <stop offset="0.95" stopColor="#181410" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <radialGradient id={`cv-sheen-${album.id}`} cx="0.32" cy="0.22" r="0.78">
          <stop offset="0" stopColor="#5a4e3a" stopOpacity="0.45" />
          <stop offset="0.5" stopColor="#1a1612" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={r} cy={r} r={r - 1} fill={`url(#cv-body-${album.id})`} />
      <circle cx={r} cy={r} r={r - 1} fill={`url(#cv-sheen-${album.id})`} />
      <circle cx={r} cy={r} r={r - 1} fill="none" stroke="#2a241c" strokeWidth="0.8" />

      <g stroke="#231f17" strokeWidth="0.35" fill="none" opacity="0.65">
        {Array.from({ length: 78 }).map((_, index) => (
          <circle key={index} cx={r} cy={r} r={labelR + 5 + index * ((r - labelR - 12) / 78)} />
        ))}
      </g>

      <path
        d={`M ${r * 0.35} ${r * 0.68} A ${r * 0.92} ${r * 0.92} 0 0 1 ${r * 1.58} ${r * 0.6}`}
        stroke="#7a684a"
        strokeWidth="0.5"
        fill="none"
        opacity="0.4"
      />

      <circle cx={r} cy={r} r={labelR} fill="#efe6d5" />
      <circle cx={r} cy={r} r={labelR} fill="none" stroke="#1a1612" strokeWidth="0.4" opacity="0.4" />
      <circle cx={r} cy={r} r={labelR * 0.42} fill="none" stroke="#1a1612" strokeWidth="0.3" opacity="0.3" />

      <text
        x={r}
        y={r + 2}
        textAnchor="middle"
        fontFamily="'Instrument Serif', serif"
        fontStyle="italic"
        fontSize={size * 0.04}
        fill="#1a1612"
      >
        side
      </text>
      <text
        x={r}
        y={r + size * 0.055}
        textAnchor="middle"
        fontFamily="'JetBrains Mono', monospace"
        fontSize={size * 0.022}
        fill="#1a1612"
        letterSpacing="2.5"
      >
        {catalog}
      </text>

      <circle cx={r} cy={r} r={size * 0.012} fill="#0a0807" />
    </svg>
  );
}

export default function CollectionHome({ albums, selectedAlbum, onSelectAlbum, onOpenAlbum }: CollectionHomeProps) {
  const [hoverId, setHoverId] = useState<string | null>(null);

  const stackOrder = useMemo(() => {
    const selected = albums.find((album) => album.id === selectedAlbum.id) ?? albums[0];
    return [selected, ...albums.filter((album) => album.id !== selected.id)];
  }, [albums, selectedAlbum.id]);

  const selectedIndex = Math.max(0, albums.findIndex((album) => album.id === selectedAlbum.id));

  const selectByOffset = (offset: number) => {
    const nextIndex = (selectedIndex + offset + albums.length) % albums.length;
    onSelectAlbum(albums[nextIndex]);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        selectByOffset(-1);
      }
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        selectByOffset(1);
      }
      if (event.key === 'Enter') {
        onOpenAlbum(selectedAlbum);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedAlbum, selectedIndex]);

  return (
    <section className="cv-stage">
      <div className="cv-ambient" />

      <nav className="cv-top-nav" aria-label="Collection navigation">
        <div className="cv-nav-left">
          <span className="cv-logo-mark" />
          <span className="cv-logo-text">VIRTUAL VINYL · ARCHIVE NO.07</span>
        </div>
        <div className="cv-nav-right">
          <span className="cv-nav-item active">COLLECTION</span>
          <span className="cv-nav-item">EXHIBITS</span>
          <span className="cv-nav-item">ABOUT</span>
          <span className="cv-nav-item">CODE</span>
        </div>
      </nav>

      <aside className="cv-caption">
        <div className="cv-cap-eyebrow">
          <span />
          GALLERY ONE - {String(albums.length).padStart(2, '0')} HOLDINGS
        </div>

        <h1 className="cv-cap-title">
          A digital
          <br />
          archive for
          <br />
          <em>vinyl culture.</em>
        </h1>

        <div className="cv-cap-sub">
          <span>Collect.</span>
          <span>Preserve.</span>
          <span>Listen.</span>
        </div>

        <div className="cv-sel-card" key={selectedAlbum.id}>
          <div className="cv-sel-eyebrow">
            <span />
            NOW VIEWING · VV.{selectedAlbum.id}
          </div>
          <div className="cv-sel-title">{selectedAlbum.title}</div>
          <div className="cv-sel-credit">
            <span>{selectedAlbum.artist}</span>
            <span>·</span>
            <span>{selectedAlbum.year}</span>
          </div>
          <button type="button" className="cv-sel-cta" onClick={() => onOpenAlbum(selectedAlbum)}>
            <span>OPEN RECORD</span>
            <span>↗</span>
          </button>
        </div>
      </aside>

      <div className="cv-stack-zone">
        <div className="cv-stack-shadow" />
        <div className="cv-stack-wrap">
          <div className="cv-stack">
            {stackOrder.map((album, depth) => {
              const isFront = depth === 0;
              const isHover = hoverId === album.id && !isFront;
              const numericId = Number(album.id);
              const y = -depth * 14 + (isHover ? -7 : 0);
              const x = (((numericId || depth) * 17) % 5 - 2) * 0.7 + (isHover ? 6 : 0);
              const scale = 1 - depth * 0.008;
              const rotation = (((numericId || depth) * 31) % 5 - 2) * 0.18;
              const brightness = isFront ? 1 : Math.max(0.55, 1 - depth * 0.04);
              const saturate = isFront ? 1 : Math.max(0.6, 1 - depth * 0.04);

              return (
                <button
                  key={album.id}
                  type="button"
                  className={`cv-record ${isFront ? 'front' : ''}`}
                  style={{
                    transform: `translate3d(${x}px, ${y}px, 0) rotate(${rotation}deg) scale(${scale})`,
                    zIndex: 200 - depth,
                    filter: `brightness(${brightness}) saturate(${saturate})`,
                  }}
                  onMouseEnter={() => setHoverId(album.id)}
                  onMouseLeave={() => setHoverId(null)}
                  onFocus={() => setHoverId(album.id)}
                  onBlur={() => setHoverId(null)}
                  onClick={() => {
                    if (isFront) onOpenAlbum(album);
                    else onSelectAlbum(album);
                  }}
                  aria-label={isFront ? `Open ${album.title}` : `Bring ${album.title} forward`}
                >
                  {isFront && (
                    <div className="cv-vinyl-behind">
                      <CollectionVinylDisc album={album} />
                    </div>
                  )}

                  <div className="cv-cover-frame">
                    <img src={album.coverUrl} alt="" />
                    <div className="cv-cover-art" style={{ '--album-color': album.color } as CSSProperties}>
                      <span className="cv-cover-id">{album.id}</span>
                      <span className="cv-cover-dot" />
                      <div className="cv-cover-title">
                        <strong>{album.title}</strong>
                        <span>{album.artist}</span>
                      </div>
                    </div>
                    <div className="cv-cover-edge-top" />
                    {isFront && <div className="cv-cover-sheen" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="cv-stack-hint">
          <span>↑</span>
          <span>CLICK ANY EDGE TO BRING FORWARD</span>
        </div>
      </div>

      <div className="cv-bottom-bar">
        <div className="cv-bb-index">
          <span>{String(selectedIndex + 1).padStart(2, '0')}</span>
          <i>/</i>
          <span>{String(albums.length).padStart(2, '0')}</span>
        </div>
        <div className="cv-bb-arrows">
          <button type="button" onClick={() => selectByOffset(-1)} aria-label="Previous record">
            <ChevronLeft size={16} strokeWidth={1.5} />
          </button>
          <button type="button" onClick={() => selectByOffset(1)} aria-label="Next record">
            <ChevronRight size={16} strokeWidth={1.5} />
          </button>
        </div>
        <div className="cv-bb-spec">
          <span>33 1/3 RPM</span>
          <span>STEREO</span>
          <span>ARCHIVAL</span>
        </div>
      </div>

      <div className="cv-exhibit-mark">
        <span>EXHIBIT</span>
        <strong>07</strong>
        <span>MMXXVI</span>
      </div>

      <div className="cv-crosshair cv-ch-tl" />
      <div className="cv-crosshair cv-ch-tr" />
      <div className="cv-crosshair cv-ch-bl" />
      <div className="cv-crosshair cv-ch-br" />
    </section>
  );
}
