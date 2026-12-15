import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Download,
  ExternalLink,
  EyeOff,
} from 'lucide-react';
import type { ChainModule, Question, SubjectId } from '../../schema/index.ts';
import {
  formatStudentSubmission,
  gradeQuestionSubmission,
  type AnswerSubmission,
} from '../../engine/index.ts';
import {
  buildReviewReceiptIssueUrl,
  DATASET,
  MODULE_META,
  QUESTION_TYPE_LABELS,
  SUBJECT_META,
  VERIFY_STATUS_META,
  VISIBLE_SUBJECT_IDS,
} from '../dataset.ts';
import {
  loadWorkbenchState,
  saveWorkbenchState,
  type WorkbenchStorageState,
} from '../storage.ts';
import { MathDiagram } from './MathDiagram.tsx';
import { MathText } from './MathText.tsx';
import { QuestionInteractiveControls } from './QuestionInteractiveControls.tsx';
import { QuestionSolutionCard } from './QuestionSolutionCard.tsx';
import { useQuestionBank } from '../questionBank.ts';
import { QuestionBankStatus } from './QuestionBankGate.tsx';

export const WorkbenchView: React.FC = () => {
  const [wbState, setWbState] = useState<WorkbenchStorageState>(() => loadWorkbenchState());
  const [subject, setSubject] = useState<SubjectId>('math');
  const [batch, setBatch] = useState<ChainModule>('fraction');
  const [copiedMd, setCopiedMd] = useState(false);

  useEffect(() => {
    saveWorkbenchState(wbState);
  }, [wbState]);

  const handleSubjectChange = (nextSub: SubjectId) => {
    setSubject(nextSub);
    setBatch(SUBJECT_META[nextSub].modules[0]);
  };

  const batchTopics = useMemo(
    () => DATASET.topics.filter((t) => t.module === batch),
    [batch],
  );

  const bank = useQuestionBank([subject]);

  const batchTitle = `${SUBJECT_META[subject].name} · ${MODULE_META[batch].title}（${batchTopics.length} 节）`;

  const handleBlindSubmit = (q: Question, sub: AnswerSubmission) => {
    const graded = gradeQuestionSubmission(q, sub, 0);
    const label = formatStudentSubmission(q, sub);
    setWbState((prev) => ({
      ...prev,
      solvedAnswers: {
        ...prev.solvedAnswers,
        [q.id]: {
          rawAnswer: label,
          matchedPreset: graded.isCorrect,
          verdict: graded.isCorrect ? 'approve' : 'flag',
          comment: prev.solvedAnswers[q.id]?.comment ?? '',
        },
      },
    }));
  };

  const receiptData = useMemo(() => {
    const dateStr = new Date().toISOString().slice(0, 10);
    const topicIds = new Set(batchTopics.map((t) => t.id));
    const batchQuestions = DATASET.questions.filter((q) => topicIds.has(q.topic_id));
    const batchEdges = DATASET.dependencies.filter((d) => topicIds.has(d.to));

    const blindSolvedCount = batchQuestions.filter((q) => wbState.solvedAnswers[q.id]).length;
    const blindMatchedCount = batchQuestions.filter(
      (q) => wbState.solvedAnswers[q.id]?.matchedPreset,
    ).length;

    const lines: string[] = [
      `## RootTrace 一线教师审题与把关签字单`,
      ``,
      `- **审阅章节**：${batchTitle}`,
      `- **数据版本**：\`v${DATASET.manifest.data_version}\``,
      `- **老师署名**：${wbState.reviewerName || '（未填写）'}`,
      `- **任教学段与教龄**：${wbState.reviewerRole || '（未填写）'}`,
      `- **日期**：${dateStr}`,
      `- **盲解核对进度**：已做 ${blindSolvedCount} / ${batchQuestions.length} 题（与题库标准答案一致 ${blindMatchedCount} 题）`,
      ``,
      `### 1. 知识点划分与讲义审阅`,
    ];

    for (const t of batchTopics) {
      const tr = wbState.topicReviews[t.id];
      const mark =
        tr?.verdict === 'approve'
          ? '[x] 认可通过'
          : tr?.verdict === 'revise'
            ? '[!] 建议优化'
            : '[ ] 待勾选';
      lines.push(`- ${mark} \`${t.id}\` **${t.name}**（${t.grade}年级）`);
    }

    lines.push(``, `### 2. 前置基础连线审阅`);
    for (const e of batchEdges) {
      const key = `${e.from}->${e.to}`;
      const er = wbState.edgeReviews[key];
      const statusText =
        er?.verdict === 'approve'
          ? '[x] 认可'
          : er?.verdict === 'suggest_soft'
            ? '[~] 建议改为辅助基础'
            : er?.verdict === 'dispute'
              ? '[!] 有异议'
              : '[ ] 待审';
      lines.push(`- ${statusText} \`${key}\` (${e.strength})：${e.reason}`);
    }

    lines.push(``, `### 3. 题目独立盲解记录`);
    for (const q of batchQuestions) {
      const sr = wbState.solvedAnswers[q.id];
      if (!sr) {
        lines.push(`- [ ] \`${q.id}\` 尚未做题`);
      } else {
        const matchTag = sr.matchedPreset ? '✅ 与标准答案一致' : '⚠️ 与标准答案不一致';
        lines.push(`- [x] \`${q.id}\` 作答：${sr.rawAnswer}（${matchTag}）`);
      }
    }

    return {
      markdown: lines.join('\n'),
      jsonString: JSON.stringify(
        {
          schema: 'roottrace-teacher-review-receipt-v1',
          dataVersion: DATASET.manifest.data_version,
          generatedAt: new Date().toISOString(),
          batch,
          reviewer: { name: wbState.reviewerName, role: wbState.reviewerRole },
          topics: wbState.topicReviews,
          edges: wbState.edgeReviews,
          blindSolve: wbState.solvedAnswers,
        },
        null,
        2,
      ),
      blindSolvedCount,
      totalQuestions: batchQuestions.length,
    };
  }, [batch, batchTitle, batchTopics, wbState, bank.ready]);

  const handleCopyMarkdown = async () => {
    await navigator.clipboard.writeText(receiptData.markdown);
    setCopiedMd(true);
    setTimeout(() => setCopiedMd(false), 2000);
  };

  const handleDownloadReceiptJson = () => {
    const blob = new Blob([receiptData.jsonString], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `roottrace-review-${batch}-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
              <EyeOff className="h-3.5 w-3.5" />
              老师审题把关专用页（提交前隐藏答案独立做题，核对无误后公开揭晓）
            </div>
            <h1 className="mt-2.5 text-xl font-bold text-slate-900">
              一线教师题库把关与盲解工作台
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              欢迎{VISIBLE_SUBJECT_IDS.map((s) => SUBJECT_META[s].name).join('、')}老师帮忙把关知识点顺序与题目质量！不需要懂编程，选好章节做一遍题，底部即可一键复制审题记录。
            </p>
          </div>

          <div className="grid w-full gap-2.5 sm:w-auto sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600">
                您的称呼署名（公开致谢用）
              </label>
              <input
                type="text"
                value={wbState.reviewerName}
                onChange={(e) =>
                  setWbState((prev) => ({ ...prev, reviewerName: e.target.value }))
                }
                placeholder="例：王老师（初二数学）"
                className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-1.5 text-xs focus:border-teal-700 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-600">
                任教学段与教龄备注
              </label>
              <input
                type="text"
                value={wbState.reviewerRole}
                onChange={(e) =>
                  setWbState((prev) => ({ ...prev, reviewerRole: e.target.value }))
                }
                placeholder="例：一线任教 10 年"
                className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-1.5 text-xs focus:border-teal-700 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Subject & Module Batch Picker */}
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
            <span className="text-xs font-bold text-slate-600">章节批次：</span>
            {SUBJECT_META[subject].modules.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setBatch(m)}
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
        {bank.ready && batchTopics.map((topic, idx) => {
          const incoming = DATASET.dependencies.filter((d) => d.to === topic.id);
          const qs = DATASET.questions.filter((q) => q.topic_id === topic.id);
          const topicRev = wbState.topicReviews[topic.id];
          const vMeta = VERIFY_STATUS_META[topic.verify.status];

          return (
            <section
              key={topic.id}
              className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-100 pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-stone-200 px-2 py-0.5 text-xs font-bold text-slate-800">
                      #{idx + 1}
                    </span>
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
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setWbState((prev) => ({
                        ...prev,
                        topicReviews: {
                          ...prev.topicReviews,
                          [topic.id]: { verdict: 'approve', comment: '' },
                        },
                      }))
                    }
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                      topicRev?.verdict === 'approve'
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-stone-300 bg-white text-slate-700 hover:bg-stone-50'
                    }`}
                  >
                    ✓ 认可本节标准
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setWbState((prev) => ({
                        ...prev,
                        topicReviews: {
                          ...prev.topicReviews,
                          [topic.id]: { verdict: 'revise', comment: '' },
                        },
                      }))
                    }
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                      topicRev?.verdict === 'revise'
                        ? 'border-amber-600 bg-amber-600 text-white'
                        : 'border-stone-300 bg-white text-slate-700 hover:bg-stone-50'
                    }`}
                  >
                    建议修改
                  </button>
                </div>
              </div>

              {incoming.length > 0 && (
                <div className="mt-4 space-y-2">
                  <h3 className="text-xs font-bold text-slate-800">前置基础连线审阅：</h3>
                  {incoming.map((edge) => {
                    const edgeKey = `${edge.from}->${edge.to}`;
                    const srcTopic = DATASET.topics.find((t) => t.id === edge.from);
                    const edgeRev = wbState.edgeReviews[edgeKey];
                    return (
                      <div
                        key={edgeKey}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-stone-50/70 p-3 text-xs"
                      >
                        <div>
                          <div className="font-bold text-slate-900">
                            {srcTopic?.name ?? edge.from} → {topic.name}（
                            {edge.strength === 'hard' ? '必会基础' : '辅助基础'}）
                          </div>
                          <div className="mt-0.5 text-slate-600">理由：{edge.reason}</div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {(
                            [
                              ['approve', '认可'],
                              ['suggest_soft', '建议改辅助'],
                              ['dispute', '有异议'],
                            ] as const
                          ).map(([vKey, vLabel]) => (
                            <button
                              key={vKey}
                              type="button"
                              onClick={() =>
                                setWbState((prev) => ({
                                  ...prev,
                                  edgeReviews: {
                                    ...prev.edgeReviews,
                                    [edgeKey]: { verdict: vKey, comment: '' },
                                  },
                                }))
                              }
                              className={`rounded-md border px-2.5 py-1 text-[11px] font-medium ${
                                edgeRev?.verdict === vKey
                                  ? 'border-teal-800 bg-teal-800 text-white'
                                  : 'border-stone-300 bg-white text-slate-700'
                              }`}
                            >
                              {vLabel}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="mt-5 space-y-4">
                <h3 className="text-xs font-bold text-slate-800">
                  配套题目独立盲解核对（共 {qs.length} 题）：
                </h3>
                {qs.map((q, qIdx) => {
                  const solved = wbState.solvedAnswers[q.id];
                  return (
                    <div
                      key={q.id}
                      className="space-y-3 rounded-xl border border-stone-200 bg-stone-50/40 p-4 text-xs"
                    >
                      <div className="flex items-center justify-between text-[11px] text-slate-500">
                        <span className="font-bold text-slate-700">
                          第 {qIdx + 1} 题 · {QUESTION_TYPE_LABELS[q.question_type]}
                        </span>
                        <code>{q.id}</code>
                      </div>

                      <div className="text-sm font-medium text-slate-900">
                        <MathText text={q.prompt} />
                      </div>
                      {q.diagram && <MathDiagram diagram={q.diagram} />}

                      {!solved ? (
                        <QuestionInteractiveControls
                          question={q}
                          topicId={topic.id}
                          submitLabel="提交盲解并核对预设答案"
                          getResponseMs={() => 10000}
                          onSubmit={(sub) => handleBlindSubmit(q, sub)}
                        />
                      ) : (
                        <div className="space-y-2.5 pt-2">
                          <div
                            className={`flex items-center justify-between rounded-lg px-3.5 py-2 font-bold ${
                              solved.matchedPreset
                                ? 'bg-emerald-100 text-emerald-900'
                                : 'bg-amber-100 text-amber-900'
                            }`}
                          >
                            <span className="inline-flex items-center gap-1.5">
                              {solved.matchedPreset ? (
                                <>
                                  <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                                  您的盲解结果与标准答案一致！
                                </>
                              ) : (
                                <>
                                  <AlertTriangle className="h-4 w-4 text-amber-700" />
                                  与预设答案不一致，请重点复核该题是否存在歧义
                                </>
                              )}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setWbState((prev) => {
                                  const next = { ...prev.solvedAnswers };
                                  delete next[q.id];
                                  return { ...prev, solvedAnswers: next };
                                })
                              }
                              className="text-xs underline"
                            >
                              重新盲解
                            </button>
                          </div>

                          <QuestionSolutionCard question={q} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Export Receipt */}
      <section className="rounded-2xl border-2 border-teal-800/20 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-base font-bold text-slate-900">
              <ClipboardCheck className="h-5 w-5 text-teal-700" />
              导出本章节审题签字单（已盲解 {receiptData.blindSolvedCount} /{' '}
              {receiptData.totalQuestions} 题）
            </div>
            <p className="mt-0.5 text-xs text-slate-600">
              复制下方文字或下载文件发给维护团队即可署名为把关老师。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-stone-100"
            >
              <Copy className="h-3.5 w-3.5" />
              {copiedMd ? '已复制成功！' : '复制审题记录'}
            </button>

            <button
              type="button"
              onClick={handleDownloadReceiptJson}
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-stone-50"
            >
              <Download className="h-3.5 w-3.5" />
              下载审题文件
            </button>

            <a
              href={buildReviewReceiptIssueUrl(
                batchTitle,
                wbState.reviewerName,
                receiptData.markdown,
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-800 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-900"
            >
              提交到开源社区
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <pre className="mt-4 max-h-56 overflow-y-auto rounded-xl border border-stone-200 bg-stone-50 p-4 font-mono text-[11px] leading-relaxed text-slate-700">
          {receiptData.markdown}
        </pre>
      </section>
    </div>
  );
};
