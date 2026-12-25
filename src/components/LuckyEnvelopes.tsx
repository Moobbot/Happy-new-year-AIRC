import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Gift, Shuffle, Sparkles } from 'lucide-react';
import { LUCKY_ENVELOPES, type LuckyEnvelope } from '../data/luckyWishes';
import { soundEngine } from '../utils/soundEffects';

interface LuckyEnvelopesProps {
  onCelebrate?: () => void;
}

export function LuckyEnvelopes({ onCelebrate }: LuckyEnvelopesProps) {
  const [openedIds, setOpenedIds] = useState<string[]>([]);
  const [selected, setSelected] = useState<LuckyEnvelope | null>(null);
  const [copied, setCopied] = useState(false);

  const openEnvelope = (env: LuckyEnvelope) => {
    setSelected(env);
    setCopied(false);
    if (!openedIds.includes(env.id)) {
      setOpenedIds((prev) => [...prev, env.id]);
    }
    soundEngine.playChime();
    onCelebrate?.();
  };

  const handleDrawRandom = () => {
    const unopened = LUCKY_ENVELOPES.filter((e) => !openedIds.includes(e.id));
    const pool = unopened.length > 0 ? unopened : LUCKY_ENVELOPES;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    openEnvelope(picked);
  };

  const handleCopy = async () => {
    if (!selected) return;
    try {
      await navigator.clipboard.writeText(
        `${selected.title} — ${selected.wish} ${selected.aiProverb} (Chúc Mừng Năm Mới 2027 — VNU-AIRC)`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable on non-HTTPS contexts
    }
  };

  return (
    <section id="lucky" className="relative velvet-sky text-[#FAF6F0] py-20 sm:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[#F3DC9B] bg-[#7F2B28]/50 border border-[#D4AF37]/40 px-3.5 py-1 rounded-full">
            <Gift className="w-3.5 h-3.5" />
            <span>Hái Lộc Đầu Xuân Đinh Mùi 2027</span>
          </span>
          <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-bold text-white">
            Sáu Bao Lì Xì Lời Chúc AI Dành Tặng AIRC
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#FAF6F0]/80">
            Chọn một bao lì xì đỏ đô – vàng kim bên dưới để mở lời chúc năm mới 2027 mang đậm tinh thần nghiên cứu & kỹ thuật của đại gia đình VNU-AIRC.
          </p>

          <button
            type="button"
            onClick={handleDrawRandom}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#EED078] text-[#240B0C] text-sm font-semibold hover:brightness-110 active:scale-95 transition cursor-pointer shadow-lg"
          >
            <Shuffle className="w-4 h-4" />
            <span>Rút ngẫu nhiên một bao lì xì</span>
          </button>
        </div>

        {/* 6 Red-Gold Envelopes */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {LUCKY_ENVELOPES.map((env, idx) => {
            const isSelected = selected?.id === env.id;
            const isOpened = openedIds.includes(env.id);
            return (
              <motion.button
                key={env.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -6 }}
                onClick={() => openEnvelope(env)}
                className={`group relative rounded-2xl p-4 sm:p-5 text-center border transition cursor-pointer overflow-hidden flex flex-col items-center justify-between min-h-[210px] ${
                  isSelected
                    ? 'bg-gradient-to-b from-[#A82A24] to-[#6E1A18] border-[#F3DC9B] ring-2 ring-[#D4AF37] shadow-[0_14px_35px_rgba(212,175,55,0.28)]'
                    : 'bg-gradient-to-b from-[#8A2522] to-[#541514] border-[#D4AF37]/45 hover:border-[#F3DC9B]'
                }`}
              >
                {/* Decorative envelope flap curve */}
                <div
                  aria-hidden="true"
                  className="absolute -top-10 inset-x-0 h-20 rounded-b-[100%] border-b border-[#D4AF37]/50 bg-[#A22E29]/60"
                />

                <div className="relative z-10 mt-3 w-16 h-16 rounded-full bg-[#FAF6F0] border-2 border-[#D4AF37] shadow-md flex items-center justify-center px-1 group-hover:scale-105 transition">
                  <span className="font-serif text-[10px] font-bold tracking-wide text-[#7F2B28] leading-tight">
                    {env.sealLabel}
                  </span>
                </div>

                <div className="relative z-10 mt-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#F3DC9B]/80">
                    {isOpened ? 'Đã mở lộc' : 'Bấm để mở'}
                  </p>
                  <h3 className="mt-1 font-serif text-sm sm:text-base font-bold text-white leading-snug">
                    {env.title}
                  </h3>
                </div>

                <div className="relative z-10 mt-3 w-10 h-0.5 bg-[#D4AF37]/60 rounded-full" />
              </motion.button>
            );
          })}
        </div>

        {/* Opened Wish Reveal Panel */}
        <AnimatePresence mode="wait">
          {selected && (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="mt-10 max-w-3xl mx-auto rounded-3xl bg-[#FAF6F0] text-[#241617] border-2 border-[#D4AF37] p-6 sm:p-9 shadow-2xl relative overflow-hidden"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-[#7F2B28] text-[#F3DC9B]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{selected.badge}</span>
                </span>
                <span className="text-xs font-medium text-[#7F2B28]">
                  {selected.forWhom}
                </span>
              </div>

              <h3 className="mt-4 font-serif text-2xl sm:text-3xl font-bold text-[#7F2B28]">
                {selected.title}
              </h3>

              <p className="mt-3 text-base sm:text-lg text-[#352627] leading-relaxed">
                {selected.wish}
              </p>

              <div className="mt-5 rounded-2xl bg-[#F3E9D8] border border-[#D4AF37]/45 px-4 py-3.5">
                <p className="font-serif italic text-base sm:text-lg text-[#5A1B19]">
                  {selected.aiProverb}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs text-[#665152]">
                  Đã mở {openedIds.length} / {LUCKY_ENVELOPES.length} bao lì xì đầu xuân
                </span>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#7F2B28]/35 text-[#7F2B28] text-xs sm:text-sm font-medium hover:bg-[#7F2B28]/8 transition cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Đã sao chép lời chúc' : 'Sao chép lời chúc'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDrawRandom}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#7F2B28] text-[#FAF6F0] text-xs sm:text-sm font-semibold hover:bg-[#5E1E1C] transition cursor-pointer"
                  >
                    <Shuffle className="w-4 h-4" />
                    <span>Mở bao khác</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
