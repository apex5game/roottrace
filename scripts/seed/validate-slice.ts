import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import katex from 'katex';
import {
  DependencySchema,
  QuestionSchema,
  TopicSchema,
  verifyQuestionMath,
  type Dependency,
  type Question,
  type QuestionDeepExplanation,
  type Topic,
} from '../../src/schema/index.ts';
import { MATH_TOPICS_PART1, MATH_QUESTIONS_PART1 } from './math-part1.ts';
import { MATH_TOPICS_PART2, MATH_QUESTIONS_PART2 } from './math-part2.ts';
import { ENGLISH_TOPICS, ENGLISH_QUESTIONS } from './english-data.ts';
import { PHYSICS_TOPICS, PHYSICS_QUESTIONS } from './physics-data.ts';

export interface SeedSliceExpansion {
  sliceId: string;
  topicIds: string[];
  enrichments: Record<string, QuestionDeepExplanation>;
  extraQuestions: Question[];
}

export interface SeedTopicPack {
  packId: string;
  topics: Topic[];
  dependencies: Dependency[];
  questions: Question[];
}

export function auditFormattedString(loc: string, val: unknown, errors: string[]): void {
  if (typeof val !== 'string') return;
  if (/[\x08\x09\x0c\x0d]/.test(val)) {
    errors.push(
      `${loc}: contains raw control character (check unescaped backslash like \\frac, \\times, \\rho, \\beta in TS string)`,
    );
  }
  const withoutBlock = val.replace(/\$\$[\s\S]+?\$\$/g, '');
  const singleDollars = (withoutBlock.match(/\$/g) ?? []).length;
  if (singleDollars % 2 !== 0) {
    errors.push(`${loc}: unmatched '$' math delimiter`);
  }
  const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let match: RegExpExecArray | null = null;
  while ((match = regex.exec(val)) !== null) {
    const expr = match[1] ?? match[2] ?? '';
    try {
      katex.renderToString(expr, {
        displayMode: match[1] !== undefined,
        throwOnError: true,
        strict: 'ignore',
      });
    } catch (err) {
      errors.push(
        `${loc}: KaTeX render error on "$${expr}$" -> ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }
}

export function auditQuestionKatexAndOptions(loc: string, rawQ: Record<string, unknown>, errors: string[]): void {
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
    auditFormattedString(`${loc}.${field}`, rawQ[field], errors);
  }
  if (Array.isArray(rawQ.options)) {
    const seen = new Set<string>();
    for (const opt of rawQ.options as Array<Record<string, unknown>>) {
      const norm = String(opt.label ?? '').replace(/\s+/g, '');
      if (seen.has(norm)) errors.push(`${loc}: duplicate option label "${String(opt.label)}"`);
      seen.add(norm);
      auditFormattedString(`${loc}.options[${String(opt.key)}].label`, opt.label, errors);
      auditFormattedString(`${loc}.options[${String(opt.key)}].misconception`, opt.misconception, errors);
    }
  }
  if (Array.isArray(rawQ.items)) {
    for (const it of rawQ.items as Array<Record<string, unknown>>) {
      auditFormattedString(`${loc}.items[${String(it.id)}].label`, it.label, errors);
    }
  }
  if (Array.isArray(rawQ.left_items)) {
    const seen = new Set<string>();
    for (const it of rawQ.left_items as Array<Record<string, unknown>>) {
      const norm = String(it.label ?? '').replace(/\s+/g, '');
      if (seen.has(norm)) errors.push(`${loc}: duplicate left_items label "${String(it.label)}"`);
      seen.add(norm);
      auditFormattedString(`${loc}.left_items[${String(it.id)}].label`, it.label, errors);
    }
  }
  if (Array.isArray(rawQ.right_options)) {
    const seen = new Set<string>();
    for (const it of rawQ.right_options as Array<Record<string, unknown>>) {
      const norm = String(it.label ?? '').replace(/\s+/g, '');
      if (seen.has(norm)) errors.push(`${loc}: duplicate right_options label "${String(it.label)}"`);
      seen.add(norm);
      auditFormattedString(`${loc}.right_options[${String(it.id)}].label`, it.label, errors);
    }
  }
  if (Array.isArray(rawQ.steps)) {
    for (const st of rawQ.steps as Array<Record<string, unknown>>) {
      auditFormattedString(`${loc}.steps[${String(st.id)}].label`, st.label, errors);
    }
  }
  if (Array.isArray(rawQ.correction_options)) {
    const seen = new Set<string>();
    for (const opt of rawQ.correction_options as Array<Record<string, unknown>>) {
      const norm = String(opt.label ?? '').replace(/\s+/g, '');
      if (seen.has(norm)) errors.push(`${loc}: duplicate correction_options label "${String(opt.label)}"`);
      seen.add(norm);
      auditFormattedString(`${loc}.correction_options[${String(opt.key)}].label`, opt.label, errors);
      auditFormattedString(`${loc}.correction_options[${String(opt.key)}].misconception`, opt.misconception, errors);
    }
  }
}

export function auditTopicLesson7Part(t: Topic, errors: string[], requireFull7Part = true): void {
  const sg = t.study_guide;
  if (!sg) {
    errors.push(`${t.id}: missing study_guide`);
    return;
  }
  auditFormattedString(`${t.id}.concept_plain`, sg.concept_plain, errors);
  auditFormattedString(`${t.id}.pitfall`, sg.pitfall, errors);
  auditFormattedString(`${t.id}.parent_tip`, sg.parent_tip, errors);
  if (sg.steps.length < 3) {
    errors.push(`${t.id}: study_guide.steps has ${sg.steps.length} step(s), need >= 3`);
  }
  sg.steps.forEach((s, i) => auditFormattedString(`${t.id}.steps[${i}]`, s, errors));

  if (!sg.worked_example) {
    errors.push(`${t.id}: missing study_guide.worked_example`);
  } else {
    auditFormattedString(`${t.id}.worked_example.problem`, sg.worked_example.problem, errors);
    auditFormattedString(`${t.id}.worked_example.answer`, sg.worked_example.answer, errors);
    sg.worked_example.walkthrough.forEach((w, i) =>
      auditFormattedString(`${t.id}.worked_example.walkthrough[${i}]`, w, errors),
    );
  }

  if (requireFull7Part) {
    if (!sg.core_rules || sg.core_rules.length < 2) {
      errors.push(`${t.id}: missing study_guide.core_rules (need 2-4 items)`);
    }
    if (!sg.mistake_contrast) {
      errors.push(`${t.id}: missing study_guide.mistake_contrast`);
    }
    if (!sg.quick_checks || sg.quick_checks.length < 1) {
      errors.push(`${t.id}: missing study_guide.quick_checks (need 1-3 items)`);
    }
  }

  (sg.core_rules ?? []).forEach((r, i) => auditFormattedString(`${t.id}.core_rules[${i}]`, r, errors));
  if (sg.mistake_contrast) {
    auditFormattedString(`${t.id}.mistake_contrast.wrong`, sg.mistake_contrast.wrong, errors);
    auditFormattedString(`${t.id}.mistake_contrast.correct`, sg.mistake_contrast.correct, errors);
    auditFormattedString(`${t.id}.mistake_contrast.analysis`, sg.mistake_contrast.analysis, errors);
  }
  (sg.quick_checks ?? []).forEach((qc, i) => {
    auditFormattedString(`${t.id}.quick_checks[${i}].question`, qc.question, errors);
    auditFormattedString(`${t.id}.quick_checks[${i}].answer`, qc.answer, errors);
  });
}

function checkDeepFields(
  loc: string,
  fields: Partial<QuestionDeepExplanation>,
  errors: string[],
): void {
  const st = fields.solving_tip?.trim() ?? '';
  const ex = fields.explanation?.trim() ?? '';
  const pf = fields.pitfall_summary?.trim() ?? '';
  const cu = fields.core_understanding?.trim() ?? '';
  const et = fields.extension_tip?.trim() ?? '';

  if (st.length < 18) {
    errors.push(`${loc}: solving_tip too short (${st.length} chars, need >= 18)`);
  }
  if (ex.length < 75) {
    errors.push(`${loc}: explanation too short (${ex.length} chars, need >= 75 for deep step-by-step)`);
  }
  if (!/(\n|①|②|第\s*1\s*步|第一步)/.test(ex)) {
    errors.push(`${loc}: explanation must contain explicit step markers (①/②, 第一步, or newlines)`);
  }
  if (pf.length < 18) {
    errors.push(`${loc}: pitfall_summary too short (${pf.length} chars, need >= 18)`);
  }
  if (cu.length < 18) {
    errors.push(`${loc}: core_understanding too short (${cu.length} chars, need >= 18)`);
  }
  if (et.length < 22) {
    errors.push(`${loc}: extension_tip too short (${et.length} chars, need >= 22)`);
  }
}

export function validateSliceExpansion(
  slice: SeedSliceExpansion,
  allBaseQuestions: Question[],
  options?: { requireNine?: boolean },
): { errors: string[]; warnings: string[] } {
  const errors: string[] = [];
  const warnings: string[] = [];

  const baseById = new Map<string, Question>();
  for (const q of allBaseQuestions) baseById.set(q.id, q);

  const hasAnyNine = slice.extraQuestions.some((q) => /\.9$/.test(q?.id ?? ''));
  const maxExtraIdx = options?.requireNine || hasAnyNine ? 9 : 8;

  const expectedBaseIds = new Set<string>();
  const requiredExtraIds = new Set<string>();
  const allowedExtraIds = new Set<string>();

  for (const topicId of slice.topicIds) {
    for (let i = 1; i <= 5; i++) {
      expectedBaseIds.add(`q.${topicId}.${i}`);
    }
    for (let i = 6; i <= maxExtraIdx; i++) {
      requiredExtraIds.add(`q.${topicId}.${i}`);
    }
    for (let i = 6; i <= 12; i++) {
      allowedExtraIds.add(`q.${topicId}.${i}`);
    }
  }

  for (const id of expectedBaseIds) {
    const baseQ = baseById.get(id);
    if (!baseQ) {
      errors.push(`Unknown base question ID expected: ${id}`);
      continue;
    }
    const enr = slice.enrichments[id];
    if (!enr) {
      errors.push(`Missing enrichment for base question: ${id}`);
      continue;
    }
    checkDeepFields(`enrichment[${id}]`, enr, errors);

    const merged = { ...baseQ, ...enr };
    const parsed = QuestionSchema.safeParse(merged);
    if (!parsed.success) {
      errors.push(`enrichment[${id}] schema error: ${parsed.error.issues.map((x) => x.message).join('; ')}`);
    }
    auditQuestionKatexAndOptions(`enrichment[${id}]`, merged as unknown as Record<string, unknown>, errors);
  }

  for (const key of Object.keys(slice.enrichments)) {
    if (!expectedBaseIds.has(key)) {
      errors.push(`Unexpected question ID in enrichments: ${key}`);
    }
  }

  const seenExtraIds = new Set<string>();
  const choiceKeys: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  let tfTrue = 0;
  let tfFalse = 0;

  for (const rawQ of slice.extraQuestions) {
    const qId = rawQ?.id ?? '(missing-id)';
    if (seenExtraIds.has(qId)) {
      errors.push(`Duplicate extra question ID: ${qId}`);
    }
    seenExtraIds.add(qId);

    if (!allowedExtraIds.has(qId)) {
      errors.push(`Unexpected or out-of-range extra question ID: ${qId}`);
    }

    const parsed = QuestionSchema.safeParse(rawQ);
    if (!parsed.success) {
      errors.push(
        `extra[${qId}] schema error: ${parsed.error.issues
          .map((i) => `${i.path.join('.')}: ${i.message}`)
          .join('; ')}`,
      );
      continue;
    }

    const q = parsed.data;
    if (q.role !== 'practice') {
      errors.push(`extra[${qId}] role must be "practice" (got "${q.role}")`);
    }
    // An unreviewed extra stays out of formal diagnosis (graph.ts drops unverified questions), so
    // it may sit in a reviewed topic as long as it says why it is still a draft.
    if (q.verify.status === 'unverified' && !q.verify.notes) {
      errors.push(`extra[${qId}] is unverified: add verify.notes saying what review is still missing`);
    }
    if (
      options?.requireNine &&
      qId.endsWith('.9') &&
      q.question_type !== 'match_pairs' &&
      q.question_type !== 'error_spot'
    ) {
      errors.push(`extra[${qId}] .9 expansion question must be "match_pairs" or "error_spot" (got "${q.question_type}")`);
    }

    const mathErr = verifyQuestionMath(q);
    if (mathErr) {
      errors.push(`extra[${qId}] math_check failed: ${mathErr}`);
    }

    if (
      q.math_check.kind === 'rational_eval' &&
      !/[+\-*/()]/.test(q.math_check.expression.trim().replace(/^-/, ''))
    ) {
      warnings.push(
        `extra[${qId}] rational_eval expression "${q.math_check.expression}" has no arithmetic operator; compute from problem numbers instead of repeating expected`,
      );
    }

    checkDeepFields(`extra[${qId}]`, q, errors);
    auditQuestionKatexAndOptions(`extra[${qId}]`, rawQ as unknown as Record<string, unknown>, errors);

    if (q.question_type === 'choice') {
      choiceKeys[q.correct_option] = (choiceKeys[q.correct_option] ?? 0) + 1;
      for (const opt of q.options) {
        if (opt.key !== q.correct_option && (!opt.misconception || opt.misconception.trim().length < 8)) {
          errors.push(
            `extra[${qId}] distractor option ${opt.key} must include a clear misconception (>= 8 chars)`,
          );
        }
      }
    } else if (q.question_type === 'error_spot') {
      for (const opt of q.correction_options) {
        if (opt.key !== q.correct_option && (!opt.misconception || opt.misconception.trim().length < 8)) {
          errors.push(
            `extra[${qId}] error_spot distractor ${opt.key} must include a clear misconception (>= 8 chars)`,
          );
        }
      }
    } else if (q.question_type === 'true_false') {
      if (q.correct_boolean) tfTrue += 1;
      else tfFalse += 1;
    }
  }

  for (const id of requiredExtraIds) {
    if (!seenExtraIds.has(id)) {
      errors.push(`Missing extra question: ${id}`);
    }
  }

  const choiceTotal = Object.values(choiceKeys).reduce((a, b) => a + b, 0);
  if (choiceTotal >= 8) {
    for (const [k, v] of Object.entries(choiceKeys)) {
      if (v / choiceTotal > 0.42) {
        warnings.push(
          `Choice answer key "${k}" is ${v}/${choiceTotal} (${Math.round((v / choiceTotal) * 100)}%) in ${slice.sliceId}; rebalance across A/B/C/D`,
        );
      }
    }
  }
  const tfTotal = tfTrue + tfFalse;
  if (tfTotal >= 4 && (tfTrue === 0 || tfFalse === 0)) {
    warnings.push(`true_false answers in ${slice.sliceId} are all one-sided (true=${tfTrue}, false=${tfFalse})`);
  }

  return { errors, warnings };
}

export function validateTopicPack(
  pack: SeedTopicPack,
  knownExternalTopics: Topic[],
): { errors: string[]; warnings: string[] } {
  const errors: string[] = [];
  const warnings: string[] = [];

  const topicMap = new Map<string, Topic>();
  for (const t of knownExternalTopics) topicMap.set(t.id, t);

  const packTopicIds = new Set<string>();
  for (const rawT of pack.topics) {
    const parsed = TopicSchema.safeParse(rawT);
    if (!parsed.success) {
      errors.push(
        `topic[${rawT?.id}] schema error: ${parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ')}`,
      );
      continue;
    }
    const t = parsed.data;
    if (packTopicIds.has(t.id) || topicMap.has(t.id)) {
      errors.push(`Duplicate topic ID: ${t.id}`);
    }
    packTopicIds.add(t.id);
    topicMap.set(t.id, t);
    auditTopicLesson7Part(t, errors, true);
  }

  for (const rawD of pack.dependencies) {
    const parsed = DependencySchema.safeParse(rawD);
    if (!parsed.success) {
      errors.push(
        `dep[${rawD?.from}->${rawD?.to}] schema error: ${parsed.error.issues.map((i) => i.message).join('; ')}`,
      );
      continue;
    }
    const d = parsed.data;
    const src = topicMap.get(d.from);
    const dst = topicMap.get(d.to);
    if (!src) errors.push(`dep[${d.from}->${d.to}]: unknown source topic "${d.from}"`);
    if (!dst) errors.push(`dep[${d.from}->${d.to}]: unknown target topic "${d.to}"`);
    if (src && dst) {
      if (src.subject !== dst.subject) {
        errors.push(`dep[${d.from}->${d.to}]: cross-subject edge (${src.subject} -> ${dst.subject})`);
      }
      if (src.grade > dst.grade) {
        errors.push(`dep[${d.from}->${d.to}]: GRADE_INVERSION (G${src.grade} > G${dst.grade})`);
      }
    }
    auditFormattedString(`dep[${d.from}->${d.to}].reason`, d.reason, errors);
  }

  // Each pack topic carries 9 questions by default; expanded topics may carry up to
  // MAX_QUESTIONS_PER_TOPIC, numbered contiguously (.10, .11, ... are extra practice).
  const MAX_QUESTIONS_PER_TOPIC = 12;
  const qCountByTopic = new Map<string, number>();
  for (const rawQ of pack.questions) {
    const m = /^q\.(.+)\.(\d+)$/.exec(rawQ?.id ?? '');
    if (m && packTopicIds.has(m[1]!)) {
      qCountByTopic.set(m[1]!, Math.max(qCountByTopic.get(m[1]!) ?? 0, Number(m[2])));
    }
  }
  const expectedQIds = new Set<string>();
  for (const tid of packTopicIds) {
    const n = Math.min(MAX_QUESTIONS_PER_TOPIC, Math.max(9, qCountByTopic.get(tid) ?? 9));
    for (let i = 1; i <= n; i++) expectedQIds.add(`q.${tid}.${i}`);
  }

  const seenQIds = new Set<string>();
  const qsByTopic = new Map<string, Question[]>();
  const choiceKeys: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };

  for (const rawQ of pack.questions) {
    const qId = rawQ?.id ?? '(missing-id)';
    if (seenQIds.has(qId)) errors.push(`Duplicate question ID: ${qId}`);
    seenQIds.add(qId);
    if (!expectedQIds.has(qId)) errors.push(`Unexpected question ID in pack: ${qId}`);

    const parsed = QuestionSchema.safeParse(rawQ);
    if (!parsed.success) {
      errors.push(
        `question[${qId}] schema error: ${parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ')}`,
      );
      continue;
    }
    const q = parsed.data;
    const suffix = Number(q.id.split('.').pop());
    const expectedRole = suffix === 1 ? 'primary' : suffix === 2 ? 'confirm' : 'practice';
    if (q.role !== expectedRole) {
      errors.push(`question[${qId}] expected role "${expectedRole}" (got "${q.role}")`);
    }
    // A whole pack may be an honest unverified draft (docs/review-and-feedback.md): its topics then
    // stay out of formal diagnosis. A confirmed topic may also carry unverified practice questions
    // (graph.ts drops them from diagnosis and retests); its primary/confirm must stay confirmed.
    const topicStatus = pack.topics.find((t) => t.id === q.topic_id)?.verify.status;
    if (q.verify.status === 'unverified' && topicStatus !== 'unverified') {
      if (q.role !== 'practice') {
        errors.push(`question[${qId}] is a ${q.role} question of a confirmed topic, so it must be confirmed too`);
      } else if (!q.verify.notes) {
        errors.push(`question[${qId}] is unverified: add verify.notes saying what review is still missing`);
      }
    }

    const mathErr = verifyQuestionMath(q);
    if (mathErr) errors.push(`question[${qId}] math_check failed: ${mathErr}`);

    if (
      q.math_check.kind === 'rational_eval' &&
      !/[+\-*/()]/.test(q.math_check.expression.trim().replace(/^-/, ''))
    ) {
      warnings.push(
        `question[${qId}] rational_eval expression "${q.math_check.expression}" has no arithmetic operator`,
      );
    }

    checkDeepFields(`question[${qId}]`, q, errors);
    auditQuestionKatexAndOptions(`question[${qId}]`, rawQ as unknown as Record<string, unknown>, errors);

    if (q.question_type === 'choice') {
      choiceKeys[q.correct_option] = (choiceKeys[q.correct_option] ?? 0) + 1;
      for (const opt of q.options) {
        if (opt.key !== q.correct_option && (!opt.misconception || opt.misconception.trim().length < 8)) {
          errors.push(`question[${qId}] distractor ${opt.key} needs misconception (>= 8 chars)`);
        }
      }
    } else if (q.question_type === 'error_spot') {
      for (const opt of q.correction_options) {
        if (opt.key !== q.correct_option && (!opt.misconception || opt.misconception.trim().length < 8)) {
          errors.push(`question[${qId}] error_spot distractor ${opt.key} needs misconception (>= 8 chars)`);
        }
      }
    }

    const list = qsByTopic.get(q.topic_id) ?? [];
    list.push(q);
    qsByTopic.set(q.topic_id, list);
  }

  for (const id of expectedQIds) {
    if (!seenQIds.has(id)) errors.push(`Missing required question: ${id}`);
  }

  for (const tid of packTopicIds) {
    const list = qsByTopic.get(tid) ?? [];
    const cnt: Record<string, number> = {};
    for (const q of list) cnt[q.question_type] = (cnt[q.question_type] ?? 0) + 1;
    const distinct = Object.keys(cnt).length;
    const open =
      (cnt.numeric_or_fraction ?? 0) +
      (cnt.fill_blank ?? 0) +
      (cnt.step_order ?? 0) +
      (cnt.match_pairs ?? 0) +
      (cnt.error_spot ?? 0);
    const maxChoice = Math.floor(list.length / 3);
    if (distinct < 5) errors.push(`${tid}: need >= 5 distinct question types in ${list.length}-question pack (got ${distinct})`);
    if ((cnt.choice ?? 0) > maxChoice) {
      errors.push(`${tid}: too many single-choice questions (${cnt.choice}, max ${maxChoice} of ${list.length})`);
    }
    if (open < 3) errors.push(`${tid}: need >= 3 open/interactive questions (got ${open})`);
    if (!cnt.match_pairs && !cnt.error_spot) {
      errors.push(`${tid}: pack topic must include at least one "match_pairs" or "error_spot" question`);
    }

    const sg = topicMap.get(tid)?.study_guide;
    if (sg?.worked_example) {
      const weProb = sg.worked_example.problem.trim();
      if (list.some((q) => q.prompt.trim() === weProb)) {
        errors.push(`${tid}: worked_example.problem duplicates one of the topic's questions`);
      }
    }
  }

  return { errors, warnings };
}

