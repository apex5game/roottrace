import { z } from 'zod';
import {
  ManifestSchema,
  TopicSchema,
  DependencySchema,
  QuestionSchema,
  type Question,
  type MathCheck,
  type VerifyStatus,
  type SubjectId,
} from './index.ts';
import {
  addRational,
  compareRational,
  equalsRational,
  evaluateRationalExpr,
  formatRational,
  makeRational,
  mulRational,
  parseStudentRational,
  type Rational,
} from './rational.ts';

export interface ValidationIssue {
  code:
    | 'SCHEMA_ERROR'
    | 'DUPLICATE_ID'
    | 'DANGLING_EDGE'
    | 'CROSS_SUBJECT_EDGE'
    | 'SELF_LOOP'
    | 'DUPLICATE_EDGE'
    | 'GRAPH_CYCLE'
    | 'ORPHAN_NODE'
    | 'GRADE_INVERSION'
    | 'MISSING_QUESTIONS'
    | 'CHOICE_OPTION_ERROR'
    | 'MATH_CHECK_FAILED';
  severity: 'error' | 'warning';
  location: string;
  message: string;
}

export interface StatusBreakdown {
  unverified: number;
  blind_solved: number;
  teacher_signed: number;
  total: number;
}

export interface DatasetStats {
  topics: StatusBreakdown;
  dependencies: StatusBreakdown;
  questions: StatusBreakdown;
  bySubject: Record<SubjectId, { topics: number; questions: number }>;
  byQuestionType: Record<string, number>;
  hardEdges: number;
  softEdges: number;
  maxHardChainDepth: number;
}

export interface DatasetValidationResult {
  valid: boolean;
  issues: ValidationIssue[];
  stats: DatasetStats;
}

function emptyBreakdown(): StatusBreakdown {
  return { unverified: 0, blind_solved: 0, teacher_signed: 0, total: 0 };
}

function countStatuses<T extends { verify: { status: VerifyStatus } }>(
  items: readonly T[],
): StatusBreakdown {
  const b = emptyBreakdown();
  for (const item of items) {
    b[item.verify.status] += 1;
    b.total += 1;
  }
  return b;
}

/**
 * Execute programmatic math/structural check and cross-verify against the question's answer.
 */
