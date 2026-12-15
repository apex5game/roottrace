/**
 * Readability audit for lesson plans and question explanations (docs/curriculum/writing-style.md).
 *
 * Scans the generated data/*.json — exactly what learners see, whatever seed file it came from —
 * and counts, per subject:
 *   - stepLabels: jargon step labels after circled numbers (e.g. "① 审题定标：")
 *   - jargon:     teacher-jargon words listed in writing-style.md
 *   - long:       sentences longer than 90 units (1 Chinese character = 1 unit, 1 English word = 1 unit,
 *                 1 KaTeX formula = 1 unit), so English example sentences are not over-counted
 *
 * Fields audited (the scope of writing-style.md): every `study_guide` string, the five explanation
 * fields of each question, and option / correction `misconception` texts.
 *
 * Usage:
 *   pnpm run audit:readability                    # per-subject totals
 *   pnpm run audit:readability -- --details math  # worst topics + samples for given subjects / topic-id prefixes
 *   pnpm run audit:readability -- --check         # fail if any subject is worse than scripts/readability-baseline.json
 *   pnpm run audit:readability -- --update-baseline
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Question, Topic } from '../src/schema/index.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '../data');
const BASELINE_FILE = path.join(__dirname, 'readability-baseline.json');
export const MAX_SENTENCE_UNITS = 90;

export const JARGON_WORDS = [
  '审题定标', '明确判据', '本质判据', '锁定正解', '逐项核验', '逐项核查', '排除干扰', '概念对位', '阶段定位',
  '因果推导', '分水岭', '底层逻辑', '内核', '底色', '范式', '丢分', '排雷', '秒杀', '必杀', '题眼',
  '铁律', '定海神针', '一锤定音', '精准', '甄别', '研判', '剖析', '拆解', '链条', '闭环', '维度', '靶向',
  '硬核', '赋能', '抓手', '高频陷阱', '高频丢分', '锚定',
];
const JARGON_BY_LENGTH = [...JARGON_WORDS].sort((a, b) => b.length - a.length);

/** "① 审题定标：" — a 4–6 char jargon label right after a circled number (plain phrases like "第一步：" excluded). */
const STEP_LABEL = /[①②③④⑤⑥⑦⑧⑨]\s*(?![^：:]*[的是第了要这])[一-龥]{4,6}[：:]/g;

export interface ReadabilityCounts {
  stepLabels: number;
  jargon: number;
  long: number;
}

export interface TextFinding {
  topicId: string;
  location: string;
  kind: 'stepLabel' | 'jargon' | 'long';
  sample: string;
}

