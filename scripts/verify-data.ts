import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';
import { ALL_SUBJECT_IDS, validateRawDataset } from '../src/schema/index.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = process.argv[2]
  ? path.resolve(process.cwd(), process.argv[2])
  : path.resolve(__dirname, '../data');

function readJsonFile(filename: string): unknown {
  const fullPath = path.join(dataDir, filename);
  if (!fs.existsSync(fullPath)) {
    console.error(`❌ Missing required data file: ${fullPath}`);
    process.exit(1);
  }
  return JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
}

const manifest = readJsonFile('manifest.json');
const topics = readJsonFile('topics.json');
const dependencies = readJsonFile('dependencies.json');
const questions = readJsonFile('questions.json');

const result = validateRawDataset({
  manifest,
  topics,
  dependencies,
  questions,
});

console.log('=========================================================');
console.log(' RootTrace Multi-Subject Data, Graph & Math Audit Report');
console.log('=========================================================');
console.log(`Data directory : ${dataDir}`);
const activeSubjects = ALL_SUBJECT_IDS.filter((s) => result.stats.bySubject[s].topics > 0);
console.log(
  `Topics         : ${result.stats.topics.total} total (${activeSubjects
    .map((s) => `${s}=${result.stats.bySubject[s].topics}`)
    .join(', ')})`,
);
console.log(
  `Dependencies   : ${result.stats.dependencies.total} total (hard=${result.stats.hardEdges}, soft=${result.stats.softEdges})`,
);
console.log(
  `Questions      : ${result.stats.questions.total} total (${activeSubjects
    .map((s) => `${s}=${result.stats.bySubject[s].questions}`)
    .join(', ')})`,
);
console.log(
  `Question Types : ${Object.entries(result.stats.byQuestionType)
    .map(([k, v]) => `${k}=${v}`)
    .join(', ')}`,
);
console.log(`Max Hard Depth : ${result.stats.maxHardChainDepth} hops`);

// Answer-pattern balance: options are rendered in authored order, so a skewed key
// distribution (e.g. "B is usually right") lets children game the diagnosis.
const rawQs = Array.isArray(questions) ? (questions as Array<Record<string, unknown>>) : [];
const keyCounts: Record<string, number> = {};
let tfTrue = 0;
let tfFalse = 0;
for (const q of rawQs) {
  if (q.question_type === 'choice' && typeof q.correct_option === 'string') {
    keyCounts[q.correct_option] = (keyCounts[q.correct_option] ?? 0) + 1;
  } else if (q.question_type === 'true_false') {
    if (q.correct_boolean === true) tfTrue += 1;
    else tfFalse += 1;
  }
}
const choiceTotal = Object.values(keyCounts).reduce((a, b) => a + b, 0);
console.log(
  `Answer Keys    : choice ${['A', 'B', 'C', 'D', 'E']
    .filter((k) => keyCounts[k])
    .map((k) => `${k}=${keyCounts[k]}`)
    .join(' ')} | true_false true=${tfTrue} false=${tfFalse}`,
);

// Deep-explanation completeness, escape-character & KaTeX syntax audit
let fullFiveDimCount = 0;
let totalExplanationChars = 0;
let katexSegmentCount = 0;
const depthErrors: string[] = [];

