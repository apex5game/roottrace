import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Eye,
  EyeOff,
  PlayCircle,
  RotateCcw,
  Search,
} from 'lucide-react';
import type { ChainModule, Question, SubjectId } from '../../schema/index.ts';
import {
  formatStudentSubmission,
  gradeQuestionSubmission,
  type AnswerSubmission,
} from '../../engine/index.ts';
import {
  DATASET,
  MODULE_META,
  QUESTION_TYPE_LABELS,
  SUBJECT_META,
  VISIBLE_SUBJECT_IDS,
} from '../dataset.ts';
import { MathDiagram } from './MathDiagram.tsx';
import { MathText } from './MathText.tsx';
import { QuestionInteractiveControls } from './QuestionInteractiveControls.tsx';
import { QuestionSolutionCard } from './QuestionSolutionCard.tsx';
import { StudyGuideBox } from './StudyGuideBox.tsx';
import { QUESTION_INDEX, useQuestionBank } from '../questionBank.ts';
import { QuestionBankStatus } from './QuestionBankGate.tsx';

interface StudyCenterViewProps {
  initialSubject?: SubjectId;
  initialTopicId?: string | null;
  onStartDiagnosisAt: (topicId: string) => void;
}

export const StudyCenterView: React.FC<StudyCenterViewProps> = ({
  initialSubject = 'math',
  initialTopicId = null,
  onStartDiagnosisAt,
}) => {
  const initialTopicObj = initialTopicId
    ? DATASET.topics.find((t) => t.id === initialTopicId)
    : undefined;

  const [subject, setSubject] = useState<SubjectId>(initialTopicObj?.subject ?? initialSubject);
  const [moduleFilter, setModuleFilter] = useState<ChainModule | 'all'>('all');
  const [search, setSearch] = useState('');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    initialTopicObj?.id ?? 'frac.common-denominator',
  );
  const [expandAllSolutions, setExpandAllSolutions] = useState(false);

  // Per-question practice attempts inside Study Center
  const [attempts, setAttempts] = useState<
    Record<
      string,
      {
        outcome: 'correct' | 'wrong' | 'skipped';
        studentLabel: string;
        misconception?: string;
      }
    >
  >({});
  const [manualOpenSolution, setManualOpenSolution] = useState<Record<string, boolean>>({});

  const subjectTopics = useMemo(() => {
    return DATASET.topics.filter((t) => {
      if (t.subject !== subject) return false;
      if (moduleFilter !== 'all' && t.module !== moduleFilter) return false;
      if (
        search.trim() &&
        !t.name.toLowerCase().includes(search.trim().toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [subject, moduleFilter, search]);

  const activeTopic = useMemo(() => {
    const inCurrent = subjectTopics.find((t) => t.id === selectedTopicId);
    if (inCurrent) return inCurrent;
    return subjectTopics[0] ?? DATASET.topics.find((t) => t.subject === subject) ?? DATASET.topics[0];
  }, [subjectTopics, selectedTopicId, subject]);

  const bank = useQuestionBank([activeTopic.subject]);
  const activeQuestions = useMemo(
    () => (bank.ready ? DATASET.questions.filter((q) => q.topic_id === activeTopic.id) : []),
    [activeTopic.id, bank.ready],
  );

  const prereqEdges = useMemo(
    () => DATASET.dependencies.filter((d) => d.to === activeTopic.id),
    [activeTopic.id],
  );

  const nextEdges = useMemo(
    () => DATASET.dependencies.filter((d) => d.from === activeTopic.id),
    [activeTopic.id],
  );

  const handleSelectSubject = (nextSub: SubjectId) => {
    setSubject(nextSub);
    setModuleFilter('all');
    const first = DATASET.topics.find((t) => t.subject === nextSub);
    if (first) setSelectedTopicId(first.id);
  };

  const handlePracticeSubmit = (q: Question, sub: AnswerSubmission) => {
    if (sub.kind === 'skip') {
      setAttempts((prev) => ({
        ...prev,
        [q.id]: { outcome: 'skipped', studentLabel: '直接查看答案解析' },
      }));
      return;
    }
    const graded = gradeQuestionSubmission(q, sub, 0);
    setAttempts((prev) => ({
      ...prev,
      [q.id]: {
        outcome: graded.isCorrect ? 'correct' : 'wrong',
        studentLabel: formatStudentSubmission(q, sub),
        misconception: graded.misconception,
      },
    }));
  };

  return (
    <div className="space-y-6">
      {/* Friendly How-Child-Should-Study Banner */}
      <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-900 border border-teal-200">
              <BookOpenCheck className="h-3.5 w-3.5" />
              每节有讲义、练习和分步解析。
            </div>
            <h1 className="mt-2 text-xl font-bold text-slate-900">
              孩子怎么一步步把薄弱点真正学懂？
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
              每天 15 分钟，按这四步学透一节：<strong>① 先读「大白话原理」</strong>（搞懂为什么）→{' '}
              <strong>② 看清「做题步骤」和「易错坑」</strong> → <strong>③ 动手做本节配套题</strong> →{' '}
              <strong>④ 读懂「底层核心理解」，再讲给爸妈听一遍</strong>。
            </p>
          </div>

          <button
            type="button"
            onClick={() => setExpandAllSolutions((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-teal-700/30 bg-teal-50 px-4 py-2 text-xs font-bold text-teal-900 hover:bg-teal-100"
          >
            {expandAllSolutions ? (
              <>
                <EyeOff className="h-4 w-4" /> 收起答案（让孩子先自己做）
              </>
            ) : (
              <>
                <Eye className="h-4 w-4" /> 展开本节全部答案与解析
              </>
            )}
          </button>
        </div>

        {/* Subject Tabs + Filters */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            {VISIBLE_SUBJECT_IDS.map((subId) => {
              const sMeta = SUBJECT_META[subId];
              const count = DATASET.topics.filter((t) => t.subject === subId).length;
              const qCount = QUESTION_INDEX.bySubject[subId] ?? 0;
              const isActive = subject === subId;

              return (
                <button
                  key={subId}
                  type="button"
                  onClick={() => handleSelectSubject(subId)}
                  className={`rounded-xl border px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    isActive
                      ? sMeta.activeTabClass
                      : 'border-stone-300 bg-stone-50 text-slate-700 hover:bg-stone-100'
                  }`}
                >
                  {sMeta.name}（{count} 讲 · {qCount} 题）
                </button>
              );
            })}
          </div>

          <div className="flex max-w-full flex-wrap items-center gap-2">
            <select
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value as ChainModule | 'all')}
              className="max-w-full rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700"
            >
              <option value="all">当前学科全部章节</option>
              {SUBJECT_META[subject].modules.map((m) => (
                <option key={m} value={m}>
                  {MODULE_META[m].title}
                </option>
              ))}
            </select>

            <div className="relative">
              <Search className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="搜知识点名称…"
                className="w-40 rounded-lg border border-stone-300 bg-stone-50 py-1.5 pr-3 pl-8 text-xs focus:border-teal-700 focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Split View: Left Chapter List + Right Lesson & Questions */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Topic Sidebar */}
        <aside className="max-h-[760px] overflow-y-auto rounded-2xl border border-stone-200 bg-white p-3 shadow-2xs lg:col-span-4">
          <div className="px-2 py-1.5 text-xs font-bold text-slate-500">
            点任一知识点开始学习（共 {subjectTopics.length} 节）
          </div>
          <ul className="mt-1 space-y-1">
            {subjectTopics.map((t) => {
              const isSelected = t.id === activeTopic.id;
              return (
                <li key={t.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedTopicId(t.id)}
                    className={`w-full rounded-xl px-3 py-2.5 text-left transition ${
                      isSelected
                        ? 'bg-teal-900 text-white shadow-2xs'
                        : 'hover:bg-stone-100 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] opacity-80">
                      <span>
                        {t.stage} · {t.grade}年级
                      </span>
                      <span>{MODULE_META[t.module].shortTitle}</span>
                    </div>
                    <div className="mt-0.5 text-sm font-bold">{t.name}</div>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Lesson & Question Cards */}
        <div className="space-y-6 lg:col-span-8">
          {/* Lesson Header */}
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-100 pb-4">
              <div>
                <span
                  className={`inline-block rounded-md border px-2.5 py-0.5 text-xs font-semibold ${
                    MODULE_META[activeTopic.module].badgeClass
                  }`}
                >
                  {SUBJECT_META[activeTopic.subject].name} · {activeTopic.stage}
                  {activeTopic.grade}年级
                </span>
                <h2 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">
                  {activeTopic.name}
                </h2>
                <p className="mt-1 text-xs text-slate-600">
                  <strong>过关标准：</strong>
                  {activeTopic.mastery}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onStartDiagnosisAt(activeTopic.id)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-teal-800 px-4 py-2 text-xs font-bold text-white hover:bg-teal-900"
              >
                <PlayCircle className="h-4 w-4" />
                从这一节开始查漏洞
              </button>
            </div>

            {/* Prerequisite & Next Step Quick Jump */}
            {(prereqEdges.length > 0 || nextEdges.length > 0) && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-stone-50 p-3 text-xs">
                  <div className="font-bold text-slate-700">
                    ← 这节看不太懂？先回头补这些基础：
                  </div>
                  {prereqEdges.length === 0 ? (
                    <p className="mt-1 text-slate-400">这是本条知识链最底层的起点，直接学就行。</p>
                  ) : (
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {prereqEdges.map((e) => {
                        const pt = DATASET.topics.find((x) => x.id === e.from);
                        return (
                          <button
                            key={e.from}
                            type="button"
                            onClick={() => setSelectedTopicId(e.from)}
                            className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1 font-semibold text-teal-900 hover:border-teal-700"
                          >
                            <ArrowLeft className="h-3 w-3" />
                            {pt?.grade}年级·{pt?.name ?? e.from}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="rounded-xl bg-stone-50 p-3 text-xs">
                  <div className="font-bold text-slate-700">→ 学完这节，可以接着学：</div>
                  {nextEdges.length === 0 ? (
                    <p className="mt-1 text-slate-400">这是本条知识链的最高一节。</p>
                  ) : (
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {nextEdges.map((e) => {
                        const nt = DATASET.topics.find((x) => x.id === e.to);
                        return (
                          <button
                            key={e.to}
                            type="button"
                            onClick={() => setSelectedTopicId(e.to)}
                            className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1 font-semibold text-slate-800 hover:border-teal-700"
                          >
                            {nt?.grade}年级·{nt?.name ?? e.to}
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Embedded Micro-Lesson (downloaded with the subject's question chunk) */}
            {!bank.ready && !bank.error && (
              <div className="mt-5 text-sm text-slate-500">正在加载本节讲义…</div>
            )}
            {activeTopic.study_guide && (
              <div className="mt-5">
                <StudyGuideBox
                  topicName={activeTopic.name}
                  studyGuide={activeTopic.study_guide}
                />
              </div>
            )}
          </div>

          {/* Practice & Explained Questions */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              本节配套题（共 {QUESTION_INDEX.byTopic[activeTopic.id] ?? 0} 题 · 先自己做，提交或点「直接看答案与解析」即可看到详解）
            </h3>

            {!bank.ready && (
              <QuestionBankStatus subjects={[activeTopic.subject]} state={bank} compact />
            )}

            {activeQuestions.map((q, idx) => {
              const att = attempts[q.id];
              const isSolutionVisible =
                expandAllSolutions || Boolean(att) || Boolean(manualOpenSolution[q.id]);

              const roleLabel =
                q.role === 'primary'
                  ? '基础理解'
                  : q.role === 'confirm'
                    ? '变式确认'
                    : '举一反三';

              return (
                <div
                  key={q.id}
                  data-question-id={q.id}
                  className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-teal-900 px-2 py-0.5 text-xs font-bold text-white">
                        题 {idx + 1}
                      </span>
                      <span className="text-xs font-bold text-slate-700">{roleLabel}</span>
                      <span className="rounded bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                        {QUESTION_TYPE_LABELS[q.question_type]}
                      </span>
                      {q.verify.status === 'unverified' && (
                        <span className="text-[11px] text-slate-600">自学练习</span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {att && (
                        <button
                          type="button"
                          onClick={() =>
                            setAttempts((prev) => {
                              const copy = { ...prev };
                              delete copy[q.id];
                              return copy;
                            })
                          }
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900"
                        >
                          <RotateCcw className="h-3 w-3" /> 重新做这题
                        </button>
                      )}

                      {!expandAllSolutions && !att && (
                        <button
                          type="button"
                          onClick={() =>
                            setManualOpenSolution((prev) => ({
                              ...prev,
                              [q.id]: !prev[q.id],
                            }))
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-stone-50 px-2.5 py-1 text-xs font-semibold text-teal-900 hover:bg-stone-100"
                        >
                          {manualOpenSolution[q.id] ? (
                            <>
                              <EyeOff className="h-3.5 w-3.5" /> 隐藏答案解析
                            </>
                          ) : (
                            <>
                              <Eye className="h-3.5 w-3.5" /> 直接看答案与解析
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 text-base leading-relaxed font-medium text-slate-900">
                    <MathText text={q.prompt} />
                  </div>

                  {q.diagram && <MathDiagram diagram={q.diagram} />}

                  <div className="mt-4">
                    <QuestionInteractiveControls
                      question={q}
                      topicId={activeTopic.id}
                      disabled={Boolean(att)}
                      submitLabel="提交核对答案"
                      getResponseMs={() => 8000}
                      onSubmit={(sub) => handlePracticeSubmit(q, sub)}
                    />
                  </div>

                  {isSolutionVisible && (
                    <div className="mt-5">
                      <QuestionSolutionCard
                        recordReveal
                        question={q}
                        attemptOutcome={att?.outcome}
                        studentAnswerLabel={att?.studentLabel}
                        misconception={att?.misconception}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
