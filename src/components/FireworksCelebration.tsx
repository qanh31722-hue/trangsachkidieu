import React, { useEffect, useRef } from 'react';
import { Sparkles, Trophy } from 'lucide-react';
import { getDisplayPlayerName } from '../utils/playerName';

interface FireworksCelebrationProps {
  durationMs?: number;
  playerName?: string;
  onComplete: () => void;
}

interface FireworkRocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
}

interface FireworkSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
}

const PALETTE = [
  '#FACC15',
  '#34D399',
  '#38BDF8',
  '#F472B6',
  '#FB923C',
  '#A78BFA',
  '#FDE047',
];

export const FireworksCelebration: React.FC<FireworksCelebrationProps> = ({
  durationMs = 5800,
  playerName,
  onComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      onComplete();
    }, durationMs);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return () => window.clearTimeout(timer);
    }

    const canvas = canvasRef.current;
    if (!canvas) return () => window.clearTimeout(timer);
    const ctx = canvas.getContext('2d');
    if (!ctx) return () => window.clearTimeout(timer);

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const rockets: FireworkRocket[] = [];
    const sparks: FireworkSpark[] = [];

    const spawnBurst = (bx: number, by: number, color: string) => {
      const count = 44;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.18;
        const speed = 1.8 + Math.random() * 4.8;
        sparks.push({
          x: bx,
          y: by,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.013,
          size: 2.5 + Math.random() * 3,
          color: i % 5 === 0 ? '#FFFFFF' : color,
        });
      }
    };

    const launchRocket = () => {
      const w = canvas.width;
      const h = canvas.height;
      rockets.push({
        x: w * (0.14 + Math.random() * 0.72),
        y: h + 10,
        vx: (Math.random() - 0.5) * 2.2,
        vy: -(8.5 + Math.random() * 4.2),
        targetY: h * (0.16 + Math.random() * 0.36),
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      });
    };

    // Immediate opening bursts for instant visual celebration
    spawnBurst(canvas.width * 0.28, canvas.height * 0.28, '#FACC15');
    spawnBurst(canvas.width * 0.72, canvas.height * 0.26, '#34D399');
    spawnBurst(canvas.width * 0.5, canvas.height * 0.2, '#38BDF8');

    const startTime = performance.now();
    let lastSpawn = startTime;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (elapsed < durationMs - 1100 && now - lastSpawn > 380) {
        launchRocket();
        if (Math.random() > 0.45) launchRocket();
        lastSpawn = now;
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.09;

        ctx.save();
        ctx.fillStyle = r.color;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (r.y <= r.targetY || r.vy >= -1.2) {
          spawnBurst(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.985;
        s.vy = s.vy * 0.985 + 0.065;
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.fillStyle = s.color;
        ctx.fillRect(s.x - s.size / 2, s.y - s.size / 2, s.size, s.size);
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.clearTimeout(timer);
    };
  }, [durationMs, onComplete]);

  return (
    <div
      className="fixed inset-0 z-[60] pointer-events-none flex flex-col items-center"
      aria-live="polite"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="fixed top-6 left-1/2 -translate-x-1/2 animate-letter-pop px-5 py-3 rounded-xl bg-slate-950/92 border-2 border-amber-400 shadow-2xl flex items-center gap-3 text-white">
        <Trophy className="w-5 h-5 text-amber-400 shrink-0" />
        <div className="text-center sm:text-left">
          <p className="font-mono text-xs font-bold text-emerald-300">
            CHÚC MỪNG CHIẾN THẮNG! ĐÃ THU THẬP ĐỦ 5/5 MẬT THƯ ACID
          </p>
          <p className="text-xs text-slate-200 mt-0.5">
            {getDisplayPlayerName(playerName)} đã sẵn sàng ra Quầy Pha Chế chọn giấm giúp Bác Mice!
          </p>
        </div>
        <Sparkles className="w-5 h-5 text-amber-300 shrink-0" />
      </div>
    </div>
  );
};
