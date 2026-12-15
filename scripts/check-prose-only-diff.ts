/**
 * Guard for plain-language rewrites: data/*.json may change ONLY in the prose fields covered by
 * docs/curriculum/writing-style.md. Answers, options, prompts, ids, math checks, dependencies and
 * every other field must be identical to the given git ref.
 *
 * Also checks that choice / error-spot explanations still mention every option letter they did
 * before, and lists explanation fields whose set of KaTeX formulas changed (for manual review).
 *
 * Usage: pnpm exec tsx scripts/check-prose-only-diff.ts [gitRef=origin/main] [--list-formula-changes]
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import type { Question, Topic } from '../src/schema/index.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

export const QUESTION_PROSE_FIELDS = [
  'solving_tip',
  'explanation',
  'pitfall_summary',
  'core_understanding',
  'extension_tip',
  'misconception_hint',
] as const;

type Loose = Record<string, unknown>;

/** Copy of a question with every rewritable prose field removed. */
export function questionSkeleton(q: Question): Loose {
  const copy = structuredClone(q) as unknown as Loose;
  for (const f of QUESTION_PROSE_FIELDS) delete copy[f];
  for (const listKey of ['options', 'correction_options']) {
    const list = copy[listKey];
    if (Array.isArray(list)) for (const o of list as Loose[]) delete o.misconception;
  }
  return copy;
}

export function topicSkeleton(t: Topic): Loose {
  const copy = structuredClone(t) as unknown as Loose;
  delete copy.study_guide;
  return copy;
}

const formulas = (s: unknown) =>
  typeof s === 'string' ? [...s.matchAll(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g)].map((m) => m[0]).sort() : [];

/** Option letters an explanation refers to, e.g. "A 项", "选 B", "C、D". */
export function mentionedOptionKeys(text: string, keys: readonly string[]): Set<string> {
  const plain = text.replace(/\$[^$]*\$/g, ' ');
  return new Set(keys.filter((k) => new RegExp(`(^|[^A-Za-z])${k}(?![A-Za-z])`).test(plain)));
}

export interface ProseDiffReport {
  errors: string[];
  changedFields: number;
  formulaChanges: string[];
}

export function compareDatasets(
  oldTopics: readonly Topic[],
  newTopics: readonly Topic[],
  oldQuestions: readonly Question[],
  newQuestions: readonly Question[],
): ProseDiffReport {
  const errors: string[] = [];
  const formulaChanges: string[] = [];
  let changedFields = 0;

  const ids = (xs: readonly { id: string }[]) => xs.map((x) => x.id).join('\n');
  if (ids(oldTopics) !== ids(newTopics)) errors.push('topic ids or order changed');
  if (ids(oldQuestions) !== ids(newQuestions)) errors.push('question ids or order changed');

  const newTopicById = new Map(newTopics.map((t) => [t.id, t]));
  for (const ot of oldTopics) {
    const nt = newTopicById.get(ot.id);
    if (!nt) continue;
    if (!isDeepStrictEqual(topicSkeleton(ot), topicSkeleton(nt))) {
      errors.push(`${ot.id}: non-study_guide topic fields changed`);
    }
    if (!isDeepStrictEqual(ot.study_guide, nt.study_guide)) changedFields += 1;
  }

  const newQById = new Map(newQuestions.map((q) => [q.id, q]));
  for (const oq of oldQuestions) {
    const nq = newQById.get(oq.id);
    if (!nq) continue;
    if (!isDeepStrictEqual(questionSkeleton(oq), questionSkeleton(nq))) {
      errors.push(`${oq.id}: answer / option / prompt / check fields changed (only prose may change)`);
      continue;
    }
    const o = oq as unknown as Loose;
    const n = nq as unknown as Loose;
    for (const f of QUESTION_PROSE_FIELDS) {
      if (o[f] === n[f]) continue;
      changedFields += 1;
      if (typeof o[f] === 'string' && (typeof n[f] !== 'string' || !(n[f] as string).trim())) {
        errors.push(`${oq.id}.${f}: became empty`);
      }
      if (!isDeepStrictEqual(formulas(o[f]), formulas(n[f]))) formulaChanges.push(`${oq.id}.${f}`);
    }

    // Choice-style explanations must keep explaining every option they used to explain.
    const keys =
      oq.question_type === 'choice' || oq.question_type === 'multi_choice'
        ? oq.options.map((x) => x.key)
        : oq.question_type === 'error_spot'
          ? oq.correction_options.map((x) => x.key)
          : [];
    if (keys.length > 0 && o.explanation !== n.explanation) {
      const before = mentionedOptionKeys(String(o.explanation), keys);
      const after = mentionedOptionKeys(String(n.explanation), keys);
      const lost = [...before].filter((k) => !after.has(k));
      if (lost.length > 0) errors.push(`${oq.id}.explanation: no longer mentions option(s) ${lost.join(', ')}`);
    }
  }
  return { errors, changedFields, formulaChanges };
}

function main() {
  const args = process.argv.slice(2);
  const ref = args.find((a) => !a.startsWith('--')) ?? 'origin/main';
  const atRef = (file: string) =>
    JSON.parse(execFileSync('git', ['show', `${ref}:data/${file}`], { cwd: ROOT, maxBuffer: 64 << 20 }).toString('utf-8'));
  const now = (file: string) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', file), 'utf-8'));

  for (const file of ['manifest.json', 'dependencies.json']) {
    if (!isDeepStrictEqual(atRef(file), now(file))) {
      console.error(`❌ data/${file} changed — a prose rewrite must not touch it`);
      process.exit(1);
    }
  }
  const report = compareDatasets(atRef('topics.json'), now('topics.json'), atRef('questions.json'), now('questions.json'));
  console.log(`Prose fields changed vs ${ref}: ${report.changedFields}`);
  console.log(`Explanation fields whose formulas changed (review by hand): ${report.formulaChanges.length}`);
  if (args.includes('--list-formula-changes')) for (const f of report.formulaChanges) console.log(`  ${f}`);
  if (report.errors.length > 0) {
    console.error(`\n❌ ${report.errors.length} non-prose change(s):\n  ${report.errors.slice(0, 50).join('\n  ')}`);
    process.exit(1);
  }
  console.log('✅ Only prose fields changed; answers, options, prompts and checks are identical.');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
