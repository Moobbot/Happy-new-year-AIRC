import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { soundEngine } from '../utils/soundEffects';

interface NavbarProps {
  onFireSalvo: () => void;
}

const NAV_LINKS = [
  { id: 'hero', href: '#hero', label: 'Chào 2027' },
  { id: 'identity', href: '#identity', label: 'Bản sắc' },
  { id: 'history', href: '#history', label: 'Hành trình 20 năm' },
  { id: 'vseminar', href: '#vseminar', label: 'V-Seminar' },
  { id: 'lucky', href: '#lucky', label: 'Hái lộc AI' },
  { id: 'letter', href: '#letter', label: 'Thư gửi AIRC' },
  { id: 'wishes', href: '#wishes', label: 'Lời chúc' },
];

export function Navbar({ onFireSalvo }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('hero');
  const [soundOn, setSoundOn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateOnScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 48);

      // Highlight final section when reaching the bottom of the document
      const nearBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 60;
      if (nearBottom) {
        setActiveId(NAV_LINKS[NAV_LINKS.length - 1].id);
        return;
      }

      const probeY = y + Math.min(window.innerHeight * 0.32, 260);
      let current = NAV_LINKS[0].id;
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= probeY) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    updateOnScroll();
    window.addEventListener('scroll', updateOnScroll, { passive: true });
    window.addEventListener('resize', updateOnScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateOnScroll);
      window.removeEventListener('resize', updateOnScroll);
    };
  }, []);

  const handleToggleSound = () => {
    const next = soundEngine.toggle();
    setSoundOn(next);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#1A0809]/92 backdrop-blur-md border-b border-[#D4AF37]/25 shadow-lg py-2.5'
          : 'bg-gradient-to-b from-[#160708]/80 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        <a
          href="#hero"
          onClick={() => setActiveId('hero')}
          className="flex items-center gap-3 group shrink-0"
        >
          <div className="w-10 h-10 rounded-full bg-[#FAF6F0] p-1 ring-1 ring-[#D4AF37]/70 shadow-md transition-transform group-hover:scale-105 flex items-center justify-center">
            <img
              src="./images/logo-airc.png"
              alt="Logo VNU-AIRC"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="font-bold tracking-wide text-[#FAF6F0] text-sm sm:text-base">
                VNU-AIRC
              </span>
              <span className="hidden xl:inline-block font-mono text-[11px] px-2 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#F3DC9B] border border-[#D4AF37]/40">
                2007–2027
              </span>
            </div>
            <p className="text-[11px] text-[#F3DC9B]/80 hidden sm:block">
              Chúc Mừng Năm Mới 2027
            </p>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Điều hướng chính">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-[#F3DC9B] font-semibold'
                    : 'text-[#FAF6F0]/80 hover:text-[#F3DC9B] hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#7F2B28]/90 border border-[#D4AF37]/75 shadow-[0_0_16px_rgba(212,175,55,0.28)] -z-10"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onFireSalvo}
            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap bg-gradient-to-r from-[#D4AF37] to-[#E9C96E] text-[#240B0C] hover:brightness-110 active:scale-95 transition cursor-pointer shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>Bắn pháo hoa</span>
          </button>

          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={soundOn ? 'Tắt âm thanh hiệu ứng' : 'Bật âm thanh hiệu ứng'}
            title={soundOn ? 'Đang bật âm thanh nhẹ' : 'Bật âm thanh pháo hoa & chuông xuân'}
            className="p-2 rounded-full border border-[#D4AF37]/35 text-[#F3DC9B] hover:bg-white/10 transition cursor-pointer"
          >
            {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 opacity-70" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Mở thực đơn điều hướng"
            className="lg:hidden p-2 rounded-full border border-[#D4AF37]/35 text-[#FAF6F0] hover:bg-white/10 transition cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-[#1D090A]/98 border-b border-[#D4AF37]/25 px-4 pt-2 pb-4 mt-2">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveId(item.id);
                    setMenuOpen(false);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm transition ${
                    isActive
                      ? 'bg-[#7F2B28]/85 text-[#F3DC9B] font-semibold border border-[#D4AF37]/55 shadow-sm'
                      : 'text-[#FAF6F0]/90 hover:bg-[#7F2B28]/35 hover:text-[#F3DC9B]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-[#F3DC9B]" />}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
