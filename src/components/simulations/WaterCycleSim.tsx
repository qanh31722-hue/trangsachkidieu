import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';

type CycleStage = 'all' | 'evaporation' | 'condensation' | 'precipitation' | 'runoff';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  kind: 'vapor' | 'rain' | 'runoff' | 'groundwater';
  alpha: number;
  size: number;
}

const STAGE_INFO: Record<CycleStage, { label: string; title: string; summary: string }> = {
  all: {
    label: 'Toàn bộ chu trình',
    title: 'Vòng tuần hoàn khép kín của nước',
    summary:
      'Nước trên Trái Đất không mất đi mà chuyển hóa liên tục giữa thể lỏng và thể hơi dưới tác dụng của năng lượng Mặt Trời và trọng lực.',
  },
  evaporation: {
    label: '1. Bốc hơi',
    title: 'Nước lỏng chuyển thành hơi nước',
    summary:
      'Bức xạ Mặt Trời làm nóng bề mặt biển, sông, hồ. Các phân tử nước nhận nhiệt năng, tách khỏi mặt thoáng và bay lên khí quyển.',
  },
  condensation: {
    label: '2. Ngưng tụ',
    title: 'Hơi nước gặp lạnh tạo thành mây',
    summary:
      'Lên càng cao không khí càng lạnh. Hơi nước ngưng tụ quanh các hạt bụi nhỏ thành hàng triệu giọt nước li ti hợp lại thành đám mây.',
  },
  precipitation: {
    label: '3. Mưa rơi',
    title: 'Giọt nước đủ nặng rơi xuống mặt đất',
    summary:
      'Khi các giọt nước trong mây kết hợp đủ lớn, lực nâng của không khí không giữ được nữa và chúng rơi xuống thành mưa.',
  },
  runoff: {
    label: '4. Dòng chảy & Thấm',
    title: 'Nước chảy theo sông suối và thấm xuống đất',
    summary:
      'Rừng cây giữ lại một phần nước để thấm thành mạch nước ngầm; phần còn lại chảy theo sườn núi và sông suối trở về biển cả.',
  },
};

