import React from 'react';
import { ArrowRight, CheckCircle2, ScrollText, Sparkles, XCircle } from 'lucide-react';
import { AcidChallengeQuestion, SecretLetterKey } from '../data/storyData';
import { personalizeAwakenedText } from '../utils/playerName';
import { MorningExperimentFrame } from './MorningExperimentFrame';

interface MorningRpgChallengeStageProps {
  questions: AcidChallengeQuestion[];
  activeIdx: number;
  solvedList: boolean[];
  wrongIdx: number | null;
  wrongTick: number;
  reactionTrigger: number;
  knowledgePercent?: number;
  playerName?: string;
  onSelectQuestion: (idx: number) => void;
  onSelectOption: (optIdx: number) => void;
  onReplayReaction: () => void;
  onNextStep: () => void;
  nextButtonLabel: string;
  onOpenRelatedLetter?: (letterId: SecretLetterKey) => void;
}

export const MorningRpgChallengeStage: React.FC<MorningRpgChallengeStageProps> = ({
  questions,
  activeIdx,
  solvedList,
  wrongIdx,
  wrongTick,
  reactionTrigger,
  knowledgePercent,
  playerName,
  onSelectQuestion,
  onSelectOption,
  onReplayReaction,
  onNextStep,
  nextButtonLabel,
  onOpenRelatedLetter,
}) => {
  const activeQuestion = questions[activeIdx];
  if (!activeQuestion) return null;

  const isSolved = Boolean(solvedList[activeIdx]);
  const solvedCount = solvedList.filter(Boolean).length;
  const relatedLetterNum = activeQuestion.relatedLetterId.split('-')[1] || '5';
  const personalizedQuestion = personalizeAwakenedText(activeQuestion.question, playerName);
  const personalizedHint = personalizeAwakenedText(activeQuestion.hint, playerName);
  const personalizedExplanation = personalizeAwakenedText(activeQuestion.explanation, playerName);

  return (
    <div className="space-y-4">
      {/* Compact Question Stepper & Progress */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-sky-50 rounded-lg border border-sky-200">
          {questions.map((q, idx) => {
            const solved = Boolean(solvedList[idx]);
            const active = idx === activeIdx;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => onSelectQuestion(idx)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-sky-600 text-white shadow-sm'
                    : solved
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'text-slate-600 hover:text-sky-800'
                }`}
              >
                {solved ? `✓ Câu ${idx + 1}` : `Câu ${idx + 1}`}
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {knowledgePercent !== undefined && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 tabular-nums">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Điểm tri thức: {knowledgePercent}%</span>
            </span>
          )}
          <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
            Đã giải mã: {solvedCount} / {questions.length} câu
          </span>
        </div>
      </div>

      {/* Unified Clean Frame: Normal 16:9 Image Left + Question & 4 Options Right */}
      <div className="rounded-xl border-2 border-sky-300 bg-gradient-to-br from-white via-sky-50/25 to-emerald-50/25 p-5 sm:p-6 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Normal Pixel Illustration Frame */}
          <div className="lg:col-span-5 flex flex-col">
            <MorningExperimentFrame
              questionId={activeQuestion.id}
              title={activeQuestion.title}
              imageSrc={activeQuestion.imageSrc}
              imageAlt={activeQuestion.imageAlt}
              stepNumber={activeIdx + 1}
              totalSteps={questions.length}
              solved={isSolved}
              reactionTrigger={reactionTrigger}
              wrongAttemptTick={wrongTick}
              fillHeight
              onReplayReaction={onReplayReaction}
            />
          </div>

          {/* Right Column: Top Question Box + 2x2 Options Grid */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            <div className="rounded-xl border-2 border-sky-200 bg-sky-50/80 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200">
                <span className="text-xs font-semibold text-sky-700">
                  {activeQuestion.topicLabel}
                </span>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  Câu {activeIdx + 1} / {questions.length}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-slate-900 mt-3 leading-snug">
                {personalizedQuestion}
              </h3>
            </div>

            {/* 2x2 Grid of 4 Options (A, B, C, D) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1">
              {activeQuestion.options.map((opt, oIdx) => {
                const isCorrectPicked = isSolved && oIdx === activeQuestion.correctIndex;
                const isWrongPicked = !isSolved && wrongIdx === oIdx;

                let styleClass =
                  'border-2 border-sky-200 bg-white text-slate-800 hover:border-sky-500 hover:bg-sky-50';
                if (isCorrectPicked) {
                  styleClass = 'border-2 border-emerald-600 bg-emerald-50 text-emerald-950';
                } else if (isWrongPicked) {
                  styleClass = 'border-2 border-red-500 bg-red-50 text-red-950';
                } else if (isSolved) {
                  styleClass = 'border-2 border-slate-200 bg-slate-50/70 text-slate-400';
                }

                return (
                  <button
                    key={opt.letter}
                    type="button"
                    disabled={isSolved}
                    onClick={() => onSelectOption(oIdx)}
                    className={`w-full h-full min-h-[84px] text-left p-4 rounded-xl transition-colors flex items-start justify-between gap-2.5 cursor-pointer disabled:cursor-default ${styleClass}`}
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="font-mono text-sm font-bold text-slate-900 shrink-0">
                        {opt.letter}.
                      </span>
                      <span className="text-sm leading-relaxed">{opt.text}</span>
                    </div>

                    {isCorrectPicked && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    )}
                    {isWrongPicked && (
                      <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Hint when wrong or Explanation + Next Button when solved */}
            {!isSolved ? (
              <div
                className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  wrongIdx !== null
                    ? 'bg-red-50 border-red-200 text-red-950'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                {wrongIdx !== null ? (
                  <div className="space-y-1 flex-1 min-w-[200px]">
                    <p className="text-xs sm:text-sm font-medium text-red-900 leading-relaxed">
                      {activeQuestion.wrongExplanations?.[wrongIdx] ||
                        `Đáp án ${activeQuestion.options[wrongIdx]?.letter} chưa chính xác.`}
                    </p>
                    <p className="text-xs text-sky-900 bg-sky-50/90 border border-sky-200 rounded-lg px-2.5 py-1.5 leading-relaxed">
                      <strong>Gợi ý chọn lại:</strong>{' '}
                      {personalizeAwakenedText(
                        activeQuestion.rightCue || activeQuestion.hint,
                        playerName
                      )}
                    </p>
                  </div>
                ) : (
                  <p className="text-xs leading-relaxed flex-1 min-w-[200px]">
                    Gợi ý quan sát: {personalizedHint}
                  </p>
                )}
                {wrongIdx !== null && onOpenRelatedLetter && (
                  <button
                    type="button"
                    onClick={() => onOpenRelatedLetter(activeQuestion.relatedLetterId)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold shadow-xs cursor-pointer whitespace-nowrap shrink-0 transition-colors"
                  >
                    <ScrollText className="w-3.5 h-3.5" />
                    <span>Xem gợi ý Mật Thư {relatedLetterNum}</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                  <span className="font-semibold text-slate-900">Giải thích: </span>
                  {personalizedExplanation}
                </p>
                <button
                  type="button"
                  onClick={onNextStep}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-xs"
                >
                  <span>{nextButtonLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
