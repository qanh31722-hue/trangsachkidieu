import React, { useState } from 'react';
import { BookOpen, Music, Play, RotateCcw, VolumeX } from 'lucide-react';
import { STORY_CHAPTERS } from '../data/storyData';
import {
  hasMeaningfulAdventureProgress,
  hasMeaningfulVideoProgress,
  loadAdventureProgress,
  loadStoryProgress,
  loadVideoProgress,
} from '../utils/gameProgress';

export const COVER_ILLUSTRATION_SRC =
  '/src/assets/images/pixel_title_boy_cat_books_1796545543909.jpg';

const ADVENTURE_SCENE_NAMES: Record<string, string> = {
  'natri-cafe': 'Cảnh 1 · Quán Cà Phê Bà Natri',
  'storage-vault': 'Cảnh 2 · Nhà Kho 5 Mật Thư',
  'kettle-reward': 'Cảnh 3 · Tẩy Cặn Bình Đun',
  'afternoon-lemonade': 'Cảnh 4 · Nước Dâu & Dạ Dày',
  'evening-bedroom': 'Cảnh 5 · Bữa Tối & Lời Nhắn',
  'morning-challenge': 'Cảnh 6 · Thử Thách Sáng Mai',
};

interface TitleCoverPageProps {
  activeChapterIndex: number;
  playerName?: string;
  bgmEnabled: boolean;
  onToggleBgm: () => void;
  onContinue: () => void;
  onRestart: () => void;
}

