import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, MessageSquareHeart, Send, Sparkles } from 'lucide-react';
import { exportAircGreetingCard } from '../utils/cardExporter';
import { soundEngine } from '../utils/soundEffects';

interface LanternWish {
  id: string;
  author: string;
  role: string;
  message: string;
  createdAt: string;
}

const STORAGE_KEY = 'vnu-airc-2027-wishes-v1';

const DEFAULT_WISHES: LanternWish[] = [
  {
    id: 'w-1',
    author: 'KS. Ngô Tâm',
    role: 'Cựu kỹ sư AIRC (2023–2026)',
    message:
      'Kính chúc Thầy Sơn, các Thầy Cô và toàn thể đại gia đình VNU-AIRC năm Đinh Mùi 2027 sức khỏe dồi dào, bứt phá rực rỡ trên cột mốc 20 năm (2007–2027)!',
    createdAt: 'Xuân 2027',
  },
  {
    id: 'w-2',
    author: 'Lời chúc cho Nhóm NCM & NCS',
    role: 'Hành trình tri thức',
    message:
      'Chúc các công trình nghiên cứu năm 2027 liên tiếp gặt hái công bố Q1 ISI/Scopus, nhiều tân Tiến sĩ bảo vệ thành công rực rỡ!',
    createdAt: 'Xuân 2027',
  },
  {
    id: 'w-3',
    author: 'Lời chúc cho Đội ngũ Kỹ sư',
    role: 'Phòng 507 Nhà E3 & Hòa Lạc',
    message:
      'Chúc các sản phẩm AIRC-VL, Digital Twin Y tế, Camera AI và AI Tutor ngày càng hoàn thiện, mang lại giá trị thiết thực cho cộng đồng!',
    createdAt: 'Xuân 2027',
  },
  {
    id: 'w-4',
    author: 'Gửi Mạng lưới Quốc tế AIRC',
    role: 'Kết nối toàn cầu',
    message:
      'Chúc mối quan hệ hợp tác giữa VNU-AIRC cùng các đối tác tại Thụy Điển, Hàn Quốc, Nhật Bản, Đài Loan, Châu Âu ngày càng bền chặt và thành công!',
    createdAt: 'Xuân 2027',
  },
];

