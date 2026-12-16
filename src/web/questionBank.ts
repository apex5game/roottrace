/**
 * Lazily loaded question bank, lessons and explanations, split per subject by
 * scripts/vite-question-bank-plugin.ts.
 *
 * The full bank is ~6 MB of JSON and the lessons (`study_guide`) are ~80% of topics.json, but the
 * home page only needs counts (QUESTION_INDEX) and the graph skeleton. Each subject comes in two
 * chunks:
 *   - core: questions without explanation texts + the subject's lessons — enough to start a
 *     diagnosis (`ensureQuestionsLoaded`, `useQuestionBank(subjects, { questionsOnly: true })`);
 *   - texts: the explanation texts (`solving_tip`, `explanation`, …, about half the bank), merged
 *     into the already loaded question objects when they arrive.
 * Loading the core always starts the texts download too. `ensureSubjectsLoaded` /
 * `useQuestionBank(subjects)` wait for both, so "subject loaded" there means everything is there.
 */
import { useEffect, useState, useSyncExternalStore } from 'react';
import questionIndex from 'virtual:rt-question-index';
import {
  ALL_SUBJECT_IDS,
  type Question,
  type QuestionDeepExplanation,
  type StudyGuide,
  type SubjectId,
} from '../schema/index.ts';

/** Static counts (total / per subject / per topic) — always available, no download needed. */
export const QUESTION_INDEX = questionIndex;

interface CoreChunk {
  questions: Question[];
  studyGuides: Record<string, StudyGuide>;
}
type TextsChunk = Record<string, Partial<QuestionDeepExplanation>>;

const core = (
  questions: Promise<{ default: Question[] }>,
  guides: Promise<{ default: Record<string, StudyGuide> }>,
): Promise<CoreChunk> =>
  Promise.all([questions, guides]).then(([q, g]) => ({ questions: q.default, studyGuides: g.default }));

// Literal import paths so Vite can see (and chunk) every module at build time.
const CORE_LOADERS: Record<SubjectId, () => Promise<CoreChunk>> = {
  math: () => core(import('virtual:rt-questions/math'), import('virtual:rt-study-guides/math')),
  english: () =>
    core(import('virtual:rt-questions/english'), import('virtual:rt-study-guides/english')),
  physics: () =>
    core(import('virtual:rt-questions/physics'), import('virtual:rt-study-guides/physics')),
  chemistry: () =>
    core(import('virtual:rt-questions/chemistry'), import('virtual:rt-study-guides/chemistry')),
  biology: () =>
    core(import('virtual:rt-questions/biology'), import('virtual:rt-study-guides/biology')),
  geography: () =>
    core(import('virtual:rt-questions/geography'), import('virtual:rt-study-guides/geography')),
  history: () =>
    core(import('virtual:rt-questions/history'), import('virtual:rt-study-guides/history')),
};

const TEXTS_LOADERS: Record<SubjectId, () => Promise<{ default: TextsChunk }>> = {
  math: () => import('virtual:rt-explanations/math'),
  english: () => import('virtual:rt-explanations/english'),
  physics: () => import('virtual:rt-explanations/physics'),
  chemistry: () => import('virtual:rt-explanations/chemistry'),
  biology: () => import('virtual:rt-explanations/biology'),
  geography: () => import('virtual:rt-explanations/geography'),
  history: () => import('virtual:rt-explanations/history'),
};

const loaded = new Map<SubjectId, Question[]>();
const textsLoaded = new Set<SubjectId>();
const studyGuides = new Map<string, StudyGuide>();
const pendingCore = new Map<SubjectId, Promise<void>>();
const pendingTexts = new Map<SubjectId, Promise<void>>();
const listeners = new Set<() => void>();
/**
 * Concatenation of every loaded subject, in canonical subject order. Replaced (never mutated) on
 * every change — including when explanation texts are merged in — so it doubles as a version.
 */
let loadedQuestions: Question[] = [];

export function getLoadedQuestions(): Question[] {
  return loadedQuestions;
}

/** The topic's lesson, or undefined until its subject has been loaded (or if it has none). */
export function getStudyGuide(topicId: string): StudyGuide | undefined {
  return studyGuides.get(topicId);
}

