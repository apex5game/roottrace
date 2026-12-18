import React, { useMemo, useState } from 'react';
import { CheckCircle2, ExternalLink, MessageSquareWarning, XCircle } from 'lucide-react';
import type { ChainModule, Question, SubjectId } from '../../schema/index.ts';
import { gradeQuestionSubmission } from '../../engine/index.ts';
import {
  buildGeneralFeedbackIssueUrl,
  buildQuestionFeedbackIssueUrl,
  buildTopicFeedbackIssueUrl,
  DATASET,
  MODULE_META,
  QUESTION_TYPE_LABELS,
  SUBJECT_META,
  VERIFY_STATUS_META,
  VISIBLE_SUBJECT_IDS,
} from '../dataset.ts';
import { MathDiagram } from './MathDiagram.tsx';
import { MathText } from './MathText.tsx';
import { QuestionInteractiveControls } from './QuestionInteractiveControls.tsx';
import { QuestionSolutionCard } from './QuestionSolutionCard.tsx';
import { useQuestionBank } from '../questionBank.ts';
import { QuestionBankStatus } from './QuestionBankGate.tsx';

/**
 * 错题反馈：browse any lesson with its questions, answers and explanations, and open a pre-filled
 * GitHub issue for the question (or the lesson / prerequisite links) that looks wrong.
 */
/** Lessons shown at once; a module can hold 25 lessons (about 250 questions), too many for phones. */
const TOPICS_PER_PAGE = 3;

