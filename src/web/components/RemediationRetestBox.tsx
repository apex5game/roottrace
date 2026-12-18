import React, { useRef } from 'react';
import { CheckCircle2, RefreshCw, SkipForward } from 'lucide-react';
import type { Question } from '../../schema/index.ts';
import {
  formatStudentSubmission,
  gradeQuestionSubmission,
  type AnswerSubmission,
  type RemediationStep,
} from '../../engine/index.ts';
import { localReportDate, type RemediationStepProgress } from '../storage.ts';
import { MathDiagram } from './MathDiagram.tsx';
import { MathText } from './MathText.tsx';
import { QuestionInteractiveControls } from './QuestionInteractiveControls.tsx';
import { QuestionSolutionCard } from './QuestionSolutionCard.tsx';

export interface RetestAttemptResult {
  questionId: string;
  outcome: 'correct' | 'wrong' | 'skipped';
  studentLabel: string;
  misconception?: string;
}

interface RemediationRetestBoxProps {
  step: RemediationStep;
  /** Question currently shown for this step (the report's retest question or a later alternate). */
  question: Question;
  progress: RemediationStepProgress | undefined;
  /** Result of the attempt made in this page visit (holds the child's answer for the solution card). */
  lastAttempt: RetestAttemptResult | undefined;
  /** Next unseen same-topic question, if any is left for "换一道同类题". */
  nextAlternate: Question | undefined;
  onAttempt: (result: RetestAttemptResult) => void;
  onSwitchQuestion: (questionId: string) => void;
  onOpenStudyTopic: (topicId: string) => void;
}

/**
 * Interactive post-study verification for one remediation step: the child answers on screen,
 * the answer is graded with the same engine as the diagnosis, and passing marks the step done.
 */
export const RemediationRetestBox: React.FC<RemediationRetestBoxProps> = ({
  step,
  question,
  progress,
  lastAttempt,
  nextAlternate,
  onAttempt,
  onSwitchQuestion,
  onOpenStudyTopic,
}) => {
  const shownAtRef = useRef(performance.now());
  const isPassed = Boolean(progress?.passedAtIso);
  const attemptOnThis =
    lastAttempt?.questionId === question.id
      ? lastAttempt
      : progress?.currentQuestionId === question.id && progress.lastOutcome
        ? { questionId: question.id, outcome: progress.lastOutcome, studentLabel: undefined }
        : undefined;

  const handleSubmit = (submission: AnswerSubmission) => {
    if (submission.kind === 'skip') {
      onAttempt({ questionId: question.id, outcome: 'skipped', studentLabel: '还不会（先看解析）' });
      return;
    }
    // minResponseMs = 0: speed is irrelevant here, the child is checking their own learning.
    const graded = gradeQuestionSubmission(question, submission, 0);
    onAttempt({
      questionId: question.id,
      outcome: graded.isCorrect ? 'correct' : 'wrong',
      studentLabel: formatStudentSubmission(question, submission),
      misconception: graded.misconception,
    });
  };

  const switchTo = (q: Question) => {
    shownAtRef.current = performance.now();
    onSwitchQuestion(q.id);
  };

  return (
    <div
      data-question-id={question.id}
      data-retest-topic-id={step.topicId}
      className="mt-3.5 rounded-xl border border-stone-200 bg-stone-50/80 p-3.5 text-xs sm:text-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-bold text-slate-900">
          ✍️ 学完让孩子在这里做一道验收题（做对就算这一步过关）：
        </span>
        {isPassed && (
          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2 py-0.5 text-[11px] font-bold text-white">
            <CheckCircle2 className="h-3.5 w-3.5" />
            已过关 · {localReportDate(progress!.passedAtIso!)}
          </span>
        )}
      </div>

      <div className="mt-2 font-medium text-slate-900">
        <MathText text={question.prompt} />
      </div>
      {question.diagram && <MathDiagram diagram={question.diagram} />}

      {!attemptOnThis ? (
        <div className="mt-3">
          <QuestionInteractiveControls
            question={question}
            topicId={step.topicId}
            submitLabel="提交，看看过没过关"
            getResponseMs={() => Math.max(300, Math.round(performance.now() - shownAtRef.current))}
            onSubmit={handleSubmit}
            extraLeftActions={
              <button
                type="button"
                onClick={() => handleSubmit({ kind: 'skip', responseMs: 0 })}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-stone-50"
              >
                <SkipForward className="h-3.5 w-3.5" />
                还不会，先看解析
              </button>
            }
          />
        </div>
      ) : (
        <div className="mt-3 space-y-3">
          {attemptOnThis.outcome === 'correct' ? (
            <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-900 sm:text-sm">
              <CheckCircle2 className="h-4 w-4 text-emerald-700" />
              做对了！这一步过关，可以接着补下一步。
            </div>
          ) : (
            <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-950 sm:text-sm">
              <strong>这次还没过关，没关系。</strong>
              先对照下面的解析弄懂错在哪，再把上面的讲义看一遍，然后
              {nextAlternate ? '换一道同类题再试。' : '去自学中心多练几道同类题。'}
            </div>
          )}

          <QuestionSolutionCard
            question={question}
            attemptOutcome={attemptOnThis.outcome}
            studentAnswerLabel={attemptOnThis.studentLabel}
            misconception={lastAttempt?.questionId === question.id ? lastAttempt.misconception : undefined}
          />

          <div className="flex flex-wrap items-center gap-2">
            {nextAlternate && (
              <button
                type="button"
                onClick={() => switchTo(nextAlternate)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-teal-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-teal-900"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                {attemptOnThis.outcome === 'correct' ? '再练一道同类题' : '换一道同类题再试'}
              </button>
            )}
            {attemptOnThis.outcome !== 'correct' && (
              <button
                type="button"
                onClick={() => onOpenStudyTopic(step.topicId)}
                className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-stone-50"
              >
                去自学中心多练几题
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
