import React, { useEffect, useMemo, useState } from 'react';
import { Lightbulb, RotateCcw, SkipForward, Sparkles } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import { MAGIC_ITEM_INFO } from '../../data/gameData';
import { generateQuizQuestion, pickMysteryReward } from '../../data/quizGenerator';
import { AgeGroupId, MagicItemType } from '../../types/game';
import {
  CoinIconSvg,
  MagicItemSvg,
  MomoCharacterSvg,
  QuizIllustrationSvg,
} from '../art/KawaiiArt';

interface Props {
  ageGroup: AgeGroupId;
  seed: number;
  onSuccess: (rewardCoins: number, bonusItem?: MagicItemType) => void;
  onSkip: () => void;
}

export const MysteryQuizModal: React.FC<Props> = ({
  ageGroup,
  seed,
  onSuccess,
  onSkip,
}) => {
  const question = useMemo(() => generateQuizQuestion(ageGroup, seed), [ageGroup, seed]);
  const reward = useMemo(() => pickMysteryReward(ageGroup), [ageGroup]);

  const [pickedIndices, setPickedIndices] = useState<number[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [wrongCount, setWrongCount] = useState(0);
  const [feedback, setFeedback] = useState<'idle' | 'wrong' | 'correct'>('idle');

  const assembledWord = useMemo(() => {
    if (!question.scrambleLetters) return '';
    return pickedIndices.map((i) => question.scrambleLetters![i]).join('');
  }, [pickedIndices, question.scrambleLetters]);

  // Auto-clear wrong letter scramble so kids never get stuck
  useEffect(() => {
    if (feedback === 'wrong' && question.scrambleLetters) {
      const timer = window.setTimeout(() => {
        setPickedIndices([]);
        setFeedback('idle');
      }, 900);
      return () => clearTimeout(timer);
    }
  }, [feedback, question.scrambleLetters]);

  const handleOptionAnswer = (ans: string) => {
    if (feedback === 'correct') return;
    if (ans === question.correctAnswer) {
      setFeedback('correct');
      soundEngine.playQuizCorrect();
      setTimeout(() => {
        onSuccess(reward.coins, reward.item);
      }, 1050);
    } else {
      setFeedback('wrong');
      setWrongCount((c) => c + 1);
      setShowHint(true);
      soundEngine.playQuizWrong();
    }
  };

  const handleTapLetter = (idx: number) => {
    if (feedback === 'correct' || pickedIndices.includes(idx)) return;
    soundEngine.playClick();
    const next = [...pickedIndices, idx];
    setPickedIndices(next);

    if (next.length === question.scrambleLetters?.length) {
      const attempt = next.map((i) => question.scrambleLetters![i]).join('');
      if (attempt === question.correctAnswer) {
        setFeedback('correct');
        soundEngine.playQuizCorrect();
        setTimeout(() => {
          onSuccess(reward.coins, reward.item);
        }, 1050);
      } else {
        setFeedback('wrong');
        setWrongCount((c) => c + 1);
        setShowHint(true);
        soundEngine.playQuizWrong();
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B2645]/65 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="w-full max-w-xl rounded-[2rem] bg-white border-4 border-[#FFB3D6] shadow-2xl p-5 md:p-6 animate-pop-in text-center my-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="text-left">
            <span className="block text-xs font-bold text-[#9333EA] tracking-wide">
              {question.tierTag}
            </span>
            <span className="text-sm font-bold text-[#4B2E59]">
              Kotak Misterius · {question.categoryLabel}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setShowHint((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-100 text-amber-800 text-xs font-bold hover:bg-amber-200 transition cursor-pointer"
          >
            <Lightbulb className="w-4 h-4" />
            Petunjuk
          </button>
        </div>

        <div className="flex justify-center mb-3">
          <MomoCharacterSvg
            mood={feedback === 'correct' ? 'laugh' : 'happy'}
            className="w-16 h-16 md:w-20 md:h-20"
          />
          {question.visualKind && (
            <div className="ml-3 flex items-center justify-center bg-[#FFF5FA] rounded-2xl p-3 border-2 border-[#FFD1E8]">
              <QuizIllustrationSvg
                kind={question.visualKind}
                color={question.visualColor}
                className="w-16 h-16 md:w-20 md:h-20"
              />
            </div>
          )}
        </div>

        <h3 className="text-lg md:text-xl font-bold text-[#3B2645] mb-3 leading-snug">
          {question.prompt}
        </h3>

        {question.codeBlock && (
          <pre className="text-left text-xs md:text-sm font-mono bg-[#1E1B4B] text-[#E0E7FF] rounded-2xl p-3.5 mb-4 overflow-x-auto border-2 border-indigo-400">
            {question.codeBlock}
          </pre>
        )}

        {/* Word scramble mode */}
        {question.scrambleLetters && (
          <div className="mb-4">
            <div className="min-h-14 flex flex-wrap items-center justify-center gap-2 bg-[#FFF5FA] border-2 border-dashed border-[#FF85B3] rounded-2xl p-3 mb-3">
              {Array.from({ length: question.correctAnswer.length }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  disabled={!assembledWord[i] || feedback === 'correct'}
                  onClick={() => {
                    if (!assembledWord[i]) return;
                    soundEngine.playClick();
                    setPickedIndices((prev) => prev.filter((_, pIdx) => pIdx !== i));
                  }}
                  className="w-10 h-11 rounded-xl bg-white border-2 border-[#FF85B3] flex items-center justify-center text-xl font-bold text-[#3B2645] cursor-pointer"
                >
                  {assembledWord[i] || ''}
                </button>
              ))}
              {pickedIndices.length > 0 && feedback !== 'correct' && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setPickedIndices([]);
                    setFeedback('idle');
                  }}
                  aria-label="Ulangi susun huruf"
                  className="ml-1 p-2 rounded-xl bg-pink-100 text-pink-700 hover:bg-pink-200 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {question.scrambleLetters.map((letter, idx) => {
                const used = pickedIndices.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={used}
                    onClick={() => handleTapLetter(idx)}
                    className={`w-12 h-12 rounded-2xl font-bold text-xl border-b-4 transition cursor-pointer ${
                      used
                        ? 'bg-slate-100 text-slate-300 border-slate-200'
                        : 'bg-[#FFE3F1] text-[#6B2142] border-[#FF85B3] hover:bg-[#FFD1E8] active:translate-y-0.5'
                    }`}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Picture matching mode */}
        {question.optionVisuals && (
          <div className="grid grid-cols-2 gap-3 mb-4">
            {question.optionVisuals.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleOptionAnswer(opt.id)}
                className="flex flex-col items-center justify-center p-3 rounded-2xl bg-[#FFF8FC] border-2 border-[#FFD1E8] hover:border-[#FF5C9E] hover:bg-[#FFEAF4] transition cursor-pointer"
              >
                <QuizIllustrationSvg kind={opt.kind} color={opt.color} className="w-16 h-16" />
              </button>
            ))}
          </div>
        )}

        {/* Standard multiple choice */}
        {question.options && (
          <div className="grid grid-cols-2 gap-3 mb-4">
            {question.options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => handleOptionAnswer(opt)}
                className="py-3 px-3 rounded-2xl bg-[#F4F8FF] border-2 border-[#BFDBFE] border-b-4 text-sm md:text-base font-bold text-[#3B2645] hover:bg-[#DBEAFE] hover:border-[#60A5FA] active:translate-y-0.5 transition cursor-pointer"
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        {showHint && feedback !== 'correct' && (
          <div className="rounded-2xl bg-amber-50 border-2 border-amber-200 p-3 text-xs md:text-sm font-semibold text-amber-900 mb-3 text-left">
            {feedback === 'wrong'
              ? `Belum tepat, tidak mengurangi nyawa kok! Petunjuk: ${question.hint}`
              : `Petunjuk: ${question.hint}`}
          </div>
        )}

        {/* Anti-soft-lock helper for brutal/impossible 14+ questions */}
        {question.isImpossibleTier && feedback !== 'correct' && (
          <div className="flex flex-wrap items-center justify-center gap-2 mt-2">
            {(wrongCount >= 1 || showExplanation) && question.explanation && (
              <button
                type="button"
                onClick={() => setShowExplanation((v) => !v)}
                className="px-3.5 py-2 rounded-xl bg-purple-100 text-purple-900 text-xs font-bold hover:bg-purple-200 cursor-pointer"
              >
                {showExplanation ? 'Tutup Pembahasan' : 'Lihat Pembahasan'}
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onSkip();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200 cursor-pointer"
            >
              <SkipForward className="w-3.5 h-3.5" />
              Lewati Soal Brutal (Tanpa Hadiah)
            </button>
          </div>
        )}

        {showExplanation && question.explanation && feedback !== 'correct' && (
          <div className="mt-3 rounded-2xl bg-purple-50 border-2 border-purple-200 p-3 text-xs font-semibold text-purple-900 text-left">
            Pembahasan: {question.explanation}
          </div>
        )}

        {feedback === 'correct' && (
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-3 flex flex-wrap items-center justify-center gap-2 text-emerald-900 font-bold animate-pop-in">
            <Sparkles className="w-5 h-5 text-emerald-600" />
            <span>Hebat! Hadiahmu: +{reward.coins}</span>
            <CoinIconSvg className="w-5 h-5" />
            <span>&amp; {MAGIC_ITEM_INFO[reward.item].name}</span>
            <MagicItemSvg type={reward.item} className="w-7 h-7" />
          </div>
        )}
      </div>
    </div>
  );
};
