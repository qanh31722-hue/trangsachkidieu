import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, RotateCcw, XCircle } from 'lucide-react';
import {
  ACID_THEORY_CHALLENGES,
  QUIZ_QUESTIONS,
  SECRET_LETTER_CARDS,
  SecretLetterKey,
} from '../data/storyData';
import { SimTab } from './ScienceLabSection';
import { MorningRpgChallengeStage } from './MorningRpgChallengeStage';
import {
  getHintFocusForChallenge,
  SecretLetterInfographicModal,
} from './SecretLetterInfographicModal';
import {
  playAcidDropFizzSound,
  playErrorTapSound,
  playPaperFlipSound,
} from '../utils/soundEffects';
import { triggerAppScreenShake } from '../utils/screenShake';

interface PracticeQuizSectionProps {
  onJumpToSim: (sim: SimTab) => void;
}

type QuizMode = 'acid' | 'science';

export const PracticeQuizSection: React.FC<PracticeQuizSectionProps> = ({
  onJumpToSim,
}) => {
  const [quizMode, setQuizMode] = useState<QuizMode>('acid');

  // Interactive 4 Acid Mật Thư state
  const [acidIdx, setAcidIdx] = useState(0);
  const [acidSolved, setAcidSolved] = useState<boolean[]>([false, false, false, false]);
  const [acidWrongIdx, setAcidWrongIdx] = useState<number | null>(null);
  const [acidWrongTick, setAcidWrongTick] = useState(0);
  const [acidKnowledge, setAcidKnowledge] = useState(20);
  const [acidReactionTrigger, setAcidReactionTrigger] = useState(0);
  const [acidSummary, setAcidSummary] = useState(false);
  const [reviewLetterId, setReviewLetterId] = useState<SecretLetterKey | null>(null);
  const [reviewVisualMode, setReviewVisualMode] = useState<'video' | 'image'>('video');

  // Original 6 General Science questions state
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showSummary, setShowSummary] = useState(false);

  const activeAcidQ = ACID_THEORY_CHALLENGES[acidIdx];
  const isAcidSolved = acidSolved[acidIdx];
  const acidSolvedCount = acidSolved.filter(Boolean).length;

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];
  const chosenOption = selectedAnswers[currentQuestion.id];
  const hasAnsweredCurrent = chosenOption !== undefined;
  const totalAnswered = Object.keys(selectedAnswers).length;

  const correctCount = QUIZ_QUESTIONS.reduce((acc, q) => {
    return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  // Convert 0-6 score to Vietnamese 10-point school scale
  const scoreOutOfTen = ((correctCount / QUIZ_QUESTIONS.length) * 10).toFixed(1);

  const handleSelectAcidOption = (optionIdx: number) => {
    if (isAcidSolved) return;
    if (optionIdx === activeAcidQ.correctIndex) {
      const nextSolved = acidSolved.map((v, i) => (i === acidIdx ? true : v));
      setAcidWrongIdx(null);
      setAcidWrongTick(0);
      setAcidReactionTrigger((n) => n + 1);
      setAcidSolved(nextSolved);
      if (nextSolved.every(Boolean)) {
        setAcidKnowledge((k) => Math.min(100, k + 5));
        triggerAppScreenShake('celebrate');
      }
      playAcidDropFizzSound();
    } else {
      setAcidWrongIdx(optionIdx);
      setAcidWrongTick((n) => n + 1);
      setAcidKnowledge((k) => Math.max(0, k - 1));
      playErrorTapSound();
      triggerAppScreenShake('error');
    }
  };

  const handleNextAcid = () => {
    if (acidIdx < ACID_THEORY_CHALLENGES.length - 1) {
      setAcidIdx((i) => i + 1);
      setAcidWrongIdx(null);
      setAcidWrongTick(0);
      playPaperFlipSound();
    } else {
      setAcidSummary(true);
    }
  };

  const handleResetAcid = () => {
    setAcidIdx(0);
    setAcidSolved([false, false, false, false]);
    setAcidWrongIdx(null);
    setAcidWrongTick(0);
    setAcidKnowledge(20);
    setAcidSummary(false);
    setReviewLetterId(null);
  };

  const handleSelectOption = (optionIdx: number) => {
    if (hasAnsweredCurrent) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIdx,
    }));
    if (optionIdx !== currentQuestion.correctIndex) {
      playErrorTapSound();
      triggerAppScreenShake('error');
    }
  };

  const handleNext = () => {
    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx((i) => i + 1);
    } else {
      setShowSummary(true);
      if (correctCount >= 5) {
        triggerAppScreenShake('celebrate');
      }
    }
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setCurrentIdx(0);
    setShowSummary(false);
  };

  return (
    <section id="bai-kiem-tra" className="max-w-7xl mx-auto px-6 py-16">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-sky-200/80 mb-8">
        <div>
          <p className="text-xs font-medium text-sky-700 mb-2">
            Câu hỏi lý thuyết & Thí nghiệm tương tác · Ôn tập trực quan
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 [text-wrap:balance]">
            {quizMode === 'acid'
              ? 'Thử thách 4 Mật thư Axit & Hiện tượng trực quan'
              : 'Từ bài kiểm tra 4 điểm đến sự tự tin mới'}
          </h2>
        </div>

        <div className="flex items-center gap-1 p-1 bg-sky-50 rounded-lg border border-sky-200 w-fit shrink-0">
          <button
            type="button"
            onClick={() => setQuizMode('acid')}
            className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              quizMode === 'acid'
                ? 'bg-white text-sky-900 shadow-sm'
                : 'text-slate-600 hover:text-sky-800'
            }`}
          >
            4 Mật thư Axit ({acidSolvedCount}/4)
          </button>
          <button
            type="button"
            onClick={() => setQuizMode('science')}
            className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              quizMode === 'science'
                ? 'bg-white text-sky-900 shadow-sm'
                : 'text-slate-600 hover:text-sky-800'
            }`}
          >
            Ôn tập KHTN (6 câu)
          </button>
        </div>
      </div>

      {quizMode === 'acid' ? (
        <div className="space-y-4">
          {!acidSummary ? (
            <>
              <MorningRpgChallengeStage
              questions={ACID_THEORY_CHALLENGES}
              activeIdx={acidIdx}
              solvedList={acidSolved}
              wrongIdx={acidWrongIdx}
              wrongTick={acidWrongTick}
              reactionTrigger={acidReactionTrigger}
              knowledgePercent={acidKnowledge}
              onOpenRelatedLetter={(letterId) => setReviewLetterId(letterId)}
              onSelectQuestion={(idx) => {
                setAcidSummary(false);
                setAcidIdx(idx);
                setAcidWrongIdx(null);
                setAcidWrongTick(0);
              }}
              onSelectOption={handleSelectAcidOption}
              onReplayReaction={() => {
                setAcidReactionTrigger((n) => n + 1);
                playAcidDropFizzSound();
              }}
              onNextStep={handleNextAcid}
              nextButtonLabel={
                acidIdx < ACID_THEORY_CHALLENGES.length - 1
                  ? 'Câu tiếp theo'
                  : 'Xem tổng kết 4 mật thư'
              }
            />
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
                  reviewReason="Bạn vừa chọn đáp án chưa đúng (-1% Điểm tri thức)! Hãy đọc gợi ý dưới đây để tự suy luận và chọn lại đáp án."
                  hintFocus={getHintFocusForChallenge(activeAcidQ?.id || '')}
                  closeButtonLabel="Quay lại sửa đáp án"
                  onClose={() => setReviewLetterId(null)}
                />
              );
            })()}
          </>
          ) : (
            <div className="rounded-2xl border-[3px] border-[#5a351e] bg-[#fdf4df] p-6 sm:p-8 shadow-md space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#d9be8b]">
                <div>
                  <p className="text-xs font-bold text-emerald-800 mb-1">
                    Hoàn thành thử thách tri thức
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#3b1c0a]">
                    Đã giải mã {acidSolvedCount} / {ACID_THEORY_CHALLENGES.length} mật thư
                  </h3>
                </div>
                <div className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-300 text-right">
                  <p className="text-xs font-medium text-emerald-800">Điểm tri thức</p>
                  <p className="font-display text-xl font-bold text-emerald-950 tabular-nums">
                    {acidKnowledge}%
                  </p>
                </div>
              </div>
              <p className="text-sm sm:text-base text-[#4e2a13] leading-relaxed">
                Bạn đã trực tiếp quan sát cả 4 phản ứng đặc trưng của axit: giấm ăn tẩy cặn đá vôi sủi bọt khí CO₂↑, nước chanh làm quỳ tím hóa đỏ, axit mạnh ăn mòn kim loại tạo khí H₂↑ và cách rót từ từ axit vào nước để pha loãng an toàn.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleResetAcid}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-extrabold rounded-xl bg-gradient-to-b from-[#fbbf24] to-[#d97706] border-[3px] border-[#78350f] text-[#3b1c0a] shadow-[0_3px_0_#78350f] cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Làm lại 4 mật thư</span>
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Context Column (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <p className="text-sm text-slate-600 leading-relaxed">
              Sau khi tự mình quan sát dòng nước, dòng điện và quá trình quang hợp trong phòng thí nghiệm, hãy thử trả lời lại 6 câu hỏi Khoa học tự nhiên dưới đây.
            </p>

            <div className="p-5 rounded-xl bg-white border border-sky-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Tiến độ ôn tập</span>
                <span className="font-mono font-medium text-slate-900 tabular-nums">
                  {totalAnswered} / {QUIZ_QUESTIONS.length} câu
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-sky-100 overflow-hidden">
                <div
                  className="h-full bg-sky-500 transition-all duration-300"
                  style={{ width: `${(totalAnswered / QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>

              <div className="pt-3 border-t border-sky-100 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500">Điểm số lần trước</p>
                  <p className="font-mono text-lg font-semibold text-red-600 tabular-nums">
                    4.0 / 10
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500">Điểm hiện tại</p>
                  <p className="font-mono text-lg font-semibold text-emerald-700 tabular-nums">
                    {totalAnswered > 0 ? `${scoreOutOfTen} / 10` : '— / 10'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Quiz Card (8 cols) */}
          <div className="lg:col-span-8 bg-white border border-sky-200 shadow-sm rounded-xl p-6 sm:p-8">
            {!showSummary ? (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <span className="text-xs font-medium text-sky-700">
                    {currentQuestion.topicLabel}
                  </span>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    Câu {currentIdx + 1} / {QUIZ_QUESTIONS.length}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mt-5 leading-snug">
                  {currentQuestion.question}
                </h3>

                {/* Options */}
                <div className="mt-5 space-y-2.5">
                  {currentQuestion.options.map((opt, idx) => {
                    const isSelected = chosenOption === idx;
                    const isCorrect = idx === currentQuestion.correctIndex;

                    let styleClass =
                      'border-slate-200 bg-white text-slate-800 hover:border-sky-300 hover:bg-sky-50/40';
                    if (hasAnsweredCurrent) {
                      if (isCorrect) {
                        styleClass = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                      } else if (isSelected && !isCorrect) {
                        styleClass = 'border-red-400 bg-red-50 text-red-950';
                      } else {
                        styleClass = 'border-slate-200 bg-slate-50/60 text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={hasAnsweredCurrent}
                        onClick={() => handleSelectOption(idx)}
                        className={`w-full text-left p-4 rounded-lg border transition-colors flex items-start justify-between gap-3 cursor-pointer disabled:cursor-default ${styleClass}`}
                      >
                        <div className="flex items-start gap-3">
                          <span className="font-mono text-xs font-semibold mt-0.5 text-slate-500">
                            {String.fromCharCode(65 + idx)}.
                          </span>
                          <span className="text-sm sm:text-[15px] leading-relaxed">{opt}</span>
                        </div>

                        {hasAnsweredCurrent && isCorrect && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        )}
                        {hasAnsweredCurrent && isSelected && !isCorrect && (
                          <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Hint or Explanation */}
                {!hasAnsweredCurrent ? (
                  <div className="mt-5 p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Gợi ý quan sát: {currentQuestion.hint}
                    </p>
                    <button
                      type="button"
                      onClick={() => onJumpToSim(currentQuestion.topic)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      <span>Mở lại mô hình</span>
                    </button>
                  </div>
                ) : (
                  <div className="mt-5 p-4 rounded-lg bg-sky-50/60 border border-sky-200 space-y-3">
                    <p className="text-sm text-slate-800 leading-relaxed">
                      <span className="font-semibold text-slate-900">Giải thích: </span>
                      {currentQuestion.explanation}
                    </p>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-sky-600 text-white hover:bg-sky-700 shadow-xs transition-colors cursor-pointer"
                      >
                        <span>
                          {currentIdx < QUIZ_QUESTIONS.length - 1
                            ? 'Câu tiếp theo'
                            : 'Xem kết quả'}
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="py-4 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
                  <div>
                    <p className="text-xs font-medium text-emerald-700 mb-1">
                      Hoàn thành bài ôn tập
                    </p>
                    <h3 className="font-display text-2xl font-bold text-slate-900">
                      Kết quả mới: {scoreOutOfTen} / 10 điểm
                    </h3>
                  </div>
                  <div className="px-4 py-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-right">
                    <p className="text-xs text-emerald-800">Số câu đúng</p>
                    <p className="font-mono text-xl font-bold text-emerald-700 tabular-nums">
                      {correctCount} / {QUIZ_QUESTIONS.length}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                  {correctCount >= 5 ? (
                    <>
                      <p>
                        Khi chuyển từ việc đọc vẹt từng dòng chữ sang tự tay quan sát sự chuyển động của hơi nước, dòng điện và lá cây, mọi khái niệm trừu tượng bỗng trở nên rõ ràng và dễ nhớ hơn nhiều.
                      </p>
                      <p className="text-slate-900 font-medium">
                        Mẹ mỉm cười nhìn điểm số mới: "Thấy chưa con, chỉ cần tìm đúng cách hình dung, môn Khoa học tự nhiên không hề đáng sợ chút nào!"
                      </p>
                    </>
                  ) : (
                    <p>
                      Bạn đã hiểu thêm nhiều quy luật mới! Hãy quay lại phòng thí nghiệm để thử thay đổi từng thanh trượt và làm lại bài kiểm tra để đạt điểm cao hơn nhé.
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleResetQuiz}
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-sky-600 text-white hover:bg-sky-700 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Làm lại bài kiểm tra</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onJumpToSim('water-cycle')}
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span>Quay lại phòng thí nghiệm</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
