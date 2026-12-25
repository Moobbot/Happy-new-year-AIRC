import { useCallback, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IdentitySection } from './components/IdentitySection';
import { HistoryTimeline } from './components/HistoryTimeline';
import { HexMemoryWall } from './components/HexMemoryWall';
import { SeminarShowcase } from './components/SeminarShowcase';
import { LuckyEnvelopes } from './components/LuckyEnvelopes';
import { SoldierLetter } from './components/SoldierLetter';
import { WishWallAndCard } from './components/WishWallAndCard';
import { Footer } from './components/Footer';
import { PhotoLightbox } from './components/PhotoLightbox';
import type { FireworksHandle } from './components/FireworksCanvas';
import type { StagePhoto } from './data/historyStages';

interface LightboxState {
  photos: StagePhoto[];
  index: number | null;
  albumTitle: string;
}

export function App() {
  const fireworksRef = useRef<FireworksHandle | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState>({
    photos: [],
    index: null,
    albumTitle: '',
  });

  const handleFireSalvo = useCallback(() => {
    if (window.scrollY > window.innerHeight * 0.7) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.setTimeout(() => fireworksRef.current?.launchSalvo(6), 450);
    } else {
      fireworksRef.current?.launchSalvo(6);
    }
  }, []);

  const handleOpenLightbox = useCallback(
    (photos: StagePhoto[], index: number, albumTitle: string) => {
      setLightbox({ photos, index, albumTitle });
    },
    []
  );

  const handleCloseLightbox = useCallback(() => {
    setLightbox((prev) => ({ ...prev, index: null }));
  }, []);

  const handleChangeLightboxIndex = useCallback((nextIndex: number) => {
    setLightbox((prev) => ({ ...prev, index: nextIndex }));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#241617]">
      <Navbar onFireSalvo={handleFireSalvo} />

      <main className="flex-1">
        <HeroSection fireworksRef={fireworksRef} />
        <IdentitySection />
        <HistoryTimeline onOpenLightbox={handleOpenLightbox} />
        <HexMemoryWall onOpenLightbox={handleOpenLightbox} />
        <SeminarShowcase />
        <LuckyEnvelopes />
        <SoldierLetter />
        <WishWallAndCard />
      </main>

      <Footer />

      <PhotoLightbox
        photos={lightbox.photos}
        currentIndex={lightbox.index}
        albumTitle={lightbox.albumTitle}
        onClose={handleCloseLightbox}
        onChangeIndex={handleChangeLightboxIndex}
      />
    </div>
  );
}

export default App;
