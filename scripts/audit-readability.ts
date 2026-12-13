/**
 * Readability audit for lesson plans and question explanations.
 *
 * Counts, per seed pack: jargon step labels after circled numbers (e.g. "① 审题定标："),
 * teacher-jargon words listed in docs/curriculum/writing-style.md, and sentences longer
 * than 90 characters (KaTeX formulas are not counted toward length).
 *
 * Usage: pnpm exec tsx scripts/audit-readability.ts [--details] [file-or-prefix ...]
 *   e.g. pnpm exec tsx scripts/audit-readability.ts chem- bio- geog- hist-
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SEED_DIR = path.join(__dirname, 'seed');

export const JARGON_WORDS = [
  '审题定标', '明确判据', '本质判据', '锁定正解', '逐项核验', '逐项核查', '排除干扰', '概念对位', '阶段定位',
  '因果推导', '分水岭', '底层逻辑', '内核', '底色', '范式', '丢分', '排雷', '秒杀', '必杀', '题眼',
  '铁律', '定海神针', '一锤定音', '精准', '甄别', '研判', '剖析', '拆解', '链条', '闭环', '维度', '靶向',
  '硬核', '赋能', '抓手', '高频陷阱', '高频丢分', '锚定',
];

/** "① 审题定标：" — a 4–6 char jargon label right after a circled number (plain phrases like "第一步：" excluded). */
const STEP_LABEL = /[①②③④⑤⑥⑦⑧⑨]\s*(?![^：:]*[的是第了要这])[一-龥]{4,6}[：:]/g;

export interface ReadabilityStats {
  file: string;
  stepLabels: number;
  jargon: Record<string, number>;
  jargonTotal: number;
  longSentences: number;
  samples: string[];
}

/** Pull the text content of single-quoted TS string literals (the seed packs only use those). */
function stringLiterals(src: string): string[] {
  const out: string[] = [];
  const re = /'((?:[^'\\\n]|\\.)*)'/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src)) !== null) out.push(m[1]!.replace(/\\n/g, '\n'));
  return out;
}

const SKIP_PREFIXES = ['《义务教育', '人教版', '统编', '九上P', '九下P', '七上', '七下', '八上', '八下'];

export function auditFile(file: string): ReadabilityStats {
  const src = fs.readFileSync(file, 'utf-8');
  // Skip curriculum metadata lines (standard / curriculum_ref / mastery / rule_note): not shown as lesson prose.
  const prose = src
    .replace(/(standard|curriculum_ref|mastery|rule_note|reason):\s*\n\s*'(?:[^'\\]|\\.)*',?/g, '')
    .split('\n')
    .filter((l) => !/^\s*(standard|curriculum_ref|mastery|rule_note|reviewer|reason):/.test(l))
    .join('\n');
  const lits = stringLiterals(prose).filter((s) => /[一-龥]/.test(s));
  const stats: ReadabilityStats = {
    file: path.basename(file),
    stepLabels: 0,
    jargon: {},
    jargonTotal: 0,
    longSentences: 0,
    samples: [],
  };
  for (const lit of lits) {
    if (SKIP_PREFIXES.some((p) => lit.startsWith(p))) continue;
    const labels = lit.match(STEP_LABEL) ?? [];
    stats.stepLabels += labels.length;
    for (const w of JARGON_WORDS) {
      const n = lit.split(w).length - 1;
      if (n > 0) {
        stats.jargon[w] = (stats.jargon[w] ?? 0) + n;
        stats.jargonTotal += n;
      }
    }
    const plain = lit.replace(/\$[^$]*\$/g, 'X');
    for (const sent of plain.split(/[。！？；\n]/)) {
      const len = sent.replace(/\s/g, '').length;
      if (len > 90) {
        stats.longSentences += 1;
        if (stats.samples.length < 5) stats.samples.push(`${len}字: ${sent.trim().slice(0, 60)}…`);
      }
    }
  }
  return stats;
}

function main() {
  const args = process.argv.slice(2);
  const details = args.includes('--details');
  const targets = args.filter((a) => !a.startsWith('--'));
  const all = fs.readdirSync(SEED_DIR).filter((f) => f.endsWith('-pack.ts'));
  const files = targets.length
    ? all.filter((f) => targets.some((t) => f.startsWith(path.basename(t).replace(/\.ts$/, ''))))
    : all;
  let tl = 0;
  let tj = 0;
  let ts = 0;
  for (const f of files) {
    const s = auditFile(path.join(SEED_DIR, f));
    tl += s.stepLabels;
    tj += s.jargonTotal;
    ts += s.longSentences;
    console.log(
      `${s.file.padEnd(40)} labels=${String(s.stepLabels).padStart(3)} jargon=${String(s.jargonTotal).padStart(3)} long=${String(s.longSentences).padStart(3)}`,
    );
    if (details) {
      if (s.jargonTotal) console.log(`   jargon: ${JSON.stringify(s.jargon)}`);
      for (const smp of s.samples) console.log(`   ${smp}`);
    }
  }
  console.log(`TOTAL (${files.length} packs): step-labels=${tl} jargon=${tj} long-sentences=${ts}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