export const WaterCycleSim: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<number>(1);
  const [temperature, setTemperature] = useState<number>(30); // 15 - 42 °C
  const [windSpeed, setWindSpeed] = useState<number>(18); // 5 - 45 km/h
  const [forestCover, setForestCover] = useState<number>(65); // 10 - 100 %
  const [focusStage, setFocusStage] = useState<CycleStage>('all');

  // Derived metrics for live telemetry deck
  const evaporationRate = Math.round(((temperature - 10) / 32) * 100);
  const cloudDensity = Math.min(100, Math.round(evaporationRate * 0.75 + windSpeed * 0.55));
  const precipitationRate = Math.max(0, Math.round((cloudDensity - 25) * 1.3));
  const groundwaterRetention = Math.round((forestCover / 100) * Math.max(15, precipitationRate));

  const stateRef = useRef({
    isPlaying,
    speed,
    temperature,
    windSpeed,
    forestCover,
    focusStage,
  });

  useEffect(() => {
    stateRef.current = { isPlaying, speed, temperature, windSpeed, forestCover, focusStage };
  }, [isPlaying, speed, temperature, windSpeed, forestCover, focusStage]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 820;
    const height = 460;
    const particles: Particle[] = [];

    // Seed initial particles
    for (let i = 0; i < 45; i++) {
      particles.push({
        x: 420 + Math.random() * 360,
        y: 150 + Math.random() * 210,
        vx: -0.2,
        vy: -0.9 - Math.random() * 0.6,
        kind: 'vapor',
        alpha: 0.4 + Math.random() * 0.5,
        size: 2.5 + Math.random() * 2,
      });
    }

    let animId = 0;
    let tick = 0;

    const render = () => {
      const {
        isPlaying: playing,
        speed: simSpeed,
        temperature: temp,
        windSpeed: wind,
        forestCover: forest,
        focusStage: stage,
      } = stateRef.current;

      const evapFactor = (temp - 12) / 30;
      const windFactor = wind / 22;
      const forestFactor = forest / 100;

      if (playing) {
        tick += 0.02 * simSpeed;
      }

      // Sky gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, '#E0F2FE');
      skyGrad.addColorStop(0.7, '#F8FAFC');
      skyGrad.addColorStop(1, '#F1F5F9');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // Sun (top right)
      const sunX = 725;
      const sunY = 74;
      const sunRadius = 26 + evapFactor * 10;
      const sunGlow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, sunRadius * 2.4);
      sunGlow.addColorStop(0, 'rgba(245, 158, 11, 0.55)');
      sunGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = sunGlow;
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunRadius * 2.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunRadius, 0, Math.PI * 2);
      ctx.fill();

      // Sun rays
      ctx.strokeStyle = 'rgba(217, 119, 6, 0.45)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI) / 4 + tick * 0.4;
        ctx.beginPath();
        ctx.moveTo(sunX + Math.cos(angle) * (sunRadius + 6), sunY + Math.sin(angle) * (sunRadius + 6));
        ctx.lineTo(sunX + Math.cos(angle) * (sunRadius + 16), sunY + Math.sin(angle) * (sunRadius + 16));
        ctx.stroke();
      }

      // Soil & Aquifer underground layer
      ctx.fillStyle = '#D6C7B2';
      ctx.beginPath();
      ctx.moveTo(0, 220);
      ctx.lineTo(130, 200);
      ctx.lineTo(250, 295);
      ctx.lineTo(410, 355);
      ctx.lineTo(width, 355);
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fill();

      // Groundwater aquifer band
      ctx.fillStyle = `rgba(14, 165, 233, ${0.18 + forestFactor * 0.25})`;
      ctx.beginPath();
      ctx.moveTo(0, 388);
      ctx.quadraticCurveTo(220, 396, 430, 404);
      ctx.lineTo(430, 434);
      ctx.quadraticCurveTo(220, 426, 0, 422);
      ctx.closePath();
      ctx.fill();

      // Mountain slope + vegetation surface
      ctx.fillStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.moveTo(0, 220);
      ctx.lineTo(125, 145);
      ctx.lineTo(250, 295);
      ctx.lineTo(410, 355);
      ctx.lineTo(0, 355);
      ctx.closePath();
      ctx.fill();

      // Green land cover proportional to forestCover
      const grassAlpha = 0.25 + forestFactor * 0.75;
      ctx.fillStyle = `rgba(16, 185, 129, ${grassAlpha})`;
      ctx.beginPath();
      ctx.moveTo(145, 210);
      ctx.lineTo(250, 295);
      ctx.lineTo(410, 355);
      ctx.lineTo(410, 365);
      ctx.lineTo(245, 306);
      ctx.lineTo(140, 218);
      ctx.closePath();
      ctx.fill();

      // Draw stylized trees based on forestCover
      const treePositions = [
        { x: 175, y: 232 },
        { x: 205, y: 256 },
        { x: 235, y: 280 },
        { x: 270, y: 300 },
        { x: 305, y: 315 },
        { x: 342, y: 329 },
      ];
      const visibleTrees = Math.max(1, Math.round((forest / 100) * treePositions.length));
      for (let i = 0; i < visibleTrees; i++) {
        const t = treePositions[i];
        ctx.fillStyle = '#78350F';
        ctx.fillRect(t.x - 2, t.y - 10, 4, 12);
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(t.x, t.y - 16, 10, 0, Math.PI * 2);
        ctx.fill();
      }

      // Ocean / Sea (bottom right)
      const seaGrad = ctx.createLinearGradient(405, 355, 405, height);
      seaGrad.addColorStop(0, '#0284C7');
      seaGrad.addColorStop(1, '#0369A1');
      ctx.fillStyle = seaGrad;
      ctx.beginPath();
      ctx.moveTo(405, 355);
      for (let x = 405; x <= width; x += 25) {
        const waveY = 355 + Math.sin(x * 0.04 + tick * 2.5) * 3;
        ctx.lineTo(x, waveY);
      }
      ctx.lineTo(width, height);
      ctx.lineTo(405, height);
      ctx.closePath();
      ctx.fill();

      // Clouds
      const cloudGray = Math.round(255 - cloudDensity * 0.75);
      const drawCloud = (cx: number, cy: number, scale: number, opacity: number) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(scale, scale);
        ctx.fillStyle = `rgba(${cloudGray}, ${cloudGray + 4}, ${Math.min(255, cloudGray + 12)}, ${opacity})`;
        ctx.beginPath();
        ctx.arc(0, 0, 28, 0, Math.PI * 2);
        ctx.arc(26, -8, 24, 0, Math.PI * 2);
        ctx.arc(54, 0, 26, 0, Math.PI * 2);
        ctx.arc(28, 10, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };

      const cloudOffset = ((tick * wind * 1.4) % 180) - 90;
      drawCloud(480 - cloudOffset * 0.35, 92, 1.15, 0.9);
      drawCloud(210 + Math.sin(tick * 0.5) * 10, 78, 1.35, 0.95);
      drawCloud(345 - cloudOffset * 0.25, 106, 0.95, 0.85);

      // Wind arrows from sea toward mountain
      ctx.strokeStyle = stage === 'condensation' ? '#0284C7' : 'rgba(100, 116, 139, 0.45)';
      ctx.lineWidth = stage === 'condensation' ? 2.5 : 1.5;
      for (let i = 0; i < 2; i++) {
        const ax = 470 - ((tick * 40 * windFactor + i * 110) % 190);
        const ay = 95 + i * 24;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(ax - 28, ay);
        ctx.lineTo(ax - 22, ay - 5);
        ctx.moveTo(ax - 28, ay);
        ctx.lineTo(ax - 22, ay + 5);
        ctx.stroke();
      }

      // Spawn new particles when playing
      if (playing) {
        // Vapor particles rising from sea
        if (Math.random() < 0.25 * evapFactor * simSpeed) {
          particles.push({
            x: 430 + Math.random() * 360,
            y: 350,
            vx: -0.25 * windFactor,
            vy: (-0.8 - Math.random() * 0.6) * (0.6 + evapFactor * 0.8),
            kind: 'vapor',
            alpha: 0.75,
            size: 3,
          });
        }

        // Rain particles falling onto mountain/forest
        if (precipitationRate > 10 && Math.random() < (precipitationRate / 100) * 0.65 * simSpeed) {
          particles.push({
            x: 135 + Math.random() * 210,
            y: 112 + Math.random() * 15,
            vx: -0.15 * windFactor,
            vy: 3.4 + Math.random() * 1.4,
            kind: 'rain',
            alpha: 0.85,
            size: 2,
          });
        }
      }

      // Update & draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        if (playing) {
          p.x += p.vx * simSpeed;
          p.y += p.vy * simSpeed;
        }

        if (p.kind === 'vapor') {
          const highlight = stage === 'all' || stage === 'evaporation';
          ctx.fillStyle = highlight ? `rgba(14, 165, 233, ${p.alpha})` : `rgba(148, 163, 184, ${p.alpha * 0.45})`;
          ctx.beginPath();
          ctx.arc(p.x + Math.sin(p.y * 0.06) * 4, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          if (p.y < 105) {
            particles.splice(i, 1);
          }
        } else if (p.kind === 'rain') {
          const highlight = stage === 'all' || stage === 'precipitation';
          ctx.strokeStyle = highlight ? `rgba(2, 132, 199, ${p.alpha})` : `rgba(148, 163, 184, ${p.alpha * 0.4})`;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 2, p.y + 9);
          ctx.stroke();

          // Ground hit check
          const slopeY = p.x < 250 ? 145 + ((p.x - 125) / 125) * 150 : 295 + ((p.x - 250) / 160) * 60;
          if (p.y >= slopeY) {
            // Decide surface runoff vs groundwater infiltration based on forestCover
            const becomesGroundwater = Math.random() < forestFactor * 0.65;
            particles[i] = {
              x: p.x,
              y: becomesGroundwater ? Math.min(418, slopeY + 60) : slopeY - 2,
              vx: becomesGroundwater ? 0.55 : 1.55 - forestFactor * 0.4,
              vy: becomesGroundwater ? 0.08 : 0.55,
              kind: becomesGroundwater ? 'groundwater' : 'runoff',
              alpha: 0.9,
              size: 2.8,
            };
          }
        } else if (p.kind === 'runoff') {
          const highlight = stage === 'all' || stage === 'runoff';
          ctx.fillStyle = highlight ? '#0284C7' : 'rgba(148, 163, 184, 0.5)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          if (p.x >= 412 || p.y >= 355) {
            particles.splice(i, 1);
          }
        } else if (p.kind === 'groundwater') {
          const highlight = stage === 'all' || stage === 'runoff';
          ctx.fillStyle = highlight ? '#0D9488' : 'rgba(148, 163, 184, 0.4)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          if (p.x >= 412) {
            particles.splice(i, 1);
          }
        }
      }

      // Stage Annotations directly on canvas
      const drawBadge = (x: number, y: number, text: string, active: boolean) => {
        ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
        const metrics = ctx.measureText(text);
        const padX = 10;
        const w = metrics.width + padX * 2;
        const h = 24;
        ctx.fillStyle = active ? '#0F172A' : 'rgba(255, 255, 255, 0.9)';
        ctx.strokeStyle = active ? '#0F172A' : '#CBD5E1';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(x - w / 2, y - h / 2, w, h, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = active ? '#FFFFFF' : '#334155';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, x, y);
      };

      drawBadge(585, 255, '1. Bốc hơi (Hơi nước)', stage === 'evaporation');
      drawBadge(265, 42, '2. Ngưng tụ (Tạo mây)', stage === 'condensation');
      drawBadge(215, 168, '3. Mưa rơi', stage === 'precipitation');
      drawBadge(315, 396, '4. Dòng chảy & Nước ngầm', stage === 'runoff');

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(animId);
  }, []);

  const handleReset = () => {
    setTemperature(30);
    setWindSpeed(18);
    setForestCover(65);
    setFocusStage('all');
    setSpeed(1);
    setIsPlaying(true);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Interactive Canvas Stage (8 cols / ~66%) */}
      <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              Mô phỏng Vòng tuần hoàn nước
            </h3>
            <p className="text-xs text-slate-500">
              Quan sát hơi nước bốc lên, gặp lạnh ngưng tụ và chảy qua tầng đất về biển
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-sky-600 text-white hover:bg-sky-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Tạm dừng' : 'Tiếp tục'}</span>
            </button>
            <button
              type="button"
              onClick={() => setSpeed((s) => (s === 1 ? 2 : s === 2 ? 0.5 : 1))}
              className="px-3 py-1.5 text-xs font-mono font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer tabular-nums whitespace-nowrap shrink-0"
            >
              {speed}x
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Đặt lại thông số"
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

        {/* Stage Focus Controls */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {(Object.keys(STAGE_INFO) as CycleStage[]).map((stageKey) => {
            const active = focusStage === stageKey;
            return (
              <button
                key={stageKey}
                type="button"
                onClick={() => setFocusStage(stageKey)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {STAGE_INFO[stageKey].label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Control & Concept Deck (4 cols / ~34%) */}
      <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-6">
        <div>
          <p className="text-xs font-medium text-sky-700 mb-1">
            Bảng điều chỉnh tự nhiên
          </p>
          <h4 className="text-base font-semibold text-slate-900">
            {STAGE_INFO[focusStage].title}
          </h4>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
            {STAGE_INFO[focusStage].summary}
          </p>
        </div>

        {/* Parameter Sliders */}
        <div className="space-y-4 pt-4 border-t border-slate-100">
          <div>
            <div className="flex items-center justify-between text-xs font-medium mb-1.5">
              <label htmlFor="temp-slider" className="text-slate-700">
                Nhiệt độ Mặt Trời
              </label>
              <span className="font-mono text-slate-900 tabular-nums">{temperature} °C</span>
            </div>
            <input
              id="temp-slider"
              type="range"
              min={15}
              max={42}
              value={temperature}
              onChange={(e) => setTemperature(Number(e.target.value))}
              className="w-full science-slider"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-medium mb-1.5">
              <label htmlFor="wind-slider" className="text-slate-700">
                Tốc độ gió biển thổi vào
              </label>
              <span className="font-mono text-slate-900 tabular-nums">{windSpeed} km/h</span>
            </div>
            <input
              id="wind-slider"
              type="range"
              min={5}
              max={45}
              value={windSpeed}
              onChange={(e) => setWindSpeed(Number(e.target.value))}
              className="w-full science-slider"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-medium mb-1.5">
              <label htmlFor="forest-slider" className="text-slate-700">
                Độ che phủ rừng cây
              </label>
              <span className="font-mono text-slate-900 tabular-nums">{forestCover} %</span>
            </div>
            <input
              id="forest-slider"
              type="range"
              min={10}
              max={100}
              value={forestCover}
              onChange={(e) => setForestCover(Number(e.target.value))}
              className="w-full science-slider"
            />
          </div>
        </div>

        {/* Live Quantitative Readout */}
        <div className="pt-4 border-t border-slate-100 space-y-2.5">
          <p className="text-xs font-medium text-slate-500">
            Chỉ số quan sát thực tế
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <p className="text-xs text-slate-500">Tốc độ bốc hơi</p>
              <p className="font-mono text-lg font-semibold text-sky-700 tabular-nums mt-0.5">
                {evaporationRate} %
              </p>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <p className="text-xs text-slate-500">Lượng mưa tạo ra</p>
              <p className="font-mono text-lg font-semibold text-slate-900 tabular-nums mt-0.5">
                {precipitationRate} %
              </p>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 col-span-2 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500">Nước giữ lại thành mạch ngầm</p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {forestCover >= 50 ? '● Tầng đất giữ nước ổn định' : '▲ Dòng chảy mặt cao — Dễ xói mòn'}
                </p>
              </div>
              <span className="font-mono text-lg font-semibold text-emerald-700 tabular-nums">
                {groundwaterRetention} %
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
