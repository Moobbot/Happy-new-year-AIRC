import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { StagePhoto } from '../data/historyStages';

interface PhotoLightboxProps {
  photos: StagePhoto[];
  currentIndex: number | null;
  albumTitle: string;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function PhotoLightbox({
  photos,
  currentIndex,
  albumTitle,
  onClose,
  onChangeIndex,
}: PhotoLightboxProps) {
  const isOpen = currentIndex !== null && photos.length > 0;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((currentIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, currentIndex, photos.length, onClose, onChangeIndex]);

  const activePhoto = currentIndex !== null ? photos[currentIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && activePhoto && currentIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#120506]/95 backdrop-blur-md flex flex-col justify-between p-3 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Trình xem ảnh ${albumTitle}`}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto text-[#FAF6F0]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="font-mono text-xs text-[#F3DC9B] uppercase tracking-wider truncate">
                {albumTitle}
              </p>
              <p className="text-xs sm:text-sm text-[#FAF6F0]/80 truncate mt-0.5">
                {activePhoto.caption}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-white/10 text-[#F3DC9B]">
                {currentIndex + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng trình xem ảnh"
                className="p-2 rounded-full bg-white/10 hover:bg-[#7F2B28] text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Center Image Stage */}
          <div
            className="relative flex-1 flex items-center justify-center my-3 max-w-6xl w-full mx-auto min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onChangeIndex((currentIndex - 1 + photos.length) % photos.length)}
              aria-label="Ảnh trước"
              className="absolute left-0 sm:left-2 z-10 p-2.5 sm:p-3 rounded-full bg-black/55 border border-[#D4AF37]/35 text-[#FAF6F0] hover:bg-[#7F2B28] transition cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <motion.img
              key={activePhoto.src}
              src={activePhoto.src}
              alt={activePhoto.caption}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.22 }}
              className="max-h-[68vh] max-w-[88%] object-contain rounded-xl border border-[#D4AF37]/30 shadow-2xl bg-black/40"
            />

            <button
              type="button"
              onClick={() => onChangeIndex((currentIndex + 1) % photos.length)}
              aria-label="Ảnh tiếp theo"
              className="absolute right-0 sm:right-2 z-10 p-2.5 sm:p-3 rounded-full bg-black/55 border border-[#D4AF37]/35 text-[#FAF6F0] hover:bg-[#7F2B28] transition cursor-pointer"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Bottom Thumbnail Filmstrip */}
          <div
            className="max-w-5xl w-full mx-auto overflow-x-auto pb-1"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 w-max mx-auto px-2">
              {photos.map((photo, idx) => {
                const active = idx === currentIndex;
                return (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => onChangeIndex(idx)}
                    className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden shrink-0 transition cursor-pointer ${
                      active
                        ? 'ring-2 ring-[#F3DC9B] scale-105 opacity-100'
                        : 'opacity-45 hover:opacity-80'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={`Ảnh thu nhỏ ${idx + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
