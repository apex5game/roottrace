import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { DiagnosticReport } from '../src/engine/index.ts';
import {
  clearAllLocalData,
  getReportSaveStatus,
  loadQuestionExposure,
  loadRemediationProgress,
  loadSavedReports,
  recordQuestionExposure,
  saveRemediationProgress,
  saveReportToHistory,
} from '../src/web/storage.ts';

const REPORTS = 'roottrace.saved_reports.v1';
const EXPOSURE = 'roottrace.question_exposure.v1';
const PROGRESS = 'roottrace.remediation_progress.v1';
const stored = new Map<string, string>();
const blocked = new Set<string>();

const report = (reportId: string) => ({ reportId } as DiagnosticReport);
const progress = { topic: { attempts: 1, passedAtIso: '2026-12-19T00:00:00.000Z' } };

describe('local report storage', () => {
  beforeEach(() => {
    stored.clear();
    blocked.clear();
    vi.stubGlobal('window', {
      localStorage: {
        getItem: (key: string) => stored.get(key) ?? null,
        removeItem: (key: string) => stored.delete(key),
        setItem: (key: string, value: string) => {
          if (blocked.has(key)) throw new Error('Storage quota exceeded');
          stored.set(key, value);
        },
      },
    });
    clearAllLocalData();
  });

  afterEach(() => {
    clearAllLocalData();
    vi.unstubAllGlobals();
  });

  it('keeps older persisted progress until a new report actually replaces it', () => {
    for (let i = 0; i < 20; i++) saveReportToHistory(report(String(i)));
    saveRemediationProgress('0', progress);

    blocked.add(REPORTS);
    expect(saveReportToHistory(report('20')).map((item) => item.reportId)).toHaveLength(20);
    expect(getReportSaveStatus('20').reportPending).toBe(true);
    expect(JSON.parse(stored.get(REPORTS)!)).toContainEqual(report('0'));
    expect(loadRemediationProgress('0')).toEqual(progress);
    expect(JSON.parse(stored.get(PROGRESS)!)).toHaveProperty('0', progress);

    blocked.delete(REPORTS);
    saveReportToHistory(report('20'));
    expect(getReportSaveStatus('20').reportPending).toBe(false);
    expect(JSON.parse(stored.get(REPORTS)!)).not.toContainEqual(report('0'));
    expect(loadRemediationProgress('0')).toEqual({});
  });

  it('keeps successive unsaved reports and their latest progress available', () => {
    blocked.add(REPORTS);
    blocked.add(PROGRESS);
    saveReportToHistory(report('a'));
    saveRemediationProgress('a', progress);
    saveReportToHistory(report('b'));

    expect(loadSavedReports().map((item) => item.reportId)).toEqual(['b', 'a']);
    expect(loadRemediationProgress('a')).toEqual(progress);
    expect(getReportSaveStatus('a')).toEqual({ reportPending: true, progressPending: true });
    expect(stored.has(REPORTS)).toBe(false);
    expect(stored.has(PROGRESS)).toBe(false);

    clearAllLocalData();
    expect(loadSavedReports()).toEqual([]);
    expect(loadRemediationProgress('a')).toEqual({});
    expect(getReportSaveStatus('a')).toEqual({ reportPending: false, progressPending: false });
  });

  it('still counts seen questions while writes are blocked, flushing without double-counting', () => {
    recordQuestionExposure(['q.a']);
    blocked.add(EXPOSURE);
    recordQuestionExposure(['q.a', 'q.b', 'q.b']);
    expect(loadQuestionExposure()).toEqual({ 'q.a': 2, 'q.b': 1 });
    expect(JSON.parse(stored.get(EXPOSURE)!)).toEqual({ 'q.a': 1 });

    blocked.delete(EXPOSURE);
    recordQuestionExposure(['q.c']);
    expect(JSON.parse(stored.get(EXPOSURE)!)).toEqual({ 'q.a': 2, 'q.b': 1, 'q.c': 1 });
    expect(loadQuestionExposure()).toEqual({ 'q.a': 2, 'q.b': 1, 'q.c': 1 });
  });
});
