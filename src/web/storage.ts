import type { DiagnosticReport, DiagnosticSession } from '../engine/index.ts';

const ACTIVE_SESSION_KEY = 'roottrace.active_session.v1';
const SAVED_REPORTS_KEY = 'roottrace.saved_reports.v1';
const QUESTION_EXPOSURE_KEY = 'roottrace.question_exposure.v1';
const REMEDIATION_PROGRESS_KEY = 'roottrace.remediation_progress.v1';
/** Drafts of the old teacher review page (removed); still wiped by "clear all local data". */
const LEGACY_WORKBENCH_STATE_KEY = 'roottrace.workbench_draft.v1';
const MAX_SAVED_REPORTS = 20;

// Keep unsaved work usable in this page without claiming it survived a refresh.
const reportDrafts = new Map<string, DiagnosticReport>();
const progressDrafts = new Map<string, RemediationProgress>();
const pendingExposure = new Map<string, number>();

export function loadActiveSession(): DiagnosticSession | null {
  try {
    const raw = window.localStorage.getItem(ACTIVE_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DiagnosticSession;
    if (parsed && parsed.status === 'active' && parsed.sessionId) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveActiveSession(session: DiagnosticSession | null): void {
  try {
    if (!session || session.status !== 'active') {
      window.localStorage.removeItem(ACTIVE_SESSION_KEY);
    } else {
      window.localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(session));
    }
  } catch {
    // Ignore quota errors in restricted private browsing modes
  }
}

function readStoredReports(): DiagnosticReport[] {
  const raw = window.localStorage.getItem(SAVED_REPORTS_KEY);
  if (!raw) return [];
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed)) throw new Error('Stored report history is not an array');
  return parsed.filter((report): report is DiagnosticReport => typeof report?.reportId === 'string');
}

function mergeReportDrafts(stored: readonly DiagnosticReport[]): DiagnosticReport[] {
  return [
    ...Array.from(reportDrafts.values()).reverse(),
    ...stored.filter((report) => !reportDrafts.has(report.reportId)),
  ].slice(0, MAX_SAVED_REPORTS);
}

export function loadSavedReports(): DiagnosticReport[] {
  try {
    return mergeReportDrafts(readStoredReports());
  } catch {
    return mergeReportDrafts([]);
  }
}

export function getReportSaveStatus(reportId: string) {
  return {
    reportPending: reportDrafts.has(reportId),
    progressPending: progressDrafts.has(reportId),
  };
}

export function saveReportToHistory(
  report: DiagnosticReport,
  lastKnownReports: readonly DiagnosticReport[] = [],
): DiagnosticReport[] {
  reportDrafts.delete(report.reportId);
  reportDrafts.set(report.reportId, report);
  let updated = mergeReportDrafts(lastKnownReports);
  try {
    updated = mergeReportDrafts(readStoredReports());
    window.localStorage.setItem(SAVED_REPORTS_KEY, JSON.stringify(updated));
  } catch {
    // In particular, do not prune progress for records still in persisted history.
    if (reportDrafts.size > MAX_SAVED_REPORTS) {
      const { value: oldestDraft } = reportDrafts.keys().next();
      if (oldestDraft) reportDrafts.delete(oldestDraft);
    }
    return updated;
  }
  reportDrafts.clear();
  pruneRemediationProgress(new Set(updated.map((r) => r.reportId)));
  return updated;
}

// ---------------------------------------------------------------------------
// Question exposure: how often the child has already seen each question.
// Feeds the engine so re-diagnosis and report-card retests rotate to unseen questions.
// ---------------------------------------------------------------------------

function readStoredExposure(): Record<string, number> {
  const raw = window.localStorage.getItem(QUESTION_EXPOSURE_KEY);
  if (!raw) return {};
  const parsed: unknown = JSON.parse(raw);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Stored question exposure is not a record');
  }
  return parsed as Record<string, number>;
}

function mergePendingExposure(stored: Record<string, number>): Record<string, number> {
  for (const [id, count] of pendingExposure) stored[id] = (stored[id] ?? 0) + count;
  return stored;
}

