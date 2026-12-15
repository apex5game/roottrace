/**
 * Vite plugin that splits data/questions.json into one lazily loaded chunk per subject.
 *
 * The public data layer (data/*.json, CC BY 4.0) stays a single file; only the web bundle is split:
 *   - `virtual:rt-questions/<subject>` → that subject's questions (loaded with dynamic import())
 *   - `virtual:rt-question-index`      → tiny static index (total, per-subject and per-topic counts)
 * so the home page can show counts without downloading the multi-megabyte question bank.
 */
import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import type { Question, SubjectId, Topic } from '../src/schema/index.ts';

export const QUESTIONS_MODULE_PREFIX = 'virtual:rt-questions/';
export const QUESTION_INDEX_MODULE = 'virtual:rt-question-index';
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
      if (id === QUESTION_INDEX_MODULE || id.startsWith(QUESTIONS_MODULE_PREFIX)) {
        return RESOLVED_PREFIX + id;
      }
      return null;
    },
    load(id) {
      if (!id.startsWith(RESOLVED_PREFIX)) return null;
      const bare = id.slice(RESOLVED_PREFIX.length);
      if (bare !== QUESTION_INDEX_MODULE && !bare.startsWith(QUESTIONS_MODULE_PREFIX)) return null;

      this.addWatchFile(questionsFile);
      this.addWatchFile(topicsFile);
      const { questions, topics } = read();
      if (bare === QUESTION_INDEX_MODULE) return asJsonModule(buildQuestionIndex(questions, topics));

      const subject = bare.slice(QUESTIONS_MODULE_PREFIX.length) as SubjectId;
      return asJsonModule(splitQuestionsBySubject(questions, topics).get(subject) ?? []);
    },
  };
}
