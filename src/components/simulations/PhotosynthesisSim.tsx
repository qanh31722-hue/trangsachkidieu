import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';

interface BioParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  type: 'h2o' | 'co2' | 'o2' | 'glucose';
}

export const PhotosynthesisSim: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [sunlight, setSunlight] = useState<number>(75); // 0 - 100 %
  const [co2Level, setCo2Level] = useState<number>(420); // 100 - 800 ppm
  const [soilMoisture, setSoilMoisture] = useState<number>(70); // 5 - 100 %

  // Stomata close under drought stress (< 22% soil moisture)
  const stomataOpen = soilMoisture >= 22;
  const waterFactor = soilMoisture / 100;
  const lightFactor = sunlight / 100;
  const co2Factor = Math.min(1, co2Level / 600);

  // Limiting factor law for photosynthetic rate
  const photoRate = Math.round(
    (stomataOpen ? Math.min(lightFactor, co2Factor, waterFactor * 1.15) : lightFactor * 0.12) * 100
  );

  const limitingReason = !stomataOpen
    ? '▲ KHÍ KHỔNG ĐÓNG — Đất quá khô hạn, lá phải đóng khí khổng để giữ nước'
    : sunlight < 20
    ? '▲ THIẾU ÁNH SÁNG — Lục lạp chưa đủ quang năng để tổng hợp chất hữu cơ'
    : co2Level < 200
    ? '▲ THIẾU KHÍ CO₂ — Nồng độ cacbonic thấp làm chậm phản ứng quang hợp'
    : '● QUANG HỢP THUẬN LỢI — Cây tổng hợp glucozơ và giải phóng khí O₂ ổn định';

  const simRef = useRef({ isPlaying, sunlight, co2Level, soilMoisture, photoRate, stomataOpen });
  useEffect(() => {
    simRef.current = { isPlaying, sunlight, co2Level, soilMoisture, photoRate, stomataOpen };
  }, [isPlaying, sunlight, co2Level, soilMoisture, photoRate, stomataOpen]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 820;
    const height = 460;
    const particles: BioParticle[] = [];
    let tick = 0;
    let frameId = 0;

    const render = () => {
      const {
        isPlaying: playing,
        sunlight: light,
        photoRate: rate,
        stomataOpen: open,
        soilMoisture: moisture,
      } = simRef.current;

      if (playing) {
        tick += 0.03;
      }

      // Background: Air above, Soil below
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(0, 0, width, 355);

      // Soil layer
      ctx.fillStyle = moisture < 22 ? '#D6C7B2' : '#A89078';
      ctx.fillRect(0, 355, width, height - 355);

      // Sunlight rays from top-left
      if (light > 5) {
        const sunAlpha = (light / 100) * 0.45;
        ctx.fillStyle = `rgba(250, 204, 21, ${sunAlpha})`;
        ctx.beginPath();
        ctx.arc(76, 62, 32, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(234, 179, 8, ${sunAlpha * 0.9})`;
        ctx.lineWidth = 3;
        for (let i = 0; i < 4; i++) {
          const offset = ((tick * 25 + i * 28) % 90) * 0.4;
          ctx.beginPath();
          ctx.moveTo(105 + i * 32, 85 + offset);
          ctx.lineTo(245 + i * 38, 175 + offset);
          ctx.stroke();
        }
      }

      // Plant Stem & Roots
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 4;
      const rootPaths = [
        'M 395 355 Q 370 395 315 425',
        'M 410 355 Q 410 400 410 440',
        'M 425 355 Q 455 395 510 422',
      ];
      rootPaths.forEach((p) => {
        const path = new Path2D(p);
        ctx.stroke(path);
      });

      // Stem main body with Xylem (blue) & Phloem (gold) channels
      ctx.fillStyle = '#15803D';
      ctx.fillRect(390, 175, 40, 185);
      // Xylem channel
      ctx.fillStyle = '#E0F2FE';
      ctx.fillRect(397, 180, 10, 175);
      // Phloem channel
      ctx.fillStyle = '#FEF3C7';
      ctx.fillRect(413, 180, 10, 175);

      // Leaf Cross-Section Macro View (Center)
      ctx.fillStyle = '#ECFDF5';
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(185, 115, 450, 145, 36);
      ctx.fill();
      ctx.stroke();

      // Upper epidermis strip
      ctx.fillStyle = '#A7F3D0';
      ctx.beginPath();
      ctx.roundRect(202, 123, 416, 18, 8);
      ctx.fill();

      // Chloroplast cells inside leaf
      const cellXs = [245, 310, 375, 445, 510, 575];
      cellXs.forEach((cx, idx) => {
        const pulse = playing && rate > 10 ? Math.sin(tick * 2 + idx) * 2 : 0;
        ctx.fillStyle = rate > 20 ? '#10B981' : '#6EE7B7';
        ctx.beginPath();
        ctx.ellipse(cx, 184 + pulse, 23, 15, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#047857';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      // Stomata gate on bottom edge of leaf
      const gap = open ? 18 : 2;
      ctx.fillStyle = '#047857';
      ctx.beginPath();
      ctx.ellipse(510 - gap, 258, 14, 7, 0, 0, Math.PI * 2);
      ctx.ellipse(510 + gap, 258, 14, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      // Spawn particles when playing
      if (playing) {
        // Water H2O rising in Xylem
        if (Math.random() < (moisture / 100) * 0.25) {
          particles.push({
            x: 402,
            y: 355,
            vx: 0,
            vy: -1.6,
            type: 'h2o',
          });
        }

        // CO2 entering through stomata
        if (open && Math.random() < 0.18) {
          particles.push({
            x: 510 + (Math.random() - 0.5) * 14,
            y: 315,
            vx: (Math.random() - 0.5) * 0.4,
            vy: -1.3,
            type: 'co2',
          });
        }

        // O2 exiting & Glucose moving down Phloem proportional to photoRate
        if (rate > 8 && Math.random() < (rate / 100) * 0.3) {
          particles.push({
            x: 245 + Math.random() * 320,
            y: 165,
            vx: (Math.random() - 0.5) * 0.4,
            vy: -1.25,
            type: 'o2',
          });
        }
        if (rate > 8 && Math.random() < (rate / 100) * 0.2) {
          particles.push({
            x: 418,
            y: 235,
            vx: 0,
            vy: 1.4,
            type: 'glucose',
          });
        }
      }

      // Draw & update bio-particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        if (playing) {
          p.x += p.vx;
          p.y += p.vy;
        }

        if (p.type === 'h2o') {
          ctx.fillStyle = '#0284C7';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
          ctx.fill();
          if (p.y < 195) particles.splice(i, 1);
        } else if (p.type === 'co2') {
          ctx.fillStyle = '#475569';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
          ctx.fill();
          if (p.y < 195) particles.splice(i, 1);
        } else if (p.type === 'o2') {
          ctx.fillStyle = '#0EA5E9';
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          if (p.y < 35) particles.splice(i, 1);
        } else if (p.type === 'glucose') {
          ctx.fillStyle = '#D97706';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
          ctx.fill();
          if (p.y > 350) particles.splice(i, 1);
        }
      }

      // Clear diagram labels
      ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'left';

      ctx.fillStyle = '#0F172A';
      ctx.fillText('Lục lạp (Chứa diệp lục)', 205, 102);
      ctx.fillStyle = '#0284C7';
      ctx.fillText('Khí O₂ thoát ra', 560, 72);

      ctx.fillStyle = '#0369A1';
      ctx.textAlign = 'right';
      ctx.fillText('Mạch gỗ (H₂O lên)', 382, 315);

      ctx.fillStyle = '#B45309';
      ctx.textAlign = 'left';
      ctx.fillText('Mạch rây (Glucozơ xuống)', 438, 315);

      ctx.fillStyle = open ? '#047857' : '#DC2626';
      ctx.textAlign = 'left';
      ctx.fillText(
        open ? 'Khí khổng đang mở (Nhận CO₂)' : 'Khí khổng đang đóng',
        542,
        278
      );

      frameId = window.requestAnimationFrame(render);
    };

    frameId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const handleReset = () => {
    setSunlight(75);
    setCo2Level(420);
    setSoilMoisture(70);
    setIsPlaying(true);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Interactive Stage */}
      <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              Mô hình Quang hợp & Vận chuyển trong lá cây
            </h3>
            <p className="text-xs text-slate-500">
              Quan sát nước theo mạch gỗ, khí CO₂ qua khí khổng và lục lạp tạo thành đường + O₂
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Tạm dừng' : 'Tiếp tục'}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Đặt lại</span>
            </button>
          </div>
        </div>

        <div className="rounded-lg overflow-hidden border border-slate-200 bg-slate-50">
          <canvas
            ref={canvasRef}
            width={820}
            height={460}
            className="w-full h-auto block"
          />
        </div>

        {/* Equation Strip */}
        <div className="mt-4 p-3 rounded-lg bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-medium text-slate-600">Phương trình quang hợp:</span>
          <span className="font-mono font-semibold text-slate-900">
            6CO₂ + 6H₂O —(Ánh sáng, Diệp lục)→ C₆H₁₂O₆ + 6O₂↑
          </span>
        </div>
      </div>

      {/* Right Control Deck */}
      <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div>
          <p className="text-xs font-medium text-emerald-700 mb-1">
            Yếu tố giới hạn quang hợp
          </p>
          <p
            className={`text-sm font-semibold leading-snug ${
              !stomataOpen || sunlight < 20 || co2Level < 200
                ? 'text-amber-700'
                : 'text-emerald-700'
            }`}
          >
            {limitingReason}
          </p>
        </div>

        <div className="space-y-4 pt-4 border-t border-slate-100">
          <div>
            <div className="flex items-center justify-between text-xs font-medium mb-1.5">
              <label htmlFor="sunlight-slider" className="text-slate-700">
                Cường độ ánh sáng
              </label>
              <span className="font-mono text-slate-900 tabular-nums">{sunlight} %</span>
            </div>
            <input
              id="sunlight-slider"
              type="range"
              min={0}
              max={100}
              value={sunlight}
              onChange={(e) => setSunlight(Number(e.target.value))}
              className="w-full science-slider"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-medium mb-1.5">
              <label htmlFor="co2-slider" className="text-slate-700">
                Nồng độ khí CO₂
              </label>
              <span className="font-mono text-slate-900 tabular-nums">{co2Level} ppm</span>
            </div>
            <input
              id="co2-slider"
              type="range"
              min={100}
              max={800}
              step={10}
              value={co2Level}
              onChange={(e) => setCo2Level(Number(e.target.value))}
              className="w-full science-slider"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-medium mb-1.5">
              <label htmlFor="moisture-slider" className="text-slate-700">
                Độ ẩm đất quanh rễ
              </label>
              <span className="font-mono text-slate-900 tabular-nums">{soilMoisture} %</span>
            </div>
            <input
              id="moisture-slider"
              type="range"
              min={5}
              max={100}
              value={soilMoisture}
              onChange={(e) => setSoilMoisture(Number(e.target.value))}
              className="w-full science-slider"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-3">
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
            <p className="text-xs text-slate-500">Hiệu suất quang hợp</p>
            <p className="font-mono text-lg font-semibold text-emerald-700 tabular-nums mt-0.5">
              {photoRate} %
            </p>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
            <p className="text-xs text-slate-500">Trạng thái khí khổng</p>
            <p className="font-mono text-sm font-semibold text-slate-900 mt-1">
              {stomataOpen ? 'MỞ' : 'ĐÓNG'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