export function loadQuestionExposure(): Record<string, number> {
  try {
    return mergePendingExposure(readStoredExposure());
  } catch {
    return mergePendingExposure({});
  }
}

export function recordQuestionExposure(questionIds: Iterable<string>): void {
  for (const id of new Set(questionIds)) {
    pendingExposure.set(id, (pendingExposure.get(id) ?? 0) + 1);
  }
  if (!pendingExposure.size) return;
  try {
    const exposure = mergePendingExposure(readStoredExposure());
    window.localStorage.setItem(QUESTION_EXPOSURE_KEY, JSON.stringify(exposure));
    pendingExposure.clear();
  } catch {
    // Keep already seen questions out of fresh retests while this page remains open.
  }
}

// ---------------------------------------------------------------------------
// Remediation progress: per report, which report-card steps the child has verified.
// ---------------------------------------------------------------------------

export interface RemediationStepProgress {
  attemptedQuestionIds?: string[];
  /** Number of graded retest attempts on this step (any question). */
  attempts: number;
  /** Question currently shown for this step (after "换一道同类题"). */
  currentQuestionId?: string;
  /** Outcome of the latest attempt on `currentQuestionId`. */
  lastOutcome?: 'correct' | 'wrong' | 'skipped';
  /** Set once the child answers a retest question correctly. */
  passedAtIso?: string;
}

/** topicId → progress of that remediation step. */
export type RemediationProgress = Record<string, RemediationStepProgress>;

export function reportQuestionIds(report: DiagnosticReport, progress: RemediationProgress = {}): string[] {
  return [...new Set([
    ...(report.previouslySeenIds ?? []),
    ...(report.allQuestionReviews ?? []).map((r) => r.question.id),
    ...Object.values(progress).flatMap((step) => [
      ...(step.attemptedQuestionIds ?? []),
      ...(step.currentQuestionId && step.lastOutcome ? [step.currentQuestionId] : []),
    ]),
  ])];
}

/** Merge an imported history once, even if the same backup is restored repeatedly. */
export function restoreQuestionExposure(report: DiagnosticReport, progress?: RemediationProgress) {
  const seen = loadQuestionExposure();
  const missing = reportQuestionIds(report, progress).filter((id) => !seen[id]);
  if (missing.length) recordQuestionExposure(missing);
}

function readStoredRemediationProgress(): Record<string, RemediationProgress> {
  const raw = window.localStorage.getItem(REMEDIATION_PROGRESS_KEY);
  if (!raw) return {};
  const parsed: unknown = JSON.parse(raw);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Stored remediation progress is not a record');
  }
  return parsed as Record<string, RemediationProgress>;
}

export function loadRemediationProgress(reportId: string): RemediationProgress {
  const draft = progressDrafts.get(reportId);
  if (draft) return draft;
  try {
    const all = readStoredRemediationProgress();
    return Object.hasOwn(all, reportId) ? all[reportId] ?? {} : {};
  } catch {
    return {};
  }
}

export function saveRemediationProgress(reportId: string, progress: RemediationProgress): void {
  try {
    const all = { ...readStoredRemediationProgress(), [reportId]: progress };
    window.localStorage.setItem(REMEDIATION_PROGRESS_KEY, JSON.stringify(all));
    progressDrafts.delete(reportId);
  } catch {
    progressDrafts.set(reportId, progress);
  }
}

/** Drops progress only after the corresponding history update has been persisted. */
function pruneRemediationProgress(keepReportIds: ReadonlySet<string>): void {
  for (const id of progressDrafts.keys()) {
    if (!keepReportIds.has(id)) progressDrafts.delete(id);
  }
  try {
    const all = readStoredRemediationProgress();
    const entries = Object.entries(all);
    const kept = entries.filter(([id]) => keepReportIds.has(id));
    if (kept.length !== entries.length) {
      window.localStorage.setItem(REMEDIATION_PROGRESS_KEY, JSON.stringify(Object.fromEntries(kept)));
    }
  } catch {
    // Cleanup is optional; existing progress should remain intact.
  }
}

