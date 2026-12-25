import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Mail, MailOpen, Shield, Sparkles } from 'lucide-react';
import { PERSONAL_LETTER } from '../data/personalLetter';
import { soundEngine } from '../utils/soundEffects';

export function SoldierLetter() {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    setOpened(true);
    soundEngine.playChime();
  };

  return (
    <section id="letter" className="relative soldier-dusk text-[#FAF6F0] py-20 sm:py-28 border-t border-[#D4AF37]/25 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[#D8E2CE] bg-[#4E5E42]/45 border border-[#899D77]/45 px-4 py-1.5 rounded-full">
            <Shield className="w-3.5 h-3.5 text-[#F3DC9B]" />
            <span>{PERSONAL_LETTER.eyebrow}</span>
          </span>
          <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-bold text-white">
            {PERSONAL_LETTER.title}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#FAF6F0]/75">
            {PERSONAL_LETTER.subtitle}
          </p>
        </div>

        {/* Personal 4-Point Journey Strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {PERSONAL_LETTER.milestones.map((m, idx) => (
            <motion.div
              key={m.year}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`rounded-2xl p-4 border backdrop-blur-sm ${
                idx === 2
                  ? 'bg-[#4E5E42]/30 border-[#899D77]/55'
                  : 'bg-white/6 border-[#D4AF37]/25'
              }`}
            >
              <div className="font-mono text-xs font-semibold text-[#F3DC9B]">
                {m.year}
              </div>
              <h3 className="mt-1 font-serif text-base font-bold text-white">
                {m.title}
              </h3>
              <p className="mt-1.5 text-xs text-[#FAF6F0]/75 leading-relaxed text-justify">
                {m.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Interactive Wax-Sealed Envelope / Opened Stationery Letter */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.div
                key="sealed-envelope"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="max-w-2xl mx-auto"
              >
                <button
                  type="button"
                  onClick={handleOpen}
                  className="group relative w-full rounded-3xl bg-gradient-to-br from-[#F7EFE1] to-[#E8D8BE] text-[#241617] border-2 border-[#D4AF37]/75 p-8 sm:p-12 shadow-[0_24px_70px_rgba(0,0,0,0.45)] hover:shadow-[0_24px_80px_rgba(212,175,55,0.25)] transition cursor-pointer overflow-hidden text-center"
                >
                  {/* Envelope triangular flap decoration */}
                  <div
                    aria-hidden="true"
                    className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-[#DFC9A4]/60 to-transparent"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                  />

                  <div className="relative z-10 flex flex-col items-center">
                    {/* Wax seal with AIRC crest */}
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#962B26] to-[#5B1614] p-2 ring-4 ring-[#D4AF37]/60 shadow-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <div className="w-full h-full rounded-full bg-[#FAF6F0] p-1.5 flex items-center justify-center">
                        <img
                          src="./images/logo-airc.png"
                          alt="Dấu sáp AIRC"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>

                    <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-[#7F2B28]">
                      Thư Niêm Phong • {PERSONAL_LETTER.dateStamp}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#241617]">
                      Kính Gửi Đại Gia Đình VNU-AIRC
                    </h3>
                    <p className="mt-2 text-sm text-[#5C4647]">
                      Từ <strong className="text-[#7F2B28]">{PERSONAL_LETTER.signatureName}</strong>
                    </p>

                    <span className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#7F2B28] text-[#FAF6F0] text-sm font-semibold group-hover:bg-[#5E1E1C] transition shadow">
                      <Mail className="w-4 h-4 text-[#F3DC9B]" />
                      <span>Bấm mở dấu sáp để đọc thư</span>
                    </span>
                  </div>
                </button>
              </motion.div>
            ) : (
              <motion.article
                key="opened-letter"
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="max-w-3xl mx-auto rounded-3xl bg-[#FCF8F1] text-[#261819] border-2 border-[#D4AF37]/80 shadow-[0_25px_75px_rgba(0,0,0,0.5)] p-6 sm:p-12 relative"
              >
                {/* Inner hairline frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 sm:inset-4 rounded-2xl border border-[#7F2B28]/15"
                />

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E5D7C3]">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-white border border-[#D4AF37]/60 p-1.5 flex items-center justify-center shadow-sm">
                        <img
                          src="./images/logo-airc.png"
                          alt="Logo AIRC"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-widest text-[#7F2B28]">
                          Thư Gửi Đại Gia Đình VNU-AIRC
                        </p>
                        <p className="text-xs text-[#6E5657]">{PERSONAL_LETTER.dateStamp}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setOpened(false)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7F2B28] hover:underline cursor-pointer"
                    >
                      <MailOpen className="w-3.5 h-3.5" />
                      <span>Gấp lại phong bì</span>
                    </button>
                  </div>

                  <p className="mt-6 font-serif italic text-lg sm:text-xl text-[#7F2B28] font-semibold">
                    {PERSONAL_LETTER.salutation}
                  </p>

                  <div className="mt-5 space-y-4 text-sm sm:text-[16px] text-[#352526] leading-[1.85] text-justify">
                    {PERSONAL_LETTER.paragraphs.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#E5D7C3] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div className="inline-flex items-center gap-2 text-xs text-[#4E5E42] bg-[#4E5E42]/10 border border-[#4E5E42]/25 px-3 py-1.5 rounded-full self-start">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>2007–2027 · Tự hào là một phần của AIRC</span>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="font-serif italic text-base text-[#5C4546]">
                        {PERSONAL_LETTER.closing}
                      </p>
                      <p className="mt-1.5 font-serif text-xl sm:text-2xl font-bold text-[#7F2B28]">
                        {PERSONAL_LETTER.signatureName}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#7F2B28]/75">
                        <Heart className="w-3.5 h-3.5 fill-current" />
                        <span>Món quà Chúc Mừng Năm Mới 2027</span>
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
