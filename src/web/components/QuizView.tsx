import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ExternalLink,
  HelpCircle,
  SkipForward,
} from 'lucide-react';
import {
  formatStudentSubmission,
  getCurrentQuestion,
  gradeQuestionSubmission,
  type AnswerSubmission,
  type DiagnosticSession,
} from '../../engine/index.ts';
import {
  buildQuestionFeedbackIssueUrl,
  DATASET,
  MODULE_META,
  QUESTION_TYPE_LABELS,
  SUBJECT_META,
} from '../dataset.ts';
import { MathDiagram } from './MathDiagram.tsx';
import { MathText } from './MathText.tsx';
import { QuestionInteractiveControls } from './QuestionInteractiveControls.tsx';
import { QuestionSolutionCard } from './QuestionSolutionCard.tsx';
import { StudyGuideBox } from './StudyGuideBox.tsx';

interface QuizViewProps {
  session: DiagnosticSession;
  onSubmitAnswer: (submission: AnswerSubmission, answerRevealed?: boolean) => void;
  onPauseAndExit: () => void;
}

export const QuizView: React.FC<QuizViewProps> = ({
  session,
  onSubmitAnswer,
  onPauseAndExit,
}) => {
  const question = useMemo(() => getCurrentQuestion(DATASET, session), [session]);
  const topic = useMemo(
    () => DATASET.topics.find((t) => t.id === session.currentTopicId),
    [session.currentTopicId],
  );

  const [instantExplainMode, setInstantExplainMode] = useState(true);
  const [pendingReview, setPendingReview] = useState<{
    submission: AnswerSubmission;
    outcome: 'correct' | 'wrong' | 'skipped';
    studentLabel: string;
    misconception?: string;
  } | null>(null);
  const [showStudyLesson, setShowStudyLesson] = useState(false);
  const [showFlagModal, setShowFlagModal] = useState(false);
  const [flagReason, setFlagReason] = useState('');

  const questionShownAtRef = useRef<number>(performance.now());
  const questionCardRef = useRef<HTMLDivElement>(null);
  const lastQuestionIdRef = useRef<string | null>(null);

  useEffect(() => {
    setPendingReview(null);
    setShowStudyLesson(false);
    setShowFlagModal(false);
    setFlagReason('');
    questionShownAtRef.current = performance.now();
    // After a long explanation (typical on phones) the next question would start above the
    // viewport: bring its card back into view.
    const card = questionCardRef.current;
    const isNextQuestion = lastQuestionIdRef.current !== null;
    lastQuestionIdRef.current = question?.id ?? null;
    if (isNextQuestion && card && card.getBoundingClientRect().top < 0) {
      card.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
  }, [question?.id]);

  if (!question || !topic) {
    return null;
  }

  const subMeta = SUBJECT_META[topic.subject];
  const modMeta = MODULE_META[topic.module];
  const questionNumber = session.answers.length + 1;

  const getResponseMs = () =>
    Math.max(300, Math.round(performance.now() - questionShownAtRef.current));

  const handleChildSubmission = (submission: AnswerSubmission) => {
    if (!instantExplainMode || submission.kind === 'flag_question') {
      onSubmitAnswer(submission);
      return;
    }

    if (submission.kind === 'skip') {
      setPendingReview({
        submission,
        outcome: 'skipped',
        studentLabel: '不会做（看了解析）',
      });
      return;
    }

    const graded = gradeQuestionSubmission(
      question,
      submission,
      session.config.minResponseMs,
    );
    setPendingReview({
      submission,
      outcome: graded.isCorrect ? 'correct' : 'wrong',
      studentLabel: formatStudentSubmission(question, submission),
      misconception: graded.misconception,
    });
  };

  const handleProceedNext = () => {
    if (!pendingReview) return;
    const sub = pendingReview.submission;
    setPendingReview(null);
    onSubmitAnswer(sub, true);
  };

  const handleSafeExit = () => {
    if (pendingReview) {
      onSubmitAnswer(pendingReview.submission, true);
    }
    onPauseAndExit();
  };

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      {/* Top Progress & Mode Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white px-4 py-3 shadow-2xs">
        <button
          type="button"
          onClick={handleSafeExit}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          先存起来，待会儿接着做
        </button>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-teal-50 px-2.5 py-1 font-semibold text-teal-900 select-none">
            <input
              type="checkbox"
              checked={instantExplainMode}
              onChange={(e) => setInstantExplainMode(e.target.checked)}
              className="h-3.5 w-3.5 rounded accent-teal-700"
            />
            每题答完立刻看答案与解析
          </label>

          <span className="text-slate-600">
            第 <strong className="text-slate-900">{questionNumber}</strong> 题
            <span className="text-slate-400">（最多 {session.config.maxQuestions} 题）</span>
          </span>
        </div>
      </div>

      {/* Gentle Parent Reminder Banner */}
      <div className="rounded-xl border border-amber-200/80 bg-amber-50/60 px-4 py-2.5 text-xs text-amber-950">
        <strong>给家长：</strong>先让孩子自己试一试。没学过或暂时想不起来，可以跳过
        {instantExplainMode ? '，马上看解题思路。' : '。'}
      </div>

      {session.targetedRetest && (
        <p className="text-sm font-semibold text-sky-900">
          定向复测只测「{topic.name}」，最多两题。请独立作答，跳过或答得过快都需要再确认。
        </p>
      )}
      {Boolean(session.questionExposure?.[question.id]) ? (
        <p role="status" className="rounded-xl bg-amber-50 p-3 text-sm text-amber-950">
          本机已做过或展示过这道题，结果仅供练习参考。共用设备时，记录也会共用。
        </p>
      ) : question.role === 'practice' && !question.diagnostic_parallel_of ? (
        <p role="status" className="rounded-xl bg-sky-50 p-3 text-sm text-sky-950">
          这道题用来练习。
        </p>
      ) : null}

      {/* Main Question Card */}
      <div
        ref={questionCardRef}
        data-question-id={question.id}
        className="scroll-mt-3 sm:scroll-mt-24 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-md border px-2.5 py-0.5 text-xs font-bold ${modMeta.badgeClass}`}
            >
              {subMeta.name} · {topic.stage}
              {topic.grade}年级
            </span>
            <span className="rounded bg-stone-100 px-2 py-0.5 text-xs font-medium text-slate-600">
              {QUESTION_TYPE_LABELS[question.question_type]}
            </span>
          </div>

          <span className="text-xs font-medium text-slate-500">
            正在考查：{topic.name}（
            {(session.nodeStates[topic.id]?.questionIdsAsked.indexOf(question.id) ?? 0) === 0
              ? '本节第 1 题'
              : '本节第 2 题 · 确认'}
            ）
          </span>
        </div>

        {/* Question Prompt */}
        <div className="mt-5 text-base leading-relaxed font-medium text-slate-900 sm:text-lg">
          <MathText text={question.prompt} />
        </div>

        {/* Optional Vector Diagram */}
        {question.diagram && <MathDiagram diagram={question.diagram} />}

        {/* Interactive Controls */}
        <div className="mt-6">
          <QuestionInteractiveControls
            question={question}
            topicId={topic.id}
            disabled={Boolean(pendingReview)}
            submitLabel="提交答案"
            getResponseMs={getResponseMs}
            onSubmit={handleChildSubmission}
            extraLeftActions={
              <>
                <button
                  type="button"
                  onClick={() =>
                    handleChildSubmission({
                      kind: 'skip',
                      responseMs: getResponseMs(),
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-stone-50"
                >
                  <SkipForward className="h-3.5 w-3.5" />
                  {instantExplainMode ? '这题不会，看答案解析' : '跳过这题'}
                </button>

                <button
                  type="button"
                  onClick={() => setShowFlagModal((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-xl px-2.5 py-2 text-xs text-slate-400 hover:bg-stone-100 hover:text-slate-700"
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  题目有问题？
                </button>
              </>
            }
          />
        </div>

        {/* Instant Post-Answer Solution + Core Understanding + Micro-Lesson */}
        {pendingReview && (
          <div className="mt-6 space-y-4 border-t border-stone-200 pt-5">
            <QuestionSolutionCard
              recordReveal
              question={question}
              attemptOutcome={pendingReview.outcome}
              studentAnswerLabel={pendingReview.studentLabel}
              misconception={pendingReview.misconception}
            />

            {topic.study_guide && (
              <div>
                <button
                  type="button"
                  onClick={() => setShowStudyLesson((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-800 hover:underline"
                >
                  <BookOpen className="h-4 w-4" />
                  {showStudyLesson
                    ? `收起「${topic.name}」一分钟讲义`
                    : `顺便看看「${topic.name}」一分钟讲义`}
                </button>
                {showStudyLesson && (
                  <div className="mt-2.5">
                    <StudyGuideBox
                      topicName={topic.name}
                      studyGuide={topic.study_guide}
                      compact
                    />
                  </div>
                )}
              </div>
            )}

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={handleProceedNext}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-800 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-teal-900"
              >
                看懂了，下一题
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Flag Ambiguous Question Drawer */}
        {showFlagModal && !pendingReview && (
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-slate-700">
            <div className="flex items-center gap-1.5 font-bold text-amber-900">
              <AlertTriangle className="h-4 w-4 text-amber-700" />
              题目看不懂、有歧义或显示异常？（不会算孩子做错）
            </div>
            <p className="mt-1 leading-relaxed">
              点下方按钮会跳过这道题，不会把这一节误判为薄弱点。
            </p>
            <input
              type="text"
              value={flagReason}
              onChange={(e) => setFlagReason(e.target.value)}
              placeholder="可选：简单记一下哪里不清楚"
              className="mt-2 w-full rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs"
            />
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  onSubmitAnswer({
                    kind: 'flag_question',
                    reason: flagReason.trim() || undefined,
                    responseMs: getResponseMs(),
                  })
                }
                className="rounded-lg bg-amber-700 px-3.5 py-1.5 font-semibold text-white hover:bg-amber-800"
              >
                跳过这题，继续
              </button>
              <a
                href={buildQuestionFeedbackIssueUrl(question.id, session.dataVersion)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-amber-400 bg-white px-3 py-1.5 font-medium text-amber-900 hover:bg-amber-100/50"
              >
                反馈这道题
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