/** Sentence length in reading units: CJK char = 1, Latin word / number = 1, KaTeX formula = 1. */
export function sentenceUnits(sentence: string): number {
  const s = sentence.replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g, ' F ');
  const cjk = (s.match(/[㐀-鿿]/g) ?? []).length;
  const words = (s.match(/[A-Za-z0-9][A-Za-z0-9'’.\-]*/g) ?? []).length;
  return cjk + words;
}

export function auditText(text: string): { counts: ReadabilityCounts; samples: Omit<TextFinding, 'topicId' | 'location'>[] } {
  const counts: ReadabilityCounts = { stepLabels: 0, jargon: 0, long: 0 };
  const samples: Omit<TextFinding, 'topicId' | 'location'>[] = [];
  if (!/[一-龥]/.test(text)) return { counts, samples };

  for (const label of text.match(STEP_LABEL) ?? []) {
    counts.stepLabels += 1;
    samples.push({ kind: 'stepLabel', sample: label });
  }
  // Longest words first, blanking each match, so "高频丢分" is not also counted as "丢分".
  let rest = text;
  for (const w of JARGON_BY_LENGTH) {
    const n = rest.split(w).length - 1;
    if (n > 0) {
      counts.jargon += n;
      samples.push({ kind: 'jargon', sample: w });
      rest = rest.split(w).join('□');
    }
  }
  // Split outside formulas only, so punctuation inside $...$ never breaks a sentence.
  const masked = text.replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g, (m) => m.replace(/[。！？；\n]/g, ' '));
  for (const sentence of masked.split(/[。！？；\n]/)) {
    const units = sentenceUnits(sentence);
    if (units > MAX_SENTENCE_UNITS) {
      counts.long += 1;
      samples.push({ kind: 'long', sample: `${units}单位: ${sentence.trim().slice(0, 50)}…` });
    }
  }
  return { counts, samples };
}

/** Every learner-facing prose string covered by writing-style.md, with a readable location. */
export function collectProse(topics: readonly Topic[], questions: readonly Question[]) {
  const out: Array<{ topicId: string; location: string; text: string }> = [];
  const walk = (topicId: string, location: string, value: unknown) => {
    if (typeof value === 'string') out.push({ topicId, location, text: value });
    else if (Array.isArray(value)) value.forEach((v, i) => walk(topicId, `${location}[${i}]`, v));
    else if (value && typeof value === 'object') {
      for (const [k, v] of Object.entries(value)) walk(topicId, `${location}.${k}`, v);
    }
  };
  for (const t of topics) walk(t.id, `${t.id}.study_guide`, t.study_guide);
  for (const q of questions) {
    for (const field of ['solving_tip', 'explanation', 'pitfall_summary', 'core_understanding', 'extension_tip'] as const) {
      walk(q.topic_id, `${q.id}.${field}`, q[field]);
    }
    const record = q as unknown as Record<string, unknown>;
    walk(q.topic_id, `${q.id}.misconception_hint`, record.misconception_hint);
    for (const listKey of ['options', 'correction_options'] as const) {
      const list = record[listKey];
      if (Array.isArray(list)) {
        list.forEach((o: { key?: string; misconception?: unknown }, i) =>
          walk(q.topic_id, `${q.id}.${listKey}[${o.key ?? i}].misconception`, o.misconception),
        );
      }
    }
  }
  return out;
}

export function auditDataset(topics: readonly Topic[], questions: readonly Question[]) {
  const subjectOf = new Map(topics.map((t) => [t.id, t.subject as string]));
  const bySubject: Record<string, ReadabilityCounts> = {};
  const byTopic: Record<string, ReadabilityCounts> = {};
  const findings: TextFinding[] = [];
  const add = (target: ReadabilityCounts, c: ReadabilityCounts) => {
    target.stepLabels += c.stepLabels;
    target.jargon += c.jargon;
    target.long += c.long;
  };
  for (const { topicId, location, text } of collectProse(topics, questions)) {
    const { counts, samples } = auditText(text);
    const subject = subjectOf.get(topicId) ?? 'unknown';
    add((bySubject[subject] ??= { stepLabels: 0, jargon: 0, long: 0 }), counts);
    add((byTopic[topicId] ??= { stepLabels: 0, jargon: 0, long: 0 }), counts);
    for (const s of samples) findings.push({ topicId, location, ...s });
  }
  return { bySubject, byTopic, findings };
}

const total = (c: ReadabilityCounts) => c.stepLabels + c.jargon + c.long;
const fmt = (c: ReadabilityCounts) =>
  `labels=${String(c.stepLabels).padStart(4)} jargon=${String(c.jargon).padStart(4)} long=${String(c.long).padStart(4)}`;

function main() {
  const args = process.argv.slice(2);
  const filters = args.filter((a) => !a.startsWith('--'));
  const topics = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'topics.json'), 'utf-8')) as Topic[];
  const questions = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'questions.json'), 'utf-8')) as Question[];
  const { bySubject, byTopic, findings } = auditDataset(topics, questions);

  const sum: ReadabilityCounts = { stepLabels: 0, jargon: 0, long: 0 };
  for (const [subject, c] of Object.entries(bySubject)) {
    console.log(`${subject.padEnd(10)} ${fmt(c)}`);
    sum.stepLabels += c.stepLabels;
    sum.jargon += c.jargon;
    sum.long += c.long;
  }
  console.log(`${'TOTAL'.padEnd(10)} ${fmt(sum)}`);

  if (args.includes('--details')) {
    const subjectOf = new Map(topics.map((t) => [t.id, t.subject as string]));
    const match = (id: string) =>
      filters.length === 0 || filters.some((f) => subjectOf.get(id) === f || id.startsWith(f));
    const worst = Object.entries(byTopic)
      .filter(([id, c]) => match(id) && total(c) > 0)
      .sort((a, b) => total(b[1]) - total(a[1]))
      .slice(0, 15);
    console.log('\nWorst topics:');
    for (const [id, c] of worst) {
      console.log(`  ${id.padEnd(40)} ${fmt(c)}`);
      for (const f of findings.filter((x) => x.topicId === id).slice(0, 4)) {
        console.log(`     [${f.kind}] ${f.location}: ${f.sample}`);
      }
    }
  }

  if (args.includes('--update-baseline')) {
    fs.writeFileSync(BASELINE_FILE, `${JSON.stringify(bySubject, null, 2)}\n`);
    console.log(`\nBaseline written to ${path.relative(process.cwd(), BASELINE_FILE)}`);
  }

  if (args.includes('--check')) {
    const baseline = JSON.parse(fs.readFileSync(BASELINE_FILE, 'utf-8')) as Record<string, ReadabilityCounts>;
    const regressions: string[] = [];
    for (const [subject, c] of Object.entries(bySubject)) {
      const b = baseline[subject] ?? { stepLabels: 0, jargon: 0, long: 0 };
      for (const k of ['stepLabels', 'jargon', 'long'] as const) {
        if (c[k] > b[k]) regressions.push(`${subject}.${k}: ${c[k]} > baseline ${b[k]}`);
      }
    }
    if (regressions.length > 0) {
      console.error(`\n❌ Readability regressed (see docs/curriculum/writing-style.md):\n  ${regressions.join('\n  ')}`);
      process.exit(1);
    }
    console.log('\n✅ Readability is at or below the baseline (lower it with --update-baseline after rewrites).');
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