export const FeedbackView: React.FC = () => {
  const [subject, setSubject] = useState<SubjectId>('math');
  const [batch, setBatch] = useState<ChainModule>(SUBJECT_META.math.modules[0]);
  const [shownCount, setShownCount] = useState(TOPICS_PER_PAGE);
  const dataVersion = DATASET.manifest.data_version;

  const handleSubjectChange = (nextSub: SubjectId) => {
    setSubject(nextSub);
    setBatch(SUBJECT_META[nextSub].modules[0]);
    setShownCount(TOPICS_PER_PAGE);
  };

  const handleBatchChange = (nextBatch: ChainModule) => {
    setBatch(nextBatch);
    setShownCount(TOPICS_PER_PAGE);
  };

  const batchTopics = useMemo(
    () => DATASET.topics.filter((t) => t.subject === subject && t.module === batch),
    [subject, batch],
  );

  const bank = useQuestionBank([subject]);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900">
            <MessageSquareWarning className="h-3.5 w-3.5" />
            错题反馈
          </div>
          <h1 className="mt-2.5 text-xl font-bold text-slate-900">发现题目有错？告诉我们</h1>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            每道题的答案和解析都已逐题确认过，但难免还有疏漏。选到那一节，点题目下面的“反馈这道题”，会打开
            GitHub 的反馈页面，题目编号已经填好，写清哪里不对就行。请不要填写孩子的姓名、学校等个人信息。
          </p>
          <a
            href={buildGeneralFeedbackIssueUrl(dataVersion)}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-teal-800 underline underline-offset-2 hover:text-teal-950"
          >
            其他问题或建议
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        <div className="mt-5 space-y-3 border-t border-stone-100 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-600">学科：</span>
            {VISIBLE_SUBJECT_IDS.map((subId) => (
              <button
                key={subId}
                type="button"
                onClick={() => handleSubjectChange(subId)}
                className={`rounded-lg border px-3.5 py-1.5 text-xs font-bold ${
                  subject === subId
                    ? SUBJECT_META[subId].activeTabClass
                    : 'border-stone-300 bg-stone-50 text-slate-700'
                }`}
              >
                {SUBJECT_META[subId].name}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-600">章节：</span>
            {SUBJECT_META[subject].modules.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => handleBatchChange(m)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                  batch === m
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-stone-300 bg-white text-slate-700 hover:bg-stone-50'
                }`}
              >
                {MODULE_META[m].title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {!bank.ready && <QuestionBankStatus subjects={[subject]} state={bank} />}

      <div className="space-y-5">
        {bank.ready &&
          batchTopics.slice(0, shownCount).map((topic) => {
            const incoming = DATASET.dependencies.filter((d) => d.to === topic.id);
            const qs = DATASET.questions.filter((q) => q.topic_id === topic.id);
            const vMeta = VERIFY_STATUS_META[topic.verify.status];

            return (
              <section
                key={topic.id}
                className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-100 pb-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base font-bold text-slate-900">
                        {topic.stage}
                        {topic.grade}年级 · {topic.name}
                      </h2>
                      <span
                        className={`rounded border px-2 py-0.5 text-[11px] font-medium ${vMeta.badgeClass}`}
                      >
                        {vMeta.shortLabel}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600">
                      <strong>过关标准：</strong>
                      {topic.mastery}
                    </p>
                    {incoming.length > 0 && (
                      <p className="mt-1.5 text-xs text-slate-600">
                        <strong>前置基础：</strong>
                        {incoming
                          .map((edge) => {
                            const src = DATASET.topics.find((t) => t.id === edge.from);
                            return `${src?.name ?? edge.from}（${edge.strength === 'hard' ? '必会' : '辅助'}）`;
                          })
                          .join('、')}
                      </p>
                    )}
                  </div>
                  <a
                    href={buildTopicFeedbackIssueUrl(topic.id, topic.name, dataVersion)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-stone-50"
                  >
                    反馈这一节（讲义或前置关系）
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                <div className="mt-5 space-y-4">
                  {qs.map((q, qIdx) => (
                    <FeedbackQuestion
                      key={q.id}
                      question={q}
                      index={qIdx}
                      topicId={topic.id}
                      dataVersion={dataVersion}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        {bank.ready && shownCount < batchTopics.length && (
          <button
            type="button"
            onClick={() => setShownCount((n) => n + TOPICS_PER_PAGE)}
            className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-stone-50"
          >
            再显示 {Math.min(TOPICS_PER_PAGE, batchTopics.length - shownCount)} 节（本章还有{' '}
            {batchTopics.length - shownCount} 节）
          </button>
        )}
      </div>
    </div>
  );
};

/** One question: try it with the normal answer controls, then compare with the standard answer. */
const FeedbackQuestion: React.FC<{
  question: Question;
  index: number;
  topicId: string;
  dataVersion: string;
}> = ({ question: q, index, topicId, dataVersion }) => {
  const [result, setResult] = useState<boolean | null>(null);
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-3 rounded-xl border border-stone-200 bg-stone-50/40 p-4 text-xs">
      <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
        <span className="font-bold text-slate-700">
          第 {index + 1} 题 · {QUESTION_TYPE_LABELS[q.question_type]}
        </span>
        <code className="truncate">{q.id}</code>
      </div>
      <div className="text-sm font-medium text-slate-900">
        <MathText text={q.prompt} />
      </div>
      {q.diagram && <MathDiagram diagram={q.diagram} />}

      {result === null ? (
        <QuestionInteractiveControls
          question={q}
          topicId={topicId}
          submitLabel="做完了，对一下答案"
          getResponseMs={() => 10000}
          onSubmit={(sub) => {
            setResult(gradeQuestionSubmission(q, sub, 0).isCorrect);
            setOpen(true);
          }}
        />
      ) : (
        <div
          className={`flex flex-wrap items-center justify-between gap-2 rounded-lg px-3.5 py-2 font-bold ${
            result ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-900'
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            {result ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                和标准答案一致
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-amber-700" />
                和标准答案不一样。看看解析，如果觉得题目或答案有问题，请反馈
              </>
            )}
          </span>
          <button type="button" onClick={() => setResult(null)} className="text-xs underline">
            再做一次
          </button>
        </div>
      )}

      <details open={open} onToggle={(e) => setOpen((e.target as HTMLDetailsElement).open)}>
        <summary className="cursor-pointer text-xs font-semibold text-teal-800">看答案与解析</summary>
        {/* Render the solution only when opened: hundreds of KaTeX-heavy cards stall mobile browsers. */}
        {open && (
          <div className="pt-2.5">
            <QuestionSolutionCard question={q} showFeedbackLink={false} recordReveal />
          </div>
        )}
      </details>
      <a
        href={buildQuestionFeedbackIssueUrl(q.id, dataVersion)}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1 rounded-lg border border-amber-400 bg-white px-3 py-1.5 font-medium text-amber-900 hover:bg-amber-50"
      >
        反馈这道题
        <ExternalLink className="h-3 w-3" />
      </a>
    </div>
  );
};
