import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Calendar, Sparkles } from 'lucide-react';
import { FireworksCanvas, type FireworksHandle } from './FireworksCanvas';

interface HeroSectionProps {
  fireworksRef: React.RefObject<FireworksHandle | null>;
}

type CountdownTargetKey = 'solar2027' | 'lunar2027';

// Verified Vietnam timezone (UTC+7): Solar New Year 2027-01-01 & Lunar New Year Đinh Mùi 2027-02-06
const TARGETS: Record<
  CountdownTargetKey,
  { label: string; shortLabel: string; dateIso: string; celebrationText: string }
> = {
  solar2027: {
    label: 'Tết Dương Lịch 2027 (01/01/2027)',
    shortLabel: 'Năm Mới 01/01/2027',
    dateIso: '2027-01-01T00:00:00+07:00',
    celebrationText: 'Chúc Mừng Năm Mới 2027 — Vạn Sự Bứt Phá!',
  },
  lunar2027: {
    label: 'Tết Nguyên Đán Đinh Mùi (06/02/2027)',
    shortLabel: 'Xuân Đinh Mùi 06/02/2027',
    dateIso: '2027-02-06T00:00:00+07:00',
    celebrationText: 'Chúc Mừng Xuân Đinh Mùi 2027 — An Khang Thịnh Vượng!',
  },
};

