import { describe, expect, it } from 'vitest';
import {
  evaluateRationalExpr,
  formatRational,
  parseStudentRational,
  validateRawDataset,
  verifyQuestionMath,
  type ErrorSpotQuestion,
  type MatchPairsQuestion,
  type StepOrderQuestion,
} from '../src/schema/index.ts';

const baseManifest = {
  dataset_id: 'roottrace-test',
  data_version: '0.1.0',
  updated_at: '2026-12-05',
  license: 'CC-BY-4.0' as const,
  chain_name: '测试链路',
  description: '用于单元测试的数据集定义',
};

const sampleTopics = [
  {
    id: 'frac.common-denominator',
    name: '通分',
    grade: 5,
    stage: '小学',
    module: 'fraction',
    standard: '能比较异分母分数大小，会通分',
    curriculum_ref: '课标第三学段（5-6年级）数与运算',
    mastery: '独立完成异分母通分并比较大小',
    verify: {
      status: 'blind_solved',
      reviewer: 'Test Reviewer',
      date: '2026-12-05',
    },
  },
  {
    id: 'frac.add-sub-unlike',
    name: '异分母分数加减法',
    grade: 5,
    stage: '小学',
    module: 'fraction',
    standard: '能进行简单的异分母分数加减运算',
    curriculum_ref: '课标第三学段（5-6年级）数与运算',
    mastery: '独立完成异分母分数加减并化为最简分数',
    verify: {
      status: 'teacher_signed',
      reviewer: '张老师（五年级数学）',
      date: '2026-12-05',
    },
  },
];

const sampleQuestions = [
  {
    id: 'q.frac.common-denominator.1',
    topic_id: 'frac.common-denominator',
    role: 'primary',
    question_type: 'choice',
    prompt: '比较 $\\frac{2}{3}$ 与 $\\frac{3}{5}$ 的大小，通分后较大的数是？',
    options: [
      { key: 'A', label: '$\\frac{2}{3}$', math_value: '2/3' },
      { key: 'B', label: '$\\frac{3}{5}$', math_value: '3/5', misconception: '误以为分母越大分数越大' },
      { key: 'C', label: '一样大', misconception: '误按分子分母差相等判断相等' },
      { key: 'D', label: '无法比较' },
    ],
    correct_option: 'A',
    explanation: '通分为 10/15 与 9/15，故 2/3 > 3/5。',
    math_check: {
      kind: 'order_compare',
      left: '2/3',
      op: '>',
      right: '3/5',
    },
    verify: { status: 'blind_solved', reviewer: 'Test Reviewer', date: '2026-12-05' },
  },
  {
    id: 'q.frac.common-denominator.2',
    topic_id: 'frac.common-denominator',
    role: 'confirm',
    question_type: 'numeric_or_fraction',
    prompt: '将 $\\frac{3}{4}$ 化为分母是 $12$ 的分数，分子是多少？',
    correct_value: '9',
    explanation: '分母 4 乘 3 得 12，分子 3 乘 3 得 9。',
    math_check: {
      kind: 'rational_eval',
      expression: '3 * (12 / 4)',
      expected: '9',
    },
    verify: { status: 'blind_solved', reviewer: 'Test Reviewer', date: '2026-12-05' },
  },
  {
    id: 'q.frac.add-sub-unlike.1',
    topic_id: 'frac.add-sub-unlike',
    role: 'primary',
    question_type: 'choice',
    prompt: '计算 $\\frac{1}{2} + \\frac{1}{3}$ 的结果是？',
    options: [
      { key: 'A', label: '$\\frac{2}{5}$', math_value: '2/5', misconception: '分子加分子、分母加分母' },
      { key: 'B', label: '$\\frac{5}{6}$', math_value: '5/6' },
      { key: 'C', label: '$\\frac{1}{6}$', math_value: '1/6', misconception: '误作乘法计算' },
      { key: 'D', label: '$\\frac{2}{6}$', math_value: '2/6', misconception: '通分时只变了分母未乘分子' },
    ],
    correct_option: 'B',
    explanation: '通分为 3/6 + 2/6 = 5/6。',
    math_check: {
      kind: 'rational_eval',
      expression: '(1/2) + (1/3)',
      expected: '5/6',
    },
    verify: { status: 'teacher_signed', reviewer: '张老师（五年级数学）', date: '2026-12-05' },
  },
  {
    id: 'q.frac.add-sub-unlike.2',
    topic_id: 'frac.add-sub-unlike',
    role: 'confirm',
    question_type: 'numeric_or_fraction',
    prompt: '计算 $\\frac{3}{4} - \\frac{1}{6}$，结果写成最简分数：',
    correct_value: '7/12',
    explanation: '最小公倍数为 12，9/12 - 2/12 = 7/12。',
    math_check: {
      kind: 'rational_eval',
      expression: '(3/4) - (1/6)',
      expected: '7/12',
    },
    verify: { status: 'teacher_signed', reviewer: '张老师（五年级数学）', date: '2026-12-05' },
  },
];

