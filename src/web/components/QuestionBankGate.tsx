import React from 'react';
import { Loader2, RefreshCw } from 'lucide-react';
import type { SubjectId } from '../../schema/index.ts';
import { SUBJECT_META } from '../dataset.ts';
import { useQuestionBank, type QuestionBankState } from '../questionBank.ts';

/** Loading / retry notice shown while a subject's chunks are downloading. */
export const QuestionBankStatus: React.FC<{
  subjects: readonly SubjectId[];
  state: QuestionBankState;
  compact?: boolean;
}> = ({ subjects, state, compact = false }) => {
  const names = subjects.map((s) => SUBJECT_META[s]?.name ?? s).join('、');
  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-stone-200 bg-white text-sm text-slate-600 ${
        compact ? 'p-4' : 'p-8'
      }`}
    >
      {state.error ? (
        <>
          <span>{names}讲义与题库加载失败，请检查网络后重试。</span>
          <button
            type="button"
            onClick={state.retry}
            className="inline-flex items-center gap-1 rounded-lg bg-teal-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-teal-900"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            重新加载
          </button>
        </>
      ) : (
        <>
          <Loader2 className="h-4 w-4 animate-spin text-teal-700" />
          正在加载{names}讲义与题库…
        </>
      )}
    </div>
  );
};

/**
 * Renders `children` only once the given subjects are loaded — fully, or with `questionsOnly` just
 * questions + lessons (explanation texts keep arriving in the background; see questionBank.ts).
 */
export const QuestionBankGate: React.FC<{
  subjects: readonly SubjectId[];
  questionsOnly?: boolean;
  children: React.ReactNode;
}> = ({ subjects, questionsOnly = false, children }) => {
  const state = useQuestionBank(subjects, { questionsOnly });
  return state.ready ? <>{children}</> : <QuestionBankStatus subjects={subjects} state={state} />;
};