export function WishWallAndCard() {
  const [wishes, setWishes] = useState<LanternWish[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as LanternWish[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_WISHES;
  });

  const [author, setAuthor] = useState('');
  const [role, setRole] = useState('');
  const [message, setMessage] = useState('');
  const [downloading, setDownloading] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishes]);

  const handleAddWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    const next: LanternWish = {
      id: `w-${Date.now()}`,
      author: author.trim() || 'Thành viên VNU-AIRC',
      role: role.trim() || 'Đại gia đình AIRC',
      message: message.trim(),
      createdAt: 'Vừa gửi • Xuân 2027',
    };
    setWishes((prev) => [next, ...prev]);
    setMessage('');
    setSubmittedNotice(true);
    soundEngine.playChime();
    window.setTimeout(() => setSubmittedNotice(false), 2500);
  };

  const handleExportCard = async () => {
    setDownloading(true);
    try {
      const senderLabel = [author.trim(), role.trim()].filter(Boolean).join(' — ');
      await exportAircGreetingCard(
        senderLabel || 'KS. Ngô Tâm — Cựu kỹ sư AIRC (2023–2026)',
        message.trim() || DEFAULT_WISHES[0].message
      );
      soundEngine.playChime();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section id="wishes" className="relative paper-texture py-20 sm:py-28 border-t border-[#E2D4C0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] text-[#7F2B28] bg-[#7F2B28]/10 border border-[#7F2B28]/20 px-3.5 py-1 rounded-full">
            <MessageSquareHeart className="w-3.5 h-3.5" />
            <span>Lan Tỏa Niềm Vui Xuân 2027</span>
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-bold text-[#241617]">
            Tường Đèn Lồng Chúc Tết & Tạo Thiệp AIRC
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#665152]">
            Gửi thêm một lời chúc đầu xuân cho Trung tâm hoặc tải ngay ảnh Thiệp Chúc Tết VNU-AIRC 2027 (PNG độ nét cao) để chia sẻ cùng đồng nghiệp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Wish Form & PNG Card Generator */}
          <div className="lg:col-span-5 rounded-3xl bg-white border border-[#E2D4C0] p-6 sm:p-7 shadow-sm">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#7F2B28]">
              Viết Lời Chúc & Xuất Thiệp 2027
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#665152]">
              Lời chúc của bạn sẽ được treo ngay lên tường đèn lồng bên cạnh (lưu trên trình duyệt) và dùng để in trực tiếp lên thiệp PNG.
            </p>

            <form onSubmit={handleAddWish} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="wish-author" className="block text-xs font-semibold text-[#5A1B19] mb-1">
                    Tên của bạn
                  </label>
                  <input
                    id="wish-author"
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="VD: KS. Ngô Tâm"
                    className="w-full rounded-xl border border-[#DFD0BC] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm text-[#241617] focus:outline-none focus:ring-2 focus:ring-[#7F2B28]/40 focus:border-[#7F2B28]"
                  />
                </div>
                <div>
                  <label htmlFor="wish-role" className="block text-xs font-semibold text-[#5A1B19] mb-1">
                    Vai trò / Đơn vị
                  </label>
                  <input
                    id="wish-role"
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="VD: Kỹ sư / NCS AIRC"
                    className="w-full rounded-xl border border-[#DFD0BC] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm text-[#241617] focus:outline-none focus:ring-2 focus:ring-[#7F2B28]/40 focus:border-[#7F2B28]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="wish-message" className="block text-xs font-semibold text-[#5A1B19] mb-1">
                  Lời chúc mừng năm mới 2027 gửi VNU-AIRC
                </label>
                <textarea
                  id="wish-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Chúc Trung tâm AIRC năm mới 2027 bứt phá mạnh mẽ, nhiều công bố quốc tế và sản phẩm AI ứng dụng..."
                  className="w-full rounded-xl border border-[#DFD0BC] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm text-[#241617] focus:outline-none focus:ring-2 focus:ring-[#7F2B28]/40 focus:border-[#7F2B28] resize-none"
                />
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#7F2B28] text-[#FAF6F0] text-sm font-semibold hover:bg-[#5E1E1C] transition cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Treo lời chúc lên tường</span>
                </button>

                <button
                  type="button"
                  onClick={handleExportCard}
                  disabled={downloading}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E9C96E] text-[#240B0C] text-sm font-semibold hover:brightness-105 transition cursor-pointer disabled:opacity-60"
                >
                  <Download className="w-4 h-4" />
                  <span>{downloading ? 'Đang tạo thiệp...' : 'Tải Thiệp PNG'}</span>
                </button>
              </div>

              {submittedNotice && (
                <p className="text-xs font-medium text-emerald-700 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Đã treo lời chúc Xuân 2027 lên tường đèn lồng!</span>
                </p>
              )}
            </form>

            {/* Mini Greeting Card Live Preview */}
            <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#23090A] via-[#561918] to-[#1D0809] border border-[#D4AF37]/60 p-4 text-center text-[#FAF6F0]">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F3DC9B]">
                Xem Trước Thiệp Chúc Tết 2027 (1200×630 PNG)
              </p>
              <p className="mt-1.5 font-serif text-lg font-bold text-white">
                Chúc Mừng Năm Mới 2027 — VNU-AIRC
              </p>
              <p className="mt-1 font-serif italic text-xs text-[#FAF6F0]/85 line-clamp-3 leading-relaxed">
                “{message.trim() || DEFAULT_WISHES[0].message}”
              </p>
              <p className="mt-2 font-mono text-[11px] text-[#F3DC9B]">
                — {[author.trim(), role.trim()].filter(Boolean).join(' · ') || 'KS. Ngô Tâm — Cựu kỹ sư AIRC (2023–2026)'} —
              </p>
            </div>
          </div>

          {/* Right: Glowing Lantern Wishes Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {wishes.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.25) }}
                className="rounded-2xl bg-white border border-[#E2D4C0] p-5 shadow-sm hover:border-[#7F2B28]/45 transition relative overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#7F2B28] via-[#D4AF37] to-[#7F2B28]"
                />
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-serif font-bold text-base text-[#7F2B28]">
                      {item.author}
                    </h4>
                    <p className="text-[11px] font-mono text-[#665152]">{item.role}</p>
                  </div>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#F4ECE0] text-[#7F2B28] shrink-0">
                    {item.createdAt}
                  </span>
                </div>
                <p className="mt-3 text-sm text-[#352627] leading-relaxed">
                  “{item.message}”
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
