import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, ExternalLink, Play, Youtube } from 'lucide-react';
import { VSEMINAR_CHANNEL, VSEMINAR_VIDEOS, type SeminarVideo } from '../data/vSeminarVideos';

type CategoryFilter = 'Tất cả' | SeminarVideo['category'];

const CATEGORIES: CategoryFilter[] = [
  'Tất cả',
  'Chúc Tết & Giới thiệu',
  'Sản phẩm & Công nghệ',
  'Hội nghị & Quốc tế',
];

function VideoCard({
  video,
  large = false,
}: {
  video: SeminarVideo;
  large?: boolean;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
      className="rounded-2xl bg-white border border-[#E2D4C0] overflow-hidden shadow-sm hover:shadow-md hover:border-[#7F2B28]/45 transition flex flex-col"
    >
      <div className="relative aspect-video bg-[#1A0809] overflow-hidden">
        {playing ? (
          <iframe
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Phát video: ${video.title}`}
            className="group relative w-full h-full cursor-pointer text-left focus:outline-none"
          >
            <img
              src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
              alt={video.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10 group-hover:via-black/10 transition" />

            <div className="absolute top-3 left-3 flex items-center gap-2">
              <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-[#7F2B28]/90 text-[#F3DC9B] border border-[#D4AF37]/40">
                {video.category}
              </span>
            </div>

            <div className="absolute bottom-3 right-3 inline-flex items-center gap-1 font-mono text-[11px] px-2 py-0.5 rounded bg-black/75 text-white">
              <Clock className="w-3 h-3 text-[#F3DC9B]" />
              <span>{video.duration}</span>
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className={`${
                  large ? 'w-16 h-16' : 'w-13 h-13'
                } rounded-full bg-[#7F2B28]/95 border-2 border-[#F3DC9B] text-[#FAF6F0] flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110`}
              >
                <Play className={`${large ? 'w-7 h-7' : 'w-5 h-5'} fill-current ml-0.5`} />
              </div>
            </div>
          </button>
        )}
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#7F2B28]/80">
            <span>{video.dateLabel}</span>
            <a
              href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#7F2B28] hover:underline"
            >
              <span>YouTube</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <h3
            className={`mt-1.5 font-serif font-bold text-[#241617] leading-snug ${
              large ? 'text-lg sm:text-xl' : 'text-base'
            }`}
          >
            {video.title}
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-[#665152] leading-relaxed line-clamp-3">
            {video.description}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export function SeminarShowcase() {
  const [filter, setFilter] = useState<CategoryFilter>('Tất cả');

  const featuredVideos = VSEMINAR_VIDEOS.filter((v) => v.featured);
  const filteredVideos =
    filter === 'Tất cả'
      ? VSEMINAR_VIDEOS.filter((v) => !v.featured)
      : VSEMINAR_VIDEOS.filter((v) => v.category === filter);

  return (
    <section id="vseminar" className="relative py-20 sm:py-28 bg-[#FAF6F0] border-t border-[#E2D4C0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] text-[#7F2B28] bg-[#7F2B28]/10 border border-[#7F2B28]/20 px-3.5 py-1 rounded-full">
              <Youtube className="w-3.5 h-3.5" />
              <span>Kênh Học Thuật Chính Thức • {VSEMINAR_CHANNEL.handle}</span>
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-bold text-[#241617]">
              Triển Lãm Sản Phẩm & Kênh V-Seminar
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#665152] leading-relaxed">
              Lưu giữ <strong className="text-[#7F2B28]">{VSEMINAR_CHANNEL.videoCount} video</strong> và hơn{' '}
              <strong className="text-[#7F2B28]">{VSEMINAR_CHANNEL.views} lượt xem</strong> từ các buổi hội thảo quốc tế, bài giảng AI và demo công nghệ ứng dụng của đại gia đình AIRC.
            </p>
          </div>

          <a
            href={VSEMINAR_CHANNEL.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start lg:self-auto px-5 py-2.5 rounded-full bg-[#7F2B28] text-[#FAF6F0] text-sm font-semibold hover:bg-[#5E1E1C] transition shadow-sm"
          >
            <Youtube className="w-4 h-4 text-[#F3DC9B]" />
            <span>Mở kênh YouTube V-Seminar</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>
        </div>

        {/* Spotlight 2 Featured Videos */}
        {filter === 'Tất cả' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
            {featuredVideos.map((v) => (
              <VideoCard key={v.id} video={v} large />
            ))}
          </div>
        )}

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer ${
                  active
                    ? 'bg-[#7F2B28] text-[#FAF6F0] shadow-sm'
                    : 'bg-white border border-[#E2D4C0] text-[#574546] hover:border-[#7F2B28]/50 hover:text-[#7F2B28]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </div>
    </section>
  );
}