export function countPassedSteps(report: DiagnosticReport, progress: RemediationProgress): number {
  return report.remediationSteps.filter((s) => Boolean(progress[s.topicId]?.passedAtIso)).length;
}

export function clearAllLocalData(): void {
  reportDrafts.clear();
  progressDrafts.clear();
  pendingExposure.clear();
  try {
    window.localStorage.removeItem(ACTIVE_SESSION_KEY);
    window.localStorage.removeItem(SAVED_REPORTS_KEY);
    window.localStorage.removeItem(LEGACY_WORKBENCH_STATE_KEY);
    window.localStorage.removeItem(QUESTION_EXPOSURE_KEY);
    window.localStorage.removeItem(REMEDIATION_PROGRESS_KEY);
  } catch {
    // Ignore
  }
}

export function localReportDate(iso: string, includeTime = false) {
  const date = new Date(iso);
  if (!Number.isFinite(date.getTime())) return '日期未知';
  const pad = (n: number) => String(n).padStart(2, '0');
  const day = [date.getFullYear(), pad(date.getMonth() + 1), pad(date.getDate())].join('-');
  return includeTime ? day + ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes()) : day;
}

export function downloadReportAsJson(report: DiagnosticReport) {
  const payload = {
    schema: 'roottrace-diagnostic-report-v1',
    exportedAt: new Date().toISOString(),
    report,
    remediationProgress: loadRemediationProgress(report.reportId),
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `roottrace-report-${report.entryTopicId}-${localReportDate(report.generatedAtIso)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export interface ImportedReport {
  report: DiagnosticReport;
  /** Present in backups exported after remediation tracking was added. */
  remediationProgress?: RemediationProgress;
}

export function parseImportedReportJson(rawText: string): ImportedReport {
  const parsed = JSON.parse(rawText) as {
    schema?: string;
    report?: DiagnosticReport;
    reportId?: string;
    remediationProgress?: unknown;
  };
  const candidate = parsed.report ?? (parsed as unknown as DiagnosticReport);
  if (
    !candidate ||
    typeof candidate.reportId !== 'string' ||
    typeof candidate.entryTopicId !== 'string' ||
    typeof candidate.headline !== 'string' ||
    !Number.isFinite(Date.parse(candidate.generatedAtIso)) ||
    (candidate.previouslySeenIds !== undefined && (!Array.isArray(candidate.previouslySeenIds) ||
      !candidate.previouslySeenIds.every((id) => typeof id === 'string' && id.startsWith('q.')))) ||
    !Array.isArray(candidate.traceNodes) ||
    !Array.isArray(candidate.remediationSteps)
  ) {
    throw new Error('JSON 文件格式不符合 RootTrace 报告卡规范');
  }
  const progress = parsed.report ? parsed.remediationProgress : undefined;
  if (candidate.comparison) {
    const { previousGeneratedAtIso, resolved, inferred, limited, remaining, unchecked } = candidate.comparison;
    if (!(Date.parse(previousGeneratedAtIso) <= Date.parse(candidate.generatedAtIso)) ||
        [resolved, inferred, limited, remaining, unchecked].some((group) =>
          !Array.isArray(group) || group.some((item) =>
            typeof item?.topicId !== 'string' || typeof item?.topicName !== 'string'))) {
      throw new Error('备份中的复测记录不完整或时间顺序有误');
    }
  }
  if (progress && Object.values(progress).some((step) =>
    !step || typeof step !== 'object' || (step.attemptedQuestionIds !== undefined &&
      (!Array.isArray(step.attemptedQuestionIds) ||
       step.attemptedQuestionIds.some((id: unknown) => typeof id !== 'string' || !id.startsWith('q.')))))) {
    throw new Error('备份中的验收题记录不完整');
  }
  return {
    report: candidate,
    remediationProgress:
      progress && typeof progress === 'object' ? (progress as RemediationProgress) : undefined,
  };
}
