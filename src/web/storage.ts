import type { DiagnosticReport, DiagnosticSession } from '../engine/index.ts';

const ACTIVE_SESSION_KEY = 'roottrace.active_session.v1';
const SAVED_REPORTS_KEY = 'roottrace.saved_reports.v1';
const WORKBENCH_STATE_KEY = 'roottrace.workbench_draft.v1';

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
  const updated = [report, ...existing].slice(0, 20);
  try {
    window.localStorage.setItem(SAVED_REPORTS_KEY, JSON.stringify(updated));
  } catch {
    // Ignore quota errors
  }
  return updated;
}

export function clearAllLocalData(): void {
  try {
    window.localStorage.removeItem(ACTIVE_SESSION_KEY);
    window.localStorage.removeItem(SAVED_REPORTS_KEY);
    window.localStorage.removeItem(WORKBENCH_STATE_KEY);
  } catch {
    // Ignore
  }
}

export function downloadReportAsJson(report: DiagnosticReport): void {
  const payload = {
    schema: 'roottrace-diagnostic-report-v1',
    exportedAt: new Date().toISOString(),
    report,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `roottrace-report-${report.entryTopicId}-${report.generatedAtIso.slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function parseImportedReportJson(rawText: string): DiagnosticReport {
  const parsed = JSON.parse(rawText) as {
    schema?: string;
    report?: DiagnosticReport;
    reportId?: string;
  };
  const candidate = parsed.report ?? (parsed as unknown as DiagnosticReport);
  if (
    !candidate ||
    typeof candidate.reportId !== 'string' ||
    typeof candidate.entryTopicId !== 'string' ||
    typeof candidate.headline !== 'string' ||
    !Array.isArray(candidate.traceNodes) ||
    !Array.isArray(candidate.remediationSteps)
  ) {
    throw new Error('JSON 文件格式不符合 RootTrace 报告卡规范');
  }
  return candidate;
}

export interface WorkbenchStorageState {
  reviewerName: string;
  reviewerRole: string;
  solvedAnswers: Record<
    string,
    {
      rawAnswer: string;
      matchedPreset: boolean;
      verdict: 'approve' | 'flag';
      comment: string;
    }
  >;
  edgeReviews: Record<
    string,
    {
      verdict: 'approve' | 'suggest_soft' | 'dispute';
      comment: string;
    }
  >;
  topicReviews: Record<
    string,
    {
      verdict: 'approve' | 'revise';
      comment: string;
    }
  >;
}

export function loadWorkbenchState(): WorkbenchStorageState {
  const empty: WorkbenchStorageState = {
    reviewerName: '',
    reviewerRole: '',
    solvedAnswers: {},
    edgeReviews: {},
    topicReviews: {},
  };
  try {
    const raw = window.localStorage.getItem(WORKBENCH_STATE_KEY);
    if (!raw) return empty;
    return { ...empty, ...(JSON.parse(raw) as Partial<WorkbenchStorageState>) };
  } catch {
    return empty;
  }
}

export function saveWorkbenchState(state: WorkbenchStorageState): void {
  try {
    window.localStorage.setItem(WORKBENCH_STATE_KEY, JSON.stringify(state));
  } catch {
    // Ignore
  }
}