async function main() {
  const args = process.argv.slice(2);
  const requireNine = args.includes('--require-9');
  const lessonMode = args.includes('--lesson');
  const targetArg = args.find((a) => !a.startsWith('--'));

  if (!targetArg) {
    console.error(
      'Usage: pnpm exec tsx scripts/seed/validate-slice.ts [--require-9 | --lesson] <path-to-seed-file.ts>',
    );
    process.exit(1);
  }

  const absPath = path.resolve(process.cwd(), targetArg);
  const mod = (await import(pathToFileURL(absPath).href)) as Record<string, unknown>;

  if (lessonMode) {
    const topicArrays = Object.values(mod).filter(
      (v): v is Topic[] => Array.isArray(v) && v.length > 0 && typeof (v[0] as Topic)?.mastery === 'string',
    );
    const topics = topicArrays.flat();
    if (topics.length === 0) {
      console.error(`❌ No Topic[] export found in ${targetArg}`);
      process.exit(1);
    }
    const errors: string[] = [];
    for (const rawT of topics) {
      const parsed = TopicSchema.safeParse(rawT);
      if (!parsed.success) {
        errors.push(`${rawT?.id}: ${parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ')}`);
        continue;
      }
      auditTopicLesson7Part(parsed.data, errors, true);
    }
    console.log(`=== Lesson 7-Part Audit: ${path.basename(targetArg)} (${topics.length} topics) ===`);
    if (errors.length > 0) {
      for (const e of errors) console.error(`❌ ERROR: ${e}`);
      process.exit(1);
    }
    console.log(`✅ All ${topics.length} topics passed full 7-part lesson schema & KaTeX checks!`);
    return;
  }

  if (mod.TOPIC_PACK) {
    const pack = mod.TOPIC_PACK as SeedTopicPack;
    const externalTopics: Topic[] = [
      ...MATH_TOPICS_PART1,
      ...MATH_TOPICS_PART2,
      ...ENGLISH_TOPICS,
      ...PHYSICS_TOPICS,
    ];
    // Stubs for sibling packs being authored concurrently so isolated pack checks know their subject & grade
    const siblingStubs: Array<{ id: string; subject: Topic['subject']; grade: number; module?: Topic['module'] }> = [
      // Existing 14 pack topics
      { id: 'alg.mul-formulas-factor', subject: 'math', grade: 8 },
      { id: 'alg.rational-expr-eq', subject: 'math', grade: 8 },
      { id: 'alg.radicals-quadratic-eq', subject: 'math', grade: 9 },
      { id: 'func.inverse-quadratic', subject: 'math', grade: 9 },
      { id: 'geo.isosceles-pythagorean', subject: 'math', grade: 8 },
      { id: 'geo.similar-triangles', subject: 'math', grade: 9 },
      { id: 'eng.there-be-quantifiers', subject: 'english', grade: 5 },
      { id: 'eng.adj-adv-comparative', subject: 'english', grade: 8 },
      { id: 'eng.past-continuous-when-while', subject: 'english', grade: 8 },
      { id: 'eng.exclamative-and-conjunctions', subject: 'english', grade: 8 },
      { id: 'phy.work-power-mech', subject: 'physics', grade: 8 },
      { id: 'phy.lever-pulley-efficiency', subject: 'physics', grade: 8 },
      { id: 'phy.joules-law-heat', subject: 'physics', grade: 9 },
      { id: 'phy.household-safety', subject: 'physics', grade: 9 },
      // Stage 1: Math 22 new pack topics
      { id: 'num.int-ops-laws', subject: 'math', grade: 4 },
      { id: 'num.decimals-meaning-ops', subject: 'math', grade: 5 },
      { id: 'num.factors-primes', subject: 'math', grade: 5 },
      { id: 'num.letters-percent', subject: 'math', grade: 6 },
      { id: 'geo.rect-perim-area', subject: 'math', grade: 3 },
      { id: 'geo.perp-parallel-triangle4', subject: 'math', grade: 4 },
      { id: 'geo.trapezoid-circle-area', subject: 'math', grade: 6 },
      { id: 'geo.solids-cuboid-cylinder', subject: 'math', grade: 6 },
      { id: 'num.classic-models-chicken-tree', subject: 'math', grade: 5 },
      { id: 'stat.avg-bar-line-pie', subject: 'math', grade: 6 },
      { id: 'rat.sci-notation-real-roots', subject: 'math', grade: 7 },
      { id: 'eq.inequality-system', subject: 'math', grade: 7 },
      { id: 'geo.segments-angle-bisector', subject: 'math', grade: 7 },
      { id: 'geo.symmetry-perp-bisector', subject: 'math', grade: 8 },
      { id: 'alg.powers-poly-mul', subject: 'math', grade: 8 },
      { id: 'alg.quad-radicals-pure', subject: 'math', grade: 8 },
      { id: 'geo.polygon-parallelogram', subject: 'math', grade: 8 },
      { id: 'geo.rect-rhombus-square', subject: 'math', grade: 8 },
      { id: 'geo.circle-chord-tangent', subject: 'math', grade: 9 },
      { id: 'geo.trig-right-triangle', subject: 'math', grade: 9 },
      { id: 'alg.vieta-quad-modeling', subject: 'math', grade: 9 },
      { id: 'stat.data-analysis', subject: 'math', grade: 8 },
      { id: 'stat.probability', subject: 'math', grade: 9 },
      // Stage 2: English 16 new pack topics
      { id: 'eng.phonics-vowels-combos', subject: 'english', grade: 4 },
      { id: 'eng.articles-demonstratives', subject: 'english', grade: 5 },
      { id: 'eng.imperatives-and-rules', subject: 'english', grade: 4 },
      { id: 'eng.numbers-ordinals-possessive', subject: 'english', grade: 5 },
      { id: 'eng.prepositions-time-place', subject: 'english', grade: 5 },
      { id: 'eng.wh-family-questions', subject: 'english', grade: 7 },
      { id: 'eng.present-continuous', subject: 'english', grade: 6 },
      { id: 'eng.verb-patterns-starter', subject: 'english', grade: 7 },
      { id: 'eng.indefinite-pronouns', subject: 'english', grade: 8 },
      { id: 'eng.reflexive-pronouns', subject: 'english', grade: 8 },
      { id: 'eng.result-purpose-clauses', subject: 'english', grade: 8 },
      { id: 'eng.participle-adj-word-form', subject: 'english', grade: 8 },
      { id: 'eng.formal-it-structures', subject: 'english', grade: 9 },
      { id: 'eng.modals-inference-polite', subject: 'english', grade: 9 },
      { id: 'eng.subject-verb-agreement', subject: 'english', grade: 9 },
      { id: 'eng.used-to-habit-contrast', subject: 'english', grade: 9 },
      // Stage 3: Physics 14 new pack topics
      { id: 'phy.length-time-relativity', subject: 'physics', grade: 8 },
      { id: 'phy.sound-properties-control', subject: 'physics', grade: 8 },
      { id: 'phy.temp-melting-boiling', subject: 'physics', grade: 8 },
      { id: 'phy.phase-six-changes', subject: 'physics', grade: 8 },
      { id: 'phy.light-reflection-refraction', subject: 'physics', grade: 8 },
      { id: 'phy.convex-lens-eye', subject: 'physics', grade: 8 },
      { id: 'phy.force-synthesis-atm-fluid', subject: 'physics', grade: 8 },
      { id: 'phy.kinetic-potential-energy', subject: 'physics', grade: 8 },
      { id: 'phy.internal-energy-specific-heat', subject: 'physics', grade: 9 },
      { id: 'phy.heat-engine-efficiency', subject: 'physics', grade: 9 },
      { id: 'phy.charge-current-direction', subject: 'physics', grade: 9 },
      { id: 'phy.va-experiment-bulb-curve', subject: 'physics', grade: 9 },
      { id: 'phy.electromagnetism-motor-gen', subject: 'physics', grade: 9 },
      { id: 'phy.em-waves-nuclear-energy', subject: 'physics', grade: 9 },
      // Stage 4: P0+P1 curriculum gap closure (20 new topics)
      { id: 'num.add-sub-within-100', subject: 'math', grade: 1 },
      { id: 'num.mul-table-div-remainder', subject: 'math', grade: 2 },
      { id: 'num.multidigit-mul-div-1digit', subject: 'math', grade: 3 },
      { id: 'num.large-numbers-mul-2digit', subject: 'math', grade: 4 },
      { id: 'num.units-length-mass-time', subject: 'math', grade: 3 },
      { id: 'frac.intro-fractions-decimals', subject: 'math', grade: 3 },
      { id: 'geo.motion-sym-trans-rot', subject: 'math', grade: 5 },
      { id: 'geo.ordered-pairs-direction', subject: 'math', grade: 6 },
      { id: 'num.negative-numbers-intro', subject: 'math', grade: 6 },
      { id: 'frac.direct-inverse-proportion', subject: 'math', grade: 6 },
      { id: 'stat.survey-histogram', subject: 'math', grade: 7 },
      { id: 'func.general-concept-graph', subject: 'math', grade: 8 },
      { id: 'geo.rotation-central-symmetry', subject: 'math', grade: 9 },
      { id: 'geo.incircle-regular-polygon', subject: 'math', grade: 9 },
      { id: 'geo.projection-three-views', subject: 'math', grade: 9 },
      { id: 'eng.adverbs-freq-alt-questions', subject: 'english', grade: 7 },
      { id: 'eng.it-that-subject-clauses', subject: 'english', grade: 9 },
      { id: 'eng.sentence-types-synthesis', subject: 'english', grade: 9 },
      { id: 'phy.force-effects-spring-scale', subject: 'physics', grade: 8 },
      { id: 'phy.newton-first-law-inertia', subject: 'physics', grade: 8 },
      // Stage 5: Junior High Chemistry (16 topics, G9)
      { id: 'chem.changes-and-lab-basics', subject: 'chemistry', grade: 9, module: 'chem_matter_micro' },
      { id: 'chem.air-oxygen-properties', subject: 'chemistry', grade: 9, module: 'chem_elements_reactions' },
      { id: 'chem.oxygen-lab-preparation', subject: 'chemistry', grade: 9, module: 'chem_elements_reactions' },
      { id: 'chem.molecules-atoms-ions', subject: 'chemistry', grade: 9, module: 'chem_matter_micro' },
      { id: 'chem.elements-periodic-intro', subject: 'chemistry', grade: 9, module: 'chem_matter_micro' },
      { id: 'chem.water-purification-electrolysis', subject: 'chemistry', grade: 9, module: 'chem_elements_reactions' },
      { id: 'chem.valence-chemical-formulas', subject: 'chemistry', grade: 9, module: 'chem_matter_micro' },
      { id: 'chem.mass-conservation-equations', subject: 'chemistry', grade: 9, module: 'chem_elements_reactions' },
      { id: 'chem.carbon-oxides-co2-prep', subject: 'chemistry', grade: 9, module: 'chem_elements_reactions' },
      { id: 'chem.combustion-fuels-energy', subject: 'chemistry', grade: 9, module: 'chem_elements_reactions' },
      { id: 'chem.metals-activity-series', subject: 'chemistry', grade: 9, module: 'chem_metals_solutions' },
      { id: 'chem.iron-smelting-rust-protection', subject: 'chemistry', grade: 9, module: 'chem_metals_solutions' },
      { id: 'chem.solutions-solubility-percent', subject: 'chemistry', grade: 9, module: 'chem_metals_solutions' },
      { id: 'chem.acids-bases-neutralization', subject: 'chemistry', grade: 9, module: 'chem_acids_bases_society' },
      { id: 'chem.salts-metathesis-fertilizers', subject: 'chemistry', grade: 9, module: 'chem_acids_bases_society' },
      { id: 'chem.health-materials-sustainability', subject: 'chemistry', grade: 9, module: 'chem_acids_bases_society' },
      // Stage 5: Junior High Biology (18 topics, G7-G8)
      { id: 'bio.characteristics-microscope', subject: 'biology', grade: 7, module: 'bio_cells_diversity' },
      { id: 'bio.cell-structure-life', subject: 'biology', grade: 7, module: 'bio_cells_diversity' },
      { id: 'bio.cell-division-hierarchy', subject: 'biology', grade: 7, module: 'bio_cells_diversity' },
      { id: 'bio.algae-plants-groups', subject: 'biology', grade: 7, module: 'bio_cells_diversity' },
      { id: 'bio.invertebrates-vertebrates', subject: 'biology', grade: 7, module: 'bio_cells_diversity' },
      { id: 'bio.microbes-classification', subject: 'biology', grade: 7, module: 'bio_cells_diversity' },
      { id: 'bio.seed-growth-flowering', subject: 'biology', grade: 7, module: 'bio_plants_ecology' },
      { id: 'bio.transpiration-photosynthesis-respiration', subject: 'biology', grade: 7, module: 'bio_plants_ecology' },
      { id: 'bio.human-reproduction-nutrition', subject: 'biology', grade: 7, module: 'bio_human_health' },
      { id: 'bio.human-respiration-circulation', subject: 'biology', grade: 7, module: 'bio_human_health' },
      { id: 'bio.human-excretion-urinary', subject: 'biology', grade: 7, module: 'bio_human_health' },
      { id: 'bio.sensory-nervous-movement', subject: 'biology', grade: 8, module: 'bio_human_health' },
      { id: 'bio.hormones-infectious-immunity', subject: 'biology', grade: 8, module: 'bio_human_health' },
      { id: 'bio.ecosystem-foodchain-biosphere', subject: 'biology', grade: 8, module: 'bio_plants_ecology' },
      { id: 'bio.reproduction-asexual-sexual', subject: 'biology', grade: 8, module: 'bio_genetics_evolution' },
      { id: 'bio.genes-inheritance-mendel', subject: 'biology', grade: 8, module: 'bio_genetics_evolution' },
      { id: 'bio.origin-evolution-selection', subject: 'biology', grade: 8, module: 'bio_genetics_evolution' },
      { id: 'bio.biodiversity-conservation', subject: 'biology', grade: 8, module: 'bio_genetics_evolution' },
      // Stage 5: Junior High Geography (17 topics, G7-G8)
      { id: 'geog.earth-latlon-hemispheres', subject: 'geography', grade: 7, module: 'geo_earth_maps' },
      { id: 'geog.earth-motions-seasons', subject: 'geography', grade: 7, module: 'geo_earth_maps' },
      { id: 'geog.maps-contour-topography', subject: 'geography', grade: 7, module: 'geo_earth_maps' },
      { id: 'geog.continents-oceans-plates', subject: 'geography', grade: 7, module: 'geo_world_general' },
      { id: 'geog.weather-climate-types', subject: 'geography', grade: 7, module: 'geo_world_general' },
      { id: 'geog.population-culture-development', subject: 'geography', grade: 7, module: 'geo_world_general' },
      { id: 'geog.asia-environment-human', subject: 'geography', grade: 7, module: 'geo_world_regions' },
      { id: 'geog.neighbors-jp-sea-in-ru', subject: 'geography', grade: 7, module: 'geo_world_regions' },
      { id: 'geog.east-hemisphere-regions', subject: 'geography', grade: 7, module: 'geo_world_regions' },
      { id: 'geog.west-hemisphere-polar', subject: 'geography', grade: 7, module: 'geo_world_regions' },
      { id: 'geog.china-territory-population', subject: 'geography', grade: 8, module: 'geo_china' },
      { id: 'geog.china-terrain-climate-rivers', subject: 'geography', grade: 8, module: 'geo_china' },
      { id: 'geog.china-natural-resources', subject: 'geography', grade: 8, module: 'geo_china' },
      { id: 'geog.china-economy-beautiful', subject: 'geography', grade: 8, module: 'geo_china' },
      { id: 'geog.china-divide-north', subject: 'geography', grade: 8, module: 'geo_china' },
      { id: 'geog.china-south-delta-hmt', subject: 'geography', grade: 8, module: 'geo_china' },
      { id: 'geog.china-northwest-qinghai-tibet', subject: 'geography', grade: 8, module: 'geo_china' },
      // Stage 5: Junior High History (18 topics, G7-G9)
      { id: 'hist.prehistory-xia-shang-zhou', subject: 'history', grade: 7, module: 'hist_ancient_china' },
      { id: 'hist.qin-han-unification-silkroad', subject: 'history', grade: 7, module: 'hist_ancient_china' },
      { id: 'hist.three-kingdoms-ethnic-fusion', subject: 'history', grade: 7, module: 'hist_ancient_china' },
      { id: 'hist.sui-tang-prosperity-openness', subject: 'history', grade: 7, module: 'hist_ancient_china' },
      { id: 'hist.song-yuan-economy-tech', subject: 'history', grade: 7, module: 'hist_ancient_china' },
      { id: 'hist.ming-qing-consolidation', subject: 'history', grade: 7, module: 'hist_ancient_china' },
      { id: 'hist.opium-wars-early-modernization', subject: 'history', grade: 8, module: 'hist_modern_china' },
      { id: 'hist.xinhai-mayfourth-ccp-birth', subject: 'history', grade: 8, module: 'hist_modern_china' },
      { id: 'hist.united-front-jinggangshan-longmarch', subject: 'history', grade: 8, module: 'hist_modern_china' },
      { id: 'hist.anti-japanese-liberation-wars', subject: 'history', grade: 8, module: 'hist_modern_china' },
      { id: 'hist.prc-founding-socialist-system', subject: 'history', grade: 8, module: 'hist_contemporary_china' },
      { id: 'hist.reform-opening-socialism-road', subject: 'history', grade: 8, module: 'hist_contemporary_china' },
      { id: 'hist.new-era-national-rejuvenation', subject: 'history', grade: 8, module: 'hist_contemporary_china' },
      { id: 'hist.world-ancient-medieval', subject: 'history', grade: 9, module: 'hist_world' },
      { id: 'hist.renaissance-bourgeois-revolutions', subject: 'history', grade: 9, module: 'hist_world' },
      { id: 'hist.industrial-rev-capitalism-expansion', subject: 'history', grade: 9, module: 'hist_world' },
      { id: 'hist.world-wars-interwar-order', subject: 'history', grade: 9, module: 'hist_world' },
      { id: 'hist.cold-war-multipolar-modern', subject: 'history', grade: 9, module: 'hist_world' },
    ];
    const packIds = new Set(pack.topics.map((t) => t.id));
    const stubTopics: Topic[] = siblingStubs
      .filter((s) => !packIds.has(s.id) && !externalTopics.some((t) => t.id === s.id))
      .map((s) => ({
        id: s.id,
        subject: s.subject,
        name: s.id,
        grade: s.grade,
        stage: s.grade <= 6 ? '小学' : '初中',
        module:
          s.module ??
          (s.subject === 'math'
            ? 'quad_func_alg'
            : s.subject === 'english'
              ? 'eng_foundation'
              : 'phy_mechanics'),
        standard: 'stub standard',
        curriculum_ref: "物理课标（2022）电磁学与能量：知道电磁波及其传播速度，了解电磁波的应用；知道核能等能源的分类与可持续发展（人教版（2024）九年级全一册第二十一章《电磁波及其应用》与第二十二章《能源与可持续发展》第1、2节）",
        mastery: 'stub mastery',
        verify: { status: 'unverified' },
      }));
    const { errors, warnings } = validateTopicPack(pack, [...externalTopics, ...stubTopics]);
    console.log(`=== Topic Pack Audit: ${pack.packId} ===`);
    console.log(
      `Topics: ${pack.topics.length} | Edges: ${pack.dependencies.length} | Questions: ${pack.questions.length}`,
    );
    for (const w of warnings) console.warn(`⚠️ WARN: ${w}`);
    if (errors.length > 0) {
      for (const e of errors) console.error(`❌ ERROR: ${e}`);
      process.exit(1);
    }
    console.log(`✅ Topic pack ${pack.packId} passed all 7-part lesson, DAG grade, math, and 8-type checks!`);
    return;
  }

  if (!mod.SLICE_EXPANSION) {
    console.error(`❌ ${targetArg} does not export SLICE_EXPANSION or TOPIC_PACK`);
    process.exit(1);
  }

  const slice = mod.SLICE_EXPANSION as SeedSliceExpansion;
  const allBase = [
    ...MATH_QUESTIONS_PART1,
    ...MATH_QUESTIONS_PART2,
    ...ENGLISH_QUESTIONS,
    ...PHYSICS_QUESTIONS,
  ];

  const { errors, warnings } = validateSliceExpansion(slice, allBase, { requireNine });

  console.log(`=== Slice Audit: ${slice.sliceId} ===`);
  console.log(
    `Topics: ${slice.topicIds.length} | Enrichments: ${Object.keys(slice.enrichments).length} | Extra Questions: ${slice.extraQuestions.length}`,
  );

  for (const w of warnings) {
    console.warn(`⚠️ WARN: ${w}`);
  }
  if (errors.length > 0) {
    for (const e of errors) {
      console.error(`❌ ERROR: ${e}`);
    }
    process.exit(1);
  }

  console.log(`✅ Slice ${slice.sliceId} passed all schema, math, KaTeX, and deep-explanation checks!`);
}

const isDirectRun =
  Boolean(process.argv[1]) &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isDirectRun) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
