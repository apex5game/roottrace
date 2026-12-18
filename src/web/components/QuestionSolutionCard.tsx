import React, { useEffect, useRef, useState } from 'react';
import { recordQuestionExposure } from '../storage.ts';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Compass,
  ExternalLink,
  HelpCircle,
  Lightbulb,
  ListChecks,
  Loader2,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import type { Question } from '../../schema/index.ts';
import { formatCorrectAnswer } from '../../engine/index.ts';
import { MathText } from './MathText.tsx';
import { buildQuestionFeedbackIssueUrl, DATASET } from '../dataset.ts';
import { ensureSubjectsLoaded, useQuestionBankVersion } from '../questionBank.ts';

interface QuestionSolutionCardProps {
  /** Record immediately in browsing views and before leaving an instant review. */
  recordReveal?: boolean;
  question: Question;
  /** Optional status when shown immediately after a child's attempt */
  attemptOutcome?: 'correct' | 'wrong' | 'skipped';
  studentAnswerLabel?: string;
  misconception?: string;
  /** Show the “这道题有错？” feedback link at the bottom (default true). */
  showFeedbackLink?: boolean;
}

export const QuestionSolutionCard: React.FC<QuestionSolutionCardProps> = ({
  question,
  recordReveal = false,
  attemptOutcome,
  studentAnswerLabel,
  misconception,
  showFeedbackLink = true,
}) => {
  // Explanation texts arrive in a separate chunk shortly after the questions (questionBank.ts).
  useQuestionBankVersion();
  const recorded = useRef<string | null>(null);
  useEffect(() => {
    if (recordReveal && recorded.current !== question.id) {
      recordQuestionExposure([question.id]);
      recorded.current = question.id;
    }
  }, [recordReveal, question.id]);
  const correctLabel = formatCorrectAnswer(question);

  const optionBreakdowns =
    question.question_type === 'choice'
      ? question.options
          .filter((o) => o.key !== question.correct_option && o.misconception)
          .map((o) => ({ key: o.key, label: o.label, misconception: o.misconception! }))
      : question.question_type === 'multi_choice'
        ? question.options
            .filter((o) => !question.correct_options.includes(o.key) && o.misconception)
            .map((o) => ({ key: o.key, label: o.label, misconception: o.misconception! }))
        : question.question_type === 'error_spot'
          ? question.correction_options
              .filter((o) => o.key !== question.correct_option && o.misconception)
              .map((o) => ({ key: o.key, label: o.label, misconception: o.misconception! }))
          : [];

  const fallbackHint =
    'misconception_hint' in question && question.misconception_hint
      ? question.misconception_hint
      : undefined;
  const pitfallText = question.pitfall_summary ?? fallbackHint;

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
                答对了！再看看下面的解析和变式追问，同类题也就会了：
              </>
            ) : attemptOutcome === 'skipped' ? (
              <>
                <HelpCircle className="h-4 w-4" />
                没关系！不会就不瞎猜，是好习惯。顺着破题口一步步看懂它：
              </>
            ) : (
              <>
                <AlertCircle className="h-4 w-4" />
                这题卡住了也正常，对照分步解析看看是哪一环绊住了：
              </>
            )}
          </span>
          {studentAnswerLabel && attemptOutcome !== 'skipped' && (
            <span className="rounded bg-white/20 px-2 py-0.5 text-xs font-medium">
              你的答案：<MathText text={studentAnswerLabel} />
            </span>
          )}
        </div>
      )}

      {/* 1. Standard Answer */}
      <div className="rounded-xl border border-emerald-200 bg-white p-3.5 text-xs sm:text-sm">
        <span className="font-bold text-emerald-900">✅ 标准答案：</span>
        <span className="ml-1 font-bold text-emerald-700">
          <MathText text={correctLabel} />
        </span>
      </div>

      {/* Specific Misconception Alert (if student hit a known trap) */}
      {misconception && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs leading-relaxed text-rose-900 sm:text-sm">
          <strong>🎯 你刚才可能卡在这里：</strong>
          <MathText text={misconception} />
        </div>
      )}

      {/* 2. Solving Tip (Entry Angle: What to spot first) */}
      {question.solving_tip && (
        <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3.5 text-xs leading-relaxed text-sky-950 sm:text-sm">
          <div className="flex items-center gap-1.5 font-bold text-sky-900">
            <Compass className="h-4 w-4 shrink-0 text-sky-700" />
            审题破题口（拿到题第一眼怎么想）：
          </div>
          <p className="mt-1 whitespace-pre-line">
            <MathText text={question.solving_tip} />
          </p>
        </div>
      )}

      {/* 3. Detailed Step-by-step Explanation */}
      <div className="rounded-xl border border-stone-200 bg-white p-3.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
        <div className="font-bold text-slate-900">📝 详细分步解析与验算：</div>
        <div className="mt-1.5 whitespace-pre-line">
          {question.explanation === undefined ? (
            <ExplanationLoading topicId={question.topic_id} />
          ) : (
            <MathText text={question.explanation} />
          )}
        </div>
      </div>

      {/* 4A. Option-by-option Distractor Analysis for Choice / Multi-Choice */}
      {optionBreakdowns.length > 0 && (
        <div className="rounded-xl border border-stone-200 bg-stone-50/90 p-3.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
          <div className="flex items-center gap-1.5 font-bold text-slate-900">
            <ListChecks className="h-4 w-4 shrink-0 text-teal-700" />
            干扰项逐一排雷（为什么别的选项不对）：
          </div>
          <ul className="mt-1.5 space-y-1">
            {optionBreakdowns.map((ob) => (
              <li key={ob.key} className="text-xs leading-relaxed text-slate-700">
                <strong className="text-rose-800">选项 {ob.key}（</strong>
                <MathText text={ob.label} />
                <strong className="text-rose-800">）：</strong>
                <MathText text={ob.misconception} />
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 4B. Common Pitfall Alert */}
      {pitfallText && (
        <div className="rounded-xl border border-rose-200/80 bg-rose-50/60 p-3.5 text-xs leading-relaxed text-rose-950 sm:text-sm">
          <div className="flex items-center gap-1.5 font-bold text-rose-900">
            <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
            高频易错排雷：
          </div>
          <p className="mt-1 whitespace-pre-line">
            <MathText text={pitfallText} />
          </p>
        </div>
      )}

      {/* 5. Core Understanding ("Why this works") */}
      {question.core_understanding && (
        <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3.5 text-xs leading-relaxed text-amber-950 sm:text-sm">
          <div className="flex items-center gap-1.5 font-bold text-amber-900">
            <Lightbulb className="h-4 w-4 shrink-0 text-amber-600" />
            底层核心理解（记住这一条，同类题都能用）：
          </div>
          <p className="mt-1 whitespace-pre-line">
            <MathText text={question.core_understanding} />
          </p>
        </div>
      )}

      {/* 6. Extension & Parent Follow-up Check */}
      {question.extension_tip && (
        <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3.5 text-xs leading-relaxed text-indigo-950 sm:text-sm">
          <div className="flex items-center gap-1.5 font-bold text-indigo-900">
            <Sparkles className="h-4 w-4 shrink-0 text-indigo-600" />
            举一反三 · 家长追问检验：
          </div>
          <p className="mt-1 whitespace-pre-line">
            <MathText text={question.extension_tip} />
          </p>
        </div>
      )}

      {showFeedbackLink && (
        <div className="text-right text-[11px] text-slate-500">
          <a
            href={buildQuestionFeedbackIssueUrl(question.id, DATASET.manifest.data_version)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-slate-800"
          >
            这道题有错？去反馈
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      )}
    </div>
  );
};

/** Shown until the subject's explanation texts have arrived; retries the download on failure. */
const ExplanationLoading: React.FC<{ topicId: string }> = ({ topicId }) => {
  const subject = DATASET.topics.find((t) => t.id === topicId)?.subject;
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!subject) return;
    let cancelled = false;
    setFailed(false);
    ensureSubjectsLoaded([subject]).catch(() => {
      if (!cancelled) setFailed(true);
    });
    return () => {
      cancelled = true;
    };
  }, [subject, attempt]);

  return failed ? (
    <span className="inline-flex flex-wrap items-center gap-2 text-slate-600">
      解析没有下载成功，请检查网络。
      <button
        type="button"
        onClick={() => setAttempt((n) => n + 1)}
        className="inline-flex items-center gap-1 rounded-lg bg-teal-800 px-2.5 py-1 text-xs font-bold text-white hover:bg-teal-900"
      >
        <RefreshCw className="h-3.5 w-3.5" />
        重新加载
      </button>
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 text-slate-500">
      <Loader2 className="h-3.5 w-3.5 animate-spin text-teal-700" />
      正在加载解析…
    </span>
  );
};
