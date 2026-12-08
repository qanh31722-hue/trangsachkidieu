import React, { useEffect } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Compass,
  Mail,
  MousePointerClick,
  Sparkles,
  X,
} from 'lucide-react';
import { getDisplayPlayerName, getLowerPlayerName } from '../utils/playerName';

interface AcidKingdomTutorialOverlayProps {
  boySpriteUrl: string | null;
  playerName?: string;
  onDismiss: () => void;
}

export const AcidKingdomTutorialOverlay: React.FC<AcidKingdomTutorialOverlayProps> = ({
  boySpriteUrl,
  playerName,
  onDismiss,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onDismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onDismiss]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutorial-overlay-title"
      className="absolute inset-0 z-40 rounded-xl bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 overflow-y-auto"
    >
      <div className="relative w-full max-w-4xl rounded-2xl border-2 border-amber-400/70 bg-slate-900/95 text-white shadow-2xl p-5 sm:p-8 animate-letter-pop my-auto">
        {/* Top Close Button */}
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Đóng hướng dẫn"
          className="absolute right-4 top-4 p-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="pr-10 pb-5 border-b border-slate-800">
          <p className="font-mono text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
            <Compass className="w-4 h-4" />
            <span>HƯỚNG DẪN TÂN THỦ · LẦN ĐẦU VÀO VƯƠNG QUỐC AXIT</span>
          </p>
          <h3
            id="tutorial-overlay-title"
            className="font-display text-2xl sm:text-3xl font-bold text-amber-300 mt-1.5"
          >
            Cách Di Chuyển Nhân Vật & Thu Thập Lá Mật Thư
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Làm theo các mũi tên chỉ hướng dưới đây để điều khiển {getLowerPlayerName(playerName)} khám phá Quán Cà Phê Kỳ Diệu và mở khóa 5 Lá Mật Thư Acid.
          </p>
        </div>

        {/* Visual Directional Arrow Flow */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-11 gap-4 items-center">
          {/* STEP 1: Character Movement */}
          <div className="lg:col-span-5 rounded-xl border border-sky-500/40 bg-slate-950/70 p-4 sm:p-5 space-y-4 relative">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold text-sky-300">
                BƯỚC 1 · DI CHUYỂN NHÂN VẬT
              </span>
              <span className="font-mono text-[11px] text-slate-400">Phím mũi tên / Nhấp chuột</span>
            </div>

            {/* Interactive Directional Pad + Walking Boy Preview */}
            <div className="flex items-center justify-center gap-5 py-2">
              <div className="relative w-16 h-20 flex items-end justify-center shrink-0">
                {boySpriteUrl ? (
                  <img
                    src={boySpriteUrl}
                    alt={`${getDisplayPlayerName(playerName)} đang di chuyển`}
                    className="w-14 h-auto drop-shadow-md animate-char-walk"
                  />
                ) : (
                  <div className="w-12 h-16 rounded-lg bg-sky-500/30 border border-sky-400 animate-char-walk" />
                )}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 w-3 h-3 rounded-full bg-amber-100/80 animate-dust-puff"
                />
              </div>

              {/* 4-Way Directional Arrow Keys */}
              <div className="flex flex-col items-center gap-1.5 select-none">
                <div className="w-9 h-9 rounded-lg bg-sky-600/30 border border-sky-400 flex items-center justify-center text-sky-200 shadow-sm animate-pulse">
                  <ArrowUp className="w-4 h-4" />
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-9 h-9 rounded-lg bg-sky-600/30 border border-sky-400 flex items-center justify-center text-sky-200 shadow-sm">
                    <ArrowLeft className="w-4 h-4" />
                  </div>
                  <div className="w-9 h-9 rounded-lg bg-sky-600/30 border border-sky-400 flex items-center justify-center text-sky-200 shadow-sm">
                    <ArrowDown className="w-4 h-4" />
                  </div>
                  <div className="w-9 h-9 rounded-lg bg-sky-500 border border-white flex items-center justify-center text-white shadow-md animate-bounce">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>

            <ul className="text-xs text-slate-200 space-y-1.5 leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-sky-400 font-bold">→</span>
                <span>
                  Dùng phím mũi tên <strong className="font-mono text-sky-300">↑ ↓ ← →</strong> (hoặc <strong className="font-mono text-sky-300">W A S D</strong>) để điều khiển {getLowerPlayerName(playerName)} di chuyển quanh Nhà Kho.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-sky-400 font-bold">→</span>
                <span>
                  Hoặc nhấn nút <strong>Tiếp tục / Đi theo hướng dẫn ↓</strong> để tự động bước qua các cảnh.
                </span>
              </li>
            </ul>
          </div>

          {/* Connecting Large Directional Arrow */}
          <div className="lg:col-span-1 flex items-center justify-center py-1" aria-hidden="true">
            <div className="hidden lg:flex flex-col items-center gap-1 text-amber-400 animate-pulse">
              <svg width="44" height="32" viewBox="0 0 44 32" fill="none">
                <path
                  d="M2 16H36M36 16L25 5M36 16L25 27"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-mono text-[10px] font-bold text-amber-300">TỚI THƯ</span>
            </div>
            <div className="flex lg:hidden items-center gap-1 text-amber-400 animate-pulse">
              <ArrowDown className="w-6 h-6" />
            </div>
          </div>

          {/* STEP 2: Collect 5 Secret Letters */}
          <div className="lg:col-span-5 rounded-xl border border-amber-400/50 bg-slate-950/70 p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold text-amber-300">
                BƯỚC 2 · THU THẬP 5 LÁ MẬT THƯ
              </span>
              <span className="font-mono text-[11px] text-emerald-300">+30đ / lá</span>
            </div>

            {/* Visual Mailbox -> Infographic Target Diagram with Directional Arrow */}
            <div className="flex items-center justify-center gap-3 py-2">
              <div className="relative px-3.5 py-2.5 rounded-lg bg-amber-400 text-slate-950 font-mono text-xs font-bold border-2 border-white shadow-lg flex items-center gap-1.5">
                <Mail className="w-4 h-4" />
                <span>Mật thư 1</span>
                <span className="absolute -bottom-3 -right-3 text-white drop-shadow animate-bounce">
                  <MousePointerClick className="w-5 h-5 fill-white text-slate-950" />
                </span>
              </div>

              <svg
                width="42"
                height="24"
                viewBox="0 0 42 24"
                fill="none"
                className="text-emerald-400 shrink-0"
                aria-hidden="true"
              >
                <path
                  d="M2 12H36M36 12L28 4M36 12L28 20"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <div className="px-3 py-2 rounded-lg bg-amber-50 text-slate-900 border-2 border-emerald-400 shadow text-left">
                <div className="flex items-center gap-1 font-mono text-[10px] font-bold text-emerald-700">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>BẢNG TRI THỨC</span>
                </div>
                <p className="text-[11px] font-semibold mt-0.5">H⁺ · Quỳ đỏ · PTHH</p>
              </div>
            </div>

            <ul className="text-xs text-slate-200 space-y-1.5 leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-amber-400 font-bold">→</span>
                <span>
                  Bước tới gần hoặc nhấp vào các <strong>Thùng Mật Thư phát sáng (1–5)</strong> trong Nhà Kho.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-400 font-bold">→</span>
                <span>
                  Giải câu đố nhỏ bên phải để mở bảng thông tin Acid & nhận pháo hoa chúc mừng khi đủ 5/5 lá!
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Tip + CTA */}
        <div className="mt-6 pt-5 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-emerald-300">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>
              Mẹo: Sau khi mở hết 5 lá thư, hãy dùng mũi tên tiến ra <strong>Quầy Pha Chế</strong> chọn Giấm ăn giúp Bác Mice!
            </span>
          </div>

          <button
            type="button"
            onClick={onDismiss}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-lg"
          >
            <span>Đã hiểu, bắt đầu phiêu lưu!</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
