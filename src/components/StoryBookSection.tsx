import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Backpack,
  Bell,
  BookOpen,
  CheckCircle2,
  Coins,
  Mail,
  Play,
  RotateCcw,
  ScrollText,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  ACID_THEORY_CHALLENGES,
  CH2_FOREST_OUTFITS,
  FOREST_POPULATION_QUESTIONS,
  getCh2OutfitBackdrop,
  PIXEL_BACKDROPS,
  SECRET_LETTER_CARDS,
  SecretLetterKey,
  STORY_CHAPTERS,
  StoryChapter,
} from '../data/storyData';
import {
  BoyBackpackModal,
  buildStoryProgressBackpack,
} from './BoyBackpackModal';
import { MorningRpgChallengeStage } from './MorningRpgChallengeStage';
import {
  getHintFocusForChallenge,
  SecretLetterInfographicModal,
} from './SecretLetterInfographicModal';
import { SystemAwakeningNameCard } from './SystemAwakeningNameCard';
import { IntroDragKnowledgeMiniGame } from './IntroDragKnowledgeMiniGame';
import {
  getDisplayPlayerName,
  isProtagonistSpeaker,
  personalizeAwakenedText,
} from '../utils/playerName';
import {
  playAcidDropFizzSound,
  playErrorTapSound,
  playAllLettersVictorySound,
  playMailboxClickSound,
  playSecretLetterCollectSound,
  playSuccessChimeSound,
} from '../utils/soundEffects';
import { triggerAppScreenShake } from '../utils/screenShake';
import {
  BarStomachChoice,
  BarVinegarChoice,
  Ch2OutfitId,
  hasMeaningfulAdventureProgress,
  hasMeaningfulVideoProgress,
  IntroMinhChoice,
  IntroMomChoice,
  loadAdventureProgress,
  loadStoryProgress,
  loadVideoProgress,
  saveStoryProgress,
} from '../utils/gameProgress';

interface StoryBookSectionProps {
  activeChapterIndex: number;
  onSelectChapter: (index: number) => void;
  onOpenLab: () => void;
  onOpenVideo: () => void;
  playerName?: string;
  onChangePlayerName?: (name: string) => void;
  resetSignal?: number;
  onOpenCover?: () => void;
  onContinueExperience?: () => void;
  onRestartAll?: () => void;
}

