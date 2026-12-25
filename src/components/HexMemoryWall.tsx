import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { HEX_MOSAIC_PHOTOS, type StagePhoto } from '../data/historyStages';

interface HexMemoryWallProps {
  onOpenLightbox: (photos: StagePhoto[], index: number, albumTitle: string) => void;
}

export function HexMemoryWall({ onOpenLightbox }: HexMemoryWallProps) {
  const lightboxPhotos: StagePhoto[] = HEX_MOSAIC_PHOTOS.map((item) => ({
    src: item.src,
    caption: `[${item.stageLabel}] ${item.caption}`,
  }));

  return (
    <section className="relative py-16 sm:py-24 bg-[#F3EADD] border-t border-[#E2D4C0] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] text-[#7F2B28] bg-white/80 border border-[#D4AF37]/45 px-3.5 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#B88A24]" />
            <span>Cảm Hứng Từ Bức Tường Phòng 507 Nhà E3</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-bold text-[#241617]">
            Bức Tường Lục Giác Kỷ Niệm 20 Năm
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#665152]">
            Những mảnh ghép ký ức đáng nhớ nhất qua bốn giai đoạn — bấm vào từng ô lục giác để phóng lớn ảnh tư liệu.
          </p>
        </div>

        {/* Honeycomb Mosaic Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-8 items-start">
          {HEX_MOSAIC_PHOTOS.map((item, idx) => (
            <motion.button
              key={item.src}
              type="button"
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (idx % 4) * 0.07 }}
              onClick={() =>
                onOpenLightbox(
                  lightboxPhotos,
                  idx,
                  'Bức tường Lục giác Kỷ niệm VNU-AIRC (2007–2027)'
                )
              }
              className={`group flex flex-col items-center text-center mx-auto w-full max-w-[230px] cursor-pointer focus:outline-none ${
                idx % 2 === 1 ? 'sm:translate-y-4' : ''
              }`}
            >
              {/* Outer Gold-Maroon Hexagon Border Frame */}
              <div className="w-full aspect-square clip-hex bg-gradient-to-br from-[#D4AF37] via-[#7F2B28] to-[#D4AF37] p-[3px] transition-transform duration-300 group-hover:scale-105 shadow-lg">
                <div className="relative w-full h-full clip-hex bg-[#2A0D0E] overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.caption}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#190809]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>

              {/* Unclipped Caption Below Hexagon */}
              <div className="mt-2.5 px-1 flex flex-col items-center">
                <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#7F2B28] text-[#F3DC9B] font-semibold shadow-xs">
                  {item.stageLabel}
                </span>
                <span className="mt-1.5 text-xs text-[#3A2728] font-medium line-clamp-2 leading-snug group-hover:text-[#7F2B28] transition-colors">
                  {item.caption}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