function computeRemaining(targetMs: number) {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { arrived: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { arrived: false, days, hours, minutes, seconds };
}

export function HeroSection({ fireworksRef }: HeroSectionProps) {
  const initialTarget: CountdownTargetKey = useMemo(() => {
    const solarMs = new Date(TARGETS.solar2027.dateIso).getTime();
    return Date.now() < solarMs ? 'solar2027' : 'lunar2027';
  }, []);

  const [targetKey, setTargetKey] = useState<CountdownTargetKey>(initialTarget);
  const [timeLeft, setTimeLeft] = useState(() =>
    computeRemaining(new Date(TARGETS[initialTarget].dateIso).getTime())
  );

  useEffect(() => {
    const targetMs = new Date(TARGETS[targetKey].dateIso).getTime();
    const update = () => setTimeLeft(computeRemaining(targetMs));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [targetKey]);

  const handleHeroClick = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.target as HTMLElement;
    if (el.closest('button, a')) return;
    fireworksRef.current?.launchAt(e.clientX, e.clientY);
  };

  return (
    <section
      id="hero"
      onClick={handleHeroClick}
      className="relative min-h-screen velvet-sky text-[#FAF6F0] flex flex-col justify-center overflow-hidden pt-24 pb-16 cursor-crosshair"
    >
      {/* Festive 2027 AIRC Lunar New Year Logo Background Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        {/* Warm champagne backlight so maroon ring, peach blossoms & 2027 calligraphy glow richly */}
        <div
          className="absolute w-[1150px] h-[760px] rounded-full blur-3xl opacity-75"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(252, 242, 224, 0.24) 0%, rgba(212, 175, 55, 0.14) 42%, rgba(127, 43, 40, 0.08) 68%, transparent 78%)',
          }}
        />
        <img
          src="./images/logo-airc-2027.png"
          alt=""
          className="relative w-[108%] sm:w-[92%] max-w-[1220px] max-h-[86vh] object-contain opacity-[0.28] sm:opacity-[0.34] drop-shadow-[0_0_38px_rgba(243,220,155,0.28)]"
        />
        {/* Gentle dark radial vignette to guarantee razor-sharp foreground text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 62% 54% at 50% 48%, rgba(22, 7, 8, 0.42) 0%, rgba(22, 7, 8, 0.22) 60%, rgba(22, 7, 8, 0.55) 100%)',
          }}
        />
      </div>

      <FireworksCanvas ref={fireworksRef} />

      {/* Subtle architectural lantern rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[780px] rounded-full border border-[#D4AF37]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full border border-[#D4AF37]/15"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Official AIRC Emblem Medallion */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="inline-flex flex-col items-center mb-6"
        >
          <div className="relative p-2 rounded-full bg-gradient-to-b from-[#D4AF37]/50 to-[#7F2B28]/50 shadow-[0_0_55px_rgba(212,175,55,0.28)]">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#FAF6F0] p-2.5 flex items-center justify-center ring-2 ring-[#F3DC9B]/80">
              <img
                src="./images/logo-airc.png"
                alt="Logo chính thức Trung tâm VNU-AIRC"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div className="mt-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#7F2B28]/55 border border-[#D4AF37]/45 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-[#F3DC9B] animate-pulse" />
            <span className="font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase text-[#F3DC9B]">
              Xuân Đinh Mùi 2027 • Dấu Mốc 20 Năm (2007 – 2027)
            </span>
          </div>
        </motion.div>

        {/* Main Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12 }}
          className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.12]"
        >
          <span className="text-gold-gradient">Chúc Mừng Năm Mới</span>
          <span className="block mt-1 text-[#FAF6F0]">2027 · VNU-AIRC</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.24 }}
          className="mt-5 max-w-2xl mx-auto text-base sm:text-lg text-[#FAF6F0]/85 leading-relaxed font-light"
        >
          Trung tâm Nghiên cứu tiên tiến quốc tế về Trí tuệ nhân tạo ứng dụng — Viện Công nghệ Thông tin, ĐHQGHN.{' '}
          <span className="text-[#F3DC9B] font-normal">
            Hai thập kỷ khơi nguồn tri thức, tiên phong kiến tạo tương lai AI vì cộng đồng.
          </span>
        </motion.p>

        {/* Smart Countdown Module */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.34 }}
          className="mt-9 max-w-xl mx-auto rounded-2xl bg-black/35 border border-[#D4AF37]/30 backdrop-blur-md p-4 sm:p-6 shadow-2xl"
        >
          <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
            {(['solar2027', 'lunar2027'] as const).map((key) => {
              const active = targetKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTargetKey(key)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                    active
                      ? 'bg-[#D4AF37] text-[#220B0C] shadow'
                      : 'bg-white/5 text-[#FAF6F0]/75 hover:bg-white/10 hover:text-[#F3DC9B]'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{TARGETS[key].shortLabel}</span>
                </button>
              );
            })}
          </div>

          {timeLeft.arrived ? (
            <div className="py-3">
              <p className="font-serif text-2xl sm:text-3xl text-[#F3DC9B] font-semibold">
                {TARGETS[targetKey].celebrationText}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
              {[
                { label: 'Ngày', value: timeLeft.days },
                { label: 'Giờ', value: timeLeft.hours },
                { label: 'Phút', value: timeLeft.minutes },
                { label: 'Giây', value: timeLeft.seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-xl bg-[#7F2B28]/30 border border-[#D4AF37]/25 py-3 px-2"
                >
                  <div className="font-mono text-2xl sm:text-4xl font-semibold text-[#F3DC9B] tabular-nums">
                    {String(unit.value).padStart(2, '0')}
                  </div>
                  <div className="text-[11px] sm:text-xs uppercase tracking-wider text-[#FAF6F0]/70 mt-1">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          <p className="mt-3 text-xs text-[#FAF6F0]/65">
            Đếm ngược theo múi giờ Việt Nam (GMT+7) — {TARGETS[targetKey].label}
          </p>
        </motion.div>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.44 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <a
            href="#history"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#ECCD72] to-[#D4AF37] text-[#240B0C] font-semibold text-sm sm:text-base shadow-[0_8px_30px_rgba(212,175,55,0.3)] hover:brightness-110 transition"
          >
            <span>Khám phá Hành trình 20 năm</span>
            <ArrowDown className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => fireworksRef.current?.launchSalvo(6)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#D4AF37]/55 bg-[#7F2B28]/35 text-[#F3DC9B] font-medium text-sm sm:text-base hover:bg-[#7F2B28]/60 transition cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Bắn pháo hoa đón Xuân 2027</span>
          </button>
        </motion.div>

        <p className="mt-5 text-xs text-[#F3DC9B]/60">
          Mẹo nhỏ: Nhấp vào bất kỳ điểm nào trên bầu trời đêm để tự tay bắn pháo hoa chúc Tết AIRC
        </p>
      </div>
    </section>
  );
}
