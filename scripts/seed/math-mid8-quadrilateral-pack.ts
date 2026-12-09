import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 课程扩充教研组（双人核验）',
  date: '2026-12-08',
};

const TOPICS: Topic[] = [
  {
    id: 'geo.polygon-parallelogram',
    subject: 'math',
    name: '多边形内角和外角和、平行四边形性质判定与中位线定理',
    grade: 8,
    stage: '初中',
    module: 'geometry',
    standard:
      '掌握 $n$ 边形内角和定理 $(n - 2) \\times 180^\\circ$ 与外角和恒等于 $360^\\circ$，掌握平行四边形的对边、对角、对角线性质与五大判定定理，掌握三角形中位线定理并能综合求解与证明',
    curriculum_ref:
      "课标（2022）第四学段·图形的性质；人教版（2024）八年级下册第二十一章 21.1《四边形及多边形》、21.2《平行四边形》（含三角形中位线）",
    mastery:
      '能灵活运用外角和 $360^\\circ$ 反求正多边形边数，利用平行四边形对角线互相平分转化三角形周长差与三边取值范围，准确辨析五大判定定理（识别“一组对边平行、另一组对边相等”的等腰梯形反例），并能识别或构造三角形中位线实现平行与倍半线段转化',
    study_guide: {
      concept_plain:
        "从 $n$ 边形的一个顶点出发画对角线，可以把它分成 $(n - 2)$ 个三角形，所以 $n$ 边形的内角和是 $(n - 2) \\times 180^\\circ$；任意多边形的外角和都是 $360^\\circ$。平行四边形的对边平行且相等、对角相等、对角线互相平分。连接三角形两边中点的线段叫中位线，它平行于第三边，并且等于第三边的一半。",
      core_rules: [
        '多边形内外角规则：$n$ 边形内角和 $= (n - 2) \\times 180^\\circ$，任意凸多边形外角和恒等于 $360^\\circ$；已知正多边形每个内角或外角求边数 $n$，先转外角用 $n = \\frac{360^\\circ}{\\text{每个外角}}$ 快速解决！',
        '平行四边形三维性质：对边平行且相等；对角相等、邻角互补（和为 $180^\\circ$）；两条对角线互相平分（$OA = OC = \\frac{1}{2}AC$，$OB = OD = \\frac{1}{2}BD$）。',
        '平行四边形五大判定：两组对边分别平行；两组对边分别相等；**同一组**对边平行且相等；两组对角分别相等；对角线互相平分（严防陷阱：一组平行、另一组相等可能是等腰梯形！）。',
        '三角形中位线定理：连接三角形两边中点的线段平行于第三边，且等于第三边的一半（$DE \\parallel BC$ 且 $DE = \\frac{1}{2}BC$，同时给出位置平行与数量折半两个结论）。',
      ],
      steps: [
        '求正多边形边数或角度：遇到“正多边形每个内角为 $\\alpha$”，先用邻补角算每个外角 $180^\\circ - \\alpha$，再用 $360^\\circ \\div (180^\\circ - \\alpha)$ 一步求出边数 $n$。',
        '解平行四边形对角线与周长题：遇对角线分出相邻两小三角形（如 $\\triangle AOB$ 与 $\\triangle BOC$）的周长差，消去公共边和相等半对角线后直接转化为两邻边之差；求边或对角线范围时，必须先把对角线除以 $2$ 再进 $\\triangle AOB$ 列三边不等式。',
        '判定平行四边形对号入座：先盘点已知是边、角还是对角线条件——若已有一组对边平行，要么补证另一组对边平行，要么补证**同一组**对边相等；若涉及对角线共中心，优先连接另一对角线证“对角线互相平分”。',
        '见中点联想中位线：题干出现两个中点，或平行四边形对角线交点 $O$（天然是两条对角线的中点）搭配某边中点 $M$ 时，立刻用三角形中位线定理得 $OM = \\frac{1}{2}$ 邻边。',
      ],
      pitfall:
        '1. 平行四边形判定头号错误：把“一组对边平行，另一组对边相等”误判为平行四边形，忽略了经典反例**等腰梯形**；2. 已知平行四边形两条对角线求边的取值范围时，忘记先把对角线长度折半再列三角形三边不等式。',
      parent_tip:
        "用两根一样长的牙签做两腰、两支一长一短的笔做上下底，在桌上摆出一个等腰梯形，问孩子：“一组对边平行，另一组对边相等，它是平行四边形吗？”看过这个反例，孩子就记住了这样的条件不能判定平行四边形。",
      worked_example: {
        problem:
          '已知平行四边形 $ABCD$ 的周长为 $36\\text{ cm}$，对角线 $AC$、$BD$ 相交于点 $O$，$\\triangle AOB$ 的周长比 $\\triangle BOC$ 的周长大 $4\\text{ cm}$。点 $E$ 是边 $CD$ 的中点，连接 $OE$，求边 $AB$、$BC$ 的长以及线段 $OE$ 的长。',
        walkthrough: [
          '由平行四边形周长求两邻边之和：因为平行四边形对边相等（$AB = CD$，$AD = BC$），所以 $AB + BC = \\frac{36}{2} = 18\\text{ (cm)}$。',
          '由对角线互相平分转化周长差：因为 $OA = OC$ 且 $OB$ 为公共边，所以 $C_{\\triangle AOB} - C_{\\triangle BOC} = (AB + OA + OB) - (BC + OC + OB) = AB - BC = 4\\text{ (cm)}$；联立 $AB + BC = 18$ 与 $AB - BC = 4$，解得 $AB = 11\\text{ cm}$，$BC = 7\\text{ cm}$。',
          '识别三角形中位线求 $OE$：对角线交点 $O$ 是 $BD$ 的中点，又点 $E$ 是 $CD$ 的中点，故 $OE$ 是 $\\triangle BCD$ 的中位线，得 $OE = \\frac{1}{2}BC = \\frac{1}{2} \\times 7 = 3.5\\text{ (cm)}$。',
        ],
        answer: '$AB = 11\\text{ cm}$，$BC = 7\\text{ cm}$，线段 $OE = 3.5\\text{ cm}$。',
      },
      mistake_contrast: {
        wrong:
          '在四边形 $ABCD$ 中，证得 $AD \\parallel BC$ 且 $AB = CD$，直接下结论：“由一组对边平行且一组对边相等，判定四边形 $ABCD$ 是平行四边形”',
        correct:
          '判定定理要求“同一组对边平行且相等”（即 $AD \\parallel BC$ 且 $AD = BC$）；若 $AD \\parallel BC$ 而另一组对边 $AB = CD$，该四边形可能是等腰梯形，不能判定为平行四边形',
        analysis:
          '用“平行 + 相等”判定平行四边形时，平行与相等必须作用于同一组对边，才能通过连接对角线构造 SAS 全等三角形；异组搭配只能形成 SSA，存在等腰梯形反例。',
      },
      quick_checks: [
        {
          question:
            '一个正多边形的每个内角都是 $140^\\circ$，怎样不解内角和方程、三秒钟口算出它是正几边形？',
          answer:
            '先用邻补角算出每个外角为 $180^\\circ - 140^\\circ = 40^\\circ$，再利用任意多边形外角和恒为 $360^\\circ$，算 $360^\\circ \\div 40^\\circ = 9$，它是正九边形。',
        },
        {
          question:
            '平行四边形两条对角线的交点 $O$ 与边 $BC$ 的中点 $M$ 连成的线段 $OM$，与边 $AB$ 有什么位置关系和数量关系？为什么？',
          answer:
            '$OM \\parallel AB$ 且 $OM = \\frac{1}{2}AB$；因为平行四边形对角线互相平分，点 $O$ 是 $AC$ 的中点，结合 $M$ 是 $BC$ 的中点知 $OM$ 是 $\\triangle ABC$ 的中位线。',
        },
      ],
    },
    verify: V,
  },
  {
    id: 'geo.rect-rhombus-square',
    subject: 'math',
    name: '矩形（直角三角形斜边中线）、菱形与正方形的性质和判定',
    grade: 8,
    stage: '初中',
    module: 'geometry',
    standard:
      '掌握矩形、菱形、正方形的特有性质与阶梯判定定理，掌握“直角三角形斜边上的中线等于斜边的一半”及菱形面积双公式 $S = ah = \\frac{1}{2}d_1 d_2$，能严密辨析特殊四边形判定命题真假',
    curriculum_ref:
      "课标（2022）第四学段·图形的性质；人教版（2024）八年级下册第二十一章 21.3《特殊的平行四边形》（矩形、菱形、正方形）",
    mastery:
      '能运用矩形对角线相等及直角三角形斜边中线定理转化等腰三角形求边角，运用菱形对角线互相垂直平分结合勾股定理与面积双公式 $S = ah = \\frac{1}{2}d_1 d_2$ 求边长、面积与高，掌握正方形分出 4 个全等等腰直角三角形的性质，并能严格区分“平行四边形底盘”与“普通四边形底盘”下的判定真伪',
    study_guide: {
      concept_plain:
        "矩形、菱形、正方形都是特殊的平行四边形。有一个角是直角的平行四边形是矩形，矩形的对角线相等；由此可得：直角三角形斜边上的中线等于斜边的一半。有一组邻边相等的平行四边形是菱形，菱形的对角线互相垂直。正方形既是矩形，又是菱形，具有它们的全部性质。",
      core_rules: [
        '矩形性质与斜边中线推论：矩形四个角都是 $90^\\circ$，对角线相等且互相平分（$OA = OB = OC = OD$，分出等腰三角形）；核心推论：**直角三角形斜边上的中线等于斜边的一半**（$CD = \\frac{1}{2}AB$）。',
        '菱形性质与半对角线勾股：菱形四条边相等，对角线互相垂直平分且每条对角线平分一组对角；两条半对角线 $\\frac{d_1}{2}$、$\\frac{d_2}{2}$ 与边长 $a$ 满足勾股定理 $\\left(\\frac{d_1}{2}\\right)^2 + \\left(\\frac{d_2}{2}\\right)^2 = a^2$。',
        '菱形面积双公式与等积求高：$S_{\\text{菱形}} = a \\cdot h = \\frac{1}{2} d_1 d_2$（底乘高 $=$ 两对角线乘积的一半）；求菱形的高 $h$ 必用等积法 $h = \\frac{d_1 d_2}{2a}$。',
        '正方形性质与阶梯判定规则：正方形对角线相等且互相垂直平分，分出 $4$ 个全等的等腰直角三角形（$d = \\sqrt{2}a$，$S = a^2 = \\frac{1}{2}d^2$）；用“对角线相等”判矩形或“对角线垂直”判菱形，底盘必须是**平行四边形**（普通四边形全为假命题！）。',
      ],
      steps: [
        '遇直角三角形斜边中点：立刻连斜边中线标出 $CD = AD = BD = \\frac{1}{2}AB$，既可由中线与斜边互算长度，也可拆成两个等腰三角形导角。',
        '遇矩形对角线夹角为 $60^\\circ$（或 $120^\\circ$）：由 $OA = OB$ 确定有一个角为 $60^\\circ$ 的等腰三角形必为**等边三角形**，立得“矩形短边 $=$ 半对角线”，再用勾股定理算长边。',
        '遇菱形对角线计算：第一步先把两条对角线**除以 $2$** 得半对角线，进 $\\frac{1}{4}$ 直角三角形用勾股定理求边长 $a$；求高时用等积式 $a \\cdot h = \\frac{1}{2}d_1 d_2$ 反解 $h$。',
        '辨析或证明特殊四边形：先圈出已知底盘是“四边形”“平行四边形”“矩形”还是“菱形”——若从普通四边形用对角线判定，必须先证“对角线互相平分”（升级为平行四边形），再加“相等”或“垂直”。',
      ],
      pitfall:
        '1. 忽视判定底盘：误把“对角线相等的**四边形**是矩形”（反例：等腰梯形）和“对角线互相垂直的**四边形**是菱形”（反例：筝形）当成真命题；2. 在菱形中用勾股定理求边长时忘记先把对角线长度折半，或用对角线求面积时漏乘 $\\frac{1}{2}$。',
      parent_tip:
        "把两支长短不同的笔十字交叉放在桌上，让交点偏向一端（四个端点连起来像风筝），问孩子：“对角线互相垂直了，它是菱形吗？”孩子会发现不是——对角线还必须互相平分。",
      worked_example: {
        problem:
          '已知菱形 $ABCD$ 的两条对角线 $AC = 12\\text{ cm}$，$BD = 16\\text{ cm}$，两条对角线相交于点 $O$。过点 $D$ 作 $DH \\perp AB$ 于点 $H$，求菱形 $ABCD$ 的周长、面积以及边 $AB$ 上的高 $DH$ 的长。',
        walkthrough: [
          '折半对角线用勾股求边长与周长：由菱形对角线互相垂直平分，得 $\\angle AOB = 90^\\circ$，$OA = \\frac{1}{2}AC = 6\\text{ cm}$，$OB = \\frac{1}{2}BD = 8\\text{ cm}$；在 $\\text{Rt}\\triangle AOB$ 中，$AB = \\sqrt{6^2 + 8^2} = 10\\text{ cm}$，故菱形周长 $= 4 \\times 10 = 40\\text{ (cm)}$。',
          '用对角线面积公式求菱形面积：$S_{\\text{菱形 }ABCD} = \\frac{1}{2} \\times AC \\times BD = \\frac{1}{2} \\times 12 \\times 16 = 96\\text{ (cm}^2\\text{)}$。',
          '用菱形面积双公式（等积法）求高 $DH$：因为 $S_{\\text{菱形 }ABCD} = AB \\cdot DH = 96$，代入 $AB = 10\\text{ cm}$ 得 $10 \\cdot DH = 96$，解得 $DH = 9.6\\text{ cm}$。',
        ],
        answer: '菱形周长为 $40\\text{ cm}$，面积为 $96\\text{ cm}^2$，高 $DH = 9.6\\text{ cm}$。',
      },
      mistake_contrast: {
        wrong:
          '认为命题“对角线相等且互相垂直的四边形一定是正方形”是真命题',
        correct:
          '该命题是假命题！缺少“对角线互相平分”的前提：若两条等长线段垂直相交但交点不在中点（例如对称筝形），围成的四边形甚至不是平行四边形；正确表述为“对角线相等且互相垂直平分的四边形是正方形”',
        analysis:
          '正方形的对角线需同时满足三项独立属性：① 互相平分（保证是平行四边形）、② 相等（升级为矩形）、③ 互相垂直（升级为菱形），三者缺一不可。',
      },
      quick_checks: [
        {
          question:
            '在 $\\text{Rt}\\triangle ABC$ 中，$\\angle C = 90^\\circ$，斜边 $AB = 14\\text{ cm}$，点 $M$ 是斜边 $AB$ 的中点，中线 $CM$ 有多长？若 $\\angle C = 80^\\circ$，还能用这个结论吗？',
          answer:
            '当 $\\angle C = 90^\\circ$ 时，由“直角三角形斜边上的中线等于斜边的一半”得 $CM = \\frac{1}{2}AB = 7\\text{ cm}$；若 $\\angle C = 80^\\circ$ 则不是直角三角形，不能使用该推论。',
        },
        {
          question:
            '要将一个已知的矩形判定为正方形，可以补充什么条件？要将一个已知的菱形判定为正方形，又可以补充什么条件？',
          answer:
            '矩形只需补充菱形的特有条件（“有一组邻边相等”或“对角线互相垂直”）；菱形只需补充矩形的特有条件（“有一个角是直角”或“对角线相等”）。',
        },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  { from: 'geo.congruent-triangles', to: 'geo.polygon-parallelogram', strength: 'hard', reason: '连接对角线将平行四边形转化为两个全等三角形是证明平行四边形对边相等、对角相等、对角线互相平分及五大判定定理的根本工具', verify: V },
  { from: 'geo.triangle-angles', to: 'geo.polygon-parallelogram', strength: 'hard', reason: '从 n 边形一个顶点引对角线分成 (n-2) 个三角形推导多边形内角和 (n-2)·180° 直接依赖三角形内角和定理', verify: V },
  { from: 'geo.polygon-parallelogram', to: 'geo.rect-rhombus-square', strength: 'hard', reason: '矩形、菱形、正方形都是在平行四边形基础上增加角或边的特殊条件演化而来，判定时必须严守“先证平行四边形（或矩形/菱形）再加条件”的阶梯关系', verify: V },
  { from: 'geo.isosceles-pythagorean', to: 'geo.rect-rhombus-square', strength: 'hard', reason: '菱形对角线互相垂直将其分为四个全等直角三角形（结合勾股定理求边长与面积），矩形对角线相等构造等腰三角形', verify: V },
];

const QUESTIONS: Question[] = [
  // ==================== 1. geo.polygon-parallelogram (9 questions) ====================
  {
    id: 'q.geo.polygon-parallelogram.1',
    topic_id: 'geo.polygon-parallelogram',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '已知一个正多边形的内角和等于它的外角和的 $3$ 倍，则这个正多边形的边数 $n$ 以及它的每一个内角的度数分别是多少？',
    options: [
      {
        key: 'A',
        label: '$6$ 条边，每个内角 $120^\\circ$',
        misconception:
          '列方程 $(n - 2) \\times 180^\\circ = 1080^\\circ$ 算出 $n - 2 = 6$ 后，忘记把 $-2$ 移项加 $2$，误把三角形个数 $6$ 当作了多边形边数 $n$',
      },
      {
        key: 'B',
        label: '$8$ 条边，每个内角 $135^\\circ$',
      },
      {
        key: 'C',
        label: '$8$ 条边，每个内角 $45^\\circ$',
        misconception:
          '正确算出了边数 $n = 8$，但把每个外角的度数 $360^\\circ \\div 8 = 45^\\circ$ 误当作了每个内角的度数，漏算了邻补角 $180^\\circ - 45^\\circ$',
      },
      {
        key: 'D',
        label: '$10$ 条边，每个内角 $144^\\circ$',
        misconception:
          '混淆了“内角和是外角和的 3 倍”与“内角和比外角和多 3 倍”（即 4 倍），误按 $(n - 2) \\times 180^\\circ = 4 \\times 360^\\circ = 1440^\\circ$ 求解',
      },
    ],
    correct_option: 'B',
    solving_tip:
      '抓住不变量“任意凸多边形的外角和恒等于 $360^\\circ$”！先算出内角和 $3 \\times 360^\\circ$，求出边数 $n$ 后，用“$180^\\circ - \\frac{360^\\circ}{n}$”求每个内角最稳最快！',
    explanation:
      '① 利用外角和恒定求内角和与边数 $n$：任意多边形的外角和恒等于 $360^\\circ$，依题意得 $(n - 2) \\times 180^\\circ = 3 \\times 360^\\circ = 1080^\\circ$。两边同除以 $180^\\circ$ 得 $n - 2 = 6$，解得 $n = 8$，即该正多边形是正八边形。\n② 求正八边形每个内角的度数（外角法）：正八边形的 $8$ 个外角都相等，故每个外角为 $360^\\circ \\div 8 = 45^\\circ$，从而每个内角为 $180^\\circ - 45^\\circ = 135^\\circ$。\n③ 交叉验算：用内角和直接除以边数 $1080^\\circ \\div 8 = 135^\\circ$，两种方法结果完全一致，故选 B。',
    pitfall_summary:
      '一是解出 $n - 2 = 6$ 后漏加 $2$ 误选六边形（A 项）；二是用外角和算出 $360^\\circ \\div 8 = 45^\\circ$ 后忘了这是“外角”而非题目问的“内角”（C 项）。',
    core_understanding:
      '多边形内角和 $(n - 2) \\times 180^\\circ$ 随边数 $n$ 线性增长，而外角和 $360^\\circ$ 是与边数 $n$ 无关的几何不变量；在正多边形中，“外角 $= \\frac{360^\\circ}{n}$”是连接边数与角度的最短桥梁。',
    extension_tip:
      '家长追问：“如果一个正多边形的每个内角都是 $150^\\circ$，用外角法口算它是正几边形？”（答：每个外角为 $180^\\circ - 150^\\circ = 30^\\circ$，边数 $n = 360^\\circ \\div 30^\\circ = 12$，是正十二边形！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '外角和恒为 360°，由 (n-2)×180° = 3×360° = 1080° 解得 n = 8，每个外角 360°÷8 = 45°，每个内角 180° - 45° = 135°',
    },
    verify: V,
  },
  {
    id: 'q.geo.polygon-parallelogram.2',
    topic_id: 'geo.polygon-parallelogram',
    role: 'confirm',
    question_type: 'numeric_or_fraction',
    prompt:
      '在平行四边形 $ABCD$ 中，两条对角线 $AC$ 与 $BD$ 相交于点 $O$。已知平行四边形 $ABCD$ 的周长为 $44\\text{ cm}$，且 $\\triangle AOB$ 的周长比 $\\triangle AOD$ 的周长大 $4\\text{ cm}$，求较长边 $AB$ 的长是多少厘米？',
    unit: 'cm',
    input_hint: '直接填写数字（由周长的一半得 AB + AD = 22，由对角线平分得周长差 AB - AD = 4）',
    require_simplified: true,
    correct_value: '13',
    solving_tip:
      '看到平行四边形对角线分出的“相邻两个小三角形周长差”，立刻写出三边抵消公共边与相等半对角线——周长差直接等于平行四边形两邻边之差！',
    explanation:
      '① 由平行四边形周长求两邻边之和：在平行四边形 $ABCD$ 中，对边相等（$AB = CD$，$AD = BC$），已知周长 $2(AB + AD) = 44\\text{ cm}$，两边除以 $2$ 得 $AB + AD = 22\\text{ cm}$。\n② 由对角线互相平分转化相邻小三角形周长差：因为平行四边形对角线互相平分，所以 $OB = OD$；又 $OA$ 是 $\\triangle AOB$ 与 $\\triangle AOD$ 的公共边，故 $C_{\\triangle AOB} - C_{\\triangle AOD} = (AB + OA + OB) - (AD + OA + OD) = AB - AD = 4\\text{ (cm)}$。\n③ 联立和差方程求解并验算：将 $AB + AD = 22$ 与 $AB - AD = 4$ 两式相加，得 $2AB = 26$，解得 $AB = 13\\text{ cm}$（此时 $AD = 9\\text{ cm}$）。验算：周长 $2 \\times (13 + 9) = 44\\text{ cm}$，$13 - 9 = 4\\text{ cm}$，完全正确！',
    pitfall_summary:
      '一是求两邻边之和时忘记把平行四边形总周长 $44\\text{ cm}$ 先除以 $2$，误列 $AB + AD = 44$；二是没看清谁比谁大，把较短边 $AD = 9\\text{ cm}$ 当作了 $AB$。',
    core_understanding:
      '平行四边形对角线互相平分（$OA = OC, OB = OD$）意味着相邻两个小三角形有两组边天然相等（一条公共半对角线 + 一组平分半对角线），因此它们的周长之差纯粹由外围的两条邻边之差决定。',
    extension_tip:
      '家长追问：“在这道题里，$\\triangle AOB$ 和 $\\triangle AOD$ 的周长相差 $4\\text{ cm}$，那它们的面积相差多少？”（答：面积相差 $0$，即面积相等！因为 $OB = OD$，两个三角形在直线 $BD$ 上等底且同高（顶点都是 $A$），平行四边形两条对角线分出的四个小三角形面积永远全部相等！）',
    math_check: { kind: 'rational_eval', expression: '(44 / 2 + 4) / 2', expected: '13' },
    verify: V,
  },
  {
    id: 'q.geo.polygon-parallelogram.3',
    topic_id: 'geo.polygon-parallelogram',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '在平行四边形 $ABCD$ 中，已知两条对角线的长分别为 $AC = 8\\text{ cm}$，$BD = 14\\text{ cm}$，则它的一条边 $AB$ 的长度取值范围是下列哪一项？',
    options: [
      {
        key: 'A',
        label: '$6\\text{ cm} < AB < 22\\text{ cm}$',
        misconception:
          '忘记平行四边形对角线互相平分，直接拿整条对角线 $14 - 8 < AB < 14 + 8$ 列三边不等式，导致范围放大了两倍',
      },
      {
        key: 'B',
        label: '$4\\text{ cm} < AB < 7\\text{ cm}$',
        misconception:
          '算出了半对角线长分别为 $4\\text{ cm}$ 和 $7\\text{ cm}$，却误以为三角形第三边必须介于另外两边长度之间，不会用“两边之差与两边之和”',
      },
      {
        key: 'C',
        label: '$3\\text{ cm} \\le AB \\le 11\\text{ cm}$',
        misconception:
          '用半对角线算对了边界值 $3$ 和 $11$，但混淆了三角形三边严格不等式，误加了等号（取等号时三点共线，图形退化无法构成平行四边形）',
      },
      {
        key: 'D',
        label: '$3\\text{ cm} < AB < 11\\text{ cm}$',
      },
    ],
    correct_option: 'D',
    solving_tip:
      '整条对角线 $AC$、$BD$ 并不和边 $AB$ 围在同一个三角形里！必须先利用“对角线互相平分”把两条对角线各除以 $2$，再钻进小三角形 $\\triangle AOB$ 列三边不等式！',
    explanation:
      '① 利用对角线互相平分求两条半对角线长：设平行四边形 $ABCD$ 的对角线 $AC$、$BD$ 相交于点 $O$，则 $OA = \\frac{1}{2}AC = \\frac{1}{2} \\times 8 = 4\\text{ (cm)}$，$OB = \\frac{1}{2}BD = \\frac{1}{2} \\times 14 = 7\\text{ (cm)}$。\n② 在 $\\triangle AOB$ 中运用三角形三边关系定理：三角形任意一边大于另外两边之差且小于另外两边之和，即 $OB - OA < AB < OB + OA$。\n③ 代入数值求解：将 $OA = 4\\text{ cm}$、$OB = 7\\text{ cm}$ 代入，得 $7 - 4 < AB < 7 + 4$，即 $3\\text{ cm} < AB < 11\\text{ cm}$，故选 D。',
    pitfall_summary:
      '八成做错的同学都栽在 A 选项：看到两条对角线 $8$ 和 $14$ 求第三边，不画图就条件反射算 $14 - 8 < AB < 14 + 8$，忘了和 $AB$ 首尾相接构成 $\\triangle AOB$ 的是半对角线 $4$ 和 $7$！',
    core_understanding:
      '平行四边形的“边与对角线长度约束”本质上是 $\\triangle AOB$ 的三边不等式 $|\\frac{d_1}{2} - \\frac{d_2}{2}| < a < \\frac{d_1}{2} + \\frac{d_2}{2}$；反之已知一边与一条对角线求另一条对角线范围时，先算出半对角线范围后最后别忘乘回 $2$。',
    extension_tip:
      '家长追问：“反过来考你：如果已知平行四边形的一边 $AB = 6\\text{ cm}$，一条对角线 $AC = 8\\text{ cm}$，另一条对角线 $BD$ 的取值范围是多少？”（答：$OA = 4\\text{ cm}$，在 $\\triangle AOB$ 中 $6 - 4 < OB < 6 + 4$ 即 $2 < OB < 10$，乘 $2$ 还原整条对角线得 $4\\text{ cm} < BD < 20\\text{ cm}$！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '对角线互相平分得 OA = 4 cm、OB = 7 cm，在 △AOB 中由 7 - 4 < AB < 7 + 4 严格解得 3 cm < AB < 11 cm',
    },
    verify: V,
  },
  {
    id: 'q.geo.polygon-parallelogram.4',
    topic_id: 'geo.polygon-parallelogram',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【纠错】在平面四边形 $ABCD$ 中，如果已知 $AD \\parallel BC$ 且 $AB = CD$，那么根据“一组对边平行，一组对边相等”一定可以判定四边形 $ABCD$ 是平行四边形。这个说法对吗？',
    correct_boolean: false,
    misconception_hint:
      '回忆我们熟悉的“等腰梯形”：它的上底和下底互相平行（AD ∥ BC），左右两条腰长度相等（AB = CD），它是平行四边形吗？',
    solving_tip:
      '检验平行四边形“平行 + 相等”判定条件时，第一眼核对字母：平行的那组对边，和相等的那组对边，是不是**同一组**对边？',
    explanation:
      '① 核对定理严格表述：平行四边形的判定定理是“**一组对边平行且相等**的四边形是平行四边形”，意思是同一组对边必须同时既平行又相等（即“$AD \\parallel BC$ 且 $AD = BC$”，或“$AB \\parallel CD$ 且 $AB = CD$”）。\n② 构造经典反例证伪：题干给出的是异组搭配“$AD \\parallel BC$（上下对边平行）且 $AB = CD$（左右对边相等）”。当 $AD \\neq BC$ 时，等腰梯形完美满足上底平行于下底（$AD \\parallel BC$）且两腰相等（$AB = CD$），但等腰梯形的左右两腰相交不平行，不是平行四边形。\n③ 从全等根源剖析：若连接对角线 $AC$，由 $AD \\parallel BC$ 得 $\\angle DAC = \\angle BCA$，结合 $AC = CA$ 和 $AB = CD$，在 $\\triangle ABC$ 与 $\\triangle CDA$ 中形成的是“SSA”，无法证明三角形全等！因此原说法错误。',
    pitfall_summary:
      '背口诀时图省事把“同一组对边平行且相等”缩略记成“一组平行一组相等”，丢掉了最关键的“同一组”限定，是八年级下册几何证明中最严重的逻辑漏洞。',
    core_understanding:
      '全等三角形没有“SSA”判定，决定了四边形也没有“一组对边平行、另一组对边相等”和“一组对边相等、一组对角相等”这两个平行四边形判定——几何结论的真伪追根溯源都由三角形全等决定。',
    extension_tip:
      '家长追问：“如果要保留 $AD \\parallel BC$ 这个条件不变，把后面的 $AB = CD$ 换成哪一个关于角的条件，就能稳稳判定它是平行四边形？”（答：换成对角相等 $\\angle A = \\angle C$（或 $\\angle B = \\angle D$），或同旁内角互补 $\\angle A + \\angle D = 180^\\circ$（或 $\\angle B + \\angle C = 180^\\circ$），就能推出 $AB \\parallel CD$，由两组对边分别平行判定！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'AD∥BC 且 AB=CD 为异组对边搭配（对应 SSA），等腰梯形即为经典反例，不能判定平行四边形，命题为假',
    },
    verify: V,
  },
  {
    id: 'q.geo.polygon-parallelogram.5',
    topic_id: 'geo.polygon-parallelogram',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '在平面四边形 $ABCD$ 中，两条对角线 $AC$、$BD$ 相交于点 $O$。下列四组条件中，**一定能**判定四边形 $ABCD$ 是平行四边形的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label: '$AB \\parallel CD$ 且 $AB = CD$',
      },
      {
        key: 'B',
        label: '$AB = CD$ 且 $\\angle A = \\angle C$',
        misconception:
          '“一组对边相等，一组对角相等”是典型假命题：连接 $BD$ 后 $\\triangle ABD$ 与 $\\triangle CDB$ 仅有 $AB = CD, BD = DB, \\angle A = \\angle C$（属于 SSA），无法证全等，存在非平行四边形反例',
      },
      {
        key: 'C',
        label: '$OA = OC$ 且 $OB = OD$',
      },
      {
        key: 'D',
        label: '$AB \\parallel CD$ 且 $\\angle A = \\angle C$',
      },
    ],
    correct_options: ['A', 'C', 'D'],
    misconception_hint:
      '紧扣五大判定定理并注意 D 项的同旁内角推导；警惕 B 项“一组对边相等 + 一组对角相等”的 SSA 陷阱！',
    solving_tip:
      '按“边、角、对角线”分类核验：直接匹配五大判定定理的秒勾；对混合条件（如“平行 + 对角”或“等边 + 对角”），导角或连对角线看能否推出两组平行或全等！',
    explanation:
      '① 判 A（同一组对边平行且相等）：$AB$ 与 $CD$ 是同一组对边，既平行又相等，直接符合平行四边形判定定理，A 正确。\n② 判 B（SSA 假命题排查）：连接对角线 $BD$，在 $\\triangle ABD$ 与 $\\triangle CDB$ 中，已知 $AB = CD$、公共边 $BD = DB$ 及 $BD$ 的对角 $\\angle A = \\angle C$，这是无法判定全等的“SSA”（$\\angle ADB$ 与 $\\angle CBD$ 可以不相等而互补），无法推出对边平行，B 错误。\n③ 判 C（对角线互相平分）：$OA = OC$ 且 $OB = OD$ 说明两条对角线互相平分，直接符合对角线判定定理，C 正确。\n④ 判 D（平行导角推另一组平行）：由 $AB \\parallel CD$ 得同旁内角 $\\angle A + \\angle D = 180^\\circ$；代入 $\\angle A = \\angle C$ 得 $\\angle C + \\angle D = 180^\\circ$（同旁内角互补），推出 $AD \\parallel BC$。两组对边分别平行，必为平行四边形，D 正确。综上选 A、C、D。',
    pitfall_summary:
      '最易错选 B（误以为一双对边相等配一双对角相等够用了）或漏选 D（没动手把 $AB \\parallel CD$ 转化为同旁内角 $\\angle A + \\angle D = 180^\\circ$ 再代换推出 $AD \\parallel BC$）。',
    core_understanding:
      '平行四边形混合条件真假速记规律：“一组对边平行 + 任一组对角相等”必为**真**（同旁内角代换立得另一组平行）；“一组对边相等 + 任一组对角相等”必为**假**（连对角线必落入 SSA 陷阱）。',
    extension_tip:
      '家长追问：“如果把条件写成 $\\angle A = \\angle C$ 且 $\\angle B = \\angle D$，能判定四边形 $ABCD$ 是平行四边形吗？为什么？”（答：能！四边形内角和 $360^\\circ$，即 $2\\angle A + 2\\angle B = 360^\\circ$ 得 $\\angle A + \\angle B = 180^\\circ$，同理 $\\angle A + \\angle D = 180^\\circ$，两组对边都平行，这就是“两组对角分别相等的四边形是平行四边形”！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'A 为同一组对边平行且相等（真）；B 为 SSA 反例不能判定（假）；C 为对角线互相平分（真）；D 由同旁内角互补推得 AD∥BC（真）',
    },
    verify: V,
  },
  {
    id: 'q.geo.polygon-parallelogram.6',
    topic_id: 'geo.polygon-parallelogram',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '在任意凸四边形 $ABCD$ 中，已知两条对角线长分别为 $AC = 10\\text{ cm}$、$BD = 14\\text{ cm}$。顺次连接四边形 $ABCD$ 四条边 $AB$、$BC$、$CD$、$DA$ 的中点 $E$、$F$、$G$、$H$，则无论原四边形 $ABCD$ 形状多么不规则，围成的“中点四边形” $EFGH$ 的周长恒为 $24\\text{ cm}$，且按形状它一定是一个 ______（填五个汉字的几何图形名称）。',
    accepted_answers: ['平行四边形'],
    placeholder: '请填写五个汉字图形名称',
    misconception_hint:
      '在 △ABC 和 △ADC 中分别对中位线 EF 和 HG 使用三角形中位线定理，看它们与对角线 AC 有什么共同的位置和数量关系！',
    solving_tip:
      '看见“四边形四条边的中点”，灵魂辅助线就是**连接原四边形的对角线**！一条对角线 $AC$ 把四边形劈成两个共底三角形，$EF$ 和 $HG$ 同时成为对应于 $AC$ 的两条中位线！',
    explanation:
      '① 在 $\\triangle ABC$ 中应用三角形中位线定理：因为 $E$、$F$ 分别是 $AB$、$BC$ 的中点，所以 $EF$ 是 $\\triangle ABC$ 的中位线，得 $EF \\parallel AC$ 且 $EF = \\frac{1}{2}AC = 5\\text{ cm}$。\n② 在 $\\triangle ADC$ 中应用三角形中位线定理：因为 $H$、$G$ 分别是 $AD$、$DC$ 的中点，所以 $HG$ 是 $\\triangle ADC$ 的中位线，得 $HG \\parallel AC$ 且 $HG = \\frac{1}{2}AC = 5\\text{ cm}$。\n③ 传递平行与相等判定形状：由 $EF \\parallel AC$、$HG \\parallel AC$ 得 $EF \\parallel HG$；由 $EF = \\frac{1}{2}AC$、$HG = \\frac{1}{2}AC$ 得 $EF = HG$（同理 $EH = FG = \\frac{1}{2}BD = 7\\text{ cm}$，周长 $= 5 + 7 + 5 + 7 = 24\\text{ cm}$）。根据“一组对边平行且相等的四边形是平行四边形”，四边形 $EFGH$ 一定是一个**平行四边形**。',
    pitfall_summary:
      '容易误以为原四边形对角线不等长（$10\\text{ cm}$ 与 $14\\text{ cm}$）且不垂直时中点四边形只是梯形或不规则四边形，忽略了两条中位线同时平行且等于同一条对角线的一半；或者多填成特殊性过强的“矩形/菱形”。',
    core_understanding:
      '著名的瓦里尼翁定理（中点四边形定理）：任意四边形的中点四边形**保底必为平行四边形**，且中点四边形的形状完全由原四边形**两条对角线**的关系决定（对角线相等 $\\to$ 变菱形；对角线垂直 $\\to$ 变矩形；对角线既相等又垂直 $\\to$ 变正方形）。',
    extension_tip:
      '家长追问：“如果原四边形 $ABCD$ 的两条对角线 $AC$ 和 $BD$ 长度都改成 $12\\text{ cm}$，这时候中点四边形 $EFGH$ 的四条边各是多少厘米？它升级成了什么图形？”（答：四条边都等于 $\\frac{1}{2} \\times 12 = 6\\text{ cm}$，四边全相等，升级成了菱形！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '由三角形中位线定理得 EF∥AC 且 EF=1/2 AC，HG∥AC 且 HG=1/2 AC，故 EF∥HG 且 EF=HG，任意四边形的中点四边形必为平行四边形',
    },
    verify: V,
  },
  {
    id: 'q.geo.polygon-parallelogram.7',
    topic_id: 'geo.polygon-parallelogram',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '在平行四边形 $ABCD$ 中，点 $E$、$F$ 是对角线 $BD$ 上的两点，且 $BE = DF$，连接 $AE$、$CE$、$CF$、$AF$。求证：四边形 $AECF$ 是平行四边形。若采用最简洁的“对角线互相平分法”证明，请将下列四个步骤按正确的逻辑顺序排列：',
    items: [
      {
        id: 's3',
        label:
          '在四边形 $AECF$ 中，两条对角线 $AC$ 与 $EF$ 相交于点 $O$，且已满足 $OA = OC$、$OE = OF$',
      },
      {
        id: 's1',
        label:
          '连接 $AC$ 交 $BD$ 于点 $O$；因为四边形 $ABCD$ 是平行四边形，由平行四边形对角线互相平分得 $OA = OC$，$OB = OD$',
      },
      {
        id: 's4',
        label:
          '根据“对角线互相平分的四边形是平行四边形”，证得四边形 $AECF$ 是平行四边形',
      },
      {
        id: 's2',
        label:
          '结合已知条件 $BE = DF$，由等式性质得 $OB - BE = OD - DF$，即 $OE = OF$',
      },
    ],
    correct_order: ['s1', 's2', 's3', 's4'],
    misconception_hint:
      '先作辅助线连接 AC 交 BD 于 O 利用大平行四边形性质得 OA=OC、OB=OD，再用等式相减推出 OE=OF，最后归拢到小四边形 AECF 下结论！',
    solving_tip:
      '遇到“大平行四边形内部共享同一个对角线中心 $O$ 的小四边形”（母子共心模型），不要绕远路证两次三角形全等——连另一条对角线，按“大对角线平分 $\\to$ 线段加减得小对角线平分 $\\to$ 判定平行四边形”三步走秒证！',
    explanation:
      '① 第一步排 `s1`（作辅助线用性质）：连接 $AC$ 交 $BD$ 于点 $O$，先由已知大四边形 $ABCD$ 是平行四边形，调出“平行四边形的对角线互相平分”性质，得到 $OA = OC$ 且 $OB = OD$。\n② 第二步排 `s2`（线段相减转小对角线）：已知 $BE = DF$，在 $OB = OD$ 两边同时减去相等线段，得到 $OB - BE = OD - DF$，即 $OE = OF$。\n③ 第三步排 `s3`、第四步排 `s4`（聚焦目标四边形下判定）：将 $OA = OC$ 与 $OE = OF$ 归拢到目标四边形 $AECF$ 的两条对角线 $AC$、$EF$ 上，依据“对角线互相平分的四边形是平行四边形”严谨收官。正确顺序为 `s1 -> s2 -> s3 -> s4`。',
    pitfall_summary:
      '很多同学不习惯用对角线判定定理，看到题就去证 $\\triangle ABE \\cong \\triangle CDF$ 得 $AE = CF$，证完一轮发现只有一组对边相等还不够，又得再导角证 $AE \\parallel CF$，步骤繁琐一倍且极易导错内错角。',
    core_understanding:
      '平行四边形是中心对称图形，对称中心就是对角线交点 $O$；凡是在两条对角线上围绕中心 $O$ 对称截取或延长（如 $BE = DF$）构造的新四边形，都与原平行四边形共享中心 $O$，用“对角线互相平分”证明永远是最优通法。',
    extension_tip:
      '家长追问：“如果把点 $E$、$F$ 移到对角线 $BD$ 的反向延长线和延长线上，依然保持 $BE = DF$，刚才这四步证明还管用吗？只需把哪一个运算符号改一下？”（答：完全管用！只需把 `s2` 里的减法 $OB - BE = OD - DF$ 改成加法 $OB + BE = OD + DF$ 得 $OE = OF$ 即可！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '母子共心平行四边形证明链：连 AC 得 OA=OC, OB=OD (s1) -> 减等段 BE=DF 得 OE=OF (s2) -> 汇总 AECF 对角线交于 O (s3) -> 由对角线互相平分判定 (s4)',
    },
    verify: V,
  },
  {
    id: 'q.geo.polygon-parallelogram.8',
    topic_id: 'geo.polygon-parallelogram',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '请计算下列四个关于多边形、平行四边形角平分线及三角形中位线的问题，将左侧条件与右侧对应的正确数值进行一对一配对：',
    left_items: [
      {
        id: 'L1',
        label: '每个外角都等于 $30^\\circ$ 的正多边形，它的边数',
      },
      {
        id: 'L2',
        label: '从一个七边形的某一个顶点出发引出所有对角线，把该七边形分割成的三角形个数',
      },
      {
        id: 'L3',
        label: '在 $\\triangle ABC$ 中，$D$、$E$ 分别是 $AB$、$AC$ 的中点，若中位线 $DE = 4\\text{ cm}$，则第三边 $BC$ 的长（单位：$\\text{cm}$）',
      },
      {
        id: 'L4',
        label: '在平行四边形 $ABCD$ 中，$AD = 9\\text{ cm}$，$AB = 6\\text{ cm}$，$\\angle BAD$ 的平分线交边 $BC$ 于点 $E$，则线段 $EC$ 的长（单位：$\\text{cm}$）',
      },
    ],
    right_options: [
      { id: 'R1', label: '$5$' },
      { id: 'R2', label: '$3$' },
      { id: 'R3', label: '$12$' },
      { id: 'R4', label: '$8$' },
      { id: 'R5', label: '$4$' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R3' },
      { left_id: 'L2', right_id: 'R1' },
      { left_id: 'L3', right_id: 'R4' },
      { left_id: 'L4', right_id: 'R2' },
    ],
    misconception_hint:
      '注意区分 L2 中“从一个顶点引出的对角线条数 (n - 3)”与“分割成的三角形个数 (n - 2)”；L4 牢记“平行线 + 角平分线 = 等腰三角形”！',
    solving_tip:
      '逐个击破四个高频定量模型：① 正多边形边数 $= 360^\\circ \\div$ 外角；② $n$ 边形单顶点分 $(n - 2)$ 个三角形；③ 第三边 $= 2 \\times$ 中位线；④ 平行四边形内角平分线必在长边上截出等于短边的等腰三角形！',
    explanation:
      '① 算 `L1`：任意多边形外角和恒为 $360^\\circ$，故边数 $n = 360^\\circ \\div 30^\\circ = 12$，配 `R3`。\n② 算 `L2`：从 $n$ 边形一个顶点可引 $(n - 3)$ 条对角线，将这些对角线画出后会把多边形分成 $(n - 2)$ 个三角形；当 $n = 7$ 时，分成 $7 - 2 = 5$ 个三角形，配 `R1`（干扰项 `R5` 的 $4$ 是对角线条数 $7 - 3 = 4$，切勿混淆）。\n③ 算 `L3`：由三角形中位线定理 $DE = \\frac{1}{2}BC$，反求第三边 $BC = 2DE = 2 \\times 4 = 8\\text{ (cm)}$，配 `R4`。\n④ 算 `L4`（平行线 + 角平分线截等腰）：在平行四边形 $ABCD$ 中，$AD \\parallel BC$（且 $BC = AD = 9\\text{ cm}$），故内错角 $\\angle BEA = \\angle DAE$；又 $AE$ 平分 $\\angle BAD$ 得 $\\angle BAE = \\angle DAE$，等量代换得 $\\angle BAE = \\angle BEA$，所以 $\\triangle ABE$ 是等腰三角形，$BE = AB = 6\\text{ cm}$，余段 $EC = BC - BE = 9 - 6 = 3\\text{ (cm)}$，配 `R2`。',
    pitfall_summary:
      '最易错把 `L2` 配成 `R5`（把分成的三角形个数 $n - 2 = 5$ 记成了引出的对角线条数 $n - 3 = 4$），以及在 `L4` 中不会把平行线的内错角与角平分线结合推导出等腰 $\\triangle ABE$。',
    core_understanding:
      '`L4` 揭示了初中几何三大组合之一的“平行线 + 角平分线 $\\Rightarrow$ 等腰三角形”：只要在平行四边形里作一个内角的平分线交对边于一点，就一定能把短邻边长度搬运到长边上！',
    extension_tip:
      '家长追问：“在 `L2` 的七边形中，如果所有 $7$ 个顶点引出的对角线全都算上（注意每条对角线连接两个顶点不要重复数），一个七边形总共有多少条对角线？”（答：每个顶点引 $7 - 3 = 4$ 条，共 $\\frac{7 \\times 4}{2} = 14$ 条，通用公式为 $\\frac{n(n - 3)}{2}$！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'L1: 360°÷30° = 12 (R3); L2: 7 - 2 = 5 个三角形 (R1); L3: BC = 2×4 = 8 cm (R4); L4: BE = AB = 6, EC = 9 - 6 = 3 cm (R2)',
    },
    verify: V,
  },
  {
    id: 'q.geo.polygon-parallelogram.9',
    topic_id: 'geo.polygon-parallelogram',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】在平行四边形 $ABCD$ 中，已知 $\\angle A : \\angle B = 2 : 3$，对角线 $AC$、$BD$ 相交于点 $O$，点 $M$ 是边 $BC$ 的中点，连接 $OM$。若 $OM = 4\\text{ cm}$，$BC = 10\\text{ cm}$，求 $\\angle C$ 的度数和平行四边形 $ABCD$ 的周长。小涵的四步解答如下，请找出**最早出错**的一步并选出正确订正：',
    steps: [
      {
        id: 'step1',
        label:
          '第一步（由邻角互补与对角相等求 $\\angle C$）：在平行四边形 $ABCD$ 中，$AD \\parallel BC$，得 $\\angle A + \\angle B = 180^\\circ$；按 $2 : 3$ 分配得 $\\angle A = 180^\\circ \\times \\frac{2}{5} = 72^\\circ$，故 $\\angle C = \\angle A = 72^\\circ$',
      },
      {
        id: 'step2',
        label:
          '第二步（利用对角线平分识别中位线）：因为平行四边形对角线互相平分，所以点 $O$ 是 $AC$ 的中点；结合点 $M$ 是 $BC$ 的中点，判定 $OM$ 是 $\\triangle ABC$ 的中位线',
      },
      {
        id: 'step3',
        label:
          '第三步（由中位线求邻边 $AB$）：根据三角形中位线定理，算得第三边 $AB = \\frac{1}{2}OM = \\frac{1}{2} \\times 4 = 2\\text{ (cm)}$',
      },
      {
        id: 'step4',
        label:
          '第四步（计算平行四边形周长）：由平行四边形对边相等，算得周长 $= 2(AB + BC) = 2 \\times (2 + 10) = 24\\text{ (cm)}$',
      },
    ],
    error_step_id: 'step3',
    correction_options: [
      {
        key: 'A',
        label:
          '第三步找错了中位线对应的第三边，应当写成 $BC = 2OM = 8\\text{ cm}$',
        misconception:
          '$O$、$M$ 分别是 $AC$、$BC$ 的中点，中位线 $OM$ 的端点就在边 $BC$ 上，它平行且折半的第三边确实是不含这两个中点的 $AB$ 而非 $BC$',
      },
      {
        key: 'B',
        label:
          '第一步就错了：平行四边形中 $\\angle A$ 与 $\\angle B$ 应该相等而非互补',
        misconception:
          '混淆了“对角”与“邻角”：$\\angle A$ 与 $\\angle C$ 才是相等的对角，$\\angle A$ 与 $\\angle B$ 是同旁内角（邻角），和确实为 $180^\\circ$，第一步完全正确',
      },
      {
        key: 'C',
        label:
          '三角形中位线等于第三边的一半（即 $OM = \\frac{1}{2}AB$），已知中位线反求第三边应乘 $2$ 得 $AB = 2OM = 8\\text{ cm}$（进而第四步周长为 $2 \\times (8 + 10) = 36\\text{ cm}$）',
      },
      {
        key: 'D',
        label:
          '第二步错了：一般平行四边形的对角线交点 $O$ 未必是 $AC$ 的中点，不能判定 $OM$ 是中位线',
        misconception:
          '任意平行四边形的对角线都一定互相平分，交点 $O$ 永远同时是 $AC$ 和 $BD$ 的中点，第二步推理完全严密',
      },
    ],
    correct_option: 'C',
    misconception_hint:
      '仔细比对图形长短：中位线 OM 在三角形肚子中间比第三边 AB 短，已知中位线 OM = 4 cm 反求第三边 AB，应该除以 2 还是乘以 2？',
    solving_tip:
      '逐行核验推理链：第一步查“邻角和 $180^\\circ$、对角相等”；第二步查“两中点定中位线”；第三步查“中位线是短的（一半）、第三边是长的（两倍）”——一眼就能找出倍半颠倒！',
    explanation:
      '① 核验前两步：平行四边形中邻角 $\\angle A + \\angle B = 180^\\circ$，由 $\\angle A : \\angle B = 2 : 3$ 得 $\\angle A = 72^\\circ$、$\\angle B = 108^\\circ$，对角 $\\angle C = \\angle A = 72^\\circ$，第一步正确；对角线互相平分得 $O$ 为 $AC$ 中点，配 $M$ 为 $BC$ 中点知 $OM$ 是 $\\triangle ABC$ 对应于第三边 $AB$ 的中位线，第二步也正确。\n② 确定最早错误 `step3`：三角形中位线定理是“中位线 $=$ 第三边的 $\\frac{1}{2}$”，即 $OM = \\frac{1}{2}AB$。已知较短的中位线 $OM = 4\\text{ cm}$，反求较长的第三边 $AB$ 应当乘 $2$，小涵却把倍半关系弄反算成了 $AB = \\frac{1}{2}OM = 2\\text{ cm}$！\n③ 订正并复算收尾：正确计算应为 $AB = 2OM = 2 \\times 4 = 8\\text{ (cm)}$，代入第四步得平行四边形 $ABCD$ 的正确周长为 $2 \\times (8 + 10) = 36\\text{ (cm)}$，故最早出错在 `step3`，正确订正选 C。',
    pitfall_summary:
      '背得熟“中位线等于第三边的一半”，一看到数字 $4$ 就顺手乘 $\\frac{1}{2}$ 得 $2$，没先分清题目给的 $4\\text{ cm}$ 究竟是第三边还是中位线本身！画草图看长短对比是最好的防呆手段。',
    core_understanding:
      '平行四边形中的“对角线交点 $O$ + 某边中点 $M$”是八年级下册最经典的隐性中位线结构——题干表面只写了 $M$ 这一个“中点”，另一个中点 $O$ 藏在“平行四边形对角线互相平分”的性质里。',
    extension_tip:
      '家长追问：“在这道题订正算出 $AB = 8\\text{ cm}$、$BC = 10\\text{ cm}$ 后，如果点 $N$ 是另一条边 $CD$ 的中点，连接 $ON$，线段 $ON$ 有多长？”（答：$O$ 是 $AC$ 中点，$N$ 是 $CD$ 中点，$ON$ 是 $\\triangle ACD$ 的中位线，对应第三边 $AD = BC = 10\\text{ cm}$，所以 $ON = \\frac{1}{2} \\times 10 = 5\\text{ cm}$！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'step1 ∠C=72° 正确，step2 OM 为 △ABC 中位线正确，step3 将 OM=1/2 AB 反求颠倒算成 2 cm 最早出错，正确为 AB=2×4=8 cm、周长 36 cm',
    },
    verify: V,
  },

  // ==================== 2. geo.rect-rhombus-square (9 questions) ====================
  {
    id: 'q.geo.rect-rhombus-square.1',
    topic_id: 'geo.rect-rhombus-square',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '在矩形 $ABCD$ 中，两条对角线 $AC$ 与 $BD$ 相交于点 $O$。若两条对角线的夹角 $\\angle AOB = 60^\\circ$，且矩形较短的边 $AB = 5\\text{ cm}$，则矩形对角线 $AC$ 的长是多少？',
    options: [
      {
        key: 'A',
        label: '$10\\text{ cm}$',
        math_value: '10',
      },
      {
        key: 'B',
        label: '$5\\text{ cm}$',
        math_value: '5',
        misconception:
          '由等边 $\\triangle AOB$ 正确推出了半对角线 $OA = AB = 5\\text{ cm}$，却误把半对角线 $OA$ 当作了整条对角线 $AC$，漏乘了 $2$',
      },
      {
        key: 'C',
        label: '$5\\sqrt{3}\\text{ cm}$',
        misconception:
          '混淆了矩形的长边 $BC$ 与对角线 $AC$：在 $\\text{Rt}\\triangle ABC$ 中算出了另一条直角边 $BC = \\sqrt{10^2 - 5^2} = 5\\sqrt{3}\\text{ cm}$ 当作对角线',
      },
      {
        key: 'D',
        label: '$20\\text{ cm}$',
        math_value: '20',
        misconception:
          '算出半对角线 $OA = 5\\text{ cm}$ 后过度翻倍，误把两条对角线总长 $AC + BD = 4 \\times 5 = 20\\text{ cm}$ 当成了一条对角线 $AC$ 的长',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '矩形对角线的头号高频模型“矩形对角线夹角 $60^\\circ$（或 $120^\\circ$）”：矩形对角线相等且平分得 $OA = OB$，等腰三角形一旦碰上 $60^\\circ$ 角，立刻升级为**等边三角形**！',
    explanation:
      '① 由矩形对角线性质证 $OA = OB$：因为四边形 $ABCD$ 是矩形，根据矩形的对角线相等且互相平分，得 $AC = BD$，且 $OA = \\frac{1}{2}AC$、$OB = \\frac{1}{2}BD$，所以 $OA = OB$。\n② 结合 $60^\\circ$ 夹角判定等边三角形：在 $\\triangle AOB$ 中，$OA = OB$ 且 $\\angle AOB = 60^\\circ$，根据“有一个角是 $60^\\circ$ 的等腰三角形是等边三角形”，得 $\\triangle AOB$ 是等边三角形，故 $OA = AB = 5\\text{ cm}$。\n③ 还原整条对角线 $AC$：因为 $O$ 是 $AC$ 的中点，所以 $AC = 2OA = 2 \\times 5 = 10\\text{ (cm)}$，故选 A。',
    pitfall_summary:
      '最常见失误是算出 $OA = 5\\text{ cm}$ 就兴奋地选了 B，忘了 $OA$ 只是半条对角线；或者题目若给的是钝角夹角 $\\angle AOD = 120^\\circ$，不会先用邻补角转成 $\\angle AOB = 60^\\circ$ 找等边三角形。',
    core_understanding:
      '一般平行四边形对角线只平分不相等（$OA \\neq OB$），而矩形把对角线拉成等长后使得 $OA = OB = OC = OD$，把矩形拆成了两组全等的等腰三角形；当夹角为 $60^\\circ$ 时，矩形的“短边、长边、对角线”之比恒为 $1 : \\sqrt{3} : 2$。',
    extension_tip:
      '家长追问：“算出这条对角线 $AC = 10\\text{ cm}$ 后，结合短边 $AB = 5\\text{ cm}$，这个矩形的面积是多少平方厘米？”（答：在 $\\text{Rt}\\triangle ABC$ 中，$\\angle ABC = 90^\\circ$，由勾股定理得长边 $BC = \\sqrt{10^2 - 5^2} = 5\\sqrt{3}\\text{ cm}$，故矩形面积为 $5 \\times 5\\sqrt{3} = 25\\sqrt{3}\\text{ cm}^2$！）',
    math_check: { kind: 'rational_eval', expression: '5 * 2', expected: '10' },
    verify: V,
  },
  {
    id: 'q.geo.rect-rhombus-square.2',
    topic_id: 'geo.rect-rhombus-square',
    role: 'confirm',
    question_type: 'numeric_or_fraction',
    prompt:
      '已知菱形 $ABCD$ 的两条对角线长分别为 $AC = 6\\text{ cm}$，$BD = 8\\text{ cm}$，过点 $C$ 作边 $AB$ 所在直线的垂线 $CH \\perp AB$ 于点 $H$。求菱形的高 $CH$ 的长是多少厘米？',
    unit: 'cm',
    input_hint: '直接填写最简分数（如 24/5）或精确小数（如 4.8）',
    require_simplified: true,
    correct_value: '24/5',
    solving_tip:
      '求菱形的高，必祭出“菱形面积双公式等积法”三步曲：① 对角线折半用勾股定理求边长 $AB$；② 用 $\\frac{1}{2} AC \\cdot BD$ 算面积；③ 代入“底 $AB \\times$ 高 $CH =$ 面积”反求高！',
    explanation:
      '① 折半对角线在直角三角形中求菱形边长 $AB$：设菱形对角线 $AC$、$BD$ 相交于点 $O$，由菱形对角线互相垂直平分，得 $\\angle AOB = 90^\\circ$，$OA = \\frac{1}{2}AC = 3\\text{ cm}$，$OB = \\frac{1}{2}BD = 4\\text{ cm}$。在 $\\text{Rt}\\triangle AOB$ 中，由勾股定理得边长 $AB = \\sqrt{3^2 + 4^2} = 5\\text{ cm}$。\n② 用对角线乘积的一半求菱形面积：$S_{\\text{菱形 }ABCD} = \\frac{1}{2} \\times AC \\times BD = \\frac{1}{2} \\times 6 \\times 8 = 24\\text{ (cm}^2\\text{)}$。\n③ 用面积双公式（等积法）反求高 $CH$ 并验算：菱形也是平行四边形，其面积还等于“底 $\\times$ 高”，即 $S_{\\text{菱形 }ABCD} = AB \\cdot CH = 24$。代入 $AB = 5\\text{ cm}$，得 $5 \\cdot CH = 24$，解得 $CH = \\frac{24}{5}\\text{ cm}$（即 $4.8\\text{ cm}$）。验算：$4.8 < 5$（垂线段小于斜边 $BC = 5\\text{ cm}$），合理无误！',
    pitfall_summary:
      '两个高频丢分点：一是算菱形面积时漏乘 $\\frac{1}{2}$ 算成 $6 \\times 8 = 48$，导致高错算成 $9.6\\text{ cm}$；二是求边长时忘了先把对角线除以 $2$，直接拿 $6$ 和 $8$ 算勾股定理得出错误边长 $10\\text{ cm}$。',
    core_understanding:
      '菱形同时拥有两套面积公式——平行四边形遗传的 $S = a \\cdot h$ 与对角线垂直独有的 $S = \\frac{1}{2} d_1 d_2$；把两式联立 $a \\cdot h = \\frac{1}{2} d_1 d_2$，本质上与直角三角形求斜边高的等积法一脉相承（$CH$ 正好是 $\\text{Rt}\\triangle AOB$ 斜边高的 $2$ 倍）。',
    extension_tip:
      '家长追问：“对角线交点 $O$ 到菱形四条边的距离相等吗？点 $O$ 到边 $AB$ 的距离是多少厘米？”（答：完全相等！因为菱形每条对角线都平分一组对角，交点 $O$ 到四边距离相等，且等于整条高 $CH$ 的一半，即 $4.8 \\div 2 = 2.4\\text{ cm}$！）',
    math_check: { kind: 'rational_eval', expression: '(6 * 8 / 2) / 5', expected: '24/5' },
    verify: V,
  },
  {
    id: 'q.geo.rect-rhombus-square.3',
    topic_id: 'geo.rect-rhombus-square',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '在 $\\text{Rt}\\triangle ABC$ 中，$\\angle ACB = 90^\\circ$，点 $D$ 是斜边 $AB$ 的中点，连接 $CD$。若斜边上的中线 $CD = 6.5\\text{ cm}$，一条直角边 $AC = 5\\text{ cm}$，则另一条直角边 $BC$ 的长是多少？',
    options: [
      {
        key: 'A',
        label: '$6.5\\text{ cm}$',
        math_value: '6.5',
        misconception:
          '混淆了斜边上的中线与直角边，误以为中线 $CD$ 的长度直接等于直角边 $BC$ 的长度',
      },
      {
        key: 'B',
        label: '$\\frac{\\sqrt{69}}{2}\\text{ cm}$',
        misconception:
          '忘记利用“直角三角形斜边上的中线等于斜边的一半”先还原整条斜边 $AB = 13\\text{ cm}$，误拿 $6.5\\text{ cm}$ 当斜边与 $5\\text{ cm}$ 做勾股相减',
      },
      {
        key: 'C',
        label: '$12\\text{ cm}$',
        math_value: '12',
      },
      {
        key: 'D',
        label: '$13\\text{ cm}$',
        math_value: '13',
        misconception:
          '由斜边中线定理正确求出了斜边 $AB = 2CD = 13\\text{ cm}$，但审题粗心把斜边 $AB$ 当成了题目所求的另一条直角边 $BC$',
      },
    ],
    correct_option: 'C',
    solving_tip:
      '一眼确定两个关键词“$\\angle ACB = 90^\\circ$（直角三角形）”和“点 $D$ 是斜边 $AB$ 的中点”——立刻触发核心推论“斜边 $= 2 \\times$ 斜边中线”，再接勾股数 $5, 12, 13$ 秒出答案！',
    explanation:
      '① 用直角三角形斜边中线定理求斜边 $AB$：在 $\\text{Rt}\\triangle ABC$ 中，$\\angle ACB = 90^\\circ$，点 $D$ 是斜边 $AB$ 的中点，根据“直角三角形斜边上的中线等于斜边的一半”，得 $CD = \\frac{1}{2}AB$，故斜边 $AB = 2CD = 2 \\times 6.5 = 13\\text{ (cm)}$。\n② 在 $\\text{Rt}\\triangle ABC$ 中用勾股定理求直角边 $BC$：已知斜边 $AB = 13\\text{ cm}$，直角边 $AC = 5\\text{ cm}$，由勾股定理得 $BC = \\sqrt{AB^2 - AC^2} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\text{ (cm)}$。\n③ 检验：三边 $5, 12, 13$ 满足 $5^2 + 12^2 = 13^2$，斜边 $13\\text{ cm}$ 的中线恰为 $6.5\\text{ cm}$，故选 C。',
    pitfall_summary:
      '一是刚算出 $AB = 13\\text{ cm}$ 就停笔误选 D，没看清问的是直角边 $BC$；二是平时也要警惕该推论的前提——只有**直角三角形**且必须是**斜边**上的中线才等于该边的一半（直角边上的中线没有这个性质！）。',
    core_understanding:
      '“直角三角形斜边上的中线等于斜边的一半”是由**矩形对角线相等且互相平分**直接切出一半证得的：把 $\\text{Rt}\\triangle ABC$ 补成矩形 $ACBE$，斜边 $AB$ 与 $CE$ 是矩形相等的对角线，交点 $D$ 平分对角线，故 $CD = \\frac{1}{2}CE = \\frac{1}{2}AB$。',
    extension_tip:
      '家长追问：“在这道题求出了三边 $AC = 5\\text{ cm}$、$BC = 12\\text{ cm}$、$AB = 13\\text{ cm}$ 后，被斜边中线 $CD$ 分出来的 $\\triangle BCD$ 的周长和面积各是多少？”（答：$BD = \\frac{1}{2}AB = 6.5\\text{ cm}$，周长 $= 12 + 6.5 + 6.5 = 25\\text{ cm}$；中线平分三角形面积，故 $S_{\\triangle BCD} = \\frac{1}{2} S_{\\triangle ABC} = \\frac{1}{2} \\times (5 \\times 12 \\div 2) = 15\\text{ cm}^2$！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '直角三角形斜边中线 CD = 6.5 cm 得斜边 AB = 2×6.5 = 13 cm，由勾股定理得另一直角边 BC = sqrt(13^2 - 5^2) = 12 cm',
    },
    verify: V,
  },
  {
    id: 'q.geo.rect-rhombus-square.4',
    topic_id: 'geo.rect-rhombus-square',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【纠错】顺次连接任意一个**矩形**四条边的中点，所得的“中点四边形”一定是一个**菱形**；反过来，顺次连接任意一个**菱形**四条边的中点，所得的“中点四边形”一定是一个**矩形**。这个“矩形与菱形互换”的说法对吗？',
    correct_boolean: true,
    misconception_hint:
      '别凭直觉以为“矩形连中点还是矩形”！画出原图形的两条对角线：中点四边形的四条边都是原对角线的一半——原对角线相等会推出什么？原对角线垂直又会推出什么？',
    solving_tip:
      '判断中点四边形是什么特殊图形，不要看原图形的边和角，**只看原图形的两条对角线**！记住转化密码：原对角线相等 $\\Rightarrow$ 新四边相等（菱形）；原对角线垂直 $\\Rightarrow$ 新邻边垂直（矩形）！',
    explanation:
      '① 铺垫通性：设原四边形 $ABCD$ 各边中点顺次为 $E, F, G, H$。由三角形中位线定理，$EF \\parallel AC$ 且 $EF = \\frac{1}{2}AC$，$HG \\parallel AC$ 且 $HG = \\frac{1}{2}AC$，$EH \\parallel BD$ 且 $EH = \\frac{1}{2}BD$，$FG \\parallel BD$ 且 $FG = \\frac{1}{2}BD$，故四边形 $EFGH$ 首先一定是平行四边形。\n② 证“矩形的中点四边形必为菱形”：当 $ABCD$ 是矩形时，其两条对角线相等（$AC = BD$），于是 $EF = FG = GH = HE = \\frac{1}{2}AC$，四条边全部相等，故四边形 $EFGH$ 一定是**菱形**！\n③ 证“菱形的中点四边形必为矩形”：当 $ABCD$ 是菱形时，其两条对角线互相垂直（$AC \\perp BD$）；因 $EF \\parallel AC$ 且 $EH \\parallel BD$，平行传递垂直得 $EF \\perp EH$（即 $\\angle FEH = 90^\\circ$）。有一个角是直角的平行四边形一定是**矩形**！因此该“互换”说法完全正确。',
    pitfall_summary:
      '凭视觉错觉极易误判为“假”，误以为矩形的中点四边形还是矩形、菱形的中点四边形还是菱形；实际上只有**正方形**（对角线既相等又垂直）的中点四边形才依然是正方形！',
    core_understanding:
      '三角形中位线定理把原四边形“对角线的数量相等关系”翻译成了中点四边形“邻边的数量相等关系（菱形）”，把原四边形“对角线的位置垂直关系”翻译成了中点四边形“内角的直角关系（矩形）”，实现了边角特性的精妙对偶互换。',
    extension_tip:
      '家长追问：“那如果原四边形 $ABCD$ 不是矩形，而是一个等腰梯形（上下底平行、两腰相等），顺次连接它四条边的中点会得到什么特殊四边形？”（答：依然是**菱形**！因为等腰梯形的两条对角线也是相等的，只要原四边形对角线相等，中点四边形就一定是菱形！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '矩形对角线相等 AC=BD => 中点四边形四边均为 1/2 AC，必为菱形；菱形对角线垂直 AC⊥BD => 中点平行四边形邻边垂直，必为矩形，命题为真',
    },
    verify: V,
  },
  {
    id: 'q.geo.rect-rhombus-square.5',
    topic_id: 'geo.rect-rhombus-square',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '下列关于矩形、菱形和正方形的四个判定命题中，逻辑严密、一定成立的**真命题**有哪些？（多选）',
    options: [
      {
        key: 'A',
        label: '对角线相等的四边形一定是矩形',
        misconception:
          '偷换了“平行四边形”底盘前提：对角线相等的**平行四边形**才是矩形，而对角线相等的普通**四边形**可能是等腰梯形，属于高频假命题',
      },
      {
        key: 'B',
        label: '对角线互相垂直的平行四边形一定是菱形',
      },
      {
        key: 'C',
        label: '对角线互相垂直且相等的四边形一定是正方形',
        misconception:
          '漏掉了“对角线互相平分”这一根本条件：把两条等长线段十字垂直摆放但不交于各自中点（如对称筝形），顺次连端点甚至不是平行四边形，更不是正方形',
      },
      {
        key: 'D',
        label: '有一组邻边相等且有一个角是直角的平行四边形一定是正方形',
      },
    ],
    correct_options: ['B', 'D'],
    misconception_hint:
      '审题时务必用笔圈出“是……”前面的底盘主语：写的是“平行四边形”还是仅仅写了“四边形”？没有“互相平分”保底的对角线命题要小心！',
    solving_tip:
      '辨析特殊四边形判定命题的“先看底盘法”：① 底盘是“平行四边形”时，加“对角线相等”得矩形，加“对角线垂直”得菱形，两样全加得正方形；② 底盘只是“四边形”时，必须自带“对角线互相平分”（或三角直角 / 四边相等），否则全为假命题！',
    explanation:
      '① 判 A（底盘偷换假命题）：缺少平行四边形前提！例如等腰梯形的两条对角线相等，但它不是矩形。正确定理是“对角线相等的**平行四边形**是矩形”（或“对角线相等且互相平分的四边形是矩形”），故 A 为假命题。\n② 判 B（标准菱形对角线判定）：底盘已是**平行四边形**（对角线已互相平分），再增加“对角线互相垂直”，由垂直平分线性质立得邻边相等，必为菱形，故 B 为真命题。\n③ 判 C（缺平分假命题）：底盘只是普通**四边形**，仅满足对角线垂直且相等，若交点不是中点（例如一根线段平分另一根，但自身被分成 $1 : 3$），围成的是风筝状的筝形而非正方形，故 C 为假命题。\n④ 判 D（正方形双基因判定）：在**平行四边形**基础上，“有一个角是直角”使其成为矩形，“有一组邻边相等”又使其成为菱形，既是矩形又是菱形的四边形必为正方形，故 D 为真命题。综上选 B、D。',
    pitfall_summary:
      '考试中 A 项和 C 项是失分率最高的“文字游戏陷阱”：只差“平行”两个字（“平行四边形”变成“四边形”），真命题瞬间变假命题！做判定选择题必须逐字审清底盘。',
    core_understanding:
      '特殊平行四边形呈现严密的集合包含阶梯：四边形 $\\supset$ 平行四边形 $\\supset$（矩形 $\\cap$ 菱形 $= $ 正方形）。从外层集合往内层集合跨越时，跨一层补一个条件，跨两层（从普通四边形直达矩形/菱形）必须补齐两层条件。',
    extension_tip:
      '家长追问：“如果从普通‘四边形’出发，不用对角线，只看‘角’需要几个直角才能判定它是矩形？只看‘边’需要几条边相等才能判定它是菱形？”（答：有**三个角**是直角的四边形是矩形（第四角自动 $90^\\circ$）；**四条边**都相等的四边形是菱形！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'A 缺平行四边形前提（反例等腰梯形，假）；B 对角线垂直的平行四边形是菱形（真）；C 缺对角线互相平分（反例等对角线筝形，假）；D 邻边相等且一角直角的平行四边形是正方形（真）',
    },
    verify: V,
  },
  {
    id: 'q.geo.rect-rhombus-square.6',
    topic_id: 'geo.rect-rhombus-square',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '正方形 $ABCD$ 同时兼具矩形和菱形的一切性质：它的两条对角线 $AC$ 与 $BD$ 相交于点 $O$ 后，既相等又互相垂直平分（即 $OA = OB = OC = OD$ 且 $AC \\perp BD$），从而将整个正方形恰好分割成了 $4$ 个全等的 ______ 三角形（请填写最准确的四个汉字特殊三角形修饰名称）。',
    accepted_answers: ['等腰直角', '等腰直角三角形'],
    placeholder: '请填写四个汉字（如：等腰直角）',
    misconception_hint:
      '在 △AOB 中，同时观察两个条件：① OA = OB（两边相等是什么三角形？）；② AC ⊥ BD 即 ∠AOB = 90°（有一个角是直角是什么三角形？），合起来叫什么？',
    solving_tip:
      '把矩形给的“半对角线全相等（$OA = OB$）”和菱形给的“对角线互相垂直（$\\angle AOB = 90^\\circ$）”拼进同一个小三角形 $\\triangle AOB$ 里，两个特征合二为一就是最特殊的直角三角形！',
    explanation:
      '① 提取矩形基因看边：因为正方形是特殊的矩形，其对角线相等且互相平分，所以 $OA = OB = OC = OD$，分出的四个小三角形 $\\triangle AOB$、$\\triangle BOC$、$\\triangle COD$、$\\triangle DOA$ 首先都是**等腰**三角形。\n② 提取菱形基因看角：因为正方形又是特殊的菱形，其对角线互相垂直（$AC \\perp BD$），所以交点处的四个角 $\\angle AOB = \\angle BOC = \\angle COD = \\angle DOA = 90^\\circ$，这四个小三角形同时又都是**直角**三角形（且每条对角线平分正方形的 $90^\\circ$ 内角，底角均为 $45^\\circ$）。\n③ 综合得出精确结论：由 SAS（四组直角边均相等且夹角均为 $90^\\circ$）知这 $4$ 个三角形彼此全等，且每一个都是**等腰直角**三角形。',
    pitfall_summary:
      '只写“直角”或只写“等腰”都漏掉了正方形的另一半基因（一般菱形对角线分出的是 $4$ 个全等直角三角形，一般矩形分出的是两对全等等腰三角形，唯有正方形分出 $4$ 个全等的**等腰直角**三角形），或者误填成“等边”（顶角是 $90^\\circ$ 而非 $60^\\circ$）。',
    core_understanding:
      '正是因为正方形被对角线分成 $4$ 个全等的等腰直角三角形（三边比 $1 : 1 : \\sqrt{2}$），才直接推导出正方形的两大定量公式：对角线长 $d = \\sqrt{2}a$，以及知道对角线长求面积 $S = \\frac{1}{2}d^2$。',
    extension_tip:
      '家长追问：“连上正方形的两条对角线后，整张图里一共能数出多少个等腰直角三角形（别忘了大的！）？”（答：一共 **$8$ 个**！除了以 $O$ 为直角顶点的 $4$ 个小等腰直角三角形外，每条对角线还把正方形分成 $2$ 个大等腰直角三角形，两条对角线共 $4$ 个大的，$4 + 4 = 8$ 个！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '正方形对角线相等且互相垂直平分 => OA=OB=OC=OD 且 ∠AOB=∠BOC=∠COD=∠DOA=90°，分割成 4 个全等的等腰直角三角形',
    },
    verify: V,
  },
  {
    id: 'q.geo.rect-rhombus-square.7',
    topic_id: 'geo.rect-rhombus-square',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '在矩形 $ABCD$ 中，连接对角线 $AC$，作线段 $AC$ 的垂直平分线 $EF$，分别交边 $AD$、$BC$ 于点 $E$、$F$，垂足为点 $O$，连接 $AF$、$CE$。求证：四边形 $AFCE$ 是菱形。请将下列四个证明步骤按严密的阶梯逻辑顺序排列：',
    items: [
      {
        id: 's3',
        label:
          '在四边形 $AFCE$ 中，由 $OA = OC$ 且 $OE = OF$（对角线互相平分），先判定四边形 $AFCE$ 是平行四边形',
      },
      {
        id: 's1',
        label:
          '由四边形 $ABCD$ 是矩形得 $AD \\parallel BC$，从而内错角 $\\angle EAO = \\angle FCO$',
      },
      {
        id: 's4',
        label:
          '再结合已知 $EF \\perp AC$（对角线互相垂直），根据“对角线互相垂直的平行四边形是菱形”，判定四边形 $AFCE$ 是菱形',
      },
      {
        id: 's2',
        label:
          '因 $EF$ 垂直平分 $AC$ 得 $OA = OC$ 且 $\\angle AOE = \\angle COF = 90^\\circ$，结合 $\\angle EAO = \\angle FCO$ 由 ASA 证得 $\\triangle AOE \\cong \\triangle COF$，推出 $OE = OF$',
      },
    ],
    correct_order: ['s1', 's2', 's3', 's4'],
    misconception_hint:
      '严守阶梯判定纪律：已知已有 EF ⊥ AC（垂直）和 OA = OC（一条平分），必须先由平行导角证全等补齐 OE = OF，先证出“平行四边形”，最后才能用“对角线垂直”升级为菱形！',
    solving_tip:
      '这是八年级期末常考的“矩形折纸（对角线中垂线）证菱形”母题！按“矩形平行导内错角 $\\to$ ASA 全等补齐另一半对角线平分 $\\to$ 先立平行四边形底盘 $\\to$ 加对角线垂直升菱形”四步走！',
    explanation:
      '① 第一步排 `s1`（准备全等角条件）：利用外框矩形 $ABCD$ 的对边平行 $AD \\parallel BC$，得出内错角 $\\angle EAO = \\angle FCO$。\n② 第二步排 `s2`（全等证另一对角线也被平分）：线段 $EF$ 垂直平分 $AC$ 只直接给出了 $OA = OC$ 和直角 $\\angle AOE = \\angle COF = 90^\\circ$，还不知道 $O$ 是否平分 $EF$；配合 `s1` 的等角，由 ASA 证得 $\\triangle AOE \\cong \\triangle COF$，从而补齐关键一环 $OE = OF$。\n③ 第三步排 `s3`、第四步排 `s4`（阶梯判定收官）：由 $OA = OC$ 与 $OE = OF$ 先判定四边形 $AFCE$ 是**平行四边形**（打好底盘）；最后加上已知 $EF \\perp AC$，依据“对角线互相垂直的平行四边形是菱形”严谨证毕。正确顺序为 `s1 -> s2 -> s3 -> s4`。',
    pitfall_summary:
      '证明大题扣分头号原因就是跳过 `s2` 和 `s3`：只看到 $EF$ 垂直平分 $AC$（有垂直、有 $OA = OC$），没证 $OE = OF$ 也没先写“四边形 $AFCE$ 是平行四边形”，就直接跳步写“所以 $AFCE$ 是菱形”！',
    core_understanding:
      '这道题浓缩了本章两条最核心的主线：① 将矩形沿对角线折叠使顶点 $A$ 与 $C$ 重合时，折痕 $EF$ 就是对角线 $AC$ 的垂直平分线，围出的重叠中心四边形 $AFCE$ 必为菱形；② 特殊四边形证明必须严守“四边形 $\\to$ 平行四边形 $\\to$ 菱形”的阶梯逻辑。',
    extension_tip:
      '家长追问：“在刚才这道题里，如果矩形的宽 $AB = 6\\text{ cm}$、长 $BC = 8\\text{ cm}$，你能用勾股方程算出这个菱形 $AFCE$ 的边长 $AF$ 是多少厘米吗？”（答：设菱形边长 $AF = CF = x\\text{ cm}$，则 $BF = (8 - x)\\text{ cm}$，在 $\\text{Rt}\\triangle ABF$ 中列 $6^2 + (8 - x)^2 = x^2$，解得 $16x = 100$，即菱形边长 $AF = 6.25\\text{ cm}$！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'AD∥BC 得内错角相等 (s1) -> ASA 证 △AOE≌△COF 得 OE=OF (s2) -> 对角线互相平分先证平行四边形 AFCE (s3) -> 加 EF⊥AC 证得菱形 (s4)',
    },
    verify: V,
  },
  {
    id: 'q.geo.rect-rhombus-square.8',
    topic_id: 'geo.rect-rhombus-square',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '请计算下列四个关于直角三角形斜边中线、特殊菱形与正方形的高频几何量，将左侧条件与右侧对应的正确结果进行一对一配对：',
    left_items: [
      {
        id: 'L1',
        label: '在 $\\text{Rt}\\triangle ABC$ 中，$\\angle ACB = 90^\\circ$，$\\angle A = 35^\\circ$，$D$ 为斜边 $AB$ 的中点，连接 $CD$，则 $\\angle BCD$ 的度数',
      },
      {
        id: 'L2',
        label: '周长为 $20\\text{ cm}$、且有一个内角为 $60^\\circ$ 的菱形，它的较短对角线的长',
      },
      {
        id: 'L3',
        label: '一条对角线长为 $6\\text{ cm}$ 的正方形，它的面积',
      },
      {
        id: 'L4',
        label: '边长为 $13\\text{ cm}$、一条对角线长为 $10\\text{ cm}$ 的菱形，它的面积',
      },
    ],
    right_options: [
      { id: 'R1', label: '$5\\text{ cm}$' },
      { id: 'R2', label: '$60\\text{ cm}^2$' },
      { id: 'R3', label: '$120\\text{ cm}^2$' },
      { id: 'R4', label: '$55^\\circ$' },
      { id: 'R5', label: '$18\\text{ cm}^2$' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R4' },
      { left_id: 'L2', right_id: 'R1' },
      { left_id: 'L3', right_id: 'R5' },
      { left_id: 'L4', right_id: 'R3' },
    ],
    misconception_hint:
      '特别小心 L3 给的是正方形的“对角线长 6 cm”而非边长（别算成 36）；L4 用勾股定理算出半对角线 12 cm 后，记得先乘 2 还原整条对角线 24 cm 再代面积公式！',
    solving_tip:
      '四个常用模型：① 斜边中线把直角三角形分成两个等腰三角形（$\\angle ACD = \\angle A$，$\\angle BCD = \\angle B$）；② $60^\\circ$ 菱形短对角线等于边长；③ 正方形知对角线求面积直接用 $S = \\frac{1}{2}d^2$；④ 菱形知一边一对角线用勾股数 $(5, 12, 13)$ 求另一对角线！',
    explanation:
      '① 算 `L1`（斜边中线导角）：在 $\\text{Rt}\\triangle ABC$ 中，$\\angle B = 90^\\circ - 35^\\circ = 55^\\circ$；由斜边上的中线等于斜边的一半得 $CD = \\frac{1}{2}AB = BD$，等腰 $\\triangle BCD$ 中等边对等角得 $\\angle BCD = \\angle B = 55^\\circ$，配 `R4`。\n② 算 `L2`（$60^\\circ$ 特殊菱形）：菱形四边相等，边长 $= 20 \\div 4 = 5\\text{ (cm)}$；夹 $60^\\circ$ 内角的两边长均为 $5\\text{ cm}$，连接较短对角线构成等边三角形，故较短对角线长等于边长 $5\\text{ cm}$，配 `R1`。\n③ 算 `L3`（正方形由对角线求面积）：正方形是两条对角线相等（均为 $6\\text{ cm}$）的特殊菱形，直接套用菱形对角线面积公式得 $S = \\frac{1}{2} \\times 6 \\times 6 = 18\\text{ (cm}^2\\text{)}$，配 `R5`。\n④ 算 `L4`（菱形勾股求面积）：已知对角线折半得 $5\\text{ cm}$，结合边长 $13\\text{ cm}$ 由勾股定理求得另一条**半对角线**为 $\\sqrt{13^2 - 5^2} = 12\\text{ cm}$，乘 $2$ 还原整条对角线为 $24\\text{ cm}$，故面积 $S = \\frac{1}{2} \\times 10 \\times 24 = 120\\text{ (cm}^2\\text{)}$，配 `R3`（干扰项 `R2` 的 $60\\text{ cm}^2$ 是忘了把半对角线 $12\\text{ cm}$ 乘 $2$ 算出的典型错解）。',
    pitfall_summary:
      '`L4` 极易误配干扰项 `R2`（$60\\text{ cm}^2$）：算出直角边 $OB = 12\\text{ cm}$ 后，忘了它只是半条对角线，直接拿 $\\frac{1}{2} \\times 10 \\times 12 = 60$ 交卷；`L3` 则容易不看“对角线”三字误算成 $6^2 = 36\\text{ cm}^2$。',
    core_understanding:
      '`L2` 的“含 $60^\\circ$（或 $120^\\circ$）菱形”与 `q.1` 的“对角线夹角 $60^\\circ$ 矩形”互为姊妹模型：两者内部都藏着两个全等的等边三角形和四个含 $30^\\circ$ 角的直角三角形，三边关系全都是 $1 : \\sqrt{3} : 2$。',
    extension_tip:
      '家长追问：“在 `L2` 那个边长 $5\\text{ cm}$、内角 $60^\\circ$ 的菱形中，较短对角线是 $5\\text{ cm}$，那它的较长对角线和菱形面积分别是多少？”（答：半短对角线为 $\\frac{5}{2}\\text{ cm}$，由勾股定理得半长对角线为 $\\frac{5\\sqrt{3}}{2}\\text{ cm}$，故较长对角线为 $5\\sqrt{3}\\text{ cm}$，面积为 $\\frac{1}{2} \\times 5 \\times 5\\sqrt{3} = \\frac{25\\sqrt{3}}{2}\\text{ cm}^2$！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'L1: CD=BD => ∠BCD=∠B=90°-35°=55° (R4); L2: 边长 20÷4=5 cm，60° 等边三角形得短对角线 5 cm (R1); L3: S=1/2×6×6=18 cm² (R5); L4: 另一对角线 2×sqrt(13²-5²)=24 cm，S=1/2×10×24=120 cm² (R3)',
    },
    verify: V,
  },
  {
    id: 'q.geo.rect-rhombus-square.9',
    topic_id: 'geo.rect-rhombus-square',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】在平面四边形 $ABCD$ 中，已知一组对边平行（$AD \\parallel BC$），且两条对角线相等（$AC = BD$）。小航试图由此证明“四边形 $ABCD$ 一定是矩形”，他的四步推导如下，请找出**最早出现逻辑错误**的一步并选出正确的诊断剖析：',
    steps: [
      {
        id: 'step1',
        label:
          '第一步（提取平行条件）：在四边形 $ABCD$ 中，由已知条件得一组对边 $AD \\parallel BC$',
      },
      {
        id: 'step2',
        label:
          '第二步（推证平行四边形）：结合已知另一条件 $AC = BD$，认为“有一组对边平行且两条对角线相等的四边形必为平行四边形”，判定四边形 $ABCD$ 是平行四边形',
      },
      {
        id: 'step3',
        label:
          '第三步（在平行四边形底盘上叠加以知条件）：在已证得四边形 $ABCD$ 是平行四边形的基础上，再次联立已知条件 $AC = BD$',
      },
      {
        id: 'step4',
        label:
          '第四步（应用矩形判定定理）：根据“对角线相等的平行四边形是矩形”，证得四边形 $ABCD$ 是矩形',
      },
    ],
    error_step_id: 'step2',
    correction_options: [
      {
        key: 'A',
        label:
          '第四步引用定理错误：“对角线相等的平行四边形”应该判定为菱形而不是矩形',
        misconception:
          '把矩形与菱形的对角线判定记反了：对角线相等的平行四边形确实是矩形，对角线互相垂直的平行四边形才是菱形',
      },
      {
        key: 'B',
        label:
          '第二步推理为假命题：“$AD \\parallel BC$ 且 $AC = BD$”不能判定平行四边形（反例：等腰梯形同样满足两底平行且两条对角线相等！）；必须把条件补强为“$AD \\parallel BC$ 且 $AD = BC$（或 $AB \\parallel CD$）”先真正确立平行四边形，后续才能证出矩形',
      },
      {
        key: 'C',
        label:
          '第三步违规：已知条件 $AC = BD$ 在第二步已经用过一次，几何证明中同一个条件不能重复使用两次',
        misconception:
          '几何推理中已知条件完全可以多次引用；真正的问题是第二步捏造了不存在的平行四边形判定定理，导致平行四边形底盘本身就不成立',
      },
      {
        key: 'D',
        label:
          '第二步多余但结论没错：不需要证平行四边形，由 $AC = BD$ 直接根据“对角线相等的四边形是矩形”就能一步证出矩形',
        misconception:
          '陷入了“对角线相等的四边形是矩形”的假命题误区：缺少平行四边形底盘时，对角线相等的四边形完全可以是等腰梯形甚至一般等对角线四边形',
      },
    ],
    correct_option: 'B',
    misconception_hint:
      '画一个上底短、下底长的等腰梯形 ABCD（AD ∥ BC 且两腰 AB = CD）：量一量它的两条对角线 AC 和 BD 相不相等？它是平行四边形或矩形吗？',
    solving_tip:
      '用“等腰梯形照妖镜”检验每一步！等腰梯形天生自带三个属性：① 一组对边平行（$AD \\parallel BC$）；② 另一组对边相等（$AB = CD$）；③ **两条对角线也相等（$AC = BD$）**！凡是没能排除等腰梯形就下结论说“是平行四边形/矩形”的那一步，就是病根所在！',
    explanation:
      '① 核验 `step1`：第一步只是如实摘录题干已知条件 $AD \\parallel BC$，本身没有任何逻辑错误。\n② 找出最早逻辑病根 `step2`：小航知道第四步要用“对角线相等的平行四边形是矩形”，于是为了凑出“平行四边形”，在第二步生造了一条假定理“一组对边平行 + 对角线相等 $\\Rightarrow$ 平行四边形”。事实上，**等腰梯形**的上底与下底平行（$AD \\parallel BC$），且其两条对角线也相等（$AC = BD$），但等腰梯形显然既不是平行四边形，也不是矩形！\n③ 审视后两步与正确补强方案：假如某四边形真是平行四边形且 $AC = BD$，第三、四步的推理本身是符合“对角线相等的平行四边形是矩形”的；错就错在 `step2` 的平行四边形地基是坍塌的。只有将条件补强为“$AD \\parallel BC$ 且 $AD = BC$”（或补“$AB \\parallel CD$”）排除等腰梯形后，才能真正确立矩形，故选 B。',
    pitfall_summary:
      '很多同学只记住了等腰梯形“两底平行、两腰相等”，却忘了等腰梯形还有一个隐蔽性质“两条对角线也相等”（由 SAS 全等易证），因此遇到“$AD \\parallel BC + AC = BD$”时极易像小航一样误判为平行四边形和矩形！',
    core_understanding:
      '等腰梯形是整个八年级四边形判定体系中的“检验方法”：它同时击碎了①“一组平行另一组相等是平行四边形”、②“对角线相等的四边形是矩形”、③“一组平行且对角线相等是矩形”三大常见假命题！',
    extension_tip:
      '家长追问：“如果在四边形 $ABCD$ 中，把题目里的 $AD \\parallel BC$ 换成‘对角线互相平分（$OA = OC, OB = OD$）’，再配对角线相等 $AC = BD$，能证出它是矩形吗？”（答：能！对角线互相平分直接严格判定它是平行四边形，再加 $AC = BD$ 立得它是矩形，且此时 $OA = OB = OC = OD$！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '等腰梯形满足 AD∥BC 且对角线 AC=BD 但不是平行四边形或矩形，故 step2 生造平行四边形判定最早出错，需补强 AD=BC 或 AB∥CD，选 B',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'math-mid8-quadrilateral-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