describe('Exact Rational Evaluator & Input Parser', () => {
  it('evaluates nested fractions and signed expressions without float drift', () => {
    const r = evaluateRationalExpr('(1/3 + 1/6) * (-3/2) - (1/4)');
    expect(formatRational(r)).toBe('-1');
  });

  it('normalizes full-width minus and detects unsimplified fractions', () => {
    const p1 = parseStudentRational('－6／8');
    expect(p1).not.toBeNull();
    expect(formatRational(p1!.value)).toBe('-3/4');
    expect(p1!.isCanonicalSimplified).toBe(false);

    const p2 = parseStudentRational('-3/4');
    expect(p2!.isCanonicalSimplified).toBe(true);
  });
});

describe('RootTrace Dataset CI Validator', () => {
  it('passes a clean, acyclic, math-verified dataset', () => {
    const res = validateRawDataset({
      manifest: baseManifest,
      topics: sampleTopics,
      dependencies: [
        {
          from: 'frac.common-denominator',
          to: 'frac.add-sub-unlike',
          strength: 'hard',
          reason: '不会通分则异分母分数加减无从下手',
          verify: { status: 'teacher_signed', reviewer: '张老师', date: '2026-12-05' },
        },
      ],
      questions: sampleQuestions,
    });
    expect(res.valid).toBe(true);
    expect(res.issues).toHaveLength(0);
  });

  it('M0 Exit Criterion: blocks an edge with empty or missing reason', () => {
    const res = validateRawDataset({
      manifest: baseManifest,
      topics: sampleTopics,
      dependencies: [
        {
          from: 'frac.common-denominator',
          to: 'frac.add-sub-unlike',
          strength: 'hard',
          reason: '   ',
          verify: { status: 'unverified' },
        },
      ],
      questions: sampleQuestions,
    });
    expect(res.valid).toBe(false);
    expect(res.issues.some((i) => i.code === 'SCHEMA_ERROR' && i.location.includes('reason'))).toBe(
      true,
    );
  });

  it('blocks directed cycles in prerequisite graph', () => {
    const res = validateRawDataset({
      manifest: baseManifest,
      topics: sampleTopics,
      dependencies: [
        {
          from: 'frac.common-denominator',
          to: 'frac.add-sub-unlike',
          strength: 'hard',
          reason: '不会通分则无法计算异分母加减',
          verify: { status: 'unverified' },
        },
        {
          from: 'frac.add-sub-unlike',
          to: 'frac.common-denominator',
          strength: 'soft',
          reason: '故意构造反向边用于测试环检测',
          verify: { status: 'unverified' },
        },
      ],
      questions: sampleQuestions,
    });
    expect(res.valid).toBe(false);
    expect(res.issues.some((i) => i.code === 'GRAPH_CYCLE')).toBe(true);
  });

  it('blocks wrong math answers and mathematically equivalent distractors', () => {
    const badQuestions = structuredClone(sampleQuestions);
    const q3 = badQuestions[2];
    // Introduce an equivalent distractor 10/12 == 5/6 on question 3
    if (q3 && q3.question_type === 'choice' && q3.options?.[3]) {
      q3.options[3].math_value = '10/12';
    }
    const res = validateRawDataset({
      manifest: baseManifest,
      topics: sampleTopics,
      dependencies: [
        {
          from: 'frac.common-denominator',
          to: 'frac.add-sub-unlike',
          strength: 'hard',
          reason: '不会通分则异分母加减无从下手',
          verify: { status: 'unverified' },
        },
      ],
      questions: badQuestions,
    });
    expect(res.valid).toBe(false);
    expect(res.issues.some((i) => i.code === 'MATH_CHECK_FAILED')).toBe(true);
  });

  it('rejects step_order questions whose cards are already in the correct order', () => {
    const base: StepOrderQuestion = {
      id: 'q.frac.common-denominator.9',
      topic_id: 'frac.common-denominator',
      role: 'practice',
      question_type: 'step_order',
      prompt: '把通分步骤排成正确顺序：',
      items: [
        { id: 's1', label: '求两个分母的最小公倍数' },
        { id: 's2', label: '算出每个分母要乘的倍数' },
        { id: 's3', label: '分子乘同样的倍数' },
      ],
      correct_order: ['s1', 's2', 's3'],
      explanation: '先找公分母，再算倍数，最后分子跟着乘。',
      math_check: { kind: 'rule_verified', rule_note: '通分标准步骤' },
      verify: { status: 'unverified' },
    };
    expect(verifyQuestionMath(base)).toMatch(/already listed in the correct order/);

    const scrambled: StepOrderQuestion = { ...base, items: [base.items[1], base.items[0], base.items[2]] };
    expect(verifyQuestionMath(scrambled)).toBeNull();
  });

  it('validates match_pairs 1-to-1 bijection and rejects unscrambled right_options', () => {
    const unscrambled: MatchPairsQuestion = {
      id: 'q.frac.common-denominator.10',
      topic_id: 'frac.common-denominator',
      role: 'practice',
      question_type: 'match_pairs',
      prompt: '将下列各组分数与它们的最小公分母配对：',
      left_items: [
        { id: 'l1', label: '$\\frac{1}{2}$ 与 $\\frac{1}{3}$' },
        { id: 'l2', label: '$\\frac{1}{4}$ 与 $\\frac{1}{6}$' },
        { id: 'l3', label: '$\\frac{1}{3}$ 与 $\\frac{1}{5}$' },
      ],
      right_options: [
        { id: 'r1', label: '$6$' },
        { id: 'r2', label: '$12$' },
        { id: 'r3', label: '$15$' },
      ],
      correct_pairs: [
        { left_id: 'l1', right_id: 'r1' },
        { left_id: 'l2', right_id: 'r2' },
        { left_id: 'l3', right_id: 'r3' },
      ],
      explanation: '最小公倍数分别为 6、12、15。',
      math_check: { kind: 'rule_verified', rule_note: '最小公倍数配对校验' },
      verify: { status: 'unverified' },
    };
    expect(verifyQuestionMath(unscrambled)).toMatch(/scramble right_options order/);

    const scrambled: MatchPairsQuestion = {
      ...unscrambled,
      right_options: [unscrambled.right_options[1], unscrambled.right_options[2], unscrambled.right_options[0]],
    };
    expect(verifyQuestionMath(scrambled)).toBeNull();
  });

  it('validates error_spot step reference and blocks equivalent distractor math_value', () => {
    const baseSpot: ErrorSpotQuestion = {
      id: 'q.eq.clear-denominator.10',
      topic_id: 'eq.clear-denominator',
      role: 'practice',
      question_type: 'error_spot',
      prompt: '找出下面解方程 $\\frac{x+1}{2} - 1 = 3$ 过程中最先出错的一步并订正：',
      steps: [
        { id: 's1', label: '两边同乘 $2$，得 $x + 1 - 1 = 6$' },
        { id: 's2', label: '合并同类项，得 $x = 6$' },
        { id: 's3', label: '检验得出原方程的解为 $x = 6$' },
      ],
      error_step_id: 's1',
      correction_options: [
        { key: 'A', label: '应为 $x + 1 - 2 = 6$（最终解得 $x = 7$）', math_value: '7' },
        { key: 'B', label: '应为 $x + 1 - 2 = 3$（最终解得 $x = 4$）', math_value: '4', misconception: '右边常数 3 漏乘 2' },
        { key: 'C', label: '应为 $x + 2 - 2 = 6$（最终解得 $x = 6$）', math_value: '14/2', misconception: '等价干扰项测试' },
      ],
      correct_option: 'A',
      explanation: '去分母时常数项 $-1$ 也要乘 $2$ 得 $-2$，故 $x=7$。',
      math_check: { kind: 'linear_root', lhs: '(x+1)/2 - 1', rhs: '3', root: '7' },
      verify: { status: 'unverified' },
    };
    expect(verifyQuestionMath(baseSpot)).toMatch(/mathematically equivalent/);

    const fixedSpot: ErrorSpotQuestion = {
      ...baseSpot,
      correction_options: [
        baseSpot.correction_options[0],
        baseSpot.correction_options[1],
        { ...baseSpot.correction_options[2], math_value: '6' },
      ],
    };
    expect(verifyQuestionMath(fixedSpot)).toBeNull();
  });
});
