import { useEffect, useState } from 'react';
import { getPcPartThumbnails } from '../utils/pcAssetThumbnails';

function IsometricFallbackSvg({ partId }) {
  switch (partId) {
    case 'mainboard':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect x="10" y="8" width="44" height="48" rx="6" fill="#232836" stroke="#38A779" strokeWidth="2" />
          <rect x="20" y="16" width="18" height="18" rx="3" fill="#38A779" fillOpacity="0.22" stroke="#38A779" strokeWidth="1.5" />
          <rect x="42" y="14" width="4" height="22" rx="1.5" fill="#F79B59" />
          <rect x="48" y="14" width="4" height="22" rx="1.5" fill="#7D78E8" />
          <rect x="16" y="40" width="26" height="4" rx="2" fill="#7D78E8" />
          <circle cx="46" cy="46" r="5" fill="#38A779" fillOpacity="0.35" stroke="#38A779" strokeWidth="1.5" />
        </svg>
      );
    case 'cpu':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect x="12" y="12" width="40" height="40" rx="8" fill="#1E2025" stroke="#7D78E8" strokeWidth="2" />
          <circle cx="32" cy="32" r="14" fill="#2D3142" stroke="#7D78E8" strokeWidth="2" />
          <path d="M32 20 C36 26, 36 28, 32 32 C38 28, 40 28, 44 32 C38 36, 36 36, 32 32 C36 38, 36 40, 32 44 C28 38, 28 36, 32 32 C26 36, 24 36, 20 32 C26 28, 28 28, 32 32 C28 26, 28 24, 32 20 Z" fill="#928DFF" />
          <circle cx="32" cy="32" r="4" fill="#FFFFFF" />
        </svg>
      );
    case 'ram':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect x="16" y="10" width="12" height="44" rx="3" fill="#232836" stroke="#F79B59" strokeWidth="1.8" />
          <rect x="18" y="12" width="8" height="7" rx="1.5" fill="#7D78E8" />
          <rect x="34" y="10" width="12" height="44" rx="3" fill="#232836" stroke="#7D78E8" strokeWidth="1.8" />
          <rect x="36" y="12" width="8" height="7" rx="1.5" fill="#38BDF8" />
          <path d="M18 54 H26 M36 54 H44" stroke="#F79B59" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'ssd':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect x="12" y="18" width="40" height="28" rx="5" fill="#1E2025" stroke="#7D78E8" strokeWidth="2" />
          <rect x="18" y="24" width="16" height="16" rx="2" fill="#7D78E8" fillOpacity="0.3" stroke="#7D78E8" strokeWidth="1.5" />
          <circle cx="44" cy="26" r="3" fill="#38A779" />
          <rect x="38" y="34" width="10" height="4" rx="1" fill="#F79B59" />
        </svg>
      );
    case 'psu':
    default:
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect x="10" y="14" width="44" height="36" rx="6" fill="#1E2025" stroke="#F79B59" strokeWidth="2" />
          <circle cx="28" cy="32" r="11" fill="#2B2E36" stroke="#F79B59" strokeWidth="1.8" />
          <circle cx="28" cy="32" r="4" fill="#F79B59" />
          <rect x="44" y="22" width="5" height="20" rx="2" fill="#38A779" />
        </svg>
      );
  }
}

/**
 * Displays a crisp 3D hardware asset thumbnail rendered from `public/models/pc.glb`
 * with an instant isometric SVG hardware illustration fallback.
 */
export default function ComponentAssetThumb({ partId, alt, className = 'h-12 w-12' }) {
  const [thumbnails, setThumbnails] = useState({});

  useEffect(() => {
    let mounted = true;
    getPcPartThumbnails().then((map) => {
      if (mounted && map) setThumbnails(map);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const src = thumbnails[partId];

  return (
    <div className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl ${className}`}>
      {src ? (
        <img
          src={src}
          alt={alt || partId}
          draggable={false}
          className="h-full w-full object-contain drop-shadow-[0_4px_8px_rgba(24,25,29,0.22)]"
        />
      ) : (
        <IsometricFallbackSvg partId={partId} />
      )}
    </div>
  );
}
