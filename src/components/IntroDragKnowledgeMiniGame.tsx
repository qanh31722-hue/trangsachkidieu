import React, { useRef, useState } from 'react';
import { RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { playErrorTapSound, playMailboxClickSound, playSuccessChimeSound } from '../utils/soundEffects';
import { triggerAppScreenShake } from '../utils/screenShake';

interface IntroDragKnowledgeMiniGameProps {
  onWishUnlocked: () => void;
  onSkip?: () => void;
  compactTopBarOffset?: boolean;
  onReplay?: () => void;
}

interface DraggableFormula {
  id: string;
  label: string;
  homeX: number; // percent 0..100
  homeY: number; // percent 0..100
}

const INITIAL_FORMULAS: DraggableFormula[] = [
  { id: 'fma', label: 'F = m·a', homeX: 28, homeY: 36 },
  { id: 'sodo', label: 'Sơ đồ?', homeX: 24, homeY: 51 },
  { id: 'h2o', label: 'H₂O', homeX: 42, homeY: 49 },
  { id: 'o2', label: 'O₂↑', homeX: 49, homeY: 26 },
  { id: 'co2', label: 'CO₂ + H₂O', homeX: 73, homeY: 25 },
  { id: 'iur', label: 'I = U / R', homeX: 77, homeY: 39 },
];

// Boy's head position in pixel_night_study_desk_1795677933340.jpg (16:9)
const BOY_HEAD_X = 61;
const BOY_HEAD_Y = 51;

const BOUNCE_MESSAGES = [
  'Boing! Công thức bật ngược ra ngoài — đầu rối quá!',
  'Trượt rồi! Kiến thức tự động né khỏi đầu cậu bé!',
  'Quá tải chữ nghĩa! Không thể nhồi nhét vào đầu được!',
  'Bay loạn xạ rồi! Đọc vẹt kiểu này không vào nổi đâu!',
];

export const IntroDragKnowledgeMiniGame: React.FC<IntroDragKnowledgeMiniGameProps> = ({
  onWishUnlocked,
  onSkip,
  compactTopBarOffset = false,
  onReplay,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>(() =>
    Object.fromEntries(INITIAL_FORMULAS.map((f) => [f.id, { x: f.homeX, y: f.homeY }]))
  );
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState<string>(
    'Dùng chuột kéo một công thức bất kỳ thả vào vòng tròn trên đầu cậu bé!'
  );
  const [headBounceTick, setHeadBounceTick] = useState(0);
  const [bouncedChipId, setBouncedChipId] = useState<string | null>(null);
  const bounceLockRef = useRef(false);

  const failedOut = attempts >= 3;

  const triggerBounceFail = (chipId: string, curX: number, curY: number) => {
    if (bounceLockRef.current) return;
    bounceLockRef.current = true;

    const formula = INITIAL_FORMULAS.find((f) => f.id === chipId);
    // Compute vector away from boy's head so it visually rebounds across the room
    const dx = curX - BOY_HEAD_X;
    const dy = curY - BOY_HEAD_Y;
    const mag = Math.hypot(dx, dy) || 1;
    const ux = dx / mag;
    const uy = dy / mag;

    const reboundX = Math.max(
      14,
      Math.min(86, (formula ? formula.homeX : 35) + ux * 10)
    );
    const reboundY = Math.max(
      24,
      Math.min(62, (formula ? formula.homeY : 38) + uy * 8)
    );

    setDraggingId(null);
    setBouncedChipId(chipId);
    setHeadBounceTick((n) => n + 1);
    setPositions((prev) => ({
      ...prev,
      [chipId]: { x: reboundX, y: reboundY },
    }));

    playErrorTapSound();
    triggerAppScreenShake('error');

    setAttempts((prev) => {
      const next = prev + 1;
      setFeedback(BOUNCE_MESSAGES[(next - 1) % BOUNCE_MESSAGES.length]);
      return next;
    });

    window.setTimeout(() => {
      setBouncedChipId(null);
      bounceLockRef.current = false;
    }, 380);
  };

  const getStagePercentCoords = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return null;
    const x = Math.max(8, Math.min(92, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(18, Math.min(72, ((clientY - rect.top) / rect.height) * 100));
    return { x, y };
  };

  const handlePointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    chipId: string
  ) => {
    if (failedOut || bounceLockRef.current) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDraggingId(chipId);
    playMailboxClickSound();
  };

  const handlePointerMove = (
    e: React.PointerEvent<HTMLButtonElement>,
    chipId: string
  ) => {
    if (draggingId !== chipId || failedOut || bounceLockRef.current) return;
    const coords = getStagePercentCoords(e.clientX, e.clientY);
    if (!coords) return;

    // Check distance to boy's head drop zone (accounting roughly for 16:9 aspect ratio)
    const dist = Math.hypot(coords.x - BOY_HEAD_X, (coords.y - BOY_HEAD_Y) * 0.72);
    if (dist < 10.5) {
      triggerBounceFail(chipId, coords.x, coords.y);
      return;
    }

    setPositions((prev) => ({
      ...prev,
      [chipId]: coords,
    }));
  };

  const handlePointerUp = (
    e: React.PointerEvent<HTMLButtonElement>,
    chipId: string
  ) => {
    if (draggingId !== chipId) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if capture was already lost
    }
    const coords = getStagePercentCoords(e.clientX, e.clientY);
    setDraggingId(null);
    if (!coords || failedOut || bounceLockRef.current) return;

    const dist = Math.hypot(coords.x - BOY_HEAD_X, (coords.y - BOY_HEAD_Y) * 0.72);
    if (dist < 16) {
      triggerBounceFail(chipId, coords.x, coords.y);
    }
  };

  const handleRetryMiniGame = () => {
    setPositions(
      Object.fromEntries(INITIAL_FORMULAS.map((f) => [f.id, { x: f.homeX, y: f.homeY }]))
    );
    setAttempts(0);
    setBouncedChipId(null);
    setFeedback('Kéo công thức thả vào đầu cậu bé xem lần này có vào nổi không!');
    playMailboxClickSound();
    onReplay?.();
  };

  return (
    <div
      ref={stageRef}
      className="absolute inset-0 z-30 select-none overflow-hidden"
    >
      {/* Top Compact Instruction Banner */}
      <div
        className={`absolute inset-x-3 ${
          compactTopBarOffset ? 'top-[12%] sm:top-[13%]' : 'top-3'
        } flex justify-center pointer-events-none`}
      >
        <div className="pointer-events-auto flex flex-wrap items-center justify-between gap-2.5 w-full max-w-2xl rounded-xl bg-slate-950/90 border border-sky-400/80 px-3.5 py-2 shadow-xl backdrop-blur-xs text-slate-100">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono font-bold text-amber-300">
              <span>MINI-GAME · KÉO KIẾN THỨC VÀO ĐẦU CẬU BÉ</span>
              <span className="text-sky-300 tabular-nums">
                · Thử nạp: {Math.min(attempts, 3)} / 3
              </span>
            </div>
            <p className="text-xs text-slate-100 mt-0.5 truncate sm:whitespace-normal">
              {feedback}
            </p>
          </div>
          {onSkip && !failedOut && (
            <button
              type="button"
              onClick={onSkip}
              className="px-2.5 py-1 text-[11px] font-medium rounded-lg border border-slate-600 text-slate-300 hover:bg-slate-800 cursor-pointer whitespace-nowrap shrink-0"
            >
              Bỏ qua
            </button>
          )}
        </div>
      </div>

      {/* Boy's Head Drop Zone Target */}
      <div
        key={headBounceTick}
        style={{ left: `${BOY_HEAD_X}%`, top: `${BOY_HEAD_Y}%` }}
        className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-transform duration-150 ${
          bouncedChipId ? 'scale-110' : 'scale-100'
        }`}
      >
        <div
          className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-dashed flex items-center justify-center shadow-lg ${
            bouncedChipId
              ? 'border-rose-400 bg-rose-500/25'
              : draggingId
              ? 'border-amber-300 bg-amber-400/20'
              : 'border-sky-300/90 bg-sky-500/15'
          }`}
        >
          <span
            className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold whitespace-nowrap ${
              bouncedChipId
                ? 'bg-rose-600 text-white'
                : 'bg-slate-950/90 text-sky-200 border border-sky-400/70'
            }`}
          >
            {bouncedChipId ? 'BẬT RA!' : 'Đầu cậu bé'}
          </span>
        </div>
      </div>

      {/* Draggable Floating Formulas */}
      {!failedOut &&
        INITIAL_FORMULAS.map((chip) => {
          const pos = positions[chip.id] || { x: chip.homeX, y: chip.homeY };
          const isDragging = draggingId === chip.id;
          const isBounced = bouncedChipId === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              onPointerDown={(e) => handlePointerDown(e, chip.id)}
              onPointerMove={(e) => handlePointerMove(e, chip.id)}
              onPointerUp={(e) => handlePointerUp(e, chip.id)}
              onPointerCancel={() => setDraggingId(null)}
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 touch-none px-3 py-1.5 font-mono text-xs sm:text-sm font-bold rounded border-2 shadow-lg whitespace-nowrap ${
                isDragging
                  ? 'z-40 scale-110 bg-slate-900 text-amber-200 border-amber-300 cursor-grabbing ring-2 ring-amber-400/50'
                  : isBounced
                  ? 'z-30 bg-rose-950 text-rose-200 border-rose-400 transition-all duration-300 ease-out cursor-grab'
                  : 'z-20 bg-slate-950/92 text-amber-300 border-sky-400 hover:border-amber-300 hover:scale-105 transition-all duration-200 cursor-grab'
              }`}
            >
              {chip.label}
            </button>
          );
        })}

      {/* Rigged Failure Result -> Triggers Boy's Wish */}
      {failedOut && (
        <div className="absolute inset-0 z-40 bg-slate-950/70 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-xl bg-slate-950/95 border-2 border-rose-400 p-4 sm:p-5 shadow-2xl text-slate-100 space-y-3">
            <div className="flex items-center gap-2 text-rose-300 font-mono text-xs font-bold">
              <XCircle className="w-4 h-4 shrink-0" />
              <span>THẤT BẠI · KHÔNG THỂ NHỒI NHÉT KIẾN THỨC!</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              Dù bạn kéo mãi không vào, những công thức và sơ đồ khô khan vẫn bật ngược ra ngoài. Quá rối trí, cậu bé khẽ thở dài và cất lên điều ước:
            </p>
            <div className="rounded-lg bg-amber-950/50 border border-amber-400/70 px-3.5 py-2.5 text-xs sm:text-sm text-amber-100 leading-relaxed">
              <strong className="text-amber-300">Cậu bé:</strong> &quot;Ôi... sao mà khó hiểu thế này! Giá như có một nơi mà mình có thể tự tay làm thí nghiệm, nhìn thấy các mô hình hoạt động và khám phá mọi thứ thay vì chỉ đọc sách thì tốt biết mấy...&quot;
            </div>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  playSuccessChimeSound();
                  triggerAppScreenShake('celebrate');
                  onWishUnlocked();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4" />
                <span>Thực hiện điều ước &amp; Tiếp tục</span>
              </button>
              <button
                type="button"
                onClick={handleRetryMiniGame}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-600 text-slate-300 hover:bg-slate-800 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Thử kéo lại</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