export function verifyQuestionMath(question: Question): string | null {
  const mc: MathCheck = question.math_check;
  let computedPrimaryValue: Rational | null = null;

  try {
    switch (mc.kind) {
      case 'rational_eval': {
        const actual = evaluateRationalExpr(mc.expression);
        const parsedExpected = parseStudentRational(mc.expected);
        if (!parsedExpected) {
          return `Invalid expected rational "${mc.expected}"`;
        }
        if (!equalsRational(actual, parsedExpected.value)) {
          return `Expression "${mc.expression}" evaluated to ${formatRational(actual)}, expected ${formatRational(parsedExpected.value)}`;
        }
        computedPrimaryValue = parsedExpected.value;
        break;
      }
      case 'linear_root': {
        const parsedRoot = parseStudentRational(mc.root);
        if (!parsedRoot) {
          return `Invalid root "${mc.root}"`;
        }
        const lhsAtRoot = evaluateRationalExpr(mc.lhs, { x: parsedRoot.value });
        const rhsAtRoot = evaluateRationalExpr(mc.rhs, { x: parsedRoot.value });
        if (!equalsRational(lhsAtRoot, rhsAtRoot)) {
          return `Root x=${mc.root} fails equation: LHS=${formatRational(lhsAtRoot)}, RHS=${formatRational(rhsAtRoot)}`;
        }
        const shifted = addRational(parsedRoot.value, makeRational(1n, 1n));
        const lhsShifted = evaluateRationalExpr(mc.lhs, { x: shifted });
        const rhsShifted = evaluateRationalExpr(mc.rhs, { x: shifted });
        if (equalsRational(lhsShifted, rhsShifted)) {
          return `Degenerate identity equation: x=${formatRational(shifted)} also satisfies LHS=RHS`;
        }
        computedPrimaryValue = parsedRoot.value;
        break;
      }
      case 'linear_func_eval': {
        const k = evaluateRationalExpr(mc.slope);
        const b = evaluateRationalExpr(mc.intercept);
        for (const pt of mc.checks) {
          const xVal = evaluateRationalExpr(pt.x);
          const expectedY = evaluateRationalExpr(pt.y);
          const actualY = addRational(mulRational(k, xVal), b);
          if (!equalsRational(actualY, expectedY)) {
            return `Linear function y=(${mc.slope})x+(${mc.intercept}) at x=${pt.x} gives y=${formatRational(actualY)}, expected ${formatRational(expectedY)}`;
          }
        }
        break;
      }
      case 'order_compare': {
        const leftVal = evaluateRationalExpr(mc.left);
        const rightVal = evaluateRationalExpr(mc.right);
        const cmp = compareRational(leftVal, rightVal);
        const ok =
          (mc.op === '<' && cmp === -1) ||
          (mc.op === '>' && cmp === 1) ||
          (mc.op === '=' && cmp === 0);
        if (!ok) {
          return `Order comparison failed: (${mc.left} = ${formatRational(leftVal)}) is NOT ${mc.op} (${mc.right} = ${formatRational(rightVal)})`;
        }
        break;
      }
      case 'rule_verified': {
        if (!mc.rule_note.trim()) {
          return 'Empty rule_note in rule_verified check';
        }
        break;
      }
    }
  } catch (err) {
    return err instanceof Error ? err.message : String(err);
  }

  // Cross-check answer fields by question_type
  switch (question.question_type) {
    case 'numeric_or_fraction': {
      const parsedCorrect = parseStudentRational(question.correct_value);
      if (!parsedCorrect) {
        return `correct_value "${question.correct_value}" is not a valid integer, fraction, or decimal`;
      }
      if ((question.require_simplified ?? true) && !parsedCorrect.isCanonicalSimplified) {
        return `correct_value "${question.correct_value}" must be in canonical simplified form (${formatRational(parsedCorrect.value)})`;
      }
      if (computedPrimaryValue && !equalsRational(parsedCorrect.value, computedPrimaryValue)) {
        return `correct_value "${question.correct_value}" mismatches math_check result ${formatRational(computedPrimaryValue)}`;
      }
      break;
    }
    case 'choice': {
      const keys = new Set<string>();
      for (const opt of question.options) {
        if (keys.has(opt.key)) return `Duplicate option key "${opt.key}"`;
        keys.add(opt.key);
      }
      const winning = question.options.find((o) => o.key === question.correct_option);
      if (!winning) {
        return `correct_option "${question.correct_option}" does not exist in options`;
      }
      if (winning.math_value !== undefined && computedPrimaryValue !== null) {
        const parsedWin = parseStudentRational(winning.math_value);
        if (!parsedWin || !equalsRational(parsedWin.value, computedPrimaryValue)) {
          return `Winning option ${winning.key} math_value "${winning.math_value}" mismatches math_check result ${formatRational(computedPrimaryValue)}`;
        }
        for (const opt of question.options) {
          if (opt.key !== winning.key && opt.math_value !== undefined) {
            const parsedDist = parseStudentRational(opt.math_value);
            if (parsedDist && equalsRational(parsedDist.value, computedPrimaryValue)) {
              return `Distractor option ${opt.key} ("${opt.math_value}") is mathematically equivalent to correct option ${winning.key}`;
            }
          }
        }
      }
      break;
    }
    case 'multi_choice': {
      const keys = new Set<string>();
      for (const opt of question.options) {
        if (keys.has(opt.key)) return `Duplicate option key "${opt.key}"`;
        keys.add(opt.key);
      }
      const correctSet = new Set(question.correct_options);
      if (correctSet.size !== question.correct_options.length) {
        return `Duplicate keys inside correct_options`;
      }
      for (const ck of question.correct_options) {
        if (!keys.has(ck)) return `correct_options key "${ck}" missing in options`;
      }
      break;
    }
    case 'fill_blank': {
      if (question.accepted_answers.some((a) => !a.trim())) {
        return `accepted_answers cannot contain blank strings`;
      }
      break;
    }
    case 'true_false': {
      // Validated by schema
      break;
    }
    case 'step_order': {
      const itemIds = question.items.map((it) => it.id);
      const itemIdSet = new Set(itemIds);
      if (itemIdSet.size !== itemIds.length) {
        return `Duplicate item IDs in step_order items`;
      }
      if (question.correct_order.length !== itemIds.length) {
        return `correct_order length (${question.correct_order.length}) must equal items length (${itemIds.length})`;
      }
      const orderSet = new Set(question.correct_order);
      if (orderSet.size !== itemIds.length || question.correct_order.some((id) => !itemIdSet.has(id))) {
        return `correct_order must be an exact permutation of items IDs`;
      }
      // Items are rendered in authored order (no runtime shuffle), so they must start scrambled.
      if (itemIds.every((id, idx) => id === question.correct_order[idx])) {
        return `step_order items are already listed in the correct order; author them scrambled`;
      }
      break;
    }
    case 'match_pairs': {
      const leftIds = question.left_items.map((it) => it.id);
      const rightIds = question.right_options.map((it) => it.id);
      if (new Set(leftIds).size !== leftIds.length) {
        return `Duplicate IDs in match_pairs left_items`;
      }
      if (new Set(rightIds).size !== rightIds.length) {
        return `Duplicate IDs in match_pairs right_options`;
      }
      if (question.right_options.length < question.left_items.length) {
        return `match_pairs right_options length (${question.right_options.length}) must be >= left_items length (${question.left_items.length})`;
      }
      if (question.correct_pairs.length !== leftIds.length) {
        return `match_pairs correct_pairs length (${question.correct_pairs.length}) must equal left_items length (${leftIds.length})`;
      }
      const leftSet = new Set(leftIds);
      const rightSet = new Set(rightIds);
      const pairedLeft = new Set<string>();
      const pairedRight = new Set<string>();
      const pairMap = new Map<string, string>();
      for (const p of question.correct_pairs) {
        if (!leftSet.has(p.left_id)) {
          return `correct_pairs references unknown left_id "${p.left_id}"`;
        }
        if (!rightSet.has(p.right_id)) {
          return `correct_pairs references unknown right_id "${p.right_id}"`;
        }
        if (pairedLeft.has(p.left_id)) {
          return `Duplicate left_id "${p.left_id}" in correct_pairs`;
        }
        if (pairedRight.has(p.right_id)) {
          return `Duplicate right_id "${p.right_id}" in correct_pairs (must be 1-to-1 injective)`;
        }
        pairedLeft.add(p.left_id);
        pairedRight.add(p.right_id);
        pairMap.set(p.left_id, p.right_id);
      }
      // Anti-pattern-guess check: right_options must not be listed in direct row-by-row answer order.
      if (leftIds.every((lid, idx) => pairMap.get(lid) === rightIds[idx])) {
        return `match_pairs right_options are already aligned 1-to-1 with left_items; scramble right_options order`;
      }
      break;
    }
    case 'error_spot': {
      const stepIds = question.steps.map((s) => s.id);
      if (new Set(stepIds).size !== stepIds.length) {
        return `Duplicate step IDs in error_spot steps`;
      }
      if (!stepIds.includes(question.error_step_id)) {
        return `error_step_id "${question.error_step_id}" does not exist in error_spot steps`;
      }
      const keys = new Set<string>();
      for (const opt of question.correction_options) {
        if (keys.has(opt.key)) return `Duplicate correction_options key "${opt.key}"`;
        keys.add(opt.key);
      }
      const winning = question.correction_options.find((o) => o.key === question.correct_option);
      if (!winning) {
        return `correct_option "${question.correct_option}" does not exist in correction_options`;
      }
      if (winning.math_value !== undefined && computedPrimaryValue !== null) {
        const parsedWin = parseStudentRational(winning.math_value);
        if (!parsedWin || !equalsRational(parsedWin.value, computedPrimaryValue)) {
          return `Winning correction_option ${winning.key} math_value "${winning.math_value}" mismatches math_check result ${formatRational(computedPrimaryValue)}`;
        }
        for (const opt of question.correction_options) {
          if (opt.key !== winning.key && opt.math_value !== undefined) {
            const parsedDist = parseStudentRational(opt.math_value);
            if (parsedDist && equalsRational(parsedDist.value, computedPrimaryValue)) {
              return `Distractor correction_option ${opt.key} ("${opt.math_value}") is mathematically equivalent to correct option ${winning.key}`;
            }
          }
        }
      }
      break;
    }
  }

  return null;
}

