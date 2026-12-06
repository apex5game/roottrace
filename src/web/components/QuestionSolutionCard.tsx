import React from 'react';
import { AlertCircle, CheckCircle2, HelpCircle, Lightbulb } from 'lucide-react';
import type { Question } from '../../schema/index.ts';
import { formatCorrectAnswer } from '../../engine/index.ts';
import { MathText } from './MathText.tsx';

interface QuestionSolutionCardProps {
  question: Question;
  /** Optional status when shown immediately after a child's attempt */
  attemptOutcome?: 'correct' | 'wrong' | 'skipped';
  studentAnswerLabel?: string;
  misconception?: string;
}

export const QuestionSolutionCard: React.FC<QuestionSolutionCardProps> = ({
  question,
  attemptOutcome,
  studentAnswerLabel,
  misconception,
}) => {
  const correctLabel = formatCorrectAnswer(question);

  return (
    <div className="space-y-3 rounded-2xl border-2 border-emerald-700/20 bg-emerald-50/40 p-4 sm:p-5">
      {/* Outcome Header (when shown right after answering) */}
      {attemptOutcome && (
        <div
          className={`flex flex-wrap items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs font-bold sm:text-sm ${
            attemptOutcome === 'correct'
              ? 'bg-emerald-600 text-white'
              : attemptOutcome === 'skipped'
                ? 'bg-sky-700 text-white'
                : 'bg-amber-600 text-white'
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            {attemptOutcome === 'correct' ? (
              <>
                <CheckCircle2 className="h-4 w-4" />
                答对啦！来看看这题背后的核心道理，巩固得更牢：
              </>
            ) : attemptOutcome === 'skipped' ? (
              <>
                <HelpCircle className="h-4 w-4" />
                没关系！不会做不瞎猜就是好习惯，来看看这题怎么想：
              </>
            ) : (
              <>
                <AlertCircle className="h-4 w-4" />
                这题卡了一下很正常！咱们对照解析看看是哪一步绊住了：
              </>
            )}
          </span>
          {studentAnswerLabel && attemptOutcome !== 'skipped' && (
            <span className="rounded bg-white/20 px-2 py-0.5 text-xs font-medium">
              刚才填选：<MathText text={studentAnswerLabel} />
            </span>
          )}
        </div>
      )}

      {/* Standard Answer */}
      <div className="rounded-xl border border-emerald-200 bg-white p-3.5 text-xs sm:text-sm">
        <span className="font-bold text-emerald-900">✅ 标准答案：</span>
        <span className="ml-1 font-bold text-emerald-700">
          <MathText text={correctLabel} />
        </span>
      </div>

      {/* Specific Misconception Alert (if student hit a known trap) */}
      {misconception && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs leading-relaxed text-rose-900 sm:text-sm">
          <strong>🎯 卡点温和提醒：</strong>
          <MathText text={misconception} />
        </div>
      )}

      {/* Step-by-step Explanation */}
      <div className="rounded-xl border border-stone-200 bg-white p-3.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
        <div className="font-bold text-slate-900">📝 分步详细解析（怎么一步步算出来）：</div>
        <p className="mt-1">
          <MathText text={question.explanation} />
        </p>
      </div>

      {/* Core Understanding ("Why this works") */}
      {question.core_understanding && (
        <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3.5 text-xs leading-relaxed text-amber-950 sm:text-sm">
          <div className="flex items-center gap-1.5 font-bold text-amber-900">
            <Lightbulb className="h-4 w-4 shrink-0 text-amber-600" />
            底层核心理解（记住这一句，同类题全通）：
          </div>
          <p className="mt-1">
            <MathText text={question.core_understanding} />
          </p>
        </div>
      )}
    </div>
  );
};
