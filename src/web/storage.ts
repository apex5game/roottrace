import type { DiagnosticReport, DiagnosticSession } from '../engine/index.ts';

const ACTIVE_SESSION_KEY = 'roottrace.active_session.v1';
const SAVED_REPORTS_KEY = 'roottrace.saved_reports.v1';
const QUESTION_EXPOSURE_KEY = 'roottrace.question_exposure.v1';
const REMEDIATION_PROGRESS_KEY = 'roottrace.remediation_progress.v1';
/** Drafts of the old teacher review page (removed); still wiped by "clear all local data". */
const LEGACY_WORKBENCH_STATE_KEY = 'roottrace.workbench_draft.v1';
const MAX_SAVED_REPORTS = 20;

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

export function loadSavedReports(): DiagnosticReport[] {
  try {
    const raw = window.localStorage.getItem(SAVED_REPORTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as DiagnosticReport[]) : [];
  } catch {
    return [];
  }
}

export function saveReportToHistory(report: DiagnosticReport): DiagnosticReport[] {
  const existing = loadSavedReports().filter((r) => r.reportId !== report.reportId);
  const updated = [report, ...existing].slice(0, MAX_SAVED_REPORTS);
  try {
    window.localStorage.setItem(SAVED_REPORTS_KEY, JSON.stringify(updated));
  } catch {
    // Ignore quota errors
  }
  pruneRemediationProgress(new Set(updated.map((r) => r.reportId)));
  return updated;
}

// ---------------------------------------------------------------------------
// Question exposure: how often the child has already seen each question.
// Feeds the engine so re-diagnosis and report-card retests rotate to unseen questions.
// ---------------------------------------------------------------------------

export function loadQuestionExposure(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(QUESTION_EXPOSURE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, number>) : {};
  } catch {
    return {};
  }
}

export function recordQuestionExposure(questionIds: Iterable<string>): void {
  const exposure = loadQuestionExposure();
  for (const id of new Set(questionIds)) {
    exposure[id] = (exposure[id] ?? 0) + 1;
  }
  try {
    window.localStorage.setItem(QUESTION_EXPOSURE_KEY, JSON.stringify(exposure));
  } catch {
    // Ignore quota errors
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

function loadAllRemediationProgress(): Record<string, RemediationProgress> {
  try {
    const raw = window.localStorage.getItem(REMEDIATION_PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === 'object'
      ? (parsed as Record<string, RemediationProgress>)
      : {};
  } catch {
    return {};
  }
}

function saveAllRemediationProgress(all: Record<string, RemediationProgress>): void {
  try {
    window.localStorage.setItem(REMEDIATION_PROGRESS_KEY, JSON.stringify(all));
  } catch {
    // Ignore quota errors
  }
}

export function loadRemediationProgress(reportId: string): RemediationProgress {
  return loadAllRemediationProgress()[reportId] ?? {};
}

export function saveRemediationProgress(reportId: string, progress: RemediationProgress): void {
  const all = loadAllRemediationProgress();
  all[reportId] = progress;
  saveAllRemediationProgress(all);
}

/** Drops progress of reports that fell out of the saved-report history. */
function pruneRemediationProgress(keepReportIds: ReadonlySet<string>): void {
  const all = loadAllRemediationProgress();
  let changed = false;
  for (const id of Object.keys(all)) {
    if (!keepReportIds.has(id)) {
      delete all[id];
      changed = true;
    }
  }
  if (changed) saveAllRemediationProgress(all);
}

export function countPassedSteps(report: DiagnosticReport, progress: RemediationProgress): number {
  return report.remediationSteps.filter((s) => Boolean(progress[s.topicId]?.passedAtIso)).length;
}

export function clearAllLocalData(): void {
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
