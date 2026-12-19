import React, { useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { domToPng } from 'modern-screenshot';
import {
  ArrowDown,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  FileText,
  Image as ImageIcon,
  Lightbulb,
  Lock,
  Network,
  RotateCcw,
  Target,
  X,
} from 'lucide-react';
import type { Question } from '../../schema/index.ts';
import {
  compareWithPreviousReport,
  pendingChecks,
  reportAdviceForDisplay,
  reportAnswerLabelForDisplay,
  type DiagnosticReport,
  type NodeEvaluationStatus,
  type RemediationStep,
} from '../../engine/index.ts';
import { DATASET, SUBJECT_META } from '../dataset.ts';
import {
  countPassedSteps,
  downloadReportAsJson,
  getReportSaveStatus,
  localReportDate,
  loadRemediationProgress,
  recordQuestionExposure,
  saveRemediationProgress,
  type RemediationProgress,
} from '../storage.ts';
import { MathDiagram } from './MathDiagram.tsx';
import { MathText } from './MathText.tsx';
import { RemediationRetestBox, type RetestAttemptResult } from './RemediationRetestBox.tsx';
import { StudyGuideBox } from './StudyGuideBox.tsx';

/**
 * Ordered verification questions for a step: the report's retest question, then alternates.
 * Reports saved before alternates existed fall back to the topic's other unseen questions.
 * Requires the report's subjects to be loaded (App wraps this view in <QuestionBankGate>).
 */
function retestSequence(
  step: RemediationStep,
  answeredIds: ReadonlySet<string>,
  questionById: ReadonlyMap<string, Question>,
): Question[] {
  const altIds =
    step.retestAlternateIds ??
    DATASET.questions
      .filter(
        (q) =>
          q.topic_id === step.topicId && q.id !== step.retestQuestionId && !answeredIds.has(q.id),
      )
      .sort((a, b) => Number(a.question_type === 'true_false') - Number(b.question_type === 'true_false'))
      .map((q) => q.id);
  const alternates = altIds
    .map((id) => questionById.get(id))
    .filter((q): q is Question => Boolean(q));
  return [step.retestQuestion, ...alternates];
}

interface ReportCardViewProps {
  report: DiagnosticReport;
  /** Earlier report from the same entry topic, if any (to show which old roots are now fixed). */
  previousReport?: DiagnosticReport | null;
  onStartNew: () => void;
  onRetestTopic: (topicId: string) => void;
  onTargetedRetest: (topicId: string) => void;
  onOpenStudyTopic: (topicId: string) => void;
  onOpenExplorerWithReport: () => void;
}

const NODE_STATUS_STYLE: Record<
  NodeEvaluationStatus,
  { badge: string; label: string; cardBorder: string }
> = {
  weak: {
    badge: 'bg-rose-600 text-white',
    label: '需要补这一步',
    cardBorder: 'border-rose-300 bg-rose-50/70',
  },
  inferred_affected: {
    badge: 'bg-rose-100 text-rose-800 border border-rose-300',
    label: '可能受前置基础影响',
    cardBorder: 'border-rose-200 bg-rose-50/30 border-dashed',
  },
  unstable: {
    badge: 'bg-amber-500 text-white',
    label: '发挥不稳·建议复测',
    cardBorder: 'border-amber-300 bg-amber-50/70',
  },
  mastered: {
    badge: 'bg-emerald-600 text-white',
    label: '本次两题答对',
    cardBorder: 'border-emerald-300 bg-emerald-50/60',
  },
  inferred_mastered: {
    badge: 'bg-sky-100 text-sky-800 border border-sky-300',
    label: '间接推断·未直接测',
    cardBorder: 'border-sky-200 bg-sky-50/30',
  },
  testing: {
    badge: 'bg-slate-200 text-slate-700',
    label: '未测完',
    cardBorder: 'border-stone-200 bg-stone-50',
  },
  untested: {
    badge: 'bg-slate-100 text-slate-600',
    label: '本次未测',
    cardBorder: 'border-stone-200 bg-stone-50',
  },
  skipped: {
    badge: 'bg-slate-100 text-slate-700',
    label: '本次未测·待确认',
    cardBorder: 'border-stone-200 bg-stone-50',
  },
};

export const ReportCardView: React.FC<ReportCardViewProps> = ({
  report,
  previousReport,
  onStartNew,
  onRetestTopic,
  onTargetedRetest,
  onOpenStudyTopic,
  onOpenExplorerWithReport,
}) => {
  const captureRef = useRef<HTMLDivElement | null>(null);
  const [exportingPng, setExportingPng] = useState(false);
  const [pngPreviewUrl, setPngPreviewUrl] = useState<string | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  // Step 1's study guide is open by default so parents immediately see how to teach/study!
  const [openGuides, setOpenGuides] = useState<Record<string, boolean>>(() => {
    const first = report.remediationSteps[0];
    return first ? { [first.topicId]: true } : {};
  });
  const [showAllAnsweredQuestions, setShowAllAnsweredQuestions] = useState(false);
  /** While true, retest boxes render as a static paper version for the long-image export. */
  const [paperMode, setPaperMode] = useState(false);

  const [progress, setProgress] = useState<RemediationProgress>(() =>
    loadRemediationProgress(report.reportId),
  );
  const [lastAttempts, setLastAttempts] = useState<Record<string, RetestAttemptResult>>({});

  const updateProgress = (next: RemediationProgress) => {
    setProgress(next);
    saveRemediationProgress(report.reportId, next);
  };

  const handleRetestAttempt = (topicId: string, result: RetestAttemptResult) => {
    recordQuestionExposure([result.questionId]);
    const prev = progress[topicId];
    updateProgress({
      ...progress,
      [topicId]: {
        attempts: (prev?.attempts ?? 0) + 1,
        attemptedQuestionIds: [...new Set([...(prev?.attemptedQuestionIds ?? []), result.questionId])],
        currentQuestionId: result.questionId,
        lastOutcome: result.outcome,
        passedAtIso:
          prev?.passedAtIso ?? (result.outcome === 'correct' ? new Date().toISOString() : undefined),
      },
    });
    setLastAttempts((m) => ({ ...m, [topicId]: result }));
  };

  const handleSwitchRetestQuestion = (topicId: string, questionId: string) => {
    const prev = progress[topicId];
    updateProgress({
      ...progress,
      [topicId]: {
        attempts: prev?.attempts ?? 0,
        attemptedQuestionIds: prev?.attemptedQuestionIds ?? (
          prev?.currentQuestionId && prev.lastOutcome ? [prev.currentQuestionId] : []
        ),
        passedAtIso: prev?.passedAtIso,
        currentQuestionId: questionId,
        lastOutcome: undefined,
      },
    });
    setLastAttempts((m) => {
      const { [topicId]: _dropped, ...rest } = m;
      return rest;
    });
  };

  const answeredIds = useMemo(
    () => new Set((report.allQuestionReviews ?? []).map((r) => r.question.id)),
    [report],
  );
  const sequences = useMemo(() => {
    const questionById = new Map(DATASET.questions.map((q) => [q.id, q]));
    return Object.fromEntries(
      report.remediationSteps.map((s) => [s.topicId, retestSequence(s, answeredIds, questionById)]),
    ) as Record<string, Question[]>;
  }, [report, answeredIds]);

  const totalSteps = report.remediationSteps.length;
  const passedSteps = countPassedSteps(report, progress);
  const allStepsPassed = totalSteps > 0 && passedSteps === totalSteps;
  const sameDataVersion = report.dataVersion === DATASET.manifest.data_version;
  const comparable = sameDataVersion && Date.parse(report.generatedAtIso) <= Date.now();
  const comparison = comparable ? report.comparison ??
    (previousReport ? compareWithPreviousReport(previousReport, report) : null) : null;

  const topDownTraceNodes = [...report.traceNodes].reverse();
  const subName = SUBJECT_META[report.subject ?? 'math']?.name ?? '数学';

  const handleGenerateImage = async () => {
    if (!captureRef.current) return;
    setExportingPng(true);
    setExportError(null);
    // Render retest questions as a printable paper version (no buttons) for the snapshot.
    flushSync(() => setPaperMode(true));
    try {
      const dataUrl = await domToPng(captureRef.current, {
        scale: 2,
        backgroundColor: '#faf8f4',
      });
      setPngPreviewUrl(dataUrl);
    } catch (err) {
      setExportError(err instanceof Error ? err.message : '生成图片失败，请尝试导出备份文件');
    } finally {
      setPaperMode(false);
      setExportingPng(false);
    }
  };

  const handleDownloadGeneratedPng = () => {
    if (!pngPreviewUrl) return;
    const a = document.createElement('a');
    a.href = pngPreviewUrl;
    a.download = `溯源诊断报告卡-${subName}-${report.entryTopicName}-${localReportDate(report.generatedAtIso)}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const allReviews = report.allQuestionReviews ?? [];
  const { reportPending, progressPending } = getReportSaveStatus(report.reportId);

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Top Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white px-4 py-3 shadow-2xs">
        <button
          type="button"
          onClick={onStartNew}
          className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-stone-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          换一节继续测
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenExplorerWithReport}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-stone-50"
          >
            <Network className="h-3.5 w-3.5" />
            在知识地图里看分布
          </button>

          <button
            type="button"
            onClick={() => downloadReportAsJson(report)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-stone-50"
          >
            <FileText className="h-3.5 w-3.5" />
            下载备份
          </button>

          <button
            type="button"
            disabled={exportingPng}
            onClick={handleGenerateImage}
            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-800 px-4 py-1.5 text-xs font-bold text-white shadow-2xs hover:bg-teal-900 disabled:opacity-50"
          >
            <ImageIcon className="h-3.5 w-3.5" />
            {exportingPng ? '正在生成长图…' : '保存报告长图（发给家人/打印）'}
          </button>
        </div>
      </div>

      {(reportPending || progressPending) && (
        <p role="status" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          {reportPending ? '这份报告没存下来。' : '这次补学进度没存下来。'}
          先别刷新或关闭页面。可以点上方「下载备份」保留这次进度。
        </p>
      )}

      {exportError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs text-rose-700">
          {exportError}
        </div>
      )}

      {/* ================================================================= */}
      {/* ONE-PAGE PARENT REPORT CARD                                       */}
      {/* ================================================================= */}
      <article
        ref={captureRef}
        id="report-card-capture"
        className="space-y-6 rounded-2xl border-2 border-teal-900/15 bg-[#faf8f4] p-6 shadow-xs sm:p-8"
      >
        {/* Header */}
        <header className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-300/80 pb-4">
          <div>
            <div className="text-xs font-bold tracking-wider text-teal-800">
              RootTrace 溯源诊断 · 家长补学指导卡（{subName}）
            </div>
            <div className="mt-1 text-xs text-slate-500">
              测试起点：{report.entryTopicName} · 日期：{localReportDate(report.generatedAtIso)} · 题库 {report.dataVersion}
            </div>
          </div>

          <span className="rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-900">
            题目与解析均已逐题确认
          </span>
        </header>

        {/* Block 1: Plain-Language Conclusion */}
        <section className="rounded-2xl border border-teal-900/15 bg-white p-5 sm:p-6">
          <div className="text-xs font-bold text-teal-800">一、 一句话结论（孩子到底卡在哪一步？）</div>
          <h2 className="mt-1.5 text-xl leading-snug font-bold text-slate-900 sm:text-2xl">
            {report.headline}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{report.summaryDetail}</p>

          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-stone-100 pt-4 text-center">
            <div className="rounded-lg bg-stone-50 p-2.5">
              <div className="text-lg font-bold text-slate-900">{report.stats.questionsAnswered} 题</div>
              <div className="text-[11px] text-slate-500">本次共做题数</div>
            </div>
            <div className="rounded-lg bg-stone-50 p-2.5">
              <div className="text-lg font-bold text-slate-900">
                {Math.max(1, Math.round(report.stats.elapsedSec / 60))} 分钟
              </div>
              <div className="text-[11px] text-slate-500">专注思考用时</div>
            </div>
            <div className="rounded-lg bg-emerald-50/70 p-2.5">
              <div className="text-lg font-bold text-emerald-800">
                {report.stats.nodesPrunedByMastery} 节
              </div>
              <div className="text-[11px] text-emerald-700">仅有间接证据的基础</div>
            </div>
          </div>
        </section>

        {!comparable && (
          <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-950">
            {sameDataVersion
              ? '报告时间比当前设备时间晚。核对时间后再比较。'
              : '这份报告仍可查看。可以用新版题目从这一节重新测起。'}
          </p>
        )}
        {comparison && (
          <section className="rounded-2xl border border-sky-200 bg-sky-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:p-5 sm:text-sm">
            <div className="font-bold text-sky-950">
              和上次（{localReportDate(comparison.previousGeneratedAtIso)}）的报告相比 · 本次测「{report.entryTopicName}」
            </div>
            <ul className="mt-2 space-y-1">
              {comparison.resolved.length > 0 && (
                <li>
                  ✅ <strong className="text-emerald-800">本次直接复测通过：</strong>
                  {comparison.resolved.map((r) => `「${r.topicName}」`).join('、')}
                </li>
              )}
              {comparison.inferred.length > 0 && (
                <li>
                  <strong className="text-sky-900">后续题答对，以下内容未直接复测：</strong>
                  {comparison.inferred.map((r) => `「${r.topicName}」`).join('、')}
                </li>
              )}
              {comparison.limited.length > 0 && (
                <li>
                  <strong className="text-amber-900">答对两题，待同类题确认：</strong>
                  {comparison.limited.map((r) => `「${r.topicName}」`).join('、')}
                </li>
              )}
              {comparison.remaining.length > 0 && (
                <li>
                  ⚠️ <strong className="text-rose-800">仍需练习或确认：</strong>
                  {comparison.remaining.map((r) => `「${r.topicName}」`).join('、')}
                </li>
              )}
              {comparison.unchecked.length > 0 && (
                <li>
                  ➖ <strong className="text-slate-800">这次没测到：</strong>
                  {comparison.unchecked.map((r) => `「${r.topicName}」`).join('、')}
                  （可以从这一节单独再测一次）
                </li>
              )}
            </ul>
            {!paperMode && pendingChecks(comparison)
              .filter((item) => DATASET.topics.some((t) => t.id === item.topicId && t.verify.status === 'confirmed'))
              .map((item) => (
                <button key={item.topicId} type="button" onClick={() => onTargetedRetest(item.topicId)}
                  className="mt-3 mr-2 rounded-lg bg-sky-800 px-3 py-2 text-xs font-bold text-white hover:bg-sky-900">
                  定向复测「{item.topicName}」
                </button>
              ))}
          </section>
        )}

        {/* Block 2: Ordered Remediation Steps WITH Embedded Study Guide & Retest Solution! */}
        <section className="space-y-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              二、 补学行动清单（按 1 → 2 → 3 的顺序，从最底层往上补）
            </h3>
            <p className="mt-0.5 text-xs text-slate-600">
              建议每天只攻克下面 <strong>1 小步</strong>（约 15 分钟：看讲义 + 做对验收题）。全部过关后再回到新课，就会顺很多。
            </p>
          </div>

          {totalSteps > 0 && (
            <div className="rounded-xl border border-stone-200 bg-white px-4 py-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-800">
                <span>补学进度：已过关 {passedSteps} / {totalSteps} 步</span>
                <span className="font-medium text-slate-500">
                  {reportPending || progressPending ? '进度暂留在当前页面' : '进度已保存在当前浏览器'}
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-stone-100">
                <div
                  className="h-full rounded-full bg-emerald-600 transition-all"
                  style={{ width: `${Math.round((passedSteps / totalSteps) * 100)}%` }}
                />
              </div>
            </div>
          )}

          {allStepsPassed && !paperMode && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-300 bg-emerald-50 p-4">
              <div className="text-sm text-emerald-950">
                <div className="font-bold">🎉 所有补学步骤都过关了！</div>
                <div className="mt-0.5 text-xs leading-relaxed">
                  建议隔天回到「{report.entryTopicName}」再测一次，优先使用本机未见的同类题。
                </div>
              </div>
              <button
                type="button"
                onClick={() => onRetestTopic(report.entryTopicId)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
              >
                <Target className="h-3.5 w-3.5" />
                复测「{report.entryTopicName}」
              </button>
            </div>
          )}

          {report.remediationSteps.length === 0 ? (
            <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-bold text-emerald-900">
              <CheckCircle2 className="h-5 w-5 text-emerald-700" />
              本次没有新增补学步骤。如需确认某个前置知识点，可以单独测那一节。
            </div>
          ) : (
            <ol className="space-y-4">
              {report.remediationSteps.map((step) => {
                const isGuideOpen = Boolean(openGuides[step.topicId]);
                const isStepPassed = Boolean(progress[step.topicId]?.passedAtIso);

                return (
                  <li
                    key={step.topicId}
                    className="rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs sm:p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white ${
                            isStepPassed ? 'bg-emerald-600' : 'bg-teal-800'
                          }`}
                        >
                          {isStepPassed ? '✓' : step.stepNumber}
                        </span>
                        <span className="text-base font-bold text-slate-900">
                          第 {step.stepNumber} 步：{step.stage}
                          {step.grade}年级「{step.topicName}」
                        </span>
                        {step.roleInPath === 'root_weakness' && (
                          <span className="rounded bg-rose-600 px-2 py-0.5 text-[11px] font-bold text-white">
                            ★ 先从这里补起
                          </span>
                        )}
                        {step.roleInPath === 'unstable_check' && (
                          <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                            待确认·换题试一试
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onOpenStudyTopic(step.topicId)}
                          className="rounded-lg border border-stone-300 bg-stone-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-stone-100"
                        >
                          去学讲义、多练几题
                        </button>
                        <button
                          type="button"
                          onClick={() => onRetestTopic(step.topicId)}
                          className="rounded-lg bg-teal-800 px-2.5 py-1 text-xs font-bold text-white hover:bg-teal-900"
                        >
                          学完重测这一节
                        </button>
                      </div>
                    </div>

                    <div className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      <p>
                        <strong className="text-slate-900">为什么要先补它：</strong>
                        {step.whyThisStep}
                      </p>
                      <p>
                        <strong className="text-slate-900">学到什么程度算过关：</strong>
                        {step.masteryStandard}
                      </p>
                    </div>

                    {/* Toggleable 1-Minute Study Guide & Parent Coaching Tip */}
                    {step.studyGuide && (
                      <div className="mt-3">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenGuides((prev) => ({
                              ...prev,
                              [step.topicId]: !prev[step.topicId],
                            }))
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-900 border border-teal-200 hover:bg-teal-100"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          {isGuideOpen
                            ? '收起本节「孩子怎么学 · 家长怎么带」讲义'
                            : '展开看「孩子一分钟怎么学懂 + 家长怎么带」讲义'}
                          {isGuideOpen ? (
                            <ChevronUp className="h-3.5 w-3.5" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" />
                          )}
                        </button>

                        {isGuideOpen && (
                          <div className="mt-2.5">
                            <StudyGuideBox
                              topicName={step.topicName}
                              studyGuide={step.studyGuide}
                              compact
                            />
                          </div>
                        )}
                      </div>
                    )}

                    {(() => {
                      const seq = sequences[step.topicId] ?? [step.retestQuestion];
                      const stepProgress = progress[step.topicId];
                      const currentQ =
                        seq.find((q) => q.id === stepProgress?.currentQuestionId) ?? seq[0];
                      const curIdx = seq.findIndex((q) => q.id === currentQ.id);
                      return paperMode ? (
                        <RetestQuestionPaperView
                          question={currentQ}
                          passedAtIso={stepProgress?.passedAtIso}
                        />
                      ) : (
                        <RemediationRetestBox
                          step={step}
                          question={currentQ}
                          progress={stepProgress}
                          lastAttempt={lastAttempts[step.topicId]}
                          nextAlternate={seq[curIdx + 1]}
                          onAttempt={(r) => handleRetestAttempt(step.topicId, r)}
                          onSwitchQuestion={(qid) => handleSwitchRetestQuestion(step.topicId, qid)}
                          onOpenStudyTopic={onOpenStudyTopic}
                        />
                      );
                    })()}
                  </li>
                );
              })}
            </ol>
          )}
        </section>

        {/* Block 3: Visual Trace Chain */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-slate-900">
              三、 顺藤摸瓜追查图（从上面测的新课往下找地基）
            </h3>
            <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-slate-600">
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-600" /> 需补漏洞
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> 发挥不稳
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" /> 两题答对
              </span>
            </div>
          </div>

          <div className="space-y-2 rounded-2xl border border-stone-200 bg-white p-4 sm:p-5">
            {topDownTraceNodes.map((node, idx) => {
              const stMeta = NODE_STATUS_STYLE[node.status];
              const nextNodeBelow = topDownTraceNodes[idx + 1];
              const connectingEdge = nextNodeBelow
                ? report.traceEdges.find(
                    (e) =>
                      (e.from === nextNodeBelow.topicId && e.to === node.topicId) ||
                      e.to === node.topicId,
                  )
                : undefined;

              return (
                <React.Fragment key={node.topicId}>
                  <div
                    className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3.5 ${stMeta.cardBorder}`}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-slate-500">
                        {node.stage}
                        {node.grade}年级
                      </span>
                      <span className="text-sm font-bold text-slate-900">{node.name}</span>
                      {node.isEntry && (
                        <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                          测试起点
                        </span>
                      )}
                      {node.isRootWeakness && (
                        <span className="rounded bg-rose-700 px-2 py-0.5 text-[10px] font-bold text-white">
                          ★ 建议先补
                        </span>
                      )}
                    </div>

                    <span className={`rounded-lg px-2.5 py-1 text-xs font-bold ${stMeta.badge}`}>
                      {node.isRootWeakness ? '本次两题均错' : stMeta.label}
                    </span>
                  </div>

                  {idx < topDownTraceNodes.length - 1 && (
                    <div className="flex items-center gap-2 pl-5 text-xs text-slate-500">
                      <ArrowDown className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span className="min-w-0 break-words">
                        {connectingEdge
                          ? connectingEdge.reason
                          : '继续往下检查前置基础'}
                      </span>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </section>

        {/* Block 4: Missed Questions + Full Question Bank Review (Every Question Has Answer + Solution + Understanding!) */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-slate-900">
              四、 本次测试题目、答案与深度解析复盘
            </h3>
            {allReviews.length > report.evidenceItems.length && (
              <button
                type="button"
                onClick={() => setShowAllAnsweredQuestions((v) => !v)}
                className="text-xs font-bold text-teal-800 underline hover:text-teal-950"
              >
                {showAllAnsweredQuestions
                  ? '只看做错和跳过的题'
                  : `展开全部做过的 ${allReviews.length} 道题（含做对的题与解析）`}
              </button>
            )}
          </div>

          {!showAllAnsweredQuestions && report.evidenceItems.length === 0 ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 text-xs font-medium text-emerald-900 sm:text-sm">
              本次没有错题！点右上方「展开全部做过的题」可以回顾每道题的解析和核心理解。
            </div>
          ) : (
            <div className="space-y-4">
              {(showAllAnsweredQuestions
                ? allReviews.map((r) => ({
                    key: `${r.orderIndex}-${r.question.id}`,
                    badgeText: r.isCorrect ? '✓ 答对了' : r.isSkippedOrFlagged ? '主动跳过' : '✗ 需要复盘',
                    badgeClass: r.isCorrect
                      ? 'bg-emerald-100 text-emerald-800'
                      : r.isSkippedOrFlagged
                        ? 'bg-sky-100 text-sky-800'
                        : 'bg-rose-100 text-rose-800',
                    grade: r.grade,
                    topicName: r.topicName,
                    question: r.question,
                    studentAnswerLabel: r.studentAnswerLabel,
                    correctAnswerLabel: r.correctAnswerLabel,
                    misconception: r.misconception,
                    explanation: r.explanation,
                    coreUnderstanding: r.coreUnderstanding,
                  }))
                : report.evidenceItems.map((ev) => ({
                    key: ev.questionId,
                    badgeText: ev.nodeStatus === 'weak' ? '两题连错确认卡壳' : '单题粗心或跳过',
                    badgeClass:
                      ev.nodeStatus === 'weak'
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-amber-100 text-amber-800',
                    grade: ev.grade,
                    topicName: ev.topicName,
                    question: ev.question,
                    studentAnswerLabel: ev.studentAnswerLabel,
                    correctAnswerLabel: ev.correctAnswerLabel,
                    misconception: ev.misconception,
                    explanation: ev.explanation,
                    coreUnderstanding: ev.coreUnderstanding,
                  }))
              ).map((item) => (
                <div
                  key={item.key}
                  className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-slate-800">
                      [{item.grade}年级 · {item.topicName}]
                    </span>
                    <span className={`rounded px-2 py-0.5 font-bold ${item.badgeClass}`}>
                      {item.badgeText}
                    </span>
                  </div>

                  <div className="text-sm leading-relaxed font-medium text-slate-900">
                    <MathText text={item.question?.prompt ?? ''} />
                  </div>

                  {item.question?.diagram && <MathDiagram diagram={item.question.diagram} />}

                  <div className="grid gap-2 rounded-xl bg-stone-50 p-3 text-xs sm:grid-cols-2">
                    <div>
                      <span className="text-slate-500">孩子的回答：</span>
                      <span className="font-bold text-slate-800">
                        <MathText text={reportAnswerLabelForDisplay(item.studentAnswerLabel)} />
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500">✅ 标准答案：</span>
                      <span className="font-bold text-emerald-700">
                        <MathText text={item.correctAnswerLabel} />
                      </span>
                    </div>
                  </div>

                  {item.misconception && (
                    <div className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-900">
                      <strong>🎯 为什么会这么错：</strong>
                      <MathText text={item.misconception} />
                    </div>
                  )}

                  {item.question?.solving_tip && (
                    <div className="rounded-lg bg-sky-50/80 px-3 py-2 text-xs leading-relaxed text-sky-950">
                      <strong>🔍 审题破题口：</strong>
                      <MathText text={item.question.solving_tip} />
                    </div>
                  )}

                  <div className="whitespace-pre-line text-xs leading-relaxed text-slate-700">
                    <strong className="text-slate-900">📝 分步解析：</strong>
                    {'\n'}
                    <MathText text={item.explanation} />
                  </div>

                  {item.question?.pitfall_summary && (
                    <div className="rounded-lg border border-rose-200/70 bg-rose-50/50 px-3 py-2 text-xs leading-relaxed text-rose-950">
                      <strong>⚠️ 高频易错排雷：</strong>
                      <MathText text={item.question.pitfall_summary} />
                    </div>
                  )}

                  {item.coreUnderstanding && (
                    <div className="flex items-start gap-1.5 rounded-lg bg-amber-50/90 px-3 py-2 text-xs leading-relaxed text-amber-950">
                      <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                      <span className="whitespace-pre-line">
                        <strong>底层核心理解：</strong>
                        <MathText text={item.coreUnderstanding} />
                      </span>
                    </div>
                  )}

                  {item.question?.extension_tip && (
                    <div className="rounded-lg bg-indigo-50/70 px-3 py-2 text-xs leading-relaxed text-indigo-950">
                      <strong>🚀 举一反三追问：</strong>
                      <MathText text={item.question.extension_tip} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Block 5: Warm Footer */}
        <footer className="space-y-2.5 rounded-xl border border-stone-200 bg-stone-100/80 p-4 text-xs text-slate-600">
          <div className="font-bold text-slate-800">给家长的温馨提醒</div>
          <ul className="list-disc space-y-1 pl-4 leading-relaxed">
            {report.retestAdvice.map((line, i) => (
              <li key={i}>{reportAdviceForDisplay(line)}</li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-200 pt-2.5 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1 font-medium text-teal-900">
              <Lock className="h-3.5 w-3.5 text-teal-700" />
              隐私说明：所有测试与报告只保存在本机浏览器里，不会上传。
            </span>
            <span>RootTrace 溯源诊断</span>
          </div>
        </footer>
      </article>

      {/* Save Image Modal */}
      {pngPreviewUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-4">
          <div className="flex max-h-[90vh] w-full max-w-xl flex-col rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-stone-200 px-5 py-3.5">
              <div>
                <h3 className="text-sm font-bold text-slate-900">保存报告卡长图</h3>
                <p className="text-xs text-teal-800">
                  手机或微信内请直接<strong>长按下方图片保存到相册</strong>；电脑端可点右侧按钮下载
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadGeneratedPng}
                  className="inline-flex items-center gap-1 rounded-lg bg-teal-800 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-900"
                >
                  <Download className="h-3.5 w-3.5" />
                  下载图片
                </button>
                <button
                  type="button"
                  onClick={() => setPngPreviewUrl(null)}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-stone-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="overflow-y-auto bg-stone-100 p-4">
              <img
                src={pngPreviewUrl}
                alt="RootTrace 家长报告卡预览"
                className="mx-auto h-auto w-full rounded-xl shadow-sm"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/** Static, button-free rendering of a retest question for the printable long image. */
const PAPER_CHIP = 'rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs text-slate-800';

const RetestQuestionPaperView: React.FC<{ question: Question; passedAtIso?: string }> = ({
  question,
  passedAtIso,
}) => (
  <div className="mt-3.5 rounded-xl border border-stone-200 bg-stone-50/80 p-3.5 text-xs sm:text-sm">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="font-bold text-slate-900">✍️ 学完拿这道题考考孩子（做对就算过关）：</span>
      {passedAtIso && (
        <span className="rounded-md bg-emerald-600 px-2 py-0.5 text-[11px] font-bold text-white">
          已过关 · {localReportDate(passedAtIso)}
        </span>
      )}
    </div>
    <div className="mt-2 font-medium text-slate-900">
      <MathText text={question.prompt} />
    </div>
    {question.diagram && <MathDiagram diagram={question.diagram} />}

    {(question.question_type === 'choice' || question.question_type === 'multi_choice') && (
      <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
        {question.options.map((opt) => (
          <div key={opt.key} className={PAPER_CHIP}>
            <strong>{opt.key}.</strong> <MathText text={opt.label} />
          </div>
        ))}
      </div>
    )}

    {question.question_type === 'step_order' && (
      <div className="mt-2 space-y-1">
        {question.items.map((it) => (
          <div key={it.id} className={PAPER_CHIP}>
            • <MathText text={it.label} />
          </div>
        ))}
      </div>
    )}

    {question.question_type === 'match_pairs' && (
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        <div className="space-y-1">
          <div className="text-[11px] font-bold text-slate-500">左侧条目：</div>
          {question.left_items.map((it, i) => (
            <div key={it.id} className={PAPER_CHIP}>
              <strong>{i + 1}.</strong> <MathText text={it.label} />
            </div>
          ))}
        </div>
        <div className="space-y-1">
          <div className="text-[11px] font-bold text-slate-500">右侧备选项：</div>
          {question.right_options.map((opt, i) => (
            <div key={opt.id} className={PAPER_CHIP}>
              <strong>{String.fromCharCode(65 + i)}.</strong> <MathText text={opt.label} />
            </div>
          ))}
        </div>
      </div>
    )}

    {question.question_type === 'error_spot' && (
      <div className="mt-2 space-y-2">
        <div className="space-y-1">
          <div className="text-[11px] font-bold text-rose-800">推导步骤（找出最先出错的一步）：</div>
          {question.steps.map((st, i) => (
            <div key={st.id} className={PAPER_CHIP}>
              <strong>第 {i + 1} 步：</strong>
              <MathText text={st.label} />
            </div>
          ))}
        </div>
        <div className="grid gap-1.5 sm:grid-cols-2">
          {question.correction_options.map((opt) => (
            <div key={opt.key} className={PAPER_CHIP}>
              <strong>订正 {opt.key}.</strong> <MathText text={opt.label} />
            </div>
          ))}
        </div>
      </div>
    )}
  </div>
);
