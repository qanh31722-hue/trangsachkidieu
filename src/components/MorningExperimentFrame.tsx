import React, { useEffect, useState } from 'react';
import { CheckCircle2, Droplets, RotateCw, Sparkles } from 'lucide-react';

interface MorningExperimentFrameProps {
  questionId: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  stepNumber: number;
  totalSteps: number;
  solved: boolean;
  reactionTrigger: number;
  wrongAttemptTick: number;
  onReplayReaction?: () => void;
  fillHeight?: boolean;
  variant?: 'default' | 'rpg-parchment';
}

type ReactionPhase = 'idle' | 'dropping' | 'fizzing' | 'complete';

const KETTLE_BUBBLES_LG = [
  { cx: 645, cy: 695, r: 10, delay: '0s', dur: '0.95s' },
  { cx: 685, cy: 705, r: 8, delay: '0.14s', dur: '1.1s' },
  { cx: 725, cy: 690, r: 13, delay: '0.07s', dur: '0.9s' },
  { cx: 765, cy: 710, r: 9, delay: '0.26s', dur: '1.05s' },
  { cx: 805, cy: 688, r: 14, delay: '0.04s', dur: '0.88s' },
  { cx: 845, cy: 702, r: 8.5, delay: '0.34s', dur: '1.15s' },
  { cx: 885, cy: 694, r: 12, delay: '0.18s', dur: '0.95s' },
  { cx: 925, cy: 706, r: 9.5, delay: '0.41s', dur: '1.05s' },
  { cx: 965, cy: 695, r: 11, delay: '0.22s', dur: '0.98s' },
  { cx: 1002, cy: 700, r: 8.5, delay: '0.32s', dur: '1.08s' },
  { cx: 705, cy: 675, r: 7.5, delay: '0.5s', dur: '1.2s' },
  { cx: 825, cy: 670, r: 10.5, delay: '0.56s', dur: '1.0s' },
  { cx: 945, cy: 678, r: 8, delay: '0.62s', dur: '1.12s' },
];

const METAL_BUBBLES_LG = [
  { cx: 695, cy: 560, r: 10, delay: '0s' },
  { cx: 740, cy: 575, r: 12, delay: '0.18s' },
  { cx: 785, cy: 550, r: 9, delay: '0.32s' },
  { cx: 830, cy: 568, r: 13, delay: '0.12s' },
  { cx: 875, cy: 555, r: 10, delay: '0.44s' },
  { cx: 915, cy: 572, r: 9, delay: '0.26s' },
];

const DILUTE_SWIRL_BUBBLES_LG = [
  { cx: 1290, cy: 740, r: 9, delay: '0s' },
  { cx: 1335, cy: 755, r: 11, delay: '0.22s' },
  { cx: 1375, cy: 735, r: 8, delay: '0.38s' },
  { cx: 1315, cy: 720, r: 10, delay: '0.15s' },
];

