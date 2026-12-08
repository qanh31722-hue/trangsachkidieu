import React from 'react';
import { Music, VolumeX } from 'lucide-react';

interface HeaderProps {
  onOpenCover?: () => void;
  onJumpToLab: () => void;
  onJumpToQuiz: () => void;
  bgmEnabled?: boolean;
  onToggleBgm?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenCover,
  onJumpToLab,
  onJumpToQuiz,
  bgmEnabled = true,
  onToggleBgm,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-sky-200/80">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#cau-chuyen"
          onClick={(e) => {
            if (onOpenCover) {
              e.preventDefault();
              onOpenCover();
            }
          }}
          title={onOpenCover ? 'Về trang bìa mở đầu' : undefined}
          className="font-display text-lg font-bold tracking-tight text-slate-900 hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600 focus-visible:outline-offset-4 rounded"
        >
          Trang Sách Kỳ Diệu
        </a>

        {/* Zone 2: 5 clean single-line text navigation links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <a
            href="#cau-chuyen"
            className="hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-sky-600"
          >
            Câu chuyện
          </a>
          <a
            href="#video-cau-chuyen"
            className="hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-sky-600"
          >
            Xem video
          </a>
          <a
            href="#vuong-quoc-axit"
            className="hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-sky-600"
          >
            Vương Quốc Axit
          </a>
          <a
            href="#phong-thi-nghiem"
            className="hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-sky-600"
          >
            Mô hình trực quan
          </a>
          <a
            href="#bai-kiem-tra"
            onClick={(e) => {
              e.preventDefault();
              onJumpToQuiz();
            }}
            className="hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-sky-600"
          >
            Kiểm tra lại
          </a>
        </nav>

        {/* Zone 3: Background music toggle & primary action */}
        <div className="flex items-center gap-2.5 shrink-0">
          {onOpenCover && (
            <button
              type="button"
              onClick={onOpenCover}
              className="hidden lg:inline-flex items-center px-3 py-2 text-xs sm:text-sm font-medium rounded-lg border border-sky-200 bg-sky-50 text-sky-900 hover:bg-sky-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Trang bìa
            </button>
          )}
          {onToggleBgm && (
            <button
              type="button"
              onClick={onToggleBgm}
              aria-pressed={bgmEnabled}
              aria-label={bgmEnabled ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                bgmEnabled
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                  : 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {bgmEnabled ? (
                <Music className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-500 shrink-0" />
              )}
              <span>{bgmEnabled ? 'Nhạc nền: Bật' : 'Nhạc nền: Tắt'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onJumpToLab}
            className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-600 hover:to-teal-600 active:from-sky-700 active:to-teal-700 shadow-sm rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600 focus-visible:outline-offset-2 cursor-pointer"
          >
            Mở phòng thí nghiệm
          </button>
        </div>
      </div>
    </header>
  );
};
