import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 课程扩充教研组（双人核验）',
  date: '2026-12-08',
};

const TOPICS: Topic[] = [
  {
    id: 'alg.powers-poly-mul',
    subject: 'math',
    name: '幂的运算与整式的乘除',
    grade: 8,
    stage: '初中',
    module: 'quad_func_alg',
    standard: '2022版课标第四学段：了解整数指数幂的意义和基本性质；会用科学记数法表示小于1的正数；能进行简单的整式乘法与整式除法运算',
    curriculum_ref: "人教版（2024）八年级上册第十六章 16.1《幂的运算》、16.2《整式的乘法》及第十八章 18.4《整数指数幂》",
    mastery: '熟练运用同底数幂乘除、幂的乘方与积的乘方法则并严防与合并同类项混淆；掌握零指数幂与负整数指数幂计算、微小正数科学记数法及多项式乘多项式（含不含某次项求参数）',
    study_guide: {
      concept_plain:
        "同底数幂相乘，底数不变，指数相加；同底数幂相除，底数不变，指数相减；幂的乘方，指数相乘；积的乘方，把每个因式分别乘方（系数也要乘方）。零指数幂：任何不为 $0$ 的数的 $0$ 次幂都等于 $1$；负整数指数幂表示倒数，如 $2^{-3} = \\frac{1}{2^3}$——它的结果不是负数。",
      core_rules: [
        '同底乘除与同类项规则：同底相乘指数加（$a^m \\cdot a^n = a^{m+n}$），同底相除指数减（$a^m \\div a^n = a^{m-n}$）；合并同类项只加减系数，字母和指数纹丝不动（$a^3 + a^3 = 2a^3$）。',
        '幂的乘方与积的乘方：幂的乘方指数相乘 $(a^m)^n = a^{mn}$；积的乘方逐因式乘方 $(ab)^n = a^n b^n$，含负号与系数时先定符号再算系数的乘方（如 $(-2x^2)^3 = -8x^6$）。',
        '零指数与负整数指数幂：非零底数的零次幂恒为 $1$，即 $a^0 = 1\\ (a \\neq 0)$；负整数指数幂等于“取倒数后变正指数”，即 $a^{-p} = \\frac{1}{a^p}\\ (a \\neq 0)$。',
        '微小正数与多项式相乘：微小正数科学记数法 $a \\times 10^{-n}$（$1 \\le a < 10$，$n$ 等于第一个非零数字前所有 $0$ 的个数）；多项式乘多项式 $(x+a)(x+b)$ 须逐项握手不漏项，展开后合并同类项。',
      ],
      steps: [
        '审运算级别与符号：先看清算式是加减（合并同类项）还是乘除、乘方，遇到负底数乘方先按指数奇偶性确定正负号。',
        '先算乘方与零/负指数：积的乘方务必让数字系数和每个字母都乘方；零次幂化为 $1$（核查底数非零），负指数先翻转底数变正指数。',
        '再算整式乘除展开：单项式乘除把系数、同底数幂分别相乘除；多项式乘多项式按“首首、首尾、尾首、尾尾”逐项相乘，前面带减号时整体先加括号。',
        '去括号合并与参数检验：去括号注意变号，合并全部同类项；若题目要求“不含某次项”，令合并后该次项的系数等于 $0$ 解出参数。',
      ],
      pitfall:
        '三大高频重灾区：① 把 $a^3 + a^3 = 2a^3$ 误算成 $a^6$，或把 $(-2x^2)^3$ 漏乘系数写成 $-2x^6$；② 误以为负指数就是负数（如把 $3^{-2}$ 算成 $-9$ 或 $-\\frac{1}{9}$）；③ 多项式除以单项式 $(4a^2b - 2ab) \\div (2ab)$ 漏掉末尾商 $1$ 写成 $2a$。',
      parent_tip:
        "问孩子两个式子：(-2x²)³ 等于多少？x³＋x³ 等于多少？能答出“-8x⁶”和“2x³”，并说明“-2 也要一起三次方”“同类项相加只把系数相加，指数不变”，就说明幂的运算没有混淆。",
      worked_example: {
        problem:
          '先化简，再求值：$(-2)^0 + \\left(\\frac{1}{2}\\right)^{-3} + (-3x^2)^2 \\div x^2 - (3x - 1)(3x + 2)$，其中 $x = 2$。',
        walkthrough: [
          '第一步（算零指数、负指数与积的乘方）：$(-2)^0 = 1$，$\\left(\\frac{1}{2}\\right)^{-3} = 2^3 = 8$，$(-3x^2)^2 = (-3)^2 \\cdot (x^2)^2 = 9x^4$。',
          '第二步（算单项式除法与多项式乘法展开）：$9x^4 \\div x^2 = 9x^2$；$(3x - 1)(3x + 2) = 9x^2 + 6x - 3x - 2 = 9x^2 + 3x - 2$。',
          '第三步（整体加括号相减并合并同类项）：原式 $= 1 + 8 + 9x^2 - (9x^2 + 3x - 2) = 9 + 9x^2 - 9x^2 - 3x + 2 = 11 - 3x$。',
          '第四步（代入求值）：当 $x = 2$ 时，原式 $= 11 - 3 \\times 2 = 5$。',
        ],
        answer: '化简结果为 $11 - 3x$，当 $x = 2$ 时值为 $5$',
      },
      mistake_contrast: {
        wrong: '$(-2x^2)^3 = -2x^5$，且 $2x^{-3} = \\frac{1}{2x^3}$',
        correct: '$(-2x^2)^3 = (-2)^3 \\cdot (x^2)^3 = -8x^6$，且 $2x^{-3} = 2 \\cdot \\frac{1}{x^3} = \\frac{2}{x^3}$',
        analysis:
          '错解第一处既漏算了数字系数 $-2$ 的立方，又把幂的乘方 $(x^2)^3$ 误算成指数相加 $2+3=5$；第二处没看清负指数 $-3$ 没有括号包住 $2$，它只管字母 $x$ 不管系数 $2$，只有 $(2x)^{-3}$ 才等于 $\\frac{1}{8x^3}$。',
      },
      quick_checks: [
        {
          question: '为什么 $a^0 = 1$ 和 $a^{-p} = \\frac{1}{a^p}$ 都必须特别强调条件 $a \\neq 0$？',
          answer:
            '因为它们都源于同底数幂除法 $a^m \\div a^m = a^0$ 与 $1 \\div a^p = a^{-p}$，若底数 $a = 0$ 会导致除数（分母）为 $0$，在数学上无意义。',
        },
        {
          question: '在求解“多项式乘积展开后不含 $x$ 的二次项”问题时，核心破题动作是什么？',
          answer:
            '先不漏项地展开多项式乘积并把所有含 $x^2$ 的同类项合并在一起，再令 $x^2$ 项的合并系数等于 $0$，列方程解出参数即可。',
        },
      ],
    },
    verify: V,
  },
  {
    id: 'alg.quad-radicals-pure',
    subject: 'math',
    name: '二次根式及其运算',
    grade: 8,
    stage: '初中',
    module: 'quad_func_alg',
    standard: '2022版课标第四学段：了解二次根式、最简二次根式的概念；了解二次根式（根号下仅限于数）加、减、乘、除运算法则，会用它们进行有关的简单四则运算',
    curriculum_ref: "人教版（2024）八年级下册第十九章 19.1《二次根式及其性质》、19.2《二次根式的乘法与除法》、19.3《二次根式的加法与减法》",
    mastery: '准确列出二次根式（含分母带根式）有意义的不等式条件；熟练区分 (√a)²=a 与 √(a²)=|a|；能将任意二次根式化为最简二次根式，并结合乘法公式完成根式四则混合运算',
    study_guide: {
      concept_plain:
        "形如 $\\sqrt{a}$（$a \\ge 0$）的式子叫二次根式：被开方数必须非负，结果也是非负数。化简二次根式，就是把被开方数中能开得尽方的因数移到根号外面，并且使根号里不含分母，化成“最简二次根式”。二次根式相加减时，先化成最简二次根式，被开方数相同的才能合并（像合并同类项一样把系数相加减）。",
      core_rules: [
        '有意义条件双保险：普通二次根式 $\\sqrt{A}$ 要求被开方数 $A \\ge 0$；若二次根式出现在分母如 $\\frac{1}{\\sqrt{A}}$，还须分母不为 $0$，合并为严格大于零 $A > 0$。',
        '两大性质严分先后：先开方再平方 $(\\sqrt{a})^2 = a$（前提 $a \\ge 0$）；先平方再开方 $\\sqrt{a^2} = |a|$（对任意实数 $a$ 都成立，务必先套绝对值再判正负去符号！）。',
        '最简二次根式双标准：① 被开方数不含分母（根号内无分数或小数，分母中也无根号）；② 被开方数不含能开得尽方的因数或因式（如 $\\sqrt{12} = 2\\sqrt{3}$，$\\sqrt{\\frac{1}{2}} = \\frac{\\sqrt{2}}{2}$）。',
        '四则运算规则：乘除可同根号内先约分再开方（$\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{ab}$，$\\frac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\frac{a}{b}}$）；加减必须“一化最简、二找同类、三合系数”，严禁误算 $\\sqrt{2} + \\sqrt{3} = \\sqrt{5}$！',
      ],
      steps: [
        '查定义域与脱绝对值：求取值范围时同时列出“根号内 $\\ge 0$”与“分母 $\\neq 0$”；化简 $\\sqrt{A^2}$ 时一律先写成 $|A|$，判清 $A$ 的正负后再脱绝对值。',
        '先算乘除与乘法公式：遇到根式乘除优先合并到同一根号内约分；遇到 $(\\sqrt{a}+\\sqrt{b})(\\sqrt{a}-\\sqrt{b})$ 或 $(\\sqrt{a} \\pm \\sqrt{b})^2$ 直接套用平方差或完全平方公式。',
        '逐项化为最简二次根式：拆分被开方数中的最大平方因数开到根号外（记住开出来要取算术平方根），被开方数含分母的分子分母同乘配平方去分母。',
        '合并同类二次根式收尾：将被开方数完全相同的最简二次根式系数相加减、根式部分不变；有理数与无理数、不同被开方数的根式保留原样不再强行合并。',
      ],
      pitfall:
        '最严重的三大误区：① 求 $\\frac{1}{\\sqrt{x-2}}$ 取值范围时漏掉分母不为 $0$ 误答 $x \\ge 2$；② 把 $\\sqrt{(2-\\sqrt{5})^2}$ 直接脱掉根号平方写成负数 $2-\\sqrt{5}$；③ 加减法不化简或强行相加，写出 $\\sqrt{2}+\\sqrt{3}=\\sqrt{5}$ 或 $4 - \\sqrt{3} = 3\\sqrt{3}$。',
      parent_tip:
        "问孩子：“√2＋√3 等于 √5 吗？√8＋√2 能算吗？”能说出“前一个不能合并；√8 化简成 2√2 后，和 √2 合并得 3√2”，说明二次根式的加减掌握了。",
      worked_example: {
        problem:
          '计算：$\\sqrt{27} - \\sqrt{\\frac{1}{3}} \\times \\sqrt{36} + (\\sqrt{6} + \\sqrt{2})(\\sqrt{6} - \\sqrt{2}) - \\sqrt{(-3)^2}$。',
        walkthrough: [
          '第一步（化简单个根式与算乘法）：$\\sqrt{27} = \\sqrt{9 \\times 3} = 3\\sqrt{3}$；$\\sqrt{\\frac{1}{3}} \\times \\sqrt{36} = \\sqrt{\\frac{1}{3} \\times 36} = \\sqrt{12} = 2\\sqrt{3}$。',
          '第二步（套用平方差公式与 $\\sqrt{a^2}=|a|$）：$(\\sqrt{6} + \\sqrt{2})(\\sqrt{6} - \\sqrt{2}) = (\\sqrt{6})^2 - (\\sqrt{2})^2 = 6 - 2 = 4$；$\\sqrt{(-3)^2} = |-3| = 3$。',
          '第三步（回代原式分类整理）：原式 $= 3\\sqrt{3} - 2\\sqrt{3} + 4 - 3$。',
          '第四步（分别合并同类二次根式与有理数）：$= (3 - 2)\\sqrt{3} + (4 - 3) = \\sqrt{3} + 1$。',
        ],
        answer: '$\\sqrt{3} + 1$',
      },
      mistake_contrast: {
        wrong: '$\\sqrt{8} + \\sqrt{18} = \\sqrt{8 + 18} = \\sqrt{26}$，且 $\\sqrt{(1 - \\sqrt{3})^2} = 1 - \\sqrt{3}$',
        correct: '$\\sqrt{8} + \\sqrt{18} = 2\\sqrt{2} + 3\\sqrt{2} = 5\\sqrt{2}$，且 $\\sqrt{(1 - \\sqrt{3})^2} = |1 - \\sqrt{3}| = \\sqrt{3} - 1$',
        analysis:
          '二次根式没有“根号对加法的分配律”，$\\sqrt{a} + \\sqrt{b} \\neq \\sqrt{a+b}$，必须先化为最简二次根式 $2\\sqrt{2}$ 与 $3\\sqrt{2}$ 再把系数相加；同时算术平方根结果永远非负，因 $1 < \\sqrt{3}$ 故 $1 - \\sqrt{3} < 0$，去绝对值必须变号为 $\\sqrt{3} - 1$。',
      },
      quick_checks: [
        {
          question: '满足哪两条硬标准的二次根式才叫“最简二次根式”？',
          answer:
            '第一，被开方数不含分母（根号内没有分数或小数，分母里也不含根号）；第二，被开方数中不含能开得尽方的因数或因式。',
        },
        {
          question: '性质 $(\\sqrt{a})^2 = a$ 与 $\\sqrt{a^2} = |a|$ 在字母 $a$ 的取值范围和结果上有什么本质区别？',
          answer:
            '$(\\sqrt{a})^2 = a$ 先开方，要求 $a \\ge 0$ 才有意义；而 $\\sqrt{a^2} = |a|$ 先平方，对任意实数 $a$ 都有意义，当 $a < 0$ 时化简结果是它的相反数 $-a$。',
        },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  { from: 'eq.alg-expr-combine', to: 'alg.powers-poly-mul', strength: 'hard', reason: '多项式乘多项式展开后必须准确识别并合并同类项，严格区分合并同类项（指数不变）与同底数幂相乘（指数相加）', verify: V },
  { from: 'rat.mixed-ops', to: 'alg.powers-poly-mul', strength: 'hard', reason: '积的乘方符号判定（如 (-2x²)³ = -8x⁶）及零指数幂、负整数指数幂运算直接依赖有理数乘方与倒数法则', verify: V },
  { from: 'alg.powers-poly-mul', to: 'alg.mul-formulas-factor', strength: 'soft', reason: '平方差公式与完全平方公式是多项式乘多项式（16.2）的特殊高频结构，逆向提公因式亦依赖同底数幂除法', verify: V },
  { from: 'rat.sci-notation-real-roots', to: 'alg.quad-radicals-pure', strength: 'hard', reason: '二次根式 √a（a≥0）的概念与 (√a)²=a 直接建立在七年级下册算术平方根的定义之上', verify: V },
  { from: 'alg.mul-formulas-factor', to: 'alg.quad-radicals-pure', strength: 'hard', reason: '二次根式混合运算中的平方差巧算（如 (√5+√2)(√5-√2)=3）与分母化简直接调用乘法公式', verify: V },
  { from: 'alg.quad-radicals-pure', to: 'alg.radicals-quadratic-eq', strength: 'hard', reason: '用直接开平方法 $(x + n)^2 = p$ 或求根公式 $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$ 解一元二次方程时，化简无理根 $\\sqrt{b^2 - 4ac}$ 直接调用八年级最简二次根式化简法则', verify: V },
];

const QUESTIONS: Question[] = [
  // =========================================================================
  // Topic 1: alg.powers-poly-mul (9 questions, 8 distinct types)
  // =========================================================================
  {
    id: 'q.alg.powers-poly-mul.1',
    topic_id: 'alg.powers-poly-mul',
    role: 'primary',
    question_type: 'choice',
    prompt: '下列关于整式加减与幂的四大运算法则的计算中，结果**正确**的是（ ）',
    options: [
      {
        key: 'A',
        label: '$a^3 + a^3 = a^6$',
        misconception: '混淆了合并同类项与同底数幂相乘：两同类项相加只把系数相加、指数不变，正确结果应为 $2a^3$',
      },
      {
        key: 'B',
        label: '$(-2x^2)^3 = -8x^6$',
      },
      {
        key: 'C',
        label: '$(a^4)^2 = a^6$',
        misconception: '误把幂的乘方当成同底数幂相乘而将指数相加：$(a^m)^n = a^{mn}$，指数应相乘得 $a^8$',
      },
      {
        key: 'D',
        label: '$a^8 \\div a^2 = a^4$',
        misconception: '误把同底数幂相除算成指数相除：$a^m \\div a^n = a^{m-n}$，指数应相减 $8 - 2 = 6$ 得 $a^6$',
      },
    ],
    correct_option: 'B',
    solving_tip: '逐项核对运算符号是“加法、乘方还是除法”，尤其检查积的乘方里系数 $-2$ 是否同步乘方。',
    explanation:
      '① 审 A 项：$a^3 + a^3$ 是加法（合并同类项），系数 $1+1=2$，字母和指数不变，应为 $2a^3$（若为乘法 $a^3 \\cdot a^3$ 才是 $a^6$），故 A 错；\n② 审 B 项：$(-2x^2)^3$ 是积的乘方，系数与幂都要立方，即 $(-2)^3 \\cdot (x^2)^3 = -8 \\cdot x^{2 \\times 3} = -8x^6$，符号、系数、指数全对，故 B 正确；\n③ 审 C 项：$(a^4)^2$ 是幂的乘方，底数不变指数相乘，应为 $a^{4 \\times 2} = a^8$，故 C 错；\n④ 审 D 项：$a^8 \\div a^2$ 是同底数幂相除，底数不变指数相减，应为 $a^{8-2} = a^6$，故 D 错。',
    pitfall_summary: '做幂的运算最忌“跳步心算”：一看到同底字母就盲目把指数相加，或做积的乘方时只给字母乘方而把前面的数字系数漏掉。',
    core_understanding: '运算降级规律：在底数相同的幂运算中，幂的乘方让指数相乘，同底数幂乘除让指数相加减，而整式加减根本不改变指数，只改变系数。',
    extension_tip: '变式追问：如果把 B 项改成 $(-2x^2)^4$，结果是多少？（答案：偶次幂为正，$(-2)^4 \\cdot (x^2)^4 = 16x^8$。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '积的乘方(-2)^3*(x^2)^3=-8x^6；A为2a^3，C为a^8，D为a^6',
    },
    verify: V,
  },
  {
    id: 'q.alg.powers-poly-mul.2',
    topic_id: 'alg.powers-poly-mul',
    role: 'confirm',
    question_type: 'numeric_or_fraction',
    prompt: '计算零指数幂与负整数指数幂混合算式：$(-5)^0 + \\left(\\frac{1}{3}\\right)^{-2} - 2^{-1} \\times 8 = $ ？',
    correct_value: '6',
    input_hint: '直接填写最终计算所得的整数',
    solving_tip: '先把三个幂逐个“翻译”成普通有理数：非零数的 $0$ 次幂得 $1$，分数的负指数幂直接把分子分母颠倒再算正次幂。',
    explanation:
      '① 计算零指数幂：因为底数 $-5 \\neq 0$，由 $a^0 = 1$ 得 $(-5)^0 = 1$；\n② 计算分数负整数指数幂：由 $\\left(\\frac{1}{a}\\right)^{-p} = a^p$，将底数 $\\frac{1}{3}$ 取倒数变正指数，得 $\\left(\\frac{1}{3}\\right)^{-2} = 3^2 = 9$；\n③ 计算整数负指数幂与乘法：$2^{-1} = \\frac{1}{2}$，故 $2^{-1} \\times 8 = \\frac{1}{2} \\times 8 = 4$；\n④ 汇总加减并验算：原式 $= 1 + 9 - 4 = 6$。',
    pitfall_summary: '切忌把 $(-5)^0$ 误算为 $0$ 或 $-1$（这里负号在括号内，整体零次幂为 $+1$），也切忌把 $2^{-1}$ 误当成负数 $-2$。',
    core_understanding: '整数指数幂把同底数幂除法 $a^m \\div a^n = a^{m-n}$ 从 $m > n$ 推广到了全体整数：$m=n$ 时产出 $a^0=1$，$m=0$ 时产出 $a^{-n}=\\frac{1}{a^n}$。',
    extension_tip: '家长追问：如果去掉第一项的括号写成 $-5^0$，结果还是 $1$ 吗？（答案：不是！无括号时先算 $5^0=1$ 再添负号，结果为 $-1$。）',
    math_check: {
      kind: 'rational_eval',
      expression: '1 + 3 * 3 - (1 / 2) * 8',
      expected: '6',
    },
    verify: V,
  },
  {
    id: 'q.alg.powers-poly-mul.3',
    topic_id: 'alg.powers-poly-mul',
    role: 'practice',
    question_type: 'choice',
    prompt: '某新型纳米过滤膜的微孔直径约为 $0.0000086\\text{ m}$，将该微小正数用科学记数法表示为（ ）',
    options: [
      {
        key: 'A',
        label: '$8.6 \\times 10^{-5}\\text{ m}$',
        misconception: '只数了小数点后面的 $5$ 个零，漏掉了整数位上的那个零，实际上小数点向右移动了 $6$ 位',
      },
      {
        key: 'B',
        label: '$86 \\times 10^{-7}\\text{ m}$',
        misconception: '违反了科学记数法对系数 $1 \\le a < 10$ 的硬性规定，系数 $86$ 大于或等于 $10$',
      },
      {
        key: 'C',
        label: '$8.6 \\times 10^{-6}\\text{ m}$',
      },
      {
        key: 'D',
        label: '$0.86 \\times 10^{-5}\\text{ m}$',
        misconception: '违反了科学记数法对系数 $1 \\le a < 10$ 的规定，系数 $0.86$ 小于 $1$',
      },
    ],
    correct_option: 'C',
    solving_tip: '先确定符合 $1 \\le a < 10$ 的系数 $a = 8.6$，再数一数第一个非零数字 $8$ 前面一共有多少个 $0$（包含小数点前的那个 $0$）。',
    explanation:
      '① 确定系数 $a$：小于 $1$ 的正数用科学记数法表示为 $a \\times 10^{-n}$，要求 $1 \\le a < 10$，将小数点移到第一个非零数字 $8$ 的后面，得 $a = 8.6$（据此可直接排除 B、D）；\n② 确定负指数 $-n$：对比原数 $0.0000086$ 与 $8.6$，小数点向右移动了 $6$ 位（也可直接数第一个非零数字 $8$ 前面共有“整数位 $1$ 个零 $+$ 小数点后 $5$ 个零 $= 6$ 个零”），故 $n = 6$；\n③ 写出结果并验算：$8.6 \\times 10^{-6} = 8.6 \\times 0.000001 = 0.0000086\\text{ m}$，与原数完全一致，故选 C。',
    pitfall_summary: '数位数时最容易把“小数点后面有几个 $0$”直接当成 $n$，从而少算 $1$ 位；用“移小数点法”或“含整数位总共几个 $0$”双法互验最稳妥。',
    core_understanding: '微小正数科学记数法是负整数指数幂 $10^{-n} = \\frac{1}{10^n}$ 的现实应用，把七年级大数的 $10^n$ 与八年级微小数的 $10^{-n}$ 统一在同一套十进制位值体系下。',
    extension_tip: '逆向追问：把科学记数法 $3.05 \\times 10^{-4}$ 还原成普通小数是多少？（答案：数字 $3$ 前共写 $4$ 个零，即 $0.000305$。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '0.0000086 = 8.6 * 10^(-6)，8前共6个0且1<=8.6<10',
    },
    verify: V,
  },
  {
    id: 'q.alg.powers-poly-mul.4',
    topic_id: 'alg.powers-poly-mul',
    role: 'practice',
    question_type: 'fill_blank',
    prompt: '若将多项式乘积 $(x + 3)(2x + m)$ 展开并合并同类项后，结果中**不含 $x$ 的一次项**，则常数 $m$ 的值为 ____（直接填写数字）。',
    accepted_answers: ['-6', 'm=-6', 'm = -6'],
    placeholder: '请填写常数 m 的数值（如 -2）',
    misconception_hint: '展开交叉项时别漏掉 $2x$ 的系数 $2$：两个一次项分别是 $x \\cdot m = mx$ 和 $3 \\cdot 2x = 6x$，合并系数为 $m + 6 = 0$。',
    solving_tip: '看到“展开后不含某次项”，先把两个括号逐项相乘，把所有 $x$ 的一次项合并提取系数，令该系数等于 $0$ 即可。',
    explanation:
      '① 逐项展开多项式乘积：$(x + 3)(2x + m) = x \\cdot 2x + x \\cdot m + 3 \\cdot 2x + 3 \\cdot m = 2x^2 + mx + 6x + 3m$；\n② 合并同类项整理标准形式：将两个一次项合并，得 $2x^2 + (m + 6)x + 3m$；\n③ 根据“不含 $x$ 的一次项”列方程：某次项不存在等价于合并后该次项的系数为 $0$，即 $m + 6 = 0$，解得 $m = -6$；\n④ 回代验算：当 $m = -6$ 时，$(x + 3)(2x - 6) = 2x^2 - 6x + 6x - 18 = 2x^2 - 18$，确实不含 $x$ 的一次项。',
    pitfall_summary: '常见错误有两个：一是算 $3 \\cdot 2x$ 时漏乘系数 $2$ 误列 $m + 3 = 0$ 得 $-3$；二是移项忘变号把 $m + 6 = 0$ 算成 $6$。',
    core_understanding: '多项式按降幂整理后，每一项是否出现完全由其合并后的系数决定；“不含某次项 $\\Leftrightarrow$ 该次项合并系数为 $0$”是初中整式恒等变形的通用破题钥匙。',
    extension_tip: '变式追问：当 $m = -6$ 时，该多项式乘积展开后的常数项是多少？（答案：$3m = 3 \\times (-6) = -18$。）',
    math_check: {
      kind: 'rational_eval',
      expression: '-(3 * 2)',
      expected: '-6',
    },
    verify: V,
  },
  {
    id: 'q.alg.powers-poly-mul.5',
    topic_id: 'alg.powers-poly-mul',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '下列关于幂的逆用、零指数幂条件及整式乘除的说法或算式中，**正确**的有（ ）（多选）',
    options: [
      {
        key: 'A',
        label: '当 $x \\neq 2$ 时，$(x - 2)^0 = 1$ 恒成立',
      },
      {
        key: 'B',
        label: '多项式除以单项式：$(6a^3b - 3ab) \\div (3ab) = 2a^2$',
        misconception: '漏掉了第二项自身相除所得的商 $-1$：$-3ab \\div (3ab) = -1$ 不能丢弃，正确结果应为 $2a^2 - 1$',
      },
      {
        key: 'C',
        label: '已知 $a^m = 3$，$a^n = 2$，则 $a^{2m - n} = \\frac{9}{2}$',
      },
      {
        key: 'D',
        label: '多项式乘多项式：$(x - 3)(x + 5) = x^2 - 15$',
        misconception: '误把首项相同但常数项绝对值不同的两括号当成平方差公式，漏掉了交叉一次项 $+5x - 3x = +2x$，应为 $x^2 + 2x - 15$',
      },
    ],
    correct_options: ['A', 'C'],
    misconception_hint: '重点排查两处漏项陷阱：多项式除以单项式商的项数必与被除多项式项数相同；$(x+a)(x+b)$ 展开合并后一次项为 $(a+b)x$。',
    solving_tip: '逐项检验“定义域条件、除法项数是否缺失、幂法则逆用公式、多项式展开交叉项”四个高频考点。',
    explanation:
      '① 判 A 项：零指数幂 $a^0 = 1$ 的唯一条件是底数 $a \\neq 0$；当 $x \\neq 2$ 时 $x - 2 \\neq 0$，故 $(x - 2)^0 = 1$ 正确；\n② 判 B 项：多项式除以单项式需每一项分别除以 $3ab$，$6a^3b \\div (3ab) = 2a^2$，$-3ab \\div (3ab) = -1$，正确结果为 $2a^2 - 1$，B 漏项错误；\n③ 判 C 项：逆用同底数幂除法与幂的乘方，$a^{2m - n} = a^{2m} \\div a^n = (a^m)^2 \\div a^n = 3^2 \\div 2 = \\frac{9}{2}$，C 正确；\n④ 判 D 项：$(x - 3)(x + 5) = x^2 + 5x - 3x - 15 = x^2 + 2x - 15$，D 漏掉中间项 $+2x$ 错误。综上选 A、C。',
    pitfall_summary: '学生做多项式除以单项式时极易把“相同项相除得 $1$”错想成“抵消得 $0$”，可用逆运算（把商乘回除数看能否还原被除式）一秒查出漏项。',
    core_understanding: '幂的运算法则全部是双向恒等式：正向用于化简幂算式，逆向（如 $a^{m+n} = a^m \\cdot a^n$、$a^{mn} = (a^m)^n$）用于整体代换求值。',
    extension_tip: '变式追问：在 C 项条件 $a^m = 3, a^n = 2$ 下，$a^{m + 2n}$ 的值是多少？（答案：$a^m \\cdot (a^n)^2 = 3 \\times 2^2 = 12$。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'A底数非零成立；B应为2a^2-1；C逆用法则3^2/2=9/2成立；D应为x^2+2x-15',
    },
    verify: V,
  },
  {
    id: 'q.alg.powers-poly-mul.6',
    topic_id: 'alg.powers-poly-mul',
    role: 'practice',
    question_type: 'true_false',
    prompt: '【判断正误】某同学在计算负整数指数幂时写道：“因为指数 $-2$ 是负数，底数 $-3$ 也是负数，所以 $(-3)^{-2} = -\\frac{1}{9}$。”请判断该结论是否正确。',
    correct_boolean: false,
    misconception_hint: '指数上的负号只代表“取倒数”，绝不代表给结果添负号！$(-3)^{-2} = \\frac{1}{(-3)^2} = \\frac{1}{9}$。',
    solving_tip: '紧扣负整数指数幂定义 $a^{-p} = \\frac{1}{a^p}$，先把负指数转化成分母上的正指数，再按有理数偶次幂法则判断正负。',
    explanation:
      '① 剖析定义：根据负整数指数幂法则 $a^{-p} = \\frac{1}{a^p}\\ (a \\neq 0)$，指数前面的负号表示“求 $a^p$ 的倒数”，与结果本身的正负号毫无关系；\n② 逐步计算：$(-3)^{-2} = \\frac{1}{(-3)^2}$；在分母中，负数的偶次幂为正数，即 $(-3)^2 = (-3) \\times (-3) = 9$，因此 $(-3)^{-2} = \\frac{1}{9}$；\n③ 诊断错因：该同学混淆了“负指数（取倒数）”与“负号（相反数）”，误给正数 $\\frac{1}{9}$ 添上了负号，故原结论错误。',
    pitfall_summary: '“见负指数就写负数”是初二学习 $18.4$《整数指数幂》时的头号直觉陷阱；记住口诀：“负指数，只翻身（取倒数），正负全看底和奇偶”。',
    core_understanding: '负整数指数幂的正负号规则与正整数指数幂完全一致：正数的任何整数次幂都是正数；负数的偶次整数幂为正，奇次整数幂为负。',
    extension_tip: '对比追问：那 $(-3)^{-3}$ 和 $-3^{-2}$ 的结果分别是多少？（答案：$(-3)^{-3} = \\frac{1}{(-3)^3} = -\\frac{1}{27}$；$-3^{-2} = -\\frac{1}{3^2} = -\\frac{1}{9}$。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '(-3)^(-2) = 1 / ((-3)^2) = 1/9 > 0，原题结论 -1/9 错误',
    },
    verify: V,
  },
  {
    id: 'q.alg.powers-poly-mul.7',
    topic_id: 'alg.powers-poly-mul',
    role: 'practice',
    question_type: 'step_order',
    prompt: '请将化简整式混合运算算式 $(-2x^2)^3 \\div (4x^4) - (x - 3)(x + 1)$ 的四个标准步骤按正确先后顺序排列：',
    items: [
      {
        id: 's3',
        label: '去括号并注意减号后各项变号：$= -2x^2 - x^2 + 2x + 3$',
      },
      {
        id: 's1',
        label: '先算高级运算积的乘方：将系数与幂分别立方，得 $(-2x^2)^3 = -8x^6$',
      },
      {
        id: 's4',
        label: '合并同类项得出最简整式：$= (-2 - 1)x^2 + 2x + 3 = -3x^2 + 2x + 3$',
      },
      {
        id: 's2',
        label: '算单项式除法并用括号包住多项式乘积展开式：$= -8x^6 \\div (4x^4) - (x^2 + x - 3x - 3) = -2x^2 - (x^2 - 2x - 3)$',
      },
    ],
    correct_order: ['s1', 's2', 's3', 's4'],
    misconception_hint: '整式混合运算严格遵循“一算乘方、二算乘除（减号后的多项式乘积先套括号）、三去括号变号、四合并同类项”的顺序。',
    solving_tip: '按照“先乘方 $\\rightarrow$ 再乘除展开 $\\rightarrow$ 去括号变号 $\\rightarrow$ 合并同类项”的运算优先级排列即可。',
    explanation:
      '① 第一步排 `s1`（先算乘方）：最高级运算是积的乘方 $(-2x^2)^3 = (-2)^3 \\cdot (x^2)^3 = -8x^6$；\n② 第二步排 `s2`（再算乘除）：左边单项式相除 $-8x^6 \\div (4x^4) = -2x^2$，右边多项式相乘因前面带减号，必须保留括号展开为 $-(x^2 - 2x - 3)$；\n③ 第三步排 `s3`（去括号）：括号前是负号，去掉括号后里面三项全部变号，得 $-2x^2 - x^2 + 2x + 3$；\n④ 第四步排 `s4`（合并同类项）：合并二次项得 $-3x^2 + 2x + 3$。代入 $x=2$ 检验：原式 $= (-8)^3 \\div 64 - (-1) \\times 3 = -8 + 3 = -5$，化简式 $= -12 + 4 + 3 = -5$，完全吻合。',
    pitfall_summary: '在第二步展开减号后面的 $(x - 3)(x + 1)$ 时，如果图省事不加括号，十有八九只给第一项 $x^2$ 变号而忘了给后面的 $-2x - 3$ 变号。',
    core_understanding: '整式混合运算的优先级与有理数混合运算一脉相承：“乘方优先、乘除居中、加减殿后，减整式必先套括号”能阻断绝大多数符号失误。',
    extension_tip: '口头检验：若把题目中间的减号改成加号，最终化简结果会变成什么？（答案：$-2x^2 + (x^2 - 2x - 3) = -x^2 - 2x - 3$。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '运算顺序：乘方(s1)->乘除展开加括号(s2)->去括号变号(s3)->合并同类项(s4)=-3x^2+2x+3',
    },
    verify: V,
  },
  {
    id: 'q.alg.powers-poly-mul.8',
    topic_id: 'alg.powers-poly-mul',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将左侧四个易混整式与幂的算式（均设 $x \\neq 0$）与右侧对应的最简结果进行一对一配对（右侧含一个错解干扰项）：',
    left_items: [
      { id: 'L1', label: '$x^3 + x^3$' },
      { id: 'L2', label: '$x^3 \\cdot x^3$' },
      { id: 'L3', label: '$(-2x^3)^2$' },
      { id: 'L4', label: '$2x^0 \\cdot x^{-3}$' },
    ],
    right_options: [
      { id: 'R1', label: '$4x^6$' },
      { id: 'R2', label: '$\\frac{2}{x^3}$' },
      { id: 'R3', label: '$2x^3$' },
      { id: 'R4', label: '$-4x^5$' },
      { id: 'R5', label: '$x^6$' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R3' },
      { left_id: 'L2', right_id: 'R5' },
      { left_id: 'L3', right_id: 'R1' },
      { left_id: 'L4', right_id: 'R2' },
    ],
    misconception_hint: '分清加法改系数（$2x^3$）与乘法加指数（$x^6$）；$(-2x^3)^2$ 偶次幂为正 $4x^6$；$2x^0$ 中零指数只管 $x$，故 $2x^0 = 2$。',
    solving_tip: '先确定最基础的“加号 vs 乘号”区分 `L1` 与 `L2`，再看 `L3` 的偶次幂正负号，最后注意 `L4` 中 $0$ 次幂的作用范围。',
    explanation:
      '① 配 `L1`：$x^3 + x^3$ 是合并同类项，系数 $1+1=2$、字母与指数不变，得 $2x^3$，对应 `R3`；\n② 配 `L2`：$x^3 \\cdot x^3$ 是同底数幂相乘，底数不变指数相加 $3+3=6$，得 $x^6$，对应 `R5`；\n③ 配 `L3`：$(-2x^3)^2$ 是积的乘方，$(-2)^2 \\cdot (x^3)^2 = 4x^6$，对应 `R1`（干扰项 `R4` 的 $-4x^5$ 既错判了负号平方，又误把指数相加）；\n④ 配 `L4`：$2x^0 \\cdot x^{-3}$ 中指数 $0$ 仅作用于 $x$，故 $2x^0 = 2 \\times 1 = 2$，再乘 $x^{-3} = \\frac{1}{x^3}$ 得 $\\frac{2}{x^3}$，对应 `R2`。',
    pitfall_summary: '在 $2x^0$ 与 $2x^{-3}$ 这类没有括号的单项式中，指数只管紧挨着它的字母 $x$，绝不能把系数 $2$ 也跟着算零次幂或倒数！',
    core_understanding: '代数式的运算符号与括号边界决定了法则的选择：差一个加号、乘号或一对括号，调用的就是完全不同的底层代数法则。',
    extension_tip: '对比追问：如果给 `L4` 加上括号变成 $(2x)^0 \\cdot (2x)^{-3}$，结果会变成什么？（答案：$1 \\times \\frac{1}{(2x)^3} = \\frac{1}{8x^3}$。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'L1=2x^3(R3)，L2=x^6(R5)，L3=4x^6(R1)，L4=2/x^3(R2)，R4为干扰项',
    },
    verify: V,
  },
  {
    id: 'q.alg.powers-poly-mul.9',
    topic_id: 'alg.powers-poly-mul',
    role: 'practice',
    question_type: 'error_spot',
    prompt: '小明在化简整式 $(2x - 1)(x + 3) - (-x^2)^3 \\div x^4$ 时写下了如下四步过程，请找出他**最早出错**的一步，并选出该步的正确订正写法：',
    steps: [
      {
        id: 'step1',
        label: '第一步（展开多项式乘法）：原式 $= (2x^2 + 6x - x - 3) - (-x^2)^3 \\div x^4$',
      },
      {
        id: 'step2',
        label: '第二步（合并括号内同类项并算乘方）：$= (2x^2 + 5x - 3) - x^6 \\div x^4$',
      },
      {
        id: 'step3',
        label: '第三步（算同底数幂除法并去括号）：$= 2x^2 + 5x - 3 - x^2$',
      },
      {
        id: 'step4',
        label: '第四步（合并二次同类项）：$= x^2 + 5x - 3$',
      },
    ],
    error_step_id: 'step2',
    correction_options: [
      {
        key: 'A',
        label: '第二步应改为：$= (2x^2 + 5x - 3) - (-x^5) \\div x^4$',
        misconception: '虽然保住了奇次幂的负号，但误将幂的乘方 $(x^2)^3$ 算成了指数相加 $x^{2+3} = x^5$',
      },
      {
        key: 'B',
        label: '第二步应改为：$= (2x^2 + 7x - 3) - (-x^6) \\div x^4$',
        misconception: '括号内合并一次项出错：$+6x - x$ 系数为 $6 - 1 = 5$，不应算成 $+7x$',
      },
      {
        key: 'C',
        label: '第二步应改为：$= (2x^2 + 5x - 3) + (-x^6) \\div x^4$',
        misconception: '在保留括号内 $-x^6$ 负号的同时又把括号外的减号改成了加号，双重变号导致符号再次出错',
      },
      {
        key: 'D',
        label: '第二步应改为：$= (2x^2 + 5x - 3) - (-x^6) \\div x^4$',
      },
    ],
    correct_option: 'D',
    misconception_hint: '$(-x^2)^3$ 可看作 $(-1 \\cdot x^2)^3 = (-1)^3 \\cdot (x^2)^3 = -x^6$，奇次幂负号保留，且与前面的减号暂未抵消，须加括号写成 $- (-x^6) \\div x^4$。',
    solving_tip: '逐行核查括号展开与符号：重点盯住 $(-x^2)^3$ 这个“括号外奇次幂”与前面原有的减号有没有发生混淆。',
    explanation:
      '① 查第一步：$(2x - 1)(x + 3) = 2x \\cdot x + 2x \\cdot 3 - 1 \\cdot x - 1 \\cdot 3 = 2x^2 + 6x - x - 3$，四项无遗漏且符号全对；\n② 查第二步（最早出错处）：括号内 $6x - x = 5x$ 正确，但计算 $(-x^2)^3$ 时，底数含负号且外部指数 $3$ 为奇数，结果应为 $(-1)^3 \\cdot x^{2 \\times 3} = -x^6$！小明丢掉了这个负号写成 $x^6$，正确写法应保留括号外原减号，写为 $(2x^2 + 5x - 3) - (-x^6) \\div x^4$，对应 D；\n③ 后续正确推导：第三步为 $(2x^2 + 5x - 3) - (-x^2) = 2x^2 + 5x - 3 + x^2$，第四步合并得 $3x^2 + 5x - 3$；\n④ 数值代入验算：取 $x = 2$，原式 $= 3 \\times 5 - (-4)^3 \\div 16 = 15 - (-64) \\div 16 = 19$；正确结果 $3 \\times 4 + 10 - 3 = 19$（小明错解得 $11$）。',
    pitfall_summary: '当算式中同时出现“运算减号”和“乘方底数负号”如 $- (-x^2)^3$ 时，务必分两步走：先带括号算出乘方结果 $-(-x^6)$，下一步再负负得正去括号！',
    core_understanding: '区分 $(-x^2)^3 = -x^6$ 与 $(-x^3)^2 = +x^6$ 的核心在于“括号外指数的奇偶性”：括号外是奇数次幂则负号留存，括号外是偶数次幂则负号消去。',
    extension_tip: '变式追问：如果原题中的 $(-x^2)^3$ 换成 $(-x^3)^2$，小明的最终答案 $x^2 + 5x - 3$ 对不对？（答案：那就对了！因为 $(-x^3)^2 = +x^6$。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'step1正确；step2中(-x^2)^3=-x^6丢了负号最早出错，应改为D，最终正确结果为3x^2+5x-3',
    },
    verify: V,
  },

  // =========================================================================
  // Topic 2: alg.quad-radicals-pure (9 questions, 8 distinct types)
  // =========================================================================
  {
    id: 'q.alg.quad-radicals-pure.1',
    topic_id: 'alg.quad-radicals-pure',
    role: 'primary',
    question_type: 'choice',
    prompt: '要使代数式 $\\frac{5}{\\sqrt{x - 4}}$ 在实数范围内有意义，自变量 $x$ 的取值范围是（ ）',
    options: [
      {
        key: 'A',
        label: '$x > 4$',
      },
      {
        key: 'B',
        label: '$x \\ge 4$',
        misconception: '只列出了被开方数 $x - 4 \\ge 0$，忽略了 $\\sqrt{x - 4}$ 处在分母位置不能等于 $0$（须排除 $x = 4$）',
      },
      {
        key: 'C',
        label: '$x \\neq 4$',
        misconception: '只考虑了分式分母不为 $0$，忽略了二次根式被开方数必须非负，当 $x < 4$ 时根号内为负数无意义',
      },
      {
        key: 'D',
        label: '$x < 4$',
        misconception: '列不等式或移项方向弄反：被开方数 $x - 4$ 必须为正数，移项后应为 $x > 4$ 而不是 $x < 4$',
      },
    ],
    correct_option: 'A',
    solving_tip: '同时盯住两道关卡：“二次根式根号内非负”与“分式分母不为零”，把两个条件联立取交集！',
    explanation:
      '① 查二次根式有意义条件：对于 $\\sqrt{x - 4}$，被开方数必须大于或等于 $0$，即 $x - 4 \\ge 0$；\n② 查分式分母有意义条件：由于 $\\sqrt{x - 4}$ 位于分母上，分母绝不能为 $0$，即 $\\sqrt{x - 4} \\neq 0$，也就是 $x - 4 \\neq 0$；\n③ 联立两条件求解：既要 $x - 4 \\ge 0$ 又要 $x - 4 \\neq 0$，合起来就是严格大于零 $x - 4 > 0$，移项解得 $x > 4$；\n④ 边界与特值代入检验：若取 $x = 4$，分母 $\\sqrt{0} = 0$ 无意义（排除含 $x = 4$ 的 B）；若取 $x = 3$，被开方数 $x - 4 = -1 < 0$，二次根式在实数范围内无意义（排除含 $x = 3$ 的 C、D）；若取 $x = 5$，原式 $= \\frac{5}{1} = 5$ 有意义（与 A 一致），故选 A。',
    pitfall_summary: '八年级二次根式定义域头号易错点就是“无脑写 $\\ge$”——只要根号出现在分母上，等号就会让分母归零，必须把 $\\ge$ 收紧为严格 $>$！',
    core_understanding: '代数式有意义的本质是所有局部运算都在实数集内合法：偶次根号锁住“非负”，分母与零负指数幂锁住“非零”，复合式必须取各约束的交集。',
    extension_tip: '综合追问：如果是 $\\frac{\\sqrt{x - 2}}{x - 4}$ 有意义，$x$ 的取值范围是什么？（答案：分子根号得 $x \\ge 2$，分母非零得 $x \\neq 4$，即 $x \\ge 2$ 且 $x \\neq 4$。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'x-4>=0 且 sqrt(x-4)!=0 联立得 x-4>0，解得 x>4',
    },
    verify: V,
  },
  {
    id: 'q.alg.quad-radicals-pure.2',
    topic_id: 'alg.quad-radicals-pure',
    role: 'confirm',
    question_type: 'choice',
    prompt: '下列二次根式中，符合两条判定标准、属于**最简二次根式**的是（ ）',
    options: [
      {
        key: 'A',
        label: '$\\sqrt{12}$',
        misconception: '被开方数 $12 = 4 \\times 3$ 含有能开得尽方的平方因数 $4$，还可继续化简为 $2\\sqrt{3}$',
      },
      {
        key: 'B',
        label: '$\\sqrt{\\frac{1}{2}}$',
        misconception: '被开方数是分数，违反了“被开方数不含分母”的标准，应化简为 $\\frac{\\sqrt{2}}{2}$',
      },
      {
        key: 'C',
        label: '$\\sqrt{a^2b}\\ (a > 0,\\ b > 0)$',
        misconception: '被开方数中含有能开得尽方的因式 $a^2$，还未化到最简，应开出因式化为 $a\\sqrt{b}$',
      },
      {
        key: 'D',
        label: '$\\sqrt{15}$',
      },
    ],
    correct_option: 'D',
    solving_tip: '拿最简二次根式“两把尺子”逐个量：① 根号里有没有分数/小数（分母）？② 根号里能不能拆出 $4, 9, 16, a^2$ 这类平方因子？',
    explanation:
      '① 审 A 项：分解质因数得 $12 = 2^2 \\times 3 = 4 \\times 3$，含有平方因数 $4$，可化为 $2\\sqrt{3}$，不是最简二次根式；\n② 审 B 项：被开方数 $\\frac{1}{2}$ 含有分母 $2$，需分子分母同乘 $2$ 化为 $\\sqrt{\\frac{2}{4}} = \\frac{\\sqrt{2}}{2}$，不是最简二次根式；\n③ 审 C 项：被开方数 $a^2b$ 含平方因式 $a^2$（$a>0$），可化为 $a\\sqrt{b}$，不是最简二次根式；\n④ 审 D 项：$\\sqrt{15}$ 的被开方数是整数（不含分母），且分解因数 $15 = 3 \\times 5$ 不含任何大于 $1$ 的平方因数，两条标准全部达标，故选 D。',
    pitfall_summary: '不要以为被开方数是合数就一定不是最简二次根式（如 $6=2 \\times 3$、$10=2 \\times 5$、$15=3 \\times 5$ 都不含平方因数，全是最简），也别漏看根号内的小数如 $\\sqrt{0.5} = \\sqrt{\\frac{1}{2}}$。',
    core_understanding: '最简二次根式就像分数中的“最简分数”：它是所有二次根式运算的唯一标准终点形式，也是判断同类二次根式能否合并的唯一准绳。',
    extension_tip: '快问快答：$\\sqrt{0.3}$ 是最简二次根式吗？如果不是，怎样化简？（答案：不是，因为 $0.3 = \\frac{3}{10}$ 含分母，应化为 $\\sqrt{\\frac{30}{100}} = \\frac{\\sqrt{30}}{10}$。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '15=3*5无分母且无平方因数；A=2sqrt(3)，B=sqrt(2)/2，C=a*sqrt(b)',
    },
    verify: V,
  },
  {
    id: 'q.alg.quad-radicals-pure.3',
    topic_id: 'alg.quad-radicals-pure',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt: '计算二次根式混合运算：$\\left(\\sqrt{7} + \\sqrt{3}\\right)\\left(\\sqrt{7} - \\sqrt{3}\\right) + \\sqrt{18} \\div \\sqrt{2} - \\left(\\sqrt{5}\\right)^2 = $ ？',
    correct_value: '2',
    input_hint: '直接填写化简后的精确整数结果',
    solving_tip: '观察三部分结构：第一部分是标准“和乘差”平方差结构，第二部分同根号相除，第三部分直接用 $(\\sqrt{a})^2 = a$。',
    explanation:
      '① 第一部分用平方差公式：$(a + b)(a - b) = a^2 - b^2$，故 $(\\sqrt{7} + \\sqrt{3})(\\sqrt{7} - \\sqrt{3}) = (\\sqrt{7})^2 - (\\sqrt{3})^2 = 7 - 3 = 4$；\n② 第二部分用二次根式除法法则：$\\sqrt{18} \\div \\sqrt{2} = \\sqrt{18 \\div 2} = \\sqrt{9} = 3$；\n③ 第三部分用核心性质 $(\\sqrt{a})^2 = a$：因 $5 \\ge 0$，得 $(\\sqrt{5})^2 = 5$；\n④ 汇总有理数加减并验算：原式 $= 4 + 3 - 5 = 2$（也可将 $\\sqrt{18} = 3\\sqrt{2}$，再除以 $\\sqrt{2}$ 同样得 $3$，结果无误）。',
    pitfall_summary: '算 $(\\sqrt{7})^2 - (\\sqrt{3})^2$ 时切忌忘记根号已经被平方抵消，误写成 $\\sqrt{7} - \\sqrt{3}$ 或 $49 - 9 = 40$（把 $\\sqrt{7}$ 的平方错当成 $7$ 的平方）！',
    core_understanding: '整式乘法公式在实数与二次根式域内依然100%适用；共轭根式 $(\\sqrt{a} + \\sqrt{b})(\\sqrt{a} - \\sqrt{b}) = a - b$ 能瞬间消去根号，也是分母有理化的核心工具。',
    extension_tip: '变式追问：利用 $(\\sqrt{7}+\\sqrt{3})(\\sqrt{7}-\\sqrt{3}) = 4$，你能口算出分式 $\\frac{4}{\\sqrt{7} - \\sqrt{3}}$ 分母有理化后的结果吗？（答案：分子分母同乘 $\\sqrt{7}+\\sqrt{3}$，得 $\\sqrt{7}+\\sqrt{3}$。）',
    math_check: {
      kind: 'rational_eval',
      expression: '(7 - 3) + 3 - 5',
      expected: '2',
    },
    verify: V,
  },
  {
    id: 'q.alg.quad-radicals-pure.4',
    topic_id: 'alg.quad-radicals-pure',
    role: 'practice',
    question_type: 'fill_blank',
    prompt: '已知实数 $a$ 满足 $1 < a < 4$，化简二次根式：$\\sqrt{(a - 1)^2} + \\sqrt{(a - 4)^2} = $ ____（请填写化简后的最简代数式或常数）。',
    accepted_answers: ['3'],
    placeholder: '请填写化简后的最简结果',
    misconception_hint: '不能直接去掉根号和平方写成 $(a - 1) + (a - 4) = 2a - 5$！必须先写成 $|a - 1| + |a - 4|$，因 $a < 4$，$|a - 4| = 4 - a$。',
    solving_tip: '见到“根号套平方”$\\sqrt{A^2}$，第一步永远先换成绝对值 $|A|$，再借 $1 < a < 4$ 判断每个绝对值里面的正负号！',
    explanation:
      '① 套用性质转化为绝对值：由 $\\sqrt{x^2} = |x|$，原式 $= |a - 1| + |a - 4|$；\n② 利用 $1 < a < 4$ 判断正负号：因为 $a > 1$，所以 $a - 1 > 0$（正数的绝对值是它本身）；因为 $a < 4$，所以 $a - 4 < 0$（负数的绝对值是它的相反数）；\n③ 脱去绝对值符号并合并：$|a - 1| + |a - 4| = (a - 1) + [-(a - 4)] = a - 1 + 4 - a = 3$；\n④ 特值代入验算：在 $1 < a < 4$ 内任取 $a = 2$，原式 $= \\sqrt{(2 - 1)^2} + \\sqrt{(2 - 4)^2} = \\sqrt{1} + \\sqrt{4} = 1 + 2 = 3$，结果恒为常数 $3$。',
    pitfall_summary: '高达半数初二学生会漏写绝对值过渡步，直接把 $\\sqrt{(a - 4)^2}$ 写成 $a - 4$，得出错误答案 $2a - 5$（当 $a=2$ 时 $2a-5=-1 < 0$，两个算术平方根相加怎么可能是负数！）。',
    core_understanding: '性质 $\\sqrt{a^2} = |a|$ 将八年级二次根式与七年级有理数绝对值紧密打通，体现了算术平方根“双重非负性”中输出值恒非负的刚性约束。',
    extension_tip: '区间变式：如果条件改为 $a > 4$，同一个式子 $\\sqrt{(a - 1)^2} + \\sqrt{(a - 4)^2}$ 化简结果又是什么？（答案：两项均正，$(a - 1) + (a - 4) = 2a - 5$。）',
    math_check: {
      kind: 'rational_eval',
      expression: '(2 - 1) + (4 - 2)',
      expected: '3',
    },
    verify: V,
  },
  {
    id: 'q.alg.quad-radicals-pure.5',
    topic_id: 'alg.quad-radicals-pure',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '下列二次根式的性质应用与四则运算中，计算**正确**的有（ ）（多选）',
    options: [
      {
        key: 'A',
        label: '$\\sqrt{2} + \\sqrt{3} = \\sqrt{5}$',
        misconception: '二次根式加减绝不能把被开方数直接相加！$\\sqrt{2}$ 与 $\\sqrt{3}$ 被开方数不同，无法合并',
      },
      {
        key: 'B',
        label: '$\\sqrt{12} - \\sqrt{3} = \\sqrt{3}$',
      },
      {
        key: 'C',
        label: '$(\\sqrt{3} + 1)^2 = 4 + 2\\sqrt{3}$',
      },
      {
        key: 'D',
        label: '$\\sqrt{(-5)^2} = -5$',
        misconception: '违背了算术平方根非负性 $\\sqrt{a^2} = |a| \\ge 0$：$\\sqrt{(-5)^2} = \\sqrt{25} = 5$，绝不等于 $-5$',
      },
    ],
    correct_options: ['B', 'C'],
    misconception_hint: '牢记三点：不同被开方数的最简根式不能相加；完全平方展开有中间项 $2ab$；算术平方根开出来的数永远非负。',
    solving_tip: '重点排查 A 项是否犯了“被开方数强行相加”大忌、B 项化简后是否为同类二次根式、C 项完全平方中间项、D 项结果符号。',
    explanation:
      '① 判 A 项：$\\sqrt{2} \\approx 1.414$，$\\sqrt{3} \\approx 1.732$，和约为 $3.146$，而 $\\sqrt{5} \\approx 2.236$，显然不等！两者均已是最简且被开方数不同，无法合并，A 错；\n② 判 B 项：先化最简 $\\sqrt{12} = \\sqrt{4 \\times 3} = 2\\sqrt{3}$，再合并同类二次根式 $2\\sqrt{3} - \\sqrt{3} = (2 - 1)\\sqrt{3} = \\sqrt{3}$，B 正确；\n③ 判 C 项：由完全平方公式 $(a+b)^2 = a^2 + 2ab + b^2$，得 $(\\sqrt{3})^2 + 2 \\times \\sqrt{3} \\times 1 + 1^2 = 3 + 2\\sqrt{3} + 1 = 4 + 2\\sqrt{3}$，C 正确；\n④ 判 D 项：$\\sqrt{(-5)^2} = |-5| = 5 \\neq -5$，D 错。综上选 B、C。',
    pitfall_summary: '初学者常把乘法法则 $\\sqrt{2} \\times \\sqrt{3} = \\sqrt{6}$ 错误迁移到加法上写出 $\\sqrt{2} + \\sqrt{3} = \\sqrt{5}$；记住“乘除看根号内，加减看系数外”！',
    core_understanding: '同类二次根式合并的本质就是乘法分配律 $m\\sqrt{a} + n\\sqrt{a} = (m + n)\\sqrt{a}$，它与整式加减中的 $mx + nx = (m + n)x$ 共享完全一致的代数结构。',
    extension_tip: '变式追问：计算 $(\\sqrt{3} - 1)^2$ 的结果是多少？（答案：$(\\sqrt{3})^2 - 2\\sqrt{3} + 1^2 = 4 - 2\\sqrt{3}$。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'A不能合并；B中2sqrt(3)-sqrt(3)=sqrt(3)正确；C展开3+2sqrt(3)+1=4+2sqrt(3)正确；D应为5',
    },
    verify: V,
  },
  {
    id: 'q.alg.quad-radicals-pure.6',
    topic_id: 'alg.quad-radicals-pure',
    role: 'practice',
    question_type: 'true_false',
    prompt: '【判断正误】虽然 $\\sqrt{8}$ 与 $\\sqrt{\\frac{1}{2}}$ 表面上的被开方数分别是 $8$ 和 $\\frac{1}{2}$，但将它们分别化为最简二次根式后可得 $2\\sqrt{2}$ 与 $\\frac{\\sqrt{2}}{2}$，被开方数均为 $2$，因此它们的和可以合并为 $\\frac{5\\sqrt{2}}{2}$。',
    correct_boolean: true,
    misconception_hint: '判断二次根式能否合并绝不能只看化简前的“表面长相”，必须先化为最简二次根式后再比对被开方数！',
    solving_tip: '亲手将 $\\sqrt{8}$ 与 $\\sqrt{\\frac{1}{2}}$ 各自化为最简二次根式，核对它们的被开方数是否相同、系数相加是否等于 $\\frac{5}{2}$。',
    explanation:
      '① 化简第一个根式：$\\sqrt{8} = \\sqrt{4 \\times 2} = 2\\sqrt{2}$，最简形式下被开方数为 $2$，系数为 $2$；\n② 化简第二个根式：$\\sqrt{\\frac{1}{2}} = \\sqrt{\\frac{1 \\times 2}{2 \\times 2}} = \\sqrt{\\frac{2}{4}} = \\frac{\\sqrt{2}}{2}$，最简形式下被开方数同样为 $2$，系数为 $\\frac{1}{2}$；\n③ 合并同类二次根式：两者被开方数均为 $2$，把有理数系数相加得 $\\left(2 + \\frac{1}{2}\\right)\\sqrt{2} = \\frac{5}{2}\\sqrt{2} = \\frac{5\\sqrt{2}}{2}$；\n④ 结论核验：题干关于化简过程、同类判定及合并结果的叙述完全正确。',
    pitfall_summary: '很多同学一瞥眼看到 $8 \\neq \\frac{1}{2}$ 就草率断定“不是同类二次根式，不能相加”，忽略了“先化最简、再判同类”的前置规则。',
    core_understanding: '任何正有理数乘一个平方数（或除以一个平方数）都不会改变它开方后剩余的无理数核（如 $8 = 2^2 \\times 2$，$\\frac{1}{2} = \\left(\\frac{1}{2}\\right)^2 \\times 2$，无理数核都是 $\\sqrt{2}$）。',
    extension_tip: '顺势追问：如果求它们的差 $\\sqrt{8} - \\sqrt{\\frac{1}{2}}$，结果是多少？（答案：$\\left(2 - \\frac{1}{2}\\right)\\sqrt{2} = \\frac{3\\sqrt{2}}{2}$。）',
    math_check: {
      kind: 'rational_eval',
      expression: '2 + 1 / 2',
      expected: '5/2',
    },
    verify: V,
  },
  {
    id: 'q.alg.quad-radicals-pure.7',
    topic_id: 'alg.quad-radicals-pure',
    role: 'practice',
    question_type: 'step_order',
    prompt: '请将计算二次根式四则混合运算 $\\sqrt{48} \\div \\sqrt{3} - \\sqrt{\\frac{1}{2}} \\times \\sqrt{24} + \\sqrt{27}$ 的四个步骤按正确先后顺序排列：',
    items: [
      {
        id: 's2',
        label: '开出平方数并将各根式化为最简二次根式：$\\sqrt{16} = 4$，$\\sqrt{12} = 2\\sqrt{3}$，$\\sqrt{27} = 3\\sqrt{3}$',
      },
      {
        id: 's4',
        label: '保留有理数项 $4$，合并同类二次根式系数得出最简答案：$= 4 + (-2 + 3)\\sqrt{3} = 4 + \\sqrt{3}$',
      },
      {
        id: 's1',
        label: '按先乘除后加减顺序合并乘除根号：原式 $= \\sqrt{48 \\div 3} - \\sqrt{\\frac{1}{2} \\times 24} + \\sqrt{27} = \\sqrt{16} - \\sqrt{12} + \\sqrt{27}$',
      },
      {
        id: 's3',
        label: '回代加减算式并区分有理数与同类二次根式：原式 $= 4 - 2\\sqrt{3} + 3\\sqrt{3}$',
      },
    ],
    correct_order: ['s1', 's2', 's3', 's4'],
    misconception_hint: '遵循“一算乘除同根号约分、二化最简二次根式、三回代分类、四合并同类根式（有理数与无理数不混加）”的标准流程。',
    solving_tip: '先做乘除法合并根号（不必急着先对 $\\sqrt{\\frac{1}{2}}$ 分母有理化，同根号乘 $24$ 直接约掉分母更快！），再化最简，最后合并加减。',
    explanation:
      '① 第一步排 `s1`（先算乘除）：利用 $\\frac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\frac{a}{b}}$ 和 $\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{ab}$，直接算根号内 $48 \\div 3 = 16$、$\\frac{1}{2} \\times 24 = 12$，省去繁琐分母有理化；\n② 第二步排 `s2`（化为最简）：$\\sqrt{16} = 4$，$\\sqrt{12} = \\sqrt{4 \\times 3} = 2\\sqrt{3}$，$\\sqrt{27} = \\sqrt{9 \\times 3} = 3\\sqrt{3}$；\n③ 第三步排 `s3`（回代算式）：将化简结果代回原加减式，得 $4 - 2\\sqrt{3} + 3\\sqrt{3}$；\n④ 第四步排 `s4`（合并收尾）：有理数 $4$ 独立保留，后两项合并为 $(-2 + 3)\\sqrt{3} = \\sqrt{3}$，最终得 $4 + \\sqrt{3}$（切忌继续加成 $5\\sqrt{3}$！）。',
    pitfall_summary: '算到最后一步 $4 + \\sqrt{3}$ 时，务必管住手：有理数 $4$ 与无理数 $1\\sqrt{3}$ 不是同类项，绝不能把 $4$ 和系数 $1$ 相加写成 $5\\sqrt{3}$！',
    core_understanding: '二次根式乘除运算中“先同根号约分、后开方化简”往往比“先逐个化简再乘除”计算量小一半，是根式巧算的核心提速技巧。',
    extension_tip: '巧算练习：用同样技巧口算 $\\sqrt{\\frac{2}{3}} \\times \\sqrt{27}$ 是多少？（答案：$\\sqrt{\\frac{2}{3} \\times 27} = \\sqrt{18} = 3\\sqrt{2}$。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 's1同根号乘除得sqrt(16)-sqrt(12)+sqrt(27) -> s2化最简 -> s3回代4-2sqrt(3)+3sqrt(3) -> s4合并得4+sqrt(3)',
    },
    verify: V,
  },
  {
    id: 'q.alg.quad-radicals-pure.8',
    topic_id: 'alg.quad-radicals-pure',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将左侧四个典型二次根式算式与右侧对应的最简结果进行一对一配对（右侧含一个符号错解干扰项）：',
    left_items: [
      { id: 'L1', label: '$\\sqrt{18}$' },
      { id: 'L2', label: '$\\sqrt{\\frac{1}{3}}$' },
      { id: 'L3', label: '$\\sqrt{(2 - \\sqrt{5})^2}$' },
      { id: 'L4', label: '$(\\sqrt{5} + \\sqrt{3})(\\sqrt{5} - \\sqrt{3})$' },
    ],
    right_options: [
      { id: 'R1', label: '$\\frac{\\sqrt{3}}{3}$' },
      { id: 'R2', label: '$2$' },
      { id: 'R3', label: '$2 - \\sqrt{5}$' },
      { id: 'R4', label: '$3\\sqrt{2}$' },
      { id: 'R5', label: '$\\sqrt{5} - 2$' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R4' },
      { left_id: 'L2', right_id: 'R1' },
      { left_id: 'L3', right_id: 'R5' },
      { left_id: 'L4', right_id: 'R2' },
    ],
    misconception_hint: '特别警惕 `L3`：因为 $2 = \\sqrt{4} < \\sqrt{5}$，所以 $2 - \\sqrt{5} < 0$，开平方后必须是非负数 $|2 - \\sqrt{5}| = \\sqrt{5} - 2$，绝不能选 `R3`！',
    solving_tip: '依次运用“开出最大平方因数、根号内分子分母配平方、比较大小脱绝对值、平方差公式”四招逐个击破。',
    explanation:
      '① 配 `L1`：$\\sqrt{18} = \\sqrt{9 \\times 2} = 3\\sqrt{2}$，对应 `R4`；\n② 配 `L2`：$\\sqrt{\\frac{1}{3}} = \\sqrt{\\frac{1 \\times 3}{3 \\times 3}} = \\frac{\\sqrt{3}}{3}$，消去根号内分母，对应 `R1`；\n③ 配 `L3`：由 $\\sqrt{a^2} = |a|$ 得 $\\sqrt{(2 - \\sqrt{5})^2} = |2 - \\sqrt{5}|$；比较大小知 $2 = \\sqrt{4} < \\sqrt{5}$，故 $2 - \\sqrt{5} < 0$，取相反数得 $\\sqrt{5} - 2$，对应 `R5`（`R3` 为负数，是漏加绝对值的典型错解）；\n④ 配 `L4`：套平方差公式 $(\\sqrt{5})^2 - (\\sqrt{3})^2 = 5 - 3 = 2$，对应 `R2`。',
    pitfall_summary: '比较一个整数与二次根式大小（如 $2$ 与 $\\sqrt{5}$）时，把整数平方送回根号内化成 $2 = \\sqrt{4}$ 再比被开方数 $4 < 5$，一秒就能看清正负，绝不会脱错绝对值。',
    core_understanding: '这四组配对浓缩了第19章《二次根式》的四块基石：积的算术平方根化简、商的算术平方根去分母、$\\sqrt{a^2}=|a|$ 非负性以及共轭根式有理化。',
    extension_tip: '举一反三：请用“整数送进根号法”化简 $\\sqrt{(3 - \\sqrt{10})^2}$。（答案：因 $3 = \\sqrt{9} < \\sqrt{10}$，结果是 $\\sqrt{10} - 3$。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'L1=3sqrt(2)(R4)，L2=sqrt(3)/3(R1)，L3=sqrt(5)-2(R5)，L4=5-3=2(R2)，R3为负值干扰项',
    },
    verify: V,
  },
  {
    id: 'q.alg.quad-radicals-pure.9',
    topic_id: 'alg.quad-radicals-pure',
    role: 'practice',
    question_type: 'error_spot',
    prompt: '小华在计算二次根式混合运算 $(\\sqrt{6} - \\sqrt{2})^2 + \\sqrt{24} \\div \\sqrt{2}$ 时写下了如下四步过程，请找出她**最早出错**的一步，并选出正确的订正方案：',
    steps: [
      {
        id: 'step1',
        label: '第一步（展开完全平方并合并除法根号）：原式 $= [(\\sqrt{6})^2 - 2 \\times \\sqrt{6} \\times \\sqrt{2} + (\\sqrt{2})^2] + \\sqrt{24 \\div 2}$',
      },
      {
        id: 'step2',
        label: '第二步（算平方与根号内乘除并初步合并）：$= (6 - 2\\sqrt{12} + 2) + \\sqrt{12} = 8 - \\sqrt{12}$',
      },
      {
        id: 'step3',
        label: '第三步（将 $\\sqrt{12}$ 化为最简二次根式）：因为 $12 = 4 \\times 3$，将因数 $4$ 移到根号外，得 $= 8 - 4\\sqrt{3}$',
      },
      {
        id: 'step4',
        label: '第四步（合并得出最终得数）：$= (8 - 4)\\sqrt{3} = 4\\sqrt{3}$',
      },
    ],
    error_step_id: 'step3',
    correction_options: [
      {
        key: 'A',
        label: '第三步应改为：由 $\\sqrt{12} = \\sqrt{4 \\times 3} = 2\\sqrt{3}$ 得 $= 8 - 2\\sqrt{3}$，第四步再合并得 $6\\sqrt{3}$',
        misconception: '虽然正确把 $\\sqrt{12}$ 化成了 $2\\sqrt{3}$，但随后又犯了把有理数 $8$ 与无理数 $-2\\sqrt{3}$ 强行合并为 $6\\sqrt{3}$ 的错误',
      },
      {
        key: 'B',
        label: '第三步应改为：由 $\\sqrt{12} = \\sqrt{4 \\times 3} = 2\\sqrt{3}$ 得 $= 8 - 2\\sqrt{3}$（已是最简结果，有理数与根式不能再合并）',
      },
      {
        key: 'C',
        label: '第三步应改为：由 $\\sqrt{12} = \\sqrt{6 \\times 2} = 6\\sqrt{2}$ 得 $= 8 - 6\\sqrt{2}$',
        misconception: '分解出的因数 $6$ 并不是完全平方数，更不能不开平方就直接搬到根号外面',
      },
      {
        key: 'D',
        label: '第三步应改为：由 $\\sqrt{12} = \\sqrt{9 + 3} = 3 + \\sqrt{3}$ 得 $= 8 - (3 + \\sqrt{3}) = 5 - \\sqrt{3}$',
        misconception: '严重违背开方运算规则：被开方数拆成两数相加时绝不能分别开方，$\\sqrt{a + b} \\neq \\sqrt{a} + \\sqrt{b}$',
      },
    ],
    correct_option: 'B',
    misconception_hint: '把根号内的平方因数 $4$ 移到根号外时必须开算术平方根 $\\sqrt{4} = 2$（即 $\\sqrt{12} = 2\\sqrt{3}$），且 $8 - 2\\sqrt{3}$ 已无法继续合并！',
    solving_tip: '从第一步起逐行核验恒等变形：注意小华在第三步和第四步其实连犯了两处错，题目问的是**最早出错**的那一步！',
    explanation:
      '① 查第一步：完全平方公式 $(a - b)^2 = a^2 - 2ab + b^2$ 展开无误，后面 $\\sqrt{24} \\div \\sqrt{2} = \\sqrt{24 \\div 2}$ 正确；\n② 查第二步：$(\\sqrt{6})^2 = 6$，$(\\sqrt{2})^2 = 2$，$6 + 2 = 8$，且 $-2\\sqrt{12} + \\sqrt{12} = (-2 + 1)\\sqrt{12} = -\\sqrt{12}$，化为 $8 - \\sqrt{12}$ 完全正确；\n③ 查第三步（最早出错处）：$\\sqrt{12} = \\sqrt{4 \\times 3} = \\sqrt{4} \\times \\sqrt{3} = 2\\sqrt{3}$，因数 $4$ 开出根号后必须变成它的算术平方根 $2$，小华没开方直接照搬 $4$ 写成了 $4\\sqrt{3}$，最早在 `step3` 出错；\n④ 查收尾与排除干扰：订正第三步后得 $8 - 2\\sqrt{3}$，因 $8$ 是有理数、$-2\\sqrt{3}$ 是无理数，不能像第四步或 A 项那样强行相减，故 $8 - 2\\sqrt{3}$ 已是最终最简结果，选 B。',
    pitfall_summary: '这道题同时解剖了两大顽疾：① 化简 $\\sqrt{a^2b}$ 时忘了给 $a^2$ 开方直接抄 $a^2\\sqrt{b}$；② 算完总觉得“两项放在一起不像算完”，非要把 $8 - 2\\sqrt{3}$ 捏成 $6\\sqrt{3}$。',
    core_understanding: '化简的依据是积的算术平方根性质 $\\sqrt{a \\cdot b} = \\sqrt{a} \\cdot \\sqrt{b}\\ (a \\ge 0, b \\ge 0)$，只有乘积才能拆根号且拆出项必须开方；而形如 $p + q\\sqrt{r}$ 的实数本身就是最简精确值。',
    extension_tip: '估算检验：用 $\\sqrt{6} \\approx 2.45, \\sqrt{2} \\approx 1.41, \\sqrt{3} \\approx 1.73$ 估一下原式和 $8 - 2\\sqrt{3}$ 是否一致？（答案：原式 $\\approx 1.04^2 + 2 \\times 1.73 \\approx 1.08 + 3.46 = 4.54$，$8 - 2 \\times 1.73 = 4.54$，严丝合缝！）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'step1与step2恒等=8-sqrt(12)；step3误把sqrt(4*3)化为4sqrt(3)最早出错，正确结果为8-2sqrt(3)选B',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'math-mid8-alg-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