function auditFormattedText(loc: string, val: unknown): void {
  if (typeof val !== 'string') return;
  if (/[\x08\x09\x0c\x0d]/.test(val)) {
    depthErrors.push(
      `${loc}: contains raw control character (check unescaped backslash like \\frac, \\times, \\rho, \\beta in TS string)`,
    );
  }
  const withoutBlock = val.replace(/\$\$[\s\S]+?\$\$/g, '');
  const singleDollars = (withoutBlock.match(/\$/g) ?? []).length;
  if (singleDollars % 2 !== 0) {
    depthErrors.push(`${loc}: unmatched '$' math delimiter`);
  }
  const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let match: RegExpExecArray | null = null;
  while ((match = regex.exec(val)) !== null) {
    const expr = match[1] ?? match[2] ?? '';
    katexSegmentCount += 1;
    try {
      katex.renderToString(expr, {
        displayMode: match[1] !== undefined,
        throwOnError: true,
        strict: 'ignore',
      });
    } catch (err) {
      depthErrors.push(
        `${loc}: KaTeX render error on "$${expr}$" -> ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }
}

for (const q of rawQs) {
  const qId = typeof q.id === 'string' ? q.id : '(unknown)';
  const st = typeof q.solving_tip === 'string' ? q.solving_tip.trim() : '';
  const ex = typeof q.explanation === 'string' ? q.explanation.trim() : '';
  const pf = typeof q.pitfall_summary === 'string' ? q.pitfall_summary.trim() : '';
  const cu = typeof q.core_understanding === 'string' ? q.core_understanding.trim() : '';
  const et = typeof q.extension_tip === 'string' ? q.extension_tip.trim() : '';

  totalExplanationChars += ex.length;
  if (st.length >= 18 && ex.length >= 75 && pf.length >= 18 && cu.length >= 18 && et.length >= 22) {
    fullFiveDimCount += 1;
  } else {
    depthErrors.push(
      `${qId}: incomplete 5-dim deep explanation (tip=${st.length}, exp=${ex.length}, pitfall=${pf.length}, core=${cu.length}, ext=${et.length})`,
    );
  }

  for (const field of [
    'prompt',
    'solving_tip',
    'explanation',
    'pitfall_summary',
    'core_understanding',
    'extension_tip',
    'input_hint',
    'placeholder',
    'misconception_hint',
  ]) {
    auditFormattedText(`${qId}.${field}`, q[field]);
  }
  if (Array.isArray(q.options)) {
    for (const opt of q.options as Array<Record<string, unknown>>) {
      auditFormattedText(`${qId}.options[${String(opt.key)}].label`, opt.label);
      auditFormattedText(`${qId}.options[${String(opt.key)}].misconception`, opt.misconception);
    }
  }
  if (Array.isArray(q.items)) {
    for (const it of q.items as Array<Record<string, unknown>>) {
      auditFormattedText(`${qId}.items[${String(it.id)}].label`, it.label);
    }
  }
  if (Array.isArray(q.left_items)) {
    for (const it of q.left_items as Array<Record<string, unknown>>) {
      auditFormattedText(`${qId}.left_items[${String(it.id)}].label`, it.label);
    }
  }
  if (Array.isArray(q.right_options)) {
    for (const it of q.right_options as Array<Record<string, unknown>>) {
      auditFormattedText(`${qId}.right_options[${String(it.id)}].label`, it.label);
    }
  }
  if (Array.isArray(q.steps)) {
    for (const st of q.steps as Array<Record<string, unknown>>) {
      auditFormattedText(`${qId}.steps[${String(st.id)}].label`, st.label);
    }
  }
  if (Array.isArray(q.correction_options)) {
    for (const opt of q.correction_options as Array<Record<string, unknown>>) {
      auditFormattedText(`${qId}.correction_options[${String(opt.key)}].label`, opt.label);
      auditFormattedText(`${qId}.correction_options[${String(opt.key)}].misconception`, opt.misconception);
    }
  }
}

const avgExpLen = rawQs.length > 0 ? Math.round(totalExplanationChars / rawQs.length) : 0;
console.log(
  `Deep Solutions : ${fullFiveDimCount}/${rawQs.length} full 5-dimension explanations (avg explanation = ${avgExpLen} chars, ${katexSegmentCount} KaTeX formulas verified)`,
);

// Per-question option hygiene: identical option labels make a question unanswerable.
for (const q of rawQs) {
  for (const arrKey of ['options', 'left_items', 'right_options', 'correction_options'] as const) {
    if (!Array.isArray(q[arrKey])) continue;
    const seenLabels = new Set<string>();
    for (const opt of q[arrKey] as Array<Record<string, unknown>>) {
      const norm = String(opt.label ?? '').replace(/\s+/g, '');
      if (seenLabels.has(norm)) {
        depthErrors.push(`${String(q.id)}.${arrKey}: duplicate label "${String(opt.label)}"`);
      }
      seenLabels.add(norm);
    }
  }
}

// Lesson depth: every topic micro-lesson needs >= 3 steps, core_rules, worked_example, mistake_contrast, and quick_checks.
const rawTopics = Array.isArray(topics) ? (topics as Array<Record<string, unknown>>) : [];
const lessonErrors: string[] = [];
let fullSevenPartLessonCount = 0;
for (const t of rawTopics) {
  const tId = typeof t.id === 'string' ? t.id : '(unknown)';
  const sg = t.study_guide as Record<string, unknown> | undefined;
  if (!sg) {
    lessonErrors.push(`${tId}: missing study_guide`);
    continue;
  }
  const steps = Array.isArray(sg.steps) ? (sg.steps as unknown[]) : [];
  if (steps.length < 3) {
    lessonErrors.push(`${tId}: study_guide.steps has ${steps.length} step(s), need >= 3`);
  }
  const coreRules = Array.isArray(sg.core_rules) ? (sg.core_rules as unknown[]) : [];
  if (coreRules.length < 2) {
    lessonErrors.push(`${tId}: study_guide.core_rules has ${coreRules.length} item(s), need >= 2`);
  }
  coreRules.forEach((r, i) => auditFormattedText(`${tId}.study_guide.core_rules[${i}]`, r));

  const we = sg.worked_example as Record<string, unknown> | undefined;
  if (!we) {
    lessonErrors.push(`${tId}: study_guide.worked_example is missing`);
  } else {
    auditFormattedText(`${tId}.worked_example.problem`, we.problem);
    auditFormattedText(`${tId}.worked_example.answer`, we.answer);
    if (Array.isArray(we.walkthrough)) {
      (we.walkthrough as unknown[]).forEach((w, i) => auditFormattedText(`${tId}.worked_example.walkthrough[${i}]`, w));
    }
  }

  const mc = sg.mistake_contrast as Record<string, unknown> | undefined;
  if (!mc) {
    lessonErrors.push(`${tId}: study_guide.mistake_contrast is missing`);
  } else {
    auditFormattedText(`${tId}.mistake_contrast.wrong`, mc.wrong);
    auditFormattedText(`${tId}.mistake_contrast.correct`, mc.correct);
    auditFormattedText(`${tId}.mistake_contrast.analysis`, mc.analysis);
  }

  const qcs = Array.isArray(sg.quick_checks) ? (sg.quick_checks as Array<Record<string, unknown>>) : [];
  if (qcs.length < 1) {
    lessonErrors.push(`${tId}: study_guide.quick_checks is missing`);
  } else {
    qcs.forEach((qc, i) => {
      auditFormattedText(`${tId}.quick_checks[${i}].question`, qc.question);
      auditFormattedText(`${tId}.quick_checks[${i}].answer`, qc.answer);
    });
  }

  if (steps.length >= 3 && coreRules.length >= 2 && we && mc && qcs.length >= 1) {
    fullSevenPartLessonCount += 1;
  }

  for (const field of ['concept_plain', 'pitfall', 'parent_tip']) {
    auditFormattedText(`${tId}.study_guide.${field}`, sg[field]);
  }
  steps.forEach((s, i) => auditFormattedText(`${tId}.study_guide.steps[${i}]`, s));
}
console.log(`Lesson Plans   : ${fullSevenPartLessonCount}/${rawTopics.length} full 7-part structured lessons, ${lessonErrors.length} lesson-depth issue(s)`);

// Question-type mix: each topic should probe from >= 5 angles and not lean on guessable single-choice.
const typeMixErrors: string[] = [];
const qsByTopic = new Map<string, Array<Record<string, unknown>>>();
for (const q of rawQs) {
  const tid = String(q.topic_id);
  const arr = qsByTopic.get(tid) ?? [];
  arr.push(q);
  qsByTopic.set(tid, arr);
}
for (const [tid, list] of qsByTopic) {
  const cnt: Record<string, number> = {};
  for (const q of list) cnt[String(q.question_type)] = (cnt[String(q.question_type)] ?? 0) + 1;
  const distinct = Object.keys(cnt).length;
  const open =
    (cnt.numeric_or_fraction ?? 0) +
    (cnt.fill_blank ?? 0) +
    (cnt.step_order ?? 0) +
    (cnt.match_pairs ?? 0) +
    (cnt.error_spot ?? 0);
  if (list.length >= 9) {
    const maxChoice = Math.max(4, Math.floor(list.length / 3));
    if (distinct < 5) typeMixErrors.push(`${tid}: only ${distinct} distinct question types (need >= 5 in ${list.length}-question topic)`);
    if ((cnt.choice ?? 0) > maxChoice) {
      typeMixErrors.push(`${tid}: ${cnt.choice} single-choice questions (max ${maxChoice} of ${list.length})`);
    }
    if (open < 3) typeMixErrors.push(`${tid}: only ${open} anti-guess interactive/open questions (need >= 3)`);
    if (!cnt.match_pairs && !cnt.error_spot) {
      typeMixErrors.push(`${tid}: missing new diagnostic type (must include match_pairs or error_spot)`);
    }
  } else if (list.length >= 8) {
    if (distinct < 4) typeMixErrors.push(`${tid}: only ${distinct} distinct question types (need >= 4)`);
    if ((cnt.choice ?? 0) > 4) typeMixErrors.push(`${tid}: ${cnt.choice} single-choice questions (max 4 of 8)`);
    if (open < 2) typeMixErrors.push(`${tid}: only ${open} open-input questions (need >= 2)`);
  }
}
console.log(`Type Mix       : ${qsByTopic.size - new Set(typeMixErrors.map((e) => e.split(':')[0])).size}/${qsByTopic.size} topics meet multi-type & anti-guess rules`);

// Diagnostic parallels: at most one per slot per topic, confirmed practice, never true/false.
const parallelErrors: string[] = [];
let parallelPrimary = 0;
let parallelConfirm = 0;
for (const [tid, list] of qsByTopic) {
  for (const slot of ['primary', 'confirm'] as const) {
    const picks = list.filter((q) => q.diagnostic_parallel_of === slot);
    if (picks.length > 1) parallelErrors.push(`${tid}: ${picks.length} parallels of ${slot} (max 1)`);
    for (const q of picks) {
      if (q.role !== 'practice') parallelErrors.push(`${String(q.id)}: parallel of ${slot} must be a practice question`);
      if ((q.verify as { status?: unknown } | undefined)?.status !== 'confirmed') {
        parallelErrors.push(`${String(q.id)}: parallel of ${slot} must be confirmed`);
      }
      if (q.question_type === 'true_false') parallelErrors.push(`${String(q.id)}: parallel of ${slot} must not be true/false`);
    }
    if (picks.length > 0) {
      if (slot === 'primary') parallelPrimary += 1;
      else parallelConfirm += 1;
    }
  }
}
console.log(`Parallels      : ${parallelPrimary}/${qsByTopic.size} topics with a diagnostic parallel of primary, ${parallelConfirm}/${qsByTopic.size} of confirm`);

const balanceWarnings: string[] = [];
for (const [k, v] of Object.entries(keyCounts)) {
  if (choiceTotal >= 20 && v / choiceTotal > 0.4) {
    balanceWarnings.push(`correct_option "${k}" accounts for ${Math.round((v / choiceTotal) * 100)}% of choice questions`);
  }
}
const tfTotal = tfTrue + tfFalse;
if (tfTotal >= 10 && (tfTrue / tfTotal < 0.3 || tfTrue / tfTotal > 0.7)) {
  balanceWarnings.push(`true_false answers are skewed (true=${tfTrue}, false=${tfFalse})`);
}
console.log('---------------------------------------------------------');
for (const w of balanceWarnings) {
  console.log(`⚠️ WARN  [ANSWER_PATTERN] ${w}`);
}
for (const de of depthErrors.slice(0, 20)) {
  console.log(`❌ ERROR [EXPLANATION_DEPTH] ${de}`);
}
if (depthErrors.length > 20) {
  console.log(`❌ ERROR [EXPLANATION_DEPTH] ... and ${depthErrors.length - 20} more questions`);
}
for (const le of lessonErrors) {
  console.log(`❌ ERROR [LESSON_DEPTH] ${le}`);
}
for (const te of typeMixErrors) {
  console.log(`❌ ERROR [QUESTION_TYPE_MIX] ${te}`);
}
for (const pe of parallelErrors) {
  console.log(`❌ ERROR [DIAGNOSTIC_PARALLEL] ${pe}`);
}

// Learning order: the study list shows topics in file order, so within a subject
// every prerequisite must come before the topic that needs it, and grades must
// never step backwards.
const orderErrors: string[] = [];
{
  const rawTopics = Array.isArray(topics) ? (topics as Array<Record<string, unknown>>) : [];
  const rawDeps = Array.isArray(dependencies) ? (dependencies as Array<Record<string, unknown>>) : [];
  const pos = new Map(rawTopics.map((t, i) => [String(t.id), i]));
  for (const d of rawDeps) {
    const pf = pos.get(String(d.from));
    const pt = pos.get(String(d.to));
    if (pf !== undefined && pt !== undefined && pf > pt) {
      orderErrors.push(`prerequisite ${String(d.from)} is listed after ${String(d.to)}`);
    }
  }
  const lastGrade = new Map<string, number>();
  for (const t of rawTopics) {
    const s = String(t.subject);
    const g = Number(t.grade);
    if (g < (lastGrade.get(s) ?? 0)) {
      orderErrors.push(`${String(t.id)} (grade ${g}) is listed after a higher-grade ${s} topic`);
    }
    lastGrade.set(s, Math.max(g, lastGrade.get(s) ?? 0));
  }
}
for (const oe of orderErrors) {
  console.log(`❌ ERROR [LEARNING_ORDER] ${oe}`);
}

if (result.issues.length > 0) {
  for (const issue of result.issues) {
    const icon = issue.severity === 'error' ? '❌ ERROR' : '⚠️ WARN ';
    console.log(`${icon} [${issue.code}] ${issue.location}: ${issue.message}`);
  }
  console.log('---------------------------------------------------------');
}

const extraErrorCount =
  depthErrors.length +
  lessonErrors.length +
  typeMixErrors.length +
  parallelErrors.length +
  orderErrors.length;
if (!result.valid || extraErrorCount > 0) {
  console.error(
    `❌ Dataset validation FAILED with ${
      result.issues.filter((i) => i.severity === 'error').length + extraErrorCount
    } error(s).`,
  );
  process.exit(1);
}

console.log('✅ All schema, DAG acyclicity, reason, study guides, and math checks PASSED!');
