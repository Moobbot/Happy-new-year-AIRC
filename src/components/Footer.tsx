import { ExternalLink, Globe, Mail, MapPin, Youtube } from 'lucide-react';
import { AIRC_PROFILE } from '../data/aircProfile';

export function Footer() {
  return (
    <footer className="bg-[#160708] text-[#FAF6F0] border-t border-[#D4AF37]/30 pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-[#FAF6F0] p-1.5 ring-2 ring-[#D4AF37]/70 flex items-center justify-center shrink-0">
                <img
                  src="./images/logo-airc.png"
                  alt="Logo VNU-AIRC"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="font-serif text-xl font-bold text-white">VNU-AIRC</div>
                <p className="text-xs font-mono text-[#F3DC9B]">
                  {AIRC_PROFILE.slogan} • 2007–2027
                </p>
              </div>
            </div>
            <p className="text-sm text-[#FAF6F0]/75 leading-relaxed">
              {AIRC_PROFILE.fullNameVi} — {AIRC_PROFILE.fullNameEn}, {AIRC_PROFILE.parentUnit}.
            </p>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 space-y-3 text-sm text-[#FAF6F0]/80">
            <h4 className="font-mono text-xs uppercase tracking-widest text-[#F3DC9B]">
              Không Gian Nghiên Cứu
            </h4>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>{AIRC_PROFILE.addressMain}</span>
            </p>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>{AIRC_PROFILE.addressHub}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <a href={`mailto:${AIRC_PROFILE.email}`} className="hover:text-[#F3DC9B] transition">
                {AIRC_PROFILE.email}
              </a>
            </p>
          </div>

          {/* Official Links */}
          <div className="md:col-span-3 space-y-2.5 text-sm">
            <h4 className="font-mono text-xs uppercase tracking-widest text-[#F3DC9B] mb-3">
              Kênh Chính Thức
            </h4>
            <a
              href={AIRC_PROFILE.links.facebook}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-[#FAF6F0]/80 hover:text-[#F3DC9B] transition"
            >
              <Globe className="w-4 h-4 text-[#D4AF37]" />
              <span>Fanpage VNU AIRC</span>
              <ExternalLink className="w-3 h-3 opacity-60" />
            </a>
            <a
              href={AIRC_PROFILE.links.youtube}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-[#FAF6F0]/80 hover:text-[#F3DC9B] transition"
            >
              <Youtube className="w-4 h-4 text-[#D4AF37]" />
              <span>YouTube V-Seminar</span>
              <ExternalLink className="w-3 h-3 opacity-60" />
            </a>
            <a
              href={AIRC_PROFILE.links.itiFoundingArticle}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-[#FAF6F0]/80 hover:text-[#F3DC9B] transition"
            >
              <ExternalLink className="w-4 h-4 text-[#D4AF37]" />
              <span>Bài viết Thành lập (VNU-ITI)</span>
            </a>
            <a
              href={AIRC_PROFILE.links.itiSummaryArticle}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-[#FAF6F0]/80 hover:text-[#F3DC9B] transition"
            >
              <ExternalLink className="w-4 h-4 text-[#D4AF37]" />
              <span>Bài viết Tổng kết (VNU-ITI)</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FAF6F0]/60 text-center sm:text-left">
          <p>
            Món quà Chúc Mừng Năm Mới 2027 (Xuân Đinh Mùi) dành tặng đại gia đình VNU-AIRC.
          </p>
          <p className="text-[#F3DC9B]/85 font-medium">
            Thực hiện bởi KS. Ngô Tâm — Cựu kỹ sư AIRC (2023–2026)
          </p>
        </div>
      </div>
    </footer>
  );
}
