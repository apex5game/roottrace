import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'confirmed',
  reviewer: 'RootTrace 课程扩充教研组（逐题确认）',
  date: '2026-12-08',
};

const TOPICS: Topic[] = [
  {
    id: 'geo.polygon-parallelogram',
    subject: 'math',
    name: '多边形内角和、平行四边形与三角形中位线',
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
        '$n$ 边形的内角和 $= (n - 2) \\times 180^\\circ$，凸多边形的外角和都是 $360^\\circ$。要求正多边形的边数 $n$，先求出每个外角，再用 $n = \\frac{360^\\circ}{\\text{每个外角}}$。',
        '看平行四边形的边、角和对角线。对边平行且相等。对角相等，邻角互补（和为 $180^\\circ$）。两条对角线互相平分（$OA = OC = \\frac{1}{2}AC$，$OB = OD = \\frac{1}{2}BD$）。',
        '下面五个条件，满足任何一个就能判定是平行四边形：两组对边分别平行；两组对边分别相等；同一组对边平行且相等；两组对角分别相等；对角线互相平分。注意，一组平行、另一组相等的也可能是等腰梯形。',
        '连接三角形两边中点的线段叫中位线。它平行于第三边，长度是第三边的一半，也就是 $DE \\parallel BC$ 且 $DE = \\frac{1}{2}BC$。',
      ],
      steps: [
        '遇到“正多边形每个内角为 $\\alpha$”，先用邻补角算每个外角 $180^\\circ - \\alpha$，再用 $360^\\circ \\div (180^\\circ - \\alpha)$ 一步求出边数 $n$。',
        '在平行四边形中，比较两个相邻小三角形（如 $\\triangle AOB$ 和 $\\triangle BOC$）的周长时，先去掉公共边和相等的半条对角线。剩下的就是两条邻边，周长差就是邻边差。要找边长的范围，先把对角线长除以 $2$，再在 $\\triangle AOB$ 中用三边关系。',
        '先看题目给的是边、角还是对角线的条件。已知一组对边平行，可以证明另一组也平行，或证明原来这组还相等。遇到对角线的中点，可以连另一条对角线，看看能不能证明两条对角线互相平分。',
        '题目里有两个中点，或平行四边形对角线交点 $O$（天然是两条对角线的中点）搭配某边中点 $M$ 时，立刻用三角形中位线定理得 $OM = \\frac{1}{2}$ 邻边。',
      ],
      pitfall:
        '1. 一组对边平行，另一组相等，还可能是等腰梯形，不能就说是平行四边形。2. 已知平行四边形的两条对角线长，求边长的范围时，要先把对角线长减半，再用三角形三边关系。',
      parent_tip:
        "用两根一样长的牙签做两腰，用一长一短的两支笔做上下底，在桌上摆出等腰梯形。问孩子：“一组对边平行，另一组对边相等，它是平行四边形吗？”孩子能指出两腰并不平行，就明白为什么这两个条件还不够了。",
      worked_example: {
        problem:
          '已知平行四边形 $ABCD$ 的周长为 $36\\text{ cm}$，对角线 $AC$、$BD$ 相交于点 $O$，$\\triangle AOB$ 的周长比 $\\triangle BOC$ 的周长大 $4\\text{ cm}$。点 $E$ 是边 $CD$ 的中点，连接 $OE$，求边 $AB$、$BC$ 的长以及线段 $OE$ 的长。',
        walkthrough: [
          '第一步：因为平行四边形对边相等（$AB = CD$，$AD = BC$），所以 $AB + BC = \\frac{36}{2} = 18\\text{ (cm)}$。',
          '第二步：因为 $OA = OC$ 且 $OB$ 为公共边，所以 $C_{\\triangle AOB} - C_{\\triangle BOC} = (AB + OA + OB) - (BC + OC + OB) = AB - BC = 4\\text{ (cm)}$；联立 $AB + BC = 18$ 与 $AB - BC = 4$，解得 $AB = 11\\text{ cm}$，$BC = 7\\text{ cm}$。',
          '第三步：用三角形中位线求 $OE$：对角线交点 $O$ 是 $BD$ 的中点，又点 $E$ 是 $CD$ 的中点，所以 $OE$ 是 $\\triangle BCD$ 的中位线，得 $OE = \\frac{1}{2}BC = \\frac{1}{2} \\times 7 = 3.5\\text{ (cm)}$。',
        ],
        answer: '$AB = 11\\text{ cm}$，$BC = 7\\text{ cm}$，线段 $OE = 3.5\\text{ cm}$。',
      },
      mistake_contrast: {
        wrong:
          '在四边形 $ABCD$ 中，证得 $AD \\parallel BC$ 且 $AB = CD$，直接下结论：“由一组对边平行且一组对边相等，判定四边形 $ABCD$ 是平行四边形”',
        correct:
          '判定定理要求“同一组对边平行且相等”（即 $AD \\parallel BC$ 且 $AD = BC$）；如果 $AD \\parallel BC$ 而另一组对边 $AB = CD$，该四边形可能是等腰梯形，不能判定为平行四边形',
        analysis:
          '用“平行 + 相等”判定平行四边形时，平行与相等必须作用于同一组对边，才能通过连接对角线构造 SAS 全等三角形；异组搭配只能形成 SSA，存在等腰梯形反例。',
      },
      quick_checks: [
        {
          question:
            '正多边形的每个内角都是 $140^\\circ$。不列内角和方程，怎么口算出它有几条边？',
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
    name: '矩形、菱形与正方形的性质和判定',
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
        '矩形的四个角都是 $90^\\circ$，两条对角线相等且互相平分（$OA = OB = OC = OD$），所以能分出等腰三角形。由此还可以推出，直角三角形斜边上的中线等于斜边的一半（$CD = \\frac{1}{2}AB$）。',
        '菱形四条边相等，对角线互相垂直平分，每条对角线还平分一组对角。两条对角线各取一半，得到的 $\\frac{d_1}{2}$、$\\frac{d_2}{2}$ 和边长 $a$ 正好组成直角三角形，所以 $\\left(\\frac{d_1}{2}\\right)^2 + \\left(\\frac{d_2}{2}\\right)^2 = a^2$。',
        '菱形的面积有两种算法：$S_{\\text{菱形}} = a \\cdot h = \\frac{1}{2} d_1 d_2$（底乘高 $=$ 两条对角线乘积的一半）。要求高 $h$，可以把这两种算法写成等式：$h = \\frac{d_1 d_2}{2a}$。',
        '正方形的对角线相等且互相垂直平分，把正方形分成 $4$ 个全等的等腰直角三角形（$d = \\sqrt{2}a$，$S = a^2 = \\frac{1}{2}d^2$）。要用对角线相等判定矩形，或用对角线垂直判定菱形，得先知道它是平行四边形。',
      ],
      steps: [
        '找到直角三角形斜边的中点，连出斜边上的中线，标出 $CD = AD = BD = \\frac{1}{2}AB$。这样既能求中线或斜边的长，也能用分出的两个等腰三角形求角度。',
        '看矩形两条对角线的夹角。如果是 $60^\\circ$（或 $120^\\circ$），就用 $OA = OB$ 找到有一个角为 $60^\\circ$ 的等腰三角形。它是等边三角形，所以矩形的短边 $=$ 对角线的一半。再用勾股定理求长边。',
        '先把菱形的两条对角线长分别除以 $2$。在占菱形面积 $\\frac{1}{4}$ 的小直角三角形里，用勾股定理求边长 $a$。要求高，就用 $a \\cdot h = \\frac{1}{2}d_1 d_2$ 算出 $h$。',
        '先看题目给的是四边形、平行四边形、矩形还是菱形。只知道是四边形，想用对角线来判断，就先证明对角线互相平分。再看它们是否相等或垂直。',
      ],
      pitfall:
        '1. 对角线相等的不一定是矩形，也可能是等腰梯形。对角线互相垂直的也不一定是菱形，还可能是只有一条对角线被平分的筝形。2. 用勾股定理求菱形边长，要先把两条对角线的长度各减半。用两条对角线的积求面积，别漏乘 $\\frac{1}{2}$。',
      parent_tip:
        "把两支长短不同的笔十字交叉放在桌上，让交点偏向一端（四个端点连起来像风筝），问孩子：“对角线互相垂直了，它是菱形吗？”孩子会发现不是——对角线还必须互相平分。",
      worked_example: {
        problem:
          '已知菱形 $ABCD$ 的两条对角线 $AC = 12\\text{ cm}$，$BD = 16\\text{ cm}$，两条对角线相交于点 $O$。过点 $D$ 作 $DH \\perp AB$ 于点 $H$，求菱形 $ABCD$ 的周长、面积以及边 $AB$ 上的高 $DH$ 的长。',
        walkthrough: [
          '第一步：由菱形对角线互相垂直平分，得 $\\angle AOB = 90^\\circ$，$OA = \\frac{1}{2}AC = 6\\text{ cm}$，$OB = \\frac{1}{2}BD = 8\\text{ cm}$；在 $\\text{Rt}\\triangle AOB$ 中，$AB = \\sqrt{6^2 + 8^2} = 10\\text{ cm}$，所以菱形周长 $= 4 \\times 10 = 40\\text{ (cm)}$。',
          '第二步：用两条对角线的积除以二，得到菱形的面积 $S_{\\text{菱形 }ABCD} = \\frac{1}{2} \\times AC \\times BD = \\frac{1}{2} \\times 12 \\times 16 = 96\\text{ (cm}^2\\text{)}$。',
          '第三步：换一种算法求高 $DH$：因为 $S_{\\text{菱形 }ABCD} = AB \\cdot DH = 96$，代入 $AB = 10\\text{ cm}$ 得 $10 \\cdot DH = 96$，解得 $DH = 9.6\\text{ cm}$。',
        ],
        answer: '菱形周长为 $40\\text{ cm}$，面积为 $96\\text{ cm}^2$，高 $DH = 9.6\\text{ cm}$。',
      },
      mistake_contrast: {
        wrong:
          '认为命题“对角线相等且互相垂直的四边形一定是正方形”是真命题',
        correct:
          '该命题是假命题！缺少“对角线互相平分”的前提：如果两条等长线段垂直相交但交点不在中点（例如对称筝形），围成的四边形甚至不是平行四边形；正确表述为“对角线相等且互相垂直平分的四边形是正方形”',
        analysis:
          '正方形的对角线需同时满足三项独立属性：①互相平分（保证是平行四边形）、②相等（升级为矩形）、③互相垂直（升级为菱形），三者缺一不可。',
      },
      quick_checks: [
        {
          question:
            '在 $\\text{Rt}\\triangle ABC$ 中，$\\angle C = 90^\\circ$，斜边 $AB = 14\\text{ cm}$，点 $M$ 是斜边 $AB$ 的中点，中线 $CM$ 有多长？如果 $\\angle C = 80^\\circ$，还能用这个结论吗？',
          answer:
            '当 $\\angle C = 90^\\circ$ 时，由“直角三角形斜边上的中线等于斜边的一半”得 $CM = \\frac{1}{2}AB = 7\\text{ cm}$；如果 $\\angle C = 80^\\circ$，$AB$ 就不是直角所对的边，不能用该定理推出 $CM = \\frac{1}{2}AB$。',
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
      '凸多边形的外角和都是 $360^\\circ$。先算出内角和 $3 \\times 360^\\circ$，再求边数 $n$，就能用 $180^\\circ - \\frac{360^\\circ}{n}$ 求出每个内角。',
    explanation:
      '①利用外角和恒定求内角和与边数 $n$：任意多边形的外角和恒等于 $360^\\circ$，依题意得 $(n - 2) \\times 180^\\circ = 3 \\times 360^\\circ = 1080^\\circ$。两边同除以 $180^\\circ$ 得 $n - 2 = 6$，解得 $n = 8$，即该正多边形是正八边形。\n②正八边形的 $8$ 个外角都相等，所以每个外角为 $360^\\circ \\div 8 = 45^\\circ$，从而每个内角为 $180^\\circ - 45^\\circ = 135^\\circ$。\n③用内角和直接除以边数 $1080^\\circ \\div 8 = 135^\\circ$，两种方法结果一样，选 B。',
    pitfall_summary:
      '一是解出 $n - 2 = 6$ 后漏加 $2$ 误选六边形（A 项）；二是用外角和算出 $360^\\circ \\div 8 = 45^\\circ$ 后忘了这是“外角”而非题目问的“内角”（C 项）。',
    core_understanding:
      '边数越多，多边形的内角和 $(n - 2) \\times 180^\\circ$ 就越大。边数 $n$ 变了，外角和 $360^\\circ$ 却不随边数 $n$ 改变。正多边形的外角都相等，所以可以用外角 $= \\frac{360^\\circ}{n}$ 来算。',
    extension_tip:
      '“如果一个正多边形的每个内角都是 $150^\\circ$，用外角法口算它是正几边形？”（答：每个外角为 $180^\\circ - 150^\\circ = 30^\\circ$，边数 $n = 360^\\circ \\div 30^\\circ = 12$，是正十二边形！）',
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
      '分别写出两个小三角形的周长。相减时，公共边和相等的半条对角线都抵消了，剩下的就是平行四边形两条邻边的长度差。',
    explanation:
      '①在平行四边形 $ABCD$ 中，对边相等（$AB = CD$，$AD = BC$），已知周长 $2(AB + AD) = 44\\text{ cm}$，两边除以 $2$ 得 $AB + AD = 22\\text{ cm}$。\n②因为平行四边形对角线互相平分，所以 $OB = OD$；又 $OA$ 是 $\\triangle AOB$ 与 $\\triangle AOD$ 的公共边，所以 $C_{\\triangle AOB} - C_{\\triangle AOD} = (AB + OA + OB) - (AD + OA + OD) = AB - AD = 4\\text{ (cm)}$。\n③将 $AB + AD = 22$ 与 $AB - AD = 4$ 两式相加，得 $2AB = 26$，解得 $AB = 13\\text{ cm}$（此时 $AD = 9\\text{ cm}$）。验算：周长 $2 \\times (13 + 9) = 44\\text{ cm}$，$13 - 9 = 4\\text{ cm}$，正确！',
    pitfall_summary:
      '一是求两邻边之和时忘记把平行四边形总周长 $44\\text{ cm}$ 先除以 $2$，误列 $AB + AD = 44$；二是没看清谁比谁大，把较短边 $AD = 9\\text{ cm}$ 当作了 $AB$。',
    core_understanding:
      '平行四边形的对角线互相平分（$OA = OC, OB = OD$）。相邻的两个小三角形有一条公共边，还有一组边相等。所以它们的周长相差多少，就看外面两条邻边相差多少。',
    extension_tip:
      '“在这道题里，$\\triangle AOB$ 和 $\\triangle AOD$ 的周长相差 $4\\text{ cm}$，那它们的面积相差多少？”（答：面积相差 $0$，即面积相等！因为 $OB = OD$，两个三角形在直线 $BD$ 上等底且同高（顶点都是 $A$），平行四边形两条对角线分出的四个小三角形面积永远全部相等！）',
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
      '两条对角线 $AC$、$BD$ 和边 $AB$ 并不围成一个三角形。因为对角线互相平分，先把两条对角线的长度各除以 $2$，再看小三角形 $\\triangle AOB$ 的三边满足什么关系。',
    explanation:
      '①设平行四边形 $ABCD$ 的对角线 $AC$、$BD$ 相交于点 $O$，则 $OA = \\frac{1}{2}AC = \\frac{1}{2} \\times 8 = 4\\text{ (cm)}$，$OB = \\frac{1}{2}BD = \\frac{1}{2} \\times 14 = 7\\text{ (cm)}$。\n②在 $\\triangle AOB$ 中运用三角形三边关系定理：三角形任意一边大于另外两边之差且小于另外两边之和，即 $OB - OA < AB < OB + OA$。\n③将 $OA = 4\\text{ cm}$、$OB = 7\\text{ cm}$ 代入，得 $7 - 4 < AB < 7 + 4$，即 $3\\text{ cm} < AB < 11\\text{ cm}$，选 D。',
    pitfall_summary:
      '选 A 往往是因为：看到两条对角线 $8$ 和 $14$ 求第三边，不画图就条件反射算 $14 - 8 < AB < 14 + 8$，忘了和 $AB$ 首尾相接构成 $\\triangle AOB$ 的是半对角线 $4$ 和 $7$！',
    core_understanding:
      '先在 $\\triangle AOB$ 里用三边关系 $|\\frac{d_1}{2} - \\frac{d_2}{2}| < a < \\frac{d_1}{2} + \\frac{d_2}{2}$，就能找到边长的范围。反过来求对角线的范围，算出一半的长度范围后，别忘了再乘 $2$。',
    extension_tip:
      '“反过来考你：如果已知平行四边形的一边 $AB = 6\\text{ cm}$，一条对角线 $AC = 8\\text{ cm}$，另一条对角线 $BD$ 的取值范围是多少？”（答：$OA = 4\\text{ cm}$，在 $\\triangle AOB$ 中 $6 - 4 < OB < 6 + 4$ 即 $2 < OB < 10$，乘 $2$ 还原整条对角线得 $4\\text{ cm} < BD < 20\\text{ cm}$！）',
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
      '看看字母，平行的那组对边和相等的那组对边，是不是同一组？',
    explanation:
      '①平行四边形的判定定理是“一组对边平行且相等的四边形是平行四边形”，意思是同一组对边必须同时既平行又相等（即“$AD \\parallel BC$ 且 $AD = BC$”，或“$AB \\parallel CD$ 且 $AB = CD$”）。\n②题目给出的是异组搭配“$AD \\parallel BC$（上下对边平行）且 $AB = CD$（左右对边相等）”。当 $AD \\neq BC$ 时，等腰梯形就符合条件，上底平行于下底（$AD \\parallel BC$）且两腰相等（$AB = CD$），但等腰梯形的两腰不平行，不是平行四边形。\n③如果连接对角线 $AC$，由 $AD \\parallel BC$ 得 $\\angle DAC = \\angle BCA$，结合 $AC = CA$ 和 $AB = CD$，在 $\\triangle ABC$ 与 $\\triangle CDA$ 中形成的是“SSA”，无法证明三角形全等！因此原说法错误。',
    pitfall_summary:
      '“同一组对边平行且相等”不能省成“一组平行、一组相等”。如果平行的是一组，相等的是另一组，就可能是等腰梯形。',
    core_understanding:
      '知道两边和其中一边的对角（SSA），还不能判断两个三角形全等。同样，一组对边平行、另一组相等，或一组对边相等、一组对角相等，都不能保证是平行四边形。',
    extension_tip:
      '“如果要保留 $AD \\parallel BC$ 这个条件不变，把后面的 $AB = CD$ 换成哪一个关于角的条件，就能稳稳判定它是平行四边形？”（答：换成对角相等 $\\angle A = \\angle C$（或 $\\angle B = \\angle D$），或同旁内角互补 $\\angle A + \\angle D = 180^\\circ$（或 $\\angle B + \\angle C = 180^\\circ$），就能推出 $AB \\parallel CD$，由两组对边分别平行判定！）',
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
      '对照平行四边形的五种判定方法。D 可以看同旁内角的和。B 只给了一组对边相等和一组对角相等，不能用 SSA 判定三角形全等。',
    solving_tip:
      '先看边、角或对角线是否符合平行四边形的五种判定方法。如果条件里既有边又有角，试试用角的关系证明两组对边平行，或连对角线证明三角形全等。',
    explanation:
      '①看 A，$AB$ 与 $CD$ 是同一组对边，既平行又相等，直接符合平行四边形判定定理，A 正确。\n②看 B，连接对角线 $BD$，在 $\\triangle ABD$ 与 $\\triangle CDB$ 中，已知 $AB = CD$、公共边 $BD = DB$ 及 $BD$ 的对角 $\\angle A = \\angle C$，这是无法判定全等的“SSA”（$\\angle ADB$ 与 $\\angle CBD$ 可以不相等而互补），无法推出对边平行，B 错误。\n③看 C，$OA = OC$ 且 $OB = OD$ 说明两条对角线互相平分，直接符合对角线判定定理，C 正确。\n④看 D，由 $AB \\parallel CD$ 得同旁内角 $\\angle A + \\angle D = 180^\\circ$；代入 $\\angle A = \\angle C$ 得 $\\angle C + \\angle D = 180^\\circ$（同旁内角互补），推出 $AD \\parallel BC$。两组对边分别平行，必为平行四边形，D 正确。综上选 A、C、D。',
    pitfall_summary:
      '最易错选 B（误以为一双对边相等配一双对角相等够用了）或漏选 D（没动手把 $AB \\parallel CD$ 转化为同旁内角 $\\angle A + \\angle D = 180^\\circ$ 再代换推出 $AD \\parallel BC$）。',
    core_understanding:
      '一组对边平行，又有一组对角相等，就能用同旁内角互补证明另一组对边也平行。如果只把平行换成相等，连对角线后只有 SSA，不能保证两个三角形全等。',
    extension_tip:
      '“如果把条件写成 $\\angle A = \\angle C$ 且 $\\angle B = \\angle D$，能判定四边形 $ABCD$ 是平行四边形吗？为什么？”（答：能！四边形内角和 $360^\\circ$，即 $2\\angle A + 2\\angle B = 360^\\circ$ 得 $\\angle A + \\angle B = 180^\\circ$，同理 $\\angle A + \\angle D = 180^\\circ$，两组对边都平行，这就是“两组对角分别相等的四边形是平行四边形”！）',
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
      '先连一条对角线 $AC$，把四边形分成两个三角形。这样，$EF$ 和 $HG$ 就分别是两个三角形中平行于 $AC$ 的中位线。',
    explanation:
      '①在 $\\triangle ABC$ 中应用三角形中位线定理：因为 $E$、$F$ 分别是 $AB$、$BC$ 的中点，所以 $EF$ 是 $\\triangle ABC$ 的中位线，得 $EF \\parallel AC$ 且 $EF = \\frac{1}{2}AC = 5\\text{ cm}$。\n②在 $\\triangle ADC$ 中应用三角形中位线定理：因为 $H$、$G$ 分别是 $AD$、$DC$ 的中点，所以 $HG$ 是 $\\triangle ADC$ 的中位线，得 $HG \\parallel AC$ 且 $HG = \\frac{1}{2}AC = 5\\text{ cm}$。\n③由 $EF \\parallel AC$、$HG \\parallel AC$ 得 $EF \\parallel HG$；由 $EF = \\frac{1}{2}AC$、$HG = \\frac{1}{2}AC$ 得 $EF = HG$（同理 $EH = FG = \\frac{1}{2}BD = 7\\text{ cm}$，周长 $= 5 + 7 + 5 + 7 = 24\\text{ cm}$）。根据“一组对边平行且相等的四边形是平行四边形”，四边形 $EFGH$ 一定是一个平行四边形。',
    pitfall_summary:
      '容易误以为原四边形对角线不等长（$10\\text{ cm}$ 与 $14\\text{ cm}$）且不垂直时中点四边形只是梯形或不规则四边形，忽略了两条中位线同时平行且等于同一条对角线的一半；或者多填成特殊性过强的“矩形/菱形”。',
    core_understanding:
      '顺次连接四边形各边的中点，得到的一定是平行四边形，这叫瓦里尼翁定理。再看原图的对角线：相等 $\\to$ 菱形，垂直 $\\to$ 矩形，既相等又垂直 $\\to$ 正方形。',
    extension_tip:
      '“如果原四边形 $ABCD$ 的两条对角线 $AC$ 和 $BD$ 长度都改成 $12\\text{ cm}$，这时候中点四边形 $EFGH$ 的四条边各是多少厘米？它升级成了什么图形？”（答：四条边都等于 $\\frac{1}{2} \\times 12 = 6\\text{ cm}$，四边全相等，升级成了菱形！）',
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
      '先作辅助线连接 AC 交 BD 于 O 利用大平行四边形性质得 OA=OC、OB=OD，再用等式相减推出 OE=OF，最后用在小四边形 AECF 下结论！',
    solving_tip:
      '大小两个四边形的对角线都经过 $O$，先连出另一条对角线。可以这样想：大图的对角线互相平分 $\\to$ 加减线段，证明小图的对角线也互相平分 $\\to$ 判定小图是平行四边形。',
    explanation:
      '①看 `s1`，连接 $AC$ 交 $BD$ 于点 $O$，已知四边形 $ABCD$ 是平行四边形，根据“平行四边形的对角线互相平分”性质，得到 $OA = OC$ 且 $OB = OD$。\n②看 `s2`，已知 $BE = DF$，在 $OB = OD$ 两边同时减去相等线段，得到 $OB - BE = OD - DF$，即 $OE = OF$。\n③接着看 `s3` 和 `s4`，将 $OA = OC$ 与 $OE = OF$ 用在目标四边形 $AECF$ 的两条对角线 $AC$、$EF$ 上，依据“对角线互相平分的四边形是平行四边形”就能判断出它是平行四边形。正确顺序为 `s1 -> s2 -> s3 -> s4`。',
    pitfall_summary:
      '如果先证明 $\\triangle ABE \\cong \\triangle CDF$，得到 $AE = CF$，也只证明了一组对边相等。还要再找内错角，证明 $AE \\parallel CF$。这道题用对角线互相平分来判断更简单。',
    core_understanding:
      '平行四边形的对称中心是两条对角线的交点 $O$。沿这两条线以 $O$ 为中心，对称地截短或延长线段（如 $BE = DF$），新图形的两条对角线仍在 $O$ 处互相平分，所以它也是平行四边形。',
    extension_tip:
      '“如果把点 $E$、$F$ 移到对角线 $BD$ 的反向延长线和延长线上，依然保持 $BE = DF$，刚才这四步证明还管用吗？只需把哪一个运算符号改一下？”（答：完全管用！只需把 `s2` 里的减法 $OB - BE = OD - DF$ 改成加法 $OB + BE = OD + DF$ 得 $OE = OF$ 即可！）',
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
      '注意区分 L2 中“从一个顶点引出的对角线条数 (n - 3)”与“分割成的三角形个数 (n - 2)”；L4 记住“平行线 + 角平分线 = 等腰三角形”！',
    solving_tip:
      '①正多边形的边数 $= 360^\\circ \\div$ 每个外角的度数。②从 $n$ 边形的一个顶点画出所有对角线，分成 $(n - 2)$ 个三角形。③第三边长 $= 2 \\times$ 中位线长。④看平行四边形的内角平分线和哪两条边围成等腰三角形，找出长边上与短边相等的那一段。',
    explanation:
      '①看 `L1`，任意多边形外角和恒为 $360^\\circ$，所以边数 $n = 360^\\circ \\div 30^\\circ = 12$，配 `R3`。\n②看 `L2`，从 $n$ 边形一个顶点可引 $(n - 3)$ 条对角线，将这些对角线画出后会把多边形分成 $(n - 2)$ 个三角形；当 $n = 7$ 时，分成 $7 - 2 = 5$ 个三角形，配 `R1`（干扰项 `R5` 的 $4$ 是对角线条数 $7 - 3 = 4$，切勿混淆）。\n③看 `L3`，由三角形中位线定理 $DE = \\frac{1}{2}BC$，反求第三边 $BC = 2DE = 2 \\times 4 = 8\\text{ (cm)}$，配 `R4`。\n④看 `L4`，在平行四边形 $ABCD$ 中，$AD \\parallel BC$（且 $BC = AD = 9\\text{ cm}$），所以内错角 $\\angle BEA = \\angle DAE$；又 $AE$ 平分 $\\angle BAD$ 得 $\\angle BAE = \\angle DAE$，所以 $\\angle BAE = \\angle BEA$，所以 $\\triangle ABE$ 是等腰三角形，$BE = AB = 6\\text{ cm}$，余段 $EC = BC - BE = 9 - 6 = 3\\text{ (cm)}$，配 `R2`。',
    pitfall_summary:
      '最易错把 `L2` 配成 `R5`（把分成的三角形个数 $n - 2 = 5$ 记成了引出的对角线条数 $n - 3 = 4$），以及在 `L4` 中不会把平行线的内错角与角平分线结合推导出等腰 $\\triangle ABE$。',
    core_understanding:
      '`L4` 用到了“平行线和角平分线 $\\Rightarrow$ 等腰三角形”。用平行线找出一对相等的角，再用角平分线，就能说明长边上截出的一段等于短边。',
    extension_tip:
      '“在 `L2` 的七边形中，如果所有 $7$ 个顶点引出的对角线全都算上（注意每条对角线连接两个顶点不要重复数），一个七边形总共有多少条对角线？”（答：每个顶点引 $7 - 3 = 4$ 条，共 $\\frac{7 \\times 4}{2} = 14$ 条，通用公式为 $\\frac{n(n - 3)}{2}$！）',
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
          '混淆了“对角”与“邻角”：$\\angle A$ 与 $\\angle C$ 才是相等的对角，$\\angle A$ 与 $\\angle B$ 是同旁内角（邻角），和确实为 $180^\\circ$，第一步正确',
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
      '第一步看邻角的和是不是 $180^\\circ$、对角是否相等。第二步看线段是否连接两边的中点。第三步看长短关系有没有写反：中位线是第三边的一半，第三边是中位线的两倍。',
    explanation:
      '①平行四边形中邻角 $\\angle A + \\angle B = 180^\\circ$，由 $\\angle A : \\angle B = 2 : 3$ 得 $\\angle A = 72^\\circ$、$\\angle B = 108^\\circ$，对角 $\\angle C = \\angle A = 72^\\circ$，第一步正确；对角线互相平分得 $O$ 为 $AC$ 中点，配 $M$ 为 $BC$ 中点知 $OM$ 是 $\\triangle ABC$ 对应于第三边 $AB$ 的中位线，第二步也正确。\n②最先出错的是  `step3`，三角形中位线定理是“中位线 $=$ 第三边的 $\\frac{1}{2}$”，即 $OM = \\frac{1}{2}AB$。已知较短的中位线 $OM = 4\\text{ cm}$，反求较长的第三边 $AB$ 应当乘 $2$，小涵却把倍半关系弄反算成了 $AB = \\frac{1}{2}OM = 2\\text{ cm}$！\n③正确计算应为 $AB = 2OM = 2 \\times 4 = 8\\text{ (cm)}$，代入第四步得平行四边形 $ABCD$ 的正确周长为 $2 \\times (8 + 10) = 36\\text{ (cm)}$，所以最早出错在 `step3`，正确订正选 C。',
    pitfall_summary:
      '背得熟“中位线等于第三边的一半”，一看到数字 $4$ 就顺手乘 $\\frac{1}{2}$ 得 $2$，没先分清题目给的 $4\\text{ cm}$ 究竟是第三边还是中位线本身！画草图看长短对比是最好的防呆手段。',
    core_understanding:
      '连接对角线的交点 $O$ 和某条边的中点 $M$，就能找到三角形的中位线。题目只说 $M$ 是中点，但对角线互相平分，所以 $O$ 也是中点。',
    extension_tip:
      '“在这道题订正算出 $AB = 8\\text{ cm}$、$BC = 10\\text{ cm}$ 后，如果点 $N$ 是另一条边 $CD$ 的中点，连接 $ON$，线段 $ON$ 有多长？”（答：$O$ 是 $AC$ 中点，$N$ 是 $CD$ 中点，$ON$ 是 $\\triangle ACD$ 的中位线，对应第三边 $AD = BC = 10\\text{ cm}$，所以 $ON = \\frac{1}{2} \\times 10 = 5\\text{ cm}$！）',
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
      '矩形两条对角线的夹角是 $60^\\circ$（或 $120^\\circ$），先利用对角线相等且互相平分得到 $OA = OB$。等腰三角形里有一个 $60^\\circ$ 的角，它就是等边三角形。',
    explanation:
      '①由矩形对角线性质证 $OA = OB$：因为四边形 $ABCD$ 是矩形，根据矩形的对角线相等且互相平分，得 $AC = BD$，且 $OA = \\frac{1}{2}AC$、$OB = \\frac{1}{2}BD$，所以 $OA = OB$。\n②结合 $60^\\circ$ 夹角判定等边三角形：在 $\\triangle AOB$ 中，$OA = OB$ 且 $\\angle AOB = 60^\\circ$，根据“有一个角是 $60^\\circ$ 的等腰三角形是等边三角形”，得 $\\triangle AOB$ 是等边三角形，所以 $OA = AB = 5\\text{ cm}$。\n③还原整条对角线 $AC$：因为 $O$ 是 $AC$ 的中点，所以 $AC = 2OA = 2 \\times 5 = 10\\text{ (cm)}$，选 A。',
    pitfall_summary:
      '最常见失误是算出 $OA = 5\\text{ cm}$ 就兴奋地选了 B，忘了 $OA$ 只是半条对角线；或者题目如果给的是钝角夹角 $\\angle AOD = 120^\\circ$，不会先用邻补角转成 $\\angle AOB = 60^\\circ$ 找等边三角形。',
    core_understanding:
      '平行四边形的对角线互相平分，长度却不一定相等（$OA \\neq OB$）。矩形的对角线还相等，所以 $OA = OB = OC = OD$，能分出两对全等的等腰三角形。夹角为 $60^\\circ$ 时，短边、长边和对角线的长度比是 $1 : \\sqrt{3} : 2$。',
    extension_tip:
      '“算出这条对角线 $AC = 10\\text{ cm}$ 后，结合短边 $AB = 5\\text{ cm}$，这个矩形的面积是多少平方厘米？”（答：在 $\\text{Rt}\\triangle ABC$ 中，$\\angle ABC = 90^\\circ$，由勾股定理得长边 $BC = \\sqrt{10^2 - 5^2} = 5\\sqrt{3}\\text{ cm}$，所以矩形面积为 $5 \\times 5\\sqrt{3} = 25\\sqrt{3}\\text{ cm}^2$！）',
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
      '①先把两条对角线的长度各减半，用勾股定理求边长 $AB$。②用 $\\frac{1}{2} AC \\cdot BD$ 算面积。③用“底 $AB \\times$ 高 $CH =$ 面积”求出高。',
    explanation:
      '①折半对角线在直角三角形中求菱形边长 $AB$：设菱形对角线 $AC$、$BD$ 相交于点 $O$，由菱形对角线互相垂直平分，得 $\\angle AOB = 90^\\circ$，$OA = \\frac{1}{2}AC = 3\\text{ cm}$，$OB = \\frac{1}{2}BD = 4\\text{ cm}$。在 $\\text{Rt}\\triangle AOB$ 中，由勾股定理得边长 $AB = \\sqrt{3^2 + 4^2} = 5\\text{ cm}$。\n②菱形面积等于两条对角线的积的一半，所以 $S_{\\text{菱形 }ABCD} = \\frac{1}{2} \\times AC \\times BD = \\frac{1}{2} \\times 6 \\times 8 = 24\\text{ (cm}^2\\text{)}$。\n③用面积双公式（等积法）反求高 $CH$ 并验算：菱形也是平行四边形，其面积还等于“底 $\\times$ 高”，即 $S_{\\text{菱形 }ABCD} = AB \\cdot CH = 24$。代入 $AB = 5\\text{ cm}$，得 $5 \\cdot CH = 24$，解得 $CH = \\frac{24}{5}\\text{ cm}$（即 $4.8\\text{ cm}$）。验算：$4.8 < 5$（垂线段小于斜边 $BC = 5\\text{ cm}$），合理无误！',
    pitfall_summary:
      '有两处容易错。一是算菱形面积时漏乘 $\\frac{1}{2}$ 算成 $6 \\times 8 = 48$，导致高错算成 $9.6\\text{ cm}$；二是求边长时忘了先把对角线除以 $2$，直接拿 $6$ 和 $8$ 算勾股定理得出错误边长 $10\\text{ cm}$。',
    core_understanding:
      '菱形面积可以用 $S = a \\cdot h$ 算，也可以用 $S = \\frac{1}{2} d_1 d_2$ 算。同一个面积，两种算法得到的结果相等，所以 $a \\cdot h = \\frac{1}{2} d_1 d_2$。这和用面积求直角三角形斜边上的高一样，$CH$ 正好是 $\\text{Rt}\\triangle AOB$ 斜边上高的 $2$ 倍。',
    extension_tip:
      '“对角线交点 $O$ 到菱形四条边的距离相等吗？点 $O$ 到边 $AB$ 的距离是多少厘米？”（答：完全相等！因为菱形每条对角线都平分一组对角，交点 $O$ 到四边距离相等，且等于整条高 $CH$ 的一半，即 $4.8 \\div 2 = 2.4\\text{ cm}$！）',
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
          '由斜边中线定理正确求出了斜边 $AB = 2CD = 13\\text{ cm}$，但读题粗心把斜边 $AB$ 当成了题目所求的另一条直角边 $BC$',
      },
    ],
    correct_option: 'C',
    solving_tip:
      '因为 $\\angle ACB = 90^\\circ$，点 $D$ 又是斜边 $AB$ 的中点，所以可以用“斜边 $= 2 \\times$ 斜边上的中线”。再用勾股数 $5, 12, 13$ 找到另一条直角边。',
    explanation:
      '①用直角三角形斜边中线定理求斜边 $AB$：在 $\\text{Rt}\\triangle ABC$ 中，$\\angle ACB = 90^\\circ$，点 $D$ 是斜边 $AB$ 的中点，根据“直角三角形斜边上的中线等于斜边的一半”，得 $CD = \\frac{1}{2}AB$，所以斜边 $AB = 2CD = 2 \\times 6.5 = 13\\text{ (cm)}$。\n②在 $\\text{Rt}\\triangle ABC$ 中用勾股定理求直角边 $BC$：已知斜边 $AB = 13\\text{ cm}$，直角边 $AC = 5\\text{ cm}$，由勾股定理得 $BC = \\sqrt{AB^2 - AC^2} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\text{ (cm)}$。\n③三边 $5, 12, 13$ 满足 $5^2 + 12^2 = 13^2$，斜边 $13\\text{ cm}$ 的中线恰为 $6.5\\text{ cm}$，选 C。',
    pitfall_summary:
      '一是刚算出 $AB = 13\\text{ cm}$ 就停笔误选 D，没看清问的是直角边 $BC$；二是平时也要警惕该推论的前提——只有直角三角形且必须是斜边上的中线才等于该边的一半（直角边上的中线没有这个性质！）。',
    core_understanding:
      '直角三角形斜边上的中线等于斜边的一半。把 $\\text{Rt}\\triangle ABC$ 补成矩形 $ACBE$，斜边 $AB$ 和 $CE$ 是两条相等的对角线。交点 $D$ 平分它们，所以 $CD = \\frac{1}{2}CE = \\frac{1}{2}AB$。',
    extension_tip:
      '“在这道题求出了三边 $AC = 5\\text{ cm}$、$BC = 12\\text{ cm}$、$AB = 13\\text{ cm}$ 后，被斜边中线 $CD$ 分出来的 $\\triangle BCD$ 的周长和面积各是多少？”（答：$BD = \\frac{1}{2}AB = 6.5\\text{ cm}$，周长 $= 12 + 6.5 + 6.5 = 25\\text{ cm}$；中线平分三角形面积，所以 $S_{\\triangle BCD} = \\frac{1}{2} S_{\\triangle ABC} = \\frac{1}{2} \\times (5 \\times 12 \\div 2) = 15\\text{ cm}^2$！）',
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
      '中点四边形的边分别平行于原四边形的对角线，长度是对应对角线的一半。所以原对角线相等 $\\Rightarrow$ 新图形四边相等，是菱形；原对角线垂直 $\\Rightarrow$ 新图形邻边垂直，是矩形。',
    explanation:
      '①设原四边形 $ABCD$ 各边中点顺次为 $E, F, G, H$。由三角形中位线定理，$EF \\parallel AC$ 且 $EF = \\frac{1}{2}AC$，$HG \\parallel AC$ 且 $HG = \\frac{1}{2}AC$，$EH \\parallel BD$ 且 $EH = \\frac{1}{2}BD$，$FG \\parallel BD$ 且 $FG = \\frac{1}{2}BD$，所以四边形 $EFGH$ 首先一定是平行四边形。\n②当 $ABCD$ 是矩形时，其两条对角线相等（$AC = BD$），于是 $EF = FG = GH = HE = \\frac{1}{2}AC$，四条边全部相等，所以四边形 $EFGH$ 一定是菱形！\n③当 $ABCD$ 是菱形时，其两条对角线互相垂直（$AC \\perp BD$）；因 $EF \\parallel AC$ 且 $EH \\parallel BD$，所以 $EF \\perp EH$（即 $\\angle FEH = 90^\\circ$）。有一个角是直角的平行四边形一定是矩形！因此该“互换”说法正确。',
    pitfall_summary:
      '凭视觉错觉容易误判为“假”，误以为矩形的中点四边形还是矩形、菱形的中点四边形还是菱形；实际上只有正方形（对角线既相等又垂直）的中点四边形才依然是正方形！',
    core_understanding:
      '由三角形中位线定理，中点四边形的边和原图的对角线平行，长度是它的一半。原图的对角线相等，新图形四边就相等，是菱形。原图的对角线垂直，新图形就有直角，是矩形。',
    extension_tip:
      '“那如果原四边形 $ABCD$ 不是矩形，而是一个等腰梯形（上下底平行、两腰相等），顺次连接它四条边的中点会得到什么特殊四边形？”（答：依然是菱形！因为等腰梯形的两条对角线也是相等的，只要原四边形对角线相等，中点四边形就一定是菱形！）',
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
          '只看到了对角线相等，漏看了必须先是平行四边形。等腰梯形的对角线也相等，却不是矩形。',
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
      '先圈出题目说的是“平行四边形”还是“四边形”。如果只是四边形，再看看两条对角线是否互相平分。',
    solving_tip:
      '①已知是平行四边形，对角线相等就是矩形，互相垂直就是菱形，两者都满足就是正方形。②如果只知道是四边形，用这些方法前还得证明对角线互相平分。也可以直接看有没有三个直角或四条相等的边。',
    explanation:
      '①看 A，缺少平行四边形前提！例如等腰梯形的两条对角线相等，但它不是矩形。正确定理是“对角线相等的平行四边形是矩形”（或“对角线相等且互相平分的四边形是矩形”），所以 A 为假命题。\n②看 B，已知是平行四边形（对角线已互相平分），再增加“对角线互相垂直”，根据垂直平分线的性质可知邻边相等，必为菱形，所以 B 为真命题。\n③看 C，只知道是普通四边形，仅满足对角线垂直且相等，如果交点不是中点（例如一根线段平分另一根，但自身被分成 $1 : 3$），围成的是风筝状的筝形而非正方形，所以 C 为假命题。\n④看 D，在平行四边形基础上，“有一个角是直角”使其成为矩形，“有一组邻边相等”又使其成为菱形，既是矩形又是菱形的四边形必为正方形，所以 D 为真命题。综上选 B、D。',
    pitfall_summary:
      'A 和 C 容易看漏“平行”两个字。“四边形”的范围比“平行四边形”大，原来成立的结论就不一定成立了。',
    core_understanding:
      '看清这些图形的关系：四边形 $\\supset$ 平行四边形 $\\supset$（矩形 $\\cap$ 菱形 $= $ 正方形）。如果只知道是四边形，就要先证明是平行四边形，再看能否证明是矩形或菱形。',
    extension_tip:
      '“如果从普通‘四边形’出发，不用对角线，只看‘角’需要几个直角才能判定它是矩形？只看‘边’需要几条边相等才能判定它是菱形？”（答：有三个角是直角的四边形是矩形（第四角自动 $90^\\circ$）；四条边都相等的四边形是菱形！）',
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
      '在 △AOB 中，同时观察两个条件：①OA = OB（两边相等是什么三角形？）；②AC ⊥ BD 即 ∠AOB = 90°（有一个角是直角是什么三角形？），合起来叫什么？',
    solving_tip:
      '在同一个三角形里找两个条件：矩形的性质给出 $OA = OB$，菱形的性质给出 $\\angle AOB = 90^\\circ$。想想 $\\triangle AOB$ 既有两条相等的边又有直角，叫什么三角形？',
    explanation:
      '①因为正方形是特殊的矩形，其对角线相等且互相平分，所以 $OA = OB = OC = OD$，分出的四个小三角形 $\\triangle AOB$、$\\triangle BOC$、$\\triangle COD$、$\\triangle DOA$ 首先都是等腰三角形。\n②因为正方形又是特殊的菱形，其对角线互相垂直（$AC \\perp BD$），所以交点处的四个角 $\\angle AOB = \\angle BOC = \\angle COD = \\angle DOA = 90^\\circ$，这四个小三角形同时又都是直角三角形（且每条对角线平分正方形的 $90^\\circ$ 内角，底角均为 $45^\\circ$）。\n③由 SAS（四组直角边均相等且夹角均为 $90^\\circ$）知这 $4$ 个三角形彼此全等，且每一个都是等腰直角三角形。',
    pitfall_summary:
      '只写“直角”或“等腰”都不完整。一般菱形能分出 $4$ 个全等的直角三角形，一般矩形能分出两对全等的等腰三角形。正方形分出的 $4$ 个三角形既等腰又直角。也不能写“等边”，因为顶角是 $90^\\circ$，不是 $60^\\circ$。',
    core_understanding:
      '正方形的对角线把它分成 $4$ 个全等的等腰直角三角形，三边比是 $1 : 1 : \\sqrt{2}$。这样就能算出对角线长 $d = \\sqrt{2}a$，也能用对角线长求面积 $S = \\frac{1}{2}d^2$。',
    extension_tip:
      '“连上正方形的两条对角线后，整张图里一共能数出多少个等腰直角三角形（别忘了大的！）？”（答：一共 $8$ 个！除了以 $O$ 为直角顶点的 $4$ 个小等腰直角三角形外，每条对角线还把正方形分成 $2$ 个大等腰直角三角形，两条对角线共 $4$ 个大的，$4 + 4 = 8$ 个！）',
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
      '已知 EF ⊥ AC 和 OA = OC，还要证明 OE = OF。先用平行线找出相等的角，再证明三角形全等。这样就能证明四边形是平行四边形，最后用对角线垂直判定它是菱形。',
    solving_tip:
      '先用矩形对边平行找出相等的内错角 $\\to$ 用 ASA 证明三角形全等，说明另一条对角线也被平分 $\\to$ 证明是平行四边形 $\\to$ 用对角线垂直判定它是菱形。',
    explanation:
      '①看 `s1`，利用外框矩形 $ABCD$ 的对边平行 $AD \\parallel BC$，得出内错角 $\\angle EAO = \\angle FCO$。\n②看 `s2`，线段 $EF$ 垂直平分 $AC$ 只直接给出了 $OA = OC$ 和直角 $\\angle AOE = \\angle COF = 90^\\circ$，还不知道 $O$ 是否平分 $EF$；配合 `s1` 的等角，由 ASA 证得 $\\triangle AOE \\cong \\triangle COF$，所以 $OE = OF$。\n③接着看 `s3` 和 `s4`，由 $OA = OC$ 与 $OE = OF$ 先判定四边形 $AFCE$ 是平行四边形；最后加上已知 $EF \\perp AC$，依据“对角线互相垂直的平行四边形是菱形”就能证明它是菱形。正确顺序为 `s1 -> s2 -> s3 -> s4`。',
    pitfall_summary:
      '证明时别跳过 `s2` 和 `s3`：只看到 $EF$ 垂直平分 $AC$（有垂直、有 $OA = OC$），没证 $OE = OF$ 也没先写“四边形 $AFCE$ 是平行四边形”，就直接跳步写“所以 $AFCE$ 是菱形”！',
    core_understanding:
      '①折叠矩形，让顶点 $A$ 和 $C$ 重合，折痕 $EF$ 就垂直平分对角线 $AC$。②要证明中间重叠的四边形 $AFCE$ 是菱形，可以按这个顺序：四边形 $\\to$ 平行四边形 $\\to$ 菱形。',
    extension_tip:
      '“在刚才这道题里，如果矩形的宽 $AB = 6\\text{ cm}$、长 $BC = 8\\text{ cm}$，你能用勾股方程算出这个菱形 $AFCE$ 的边长 $AF$ 是多少厘米吗？”（答：设菱形边长 $AF = CF = x\\text{ cm}$，则 $BF = (8 - x)\\text{ cm}$，在 $\\text{Rt}\\triangle ABF$ 中列 $6^2 + (8 - x)^2 = x^2$，解得 $16x = 100$，即菱形边长 $AF = 6.25\\text{ cm}$！）',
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
      '①斜边上的中线把直角三角形分成两个等腰三角形（$\\angle ACD = \\angle A$，$\\angle BCD = \\angle B$）。②有一个角是 $60^\\circ$ 的菱形，短对角线等于边长。③知道正方形的对角线长，可以用 $S = \\frac{1}{2}d^2$ 求面积。④知道菱形的一边和一条对角线，可以用勾股数 $(5, 12, 13)$ 求另一条对角线。',
    explanation:
      '①看 `L1`，在 $\\text{Rt}\\triangle ABC$ 中，$\\angle B = 90^\\circ - 35^\\circ = 55^\\circ$；由斜边上的中线等于斜边的一半得 $CD = \\frac{1}{2}AB = BD$，等腰 $\\triangle BCD$ 中等边对等角得 $\\angle BCD = \\angle B = 55^\\circ$，配 `R4`。\n②算 `L2`（$60^\\circ$ 特殊菱形）：菱形四边相等，边长 $= 20 \\div 4 = 5\\text{ (cm)}$；夹 $60^\\circ$ 内角的两边长均为 $5\\text{ cm}$，连接较短对角线构成等边三角形，所以较短对角线长等于边长 $5\\text{ cm}$，配 `R1`。\n③看 `L3`，正方形是两条对角线相等（均为 $6\\text{ cm}$）的特殊菱形，直接套用菱形对角线面积公式得 $S = \\frac{1}{2} \\times 6 \\times 6 = 18\\text{ (cm}^2\\text{)}$，配 `R5`。\n④看 `L4`，已知对角线折半得 $5\\text{ cm}$，结合边长 $13\\text{ cm}$ 由勾股定理求得另一条半对角线为 $\\sqrt{13^2 - 5^2} = 12\\text{ cm}$，乘 $2$ 还原整条对角线为 $24\\text{ cm}$，所以面积 $S = \\frac{1}{2} \\times 10 \\times 24 = 120\\text{ (cm}^2\\text{)}$，配 `R3`（干扰项 `R2` 的 $60\\text{ cm}^2$ 是忘了把半对角线 $12\\text{ cm}$ 乘 $2$ 算出的典型错解）。',
    pitfall_summary:
      '`L4` 容易误配干扰项 `R2`（$60\\text{ cm}^2$）：算出直角边 $OB = 12\\text{ cm}$ 后，忘了它只是半条对角线，直接拿 $\\frac{1}{2} \\times 10 \\times 12 = 60$ 交卷；`L3` 则容易不看“对角线”三字误算成 $6^2 = 36\\text{ cm}^2$。',
    core_understanding:
      '`L2` 中有 $60^\\circ$（或 $120^\\circ$）角的菱形，和第 1 题中对角线夹角为 $60^\\circ$ 的矩形有相似之处。都能找到两个全等的等边三角形和四个含 $30^\\circ$ 角的直角三角形，三边关系都是 $1 : \\sqrt{3} : 2$。',
    extension_tip:
      '“在 `L2` 那个边长 $5\\text{ cm}$、内角 $60^\\circ$ 的菱形中，较短对角线是 $5\\text{ cm}$，那它的较长对角线和菱形面积分别是多少？”（答：半短对角线为 $\\frac{5}{2}\\text{ cm}$，由勾股定理得半长对角线为 $\\frac{5\\sqrt{3}}{2}\\text{ cm}$，所以较长对角线为 $5\\sqrt{3}\\text{ cm}$，面积为 $\\frac{1}{2} \\times 5 \\times 5\\sqrt{3} = \\frac{25\\sqrt{3}}{2}\\text{ cm}^2$！）',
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
          '同一个已知条件可以用好几次。真正的问题在第二步，给出的条件还不能证明它是平行四边形。',
      },
      {
        key: 'D',
        label:
          '第二步多余但结论没错：不需要证平行四边形，由 $AC = BD$ 直接根据“对角线相等的四边形是矩形”就能一步证出矩形',
        misconception:
          '陷入了“对角线相等的四边形是矩形”的假命题误区：缺少平行四边形前提时，对角线相等的四边形完全可以是等腰梯形甚至一般等对角线四边形',
      },
    ],
    correct_option: 'B',
    misconception_hint:
      '画一个上底短、下底长的等腰梯形 ABCD（AD ∥ BC 且两腰 AB = CD）：量一量它的两条对角线 AC 和 BD 相不相等？它是平行四边形或矩形吗？',
    solving_tip:
      '用等腰梯形试一试。①一组对边平行（$AD \\parallel BC$）。②另一组对边相等（$AB = CD$）。③两条对角线也相等（$AC = BD$）。如果等腰梯形也满足条件，就不能断定图形是平行四边形或矩形。',
    explanation:
      '①看 `step1`，第一步只是如实摘录题目已知条件 $AD \\parallel BC$，这一步没错。\n②最先出错的是  `step2`，小航知道第四步要用“对角线相等的平行四边形是矩形”，于是为了凑出“平行四边形”，在第二步用错了判断方法“一组对边平行 + 对角线相等 $\\Rightarrow$ 平行四边形”。事实上，等腰梯形的上底与下底平行（$AD \\parallel BC$），且其两条对角线也相等（$AC = BD$），但等腰梯形既不是平行四边形，也不是矩形！\n③假如某四边形真是平行四边形且 $AC = BD$，第三、四步的推理本身是符合“对角线相等的平行四边形是矩形”的；错就错在 `step2` 的平行四边形还没证出来。要把条件改成“$AD \\parallel BC$ 且 $AD = BC$”（或补“$AB \\parallel CD$”）排除等腰梯形后，才能确定它是矩形，选 B。',
    pitfall_summary:
      '等腰梯形不只有两底平行、两腰相等，两条对角线也相等，用 SAS 证明三角形全等就能看出来。只看到 $AD \\parallel BC + AC = BD$ 就断定是平行四边形或矩形，会漏掉等腰梯形。',
    core_understanding:
      '想想等腰梯形，就能看出三种说法都不可靠。①一组对边平行，另一组相等，不一定是平行四边形。②对角线相等，不一定是矩形。③再加上一组对边平行，也不能保证是矩形。',
    extension_tip:
      '“如果在四边形 $ABCD$ 中，把题目里的 $AD \\parallel BC$ 换成‘对角线互相平分（$OA = OC, OB = OD$）’，再配对角线相等 $AC = BD$，能证出它是矩形吗？”（答：能！对角线互相平分直接严格判定它是平行四边形，再加 $AC = BD$ 立得它是矩形，且此时 $OA = OB = OC = OD$！）',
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
