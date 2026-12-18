import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star, X, ZoomIn, ZoomOut } from 'lucide-react';
import { ArtworkItem } from '../data/exhibitionData';
import { ArtworkMedia } from './BespokeArtworks';

interface LightboxModalProps {
  artworks: ArtworkItem[];
  currentIndex: number | null;
  onClose: () => void;
  onSelectIndex: (nextIndex: number) => void;
  onEnquire: (artwork: ArtworkItem) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  artworks,
  currentIndex,
  onClose,
  onSelectIndex,
  onEnquire,
}) => {
  const [roomMode, setRoomMode] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < artworks.length;
  const artwork = isOpen ? artworks[currentIndex] : null;

  useEffect(() => {
    setIsZoomed(false);
  }, [currentIndex, roomMode]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex((currentIndex! - 1 + artworks.length) % artworks.length);
      } else if (e.key === 'ArrowRight') {
        onSelectIndex((currentIndex! + 1) % artworks.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, currentIndex, artworks.length, onClose, onSelectIndex]);

  if (!isOpen || !artwork) return null;

  const handlePrev = () => {
    onSelectIndex((currentIndex! - 1 + artworks.length) % artworks.length);
  };

  const handleNext = () => {
    onSelectIndex((currentIndex! + 1) % artworks.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#121513]/90 backdrop-blur-xs p-4 sm:p-6 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-in bg-[#F8F5EE] text-[#1D1E1C] border border-[#C8A25A]/45 rounded-[4px] max-w-6xl w-full overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-2xl my-auto">
        {/* Left: Artwork Stage */}
        <div
          className={`lg:col-span-7 relative flex flex-col items-center justify-center p-6 sm:p-10 min-h-[360px] lg:min-h-[600px] transition-colors duration-300 ${
            roomMode ? 'bg-[#EBE5DA]' : 'bg-[#121513]'
          }`}
        >
          {/* Stage Controls */}
          <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2">
            <div
              className={`inline-flex items-center p-1 rounded-[2px] border transition-colors ${
                roomMode
                  ? 'bg-[#F8F5EE]/95 border-[#D6CEC0]'
                  : 'bg-[#121513]/85 border-white/20'
              }`}
            >
              <button
                type="button"
                onClick={() => setRoomMode(false)}
                className={`px-3 py-1.5 text-[11px] font-medium uppercase tracking-widest rounded-[2px] transition-all active:scale-95 whitespace-nowrap cursor-pointer ${
                  !roomMode
                    ? 'bg-[#C8A25A] text-[#121513]'
                    : 'text-[#4C4942] hover:text-[#1D1E1C]'
                }`}
              >
                Studio Wall
              </button>
              <button
                type="button"
                onClick={() => setRoomMode(true)}
                className={`px-3 py-1.5 text-[11px] font-medium uppercase tracking-widest rounded-[2px] transition-all active:scale-95 whitespace-nowrap cursor-pointer ${
                  roomMode
                    ? 'bg-[#182921] text-[#F8F5EE]'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                In-Room View
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsZoomed((z) => !z)}
              aria-label={isZoomed ? 'Reset zoom' : 'Zoom in on brushwork'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-medium uppercase tracking-widest rounded-[2px] border motion-press whitespace-nowrap cursor-pointer ${
                roomMode
                  ? 'bg-[#F8F5EE]/95 border-[#D6CEC0] text-[#1D1E1C] hover:bg-white'
                  : 'bg-[#121513]/85 border-white/20 text-[#F8F5EE] hover:bg-[#182921]'
              }`}
            >
              {isZoomed ? (
                <>
                  <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Actual Size</span>
                </>
              ) : (
                <>
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Zoom Detail</span>
                </>
              )}
            </button>
          </div>

          {/* Canvas Frame */}
          <div className="relative z-10 flex flex-col items-center justify-center w-full mt-10 mb-4 overflow-hidden">
            <div
              key={artwork.id}
              onClick={() => setIsZoomed((z) => !z)}
              className={`animate-fade-up transition-transform duration-300 ease-out cursor-${
                isZoomed ? 'zoom-out' : 'zoom-in'
              } ${
                roomMode
                  ? 'border-[6px] border-[#1D1E1C] p-2 bg-[#F8F5EE] shadow-xl max-w-[440px]'
                  : 'border border-[#C8A25A]/30 max-w-[540px]'
              }`}
              style={{
                transform: isZoomed ? 'scale(1.5)' : 'scale(1)',
                transformOrigin: 'center center',
              }}
            >
              <div className={`w-full overflow-hidden ${roomMode ? 'max-h-[42vh]' : 'max-h-[58vh]'}`}>
                <ArtworkMedia
                  artwork={artwork}
                  imgClassName={`w-full ${
                    roomMode ? 'max-h-[42vh]' : 'max-h-[58vh]'
                  } object-contain`}
                />
              </div>
            </div>

            {roomMode && (
              <div className="mt-8 w-full max-w-md flex flex-col items-center animate-text-line">
                <div className="w-64 h-3 bg-[#182921]/85 border border-[#121513]" />
                <div className="w-48 flex justify-between px-4">
                  <div className="w-2 h-5 bg-[#4C4942]" />
                  <div className="w-2 h-5 bg-[#4C4942]" />
                </div>
                <span className="mt-2 text-[11px] uppercase tracking-widest text-[#4C4942]">
                  Gallery Bench · Scale Context ({artwork.dimensions})
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Accession Catalogue Metadata */}
        <div
          key={`meta-${artwork.id}`}
          className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-[#F8F5EE] animate-text-line"
        >
          <div className="flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4 border-b border-[#D6CEC0] pb-4">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-[#9A3D24]">
                  {artwork.accessionNo} · {artwork.plateNo}
                </p>
                <h2
                  id="lightbox-title"
                  className="font-artwork text-2xl sm:text-3xl font-semibold text-[#1D1E1C] uppercase tracking-wide mt-1"
                >
                  {artwork.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close artwork inspection"
                className="inline-flex items-center justify-center w-10 h-10 border border-[#D6CEC0] rounded-[2px] text-[#1D1E1C] hover:bg-[#EBE5DA] motion-press shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[15px] leading-relaxed text-[#4C4942]">
              {artwork.description}
            </p>

            <dl className="divide-y divide-[#D6CEC0] border-y border-[#D6CEC0] text-sm">
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-xs uppercase tracking-widest text-[#4C4942]">Artist</dt>
                <dd className="text-[#1D1E1C] font-medium">Aarav Menon</dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-xs uppercase tracking-widest text-[#4C4942]">Medium</dt>
                <dd className="text-[#1D1E1C] text-right">{artwork.medium}</dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-xs uppercase tracking-widest text-[#4C4942]">Dimensions</dt>
                <dd className="text-[#1D1E1C] tabular-nums">{artwork.dimensions}</dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-xs uppercase tracking-widest text-[#4C4942]">Year</dt>
                <dd className="text-[#1D1E1C] tabular-nums">{artwork.year}</dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-xs uppercase tracking-widest text-[#4C4942]">Provenance</dt>
                <dd className="text-[#1D1E1C] text-right text-xs">{artwork.provenance}</dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-xs uppercase tracking-widest text-[#4C4942]">Visitor Rating</dt>
                <dd className="inline-flex items-center gap-1.5 text-[#1D1E1C] tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-[#C8A25A] text-[#C8A25A]" aria-hidden="true" />
                  <span>{artwork.rating} / 5.0</span>
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-xs uppercase tracking-widest text-[#4C4942]">
                  Acquisition Price
                </dt>
                <dd className="text-lg font-medium text-[#1D1E1C] tabular-nums">
                  {artwork.price}{' '}
                  <span className="text-xs uppercase tracking-wider text-[#182921] font-normal">
                    · {artwork.status}
                  </span>
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <button
              type="button"
              onClick={() => onEnquire(artwork)}
              className="w-full inline-flex items-center justify-center bg-[#182921] text-[#F8F5EE] px-6 py-3.5 rounded-[2px] text-xs font-medium uppercase tracking-widest hover:bg-[#9A3D24] motion-press btn-sheen cursor-pointer"
            >
              {artwork.status === 'Reserved'
                ? 'Join Waitlist / Enquire'
                : 'Purchase / Enquire About This Piece'}
            </button>

            <div className="flex items-center justify-between gap-4 pt-1">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#D6CEC0] rounded-[2px] text-xs uppercase tracking-widest text-[#1D1E1C] hover:bg-[#EBE5DA] motion-press cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <span className="text-xs text-[#4C4942] tabular-nums">
                {currentIndex! + 1} / {artworks.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#D6CEC0] rounded-[2px] text-xs uppercase tracking-widest text-[#1D1E1C] hover:bg-[#EBE5DA] motion-press cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
