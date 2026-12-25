import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { soundEngine } from '../utils/soundEffects';

export interface FireworksHandle {
  launchAt: (clientX: number, clientY: number) => void;
  launchSalvo: (count?: number) => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
  twinkle: boolean;
}

interface NeuralNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

const FESTIVE_PALETTE = [
  '#F3DC9B', // Champagne Gold
  '#D4AF37', // Imperial Gold
  '#E04F3E', // Festive Lantern Red
  '#FF8A5B', // Warm Coral
  '#FAF6F0', // Porcelain Pearl
  '#F7C948', // Bright Gold
];

export const FireworksCanvas = forwardRef<FireworksHandle>(function FireworksCanvas(_, ref) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const nodesRef = useRef<NeuralNode[]>([]);
  const sizeRef = useRef({ width: 0, height: 0 });

  const spawnBurst = (x: number, y: number, playAudio = true) => {
    const count = 42 + Math.floor(Math.random() * 24);
    const primaryColor = FESTIVE_PALETTE[Math.floor(Math.random() * FESTIVE_PALETTE.length)];
    const secondaryColor = FESTIVE_PALETTE[Math.floor(Math.random() * FESTIVE_PALETTE.length)];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
      const speed = 1.4 + Math.random() * 4.6;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.4,
        alpha: 1,
        decay: 0.011 + Math.random() * 0.011,
        color: i % 3 === 0 ? secondaryColor : primaryColor,
        size: 1.5 + Math.random() * 2.1,
        twinkle: Math.random() > 0.55,
      });
    }

    if (playAudio) {
      soundEngine.playFireworkPop();
    }
  };

  useImperativeHandle(ref, () => ({
    launchAt(clientX: number, clientY: number) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      spawnBurst(clientX - rect.left, clientY - rect.top, true);
    },
    launchSalvo(count = 5) {
      const { width, height } = sizeRef.current;
      if (!width || !height) return;
      for (let i = 0; i < count; i++) {
        window.setTimeout(() => {
          const x = width * (0.16 + Math.random() * 0.68);
          const y = height * (0.15 + Math.random() * 0.48);
          spawnBurst(x, y, i < 3);
        }, i * 240);
      }
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      sizeRef.current = { width: w, height: h };
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Re-seed neural constellation proportional to viewport
      const nodeCount = w < 640 ? 22 : 42;
      nodesRef.current = Array.from({ length: nodeCount }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        r: 1.2 + Math.random() * 1.5,
      }));
    };

    resize();
    window.addEventListener('resize', resize);

    let animId = 0;
    let lastAuto = performance.now();

    // Opening celebratory burst
    if (!prefersReduced) {
      window.setTimeout(() => {
        const { width, height } = sizeRef.current;
        spawnBurst(width * 0.25, height * 0.28, false);
      }, 450);
      window.setTimeout(() => {
        const { width, height } = sizeRef.current;
        spawnBurst(width * 0.76, height * 0.26, false);
      }, 950);
    }

    const tick = (now: number) => {
      const { width, height } = sizeRef.current;
      ctx.clearRect(0, 0, width, height);

      // Draw subtle AI neural constellation
      const nodes = nodesRef.current;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 135) {
            ctx.strokeStyle = `rgba(212, 175, 55, ${(1 - dist / 135) * 0.16})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = 'rgba(243, 220, 155, 0.38)';
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Periodic ambient firework
      if (!prefersReduced && now - lastAuto > 2900) {
        lastAuto = now;
        spawnBurst(
          width * (0.15 + Math.random() * 0.7),
          height * (0.14 + Math.random() * 0.42),
          false
        );
      }

      // Update & draw firework sparks
      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vx *= 0.975;
        p.vy = p.vy * 0.975 + 0.042;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        const flicker = p.twinkle ? 0.65 + Math.random() * 0.35 : 1;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha * flicker);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = window.requestAnimationFrame(tick);
    };

    animId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
});
