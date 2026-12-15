/**
 * Lazily loaded question bank, split per subject by scripts/vite-question-bank-plugin.ts.
 *
 * The full bank is ~6 MB of JSON, but the home page only needs counts (QUESTION_INDEX).
 * Views that show or grade questions call `useQuestionBank([...subjects])` (or are wrapped
 * in <QuestionBankGate>), which downloads just those subjects' chunks once and caches them.
 */
import { useEffect, useState, useSyncExternalStore } from 'react';
import questionIndex from 'virtual:rt-question-index';
import { ALL_SUBJECT_IDS, type Question, type SubjectId } from '../schema/index.ts';

/** Static counts (total / per subject / per topic) — always available, no download needed. */
export const QUESTION_INDEX = questionIndex;

const LOADERS: Record<SubjectId, () => Promise<{ default: Question[] }>> = {
  math: () => import('virtual:rt-questions/math'),
  english: () => import('virtual:rt-questions/english'),
  physics: () => import('virtual:rt-questions/physics'),
  chemistry: () => import('virtual:rt-questions/chemistry'),
  biology: () => import('virtual:rt-questions/biology'),
  geography: () => import('virtual:rt-questions/geography'),
  history: () => import('virtual:rt-questions/history'),
};

const loaded = new Map<SubjectId, Question[]>();
const pending = new Map<SubjectId, Promise<void>>();
const listeners = new Set<() => void>();
/** Concatenation of every loaded subject, in canonical subject order. Replaced (never mutated) on change. */
let loadedQuestions: Question[] = [];

export function getLoadedQuestions(): Question[] {
  return loadedQuestions;
}

export function isSubjectLoaded(subject: SubjectId): boolean {
  return loaded.has(subject);
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function loadSubject(subject: SubjectId): Promise<void> {
  if (loaded.has(subject)) return Promise.resolve();
  let promise = pending.get(subject);
  if (!promise) {
    promise = LOADERS[subject]()
      .then((mod) => {
        loaded.set(subject, mod.default);
        loadedQuestions = ALL_SUBJECT_IDS.flatMap((s) => loaded.get(s) ?? []);
        for (const l of listeners) l();
      })
      .finally(() => pending.delete(subject));
    pending.set(subject, promise);
  }
  return promise;
}

/** Loads the given subjects' questions (each chunk is fetched at most once). Rejects if a chunk fails. */
export function ensureSubjectsLoaded(subjects: Iterable<SubjectId>): Promise<void> {
  return Promise.all([...new Set(subjects)].map(loadSubject)).then(() => undefined);
}

export interface QuestionBankState {
  ready: boolean;
  error: string | null;
  retry: () => void;
}

/** Starts loading `subjects` and re-renders once they are available. */
export function useQuestionBank(subjects: readonly SubjectId[]): QuestionBankState {
  useSyncExternalStore(subscribe, getLoadedQuestions, getLoadedQuestions);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const key = [...new Set(subjects)].sort().join(',');

  useEffect(() => {
    let cancelled = false;
    setError(null);
    ensureSubjectsLoaded(key ? (key.split(',') as SubjectId[]) : []).catch((err: unknown) => {
      if (!cancelled) setError(err instanceof Error ? err.message : String(err));
    });
    return () => {
      cancelled = true;
    };
  }, [key, attempt]);

  return {
    ready: subjects.every(isSubjectLoaded),
    error,
    retry: () => setAttempt((n) => n + 1),
  };
}
