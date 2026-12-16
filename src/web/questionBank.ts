/**
 * Lazily loaded question bank and lessons, split per subject by scripts/vite-question-bank-plugin.ts.
 *
 * The full bank is ~6 MB of JSON and the lessons (`study_guide`) are ~80% of topics.json, but the
 * home page only needs counts (QUESTION_INDEX) and the graph skeleton. Views that show questions or
 * lessons call `useQuestionBank([...subjects])` (or are wrapped in <QuestionBankGate>), which
 * downloads just those subjects' chunks once and caches them. A subject's questions and lessons
 * always load together, so "subject loaded" means both are available.
 */
import { useEffect, useState, useSyncExternalStore } from 'react';
import questionIndex from 'virtual:rt-question-index';
import { ALL_SUBJECT_IDS, type Question, type StudyGuide, type SubjectId } from '../schema/index.ts';

/** Static counts (total / per subject / per topic) — always available, no download needed. */
export const QUESTION_INDEX = questionIndex;

interface SubjectChunk {
  questions: Question[];
  studyGuides: Record<string, StudyGuide>;
}

const both = (
  questions: Promise<{ default: Question[] }>,
  guides: Promise<{ default: Record<string, StudyGuide> }>,
): Promise<SubjectChunk> =>
  Promise.all([questions, guides]).then(([q, g]) => ({ questions: q.default, studyGuides: g.default }));

// Literal import paths so Vite can see (and chunk) every module at build time.
const LOADERS: Record<SubjectId, () => Promise<SubjectChunk>> = {
  math: () => both(import('virtual:rt-questions/math'), import('virtual:rt-study-guides/math')),
  english: () =>
    both(import('virtual:rt-questions/english'), import('virtual:rt-study-guides/english')),
  physics: () =>
    both(import('virtual:rt-questions/physics'), import('virtual:rt-study-guides/physics')),
  chemistry: () =>
    both(import('virtual:rt-questions/chemistry'), import('virtual:rt-study-guides/chemistry')),
  biology: () =>
    both(import('virtual:rt-questions/biology'), import('virtual:rt-study-guides/biology')),
  geography: () =>
    both(import('virtual:rt-questions/geography'), import('virtual:rt-study-guides/geography')),
  history: () =>
    both(import('virtual:rt-questions/history'), import('virtual:rt-study-guides/history')),
};

const loaded = new Map<SubjectId, Question[]>();
const studyGuides = new Map<string, StudyGuide>();
const pending = new Map<SubjectId, Promise<void>>();
const listeners = new Set<() => void>();
/** Concatenation of every loaded subject, in canonical subject order. Replaced (never mutated) on change. */
let loadedQuestions: Question[] = [];

export function getLoadedQuestions(): Question[] {
  return loadedQuestions;
}

/** The topic's lesson, or undefined until its subject has been loaded (or if it has none). */
export function getStudyGuide(topicId: string): StudyGuide | undefined {
  return studyGuides.get(topicId);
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
      .then((chunk) => {
        for (const [topicId, guide] of Object.entries(chunk.studyGuides)) {
          studyGuides.set(topicId, guide);
        }
        loaded.set(subject, chunk.questions);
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
