import { motion } from 'framer-motion';
import { Award, Compass, ExternalLink, Globe2, GraduationCap, Users } from 'lucide-react';
import {
  AIRC_PROFILE,
  AIRC_STATS,
  HUMAN_PILLARS,
  OFFICIAL_ARTICLES,
  STRATEGIC_PILLARS,
} from '../data/aircProfile';

const PILLAR_ICONS = [Award, Compass, GraduationCap];

export function IdentitySection() {
  return (
    <section id="identity" className="relative paper-texture py-20 sm:py-28 border-t border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Official Full Logo + Philosophy Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="max-w-4xl mx-auto text-center"
        >
          <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-[#7F2B28] bg-[#7F2B28]/10 border border-[#7F2B28]/20 px-3.5 py-1 rounded-full mb-6">
            Bản Sắc & Triết Lý VNU-AIRC
          </span>

          <div className="bg-white/90 border border-[#E2D4C0] rounded-3xl p-6 sm:p-10 shadow-[0_12px_40px_rgba(127,43,40,0.08)]">
            <img
              src="./images/logo-airc-full.png"
              alt="Logo đầy đủ Trung tâm Nghiên cứu tiên tiến quốc tế về Trí tuệ nhân tạo ứng dụng AIRC"
              className="max-h-40 sm:max-h-48 mx-auto object-contain"
            />
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto my-6" />
            <blockquote className="font-serif italic text-xl sm:text-2xl text-[#7F2B28] leading-snug">
              “Giá trị cốt lõi trong triết lý của AIRC là {AIRC_PROFILE.philosophy}”
            </blockquote>
            <p className="mt-3 text-sm text-[#665152]">
              {AIRC_PROFILE.director} — {AIRC_PROFILE.directorTitle}
            </p>
            <p className="mt-1 text-xs font-mono text-[#7F2B28]/75">
              {AIRC_PROFILE.motto2026} • {AIRC_PROFILE.slogan}
            </p>
          </div>
        </motion.div>

        {/* Animated Key Milestones Counter Strip */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {AIRC_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="rounded-2xl bg-white/85 border border-[#E2D4C0] p-5 sm:p-6 shadow-sm hover:border-[#7F2B28]/40 transition"
            >
              <div className="font-serif text-3xl sm:text-4xl font-bold text-[#7F2B28]">
                {stat.value}
                <span className="text-[#B88A24]">{stat.suffix}</span>
              </div>
              <div className="mt-1 font-semibold text-sm sm:text-base text-[#241617]">
                {stat.label}
              </div>
              <p className="mt-1.5 text-xs sm:text-sm text-[#665152] leading-relaxed">
                {stat.detail}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 3 Core Human Pillars */}
        <div className="mt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#7F2B28]">
                Mô Hình Vận Hành Tự Chủ
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#241617] mt-1">
                Ba Thành Phần Cốt Lõi Làm Nên Sức Mạnh AIRC
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#665152] bg-[#F1E8DA] px-3.5 py-1.5 rounded-full border border-[#E2D4C0] lg:whitespace-nowrap shrink-0 self-start sm:self-auto">
              <Users className="w-3.5 h-3.5 text-[#7F2B28] shrink-0" />
              <span>Quyết định thành lập: {AIRC_PROFILE.officialDecisionDate}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HUMAN_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <motion.article
                  key={pillar.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className="group rounded-2xl bg-white border border-[#E2D4C0] p-6 sm:p-7 shadow-sm hover:shadow-md hover:border-[#7F2B28]/45 transition flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs text-[#7F2B28] font-semibold uppercase tracking-wider">
                        {pillar.tag}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-[#7F2B28]/10 text-[#7F2B28] flex items-center justify-center group-hover:bg-[#7F2B28] group-hover:text-[#FAF6F0] transition">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#241617]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#574546] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <ul className="mt-5 pt-4 border-t border-[#EFE5D7] space-y-1.5">
                    {pillar.highlights.map((hl) => (
                      <li key={hl} className="flex items-center gap-2 text-xs sm:text-sm text-[#7F2B28] font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] shrink-0" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* 3 Strategic Pillars Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-10 rounded-3xl bg-gradient-to-br from-[#5A1B19] via-[#7F2B28] to-[#3B1011] text-[#FAF6F0] p-7 sm:p-10 shadow-xl"
        >
          <div className="flex items-center gap-2 text-[#F3DC9B] font-mono text-xs uppercase tracking-[0.18em] mb-4">
            <Globe2 className="w-4 h-4" />
            <span>Định Hướng Ba Trụ Cột Chiến Lược</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {STRATEGIC_PILLARS.map((item, idx) => (
              <div
                key={item.title}
                className="border-t border-[#D4AF37]/30 pt-4 md:border-t-0 md:border-l md:first:border-l-0 md:pl-6 md:first:pl-0"
              >
                <div className="font-mono text-xs text-[#F3DC9B]/80">0{idx + 1} · {item.subtitle}</div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mt-1">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#FAF6F0]/80 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Official ITI VNU Press Articles */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {OFFICIAL_ARTICLES.map((art) => (
            <a
              key={art.url}
              href={art.url}
              target="_blank"
              rel="noreferrer"
              className="group rounded-2xl bg-white/90 border border-[#E2D4C0] p-5 sm:p-6 hover:border-[#7F2B28] hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#7F2B28]">
                  <span>{art.date} • {art.source}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70 group-hover:opacity-100" />
                </div>
                <h3 className="mt-2 font-serif text-lg font-bold text-[#241617] group-hover:text-[#7F2B28] transition">
                  {art.title}
                </h3>
                <p className="mt-2 text-sm text-[#665152] leading-relaxed">
                  {art.excerpt}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#7F2B28]">
                Đọc bài viết gốc trên iti.vnu.edu.vn →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
