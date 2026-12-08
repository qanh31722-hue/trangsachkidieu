import { useEffect, useRef, useState } from 'react';
import { AcidKingdomAdventure } from './components/AcidKingdomAdventure';
import { Header } from './components/Header';
import { LearningMethodSection } from './components/LearningMethodSection';
import { PracticeQuizSection } from './components/PracticeQuizSection';
import { ScienceLabSection, SimTab } from './components/ScienceLabSection';
import { StoryBookSection } from './components/StoryBookSection';
import { StoryVideoStudio } from './components/StoryVideoStudio';
import { TitleCoverPage } from './components/TitleCoverPage';
import { STORY_CHAPTERS } from './data/storyData';
import { APP_SHAKE_EVENT, AppShakeKind } from './utils/screenShake';
import {
  clearAllGameProgress,
  hasMeaningfulAdventureProgress,
  hasMeaningfulVideoProgress,
  loadAdventureProgress,
  loadStoryProgress,
  loadVideoProgress,
} from './utils/gameProgress';

import {
  PLAYER_NAME_STORAGE_KEY,
  normalizePlayerName,
} from './utils/playerName';

const BACKGROUND_MUSIC_SRC =
  '/assets/aistudio/alex-morgan-kids-background-music-579469_ac9c4618.mp3';

