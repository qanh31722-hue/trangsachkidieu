import React, { useEffect, useState } from 'react';
import { Power, RotateCcw } from 'lucide-react';

type CircuitMode = 'single' | 'series' | 'parallel';

export const ElectricCircuitSim: React.FC = () => {
  const [isClosed, setIsClosed] = useState(true);
  const [mode, setMode] = useState<CircuitMode>('single');
  const [voltage, setVoltage] = useState<number>(9); // 1 - 24 V
  const [bulbResistance, setBulbResistance] = useState<number>(6); // 2 - 12 Ohm
  const [phase, setPhase] = useState(0);

  // Physics calculations (Ohm's Law)
  const equivalentR =
    mode === 'single'
      ? bulbResistance
      : mode === 'series'
      ? bulbResistance * 2
      : bulbResistance / 2;

  const totalCurrent = isClosed ? voltage / equivalentR : 0;
  const branchCurrent =
    !isClosed ? 0 : mode === 'parallel' ? totalCurrent / 2 : totalCurrent;
  const bulbPower =
    !isClosed
      ? 0
      : mode === 'series'
      ? Math.pow(totalCurrent, 2) * bulbResistance
      : mode === 'parallel'
      ? Math.pow(branchCurrent, 2) * bulbResistance
      : voltage * totalCurrent;

  // Normalized brightness (0 to 1, 18W is full nominal glow)
  const brightness = Math.min(1, bulbPower / 18);
  const isOverloaded = isClosed && bulbPower > 24;

  // Animate moving charge carriers smoothly
  useEffect(() => {
    if (!isClosed) return;
    let frameId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      const speedFactor = Math.min(140, 22 + totalCurrent * 28);
      setPhase((prev) => (prev + dt * speedFactor) % 1000);
      frameId = window.requestAnimationFrame(step);
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [isClosed, totalCurrent]);

  const handleReset = () => {
    setIsClosed(true);
    setMode('single');
    setVoltage(9);
    setBulbResistance(6);
  };

  // Helper to render an animated SVG bulb
  const renderBulb = (cx: number, cy: number, label: string) => {
    const glowRadius = 24 + brightness * 42;
    const glowOpacity = isClosed ? 0.15 + brightness * 0.75 : 0;
    const filamentStroke = isClosed
      ? isOverloaded
        ? '#EF4444'
        : `rgba(245, 158, 11, ${0.4 + brightness * 0.6})`
      : '#94A3B8';

    return (
      <g key={label}>
        {isClosed && (
          <circle
            cx={cx}
            cy={cy}
            r={glowRadius}
            fill={isOverloaded ? 'rgba(239, 68, 68, 0.25)' : `rgba(251, 191, 36, ${glowOpacity})`}
          />
        )}
        <circle
          cx={cx}
          cy={cy}
          r={22}
          fill={isClosed ? `rgba(254, 243, 199, ${0.4 + brightness * 0.6})` : '#F8FAFC'}
          stroke="#334155"
          strokeWidth={2.5}
        />
        {/* Filament */}
        <path
          d={`M ${cx - 10} ${cy + 6} L ${cx - 5} ${cy - 7} L ${cx} ${cy + 2} L ${cx + 5} ${cy - 7} L ${cx + 10} ${cy + 6}`}
          fill="none"
          stroke={filamentStroke}
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x={cx}
          y={cy + 40}
          textAnchor="middle"
          className="fill-slate-700 text-[12px] font-semibold"
        >
          {label}
        </text>
      </g>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Interactive Circuit Stage */}
      <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              Thí nghiệm Mạch điện một chiều & Định luật Ohm
            </h3>
            <p className="text-xs text-slate-500">
              Bấm trực tiếp vào công tắc K hoặc thay đổi cách mắc đèn để quan sát cường độ dòng điện
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsClosed((c) => !c)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isClosed
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              <Power className="w-3.5 h-3.5" />
              <span>{isClosed ? 'Đang đóng công tắc' : 'Đang mở công tắc'}</span>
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

        {/* SVG Circuit Board */}
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 sm:p-4">
          <svg
            viewBox="0 0 760 400"
            className="w-full h-auto block select-none"
            role="img"
            aria-label="Sơ đồ mạch điện tương tác"
          >
            {/* Subtle engineering grid */}
            <defs>
              <pattern id="circuit-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="0.7"
                />
              </pattern>
            </defs>
            <rect width="760" height="400" fill="url(#circuit-grid)" rx="8" />

            {/* Outer loop wire */}
            <path
              d="M 110 100 L 110 310 L 650 310 L 650 100 L 420 100 M 340 100 L 110 100"
              fill="none"
              stroke={isClosed ? '#0284C7' : '#94A3B8'}
              strokeWidth={4}
              strokeLinejoin="round"
            />

            {/* Parallel extra branch if mode === 'parallel' */}
            {mode === 'parallel' && (
              <path
                d="M 250 100 L 250 195 L 510 195 L 510 100"
                fill="none"
                stroke={isClosed ? '#0284C7' : '#94A3B8'}
                strokeWidth={4}
                strokeLinejoin="round"
              />
            )}

            {/* Animated charge flow dots on bottom & side loop */}
            {isClosed && (
              <g>
                <path
                  d="M 110 100 L 110 310 L 650 310 L 650 100 L 110 100"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth={5}
                  strokeDasharray="6 26"
                  strokeDashoffset={-phase}
                  strokeLinecap="round"
                />
                {mode === 'parallel' && (
                  <path
                    d="M 250 100 L 250 195 L 510 195 L 510 100"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth={4}
                    strokeDasharray="5 24"
                    strokeDashoffset={-phase * 0.7}
                    strokeLinecap="round"
                  />
                )}
              </g>
            )}

            {/* Battery Source (Left vertical wire) */}
            <g transform="translate(110, 205)">
              <rect x="-32" y="-34" width="64" height="68" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
              <line x1="-18" y1="-10" x2="18" y2="-10" stroke="#0F172A" strokeWidth="4" />
              <line x1="-10" y1="8" x2="10" y2="8" stroke="#0F172A" strokeWidth="2.5" />
              <text x="24" y="-14" className="fill-red-600 text-[13px] font-bold">+</text>
              <text x="24" y="16" className="fill-slate-600 text-[13px] font-bold">−</text>
              <text x="-44" y="5" textAnchor="end" className="fill-slate-800 text-[12px] font-mono font-semibold">
                {voltage} V
              </text>
            </g>

            {/* Ammeter (Bottom wire) */}
            <g transform="translate(380, 310)">
              <circle cx="0" cy="0" r="28" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
              <text x="0" y="-4" textAnchor="middle" className="fill-slate-900 text-[14px] font-bold">
                A
              </text>
              <text x="0" y="13" textAnchor="middle" className="fill-sky-700 text-[11px] font-mono font-semibold tabular-nums">
                {totalCurrent.toFixed(2)} A
              </text>
              <text x="0" y="46" textAnchor="middle" className="fill-slate-600 text-[12px] font-medium">
                Ampe kế (Đo cường độ dòng điện)
              </text>
            </g>

            {/* Interactive Switch K (Right side) */}
            <g
              transform="translate(650, 205)"
              onClick={() => setIsClosed((c) => !c)}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label="Đóng hoặc mở công tắc K"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsClosed((c) => !c);
                }
              }}
            >
              <rect x="-26" y="-42" width="52" height="84" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
              <circle cx="0" cy="-22" r="5" fill="#0F172A" />
              <circle cx="0" cy="22" r="5" fill="#0F172A" />
              <line
                x1="0"
                y1="22"
                x2={isClosed ? 0 : -22}
                y2={isClosed ? -22 : -14}
                stroke={isClosed ? '#059669' : '#DC2626'}
                strokeWidth="4"
                strokeLinecap="round"
              />
              <text x="36" y="4" className="fill-slate-800 text-[12px] font-semibold">
                Công tắc K ({isClosed ? 'Đóng' : 'Mở'})
              </text>
            </g>

            {/* Top Wire Bulbs depending on topology */}
            {mode === 'single' && (
              <>
                <line x1="340" y1="100" x2="420" y2="100" stroke={isClosed ? '#0284C7' : '#94A3B8'} strokeWidth={4} />
                {renderBulb(380, 100, `Đèn Đ₁ (${bulbResistance} Ω)`)}
              </>
            )}

            {mode === 'series' && (
              <>
                <line x1="300" y1="100" x2="460" y2="100" stroke={isClosed ? '#0284C7' : '#94A3B8'} strokeWidth={4} />
                {renderBulb(315, 100, `Đèn Đ₁ (${bulbResistance} Ω)`)}
                {renderBulb(445, 100, `Đèn Đ₂ (${bulbResistance} Ω)`)}
              </>
            )}

            {mode === 'parallel' && (
              <>
                <line x1="340" y1="100" x2="420" y2="100" stroke={isClosed ? '#0284C7' : '#94A3B8'} strokeWidth={4} />
                {renderBulb(380, 100, `Đèn Đ₁ (${bulbResistance} Ω)`)}
                {renderBulb(380, 195, `Đèn Đ₂ (${bulbResistance} Ω)`)}
              </>
            )}
          </svg>
        </div>

        {/* Circuit Topology Selector */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMode('single')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              mode === 'single'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            1 Bóng đèn đơn
          </button>
          <button
            type="button"
            onClick={() => setMode('series')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              mode === 'series'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            2 Đèn mắc nối tiếp
          </button>
          <button
            type="button"
            onClick={() => setMode('parallel')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              mode === 'parallel'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            2 Đèn mắc song song
          </button>
        </div>
      </div>

      {/* Right Control & Formula Deck */}
      <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div>
          <p className="text-xs font-medium text-amber-700 mb-1">
            Trạng thái mạch điện
          </p>
          <p
            className={`text-sm font-semibold ${
              !isClosed
                ? 'text-slate-700'
                : isOverloaded
                ? 'text-red-600'
                : 'text-emerald-700'
            }`}
          >
            {!isClosed
              ? '○ MẠCH HỞ — Không có dòng điện chạy qua'
              : isOverloaded
              ? '▲ CÔNG SUẤT CAO — Đèn sáng rất mạnh, dễ đứt dây tóc'
              : '● MẠCH KÍN — Dòng điện ổn định, đèn phát sáng'}
          </p>
          <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
            {mode === 'single'
              ? 'Dòng điện chạy qua 1 bóng đèn duy nhất với cường độ I = U / R.'
              : mode === 'series'
              ? 'Mắc nối tiếp làm điện trở tương đương tăng gấp đôi (R_tđ = 2R), nên cường độ dòng điện giảm một nửa và hai đèn sáng yếu hơn.'
              : 'Mắc song song giữ nguyên hiệu điện thế U trên mỗi nhánh (R_tđ = R/2), nên mỗi đèn sáng rõ như mạch 1 đèn.'}
          </p>
        </div>

        {/* Sliders */}
        <div className="space-y-4 pt-4 border-t border-slate-100">
          <div>
            <div className="flex items-center justify-between text-xs font-medium mb-1.5">
              <label htmlFor="voltage-slider" className="text-slate-700">
                Hiệu điện thế nguồn (U)
              </label>
              <span className="font-mono text-slate-900 tabular-nums">{voltage} V</span>
            </div>
            <input
              id="voltage-slider"
              type="range"
              min={1}
              max={24}
              value={voltage}
              onChange={(e) => setVoltage(Number(e.target.value))}
              className="w-full science-slider"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-medium mb-1.5">
              <label htmlFor="resistance-slider" className="text-slate-700">
                Điện trở mỗi bóng đèn (R)
              </label>
              <span className="font-mono text-slate-900 tabular-nums">{bulbResistance} Ω</span>
            </div>
            <input
              id="resistance-slider"
              type="range"
              min={2}
              max={12}
              value={bulbResistance}
              onChange={(e) => setBulbResistance(Number(e.target.value))}
              className="w-full science-slider"
            />
          </div>
        </div>

        {/* Formula & Tabular Measurements */}
        <div className="pt-4 border-t border-slate-100 space-y-3">
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 font-mono text-xs text-slate-800">
            I = U / R_tđ = {voltage} / {equivalentR.toFixed(1)} ={' '}
            <span className="font-semibold text-sky-700">
              {isClosed ? `${totalCurrent.toFixed(2)} A` : '0.00 A (Mạch hở)'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <p className="text-xs text-slate-500">Điện trở tương đương</p>
              <p className="font-mono text-base font-semibold text-slate-900 tabular-nums mt-0.5">
                {equivalentR.toFixed(1)} Ω
              </p>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <p className="text-xs text-slate-500">Công suất 1 đèn</p>
              <p className="font-mono text-base font-semibold text-amber-700 tabular-nums mt-0.5">
                {bulbPower.toFixed(1)} W
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