export const MorningExperimentFrame: React.FC<MorningExperimentFrameProps> = ({
  questionId,
  title,
  imageSrc,
  imageAlt,
  stepNumber,
  totalSteps,
  solved,
  reactionTrigger,
  wrongAttemptTick,
  onReplayReaction,
  fillHeight = true,
}) => {
  const [phase, setPhase] = useState<ReactionPhase>(solved ? 'complete' : 'idle');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [imageSrc]);

  useEffect(() => {
    if (!solved) {
      setPhase('idle');
      return;
    }

    setPhase('dropping');
    const t1 = window.setTimeout(() => setPhase('fizzing'), 550);
    const t2 = window.setTimeout(() => setPhase('complete'), 2650);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [solved, reactionTrigger, questionId]);

  const isDropping = phase === 'dropping';
  const isFizzing = phase === 'fizzing';
  const isComplete = phase === 'complete';
  const isReacting = isDropping || isFizzing;
  const isMt4 = questionId === 'mt-4';

  const getFooterMessage = (): string => {
    if (questionId === 'mt-1') {
      if (!solved) {
        return wrongAttemptTick > 0
          ? 'Chưa xảy ra phản ứng · Chọn đáp án đúng để nhỏ giấm ăn vào ấm!'
          : 'Quan sát: Đáy ấm đang bám lớp cặn trắng CaCO₃ dày';
      }
      if (isDropping) return 'Đang nhỏ axit axetic (giấm ăn) vào trong ấm đun...';
      if (isFizzing) return 'Đang sủi bọt khí CO₂↑ · Lớp cặn trắng đang tan dần!';
      return 'Cặn trắng đã tan hoàn toàn · Đáy ấm sáng bóng sạch sẽ!';
    }
    if (questionId === 'mt-2') {
      if (!solved) {
        return wrongAttemptTick > 0
          ? 'Giấy quỳ chưa đổi màu · Hãy chọn hiện tượng đúng!'
          : 'Quan sát: Dải giấy quỳ tím đặt trên đĩa sứ cùng nước cốt chanh';
      }
      if (isDropping) return 'Đang nhỏ giọt nước cốt chanh lên dải giấy quỳ tím...';
      return 'Giấy quỳ tím đã chuyển sang màu đỏ rõ rệt!';
    }
    if (questionId === 'mt-3') {
      if (!solved) {
        return wrongAttemptTick > 0
          ? 'Chưa mô phỏng phản ứng · Hãy chọn đáp án đúng!'
          : 'Quan sát: Đồ vật kim loại tiếp xúc với axit mạnh';
      }
      if (isDropping) return 'Đang nhỏ axit mạnh lên đồ vật kim loại...';
      if (isFizzing) return 'Đang sủi bọt khí H₂↑ và ăn mòn bề mặt kim loại!';
      return 'Kim loại bị ăn mòn & giải phóng khí H₂↑!';
    }
    if (!solved) {
      return wrongAttemptTick > 0
        ? 'Hãy chọn thao tác pha loãng an toàn để bắt đầu thí nghiệm!'
        : 'Quan sát: Cốc nước lớn có đũa thủy tinh & cốc axit đậm đặc';
    }
    if (isDropping || isFizzing) return 'Đang rót từ từ axit vào nước dọc đũa thủy tinh và khuấy đều...';
    return 'Pha loãng thành công an toàn · Nhiệt lượng phân tán đều!';
  };

  return (
    <div
      className={`rounded-xl overflow-hidden border border-slate-200 bg-slate-900 shadow-sm flex flex-col ${
        fillHeight ? 'h-full' : ''
      }`}
    >
      {/* Standard 16:9 Normal Picture Frame matching the app's original frames */}
      <div className="relative w-full aspect-video flex-1 min-h-[240px] sm:min-h-[280px] overflow-hidden select-none bg-slate-900">
        {!imgError ? (
          <img
            src={imageSrc}
            alt={imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={`w-full h-full object-cover block ${
              isMt4 ? 'object-right' : 'object-center'
            }`}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-200 text-sm px-6 text-center">
            {imageAlt}
          </div>
        )}

        {/* Interactive Chemistry Reaction Overlay aligned to 1600x900 16:9 pixels */}
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio={isMt4 ? 'xMaxYMid slice' : 'xMidYMid slice'}
          className="pointer-events-none absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="kettleCleanWater1600" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.78" />
            </linearGradient>
            <linearGradient id="kettleCleanSteel1600" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#64748b" />
              <stop offset="32%" stopColor="#e2e8f0" />
              <stop offset="68%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
          </defs>

          {/* MT-1: Kettle white limescale -> acid drops -> CO2↑ fizz -> clean kettle floor */}
          {questionId === 'mt-1' && (
            <g>
              {/* Clean gleaming interior revealed when limescale dissolves */}
              <g
                style={{
                  transition: 'opacity 1.5s ease-out',
                  opacity: isComplete ? 0.96 : isFizzing ? 0.65 : 0,
                }}
              >
                <path
                  d="M 594 610 Q 825 628 1054 606 L 1054 740 Q 825 790 594 740 Z"
                  fill="url(#kettleCleanWater1600)"
                />
                <path
                  d="M 596 718 Q 825 758 1052 715 L 1050 744 Q 825 786 598 744 Z"
                  fill="url(#kettleCleanSteel1600)"
                  stroke="#1e293b"
                  strokeWidth="4"
                />
                <path
                  d="M 655 734 Q 765 752 870 746"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="5"
                  strokeLinecap="round"
                  opacity="0.85"
                />
              </g>

              {/* Chalk-white Limescale Crust before reaction (dissolves on right answer B) */}
              <g
                style={{
                  transformOrigin: '824px 742px',
                  transition: 'opacity 1.65s ease-out, transform 1.65s ease-out',
                  opacity: isComplete ? 0 : isFizzing ? 0.16 : 0.92,
                  transform: isComplete
                    ? 'scaleY(0.02) scaleX(0.76)'
                    : isFizzing
                    ? 'scaleY(0.28) scaleX(0.9)'
                    : 'scaleY(1) scaleX(1)',
                }}
              >
                <path
                  d="M 596 732 Q 618 656 664 672 Q 704 634 756 664 Q 810 622 864 662 Q 920 626 972 664 Q 1018 646 1052 726 L 1050 748 Q 825 788 598 748 Z"
                  fill="#fefce8"
                  stroke="#475569"
                  strokeWidth="4"
                />
              </g>

              {/* Falling Golden Acid Droplets when right answer B clicked */}
              {isReacting && (
                <g>
                  {[0, 0.24, 0.48].map((delay, idx) => (
                    <g
                      key={idx}
                      className="animate-acid-drop-lg"
                      style={{ animationDelay: `${delay}s` }}
                    >
                      <path
                        d="M 1018 332 C 1000 362 1000 390 1018 395 C 1036 390 1036 362 1018 332 Z"
                        fill="#fbbf24"
                        stroke="#92400e"
                        strokeWidth="3.5"
                      />
                    </g>
                  ))}
                  <ellipse
                    cx="990"
                    cy="472"
                    rx="55"
                    ry="12"
                    fill="none"
                    stroke="#fbbf24"
                    strokeWidth="5"
                    className="animate-acid-ripple"
                  />
                </g>
              )}

              {/* Fizzing CO2 Bubbles rising inside kettle */}
              {isFizzing && (
                <g>
                  {KETTLE_BUBBLES_LG.map((b, idx) => (
                    <circle
                      key={idx}
                      cx={b.cx}
                      cy={b.cy}
                      r={b.r}
                      fill="#ffffff"
                      fillOpacity="0.92"
                      stroke="#0284c7"
                      strokeWidth="3"
                      className="animate-kettle-fizz-lg"
                      style={{
                        animationDelay: b.delay,
                        animationDuration: b.dur,
                      }}
                    />
                  ))}
                  <g className="animate-kettle-fizz-lg" style={{ animationDelay: '0.08s' }}>
                    <rect x="655" y="540" width="112" height="46" rx="10" fill="#0284c7" stroke="#ffffff" strokeWidth="3" />
                    <text
                      x="711"
                      y="571"
                      textAnchor="middle"
                      fontSize="24"
                      fontWeight="800"
                      fill="#ffffff"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      CO₂↑
                    </text>
                  </g>
                  <g className="animate-kettle-fizz-lg" style={{ animationDelay: '0.42s' }}>
                    <rect x="860" y="520" width="112" height="46" rx="10" fill="#0284c7" stroke="#ffffff" strokeWidth="3" />
                    <text
                      x="916"
                      y="551"
                      textAnchor="middle"
                      fontSize="24"
                      fontWeight="800"
                      fill="#ffffff"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      CO₂↑
                    </text>
                  </g>
                </g>
              )}

              {/* Clean Kettle Sparkles & Badge after Limescale Disappears */}
              {isComplete && (
                <g>
                  {[
                    { x: 675, y: 718 },
                    { x: 825, y: 734 },
                    { x: 970, y: 718 },
                    { x: 750, y: 690 },
                  ].map((s, idx) => (
                    <g key={idx} transform={`translate(${s.x}, ${s.y})`}>
                      <path
                        d="M 0 -20 L 5.5 -5.5 L 20 0 L 5.5 5.5 L 0 20 L -5.5 5.5 L -20 0 L -5.5 -5.5 Z"
                        fill="#34d399"
                        stroke="#064e3b"
                        strokeWidth="2.5"
                      />
                    </g>
                  ))}
                  <rect
                    x="530"
                    y="756"
                    width="540"
                    height="58"
                    rx="12"
                    fill="#ecfdf5"
                    fillOpacity="0.97"
                    stroke="#059669"
                    strokeWidth="4"
                  />
                  <text
                    x="800"
                    y="793"
                    textAnchor="middle"
                    fontSize="24"
                    fontWeight="800"
                    fill="#065f46"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Đáy ấm sạch bóng cặn trắng!
                  </text>
                </g>
              )}
            </g>
          )}

          {/* MT-2: Purple Litmus Strip -> Lemon Drops -> Turns RED */}
          {questionId === 'mt-2' && (
            <g>
              {!isFizzing && !isComplete && (
                <path
                  d="M 920 634 L 968 625 L 1088 586 L 1076 668 L 930 676 Z"
                  fill="#8b5cf6"
                  stroke="#5b21b6"
                  strokeWidth="3"
                  opacity="0.96"
                />
              )}
              <g
                style={{
                  transition: 'opacity 1s ease-out, transform 1s ease-out',
                  transformOrigin: '800px 652px',
                  opacity: isFizzing || isComplete ? 0.96 : 0,
                  transform: isFizzing || isComplete ? 'scaleX(1)' : 'scaleX(0.2)',
                }}
              >
                <path
                  d="M 564 636 L 952 634 L 1088 586 L 1076 668 L 936 678 L 558 678 Z"
                  fill="#dc2626"
                  stroke="#7f1d1d"
                  strokeWidth="3"
                />
              </g>
              {isReacting && (
                <g>
                  {[0, 0.28].map((delay, idx) => (
                    <g
                      key={idx}
                      className="animate-acid-drop-lg"
                      style={{ animationDelay: `${delay}s` }}
                    >
                      <path
                        d="M 596 472 C 580 500 580 524 596 528 C 612 524 612 500 596 472 Z"
                        fill="#facc15"
                        stroke="#a16207"
                        strokeWidth="3"
                      />
                    </g>
                  ))}
                </g>
              )}
              {isComplete && (
                <g>
                  <rect
                    x="530"
                    y="756"
                    width="540"
                    height="56"
                    rx="12"
                    fill="#fef2f2"
                    fillOpacity="0.97"
                    stroke="#dc2626"
                    strokeWidth="4"
                  />
                  <text
                    x="800"
                    y="792"
                    textAnchor="middle"
                    fontSize="24"
                    fontWeight="800"
                    fill="#991b1b"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Giấy quỳ tím chuyển sang màu ĐỎ!
                  </text>
                </g>
              )}
            </g>
          )}

          {/* MT-3: Strong Acid + Metal -> Corrosion & H2↑ */}
          {questionId === 'mt-3' && (
            <g>
              {isReacting && (
                <g>
                  {[0, 0.28].map((delay, idx) => (
                    <g
                      key={idx}
                      className="animate-acid-drop-lg"
                      style={{ animationDelay: `${delay}s` }}
                    >
                      <path
                        d="M 790 135 C 774 162 774 188 790 192 C 806 188 806 162 790 135 Z"
                        fill="#ef4444"
                        stroke="#7f1d1d"
                        strokeWidth="3"
                      />
                    </g>
                  ))}
                </g>
              )}
              {isFizzing && (
                <g>
                  {METAL_BUBBLES_LG.map((b, idx) => (
                    <circle
                      key={idx}
                      cx={b.cx}
                      cy={b.cy}
                      r={b.r}
                      fill="#ffffff"
                      fillOpacity="0.92"
                      stroke="#dc2626"
                      strokeWidth="3"
                      className="animate-kettle-fizz-lg"
                      style={{ animationDelay: b.delay }}
                    />
                  ))}
                  <g className="animate-kettle-fizz-lg" style={{ animationDelay: '0.15s' }}>
                    <rect x="742" y="340" width="112" height="46" rx="10" fill="#dc2626" stroke="#ffffff" strokeWidth="3" />
                    <text
                      x="798"
                      y="371"
                      textAnchor="middle"
                      fontSize="24"
                      fontWeight="800"
                      fill="#ffffff"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      H₂↑
                    </text>
                  </g>
                </g>
              )}
              {isComplete && (
                <g>
                  <rect
                    x="515"
                    y="756"
                    width="570"
                    height="56"
                    rx="12"
                    fill="#fef2f2"
                    fillOpacity="0.97"
                    stroke="#dc2626"
                    strokeWidth="4"
                  />
                  <text
                    x="800"
                    y="792"
                    textAnchor="middle"
                    fontSize="23"
                    fontWeight="800"
                    fill="#991b1b"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Kim loại bị ăn mòn &amp; giải phóng khí H₂↑
                  </text>
                </g>
              )}
            </g>
          )}

          {/* MT-4: Safe Acid Dilution */}
          {questionId === 'mt-4' && (
            <g>
              {(isReacting || isComplete) && (
                <g>
                  <line
                    x1="1216"
                    y1="440"
                    x2="1308"
                    y2="680"
                    stroke="#fbbf24"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray="16 12"
                    opacity="0.9"
                    className={isReacting ? 'animate-pulse' : ''}
                  />
                  {isReacting &&
                    DILUTE_SWIRL_BUBBLES_LG.map((b, idx) => (
                      <circle
                        key={idx}
                        cx={b.cx}
                        cy={b.cy}
                        r={b.r}
                        fill="#fef08a"
                        stroke="#0284c7"
                        strokeWidth="2.5"
                        className="animate-kettle-fizz-lg"
                        style={{ animationDelay: b.delay }}
                      />
                    ))}
                </g>
              )}
              {isComplete && (
                <g>
                  <rect
                    x="990"
                    y="768"
                    width="480"
                    height="56"
                    rx="12"
                    fill="#ecfdf5"
                    fillOpacity="0.97"
                    stroke="#059669"
                    strokeWidth="4"
                  />
                  <text
                    x="1230"
                    y="804"
                    textAnchor="middle"
                    fontSize="23"
                    fontWeight="800"
                    fill="#065f46"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Rót từ từ axit vào nước · An toàn!
                  </text>
                </g>
              )}
            </g>
          )}
        </svg>

        {/* Top-left crisp step indicator */}
        <div className="pointer-events-none absolute left-3 top-3 px-2.5 py-1 rounded-md bg-white/95 border border-slate-200 text-[11px] font-semibold text-slate-700 shadow-sm flex items-center gap-1.5">
          <Droplets className="w-3.5 h-3.5 text-sky-600" />
          <span>{title}</span>
        </div>

        {/* Replay Reaction Button when solved */}
        {solved && onReplayReaction && (
          <button
            type="button"
            onClick={onReplayReaction}
            className="absolute right-3 top-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/95 hover:bg-slate-50 border border-slate-200 text-[11px] font-semibold text-slate-700 shadow-sm cursor-pointer transition-colors"
          >
            <RotateCw className="w-3 h-3 text-emerald-600" />
            <span>Xem lại phản ứng</span>
          </button>
        )}
      </div>

      {/* Live Experiment Status Footer */}
      <div
        className={`px-4 py-2.5 flex items-center justify-between gap-2 text-xs border-t transition-colors ${
          solved
            ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
            : wrongAttemptTick > 0
            ? 'bg-amber-50 text-amber-900 border-amber-200'
            : 'bg-sky-50 text-sky-900 border-sky-200'
        }`}
      >
        <span className="font-medium flex items-center gap-1.5 min-w-0 truncate">
          {solved ? (
            isComplete ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse shrink-0" />
            )
          ) : null}
          <span className="truncate">{getFooterMessage()}</span>
        </span>
        <span
          className={`font-mono font-semibold tabular-nums shrink-0 ${
            solved ? 'text-emerald-700' : 'text-sky-700'
          }`}
        >
          {stepNumber}/{totalSteps}
        </span>
      </div>
    </div>
  );
};
