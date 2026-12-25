import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cpu,
  ExternalLink,
  Images,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-react';
import { HISTORY_STAGES, type StagePhoto } from '../data/historyStages';

interface HistoryTimelineProps {
  onOpenLightbox: (photos: StagePhoto[], index: number, albumTitle: string) => void;
}

export function HistoryTimeline({ onOpenLightbox }: HistoryTimelineProps) {
  const [activeId, setActiveId] = useState(HISTORY_STAGES[0].id);
  const [expandedAlbumId, setExpandedAlbumId] = useState<string | null>(null);

  const activeStage = HISTORY_STAGES.find((s) => s.id === activeId) ?? HISTORY_STAGES[0];
  const isAlbumExpanded = expandedAlbumId === activeStage.id;

  const displayedPhotos = isAlbumExpanded
    ? activeStage.photos.map((photo, idx) => ({ photo, originalIndex: idx }))
    : activeStage.featuredIndices
        .filter((i) => i < activeStage.photos.length)
        .map((i) => ({ photo: activeStage.photos[i], originalIndex: i }));

  return (
    <section id="history" className="relative py-20 sm:py-28 bg-[#FAF6F0] border-t border-[#E2D4C0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-[#7F2B28] bg-[#7F2B28]/10 border border-[#7F2B28]/20 px-3.5 py-1 rounded-full">
            Biên Niên Sử 20 Năm (2007 – 2027)
          </span>
          <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-bold text-[#241617] leading-tight text-balance">
            Lược Sử Bốn Chặng Đường Vàng Son
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#665152] leading-relaxed">
            Từ nhóm nghiên cứu tiên phong SGIS HPC tại ĐHKHTN năm 2007 đến Trung tâm VNU-AIRC bứt phá trên bản đồ AI quốc gia và quốc tế — lưu giữ trọn vẹn{' '}
            <strong className="text-[#7F2B28]">136 ảnh tư liệu gốc</strong> qua 4 giai đoạn.
          </p>
        </div>

        {/* Era Selector Tabs */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {HISTORY_STAGES.map((stage) => {
            const active = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => {
                  setActiveId(stage.id);
                  setExpandedAlbumId(null);
                }}
                className={`text-left rounded-2xl p-4 sm:p-5 border transition cursor-pointer ${
                  active
                    ? 'bg-gradient-to-br from-[#7F2B28] to-[#561918] text-[#FAF6F0] border-[#D4AF37] shadow-lg'
                    : 'bg-white border-[#E2D4C0] text-[#241617] hover:border-[#7F2B28]/50 hover:bg-[#FFFDF9]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-serif text-lg sm:text-xl font-bold ${
                      active ? 'text-[#F3DC9B]' : 'text-[#7F2B28]'
                    }`}
                  >
                    Giai đoạn {stage.roman}
                  </span>
                  <span
                    className={`font-mono text-[11px] px-2 py-0.5 rounded-full ${
                      active
                        ? 'bg-white/15 text-[#F3DC9B]'
                        : 'bg-[#F1E8DA] text-[#665152]'
                    }`}
                  >
                    {stage.photoCount} ảnh
                  </span>
                </div>
                <div
                  className={`font-mono text-xs mt-1 ${
                    active ? 'text-[#FAF6F0]/90' : 'text-[#7F2B28]/80'
                  }`}
                >
                  {stage.period}
                </div>
                <p
                  className={`mt-2 text-xs sm:text-sm font-medium line-clamp-2 ${
                    active ? 'text-white' : 'text-[#4B393A]'
                  }`}
                >
                  {stage.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="mt-8 rounded-3xl bg-white border border-[#E2D4C0] shadow-[0_18px_50px_rgba(36,22,23,0.06)] overflow-hidden"
          >
            {/* Stage Banner Header */}
            <div className="bg-gradient-to-r from-[#2D0E0F] via-[#5A1B19] to-[#7F2B28] text-[#FAF6F0] px-6 py-7 sm:px-10 sm:py-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-[#D4AF37] text-[#220B0C] font-semibold">
                    Giai đoạn {activeStage.roman} • {activeStage.period}
                  </span>
                  <span className="font-mono text-xs px-3 py-1 rounded-full bg-white/10 text-[#F3DC9B] border border-[#D4AF37]/30">
                    {activeStage.themeTag}
                  </span>
                </div>

                <a
                  href={activeStage.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#F3DC9B] hover:underline"
                >
                  <span>{activeStage.sourceLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <h3 className="mt-4 font-serif text-2xl sm:text-4xl font-bold text-white">
                {activeStage.title}
              </h3>
              <p className="mt-1.5 text-sm sm:text-base text-[#F3DC9B]/90">
                {activeStage.subtitle}
              </p>
              <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#FAF6F0]/75">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{activeStage.locationNote}</span>
              </div>
            </div>

            {/* Body Grid */}
            <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              {/* Left Narrative Column */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-4 text-sm sm:text-[15px] text-[#352627] leading-relaxed text-justify">
                  {activeStage.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {activeStage.highlightNote && (
                  <div className="rounded-2xl bg-gradient-to-r from-[#7F2B28]/8 to-[#D4AF37]/12 border border-[#D4AF37]/45 p-4 sm:p-5 flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-[#7F2B28] shrink-0 mt-0.5" />
                    <p className="text-sm text-[#4A1C1A] font-medium leading-relaxed text-justify">
                      {activeStage.highlightNote}
                    </p>
                  </div>
                )}

                {/* Milestones */}
                <div>
                  <h4 className="flex items-center gap-2 font-semibold text-sm uppercase tracking-wider text-[#7F2B28] mb-3">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Cột Mốc Tiêu Biểu</span>
                  </h4>
                  <ul className="space-y-2.5">
                    {activeStage.keyMilestones.map((m) => (
                      <li key={m} className="flex items-start gap-2.5 text-sm text-[#352627] text-justify">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7F2B28] mt-2 shrink-0" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Focus Chips */}
                <div>
                  <h4 className="flex items-center gap-2 font-semibold text-sm uppercase tracking-wider text-[#7F2B28] mb-3">
                    <Cpu className="w-4 h-4" />
                    <span>Hướng Công Nghệ & Sản Phẩm Chủ Lực</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeStage.techFocus.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-[#F4ECE0] text-[#5A1B19] border border-[#E2D4C0]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Notable People */}
                <div className="rounded-2xl bg-[#FAF6F0] border border-[#E8DCCB] p-4 sm:p-5">
                  <h4 className="flex items-center gap-2 font-semibold text-xs uppercase tracking-wider text-[#7F2B28] mb-2.5">
                    <Users className="w-4 h-4" />
                    <span>Thế Hệ Con Người & Chuyên Gia Tiêu Biểu</span>
                  </h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#4E3B3C] text-justify">
                    {activeStage.notablePeople.map((person) => (
                      <li key={person} className="leading-relaxed">
                        • {person}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Archival Photo Gallery Column */}
              <div className="lg:col-span-5 flex flex-col lg:sticky lg:top-24 lg:self-start">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h4 className="flex items-center gap-2 font-semibold text-sm uppercase tracking-wider text-[#7F2B28]">
                    <Images className="w-4 h-4" />
                    <span>Tư Liệu Ảnh Giai Đoạn {activeStage.roman}</span>
                  </h4>
                  <span className="font-mono text-xs text-[#665152]">
                    {activeStage.photoCount} ảnh gốc
                  </span>
                </div>

                <div
                  className={`grid gap-2.5 ${
                    isAlbumExpanded
                      ? 'grid-cols-3 sm:grid-cols-4 max-h-[540px] overflow-y-auto pr-1'
                      : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-2'
                  }`}
                >
                  {displayedPhotos.map(({ photo, originalIndex }) => (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() =>
                        onOpenLightbox(
                          activeStage.photos,
                          originalIndex,
                          `Giai đoạn ${activeStage.roman} (${activeStage.period}) — ${activeStage.title}`
                        )
                      }
                      className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-[#EFE6D8] border border-[#E2D4C0] hover:border-[#7F2B28] transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#7F2B28]"
                    >
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2">
                        <span className="text-[11px] text-white line-clamp-2 text-left leading-snug">
                          {photo.caption}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Album Action Buttons */}
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox(
                        activeStage.photos,
                        0,
                        `Giai đoạn ${activeStage.roman} (${activeStage.period}) — ${activeStage.title}`
                      )
                    }
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#7F2B28] text-[#FAF6F0] text-xs sm:text-sm font-semibold hover:bg-[#5E1E1C] transition cursor-pointer"
                  >
                    <Images className="w-4 h-4" />
                    <span>Xem trình chiếu ({activeStage.photoCount} ảnh)</span>
                  </button>

                  {activeStage.photoCount > 6 && (
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedAlbumId(isAlbumExpanded ? null : activeStage.id)
                      }
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#7F2B28]/35 text-[#7F2B28] text-xs sm:text-sm font-medium hover:bg-[#7F2B28]/8 transition cursor-pointer"
                    >
                      {isAlbumExpanded ? (
                        <>
                          <span>Thu gọn</span>
                          <ChevronUp className="w-4 h-4" />
                        </>
                      ) : (
                        <>
                          <span>Mở lưới đủ {activeStage.photoCount} ảnh</span>
                          <ChevronDown className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