/**
 * Full structural, graph-theoretic, and mathematical validator for RootTrace datasets.
 */
export function validateRawDataset(raw: {
  manifest: unknown;
  topics: unknown;
  dependencies: unknown;
  questions: unknown;
}): DatasetValidationResult {
  const issues: ValidationIssue[] = [];

  const manifestParsed = ManifestSchema.safeParse(raw.manifest);
  if (!manifestParsed.success) {
    for (const issue of manifestParsed.error.issues) {
      issues.push({
        code: 'SCHEMA_ERROR',
        severity: 'error',
        location: `manifest.${issue.path.join('.')}`,
        message: issue.message,
      });
    }
  }

  const topicsParsed = z.array(TopicSchema).safeParse(raw.topics);
  if (!topicsParsed.success) {
    for (const issue of topicsParsed.error.issues) {
      issues.push({
        code: 'SCHEMA_ERROR',
        severity: 'error',
        location: `topics[${issue.path.join('.')}]`,
        message: issue.message,
      });
    }
  }

  const depsParsed = z.array(DependencySchema).safeParse(raw.dependencies);
  if (!depsParsed.success) {
    for (const issue of depsParsed.error.issues) {
      issues.push({
        code: 'SCHEMA_ERROR',
        severity: 'error',
        location: `dependencies[${issue.path.join('.')}]`,
        message: issue.message,
      });
    }
  }

  const questionsParsed = z.array(QuestionSchema).safeParse(raw.questions);
  if (!questionsParsed.success) {
    for (const issue of questionsParsed.error.issues) {
      issues.push({
        code: 'SCHEMA_ERROR',
        severity: 'error',
        location: `questions[${issue.path.join('.')}]`,
        message: issue.message,
      });
    }
  }

  const topics = topicsParsed.success ? topicsParsed.data : [];
  const dependencies = depsParsed.success ? depsParsed.data : [];
  const questions = questionsParsed.success ? questionsParsed.data : [];

  const bySubject: Record<SubjectId, { topics: number; questions: number }> = {
    math: { topics: 0, questions: 0 },
    english: { topics: 0, questions: 0 },
    physics: { topics: 0, questions: 0 },
    chemistry: { topics: 0, questions: 0 },
    biology: { topics: 0, questions: 0 },
    geography: { topics: 0, questions: 0 },
    history: { topics: 0, questions: 0 },
  };
  const byQuestionType: Record<string, number> = {};

  // 1. Topic ID uniqueness
  const topicMap = new Map<string, (typeof topics)[number]>();
  for (const t of topics) {
    if (topicMap.has(t.id)) {
      issues.push({
        code: 'DUPLICATE_ID',
        severity: 'error',
        location: `topics:${t.id}`,
        message: `Duplicate topic ID "${t.id}"`,
      });
    }
    topicMap.set(t.id, t);
    bySubject[t.subject].topics += 1;
  }

  // 2. Edge endpoints, self-loops, duplicates, grade direction
  const edgeKeys = new Set<string>();
  const adjAll = new Map<string, string[]>();
  const adjHard = new Map<string, string[]>();
  const degreeCount = new Map<string, number>();
  for (const t of topics) {
    adjAll.set(t.id, []);
    adjHard.set(t.id, []);
    degreeCount.set(t.id, 0);
  }

  for (const dep of dependencies) {
    const key = `${dep.from}->${dep.to}`;
    if (dep.from === dep.to) {
      issues.push({
        code: 'SELF_LOOP',
        severity: 'error',
        location: `dependencies:${key}`,
        message: `Self-loop edge is forbidden: "${dep.from}"`,
      });
    }
    if (edgeKeys.has(key)) {
      issues.push({
        code: 'DUPLICATE_EDGE',
        severity: 'error',
        location: `dependencies:${key}`,
        message: `Duplicate dependency edge "${key}"`,
      });
    }
    edgeKeys.add(key);

    const src = topicMap.get(dep.from);
    const dst = topicMap.get(dep.to);
    if (!src) {
      issues.push({
        code: 'DANGLING_EDGE',
        severity: 'error',
        location: `dependencies:${key}`,
        message: `Source prerequisite topic "${dep.from}" does not exist in topics.json`,
      });
    }
    if (!dst) {
      issues.push({
        code: 'DANGLING_EDGE',
        severity: 'error',
        location: `dependencies:${key}`,
        message: `Target topic "${dep.to}" does not exist in topics.json`,
      });
    }

    if (src && dst) {
      if (src.subject !== dst.subject) {
        issues.push({
          code: 'CROSS_SUBJECT_EDGE',
          severity: 'error',
          location: `dependencies:${key}`,
          message: `Cross-subject edge (${src.subject} -> ${dst.subject}) is not allowed inside single-subject DAGs`,
        });
      }
      adjAll.get(src.id)?.push(dst.id);
      if (dep.strength === 'hard') {
        adjHard.get(src.id)?.push(dst.id);
      }
      degreeCount.set(src.id, (degreeCount.get(src.id) ?? 0) + 1);
      degreeCount.set(dst.id, (degreeCount.get(dst.id) ?? 0) + 1);

      if (src.grade > dst.grade) {
        issues.push({
          code: 'GRADE_INVERSION',
          severity: 'warning',
          location: `dependencies:${key}`,
          message: `Prerequisite "${src.id}" (Grade ${src.grade}) has higher grade than target "${dst.id}" (Grade ${dst.grade})`,
        });
      }
    }
  }

  // 3. Orphan node check
  if (topics.length > 1) {
    for (const t of topics) {
      if ((degreeCount.get(t.id) ?? 0) === 0) {
        issues.push({
          code: 'ORPHAN_NODE',
          severity: 'error',
          location: `topics:${t.id}`,
          message: `Topic "${t.id}" (${t.name}) is an isolated orphan node with zero prerequisite or dependent edges`,
        });
      }
    }
  }

  // 4. Directed cycle detection (3-color DFS across ALL edges)
  const color = new Map<string, 0 | 1 | 2>();
  const parent = new Map<string, string>();
  let hasCycle = false;

  function dfsCycle(u: string): void {
    color.set(u, 1);
    for (const v of adjAll.get(u) ?? []) {
      const c = color.get(v) ?? 0;
      if (c === 1) {
        hasCycle = true;
        const cyclePath = [v];
        let cur: string | undefined = u;
        while (cur && cur !== v) {
          cyclePath.push(cur);
          cur = parent.get(cur);
        }
        cyclePath.push(v);
        cyclePath.reverse();
        issues.push({
          code: 'GRAPH_CYCLE',
          severity: 'error',
          location: `dependencies:${u}->${v}`,
          message: `Prerequisite cycle detected: ${cyclePath.join(' -> ')}`,
        });
      } else if (c === 0) {
        parent.set(v, u);
        dfsCycle(v);
      }
    }
    color.set(u, 2);
  }

  for (const t of topics) {
    if ((color.get(t.id) ?? 0) === 0) {
      dfsCycle(t.id);
    }
  }

  let maxHardChainDepth = 0;
  if (!hasCycle) {
    const memo = new Map<string, number>();
    const longestFrom = (u: string): number => {
      const cached = memo.get(u);
      if (cached !== undefined) return cached;
      let best = 1;
      for (const v of adjHard.get(u) ?? []) {
        best = Math.max(best, 1 + longestFrom(v));
      }
      memo.set(u, best);
      return best;
    };
    for (const t of topics) {
      maxHardChainDepth = Math.max(maxHardChainDepth, longestFrom(t.id));
    }
  }

  // 5. Question validation
  const questionIds = new Set<string>();
  const questionsByTopic = new Map<string, Question[]>();

  for (const q of questions) {
    if (questionIds.has(q.id)) {
      issues.push({
        code: 'DUPLICATE_ID',
        severity: 'error',
        location: `questions:${q.id}`,
        message: `Duplicate question ID "${q.id}"`,
      });
    }
    questionIds.add(q.id);
    byQuestionType[q.question_type] = (byQuestionType[q.question_type] ?? 0) + 1;

    const ownerTopic = topicMap.get(q.topic_id);
    if (!ownerTopic) {
      issues.push({
        code: 'DANGLING_EDGE',
        severity: 'error',
        location: `questions:${q.id}`,
        message: `Question "${q.id}" references non-existent topic "${q.topic_id}"`,
      });
    } else {
      bySubject[ownerTopic.subject].questions += 1;
      const arr = questionsByTopic.get(q.topic_id) ?? [];
      arr.push(q);
      questionsByTopic.set(q.topic_id, arr);
    }

    const mathErr = verifyQuestionMath(q);
    if (mathErr) {
      issues.push({
        code: 'MATH_CHECK_FAILED',
        severity: 'error',
        location: `questions:${q.id}`,
        message: `Programmatic check failed: ${mathErr}`,
      });
    }
  }

  // Every verified topic must have at least 1 primary + 1 confirm verified question
  for (const t of topics) {
    if (t.verify.status !== 'unverified') {
      const qs = (questionsByTopic.get(t.id) ?? []).filter(
        (q) => q.verify.status !== 'unverified',
      );
      const hasPrimary = qs.some((q) => q.role === 'primary');
      const hasConfirm = qs.some((q) => q.role === 'confirm');
      if (!hasPrimary || !hasConfirm) {
        issues.push({
          code: 'MISSING_QUESTIONS',
          severity: 'error',
          location: `topics:${t.id}`,
          message: `Verified topic "${t.id}" (${t.name}) must have both a verified "primary" and "confirm" diagnostic question (found ${qs.length})`,
        });
      }
    }
  }

  const hardEdges = dependencies.filter((d) => d.strength === 'hard').length;
  const softEdges = dependencies.filter((d) => d.strength === 'soft').length;
  const hasError = issues.some((i) => i.severity === 'error');

  return {
    valid: !hasError,
    issues,
    stats: {
      topics: countStatuses(topics),
      dependencies: countStatuses(dependencies),
      questions: countStatuses(questions),
      bySubject,
      byQuestionType,
      hardEdges,
      softEdges,
      maxHardChainDepth,
    },
  };
}
