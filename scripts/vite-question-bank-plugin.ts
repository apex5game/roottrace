/**
 * Vite plugin that splits the heavy parts of the dataset into lazily loaded per-subject chunks.
 *
 * The public data layer (data/*.json, CC BY 4.0) stays as single files; only the web bundle is split:
 *   - `virtual:rt-questions/<subject>`    → that subject's questions without the explanation texts
 *                                           (QUESTION_TEXT_FIELDS) and without `math_check`
 *   - `virtual:rt-study-guides/<subject>` → that subject's lessons (`study_guide`), keyed by topic id
 *   - `virtual:rt-explanations/<subject>` → that subject's explanation texts, keyed by question id;
 *                                           about half the bank, fetched in the background after the
 *                                           questions so a diagnosis can start sooner
 *   - `virtual:rt-topics`                 → topics without `study_guide` (the static graph skeleton)
 *   - `virtual:rt-question-index`         → tiny static index (total, per-subject and per-topic counts)
 * so the home page can show the graph and counts without downloading questions or lessons.
 */
import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import type {
  Question,
  QuestionDeepExplanation,
  StudyGuide,
  SubjectId,
  Topic,
} from '../src/schema/index.ts';

export const QUESTIONS_MODULE_PREFIX = 'virtual:rt-questions/';
export const STUDY_GUIDES_MODULE_PREFIX = 'virtual:rt-study-guides/';
export const EXPLANATIONS_MODULE_PREFIX = 'virtual:rt-explanations/';
export const TOPICS_MODULE = 'virtual:rt-topics';
export const QUESTION_INDEX_MODULE = 'virtual:rt-question-index';
const SUBJECT_MODULE_PREFIXES = [
  QUESTIONS_MODULE_PREFIX,
  STUDY_GUIDES_MODULE_PREFIX,
  EXPLANATIONS_MODULE_PREFIX,
];

/** Explanation texts shown only after a question is answered (or in lessons/reports). */
export const QUESTION_TEXT_FIELDS = [
  'solving_tip',
  'explanation',
  'pitfall_summary',
  'core_understanding',
  'extension_tip',
] as const satisfies readonly (keyof QuestionDeepExplanation)[];

export type QuestionText = Partial<QuestionDeepExplanation>;

/** Subject of a per-subject virtual module id (resolved or not), e.g. `math`; undefined otherwise. */
export function subjectOfVirtualModule(id: string): SubjectId | undefined {
  for (const prefix of SUBJECT_MODULE_PREFIXES) {
    const rest = id.split(prefix)[1];
    if (rest) return rest as SubjectId;
  }
  return undefined;
}
const RESOLVED_PREFIX = '\0';

export interface QuestionIndex {
  total: number;
  bySubject: Partial<Record<SubjectId, number>>;
  byTopic: Record<string, number>;
}

export function splitQuestionsBySubject(
  questions: readonly Question[],
  topics: readonly Topic[],
): Map<SubjectId, Question[]> {
  const subjectOf = new Map(topics.map((t) => [t.id, t.subject]));
  const out = new Map<SubjectId, Question[]>();
  for (const q of questions) {
    const subject = subjectOf.get(q.topic_id);
    if (!subject) throw new Error(`Question ${q.id} references unknown topic ${q.topic_id}`);
    const list = out.get(subject) ?? [];
    list.push(q);
    out.set(subject, list);
  }
  return out;
}

export function buildQuestionIndex(
  questions: readonly Question[],
  topics: readonly Topic[],
): QuestionIndex {
  const index: QuestionIndex = { total: questions.length, bySubject: {}, byTopic: {} };
  for (const [subject, list] of splitQuestionsBySubject(questions, topics)) {
    index.bySubject[subject] = list.length;
  }
  for (const q of questions) index.byTopic[q.topic_id] = (index.byTopic[q.topic_id] ?? 0) + 1;
  return index;
}

/** Topics with `study_guide` removed: everything the graph, home page and engine need up front. */
export function stripStudyGuides(topics: readonly Topic[]): Topic[] {
  return topics.map(({ study_guide: _omit, ...rest }) => rest);
}

/** Lessons of one subject's topics, keyed by topic id (topics without a lesson are left out). */
export function studyGuidesForSubject(
  topics: readonly Topic[],
  subject: SubjectId,
): Record<string, StudyGuide> {
  const out: Record<string, StudyGuide> = {};
  for (const t of topics) if (t.subject === subject && t.study_guide) out[t.id] = t.study_guide;
  return out;
}

/** Questions without explanation texts and without `math_check` (only the data checks use it). */
export function stripQuestionTexts(questions: readonly Question[]): Question[] {
  return questions.map((q) => {
    const rest: Record<string, unknown> = { ...q };
    for (const field of QUESTION_TEXT_FIELDS) delete rest[field];
    delete rest.math_check;
    return rest as unknown as Question;
  });
}

/** Explanation texts of the given questions, keyed by question id (absent fields are left out). */
export function questionTexts(questions: readonly Question[]): Record<string, QuestionText> {
  const out: Record<string, QuestionText> = {};
  for (const q of questions) {
    const text: QuestionText = {};
    for (const field of QUESTION_TEXT_FIELDS) if (q[field] !== undefined) text[field] = q[field];
    out[q.id] = text;
  }
  return out;
}

/** JSON.parse of a string literal parses faster than an equivalent JS object literal. */
const asJsonModule = (value: unknown) =>
  `export default JSON.parse(${JSON.stringify(JSON.stringify(value))});`;

export function questionBankPlugin(dataDir: string): Plugin {
  const questionsFile = path.join(dataDir, 'questions.json');
  const topicsFile = path.join(dataDir, 'topics.json');
  const read = () => ({
    questions: JSON.parse(fs.readFileSync(questionsFile, 'utf-8')) as Question[],
    topics: JSON.parse(fs.readFileSync(topicsFile, 'utf-8')) as Topic[],
  });

  return {
    name: 'roottrace-question-bank',
    resolveId(id) {
      if (id === QUESTION_INDEX_MODULE || id === TOPICS_MODULE || subjectOfVirtualModule(id)) {
        return RESOLVED_PREFIX + id;
      }
      return null;
    },
    load(id) {
      if (!id.startsWith(RESOLVED_PREFIX)) return null;
      // Vitest may stack several \0 prefixes on dynamically imported virtual ids.
      const bare = id.replace(/^\0+/, '');
      const subject = subjectOfVirtualModule(bare);
      if (bare !== QUESTION_INDEX_MODULE && bare !== TOPICS_MODULE && !subject) return null;

      this.addWatchFile(questionsFile);
      this.addWatchFile(topicsFile);
      const { questions, topics } = read();
      if (bare === QUESTION_INDEX_MODULE) return asJsonModule(buildQuestionIndex(questions, topics));
      if (bare === TOPICS_MODULE) return asJsonModule(stripStudyGuides(topics));
      if (bare.startsWith(STUDY_GUIDES_MODULE_PREFIX)) {
        return asJsonModule(studyGuidesForSubject(topics, subject!));
      }
      const subjectQuestions = splitQuestionsBySubject(questions, topics).get(subject!) ?? [];
      if (bare.startsWith(EXPLANATIONS_MODULE_PREFIX)) {
        return asJsonModule(questionTexts(subjectQuestions));
      }
      return asJsonModule(stripQuestionTexts(subjectQuestions));
    },
  };
}