export default function App() {
  const [showCoverPage, setShowCoverPage] = useState(true);
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(() =>
    loadStoryProgress(STORY_CHAPTERS.length - 1).activeChapterIndex
  );
  const [activeSim, setActiveSim] = useState<SimTab>('water-cycle');
  const [bgmEnabled, setBgmEnabled] = useState(true);
  const [isExportingVideo, setIsExportingVideo] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [resumeVideoSignal, setResumeVideoSignal] = useState(0);
  const [playerName, setPlayerName] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    try {
      return normalizePlayerName(
        window.localStorage.getItem(PLAYER_NAME_STORAGE_KEY) || ''
      );
    } catch {
      return '';
    }
  });
  const bgmAudioRef = useRef<HTMLAudioElement | null>(null);
  const appShellRef = useRef<HTMLDivElement | null>(null);
  const shakeTimerRef = useRef<number | null>(null);
  const pendingResumeTargetRef = useRef<
    null | 'top' | 'chapter' | 'video' | 'adventure'
  >(null);

  const handleChangePlayerName = (nextRaw: string) => {
    const cleaned = normalizePlayerName(nextRaw);
    setPlayerName(cleaned);
    try {
      if (cleaned) {
        window.localStorage.setItem(PLAYER_NAME_STORAGE_KEY, cleaned);
      } else {
        window.localStorage.removeItem(PLAYER_NAME_STORAGE_KEY);
      }
    } catch {
      // Ignore storage access errors
    }
  };

  const handleRestartAllProgress = () => {
    clearAllGameProgress();
    setPlayerName('');
    setActiveChapterIndex(0);
    setResetSignal((n) => n + 1);
  };

  useEffect(() => {
    const onAppShake = (e: Event) => {
      const el = appShellRef.current;
      if (!el) return;
      const custom = e as CustomEvent<AppShakeKind>;
      const cls =
        custom.detail === 'error'
          ? 'animate-app-shake-error'
          : 'animate-app-shake-celebrate';
      el.classList.remove('animate-app-shake-celebrate', 'animate-app-shake-error');
      void el.offsetWidth;
      el.classList.add(cls);
      if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current);
      shakeTimerRef.current = window.setTimeout(() => {
        el.classList.remove('animate-app-shake-celebrate', 'animate-app-shake-error');
      }, 520);
    };

    window.addEventListener(APP_SHAKE_EVENT, onAppShake);
    return () => {
      window.removeEventListener(APP_SHAKE_EVENT, onAppShake);
      if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const audio = bgmAudioRef.current;
    if (!audio) return;
    audio.volume = 0.08;

    if (!bgmEnabled || isExportingVideo) {
      audio.pause();
      return;
    }

    const tryPlay = () => {
      if (!bgmAudioRef.current) return;
      bgmAudioRef.current.play().catch(() => {
        // Browser autoplay policy: will start automatically on first pointer/key gesture
      });
    };

    tryPlay();

    const unlockOnGesture = () => {
      if (bgmAudioRef.current && bgmAudioRef.current.paused && bgmEnabled && !isExportingVideo) {
        bgmAudioRef.current.play().catch(() => {});
      }
    };

    window.addEventListener('pointerdown', unlockOnGesture, { passive: true });
    window.addEventListener('keydown', unlockOnGesture, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
    };
  }, [bgmEnabled, isExportingVideo]);

  useEffect(() => {
    if (showCoverPage) return;
    const target = pendingResumeTargetRef.current;
    if (!target) return;
    pendingResumeTargetRef.current = null;

    const timer = window.setTimeout(() => {
      if (target === 'video') {
        const el = document.getElementById('video-cau-chuyen');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setResumeVideoSignal((n) => n + 1);
      } else if (target === 'adventure') {
        const el = document.getElementById('vuong-quoc-axit');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (target === 'chapter') {
        const el = document.getElementById('khung-truyen-hien-tai');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 60);

    return () => window.clearTimeout(timer);
  }, [showCoverPage]);

  const handleToggleBgm = () => {
    setBgmEnabled((prev) => {
      const next = !prev;
      const audio = bgmAudioRef.current;
      if (audio) {
        if (next && !isExportingVideo) {
          audio.volume = 0.08;
          audio.play().catch(() => {});
        } else {
          audio.pause();
        }
      }
      return next;
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenSim = (tab: SimTab) => {
    setActiveSim(tab);
    scrollToSection('phong-thi-nghiem');
  };

  const handleContinueFromCover = () => {
    const videoSaved = loadVideoProgress();
    const adventureSaved = loadAdventureProgress();

    if (hasMeaningfulVideoProgress(videoSaved)) {
      pendingResumeTargetRef.current = 'video';
    } else if (hasMeaningfulAdventureProgress(adventureSaved)) {
      pendingResumeTargetRef.current = 'adventure';
    } else if (activeChapterIndex > 0) {
      pendingResumeTargetRef.current = 'chapter';
    } else {
      pendingResumeTargetRef.current = 'top';
    }
    setShowCoverPage(false);
  };

  const handleRestartFromCover = () => {
    handleRestartAllProgress();
    pendingResumeTargetRef.current = 'top';
    setShowCoverPage(false);
  };

  const handleContinueFromTop = () => {
    const videoSaved = loadVideoProgress();
    const adventureSaved = loadAdventureProgress();

    if (hasMeaningfulVideoProgress(videoSaved)) {
      scrollToSection('video-cau-chuyen');
      setResumeVideoSignal((n) => n + 1);
      return;
    }

    if (hasMeaningfulAdventureProgress(adventureSaved)) {
      scrollToSection('vuong-quoc-axit');
      return;
    }

    if (activeChapterIndex > 0) {
      scrollToSection('khung-truyen-hien-tai');
      return;
    }

    scrollToSection('video-cau-chuyen');
    setResumeVideoSignal((n) => n + 1);
  };

  return (
    <div
      ref={appShellRef}
      className="min-h-screen flex flex-col bg-gradient-to-b from-sky-50/90 via-amber-50/25 to-emerald-50/45 text-slate-900"
    >
      <audio
        ref={bgmAudioRef}
        src={BACKGROUND_MUSIC_SRC}
        loop
        preload="auto"
        className="hidden"
      />

      {showCoverPage ? (
        <TitleCoverPage
          activeChapterIndex={activeChapterIndex}
          playerName={playerName}
          bgmEnabled={bgmEnabled}
          onToggleBgm={handleToggleBgm}
          onContinue={handleContinueFromCover}
          onRestart={handleRestartFromCover}
        />
      ) : (
        <>
          <Header
            onOpenCover={() => setShowCoverPage(true)}
            onJumpToLab={() => scrollToSection('phong-thi-nghiem')}
            onJumpToQuiz={() => scrollToSection('bai-kiem-tra')}
            bgmEnabled={bgmEnabled}
            onToggleBgm={handleToggleBgm}
          />

          <main className="flex-1">
            <StoryBookSection
              activeChapterIndex={activeChapterIndex}
              onSelectChapter={setActiveChapterIndex}
              onOpenLab={() => scrollToSection('vuong-quoc-axit')}
              onOpenVideo={() => scrollToSection('video-cau-chuyen')}
              playerName={playerName}
              onChangePlayerName={handleChangePlayerName}
              resetSignal={resetSignal}
              onOpenCover={() => setShowCoverPage(true)}
              onContinueExperience={handleContinueFromTop}
              onRestartAll={handleRestartAllProgress}
            />

            <StoryVideoStudio
              bgmEnabled={bgmEnabled}
              onToggleBgm={handleToggleBgm}
              onExportingChange={setIsExportingVideo}
              playerName={playerName}
              onChangePlayerName={handleChangePlayerName}
              resetSignal={resetSignal}
              resumeSignal={resumeVideoSignal}
              onRestartAll={handleRestartAllProgress}
            />

            <AcidKingdomAdventure
              playerName={playerName}
              onChangePlayerName={handleChangePlayerName}
              resetSignal={resetSignal}
              onRestartAll={handleRestartAllProgress}
            />

            <ScienceLabSection
              activeSim={activeSim}
              onSelectSim={setActiveSim}
              playerName={playerName}
            />

            <PracticeQuizSection onJumpToSim={handleOpenSim} />

            <LearningMethodSection onOpenSim={handleOpenSim} playerName={playerName} />
          </main>

          <footer className="border-t border-sky-200/80 bg-white/90 py-8">
            <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
              <p>
                Trang Sách Kỳ Diệu · Chương mở đầu: Khi tri thức thức tỉnh
              </p>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setShowCoverPage(true)}
                  className="hover:text-sky-700 transition-colors cursor-pointer"
                >
                  Trang bìa
                </button>
                <span aria-hidden="true">·</span>
                <a href="#cau-chuyen" className="hover:text-sky-700 transition-colors">
                  Đọc lại truyện
                </a>
                <span aria-hidden="true">·</span>
                <a href="#video-cau-chuyen" className="hover:text-sky-700 transition-colors">
                  Xem video
                </a>
                <span aria-hidden="true">·</span>
                <a href="#phong-thi-nghiem" className="hover:text-sky-700 transition-colors">
                  Phòng thí nghiệm
                </a>
                <span aria-hidden="true">·</span>
                <a href="#bai-kiem-tra" className="hover:text-sky-700 transition-colors">
                  Ôn tập
                </a>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