export const TitleCoverPage: React.FC<TitleCoverPageProps> = ({
  activeChapterIndex,
  playerName = '',
  bgmEnabled,
  onToggleBgm,
  onContinue,
  onRestart,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const storySaved = loadStoryProgress(STORY_CHAPTERS.length - 1);
  const videoSaved = loadVideoProgress();
  const adventureSaved = loadAdventureProgress();

  const effectiveChapterIdx = Math.max(activeChapterIndex, storySaved.activeChapterIndex);
  const currentChapter = STORY_CHAPTERS[effectiveChapterIdx] || STORY_CHAPTERS[0];

  const hasStoryProgress =
    effectiveChapterIdx > 0 || storySaved.ch13Solved.some(Boolean);
  const hasVideoProgress = hasMeaningfulVideoProgress(videoSaved);
  const hasAdventureProgress = hasMeaningfulAdventureProgress(adventureSaved);
  const hasAnyProgress = hasStoryProgress || hasVideoProgress || hasAdventureProgress;

  const formattedVideoTime = `${String(Math.floor(videoSaved.currentTime / 60)).padStart(
    2,
    '0'
  )}:${String(Math.floor(videoSaved.currentTime % 60)).padStart(2, '0')}`;

  const chapterLabel =
    currentChapter.storyPart === 2 || effectiveChapterIdx >= 13
      ? `Chương 2 · Khu Rừng Muôn Loài (Cảnh ${effectiveChapterIdx - 12}: ${currentChapter.title})`
      : currentChapter.storyPart === 'intro' || effectiveChapterIdx <= 6
      ? `Phần Intro · Cảnh ${effectiveChapterIdx + 1}: ${currentChapter.title}`
      : `Chương 1 · Lạc vào nhà Bà Natri (Cảnh ${effectiveChapterIdx - 6}: ${currentChapter.title})`;

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-slate-950 text-slate-100 flex flex-col justify-between">
      {/* Full-bleed Pixel Cover Artwork featuring the Boy, Guide Cat, and Books */}
      {!imgFailed ? (
        <img
          src={COVER_ILLUSTRATION_SRC}
          alt="Cậu bé mặc đồng phục khăn quàng đỏ cùng chú mèo dẫn đường giữa thư viện đầy sách phát sáng"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-center lg:object-right select-none"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-slate-950 via-emerald-950 to-amber-950 flex items-center justify-center"
        >
          <BookOpen className="w-20 h-20 text-amber-300/40" />
        </div>
      )}

      {/* Measured contrast scrim preserving the boy, guide cat, and books brightly on the right */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-950/70 to-slate-950/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-slate-950/45"
      />

      {/* Quiet Top Bar */}
      <header className="relative z-10 max-w-7xl w-full mx-auto px-6 py-5 flex items-center justify-between gap-6">
        <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-amber-300 whitespace-nowrap shrink-0">
          Trang Sách Kỳ Diệu
        </span>

        <button
          type="button"
          onClick={onToggleBgm}
          aria-pressed={bgmEnabled}
          aria-label={bgmEnabled ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg bg-slate-900/80 border border-slate-700 text-slate-100 hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {bgmEnabled ? (
            <Music className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : (
            <VolumeX className="w-4 h-4 text-slate-400 shrink-0" />
          )}
          <span>{bgmEnabled ? 'Nhạc nền: Bật' : 'Nhạc nền: Tắt'}</span>
        </button>
      </header>

      {/* Main Opening Page Content anchored on left so artwork shines on right */}
      <main className="relative z-10 max-w-7xl w-full mx-auto px-6 py-10 sm:py-14 flex-1 flex items-center">
        <div className="max-w-xl space-y-6">
          <div className="space-y-3">
            <p className="text-xs sm:text-sm font-medium text-emerald-300 tracking-wide">
              <span>Cuộc phiêu lưu tri thức 2D Pixel</span>
              <span className="mx-2 text-slate-500" aria-hidden="true">·</span>
              <span>Chương mở đầu: Khi tri thức thức tỉnh</span>
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-amber-300 leading-[1.08] tracking-tight [text-wrap:balance]">
              Trang Sách Kỳ Diệu
            </h1>
          </div>

          {/* Saved Checkpoint Summary */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-700/80 space-y-1.5 backdrop-blur-xs">
            <p className="text-xs font-semibold text-emerald-300">
              {hasAnyProgress
                ? `Điểm dừng gần nhất${playerName.trim() ? ` · ${playerName.trim()}` : ''}`
                : 'Sẵn sàng khởi hành'}
            </p>

            {hasAnyProgress ? (
              <div className="space-y-1 text-xs sm:text-sm text-slate-200 tabular-nums">
                {hasStoryProgress && (
                  <p>
                    Truyện tranh: <strong className="text-white">{chapterLabel}</strong>
                  </p>
                )}
                {hasVideoProgress && (
                  <p>
                    Phim tương tác:{' '}
                    <strong className="text-amber-300 font-mono">{formattedVideoTime}</strong>
                  </p>
                )}
                {hasAdventureProgress && (
                  <p>
                    Vương Quốc Axit:{' '}
                    <strong className="text-emerald-300">
                      {ADVENTURE_SCENE_NAMES[adventureSaved.scene] || adventureSaved.scene}
                    </strong>{' '}
                    ({adventureSaved.knowledge}% tri thức · {adventureSaved.gold} xu)
                  </p>
                )}
              </div>
            ) : (
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Hành trình tự động lưu ngay khi bạn khám phá. Dừng ở đâu, lần sau quay lại sẽ tiếp tục ngay tại đó.
              </p>
            )}
          </div>

          {/* Primary Opening Actions: Chơi tiếp & Chơi lại */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <button
              type="button"
              onClick={onContinue}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-bold rounded-xl bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 shadow-lg transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-emerald-300 focus-visible:outline-offset-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Play className="w-5 h-5 fill-slate-950 shrink-0" />
              <span>Chơi tiếp</span>
            </button>

            <button
              type="button"
              onClick={onRestart}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-bold rounded-xl bg-slate-900/90 hover:bg-slate-800 text-amber-200 border border-amber-400/75 shadow-lg transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-amber-300 focus-visible:outline-offset-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-5 h-5 text-amber-300 shrink-0" />
              <span>Chơi lại</span>
            </button>
          </div>
        </div>
      </main>

      {/* Subtle Footer Note */}
      <footer className="relative z-10 max-w-7xl w-full mx-auto px-6 pb-5 text-xs text-slate-400 flex flex-wrap items-center justify-between gap-2">
        <span>Trang Sách Kỳ Diệu · Hành trình Khoa học Tự nhiên</span>
        <span>Chế độ lưu tự động đang bật</span>
      </footer>
    </div>
  );
};