/** Questions (without explanation texts yet, maybe) and lessons are available. */
export function isSubjectQuestionsLoaded(subject: SubjectId): boolean {
  return loaded.has(subject);
}

/** Questions, lessons and explanation texts are all available. */
export function isSubjectLoaded(subject: SubjectId): boolean {
  return loaded.has(subject) && textsLoaded.has(subject);
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function publish() {
  loadedQuestions = ALL_SUBJECT_IDS.flatMap((s) => loaded.get(s) ?? []);
  for (const l of listeners) l();
}

function loadCore(subject: SubjectId): Promise<void> {
  if (loaded.has(subject)) return Promise.resolve();
  let promise = pendingCore.get(subject);
  if (!promise) {
    promise = CORE_LOADERS[subject]()
      .then((chunk) => {
        for (const [topicId, guide] of Object.entries(chunk.studyGuides)) {
          studyGuides.set(topicId, guide);
        }
        loaded.set(subject, chunk.questions);
        publish();
      })
      .finally(() => pendingCore.delete(subject));
    pendingCore.set(subject, promise);
  }
  return promise;
}

function loadTexts(subject: SubjectId): Promise<void> {
  if (textsLoaded.has(subject)) return Promise.resolve();
  let promise = pendingTexts.get(subject);
  if (!promise) {
    // Fetch in parallel with the core chunk, merge once the question objects exist.
    promise = Promise.all([TEXTS_LOADERS[subject](), loadCore(subject)])
      .then(([{ default: texts }]) => {
        for (const q of loaded.get(subject) ?? []) Object.assign(q, texts[q.id]);
        textsLoaded.add(subject);
        publish();
      })
      .finally(() => pendingTexts.delete(subject));
    pendingTexts.set(subject, promise);
  }
  return promise;
}

const unique = (subjects: Iterable<SubjectId>) => [...new Set(subjects)];

/**
 * Loads the given subjects' questions and lessons — enough to run a diagnosis — and starts the
 * explanation texts in the background. Rejects if a core chunk fails.
 */
export function ensureQuestionsLoaded(subjects: Iterable<SubjectId>): Promise<void> {
  const list = unique(subjects);
  for (const s of list) void loadTexts(s).catch(() => undefined);
  return Promise.all(list.map(loadCore)).then(() => undefined);
}

/** Loads everything for the given subjects (each chunk is fetched at most once). Rejects on failure. */
export function ensureSubjectsLoaded(subjects: Iterable<SubjectId>): Promise<void> {
  const list = unique(subjects);
  return Promise.all([...list.map(loadCore), ...list.map(loadTexts)]).then(() => undefined);
}

/** Re-renders the caller whenever more of the bank arrives (e.g. explanation texts). */
export function useQuestionBankVersion(): Question[] {
  return useSyncExternalStore(subscribe, getLoadedQuestions, getLoadedQuestions);
}

export interface QuestionBankState {
  ready: boolean;
  error: string | null;
  retry: () => void;
}

/**
 * Starts loading `subjects` and re-renders as they arrive. `ready` waits for everything, or only
 * for questions + lessons with `questionsOnly` (explanation texts keep loading in the background).
 */
export function useQuestionBank(
  subjects: readonly SubjectId[],
  { questionsOnly = false }: { questionsOnly?: boolean } = {},
): QuestionBankState {
  useQuestionBankVersion();
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const key = unique(subjects).sort().join(',');

  useEffect(() => {
    let cancelled = false;
    setError(null);
    const list = key ? (key.split(',') as SubjectId[]) : [];
    (questionsOnly ? ensureQuestionsLoaded(list) : ensureSubjectsLoaded(list)).catch(
      (err: unknown) => {
        if (!cancelled) setError(err instanceof Error ? err.message : String(err));
      },
    );
    return () => {
      cancelled = true;
    };
  }, [key, attempt, questionsOnly]);

  return {
    ready: subjects.every(questionsOnly ? isSubjectQuestionsLoaded : isSubjectLoaded),
    error,
    retry: () => setAttempt((n) => n + 1),
  };
}