export const StoryBookSection: React.FC<StoryBookSectionProps> = ({
  activeChapterIndex,
  onSelectChapter,
  onOpenLab,
  onOpenVideo,
  playerName = '',
  onChangePlayerName,
  resetSignal = 0,
  onOpenCover,
  onContinueExperience,
  onRestartAll,
}) => {
  const initialStorySaved = loadStoryProgress(STORY_CHAPTERS.length - 1);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [chimeActive, setChimeActive] = useState(false);
  const [ch14SceneView, setCh14SceneView] = useState<'nap' | 'wake'>(
    initialStorySaved.ch14SceneView
  );
  const [ch15SceneView, setCh15SceneView] = useState<'shelf' | 'portal'>(
    initialStorySaved.ch15SceneView
  );

  // Interactive Phần Intro (Cảnh 1–7) player choices & actions
  const [introAlarmSilenced, setIntroAlarmSilenced] = useState(
    initialStorySaved.introMorningReady
  );
  const [introMorningReady, setIntroMorningReady] = useState(
    initialStorySaved.introMorningReady
  );
  const [introMinhChoice, setIntroMinhChoice] = useState<IntroMinhChoice | null>(
    initialStorySaved.introMinhChoice
  );
  const [introMomChoice, setIntroMomChoice] = useState<IntroMomChoice | null>(
    initialStorySaved.introMomChoice
  );
  const [introFormulaTip, setIntroFormulaTip] = useState<string | null>(null);
  const [introCh4DragDone, setIntroCh4DragDone] = useState(
    initialStorySaved.introCh4DragDone
  );
  const [ch4MiniGameActive, setCh4MiniGameActive] = useState(false);
  const [ch5SceneView, setCh5SceneView] = useState<'mirror' | 'breakfast' | 'classroom'>('mirror');
  const [ch5InspectNote, setCh5InspectNote] = useState<string | null>(null);
  const [introEnergyDecoded, setIntroEnergyDecoded] = useState(
    initialStorySaved.introEnergyDecoded
  );
  const [introEnergyWrong, setIntroEnergyWrong] = useState(false);
  const [introQuestAccepted, setIntroQuestAccepted] = useState(
    initialStorySaved.introQuestAccepted
  );
  const [introBookTouched, setIntroBookTouched] = useState(
    initialStorySaved.introBookTouched
  );

  // Interactive Chapter 10 (5 Mật thư + Chọn đồ tẩy cặn) & Chapter 11 (Dạ dày)
  const [ch10OpenedLetters, setCh10OpenedLetters] = useState<boolean[]>(
    initialStorySaved.ch10OpenedLetters
  );
  const [ch10DescalerSolved, setCh10DescalerSolved] = useState(
    initialStorySaved.ch10DescalerSolved
  );
  const [ch10DescalerPicked, setCh10DescalerPicked] = useState<BarVinegarChoice | null>(
    initialStorySaved.ch10DescalerSolved ? 'vinegar' : null
  );
  const [ch10SceneView, setCh10SceneView] = useState<'vault' | 'bar' | 'kettle'>(() =>
    initialStorySaved.ch10DescalerSolved
      ? 'kettle'
      : initialStorySaved.ch10OpenedLetters.every(Boolean)
      ? 'bar'
      : 'vault'
  );
  const [ch11StomachSolved, setCh11StomachSolved] = useState(
    initialStorySaved.ch11StomachSolved
  );
  const [ch11StomachPicked, setCh11StomachPicked] = useState<BarStomachChoice | null>(
    initialStorySaved.ch11StomachSolved ? 'nahco3' : null
  );
  const [ch11SceneView, setCh11SceneView] = useState<'bar' | 'healed'>(() =>
    initialStorySaved.ch11StomachSolved ? 'healed' : 'bar'
  );

  // Interactive Chapter 13 (4 Mật thư) state so the boy chooses among 4 options directly in the story
  const [ch13Idx, setCh13Idx] = useState(initialStorySaved.ch13Idx);
  const [ch13Solved, setCh13Solved] = useState<boolean[]>(initialStorySaved.ch13Solved);
  const [ch13WrongIdx, setCh13WrongIdx] = useState<number | null>(null);
  const [ch13WrongTick, setCh13WrongTick] = useState(0);
  const [ch13PenaltyCount, setCh13PenaltyCount] = useState(
    initialStorySaved.ch13PenaltyCount
  );
  const [ch13ReactionTrigger, setCh13ReactionTrigger] = useState(0);
  const [ch2BookClaimed, setCh2BookClaimed] = useState(initialStorySaved.ch2BookClaimed);
  const [ch2QuizSolved, setCh2QuizSolved] = useState<boolean[]>(initialStorySaved.ch2QuizSolved);
  const [ch2QuizWrongChoice, setCh2QuizWrongChoice] = useState<Record<number, number | null>>({});
  const [ch2SwampCleared, setCh2SwampCleared] = useState(initialStorySaved.ch2SwampCleared);
  const [ch2Outfit, setCh2Outfit] = useState<Ch2OutfitId | null>(initialStorySaved.ch2Outfit);
  const [ch2PurchasedOutfits, setCh2PurchasedOutfits] = useState<Ch2OutfitId[]>(
    initialStorySaved.ch2PurchasedOutfits
  );
  const [ch2ShopWarning, setCh2ShopWarning] = useState<string | null>(null);
  const [ch16SceneView, setCh16SceneView] = useState<'meeting' | 'outfit'>('meeting');
  const [reviewLetterId, setReviewLetterId] = useState<SecretLetterKey | null>(null);
  const [reviewVisualMode, setReviewVisualMode] = useState<'video' | 'image'>('video');
  const [backpackOpen, setBackpackOpen] = useState(false);

  useEffect(() => {
    saveStoryProgress({
      activeChapterIndex,
      ch13Idx,
      ch13Solved,
      ch13PenaltyCount,
      ch14SceneView,
      ch15SceneView,
      introMorningReady,
      introMinhChoice,
      introMomChoice,
      introFormulaTapped: introCh4DragDone,
      introCh4DragDone,
      introEnergyDecoded,
      introQuestAccepted,
      introBookTouched,
      ch10OpenedLetters,
      ch10DescalerSolved,
      ch11StomachSolved,
      ch2BookClaimed,
      ch2QuizSolved,
      ch2SwampCleared,
      ch2Outfit,
      ch2PurchasedOutfits,
    });
  }, [
    activeChapterIndex,
    ch13Idx,
    ch13Solved,
    ch13PenaltyCount,
    ch14SceneView,
    ch15SceneView,
    introMorningReady,
    introMinhChoice,
    introMomChoice,
    introCh4DragDone,
    introEnergyDecoded,
    introQuestAccepted,
    introBookTouched,
    ch10OpenedLetters,
    ch10DescalerSolved,
    ch11StomachSolved,
    ch2BookClaimed,
    ch2QuizSolved,
    ch2SwampCleared,
    ch2Outfit,
    ch2PurchasedOutfits,
  ]);

  useEffect(() => {
    if (resetSignal === 0) return;
    setCh14SceneView('nap');
    setCh15SceneView('shelf');
    setIntroAlarmSilenced(false);
    setIntroMorningReady(false);
    setIntroMinhChoice(null);
    setIntroMomChoice(null);
    setIntroFormulaTip(null);
    setIntroCh4DragDone(false);
    setCh4MiniGameActive(false);
    setCh5SceneView('mirror');
    setCh5InspectNote(null);
    setIntroEnergyDecoded(false);
    setIntroEnergyWrong(false);
    setIntroQuestAccepted(false);
    setIntroBookTouched(false);
    setCh10OpenedLetters([false, false, false, false, false]);
    setCh10DescalerSolved(false);
    setCh10DescalerPicked(null);
    setCh10SceneView('vault');
    setCh11StomachSolved(false);
    setCh11StomachPicked(null);
    setCh11SceneView('bar');
    setCh13Idx(0);
    setCh13Solved([false, false, false, false]);
    setCh13WrongIdx(null);
    setCh13WrongTick(0);
    setCh13PenaltyCount(0);
    setCh2BookClaimed(false);
    setCh2QuizSolved([false, false, false, false, false, false, false]);
    setCh2QuizWrongChoice({});
    setCh2SwampCleared(false);
    setCh2Outfit(null);
    setCh2PurchasedOutfits(['uniform']);
    setCh2ShopWarning(null);
    setCh16SceneView('meeting');
    setReviewLetterId(null);
    setBackpackOpen(false);
  }, [resetSignal]);

  const chapter: StoryChapter = STORY_CHAPTERS[activeChapterIndex];
  const insideBook = activeChapterIndex >= 6;
  const isAwakenedChapter = activeChapterIndex >= 5;
  const displayPlayerName = getDisplayPlayerName(playerName);
  const hasCustomName = Boolean(playerName.trim());
  const formatAwakened = (text: string, allowInCurrent = true) =>
    isAwakenedChapter && allowInCurrent
      ? personalizeAwakenedText(text, playerName)
      : text;

  const backpackSnapshot = insideBook
    ? buildStoryProgressBackpack({
        chapterIndex: activeChapterIndex,
        solvedMorningCount: ch13Solved.filter(Boolean).length,
        knowledgePenalty: ch13PenaltyCount,
        ch2QuizSolved,
        ch2Outfit,
        ch2PurchasedOutfits,
        playerName,
      })
    : null;

  const handleSelectCh2Quiz = (qIdx: number, optIdx: number) => {
    const q = FOREST_POPULATION_QUESTIONS[qIdx];
    if (!q || ch2QuizSolved[qIdx]) return;
    if (optIdx === q.correctIndex) {
      const next = [...ch2QuizSolved];
      next[qIdx] = true;
      setCh2QuizSolved(next);
      setCh2QuizWrongChoice((prev) => ({ ...prev, [qIdx]: null }));
      const isSceneEnd = qIdx === 1 || qIdx === 3 || (qIdx >= 4 && next[4] && next[5] && next[6]);
      if (isSceneEnd) {
        playAllLettersVictorySound();
        triggerAppScreenShake('celebrate');
      } else {
        playSuccessChimeSound();
      }
    } else {
      setCh2QuizWrongChoice((prev) => ({ ...prev, [qIdx]: optIdx }));
      playErrorTapSound();
      triggerAppScreenShake('error');
    }
  };

  const handleCh13SelectOption = (optIdx: number) => {
    const q = ACID_THEORY_CHALLENGES[ch13Idx];
    if (!q || ch13Solved[ch13Idx]) return;
    if (optIdx === q.correctIndex) {
      const next = [...ch13Solved];
      next[ch13Idx] = true;
      setCh13Solved(next);
      setCh13WrongIdx(null);
      setCh13ReactionTrigger((n) => n + 1);
      if (next.every(Boolean)) {
        playAllLettersVictorySound();
        triggerAppScreenShake('celebrate');
      } else {
        playAcidDropFizzSound();
      }
    } else {
      setCh13WrongIdx(optIdx);
      setCh13WrongTick((n) => n + 1);
      setCh13PenaltyCount((n) => n + 1);
      playErrorTapSound();
      triggerAppScreenShake('error');
    }
  };

  const handleImageError = (id: string) => {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  };

  const triggerMorningChime = () => {
    setChimeActive(true);
    window.setTimeout(() => setChimeActive(false), 1200);
  };

  const ch10DescalerItems: {
    id: BarVinegarChoice;
    label: string;
    leftPct: number;
    topPct: number;
    hint: string;
  }[] = [
    {
      id: 'vinegar',
      label: 'Giấm ăn',
      leftPct: 38.2,
      topPct: 35.0,
      hint: 'Chính xác! Acetic acid (CH₃COOH) trong Giấm ăn phản ứng với cặn đá vôi CaCO₃, sủi bọt khí CO₂↑ làm sạch bình đun.',
    },
    {
      id: 'syrup',
      label: 'Siro dâu',
      leftPct: 51.0,
      topPct: 30.3,
      hint: 'Chưa đúng rồi! Siro dâu chỉ chứa đường và hương liệu, không phản ứng với CaCO₃. Hãy chọn chất lỏng có vị chua tự nhiên mang tính acid!',
    },
    {
      id: 'water',
      label: 'Nước lọc',
      leftPct: 63.5,
      topPct: 39.7,
      hint: 'Chưa đúng rồi! Nước lọc trung tính không hòa tan được cặn đá vôi CaCO₃. Hãy chọn dung dịch có tính acid nhẹ!',
    },
    {
      id: 'oil',
      label: 'Dầu ăn',
      leftPct: 76.5,
      topPct: 31.9,
      hint: 'Chưa đúng rồi! Dầu ăn không có tính acid nên không phản ứng với CaCO₃.',
    },
    {
      id: 'sugar',
      label: 'Đường cát',
      leftPct: 88.8,
      topPct: 41.7,
      hint: 'Chưa đúng rồi! Đường cát tạo vị ngọt chứ không phản ứng với CaCO₃.',
    },
  ];

  const ch11StomachItems: {
    id: BarStomachChoice;
    label: string;
    leftPct: number;
    topPct: number;
    hint: string;
  }[] = [
    {
      id: 'candy',
      label: 'Kẹo / Socola',
      leftPct: 38.75,
      topPct: 34.7,
      hint: 'Chưa đúng rồi! Kẹo / Socola không thể trung hòa lượng acid HCl dư trong dạ dày.',
    },
    {
      id: 'cola',
      label: 'Cocacola',
      leftPct: 51.17,
      topPct: 30.6,
      hint: 'Chưa đúng rồi! Nước ngọt có gas còn làm dạ dày khó chịu hơn khi dư acid.',
    },
    {
      id: 'nahco3',
      label: 'NaHCO₃',
      leftPct: 63.52,
      topPct: 36.4,
      hint: 'Chính xác! Baking Soda (NaHCO₃) trung hòa lượng axit HCl dư trong dạ dày, giúp cô gái dịu cơn đau ngay!',
    },
    {
      id: 'medicine',
      label: 'Thuốc dạ dày',
      leftPct: 76.48,
      topPct: 31.1,
      hint: 'Chính xác! Thuốc đau dạ dày chứa thành phần kiềm nhẹ giúp trung hòa axit HCl dư thừa tức thì!',
    },
    {
      id: 'lemon',
      label: 'Thêm siro dâu',
      leftPct: 88.83,
      topPct: 39.2,
      hint: 'Chưa đúng rồi! Thêm siro dâu chua ngọt không làm dịu acid dạ dày.',
    },
  ];

  const handleOpenCh10Letter = (idx: number) => {
    const next = [...ch10OpenedLetters];
    next[idx] = true;
    setCh10OpenedLetters(next);
    playMailboxClickSound();
    playSecretLetterCollectSound();
    if (next.every(Boolean)) {
      triggerAppScreenShake('celebrate');
    }
  };

  const handlePickCh10Descaler = (id: BarVinegarChoice) => {
    setCh10DescalerPicked(id);
    if (id === 'vinegar') {
      setCh10DescalerSolved(true);
      setCh10SceneView('kettle');
      playAcidDropFizzSound();
      triggerAppScreenShake('celebrate');
    } else {
      playErrorTapSound();
      triggerAppScreenShake('error');
    }
  };

  const handlePickCh11Stomach = (id: BarStomachChoice) => {
    setCh11StomachPicked(id);
    if (id === 'nahco3' || id === 'medicine') {
      setCh11StomachSolved(true);
      setCh11SceneView('healed');
      playAcidDropFizzSound();
      triggerAppScreenShake('celebrate');
    } else {
      playErrorTapSound();
      triggerAppScreenShake('error');
    }
  };

  return (
    <section
      id="cau-chuyen"
      className="max-w-7xl mx-auto px-6 pt-10 pb-14"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-sky-200/80">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-emerald-700 mb-2">
            Trang Sách Kỳ Diệu · Chương mở đầu: Khi tri thức thức tỉnh
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-tight [text-wrap:balance]">
            Hành trình 2D Pixel từ trang sách đến phòng thí nghiệm
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
          {backpackSnapshot && (
            <>
              <span className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200 tabular-nums whitespace-nowrap shrink-0">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>Điểm tri thức: {backpackSnapshot.knowledgePercent}%</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  playMailboxClickSound();
                  setBackpackOpen(true);
                }}
                aria-label={`Mở balo của ${displayPlayerName} để xem tiền và vật phẩm`}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold rounded-lg bg-amber-50 text-amber-950 border border-amber-300 hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Backpack className="w-4 h-4 text-amber-700" />
                <span>Balo</span>
                <span className="text-amber-400" aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-amber-800 tabular-nums">
                  <Coins className="w-3.5 h-3.5 text-amber-600" />
                  {backpackSnapshot.gold} xu
                </span>
                <span className="font-mono text-xs text-slate-600 tabular-nums">
                  ({backpackSnapshot.items.length} món)
                </span>
              </button>
            </>
          )}
          <button
            type="button"
            onClick={onOpenVideo}
            className="px-4 py-2 text-sm font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Xem phim ngắn hành trình
          </button>
        </div>
      </div>

      {/* Opening Resume / Restart Checkpoint Bar right at the beginning */}
      {(onContinueExperience || onRestartAll) && (() => {
        const videoSaved = loadVideoProgress();
        const advSaved = loadAdventureProgress();
        const hasSavedAny =
          activeChapterIndex > 0 ||
          hasMeaningfulVideoProgress(videoSaved) ||
          hasMeaningfulAdventureProgress(advSaved) ||
          ch13Solved.some(Boolean);
        const chapterLabel =
          chapter.storyPart === 2 || activeChapterIndex >= 13
            ? `Chương 2 · Khu Rừng Muôn Loài (Cảnh ${activeChapterIndex - 12}: ${chapter.title})`
            : chapter.storyPart === 'intro' || activeChapterIndex <= 6
            ? `Phần Intro · Cảnh ${activeChapterIndex + 1}: ${chapter.title}`
            : `Chương 1 · Lạc vào nhà Bà Natri (Cảnh ${activeChapterIndex - 6}: ${chapter.title})`;

        return (
          <div className="mt-5 p-4 rounded-xl bg-white/95 border border-sky-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                {hasSavedAny ? 'Tiến trình đang dừng lại' : 'Điểm xuất phát hành trình'}
              </p>
              <p className="text-sm text-slate-700">
                {hasSavedAny ? (
                  <>
                    Bạn đang dừng ở <strong className="text-slate-900">{chapterLabel}</strong>
                    {hasMeaningfulVideoProgress(videoSaved) && (
                      <span className="text-slate-500">
                        {' '}
                        · Phim ngắn đã lưu ở{' '}
                        <span className="font-mono font-semibold text-emerald-700">
                          {String(Math.floor(videoSaved.currentTime / 60)).padStart(2, '0')}:
                          {String(Math.floor(videoSaved.currentTime % 60)).padStart(2, '0')}
                        </span>
                      </span>
                    )}
                  </>
                ) : (
                  'Tự động lưu vị trí khi bạn chơi — dừng ở đâu sẽ tiếp tục ngay tại đó.'
                )}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {onOpenCover && (
                <button
                  type="button"
                  onClick={() => {
                    playMailboxClickSound();
                    onOpenCover();
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold rounded-lg border border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4 text-sky-700" />
                  <span>Trang bìa</span>
                </button>
              )}
              {onContinueExperience && (
                <button
                  type="button"
                  onClick={onContinueExperience}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-4 h-4" />
                  <span>Chơi tiếp</span>
                </button>
              )}
              {onRestartAll && (
                <button
                  type="button"
                  onClick={() => {
                    playMailboxClickSound();
                    onRestartAll();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg border border-amber-300 bg-amber-50 text-amber-950 hover:bg-amber-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4 text-amber-700" />
                  <span>Chơi lại</span>
                </button>
              )}
            </div>
          </div>
        );
      })()}

      {/* Story Part Switcher: Phần Intro (1–7) | Câu chuyện 1 | Câu chuyện 2 */}
      {(() => {
        const isIntro = chapter.storyPart === 'intro' || activeChapterIndex <= 6;
        const isPart2 = chapter.storyPart === 2 || activeChapterIndex >= 13;
        const isPart1 = !isIntro && !isPart2;

        const introEntries = STORY_CHAPTERS.map((ch, idx) => ({ ch, idx })).filter(
          ({ ch, idx }) => ch.storyPart === 'intro' || idx <= 6
        );
        const part1Entries = STORY_CHAPTERS.map((ch, idx) => ({ ch, idx })).filter(
          ({ ch, idx }) => ch.storyPart === 1 || (ch.storyPart !== 'intro' && ch.storyPart !== 2 && idx >= 7 && idx <= 12)
        );
        const part2Entries = STORY_CHAPTERS.map((ch, idx) => ({ ch, idx })).filter(
          ({ ch, idx }) => ch.storyPart === 2 || idx >= 13
        );
        const activeEntries = isIntro
          ? introEntries
          : isPart2
          ? part2Entries
          : part1Entries;

        return (
          <div className="mt-6 space-y-2.5">
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg border border-slate-200 w-fit">
              <button
                type="button"
                onClick={() => {
                  if (!isIntro) onSelectChapter(introEntries[0]?.idx ?? 0);
                }}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isIntro
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'text-slate-700 hover:text-amber-900 hover:bg-white/70'
                }`}
              >
                Phần Intro · Mở đầu (Cảnh 1–7)
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!isPart1) onSelectChapter(part1Entries[0]?.idx ?? 7);
                }}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isPart1
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'text-slate-700 hover:text-sky-900 hover:bg-white/70'
                }`}
              >
                Chương 1 · Lạc vào nhà Bà Natri ({part1Entries.length} cảnh)
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!isPart2) onSelectChapter(part2Entries[0]?.idx ?? 13);
                }}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isPart2
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-700 hover:text-emerald-900 hover:bg-white/70'
                }`}
              >
                Chương 2 · Vài ngày sau: Khu Rừng Muôn Loài ({part2Entries.length} cảnh)
              </button>
            </div>

            <div
              className={`flex flex-wrap items-center gap-1.5 p-1 rounded-lg border w-fit ${
                isIntro
                  ? 'bg-amber-50/90 border-amber-200'
                  : isPart2
                  ? 'bg-emerald-50/90 border-emerald-200'
                  : 'bg-sky-50/90 border-sky-200'
              }`}
            >
              <span
                className={`px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 ${
                  isIntro
                    ? 'text-amber-800'
                    : isPart2
                    ? 'text-emerald-800'
                    : 'text-sky-800'
                }`}
              >
                {isIntro ? 'Chuỗi Intro:' : isPart2 ? 'Chương 2:' : 'Chương 1:'}
              </span>
              {activeEntries.map(({ ch, idx }, localIdx) => {
                const isActive = idx === activeChapterIndex;
                const sceneTabLabel = isPart2
                  ? localIdx === 0
                    ? 'Cảnh 1a · Lớp học'
                    : localIdx === 1
                    ? 'Cảnh 1b · Hiệu sách'
                    : `Cảnh ${localIdx} · ${ch.title}`
                  : `Cảnh ${localIdx + 1} · ${ch.title}`;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => onSelectChapter(idx)}
                    className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? isIntro
                          ? 'bg-white text-amber-950 shadow-sm font-semibold'
                          : isPart2
                          ? 'bg-white text-emerald-900 shadow-sm font-semibold'
                          : 'bg-white text-sky-900 shadow-sm font-semibold'
                        : isIntro
                        ? 'text-slate-600 hover:text-amber-900'
                        : isPart2
                        ? 'text-slate-600 hover:text-emerald-800'
                        : 'text-slate-600 hover:text-sky-800'
                    }`}
                  >
                    {sceneTabLabel}
                  </button>
                );
              })}
            </div>
            {isIntro && (
              <p className="text-xs text-slate-600 font-medium tabular-nums">
                Tương tác nhân vật Phần Intro:{' '}
                <span className="font-semibold text-amber-900">
                  {[
                    introMorningReady,
                    Boolean(introMinhChoice),
                    Boolean(introMomChoice),
                    introCh4DragDone,
                    introEnergyDecoded,
                    Boolean(playerName.trim()) || introQuestAccepted,
                    introBookTouched,
                  ].filter(Boolean).length}{' '}
                  / 7 cảnh đã trải nghiệm
                </span>
              </p>
            )}
          </div>
        );
      })()}

      {/* Main 2-Column Interactive Story Spread */}
      <div
        id="khung-truyen-hien-tai"
        className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
      >
        {/* Left Visual Frame (7 cols) */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="relative w-full h-full min-h-[340px] lg:min-h-[540px] rounded-xl overflow-hidden border border-sky-200 shadow-sm bg-slate-900">
            {(() => {
              const displayedImageSrc =
                chapter.id === 'chuong-1'
                  ? introAlarmSilenced || introMorningReady
                    ? PIXEL_BACKDROPS.bedroom
                    : PIXEL_BACKDROPS.bedroomSleeping
                  : chapter.id === 'chuong-5'
                  ? ch5SceneView === 'breakfast'
                    ? PIXEL_BACKDROPS.familyBreakfast
                    : ch5SceneView === 'classroom'
                    ? PIXEL_BACKDROPS.classroom
                    : PIXEL_BACKDROPS.mirror
                  : chapter.id === 'chuong-10'
                  ? ch10SceneView === 'kettle'
                    ? PIXEL_BACKDROPS.miceVinegarKettle
                    : ch10SceneView === 'bar'
                    ? PIXEL_BACKDROPS.barChooseVinegar
                    : PIXEL_BACKDROPS.storageVault
                  : chapter.id === 'chuong-11'
                  ? ch11SceneView === 'healed'
                    ? PIXEL_BACKDROPS.girlThankAtTable
                    : PIXEL_BACKDROPS.barChooseStomach
                  : chapter.id === 'chuong-14'
                  ? ch14SceneView === 'wake'
                    ? PIXEL_BACKDROPS.classroomMinhWake
                    : PIXEL_BACKDROPS.classroomNap
                  : chapter.id === 'chuong-15'
                  ? ch15SceneView === 'portal'
                    ? PIXEL_BACKDROPS.forestBookPortal
                    : PIXEL_BACKDROPS.greenBookShelf
                  : chapter.id === 'chuong-16'
                  ? ch16SceneView === 'outfit' && ch2Outfit === 'ranger'
                    ? PIXEL_BACKDROPS.ch2OutfitRanger
                    : ch16SceneView === 'outfit' && ch2Outfit === 'knight'
                    ? PIXEL_BACKDROPS.ch2OutfitKnight
                    : getCh2OutfitBackdrop(PIXEL_BACKDROPS.forestCatMeeting, ch2Outfit)
                  : getCh2OutfitBackdrop(chapter.imageSrc, ch2Outfit);

              return !imgErrors[chapter.id] ? (
                <img
                  src={displayedImageSrc}
                  alt={chapter.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => handleImageError(chapter.id)}
                  className="w-full h-full object-cover lg:absolute lg:inset-0 transition-opacity duration-200"
                />
              ) : (
                <div className="w-full h-full min-h-[340px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-emerald-950 to-sky-950 text-white">
                  <BookOpen className="w-10 h-10 text-emerald-400 mb-3" />
                  <p className="font-display text-lg font-semibold">
                    {chapter.number}. {chapter.title}
                  </p>
                  <p className="text-sm text-slate-300 mt-1 max-w-md">
                    {formatAwakened(chapter.caption)}
                  </p>
                </div>
              );
            })()}

            {/* Rigged Drag-and-Drop Knowledge Mini-game over Cảnh 4 (Bàn học ban đêm) */}
            {chapter.id === 'chuong-4' && (!introCh4DragDone || ch4MiniGameActive) && (
              <IntroDragKnowledgeMiniGame
                onWishUnlocked={() => {
                  setIntroCh4DragDone(true);
                  setCh4MiniGameActive(false);
                  setIntroFormulaTip(
                    '"Ôi... sao mà khó hiểu thế này! Giá như có một nơi mình có thể tự tay làm thí nghiệm..."'
                  );
                }}
              />
            )}

            {/* Floating Accumulated Energy Bars above characters' heads in Chapters 14 & 15 */}
            {chapter.id === 'chuong-14' && ch14SceneView === 'nap' && backpackSnapshot && (
              <div className="absolute left-[53%] -translate-x-1/2 top-[25%] z-10 w-44 sm:w-52 rounded-lg bg-slate-950/92 border-2 border-amber-400 px-2.5 py-1.5 shadow-xl backdrop-blur-xs">
                <div className="flex items-center justify-between text-[11px] font-mono font-bold">
                  <span className="text-white truncate">{displayPlayerName.toUpperCase()}</span>
                  <span className="text-amber-300 tabular-nums">
                    {backpackSnapshot.knowledgePercent}%
                  </span>
                </div>
                <div className="mt-1 h-2.5 w-full bg-slate-800 border border-slate-700 rounded-sm overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300"
                    style={{ width: `${backpackSnapshot.knowledgePercent}%` }}
                  />
                </div>
              </div>
            )}

            {chapter.id === 'chuong-14' && ch14SceneView === 'wake' && backpackSnapshot && (
              <>
                <div className="absolute left-[44%] -translate-x-1/2 top-[26%] z-10 w-40 sm:w-48 rounded-lg bg-slate-950/92 border-2 border-amber-400 px-2.5 py-1.5 shadow-xl backdrop-blur-xs">
                  <div className="flex items-center justify-between text-[11px] font-mono font-bold">
                    <span className="text-white truncate">{displayPlayerName.toUpperCase()}</span>
                    <span className="text-amber-300 tabular-nums">
                      {backpackSnapshot.knowledgePercent}%
                    </span>
                  </div>
                  <div className="mt-1 h-2.5 w-full bg-slate-800 border border-slate-700 rounded-sm overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300"
                      style={{ width: `${backpackSnapshot.knowledgePercent}%` }}
                    />
                  </div>
                </div>
                <div className="absolute left-[72%] -translate-x-1/2 top-[11%] z-10 w-40 sm:w-48 rounded-lg bg-slate-950/92 border-2 border-sky-400 px-2.5 py-1.5 shadow-xl backdrop-blur-xs">
                  <div className="flex items-center justify-between text-[11px] font-mono font-bold">
                    <span className="text-white">BẠN MINH</span>
                    <span className="text-sky-300 tabular-nums">70%</span>
                  </div>
                  <div className="mt-1 h-2.5 w-full bg-slate-800 border border-slate-700 rounded-sm overflow-hidden">
                    <div className="h-full bg-sky-400" style={{ width: '70%' }} />
                  </div>
                </div>
              </>
            )}

            {chapter.id === 'chuong-15' && backpackSnapshot && (
              <div
                className={`absolute -translate-x-1/2 z-10 w-44 sm:w-52 rounded-lg bg-slate-950/92 border-2 border-emerald-400 px-2.5 py-1.5 shadow-xl backdrop-blur-xs ${
                  ch15SceneView === 'portal' ? 'left-[39%] top-[19%]' : 'left-[50%] top-[24%]'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono font-bold">
                  <span className="text-white truncate">{displayPlayerName.toUpperCase()}</span>
                  <span className="text-emerald-300 tabular-nums">
                    {backpackSnapshot.knowledgePercent}%
                  </span>
                </div>
                <div className="mt-1 h-2.5 w-full bg-slate-800 border border-slate-700 rounded-sm overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-400 to-sky-400 transition-all duration-300"
                    style={{ width: `${backpackSnapshot.knowledgePercent}%` }}
                  />
                </div>
              </div>
            )}

            {activeChapterIndex >= 15 && backpackSnapshot && (() => {
              const posMap: Record<string, { left: string; top: string }> = {
                'chuong-16': { left: '50%', top: '14%' },
                'chuong-17': { left: '34%', top: '16%' },
                'chuong-18': { left: '30%', top: '18%' },
                'chuong-19': { left: '29%', top: '20%' },
                'chuong-20': { left: '31%', top: '21%' },
                'chuong-21': { left: '50%', top: '14%' },
              };
              const pos = posMap[chapter.id];
              if (!pos) return null;
              return (
                <div
                  style={{ left: pos.left, top: pos.top }}
                  className={`absolute -translate-x-1/2 z-10 w-44 sm:w-52 rounded-lg bg-slate-950/92 border-2 px-2.5 py-1.5 shadow-xl backdrop-blur-xs ${
                    backpackSnapshot.knowledgePercent >= 100
                      ? 'border-amber-300'
                      : 'border-emerald-400'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono font-bold">
                    <span className="text-white truncate">{displayPlayerName.toUpperCase()}</span>
                    <span className="text-emerald-300 tabular-nums">
                      Trí tuệ {backpackSnapshot.knowledgePercent}%
                    </span>
                  </div>
                  <div className="mt-1 h-2.5 w-full bg-slate-800 border border-slate-700 rounded-sm overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        backpackSnapshot.knowledgePercent >= 100
                          ? 'bg-gradient-to-r from-amber-300 via-emerald-400 to-sky-400'
                          : 'bg-gradient-to-r from-emerald-400 to-sky-400'
                      }`}
                      style={{ width: `${backpackSnapshot.knowledgePercent}%` }}
                    />
                  </div>
                </div>
              );
            })()}

            {/* Quick Scene Switcher for Chapters 1, 5, 14 & 15 */}
            {chapter.id === 'chuong-1' && (
              <div className="absolute top-4 left-4 z-10 flex items-center gap-1 p-1 rounded-lg bg-slate-950/85 border border-amber-400/70 backdrop-blur-xs">
                <button
                  type="button"
                  onClick={() => {
                    setIntroAlarmSilenced(false);
                    setIntroMorningReady(false);
                    triggerMorningChime();
                  }}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                    !introAlarmSilenced && !introMorningReady
                      ? 'bg-amber-400 text-slate-950'
                      : 'text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  Chuông reo · Đang ngủ
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIntroAlarmSilenced(true);
                    playMailboxClickSound();
                  }}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                    introAlarmSilenced || introMorningReady
                      ? 'bg-emerald-500 text-slate-950'
                      : 'text-amber-100 hover:bg-slate-800'
                  }`}
                >
                  Đã tắt chuông · Đang thay đồ
                </button>
              </div>
            )}

            {chapter.id === 'chuong-5' && (
              <>
                <div className="absolute top-4 left-4 z-10 flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-950/88 border border-sky-400/70 backdrop-blur-xs">
                  {(
                    [
                      { id: 'mirror', label: '1. Soi gương (20%)' },
                      { id: 'breakfast', label: '2. Bàn ăn (60% · 30%)' },
                      { id: 'classroom', label: '3. Lớp học (100% · 70%)' },
                    ] as const
                  ).map((viewItem) => (
                    <button
                      key={viewItem.id}
                      type="button"
                      onClick={() => {
                        setCh5SceneView(viewItem.id);
                        playMailboxClickSound();
                      }}
                      className={`px-2.5 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                        ch5SceneView === viewItem.id
                          ? 'bg-sky-400 text-slate-950'
                          : 'text-slate-200 hover:bg-slate-800'
                      }`}
                    >
                      {viewItem.label}
                    </button>
                  ))}
                </div>

                {/* Clickable Floating Knowledge Bars over characters in Cảnh 5 */}
                {(ch5SceneView === 'mirror'
                  ? [
                      {
                        left: '54%',
                        top: '22%',
                        label: 'CẬU BÉ',
                        percent: 20,
                        barColor: 'bg-amber-400',
                        note: 'Cậu bé (20%): Mức kiến thức KHTN hiện tại còn thấp — đó là lý do bài kiểm tra vừa rồi chỉ được 4 điểm!',
                      },
                    ]
                  : ch5SceneView === 'breakfast'
                  ? [
                      {
                        left: '26%',
                        top: '24%',
                        label: 'CẬU BÉ',
                        percent: 20,
                        barColor: 'bg-amber-400',
                        note: 'Cậu bé (20%): Thanh năng lượng thấp hơn bố mẹ, nhưng cậu bé sắp khám phá ra cách tăng nó lên!',
                      },
                      {
                        left: '50%',
                        top: '14%',
                        label: 'BỐ',
                        percent: 60,
                        barColor: 'bg-sky-400',
                        note: 'Bố (60%): Bố có vốn hiểu biết thực tế về tự nhiên và kỹ thuật khá vững vàng.',
                      },
                      {
                        left: '74%',
                        top: '20%',
                        label: 'MẸ',
                        percent: 30,
                        barColor: 'bg-emerald-400',
                        note: 'Mẹ (30%): Mẹ am hiểu các kiến thức chăm sóc gia đình và đời sống hằng ngày.',
                      },
                    ]
                  : [
                      {
                        left: '47%',
                        top: '40%',
                        label: 'CẬU BÉ',
                        percent: 20,
                        barColor: 'bg-amber-400',
                        note: 'Cậu bé (20%): Thấp nhất lớp lúc này, nhưng sắp nhận được Hệ Thống Tri Thức hỗ trợ!',
                      },
                      {
                        left: '65%',
                        top: '19%',
                        label: 'CÔ GIÁO',
                        percent: 100,
                        barColor: 'bg-emerald-400',
                        note: 'Cô giáo (100%): Thanh tri thức đạt tối đa nhờ nắm vững toàn bộ kiến thức Khoa học tự nhiên!',
                      },
                      {
                        left: '58%',
                        top: '44%',
                        label: 'BẠN MINH',
                        percent: 70,
                        barColor: 'bg-sky-400',
                        note: 'Bạn Minh (70%): Học sinh giỏi KHTN nhất lớp có thanh năng lượng cao vượt trội!',
                      },
                    ]
                ).map((hb) => (
                  <button
                    key={`${ch5SceneView}-${hb.label}`}
                    type="button"
                    onClick={() => {
                      setCh5InspectNote(hb.note);
                      playMailboxClickSound();
                    }}
                    style={{ left: hb.left, top: hb.top }}
                    title="Nhấn để xem phân tích thanh năng lượng"
                    className="absolute -translate-x-1/2 z-10 w-32 sm:w-36 rounded-lg bg-slate-950/92 hover:bg-slate-900 border-2 border-amber-400 px-2 py-1 shadow-xl backdrop-blur-xs text-left transition-transform hover:scale-105 cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold">
                      <span className="text-white truncate">{hb.label}</span>
                      <span className="text-amber-300 tabular-nums">{hb.percent}%</span>
                    </div>
                    <div className="mt-0.5 h-2 w-full bg-slate-800 border border-slate-700 rounded-sm overflow-hidden">
                      <div className={`h-full ${hb.barColor}`} style={{ width: `${hb.percent}%` }} />
                    </div>
                  </button>
                ))}
              </>
            )}

            {chapter.id === 'chuong-10' && (
              <>
                <div className="absolute top-4 left-4 z-10 flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-950/88 border border-amber-400/70 backdrop-blur-xs">
                  {(
                    [
                      { id: 'vault', label: `1. Nhà kho (${ch10OpenedLetters.filter(Boolean).length}/5 Mật thư)` },
                      { id: 'bar', label: '2. Quầy chọn đồ tẩy cặn' },
                      { id: 'kettle', label: '3. Bình đun sáng bóng' },
                    ] as const
                  ).map((viewItem) => (
                    <button
                      key={viewItem.id}
                      type="button"
                      onClick={() => {
                        setCh10SceneView(viewItem.id);
                        playMailboxClickSound();
                      }}
                      className={`px-2.5 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                        ch10SceneView === viewItem.id
                          ? 'bg-amber-400 text-slate-950'
                          : 'text-slate-200 hover:bg-slate-800'
                      }`}
                    >
                      {viewItem.label}
                    </button>
                  ))}
                </div>

                {ch10SceneView === 'vault' &&
                  [
                    { idx: 0, label: 'Mật thư 1', left: '88.7%', top: '44.4%' },
                    { idx: 1, label: 'Mật thư 2', left: '21.9%', top: '44.4%' },
                    { idx: 2, label: 'Mật thư 3', left: '73.8%', top: '56.9%' },
                    { idx: 3, label: 'Mật thư 4', left: '57.8%', top: '33.3%' },
                    { idx: 4, label: 'Mật thư 5', left: '85.9%', top: '73.6%' },
                  ].map((box) => {
                    const isOpened = Boolean(ch10OpenedLetters[box.idx]);
                    return (
                      <button
                        key={box.idx}
                        type="button"
                        onClick={() => {
                          handleOpenCh10Letter(box.idx);
                          setReviewLetterId(`letter-${box.idx + 1}` as SecretLetterKey);
                        }}
                        style={{ left: box.left, top: box.top }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 px-2.5 py-1.5 rounded-lg border-2 text-[11px] font-mono font-bold shadow-lg transition-transform hover:scale-110 cursor-pointer whitespace-nowrap ${
                          isOpened
                            ? 'bg-emerald-950/92 border-emerald-400 text-emerald-200'
                            : 'bg-amber-400 border-white text-slate-950 animate-pulse'
                        }`}
                      >
                        {isOpened ? `✓ Thư ${box.idx + 1}` : `Bấm ${box.label}`}
                      </button>
                    );
                  })}

                {ch10SceneView === 'bar' &&
                  ch10DescalerItems.map((item) => {
                    const isRight = ch10DescalerSolved && item.id === 'vinegar';
                    const isWrong = !ch10DescalerSolved && ch10DescalerPicked === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handlePickCh10Descaler(item.id)}
                        style={{ left: `${item.leftPct}%`, top: `${item.topPct}%` }}
                        className={`absolute -translate-x-1/2 z-10 px-2.5 py-1 text-[11px] font-mono font-bold border-2 rounded shadow-lg transition-transform hover:scale-105 cursor-pointer whitespace-nowrap flex items-center gap-1 ${
                          isRight
                            ? 'bg-emerald-950/95 border-emerald-400 text-emerald-200'
                            : isWrong
                            ? 'bg-rose-950/95 border-rose-400 text-rose-200'
                            : 'bg-slate-950/90 border-amber-300 text-amber-100 hover:bg-slate-900'
                        }`}
                      >
                        {isRight && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                        {isWrong && <XCircle className="w-3.5 h-3.5 text-rose-400" />}
                        <span>{isRight ? '✓ Giấm ăn' : item.label}</span>
                      </button>
                    );
                  })}
              </>
            )}

            {chapter.id === 'chuong-11' && (
              <>
                <div className="absolute top-4 left-4 z-10 flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-950/88 border border-sky-400/70 backdrop-blur-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setCh11SceneView('bar');
                      playMailboxClickSound();
                    }}
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                      ch11SceneView === 'bar'
                        ? 'bg-sky-400 text-slate-950'
                        : 'text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    1. Quầy pha chế (Chọn thuốc)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCh11SceneView('healed');
                      playMailboxClickSound();
                    }}
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                      ch11SceneView === 'healed'
                        ? 'bg-emerald-400 text-slate-950'
                        : 'text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    2. Cô gái dịu đau dạ dày
                  </button>
                </div>

                {ch11SceneView === 'bar' &&
                  ch11StomachItems.map((item) => {
                    const isRight =
                      ch11StomachSolved &&
                      (item.id === 'nahco3' || item.id === 'medicine') &&
                      ch11StomachPicked === item.id;
                    const isWrong = !ch11StomachSolved && ch11StomachPicked === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handlePickCh11Stomach(item.id)}
                        style={{ left: `${item.leftPct}%`, top: `${item.topPct}%` }}
                        className={`absolute -translate-x-1/2 z-10 px-2.5 py-1 text-[11px] font-mono font-bold border-2 rounded shadow-lg transition-transform hover:scale-105 cursor-pointer whitespace-nowrap flex items-center gap-1 ${
                          isRight
                            ? 'bg-emerald-950/95 border-emerald-400 text-emerald-200'
                            : isWrong
                            ? 'bg-rose-950/95 border-rose-400 text-rose-200'
                            : 'bg-slate-950/90 border-sky-300 text-sky-100 hover:bg-slate-900'
                        }`}
                      >
                        {isRight && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                        {isWrong && <XCircle className="w-3.5 h-3.5 text-rose-400" />}
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
              </>
            )}

            {chapter.id === 'chuong-14' && (
              <div className="absolute top-4 left-4 z-10 flex items-center gap-1 p-1 rounded-lg bg-slate-950/85 border border-sky-400/60 backdrop-blur-xs">
                <button
                  type="button"
                  onClick={() => setCh14SceneView('nap')}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                    ch14SceneView === 'nap'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  Ngủ gật · Thanh năng lượng
                </button>
                <button
                  type="button"
                  onClick={() => setCh14SceneView('wake')}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                    ch14SceneView === 'wake'
                      ? 'bg-sky-500 text-slate-950'
                      : 'text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  Minh lay vai đánh thức
                </button>
              </div>
            )}

            {chapter.id === 'chuong-15' && (
              <div className="absolute top-4 left-4 z-10 flex items-center gap-1 p-1 rounded-lg bg-slate-950/85 border border-emerald-400/70 backdrop-blur-xs">
                <button
                  type="button"
                  onClick={() => setCh15SceneView('shelf')}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                    ch15SceneView === 'shelf'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  Sách “Khu Rừng Muôn Loài”
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCh15SceneView('portal');
                    playSuccessChimeSound();
                  }}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                    ch15SceneView === 'portal'
                      ? 'bg-amber-400 text-slate-950'
                      : 'text-emerald-200 hover:bg-slate-800'
                  }`}
                >
                  Mở sách bước vào thế giới →
                </button>
              </div>
            )}

            {chapter.id === 'chuong-16' && (
              <div className="absolute top-4 left-4 z-10 flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-950/88 border border-emerald-400/70 backdrop-blur-xs">
                <button
                  type="button"
                  onClick={() => setCh16SceneView('meeting')}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                    ch16SceneView === 'meeting'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  Gặp Mèo Dẫn Đường
                </button>
                {(ch2Outfit === 'ranger' || ch2Outfit === 'knight') && (
                  <button
                    type="button"
                    onClick={() => setCh16SceneView('outfit')}
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                      ch16SceneView === 'outfit'
                        ? 'bg-amber-400 text-slate-950'
                        : 'text-amber-200 hover:bg-slate-800'
                    }`}
                  >
                    {ch2Outfit === 'ranger'
                      ? 'Áo Choàng Thám Hiểm'
                      : 'Giáp Hiệp Sĩ Tri Thức'}
                  </button>
                )}
              </div>
            )}

            {activeChapterIndex >= 15 &&
              activeChapterIndex <= 20 &&
              chapter.id !== 'chuong-16' &&
              ch2Outfit && (
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-950/88 border border-amber-400/75 text-[11px] font-semibold text-amber-200 backdrop-blur-xs">
                  {(ch2Outfit === 'ranger' || ch2Outfit === 'knight') && (
                    <img
                      src={
                        ch2Outfit === 'ranger'
                          ? PIXEL_BACKDROPS.ch2OutfitRanger
                          : PIXEL_BACKDROPS.ch2OutfitKnight
                      }
                      alt={
                        ch2Outfit === 'ranger'
                          ? 'Áo Choàng Thám Hiểm Rừng'
                          : 'Giáp Hiệp Sĩ Tri Thức'
                      }
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 rounded object-cover object-top border border-amber-300/70 shrink-0"
                    />
                  )}
                  <span>
                    Đang mặc:{' '}
                    {ch2Outfit === 'ranger'
                      ? 'Áo Choàng Thám Hiểm Rừng'
                      : ch2Outfit === 'knight'
                      ? 'Giáp Hiệp Sĩ Tri Thức'
                      : 'Đồng phục Học sinh'}
                  </span>
                </div>
              )}

            {backpackSnapshot && (
              <button
                type="button"
                onClick={() => {
                  playMailboxClickSound();
                  setBackpackOpen(true);
                }}
                aria-label={`Mở balo của ${displayPlayerName} để xem tiền và vật phẩm`}
                className="absolute top-4 right-4 z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950/90 hover:bg-slate-900 text-amber-100 border border-amber-400/70 shadow-lg backdrop-blur-sm text-xs font-semibold transition-transform hover:scale-[1.02] cursor-pointer"
              >
                <Backpack className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Balo</span>
                <span className="text-amber-300 font-mono tabular-nums">
                  {backpackSnapshot.gold} xu · {backpackSnapshot.items.length} vật phẩm
                </span>
              </button>
            )}

            {/* Measured bottom contrast scrim for caption */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent p-6 pt-16 text-white">
              <div className="flex flex-wrap items-center gap-2 text-xs text-emerald-200 mb-1.5">
                <span>
                  {chapter.storyPart === 2 || activeChapterIndex >= 13
                    ? `Chương 2 · ${chapter.timeOfDay}`
                    : chapter.storyPart === 'intro' || activeChapterIndex <= 6
                    ? `Phần Intro · Cảnh ${activeChapterIndex + 1} / 7`
                    : `Chương 1 · Lạc vào nhà Bà Natri · Cảnh ${activeChapterIndex - 6} / 6`}
                </span>
                <span aria-hidden="true">·</span>
                <span>{chapter.setting}</span>
              </div>
              <p className="text-sm sm:text-base text-white/95 leading-relaxed max-w-xl">
                {chapter.id === 'chuong-1'
                  ? introAlarmSilenced || introMorningReady
                    ? 'Cậu bé đã tắt chuông báo thức và ngồi dậy thay bộ đồng phục đến trường.'
                    : 'Chuông báo thức reo vang khi cậu bé vẫn đang ngủ say trên giường.'
                  : formatAwakened(chapter.caption)}
              </p>
            </div>
          </div>
        </div>

        {/* Right Narrative Column (5 cols) */}
        <article className="lg:col-span-5 bg-white border border-sky-200 shadow-sm rounded-xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <h2 className="font-display text-2xl font-bold text-slate-900 [text-wrap:balance]">
                {chapter.storyPart === 2 || activeChapterIndex >= 13
                  ? `Chương 2 · ${chapter.title}`
                  : chapter.storyPart === 'intro' || activeChapterIndex <= 6
                  ? `Intro · ${chapter.title}`
                  : `Chương 1 · ${chapter.title}`}
              </h2>
              <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                {chapter.storyPart === 2 || activeChapterIndex >= 13
                  ? `Ch.2 · ${activeChapterIndex - 12} / ${STORY_CHAPTERS.length - 13}`
                  : chapter.storyPart === 'intro' || activeChapterIndex <= 6
                  ? `Intro · ${activeChapterIndex + 1} / 7`
                  : `Ch.1 · ${activeChapterIndex - 6} / 6`}
              </span>
            </div>

            <div className="mt-5 space-y-3.5 text-[15px] leading-relaxed text-slate-700">
              {chapter.blocks.map((block, index) => {
                const allowPersonalizeBlock =
                  activeChapterIndex > 5 || (activeChapterIndex === 5 && index >= 2);
                const blockText = formatAwakened(block.text, allowPersonalizeBlock);
                const blockSpeaker =
                  block.speaker && allowPersonalizeBlock && isProtagonistSpeaker(block.speaker, playerName)
                    ? displayPlayerName
                    : block.speaker;

                const awakeningNameBox =
                  chapter.id === 'chuong-6' && index === 0 && onChangePlayerName ? (
                    <div className="pt-1">
                      <SystemAwakeningNameCard
                        playerName={playerName}
                        onConfirmName={(name) => {
                          onChangePlayerName(name);
                          playSuccessChimeSound();
                          triggerAppScreenShake('celebrate');
                        }}
                      />
                    </div>
                  ) : null;

                if (block.type === 'sound') {
                  return (
                    <React.Fragment key={index}>
                      <div className="py-1">
                        <button
                          type="button"
                          onClick={triggerMorningChime}
                          className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-lg border text-sm font-semibold transition-all cursor-pointer ${
                            chimeActive
                              ? 'bg-amber-50 border-amber-300 text-amber-800 scale-[1.02]'
                              : 'bg-sky-50 border-sky-200 text-sky-900 hover:bg-amber-50/70'
                          }`}
                        >
                          <Bell className="w-4 h-4 text-amber-600" />
                          <span>{blockText}</span>
                        </button>
                      </div>
                      {awakeningNameBox}
                    </React.Fragment>
                  );
                }

                if (block.type === 'score') {
                  return (
                    <div
                      key={index}
                      className="p-4 rounded-lg bg-red-50/70 border border-red-200 flex items-center justify-between gap-4"
                    >
                      <p className="text-slate-800 text-sm leading-relaxed">
                        {blockText}
                      </p>
                      <div className="shrink-0 w-14 h-14 rounded-lg bg-white border border-red-200 flex flex-col items-center justify-center">
                        <span className="font-display text-2xl font-bold text-red-600 tabular-nums leading-none">
                          4
                        </span>
                        <span className="text-[11px] font-medium text-red-600 mt-0.5">
                          điểm
                        </span>
                      </div>
                    </div>
                  );
                }

                if (block.type === 'knowledge-bars' && block.bars) {
                  return (
                    <div
                      key={index}
                      className="p-4 rounded-lg bg-gradient-to-br from-sky-50 to-emerald-50 text-slate-900 border-2 border-sky-300 space-y-2.5"
                    >
                      <p className="font-mono text-[11px] font-semibold text-emerald-700">
                        {blockText}
                      </p>
                      {block.bars.map((bar, bIdx) => (
                        <div key={bIdx} className="space-y-1">
                          <div className="flex items-center justify-between text-xs font-mono">
                            <span className="text-slate-800 font-medium">
                              {formatAwakened(bar.label, allowPersonalizeBlock)}
                            </span>
                            <span className="text-amber-700 font-semibold tabular-nums">
                              {bar.percent}%{bar.levelNote ? ` · ${bar.levelNote}` : ''}
                            </span>
                          </div>
                          <div className="h-2.5 w-full bg-white border border-sky-200 rounded-sm overflow-hidden">
                            <div
                              className={`h-full transition-all ${
                                bar.percent >= 70
                                  ? 'bg-emerald-500'
                                  : bar.percent >= 50
                                  ? 'bg-sky-500'
                                  : 'bg-amber-500'
                              }`}
                              style={{ width: `${bar.percent}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                }

                if (block.type === 'quest' && block.quest) {
                  return (
                    <div
                      key={index}
                      className="p-4 rounded-lg bg-emerald-50 border border-emerald-300 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-800">
                          <ScrollText className="w-3.5 h-3.5" />
                          {formatAwakened(block.quest.badge, allowPersonalizeBlock)}
                        </span>
                        <Sparkles className="w-4 h-4 text-amber-500" />
                      </div>
                      <p className="font-display text-base font-bold text-slate-900">
                        {formatAwakened(block.quest.title, allowPersonalizeBlock)}
                      </p>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {formatAwakened(block.quest.description, allowPersonalizeBlock)}
                      </p>
                      <ul className="space-y-1 text-xs text-slate-800">
                        {block.quest.objectives.map((obj, oIdx) => (
                          <li key={oIdx}>{formatAwakened(obj, allowPersonalizeBlock)}</li>
                        ))}
                      </ul>
                      <p className="font-mono text-xs font-semibold text-amber-700 pt-1">
                        {formatAwakened(block.quest.reward, allowPersonalizeBlock)}
                      </p>
                    </div>
                  );
                }

                if (block.type === 'dialogue') {
                  const isBoy = isProtagonistSpeaker(blockSpeaker, playerName);
                  const isMom = blockSpeaker === 'Mẹ';
                  const isCat = blockSpeaker === 'Mèo Dẫn Đường';
                  const isMinh = blockSpeaker === 'Minh';
                  const isNatri = blockSpeaker === 'Bà Natri';
                  const isSystem = blockSpeaker === 'Hệ thống';
                  return (
                    <div
                      key={index}
                      className={`p-3.5 rounded-lg border ${
                        isSystem || isNatri
                          ? 'bg-emerald-50/70 border-emerald-200'
                          : isBoy
                          ? 'bg-sky-50/60 border-sky-200'
                          : isMom || isCat || isMinh
                          ? 'bg-amber-50/60 border-amber-200'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <p className="text-xs font-semibold text-slate-600 mb-1">
                        {blockSpeaker}
                      </p>
                      <p className="text-slate-900">{blockText}</p>
                    </div>
                  );
                }

                if (chapter.id === 'chuong-10' && index >= 0 && index <= 4) {
                  const isOpened = Boolean(ch10OpenedLetters[index]);
                  const letterKey = `letter-${index + 1}` as SecretLetterKey;
                  return (
                    <div
                      key={index}
                      className={`p-3.5 rounded-lg border transition-colors ${
                        isOpened
                          ? 'bg-emerald-50/75 border-emerald-300'
                          : 'bg-amber-50/85 border-amber-300'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-slate-900">
                          <Mail className="w-3.5 h-3.5 text-amber-600" />
                          <span>Mật Thư {index + 1} / 5</span>
                        </span>
                        <div className="flex items-center gap-1.5">
                          {!isOpened ? (
                            <button
                              type="button"
                              onClick={() => handleOpenCh10Letter(index)}
                              className="px-3 py-1 text-xs font-bold rounded-md bg-amber-400 hover:bg-amber-300 text-slate-950 cursor-pointer whitespace-nowrap"
                            >
                              Bấm tự mở Mật Thư {index + 1}
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setReviewLetterId(letterKey)}
                              className="px-2.5 py-1 text-xs font-semibold rounded-md bg-white hover:bg-emerald-100 border border-emerald-300 text-emerald-900 cursor-pointer whitespace-nowrap"
                            >
                              Xem minh họa Mật Thư {index + 1}
                            </button>
                          )}
                        </div>
                      </div>
                      {isOpened ? (
                        <p className="mt-2 text-sm text-slate-900 leading-relaxed">{blockText}</p>
                      ) : (
                        <p className="mt-1.5 text-xs text-amber-900/90">
                          Lá mật thư đang niêm phong — bấm trực tiếp vào nút mở hoặc chọn hòm thư trên bức tranh bên trái để khám phá!
                        </p>
                      )}
                    </div>
                  );
                }

                if (chapter.id === 'chuong-10' && index >= 7 && !ch10DescalerSolved) {
                  return null;
                }

                if (chapter.id === 'chuong-11' && index >= 5 && !ch11StomachSolved) {
                  return null;
                }

                return <p key={index}>{blockText}</p>;
              })}

              {/* Interactive Intro Player Actions inside Phần Intro (Cảnh 1, 2, 4, 7) */}
              {chapter.id === 'chuong-1' && (
                <div className="mt-4 p-4 rounded-xl bg-amber-50/90 border border-amber-300 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-amber-900">
                    Tương tác nhân vật · Chuẩn bị đến trường
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (introAlarmSilenced) {
                          setIntroAlarmSilenced(false);
                          setIntroMorningReady(false);
                          triggerMorningChime();
                        } else {
                          setIntroAlarmSilenced(true);
                          playMailboxClickSound();
                        }
                      }}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        introAlarmSilenced
                          ? 'bg-emerald-600 text-white border-emerald-700'
                          : 'bg-white text-slate-900 border-amber-300 hover:bg-amber-100'
                      }`}
                    >
                      {introAlarmSilenced
                        ? '✓ Đã tắt chuông (đang thay đồ)'
                        : '1. Tắt đồng hồ báo thức'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIntroAlarmSilenced(true);
                        setIntroMorningReady(true);
                        playSuccessChimeSound();
                        triggerAppScreenShake('celebrate');
                      }}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        introMorningReady
                          ? 'bg-emerald-600 text-white border-emerald-700'
                          : 'bg-sky-600 text-white border-sky-700 hover:bg-sky-700'
                      }`}
                    >
                      {introMorningReady
                        ? '✓ Đã mặc đồng phục & đeo khăn quàng đỏ'
                        : '2. Mặc xong đồng phục & đeo khăn quàng đỏ'}
                    </button>
                  </div>
                  {!introAlarmSilenced && (
                    <p className="text-xs text-amber-900/90">
                      Cậu bé vẫn đang ngủ — nhấn tắt chuông để cậu bé dậy thay đồng phục nhé!
                    </p>
                  )}
                  {introMorningReady && (
                    <p className="text-xs sm:text-sm text-emerald-900 bg-white/90 border border-emerald-200 rounded-lg px-3 py-2">
                      <strong>Cậu bé:</strong> &quot;Áo trắng, khăn quàng đỏ chỉnh tề rồi — chào mẹ, con đi học đây!&quot;
                    </p>
                  )}
                </div>
              )}

              {chapter.id === 'chuong-2' && (
                <div className="mt-4 p-4 rounded-xl bg-sky-50/90 border border-sky-300 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-sky-900">
                    Nhập vai cậu bé · Trả lời bạn Minh
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIntroMinhChoice('struggle');
                        playSuccessChimeSound();
                      }}
                      className={`text-left px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border transition-colors cursor-pointer ${
                        introMinhChoice === 'struggle'
                          ? 'bg-sky-600 text-white border-sky-700 font-semibold'
                          : 'bg-white text-slate-800 border-sky-200 hover:bg-sky-100/70'
                      }`}
                    >
                      A. &quot;Tớ được 4 điểm... mấy mô hình với công thức khó hình dung quá.&quot;
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIntroMinhChoice('curious');
                        playSuccessChimeSound();
                        triggerAppScreenShake('celebrate');
                      }}
                      className={`text-left px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border transition-colors cursor-pointer ${
                        introMinhChoice === 'curious'
                          ? 'bg-emerald-600 text-white border-emerald-700 font-semibold'
                          : 'bg-white text-slate-800 border-sky-200 hover:bg-emerald-50'
                      }`}
                    >
                      B. &quot;Tớ được 4 điểm, nhưng giá mà được tự tay làm thí nghiệm thì tớ sẽ hiểu ngay!&quot;
                    </button>
                  </div>
                  {introMinhChoice && (
                    <p className="text-xs sm:text-sm text-slate-900 bg-white/95 border border-sky-200 rounded-lg px-3 py-2">
                      <strong>Bạn Minh:</strong>{' '}
                      {introMinhChoice === 'curious'
                        ? '"Chuẩn luôn! Cố lên nhé, học qua mô hình trực quan chắc chắn sẽ khác hẳn!"'
                        : '"Không sao đâu! Lần sau tụi mình cùng ôn lại từ đầu nhé!"'}
                    </p>
                  )}
                </div>
              )}

              {chapter.id === 'chuong-3' && (
                <div className="mt-4 p-4 rounded-xl bg-amber-50/90 border border-amber-300 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-amber-900">
                    Nhập vai cậu bé · Tâm sự cùng Mẹ trong gian bếp
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIntroMomChoice('experiment');
                        playSuccessChimeSound();
                        triggerAppScreenShake('celebrate');
                      }}
                      className={`text-left px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border transition-colors cursor-pointer ${
                        introMomChoice === 'experiment'
                          ? 'bg-emerald-600 text-white border-emerald-700 font-semibold'
                          : 'bg-white text-slate-800 border-amber-200 hover:bg-amber-100/70'
                      }`}
                    >
                      A. &quot;Dạ, giá mà con được tự tay làm thí nghiệm thì sẽ dễ hình dung hơn nhiều ạ!&quot;
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIntroMomChoice('review');
                        playSuccessChimeSound();
                      }}
                      className={`text-left px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border transition-colors cursor-pointer ${
                        introMomChoice === 'review'
                          ? 'bg-sky-600 text-white border-sky-700 font-semibold'
                          : 'bg-white text-slate-800 border-amber-200 hover:bg-sky-50'
                      }`}
                    >
                      B. &quot;Dạ, con sẽ bình tĩnh ôn lại từng bước từ đầu, không vội nản lòng đâu ạ!&quot;
                    </button>
                  </div>
                  {introMomChoice && (
                    <p className="text-xs sm:text-sm text-amber-950 bg-white/95 border border-amber-200 rounded-lg px-3 py-2">
                      <strong>Mẹ mỉm cười xoa đầu:</strong>{' '}
                      {introMomChoice === 'experiment'
                        ? '"Đúng rồi con! Khi được trực tiếp quan sát thí nghiệm, con sẽ hiểu mọi thứ rất nhanh thôi!"'
                        : '"Mẹ tin con làm được! Cứ kiên nhẫn từng bước một nhé!"'}
                    </p>
                  )}
                </div>
              )}

              {chapter.id === 'chuong-4' && (
                <div className="mt-4 p-4 rounded-xl bg-amber-50/90 border border-amber-300 space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-amber-900">
                    Mini-game · Kéo kiến thức vào đầu cậu bé
                  </p>
                  {!introCh4DragDone || ch4MiniGameActive ? (
                    <p className="text-xs sm:text-sm text-amber-950">
                      Hãy dùng chuột kéo thử các công thức (<strong>H₂O</strong>, <strong>F = m·a</strong>, <strong>I = U / R</strong>...) trên bức tranh bên trái thả vào đầu cậu bé! Xem thử cậu bé có nhồi nhét nổi không nhé.
                    </p>
                  ) : (
                    <>
                      <p className="text-xs sm:text-sm text-rose-800 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                        <strong>Kết quả:</strong> Kéo hoài không vào! Công thức cứ bật ngược ra ngoài khiến cậu bé quá rối trí và cất lên điều ước được tự tay làm thí nghiệm.
                      </p>
                      <div className="flex flex-wrap items-center gap-2 pt-0.5">
                        <button
                          type="button"
                          onClick={() => {
                            setCh4MiniGameActive(true);
                            playMailboxClickSound();
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 cursor-pointer whitespace-nowrap"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Chơi lại mini-game kéo kiến thức</span>
                        </button>
                      </div>
                    </>
                  )}
                  {introFormulaTip && (
                    <p className="text-xs sm:text-sm text-slate-800 bg-white/95 border border-amber-200 rounded-lg px-3 py-2">
                      <strong>Điều ước của cậu bé:</strong> {introFormulaTip}
                    </p>
                  )}
                </div>
              )}

              {chapter.id === 'chuong-5' && (
                <div className="mt-4 p-4 rounded-xl bg-sky-50/90 border border-sky-300 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-sky-900">
                    Tương tác · Giải mã những thanh phần trăm trên đầu
                  </p>
                  <p className="text-xs text-slate-600">
                    Mẹo: Hãy nhấn vào các nút chuyển góc nhìn hoặc chạm trực tiếp vào thanh % trên đầu nhân vật ở bức tranh bên trái!
                  </p>
                  {ch5InspectNote && (
                    <p className="text-xs sm:text-sm text-sky-950 bg-white/95 border border-sky-200 rounded-lg px-3 py-2">
                      <strong>Ghi chú quan sát:</strong> {ch5InspectNote}
                    </p>
                  )}
                  <p className="text-xs sm:text-sm font-semibold text-slate-900">
                    Vì sao Cô giáo 100%, Minh 70%, Bố 60%, Mẹ 30% còn cậu bé chỉ có 20%?
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIntroEnergyDecoded(true);
                        setIntroEnergyWrong(false);
                        playSuccessChimeSound();
                        triggerAppScreenShake('celebrate');
                      }}
                      className={`text-left px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border transition-colors cursor-pointer ${
                        introEnergyDecoded
                          ? 'bg-emerald-600 text-white border-emerald-700 font-semibold'
                          : 'bg-white text-slate-800 border-sky-200 hover:bg-emerald-50'
                      }`}
                    >
                      A. Đó là Thanh Điểm Tri Thức Khoa học tự nhiên của mỗi người
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIntroEnergyWrong(true);
                        playErrorTapSound();
                      }}
                      className="text-left px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border bg-white text-slate-800 border-sky-200 hover:bg-rose-50 transition-colors cursor-pointer"
                    >
                      B. Đó là số giờ ngủ đêm qua của từng người
                    </button>
                  </div>
                  {introEnergyWrong && !introEnergyDecoded && (
                    <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                      Chưa đúng rồi! Gợi ý: Cô giáo dạy KHTN đạt 100%, còn bạn Minh giỏi KHTN nhất lớp đạt 70% đấy.
                    </p>
                  )}
                  {introEnergyDecoded && (
                    <p className="text-xs sm:text-sm text-emerald-950 bg-white/95 border border-emerald-200 rounded-lg px-3 py-2">
                      <strong>Chính xác!</strong> Cậu bé đã nhận ra quy luật của những thanh năng lượng — và sắp kết nối với Hệ Thống Tri Thức!
                    </p>
                  )}
                </div>
              )}

              {chapter.id === 'chuong-6' && (
                <div className="mt-4 p-4 rounded-xl bg-emerald-50/90 border border-emerald-300 space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-emerald-900">
                    Tương tác · Chấp nhận Nhiệm Vụ Tân Thủ
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setIntroQuestAccepted(true);
                        playSuccessChimeSound();
                        triggerAppScreenShake('celebrate');
                      }}
                      className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                        introQuestAccepted
                          ? 'bg-emerald-600 text-white'
                          : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                      }`}
                    >
                      {introQuestAccepted
                        ? '✓ Đã nhận Nhiệm Vụ Tân Thủ!'
                        : 'Chấp nhận Nhiệm Vụ Tân Thủ'}
                    </button>
                    {introQuestAccepted && (
                      <button
                        type="button"
                        onClick={() => {
                          playMailboxClickSound();
                          onSelectChapter(6);
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-sky-600 hover:bg-sky-700 text-white cursor-pointer whitespace-nowrap"
                      >
                        <span>Chạy vào Tiệm Sách Mộng Mơ</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              )}

              {chapter.id === 'chuong-7' && (
                <div className="mt-4 p-4 rounded-xl bg-emerald-50 border border-emerald-300 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-emerald-900">
                    Tương tác · Chạm tay vào Quyển Sách Cổ phát sáng
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setIntroBookTouched(true);
                        playAllLettersVictorySound();
                        triggerAppScreenShake('celebrate');
                      }}
                      className={`px-4 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                        introBookTouched
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-sm'
                      }`}
                    >
                      {introBookTouched
                        ? '✓ Đã chạm tay vào sách “Vương Quốc Axit”!'
                        : 'Chạm tay vào quyển sách “Vương Quốc Axit”'}
                    </button>
                    {introBookTouched && (
                      <button
                        type="button"
                        onClick={() => {
                          playSuccessChimeSound();
                          onSelectChapter(7);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-bold rounded-lg bg-sky-600 hover:bg-sky-700 text-white shadow-sm cursor-pointer whitespace-nowrap"
                      >
                        <span>Bước vào Chương 1 · Nhà Bà Natri</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  {introBookTouched && (
                    <p className="text-xs sm:text-sm text-emerald-950 bg-white/90 border border-emerald-200 rounded-lg px-3 py-2">
                      <strong>VÙUU!</strong> Vòng xoáy ánh sáng xanh ngọc bùng lên, mở cổng đưa {displayPlayerName} xuyên thẳng vào Vương Quốc Axit!
                    </p>
                  )}
                </div>
              )}

              {chapter.id === 'chuong-10' && (
                <div className="mt-4 p-4 rounded-xl bg-sky-50/90 border border-sky-300 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-wide text-sky-900">
                      Tương tác · Tự mở 5 Mật Thư & Chọn đồ tẩy cặn CaCO₃
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setCh10OpenedLetters([false, false, false, false, false]);
                        setCh10DescalerSolved(false);
                        setCh10DescalerPicked(null);
                        setCh10SceneView('vault');
                        playMailboxClickSound();
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-md bg-white border border-sky-200 text-slate-700 hover:bg-sky-100 cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Chơi lại cảnh này</span>
                    </button>
                  </div>
                  <p className="text-xs text-slate-700">
                    Tiến độ Nhà Kho: <strong>{ch10OpenedLetters.filter(Boolean).length} / 5</strong> lá mật thư đã tự mở. Sau đó chọn đúng dung dịch trên Quầy Pha Chế để tẩy sạch cặn bình đun cho Bác Mice!
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {ch10DescalerItems.map((item) => {
                      const isRight = ch10DescalerSolved && item.id === 'vinegar';
                      const isWrong = !ch10DescalerSolved && ch10DescalerPicked === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handlePickCh10Descaler(item.id)}
                          className={`px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                            isRight
                              ? 'bg-emerald-600 text-white border-emerald-700'
                              : isWrong
                              ? 'bg-rose-50 text-rose-800 border-rose-300'
                              : 'bg-white text-slate-800 border-sky-200 hover:bg-amber-50 hover:border-amber-300'
                          }`}
                        >
                          {isRight ? `✓ ${item.label}` : item.label}
                        </button>
                      );
                    })}
                  </div>
                  {ch10DescalerPicked && (
                    <p
                      className={`text-xs sm:text-sm rounded-lg px-3 py-2 border ${
                        ch10DescalerSolved
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                          : 'bg-rose-50 border-rose-200 text-rose-900'
                      }`}
                    >
                      {ch10DescalerItems.find((i) => i.id === ch10DescalerPicked)?.hint}
                    </p>
                  )}
                </div>
              )}

              {chapter.id === 'chuong-11' && (
                <div className="mt-4 p-4 rounded-xl bg-sky-50/90 border border-sky-300 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-wide text-sky-900">
                      Tương tác · Tự chọn cách giúp cô gái dịu đau dạ dày
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setCh11StomachSolved(false);
                        setCh11StomachPicked(null);
                        setCh11SceneView('bar');
                        playMailboxClickSound();
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-md bg-white border border-sky-200 text-slate-700 hover:bg-sky-100 cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Chọn lại</span>
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {ch11StomachItems.map((item) => {
                      const isRight =
                        ch11StomachSolved &&
                        (item.id === 'nahco3' || item.id === 'medicine') &&
                        ch11StomachPicked === item.id;
                      const isWrong = !ch11StomachSolved && ch11StomachPicked === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handlePickCh11Stomach(item.id)}
                          className={`px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                            isRight
                              ? 'bg-emerald-600 text-white border-emerald-700'
                              : isWrong
                              ? 'bg-rose-50 text-rose-800 border-rose-300'
                              : 'bg-white text-slate-800 border-sky-200 hover:bg-sky-100/70'
                          }`}
                        >
                          {isRight ? `✓ ${item.label}` : item.label}
                        </button>
                      );
                    })}
                  </div>
                  {ch11StomachPicked && (
                    <p
                      className={`text-xs sm:text-sm rounded-lg px-3 py-2 border ${
                        ch11StomachSolved
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                          : 'bg-rose-50 border-rose-200 text-rose-900'
                      }`}
                    >
                      {ch11StomachItems.find((i) => i.id === ch11StomachPicked)?.hint}
                    </p>
                  )}
                </div>
              )}

              {/* Interactive Chương 2 Cảnh 2..7 Modules */}
              {chapter.id === 'chuong-16' && (() => {
                const currentGold = backpackSnapshot?.gold ?? 10;
                const hasBoughtPaidOutfit = ch2PurchasedOutfits.some((id) => id !== 'uniform');
                const handleBuyOrEquipOutfit = (optId: Ch2OutfitId, price: number) => {
                  const alreadyOwned = ch2PurchasedOutfits.includes(optId);
                  if (!alreadyOwned && currentGold < price) {
                    setCh2ShopWarning(
                      `Không đủ Tiền Vàng! Bộ này giá ${price} xu nhưng bạn chỉ còn ${currentGold} xu.`
                    );
                    playErrorTapSound();
                    triggerAppScreenShake('error');
                    return;
                  }
                  setCh2ShopWarning(null);
                  if (!alreadyOwned) {
                    setCh2PurchasedOutfits((prev) =>
                      prev.includes(optId) ? prev : [...prev, optId]
                    );
                  }
                  setCh2Outfit(optId);
                  setCh16SceneView('meeting');
                  playSuccessChimeSound();
                  triggerAppScreenShake('celebrate');
                };

                return (
                  <div className="mt-4 p-4 rounded-xl bg-emerald-50 border border-emerald-300 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-900">
                        Cửa hàng Mèo Dẫn Đường · Chọn &amp; Thay Trang Phục
                      </p>
                      <div className="flex items-center gap-2 text-xs font-semibold text-amber-900 tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Coins className="w-3.5 h-3.5 text-amber-600" />
                          Hiện có: {currentGold} xu
                        </span>
                        {hasBoughtPaidOutfit && (
                          <button
                            type="button"
                            onClick={() => {
                              setCh2PurchasedOutfits(['uniform']);
                              setCh2Outfit(null);
                              setCh2ShopWarning(null);
                              setCh16SceneView('meeting');
                              playMailboxClickSound();
                            }}
                            className="px-2 py-1 text-[11px] font-semibold rounded border border-amber-300 bg-white hover:bg-amber-50 text-amber-900 cursor-pointer whitespace-nowrap"
                          >
                            Chọn lại (10 xu)
                          </button>
                        )}
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-emerald-950 font-medium">
                      Mèo Dẫn Đường: &quot;Trước tiên, bạn muốn mua và thay trang phục mới không? (Giá xếp từ rẻ đến mắc, chọn xong sẽ thay lên người cậu ngay!)&quot;
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {CH2_FOREST_OUTFITS.map((opt) => {
                        const isEquipped = ch2Outfit === opt.id;
                        const isOwned = ch2PurchasedOutfits.includes(opt.id);
                        const canAfford = isOwned || currentGold >= opt.price;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleBuyOrEquipOutfit(opt.id, opt.price)}
                            className={`text-left rounded-lg border p-2.5 transition-colors cursor-pointer flex flex-col justify-between gap-2 ${
                              isEquipped
                                ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                                : !canAfford
                                ? 'bg-slate-100 text-slate-500 border-slate-300'
                                : 'bg-white text-slate-900 border-emerald-200 hover:bg-emerald-100/70'
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <img
                                src={opt.thumbImg}
                                alt={opt.title}
                                referrerPolicy="no-referrer"
                                className="w-12 h-12 rounded object-cover object-top border border-emerald-300/70 shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="text-xs font-bold leading-snug">
                                  {opt.title}
                                </p>
                                <p
                                  className={`text-[11px] font-mono font-bold tabular-nums mt-0.5 ${
                                    isEquipped ? 'text-amber-200' : 'text-amber-700'
                                  }`}
                                >
                                  {opt.tierLabel}
                                </p>
                              </div>
                            </div>
                            <p
                              className={`text-[11px] leading-snug ${
                                isEquipped ? 'text-emerald-100' : 'text-slate-600'
                              }`}
                            >
                              {opt.subtitle}
                            </p>
                            <span
                              className={`inline-flex items-center justify-center px-2.5 py-1 rounded text-[11px] font-bold whitespace-nowrap ${
                                isEquipped
                                  ? 'bg-emerald-800 text-white'
                                  : isOwned
                                  ? 'bg-emerald-100 text-emerald-900'
                                  : canAfford
                                  ? 'bg-amber-400 text-slate-950'
                                  : 'bg-rose-100 text-rose-800'
                              }`}
                            >
                              {isEquipped
                                ? '✓ Đang mặc'
                                : isOwned
                                ? 'Đã mua · Mặc ngay'
                                : `Mua & mặc · ${opt.price} xu`}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {ch2ShopWarning && (
                      <p className="text-xs text-rose-900 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2 font-medium">
                        {ch2ShopWarning}
                      </p>
                    )}

                    {ch2Outfit && (
                      <p className="text-xs sm:text-sm text-emerald-950 bg-white/95 border border-emerald-200 rounded-lg px-3 py-2">
                        {CH2_FOREST_OUTFITS.find((o) => o.id === ch2Outfit)?.reply}
                      </p>
                    )}

                    <div className="pt-1 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setCh2BookClaimed(true);
                          playSuccessChimeSound();
                          triggerAppScreenShake('celebrate');
                        }}
                        className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          ch2BookClaimed
                            ? 'bg-emerald-600 text-white'
                            : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                        }`}
                      >
                        {ch2BookClaimed
                          ? '✓ Đã nhận Sách kiến thức: Quần thể sinh vật'
                          : 'Mở tay nhận Sách kiến thức: Quần thể sinh vật'}
                      </button>
                    </div>
                    {ch2BookClaimed && (
                      <p className="text-xs sm:text-sm text-emerald-950 bg-white/95 border border-emerald-200 rounded-lg px-3 py-2">
                        <strong>Hệ thống:</strong> &quot;Sách kiến thức đã vào balo! Đi tiếp trên đường mòn để gặp Thần Sóc.&quot;
                      </p>
                    )}
                  </div>
                );
              })()}

              {(chapter.id === 'chuong-17' ||
                chapter.id === 'chuong-18' ||
                chapter.id === 'chuong-20') && (
                <div className="mt-4 space-y-3">
                  {FOREST_POPULATION_QUESTIONS.map((q, qIdx) => {
                    if (q.sceneId !== chapter.id) return null;
                    const solved = Boolean(ch2QuizSolved[qIdx]);
                    const wrongChoice = ch2QuizWrongChoice[qIdx] ?? null;
                    return (
                      <div
                        key={q.id}
                        className={`p-4 rounded-xl border space-y-2.5 ${
                          solved
                            ? 'bg-emerald-50/90 border-emerald-300'
                            : 'bg-sky-50/90 border-sky-300'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-emerald-900">
                            {q.numberLabel} · {q.guardianName}
                          </span>
                          {solved && (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Đã vượt qua
                            </span>
                          )}
                        </div>
                        {q.situationNote && (
                          <p className="text-xs text-sky-900 bg-white/80 border border-sky-200 rounded-md px-2.5 py-1.5 italic">
                            {q.situationNote}
                          </p>
                        )}
                        <p className="text-sm font-semibold text-slate-900">{q.question}</p>
                        <div className="grid grid-cols-1 gap-2">
                          {q.options.map((opt, optIdx) => {
                            const isRight = solved && optIdx === q.correctIndex;
                            const isWrong = !solved && wrongChoice === optIdx;
                            return (
                              <button
                                key={opt.letter}
                                type="button"
                                disabled={solved}
                                onClick={() => handleSelectCh2Quiz(qIdx, optIdx)}
                                className={`text-left px-3 py-2 text-xs sm:text-sm rounded-lg border transition-colors cursor-pointer disabled:cursor-default ${
                                  isRight
                                    ? 'bg-emerald-600 text-white border-emerald-700 font-semibold'
                                    : isWrong
                                    ? 'bg-rose-50 text-rose-900 border-rose-300 font-medium'
                                    : 'bg-white text-slate-800 border-slate-200 hover:bg-emerald-50 hover:border-emerald-300'
                                }`}
                              >
                                <span className="font-mono font-bold mr-1.5">{opt.letter}.</span>
                                {opt.text}
                              </button>
                            );
                          })}
                        </div>
                        {wrongChoice !== null && !solved && (
                          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-900 space-y-1">
                            <p className="font-bold">{q.wrongDialogue}</p>
                            <p>{q.wrongExplanations[wrongChoice]}</p>
                            <p className="text-amber-900 font-medium pt-0.5">
                              Gợi ý: {q.rightCue}
                            </p>
                          </div>
                        )}
                        {solved && (
                          <p className="p-2.5 rounded-lg bg-white border border-emerald-200 text-xs sm:text-sm text-emerald-950 font-medium">
                            {q.rightDialogue}
                          </p>
                        )}
                      </div>
                    );
                  })}

                  {chapter.id === 'chuong-18' &&
                    ch2QuizSolved[2] &&
                    ch2QuizSolved[3] && (
                      <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-xs sm:text-sm text-amber-950 font-medium">
                        ✦ Đã nhận <strong>Sách phép thuật: Lửa và Sét</strong> &amp; <strong>+5 điểm Trí tuệ</strong> (Thanh Trí tuệ: 30%)!
                      </div>
                    )}

                  {chapter.id === 'chuong-20' &&
                    ch2QuizSolved[4] &&
                    ch2QuizSolved[5] &&
                    ch2QuizSolved[6] && (
                      <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-xs sm:text-sm text-amber-950 font-medium">
                        ✦ <strong>Hệ thống:</strong> &quot;Bạn nhận được +20 điểm Trí tuệ (tổng đạt tối đa 100%). Cánh cổng ánh sáng đã mở!&quot;
                      </div>
                    )}
                </div>
              )}

              {chapter.id === 'chuong-19' && (
                <div className="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-300 space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-amber-900">
                    Tương tác · Dùng Sách Phép Thuật vượt đầm lầy
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCh2SwampCleared(true);
                      playAllLettersVictorySound();
                      triggerAppScreenShake('celebrate');
                    }}
                    className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                      ch2SwampCleared
                        ? 'bg-emerald-600 text-white'
                        : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                    }`}
                  >
                    {ch2SwampCleared
                      ? '✓ Đã tung phép Lửa & Sét hạ toàn bộ quái vật!'
                      : 'Mở sách tung phép Lửa & Sét!'}
                  </button>
                  {ch2SwampCleared && (
                    <p className="text-xs sm:text-sm text-emerald-950 bg-white border border-emerald-200 rounded-lg px-3 py-2">
                      <strong>Hệ thống:</strong> &quot;Quái vật cuối cùng đã tan biến! Phát hiện một thực thể mạnh mẽ phía trước.&quot;
                    </p>
                  )}
                </div>
              )}

              {chapter.id === 'chuong-21' && (
                <div className="mt-4 p-4 rounded-xl bg-emerald-50 border border-emerald-300 space-y-1.5">
                  <p className="font-mono text-xs font-bold text-emerald-800">
                    ✦ HOÀN THÀNH HÀNH TRÌNH TRÍ TUỆ · 100% ✦
                  </p>
                  <p className="text-xs sm:text-sm text-emerald-950">
                    Thanh Trí tuệ đã đầy 100%, quyển <strong>Sinh học 8</strong> nằm yên trên bàn học dưới ánh nắng ban mai rực rỡ!
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Chapter Navigation Footer */}
          <div className="mt-6 pt-5 border-t border-slate-200 space-y-4">
            <p className="text-xs text-slate-500 leading-relaxed">
              {formatAwakened(chapter.reflectionPrompt)}
            </p>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={activeChapterIndex === 0}
                onClick={() => onSelectChapter(activeChapterIndex - 1)}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>
                  {activeChapterIndex === 7
                    ? 'Về Phần Intro'
                    : activeChapterIndex === 13
                    ? 'Về Chương 1'
                    : 'Cảnh trước'}
                </span>
              </button>

              {activeChapterIndex < STORY_CHAPTERS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    triggerAppScreenShake('celebrate');
                    onSelectChapter(activeChapterIndex + 1);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg text-white shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeChapterIndex === 12
                      ? 'bg-emerald-600 hover:bg-emerald-700'
                      : 'bg-sky-600 hover:bg-sky-700'
                  }`}
                >
                  <span>
                    {activeChapterIndex === 6
                      ? 'Vào Chương 1 · Nhà Bà Natri'
                      : activeChapterIndex < 6
                      ? `Intro · Cảnh ${activeChapterIndex + 2}`
                      : activeChapterIndex === 12
                      ? 'Sang Chương 2 · Vài ngày sau'
                      : activeChapterIndex === 13
                      ? 'Chương 2 · Cảnh 1b'
                      : chapter.storyPart === 2 || activeChapterIndex >= 14
                      ? `Chương 2 · Cảnh ${activeChapterIndex - 12}`
                      : `Chương 1 · Cảnh ${activeChapterIndex - 5}`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenVideo}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Xem phim Khu Rừng Muôn Loài</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </article>
      </div>

      {/* Interactive 4 Mật thư RPG Challenge directly embedded in Chapter 13 */}
      {chapter.id === 'chuong-13' && (
        <div className="mt-8">
          <MorningRpgChallengeStage
            questions={ACID_THEORY_CHALLENGES}
            activeIdx={ch13Idx}
            solvedList={ch13Solved}
            wrongIdx={ch13WrongIdx}
            wrongTick={ch13WrongTick}
            reactionTrigger={ch13ReactionTrigger}
            knowledgePercent={backpackSnapshot?.knowledgePercent ?? Math.max(0, 20 - ch13PenaltyCount)}
            playerName={playerName}
            onOpenRelatedLetter={(letterId) => setReviewLetterId(letterId)}
            onSelectQuestion={(idx) => {
              setCh13Idx(idx);
              setCh13WrongIdx(null);
              setCh13WrongTick(0);
            }}
            onSelectOption={handleCh13SelectOption}
            onReplayReaction={() => {
              setCh13ReactionTrigger((n) => n + 1);
              playAcidDropFizzSound();
            }}
            onNextStep={() => {
              if (ch13Idx < ACID_THEORY_CHALLENGES.length - 1) {
                setCh13Idx(ch13Idx + 1);
                setCh13WrongIdx(null);
                setCh13WrongTick(0);
              } else {
                onOpenLab();
              }
            }}
            nextButtonLabel={
              ch13Idx < ACID_THEORY_CHALLENGES.length - 1
                ? 'Câu tiếp theo'
                : 'Mở Vương Quốc Axit nhận thưởng'
            }
          />
        </div>
      )}
      {backpackSnapshot && (
        <BoyBackpackModal
          isOpen={backpackOpen}
          onClose={() => setBackpackOpen(false)}
          gold={backpackSnapshot.gold}
          collectedChapterTitle={backpackSnapshot.collectedChapterTitle}
          knowledgePercent={backpackSnapshot.knowledgePercent}
          playerName={playerName}
          ch2Outfit={ch2Outfit}
          items={backpackSnapshot.items}
          contextLabel={`Chương ${chapter.number} · ${chapter.title}`}
        />
      )}
      {reviewLetterId && (() => {
        const reviewLetter = SECRET_LETTER_CARDS.find((l) => l.id === reviewLetterId);
        if (!reviewLetter) return null;
        return (
          <SecretLetterInfographicModal
            letter={reviewLetter}
            visualMode={reviewVisualMode}
            onChangeVisualMode={setReviewVisualMode}
            unlockedIds={SECRET_LETTER_CARDS.map((l) => l.id)}
            onNavigateLetter={(nextId) => setReviewLetterId(nextId)}
            reviewReason={`${hasCustomName ? displayPlayerName : 'Bạn'} vừa chọn đáp án chưa đúng (-1% Điểm tri thức)! Hãy đọc gợi ý dưới đây để tự suy luận và chọn lại đáp án.`}
            hintFocus={getHintFocusForChallenge(ACID_THEORY_CHALLENGES[ch13Idx]?.id || '')}
            closeButtonLabel="Quay lại sửa đáp án"
            onClose={() => setReviewLetterId(null)}
          />
        );
      })()}
    </section>
  );
};
