import type {
  Dependency,
  Question,
  Topic,
  VerifyMetadata,
} from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'confirmed',
  reviewer: 'RootTrace 数学教研扩充组（逐题确认）',
  date: '2026-12-08',
};

const TOPICS: Topic[] = [
  {
    id: 'geo.isosceles-pythagorean',
    subject: 'math',
    name: '等腰三角形“三线合一”与勾股定理计算',
    grade: 8,
    stage: '初中',
    module: 'geometry',
    standard:
      '掌握等腰三角形“等边对等角”及顶角平分线、底边上的中线、底边上的高相互重合（“三线合一”），掌握直角三角形勾股定理 $a^2 + b^2 = c^2$ 及其逆定理，能完成边角分类讨论与折叠方程求解',
    curriculum_ref:
      "人教版（2024）八年级上册第十五章 15.3《等腰三角形》、八年级下册第二十章《勾股定理》；课标（2022）第四学段·图形的性质",
    mastery:
      '能对等腰三角形未知腰底或顶角底角分情况讨论（算边后必查三角形三边不等式，算角时明确直角与钝角只能作顶角），熟练作底边高利用“三线合一”拆出直角三角形，分清未知边是直角边还是斜边运用 $a^2 + b^2 = c^2$，并能对翻折问题建立方程 $(a - x)^2 + b^2 = x^2$ 求解',
    study_guide: {
      concept_plain:
        '把等腰三角形沿顶角平分线对折，左右两半正好重合。所以顶角平分线、底边上的中线、底边上的高是同一条线段，叫“三线合一”。画出底边上的高，就得到两个完全一样的直角三角形。用勾股定理就能算出高、腰或底。它说的是，两条直角边的平方和等于斜边的平方（$a^2 + b^2 = c^2$）。',
      core_rules: [
        '等腰“三线合一”规则：等腰三角形顶角平分线、底边上的中线、底边上的高互相重合（切记：仅对“底边”成立，一般等腰三角形腰上的高与中线不重合！）。',
        '边角分类双检验：未指明腰和底时分两类算边，最后必查“两短边之和 $>$ 最长边”；未指明顶角和底角时，若已知角 $\\ge 90^\\circ$，它只能作顶角。',
        '勾股定理与逆定理：直角三角形两直角边 $a, b$ 与斜边 $c$ 满足 $a^2 + b^2 = c^2$（未指明斜边时需分“最长已知边作直角边或作斜边”讨论）；反之三边满足 $a^2 + b^2 = c^2$ 必为直角三角形，最长边所对角为 $90^\\circ$。',
        '翻折勾股方程模板：折叠抓“翻折前后对应边相等”，设所求段为 $x$，把余段写成 $(a - x)$，归拢到同一直角三角形列 $(a - x)^2 + b^2 = x^2$（展开后 $x^2$ 自动抵消成一次方程）。',
      ],
      steps: [
        '第一步：过顶点作底边上的高，由“三线合一”先平分底边（底的一半 $= \\frac{\\text{底}}{2}$），再进直角三角形用勾股定理求高。',
        '第二步：没说这条边是腰还是底，就分两种情况算。没说这个角是顶角还是底角，也要分别算。算完看两条短边的和是否大于最长边，再看底角是不是锐角。',
        '第三步：先找 $90^\\circ$ 直角对面的斜边 $c$；求斜边做加法 $c^2 = a^2 + b^2$，求直角边做减法 $a^2 = c^2 - b^2$（熟记 $3,4,5$；$5,12,13$；$6,8,10$；$8,15,17$ 常见勾股数）。',
        '第四步：标出翻折相等的线段与直角，设未知段为 $x$，在含 $x$ 的直角三角形中列 $(a - x)^2 + b^2 = x^2$ 展开求解。',
      ],
      pitfall:
        '1. 等腰三角形已知两边求周长时漏查“两边之和大于第三边”，误留拼不成三角形的废解；2. 题目只说“直角三角形两边长为 $6$ 和 $8$”就默认第三边一定是斜边 $10$，漏掉 $8$ 作斜边时的直角边 $2\\sqrt{7}$。',
      parent_tip:
        "做勾股定理题时，只问孩子两句：“哪条边对着直角？它才是斜边。”“算出来的三条边，两条短边加起来比最长的边长吗？”这两句能帮孩子避开大部分错误。",
      worked_example: {
        problem:
          '在等腰 $\\triangle ABC$ 中，腰 $AB = AC = 17\\text{ cm}$，底边 $BC = 16\\text{ cm}$。过顶点 $A$ 作 $AD \\perp BC$ 于点 $D$，求底边上的高 $AD$ 的长以及 $\\triangle ABC$ 的面积。',
        walkthrough: [
          '第一步：在等腰 $\\triangle ABC$ 中，$AB = AC$ 且 $AD \\perp BC$，由“三线合一”知 $AD$ 同时是底边 $BC$ 上的中线，所以 $BD = \\frac{1}{2}BC = \\frac{1}{2} \\times 16 = 8\\text{ (cm)}$。',
          '第二步：在 $\\text{Rt}\\triangle ABD$ 中，$\\angle ADB = 90^\\circ$，斜边 $AB = 17\\text{ cm}$，直角边 $BD = 8\\text{ cm}$，由勾股定理得 $AD^2 = AB^2 - BD^2 = 17^2 - 8^2 = 289 - 64 = 225$，因 $AD > 0$，得 $AD = 15\\text{ cm}$。',
          '第三步：$S_{\\triangle ABC} = \\frac{1}{2} \\times BC \\times AD = \\frac{1}{2} \\times 16 \\times 15 = 120\\text{ (cm}^2\\text{)}$。检验：$8^2 + 15^2 = 289 = 17^2$ ✓，三边 $17, 17, 16$ 满足 $16 + 17 > 17$ ✓。',
        ],
        answer: '底边上的高 $AD = 15\\text{ cm}$，$\\triangle ABC$ 的面积为 $120\\text{ cm}^2$。',
      },
      mistake_contrast: {
        wrong:
          '已知等腰三角形的两边长分别为 $3\\text{ cm}$ 和 $7\\text{ cm}$，分两类算出周长为 $3 + 3 + 7 = 13\\text{ (cm)}$ 或 $7 + 7 + 3 = 17\\text{ (cm)}$',
        correct:
          '当 $3\\text{ cm}$ 为腰时，$3 + 3 = 6 < 7$，不满足“两边之和大于第三边”，不能围成三角形（舍去）；仅 $7\\text{ cm}$ 为腰、$3\\text{ cm}$ 为底成立，周长唯一为 $17\\text{ cm}$',
        analysis:
          '分情况算出三条边后，还要看看能不能拼成三角形。两条短边的和必须大于最长边。如果小于或等于最长边，就要舍去这种情况。',
      },
      quick_checks: [
        {
          question:
            '等腰三角形的一个内角是 $100^\\circ$，它的另外两个内角各是多少度？能把 $100^\\circ$ 当成底角分类讨论吗？',
          answer:
            '不能当成底角（若底角为 $100^\\circ$，两底角和已达 $200^\\circ > 180^\\circ$）；钝角 $100^\\circ$ 只能是顶角，两个底角各为 $(180^\\circ - 100^\\circ) \\div 2 = 40^\\circ$。',
        },
        {
          question:
            '在直角三角形中，已知一条直角边长 $5$，斜边长 $13$，求另一条直角边应该用平方相加还是平方相减？结果是多少？',
          answer:
            '已知斜边求直角边用平方相减：另一条直角边的平方 $= 13^2 - 5^2 = 169 - 25 = 144$，所以另一条直角边长为 $12$（常见勾股数 $5, 12, 13$）。',
        },
      ],
    },
    verify: V,
  },
  {
    id: 'geo.similar-triangles',
    subject: 'math',
    name: '相似三角形的判定与对应边成比例',
    grade: 9,
    stage: '初中',
    module: 'geometry',
    anchor: true,
    standard:
      '掌握相似三角形的判定定理（两角分别相等、两边成比例且夹角相等、三边成比例）及平行线截相似（A 字型、8 字型），掌握对应边成比例、周长比等于相似比 $k$、面积比等于相似比的平方 $k^2$',
    curriculum_ref:
      "人教版九年级下册第二十七章《相似》（当前课本库中 9 下为 2013 审定版；2024 新版九年级下册尚未投用）；课标（2022）第四学段·图形的变化",
    mastery:
      '能灵活运用 AA、SAS（两边成比例且夹角相等）、SSS（三边成比例）判定三角形相似，准确识别平行线构造的“A 字型（上比全）”与“8 字型”模型列出比例式求线段长，严格区分周长/对应高之比 $= k$ 与面积之比 $= k^2$',
    study_guide: {
      concept_plain:
        '相似三角形就是“形状完全一样、大小按同一比例放大或缩小”的两个三角形：它们的对应角完全相等，对应边的长度之比都等于同一个常数 $k$（叫相似比）。八年级学的全等三角形，其实就是相似比 $k = 1$ 的特殊相似三角形。',
      core_rules: [
        '三大相似判定定理：①两角分别相等（AA，最常用）；②两边成比例且夹角相等（SAS，角必须是夹在两组边中间的夹角！）；③三边成比例（SSS，三边先从小到大排序再核对比例）。',
        '当 $DE \\parallel BC$ 时，可以找出两个相似三角形。在“A 字型”里，$\\frac{DE}{BC} = \\frac{AD}{AB}$ 比的是上面一段和整条边，不是上面一段和下面一段。在“8 字型”里，可以用相等的内错角找对应边。',
        '线性比 $k$ 与面积比 $k^2$ 规则：若相似比为 $k$，则对应边、对应高、对应中线、对应角平分线及周长之比都等于 $k$；唯独面积之比等于相似比的平方 $k^2$！',
        '对应顶点对位口诀：写 $\\triangle ABC \\sim \\triangle DEF$ 时对应顶点对齐，按字母位置可直接写出 $\\frac{AB}{DE} = \\frac{BC}{EF} = \\frac{AC}{DF} = k$。',
      ],
      steps: [
        '第一步：优先找两组相等的角（公共角、对顶角、平行线的同位角/内错角、直角 $90^\\circ$）用 AA；只有一组角相等时，核查夹这组角的两边是否成比例（SAS）。',
        '第二步：把相等角的顶点写在相同次序的位置（如 $\\triangle ADE \\sim \\triangle ABC$），直接对照字母位置列出对应边比例式。',
        '第三步：已知上下两段 $AD$ 与 $DB$ 求平行底边 $DE$ 时，先把整条边 $AB = AD + DB$ 算出来，列“上比全” $\\frac{DE}{BC} = \\frac{AD}{AD + DB}$ 交叉相乘求解。',
        '第四步：由相似比 $k$ 算周长直接乘除 $k$，算面积必须用 $k^2$；反过来已知面积比 $m : n$ 求相似比或周长比，必须先开方取 $\\sqrt{m} : \\sqrt{n}$。',
      ],
      pitfall:
        '1. A 字型平行相似中，已知 $AD = 2, DB = 3$，求 $\\frac{DE}{BC}$ 时错写成“上比下 $\\frac{2}{3}$”（大三角形对应边是全长 $AB = 5$，应为 $\\frac{2}{5}$）；2. 把相似三角形的面积比误当成等于相似比 $k$，漏了平方成 $k^2$。',
      parent_tip:
        "在方格纸上让孩子把一个直角三角形的每条边都放大到 2 倍，再数一数大三角形里能放下几个原来的小三角形（4 个）。亲手数过，孩子就会记住“面积比等于相似比的平方”。",
      worked_example: {
        problem:
          '在 $\\triangle ABC$ 中，点 $D$、$E$ 分别在边 $AB$、$AC$ 上，且 $DE \\parallel BC$。已知 $AD = 3\\text{ cm}$，$DB = 6\\text{ cm}$，$BC = 15\\text{ cm}$，$\\triangle ADE$ 的面积为 $4\\text{ cm}^2$。求线段 $DE$ 的长以及 $\\triangle ABC$ 的面积。',
        walkthrough: [
          '第一步：因为 $DE \\parallel BC$，同位角 $\\angle ADE = \\angle B$，且 $\\angle A = \\angle A$（公共角），由 AA 判定 $\\triangle ADE \\sim \\triangle ABC$；先算大三角形整条边 $AB = AD + DB = 3 + 6 = 9\\text{ (cm)}$。',
          '第二步：再算 $DE$ 的长。相似比 $k = \\frac{AD}{AB} = \\frac{3}{9} = \\frac{1}{3}$，由对应边成比例 $\\frac{DE}{BC} = \\frac{1}{3}$，得 $DE = 15 \\times \\frac{1}{3} = 5\\text{ (cm)}$。',
          '第三步：根据面积比 $= k^2$，$\\frac{S_{\\triangle ADE}}{S_{\\triangle ABC}} = k^2 = \\left(\\frac{1}{3}\\right)^2 = \\frac{1}{9}$，代入 $S_{\\triangle ADE} = 4\\text{ cm}^2$，解得 $S_{\\triangle ABC} = 4 \\times 9 = 36\\text{ (cm}^2\\text{)}$。',
        ],
        answer: '$DE = 5\\text{ cm}$，$\\triangle ABC$ 的面积为 $36\\text{ cm}^2$。',
      },
      mistake_contrast: {
        wrong:
          '在 $\\triangle ABC$ 中，$DE \\parallel BC$，$AD = 4$，$DB = 6$，$BC = 15$，列式 $\\frac{DE}{15} = \\frac{4}{6}$ 得 $DE = 10$；并写面积比 $\\frac{S_{\\triangle ADE}}{S_{\\triangle ABC}} = \\frac{2}{5}$',
        correct:
          '$\\triangle ADE \\sim \\triangle ABC$ 对应边是 $AD$ 与全长 $AB = 4 + 6 = 10$，应列 $\\frac{DE}{15} = \\frac{4}{10} = \\frac{2}{5}$ 得 $DE = 6$；面积比等于相似比的平方 $\\left(\\frac{2}{5}\\right)^2 = \\frac{4}{25}$',
        analysis:
          '下半部分 $DBCE$ 是梯形而不是三角形，$DB = 6$ 并不是 $\\triangle ABC$ 的完整边；求平行底边必须用“小三角形边 $:$ 大三角形整边（上比全）”，且面积比必须将相似比平方。',
      },
      quick_checks: [
        {
          question:
            '已知 $\\triangle ABC \\sim \\triangle DEF$，相似比为 $2 : 3$，它们的周长之比是多少？面积之比又是多少？',
          answer:
            '周长之比等于相似比，为 $2 : 3$；面积之比等于相似比的平方，为 $2^2 : 3^2 = 4 : 9$。',
        },
        {
          question:
            '一个三角形有两个内角分别是 $50^\\circ$ 和 $60^\\circ$，另一个三角形有两个内角分别是 $50^\\circ$ 和 $70^\\circ$，它们相似吗？依据是什么？',
          answer:
            '相似！第一个三角形第三个内角为 $180^\\circ - 50^\\circ - 60^\\circ = 70^\\circ$，两个三角形有两组角分别相等（$50^\\circ$ 和 $70^\\circ$），依据 AA 可判定相似。',
        },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  {
    from: 'geo.congruent-triangles',
    to: 'geo.isosceles-pythagorean',
    strength: 'hard',
    reason:
      '等腰三角形“等边对等角”与“三线合一”的定理证明，以及直角翻折问题中对应边角相等的转化，均以全等三角形判定为直接基础',
    verify: V,
  },
  {
    from: 'geo.area-triangle-quad',
    to: 'geo.isosceles-pythagorean',
    strength: 'hard',
    reason:
      '用勾股定理求出等腰三角形底边高后计算面积，以及利用“等积法”反求直角三角形斜边高或等腰三角形腰上的高，直接依赖三角形面积公式',
    verify: V,
  },
  {
    from: 'alg.mul-formulas-factor',
    to: 'geo.isosceles-pythagorean',
    strength: 'soft',
    reason:
      '解图形翻折勾股方程 $(a - x)^2 + b^2 = x^2$ 时，需要展开完全平方式 $(a - x)^2 = a^2 - 2ax + x^2$ 才能抵消二次项化为一次方程',
    verify: V,
  },
  {
    from: 'geo.parallel-lines',
    to: 'geo.similar-triangles',
    strength: 'hard',
    reason:
      '平行线截三角形构造“A 字型”与“8 字型”相似时，必须依靠两直线平行同位角相等、内错角相等为 AA 相似提供等角条件',
    verify: V,
  },
  {
    from: 'geo.congruent-triangles',
    to: 'geo.similar-triangles',
    strength: 'hard',
    reason:
      '全等三角形是相似比为 $1$ 的特殊相似，相似判定的 AA、SAS、SSS 结构与对应顶点对齐规则均由全等推理体系推广而来',
    verify: V,
  },
  {
    from: 'frac.ratio-proportion',
    to: 'geo.similar-triangles',
    strength: 'hard',
    reason:
      '由相似三角形对应边成比例列出比例式并交叉相乘求未知线段，以及化简相似比、周长比与面积比，必须以比和比例性质为运算基础',
    verify: V,
  },
  {
    from: 'geo.isosceles-pythagorean',
    to: 'geo.similar-triangles',
    strength: 'soft',
    reason:
      '相似三角形综合推理（如等腰三角形顶角底角相似辨析、直角三角形斜边高母子相似与勾股求边结合）常需联用三线合一与勾股定理',
    verify: V,
  },
];

const QUESTIONS: Question[] = [
  // ==================== 1. geo.isosceles-pythagorean (9 questions) ====================
  {
    id: 'q.geo.isosceles-pythagorean.1',
    topic_id: 'geo.isosceles-pythagorean',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '在等腰 $\\triangle ABC$ 中，腰 $AB = AC = 13\\text{ cm}$，底边 $BC = 10\\text{ cm}$，过顶点 $A$ 作 $AD \\perp BC$ 于点 $D$。则 $\\triangle ABC$ 的面积是多少？',
    options: [
      {
        key: 'A',
        label: '$120\\text{ cm}^2$',
        math_value: '120',
        misconception:
          '算对了底边 10 cm 和高 12 cm，但套用三角形面积公式时漏掉了“除以 2”，直接算成 10 × 12 = 120',
      },
      {
        key: 'B',
        label: '$65\\text{ cm}^2$',
        math_value: '65',
        misconception:
          '没有用勾股定理求垂直高 AD，误把倾斜的腰长 13 cm 当作底边 10 cm 上的高算成了 10 × 13 ÷ 2 = 65',
      },
      {
        key: 'C',
        label: '$60\\text{ cm}^2$',
        math_value: '60',
      },
      {
        key: 'D',
        label: '$30\\text{ cm}^2$',
        math_value: '30',
        misconception:
          '只算出了左半边直角三角形 △ABD 的面积 5 × 12 ÷ 2 = 30，忘了整个等腰三角形由左右两个全等直角三角形拼成',
      },
    ],
    correct_option: 'C',
    solving_tip:
      '已知等腰三角形三边求面积的标准两步曲：先用“三线合一”把底边折半，再进半个直角三角形用勾股定理（$5, 12, 13$）算出高 $AD$！',
    explanation:
      '①在等腰 $\\triangle ABC$ 中，$AB = AC = 13\\text{ cm}$ 且 $AD \\perp BC$，由等腰三角形“三线合一”知点 $D$ 是底边 $BC$ 的中点，故 $BD = \\frac{1}{2}BC = \\frac{1}{2} \\times 10 = 5\\text{ (cm)}$。\n②再求高 $AD$。在 $\\text{Rt}\\triangle ABD$ 中，$\\angle ADB = 90^\\circ$，斜边 $AB = 13\\text{ cm}$，直角边 $BD = 5\\text{ cm}$，故 $AD = \\sqrt{AB^2 - BD^2} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = 12\\text{ (cm)}$。\n③以整个 $BC = 10\\text{ cm}$ 为底、$AD = 12\\text{ cm}$ 为高，得 $S_{\\triangle ABC} = \\frac{1}{2} \\times 10 \\times 12 = 60\\text{ (cm}^2\\text{)}$，故选 C。',
    pitfall_summary:
      '一忌不作高直接拿腰长乘底边（误选 B）；二忌算出 $BD = 5$ 和 $AD = 12$ 后只算了半边面积 $30\\text{ cm}^2$（误选 D），或者用整底 $10$ 乘高 $12$ 却忘了除以 $2$（误选 A）。',
    core_understanding:
      '等腰三角形底边上的高能直接用来算面积。它还把底边平分，把原来的三角形分成两个直角三角形，这样就能用勾股定理求边长了。',
    extension_tip:
      '家长追问：“如果保持腰长 $13\\text{ cm}$ 不变，把底边改成 $24\\text{ cm}$，底边上的高和三角形面积会变成多少？”（答：底边一半变成 $12\\text{ cm}$，由勾股数 $5, 12, 13$ 知高变成 $5\\text{ cm}$，面积仍为 $24 \\times 5 \\div 2 = 60\\text{ cm}^2$！）',
    math_check: { kind: 'rational_eval', expression: '10 * 12 / 2', expected: '60' },
    verify: V,
  },
  {
    id: 'q.geo.isosceles-pythagorean.2',
    topic_id: 'geo.isosceles-pythagorean',
    role: 'confirm',
    question_type: 'numeric_or_fraction',
    prompt:
      '有一张长方形纸片 $ABCD$，其中宽 $AB = CD = 8\\text{ cm}$，长 $AD = BC = 10\\text{ cm}$。在边 $CD$ 上取一点 $F$，沿直线 $AF$ 将 $\\triangle ADF$ 翻折，使顶点 $D$ 恰好落在边 $BC$ 上的点 $E$ 处。求线段 $DF$ 的长是多少厘米？',
    unit: 'cm',
    input_hint: '先在 Rt△ABE 中由 AB=8、AE=AD=10 求出 BE=6 得 EC=4；再设 DF=EF=x，则 CF=8-x，在 Rt△ECF 中列勾股方程',
    require_simplified: true,
    correct_value: '5',
    solving_tip:
      '长方形折纸连用两次勾股定理：第一次在已知两边的 $\\text{Rt}\\triangle ABE$ 里实算求出落点位置 $BE$ 和余段 $EC$；第二次设 $DF = x$，把 $EF = x$ 和 $CF = 8 - x$ 归拢到角落 $\\text{Rt}\\triangle ECF$ 里列折叠方程！',
    explanation:
      '①先在 $\\text{Rt}\\triangle ABE$ 中找出折过去的点。由 $\\triangle ADF$ 沿 $AF$ 翻折至 $\\triangle AEF$，得 $AE = AD = 10\\text{ cm}$，$EF = DF$。在 $\\text{Rt}\\triangle ABE$ 中，$\\angle B = 90^\\circ$，$AB = 8\\text{ cm}$，斜边 $AE = 10\\text{ cm}$，由勾股定理得 $BE = \\sqrt{10^2 - 8^2} = 6\\text{ cm}$，从而边 $BC$ 上的余段 $EC = BC - BE = 10 - 6 = 4\\text{ (cm)}$。\n②再看角落里的 $\\text{Rt}\\triangle ECF$。设所求线段 $DF = x\\text{ cm}$，则翻折过去对应的斜边 $EF = DF = x\\text{ cm}$，边 $CD$ 上余下的直角边 $CF = (8 - x)\\text{ cm}$。在 $\\text{Rt}\\triangle ECF$（$\\angle C = 90^\\circ$）中，由勾股定理列方程：$(8 - x)^2 + 4^2 = x^2$。\n③展开后可以消去 $x^2$。由 $64 - 16x + x^2 + 16 = x^2$，两边同时减去 $x^2$ 得 $80 - 16x = 0$，解得 $x = 5$。验算：当 $DF = EF = 5\\text{ cm}$ 时，$CF = 8 - 5 = 3\\text{ cm}$，在 $\\text{Rt}\\triangle ECF$ 中 $3^2 + 4^2 = 9 + 16 = 25 = 5^2$，严丝合缝！',
    pitfall_summary:
      '一容易把所求的 $DF = 5\\text{ cm}$ 与余段 $CF = 3\\text{ cm}$ 答反（设谁为 $x$ 要看清题目问的是 $DF$ 还是 $CF$）；二容易在展开 $(8 - x)^2$ 时漏掉中间项 $-16x$ 写成 $64 - x^2$。',
    core_understanding:
      '翻折前后线段一样长。把整条边 $CD = 8$ 分成 $x$ 和 $(8 - x)$，其中 $x$ 折过去成了直角三角形的斜边，$(8 - x)$ 还是直角边。用勾股定理列出 $(a - x)^2 + b^2 = x^2$，展开后两边的二次项可以抵消。',
    extension_tip:
      '家长追问：“算出 $DF = 5\\text{ cm}$ 后，你能顺手算出折痕 $AF$ 的长度吗？”（答：在 $\\text{Rt}\\triangle ADF$ 中，两直角边 $AD = 10\\text{ cm}$、$DF = 5\\text{ cm}$，所以 $AF = \\sqrt{10^2 + 5^2} = \\sqrt{125} = 5\\sqrt{5}\\text{ cm}$！）',
    math_check: {
      kind: 'linear_root',
      lhs: '(8 - x) * (8 - x) + 4 * 4',
      rhs: 'x * x',
      root: '5',
    },
    verify: V,
  },
  {
    id: 'q.geo.isosceles-pythagorean.3',
    topic_id: 'geo.isosceles-pythagorean',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '已知一个等腰三角形的两条边长分别为 $4\\text{ cm}$ 和 $9\\text{ cm}$，则这个等腰三角形的周长是多少？',
    options: [
      {
        key: 'A',
        label: '$17\\text{ cm}$',
        math_value: '17',
        misconception:
          '只按 4 cm 为腰算出了 4 + 4 + 9 = 17 cm，却没有检验 4 + 4 = 8 < 9 根本无法围成三角形',
      },
      {
        key: 'B',
        label: '$22\\text{ cm}$',
        math_value: '22',
      },
      {
        key: 'C',
        label: '$17\\text{ cm}$ 或 $22\\text{ cm}$',
        misconception:
          '想到了分“4 cm 作腰”和“9 cm 作腰”两类讨论，但算完周长后漏了用“两边之和大于第三边”筛除 4, 4, 9 这组废解',
      },
      {
        key: 'D',
        label: '$13\\text{ cm}$',
        math_value: '13',
        misconception:
          '只把题目给出的两条边 4 + 9 = 13 cm 相加，漏加了等腰三角形的第三条边',
      },
    ],
    correct_option: 'B',
    solving_tip:
      '题目没说哪条是腰、哪条是底，必须先分两类列三边，但算出周长前一定要用“两短边之和 $>$ 最长边”过筛子！',
    explanation:
      '①先假设 $4\\text{ cm}$ 为腰、$9\\text{ cm}$ 为底。此时三边长分别为 $4\\text{ cm}$、$4\\text{ cm}$、$9\\text{ cm}$。检验三边关系：两条较短边之和 $4 + 4 = 8 < 9$，不满足“三角形任意两边之和大于第三边”，两腰合拢都够不到底边两端，不能围成三角形，必须舍去！\n②再假设 $9\\text{ cm}$ 为腰、$4\\text{ cm}$ 为底。此时三边长分别为 $9\\text{ cm}$、$9\\text{ cm}$、$4\\text{ cm}$。检验三边关系：较短两边之和 $4 + 9 = 13 > 9$，能够围成三角形。\n③周长 $= 9 + 9 + 4 = 22\\text{ (cm)}$，故选 B。',
    pitfall_summary:
      '选 C（“$17\\text{ cm}$ 或 $22\\text{ cm}$”）可能是分了两种情况，却没有检查三边能不能围成三角形。如果短边还不到长边的一半，两条短边加起来也不够长，不能用短边作腰。',
    core_understanding:
      '两种情况都算完后，还要检查哪一组数能围成三角形。只有满足三角形三边关系 $a + b > c$ 的结果才能保留。',
    extension_tip:
      '家长追问：“如果把题目里的两条边改成 $6\\text{ cm}$ 和 $9\\text{ cm}$，这时候周长有几个答案？”（答：有两个答案！$6, 6, 9$ 满足 $6 + 6 = 12 > 9$，周长 $21\\text{ cm}$；$9, 9, 6$ 满足 $6 + 9 > 9$，周长 $24\\text{ cm}$，两类都成立！）',
    math_check: { kind: 'rational_eval', expression: '9 + 9 + 4', expected: '22' },
    verify: V,
  },
  {
    id: 'q.geo.isosceles-pythagorean.4',
    topic_id: 'geo.isosceles-pythagorean',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '在 $\\text{Rt}\\triangle ABC$ 中，$\\angle C = 90^\\circ$，两条直角边分别为 $AC = 15\\text{ cm}$，$BC = 20\\text{ cm}$。过点 $C$ 作斜边 $AB$ 上的高 $CD \\perp AB$ 于点 $D$，求高 $CD$ 的长是多少厘米？',
    unit: 'cm',
    input_hint: '先由勾股定理算出斜边 AB 的长，再利用“两直角边乘积 = 斜边 × 斜边上的高”（等积法）求 CD',
    require_simplified: true,
    correct_value: '12',
    solving_tip:
      '不必先设高为 $AD = x$ 再解二次方程。先用勾股定理求出斜边 $AB$。同一个三角形换个底，面积不变，所以 $CD = \\frac{\\text{两直角边之积}}{\\text{斜边}}$。',
    explanation:
      '①先求斜边 $AB$。在 $\\text{Rt}\\triangle ABC$ 中，$\\angle C = 90^\\circ$，由勾股定理得 $AB^2 = AC^2 + BC^2 = 15^2 + 20^2 = 225 + 400 = 625$，因 $AB > 0$，得斜边 $AB = 25\\text{ cm}$（正是 $3, 4, 5$ 放大 $5$ 倍的勾股数 $15, 20, 25$）。\n②再求斜边上的高 $CD$。同一个直角三角形的面积既可以按两直角边算 $S = \\frac{1}{2} AC \\cdot BC$，也可以按斜边与斜边高算 $S = \\frac{1}{2} AB \\cdot CD$。两边消去 $\\frac{1}{2}$ 得 $AC \\cdot BC = AB \\cdot CD$，故 $CD = \\frac{15 \\times 20}{25} = \\frac{300}{25} = 12\\text{ (cm)}$。\n③高 $CD = 12\\text{ cm}$ 小于两条直角边 $15\\text{ cm}$ 和 $20\\text{ cm}$（垂线段最短），且 $\\text{Rt}\\triangle ACD$ 中 $AD = \\sqrt{15^2 - 12^2} = 9$，$\\text{Rt}\\triangle BCD$ 中 $BD = \\sqrt{20^2 - 12^2} = 16$，$9 + 16 = 25 = AB$，完全吻合！',
    pitfall_summary:
      '一是算三角形面积等于 $15 \\times 20 \\div 2 = 150\\text{ cm}^2$ 后，直接用 $150 \\div 25 = 6\\text{ cm}$ 忘了先把面积乘 $2$；二是错拿两直角边之和或差去算斜边，没用平方和开方求斜边 $25\\text{ cm}$。',
    core_understanding:
      '直角三角形“斜边高公式” $h = \\frac{ab}{c}$ 是勾股定理（$c = \\sqrt{a^2 + b^2}$）与三角形等积法的组合，凡是在直角三角形中求斜边高或点到斜边的距离，必用此法。',
    extension_tip:
      '如果两条直角边是 $3\\text{ cm}$ 和 $4\\text{ cm}$，斜边是 $5\\text{ cm}$，斜边上的高是多少？（答：$3 \\times 4 \\div 5 = 2.4\\text{ cm}$，即 $\\frac{12}{5}\\text{ cm}$。）',
    math_check: { kind: 'rational_eval', expression: '(15 * 20) / 25', expected: '12' },
    verify: V,
  },
  {
    id: 'q.geo.isosceles-pythagorean.5',
    topic_id: 'geo.isosceles-pythagorean',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【纠错】已知一个直角三角形的两条边长分别为 $6\\text{ cm}$ 和 $8\\text{ cm}$，那么它的第三条边长一定等于 $10\\text{ cm}$。这个说法对吗？',
    correct_boolean: false,
    misconception_hint:
      '仔细审题：题目只说“两条边长分别为 6 cm 和 8 cm”，有没有指明 8 cm 是直角边还是斜边？',
    solving_tip:
      '做勾股定理文字题时，一看到“直角三角形的两边长”却没写“两直角边长”，立刻警觉：较长的那条已知边（$8\\text{ cm}$）既可能是直角边，也可能本身就是斜边！',
    explanation:
      '①先假设$6\\text{ cm}$ 和 $8\\text{ cm}$ 都是直角边。此时第三边是斜边，由勾股定理得第三边长为 $\\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = 10\\text{ (cm)}$。\n②情况二（较长的 $8\\text{ cm}$ 本身就是斜边，$6\\text{ cm}$ 是直角边）：因为直角三角形中斜边只需大于直角边（$8 > 6$ 完全合法），此时第三边是另一条直角边，由勾股定理得第三边长为 $\\sqrt{8^2 - 6^2} = \\sqrt{64 - 36} = \\sqrt{28} = 2\\sqrt{7}\\text{ (cm)}$。\n③第三条边长可能是 $10\\text{ cm}$，也可能是 $2\\sqrt{7}\\text{ cm}$，因此断言“一定等于 $10\\text{ cm}$”漏掉了一类解，说法错误。',
    pitfall_summary:
      '看到熟悉的勾股数“六八十（$6, 8, 10$）”，就容易一见 $6$ 和 $8$ 就填 $10$。题目没说这两条边都是直角边，较长的那条还可能是斜边。',
    core_understanding:
      '勾股定理 $a^2 + b^2 = c^2$ 不是对称式，$c$ 专指 $90^\\circ$ 直角所对的最长边（斜边）；未明确谁是斜边时，较短已知边必为直角边，而较长已知边必须分“作直角边”和“作斜边”两类讨论。',
    extension_tip:
      '家长追问：“如果题目改成‘直角三角形的两条直角边长分别为 $6\\text{ cm}$ 和 $8\\text{ cm}$，第三边一定等于 $10\\text{ cm}$’，加了‘直角’两个字后对不对？”（答：那就完全对了！因为两条直角边已确定，第三边只能是唯一的斜边 $10\\text{ cm}$。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'Unspecified side roles in a right triangle with sides 6 and 8 yield two valid cases: 8 as leg gives hypotenuse sqrt(6^2+8^2)=10; 8 as hypotenuse (8>6) gives leg sqrt(8^2-6^2)=2*sqrt(7). Hence "must equal 10" is false.',
    },
    verify: V,
  },
  {
    id: 'q.geo.isosceles-pythagorean.6',
    topic_id: 'geo.isosceles-pythagorean',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '关于等腰三角形的性质与勾股定理逆定理，下列说法中**一定正确**的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label: '等腰三角形底边上的中线一定垂直于底边，并且平分顶角',
      },
      {
        key: 'B',
        label: '任意等腰三角形腰上的高与这条腰上的中线也一定互相重合',
        misconception:
          '把“三线合一”乱用到了腰上：一般等腰三角形只有“底边”上的高、中线与顶角平分线重合，腰上的高与中线仅在等边三角形中才重合',
      },
      {
        key: 'C',
        label: '若等腰三角形有一个内角为 $110^\\circ$，则它的底角一定唯一等于 $35^\\circ$',
      },
      {
        key: 'D',
        label:
          '三边长分别为 $5\\text{ cm}$、$12\\text{ cm}$、$13\\text{ cm}$ 的三角形一定是直角三角形，且长 $13\\text{ cm}$ 的边所对的角是直角',
      },
    ],
    correct_options: ['A', 'C', 'D'],
    misconception_hint:
      '逐项紧扣定理边界：“三线合一”认准底边与顶角；钝角在三角形中最多只有 1 个；勾股逆定理中最长边对直角。',
    solving_tip:
      '①等腰三角形的“三线合一”说的是底边上的高，不是腰上的高。②内角 $\\ge 90^\\circ$ 不能作底角。③先看两条短边的平方和是否等于最长边的平方。如果相等，最长边对着的角才是直角。',
    explanation:
      '①A与B 项中，等腰三角形两腰相等，沿顶角平分线对称，因此底边上的中线、底边上的高与顶角平分线必然重合，A 正确；而当腰与底不相等时，腰上的中线与腰上的高并不重合（例如腰 $10$、底 $12$ 的等腰三角形，腰上中线把腰平分为 $5$，而腰上垂足并不在中点），故 B 错误。\n②C 项中，因为三角形内角和为 $180^\\circ$，若 $110^\\circ$ 是底角，两个相等底角之和就达到 $220^\\circ > 180^\\circ$，不可能成立！因此 $110^\\circ$ 只能是顶角，底角唯一为 $(180^\\circ - 110^\\circ) \\div 2 = 35^\\circ$，C 正确。\n③D 项中，计算两较短边平方和 $5^2 + 12^2 = 25 + 144 = 169 = 13^2$，满足勾股定理逆定理，必为直角三角形，且最长边 $13\\text{ cm}$（斜边）所对的角是 $90^\\circ$ 直角，D 正确。综上选 A、C、D。',
    pitfall_summary:
      '最易错选 B（忽略“三线合一”前面“底边上”这三个限定字）或漏选 C（以为凡是等腰三角形给一个角就一定有两个答案，忘了钝角/直角只能当顶角）。',
    core_understanding:
      '几何定理的限定词就是定理的生命线：“三线合一”源于以顶角平分线为对称轴的轴对称性（只有等边三角形三条边才都是对称底边）；勾股逆定理则是用纯代数平方关系反推垂直（$90^\\circ$）的桥梁。',
    extension_tip:
      '家长追问：“如果一个等腰三角形腰上的高与这条腰上的中线居然真的重合了，你能推出这个三角形其实是什么特殊三角形吗？”（答：由垂直平分线性质知底边等于另一条腰，说明三边全相等，它一定是等边三角形！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'A true (base median coincides with altitude & apex bisector); B false (fails on legs unless equilateral); C true (110° > 90° must be apex, base = (180°-110°)/2 = 35°); D true (5^2+12^2=169=13^2, right angle opposite longest side 13).',
    },
    verify: V,
  },
  {
    id: 'q.geo.isosceles-pythagorean.7',
    topic_id: 'geo.isosceles-pythagorean',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '在 $\\text{Rt}\\triangle ABC$ 中，$\\angle C = 90^\\circ$，$AC = 6\\text{ cm}$，$BC = 8\\text{ cm}$。将直角边 $AC$ 沿直线 $AD$（点 $D$ 在边 $BC$ 上）翻折，使点 $C$ 恰好落在斜边 $AB$ 上的点 $E$ 处，求线段 $CD$ 的长。请将下列求解步骤按正确的推理顺序排列：',
    items: [
      {
        id: 's3',
        label:
          '设 $CD = x\\text{ cm}$，由翻折得 $DE = CD = x\\text{ cm}$、$\\angle AED = \\angle C = 90^\\circ$（故 $\\angle DEB = 90^\\circ$），结合已求得的 $EB = 4\\text{ cm}$ 与边 $BC$ 余下段 $BD = (8 - x)\\text{ cm}$，集齐 $\\text{Rt}\\triangle BDE$ 的三边',
      },
      {
        id: 's1',
        label:
          '在 $\\text{Rt}\\triangle ABC$ 中，由勾股定理先求出斜边 $AB = \\sqrt{6^2 + 8^2} = 10\\text{ cm}$',
      },
      {
        id: 's4',
        label:
          '在 $\\text{Rt}\\triangle BDE$ 中列勾股方程 $x^2 + 4^2 = (8 - x)^2$，展开消去 $x^2$ 得 $16x = 48$，解得 $CD = 3\\text{ cm}$',
      },
      {
        id: 's2',
        label:
          '由翻折全等得 $AE = AC = 6\\text{ cm}$，从而求出斜边剩余段 $EB = AB - AE = 10 - 6 = 4\\text{ (cm)}$',
      },
    ],
    correct_order: ['s1', 's2', 's3', 's4'],
    misconception_hint:
      '先求大直角三角形斜边全长 AB，才能算出折叠后斜边余段 EB = 4；再设未知数 x 表示小直角三角形 △BDE 的另两边，最后列勾股方程求解。',
    solving_tip:
      '想想先要知道哪条边的长。先求原三角形的边长 $\\to$ 用翻折前后相等的线段算出剩下的一段 $\\to$ 设未知数表示小三角形的三条边 $\\to$ 用勾股定理列方程，消去 $x^2$ 后求解。',
    explanation:
      '①先排 `s1`。目标小三角形 $\\triangle BDE$ 的直角边 $EB$ 位于斜边 $AB$ 上，因此必须先在原 $\\text{Rt}\\triangle ABC$ 中用勾股定理算出斜边总长 $AB = \\sqrt{6^2 + 8^2} = 10\\text{ cm}$。\n②再排 `s2`。利用翻折对应边相等将 $AC = 6\\text{ cm}$ 搬运到斜边上得 $AE = 6\\text{ cm}$，相减算出已知直角边 $EB = 10 - 6 = 4\\text{ (cm)}$。\n③接着排 `s3`、最后排 `s4`。设所求 $CD = x\\text{ cm}$，翻折得 $DE = x\\text{ cm}$、$\\angle AED = \\angle C = 90^\\circ$（故邻补角 $\\angle DEB = 90^\\circ$），余下斜边 $BD = (8 - x)\\text{ cm}$；最后在 $\\text{Rt}\\triangle BDE$ 中列方程 $x^2 + 4^2 = (8 - x)^2$，解得 $x = 3$。故正确顺序为 `s1 -> s2 -> s3 -> s4`。',
    pitfall_summary:
      '在 `s4` 列方程时最容易搞错 $\\text{Rt}\\triangle BDE$ 的斜边：直角在点 $E$ 处（$\\angle DEB = 90^\\circ$），所以它的对面 $BD = 8 - x$ 才是斜边，方程右边必须是 $(8 - x)^2$ 而不是 $x^2$！',
    core_understanding:
      '短直角边翻折后贴在斜边上。先在大三角形里用勾股定理求斜边长，算出剩下的一段有多长。再在小三角形里用勾股定理列方程，化成一次方程来解。',
    extension_tip:
      '家长追问：“这道题里的折痕 $AD$ 其实是 $\\triangle ABC$ 的什么特殊线段？算出 $CD = 3\\text{ cm}$ 后，$\\triangle ABD$ 的面积是多少？”（答：$AD$ 是 $\\angle CAB$ 的角平分线，点 $D$ 到 $AC$ 和 $AB$ 的距离都是 $3\\text{ cm}$，所以 $S_{\\triangle ABD} = \\frac{1}{2} \\times AB \\times DE = \\frac{1}{2} \\times 10 \\times 3 = 15\\text{ cm}^2$！）',
    math_check: {
      kind: 'linear_root',
      lhs: 'x * x + 4 * 4',
      rhs: '(8 - x) * (8 - x)',
      root: '3',
    },
    verify: V,
  },
  {
    id: 'q.geo.isosceles-pythagorean.8',
    topic_id: 'geo.isosceles-pythagorean',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '请分别推算下列四个等腰三角形或特殊直角三角形情境中的角度或边长，将左侧条件与右侧对应的正确结果进行一对一配对：',
    left_items: [
      {
        id: 'l1',
        label: '等腰三角形的一个内角为 $50^\\circ$（未指明顶角或底角），它的顶角度数',
      },
      {
        id: 'l2',
        label: '等腰三角形的一个外角为 $70^\\circ$，它的顶角度数',
      },
      {
        id: 'l3',
        label: '边长为 $6\\text{ cm}$ 的等边三角形，它的一条边上的高长',
      },
      {
        id: 'l4',
        label: '一条直角边长为 $6\\text{ cm}$ 的等腰直角三角形，它的斜边长',
      },
    ],
    right_options: [
      { id: 'r1', label: '$110^\\circ$' },
      { id: 'r2', label: '$6\\sqrt{2}\\text{ cm}$' },
      { id: 'r3', label: '$50^\\circ$ 或 $80^\\circ$' },
      { id: 'r4', label: '$70^\\circ$ 或 $40^\\circ$' },
      { id: 'r5', label: '$3\\sqrt{3}\\text{ cm}$' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r1' },
      { left_id: 'l3', right_id: 'r5' },
      { left_id: 'l4', right_id: 'r2' },
    ],
    misconception_hint:
      '特别小心 l2 给的是“外角为 70°”而非内角：先用 180° - 70° = 110° 还原出相邻内角，再看钝角能不能作底角！',
    solving_tip:
      '先看给的是内角还是外角。给的是外角，就用 $180^\\circ$ 减去它，求出相邻内角，再看要不要分情况。求边长或高时，等边三角形可以用三线合一（$1 : \\sqrt{3} : 2$），等腰直角三角形可以用 $1 : 1 : \\sqrt{2}$。',
    explanation:
      '①看 `l1`，内角 $50^\\circ$。$50^\\circ$ 是锐角，既可作顶角（顶角 $= 50^\\circ$，两底角各 $65^\\circ$），也可作底角（顶角 $= 180^\\circ - 50^\\circ \\times 2 = 80^\\circ$），两类均合法，配 `r3`。\n②看 `l2`，外角 $70^\\circ$。外角与相邻内角互补，故该顶点处的内角为 $180^\\circ - 70^\\circ = 110^\\circ$；因 $110^\\circ > 90^\\circ$ 是钝角，在等腰三角形中绝不能作底角，只能唯一作顶角，故顶角唯一为 $110^\\circ$，配 `r1`（干扰项 `r4` 是把外角 $70^\\circ$ 误看成内角算出的错解）。\n③看 `l3`，边长 $6\\text{ cm}$ 的等边三角形高。作高由三线合一平分底边得半底 $3\\text{ cm}$，由勾股定理得高 $= \\sqrt{6^2 - 3^2} = \\sqrt{27} = 3\\sqrt{3}\\text{ (cm)}$，配 `r5`。\n④看 `l4`，直角边 $6\\text{ cm}$ 的等腰直角三角形斜边。两直角边均为 $6\\text{ cm}$，由勾股定理得斜边 $= \\sqrt{6^2 + 6^2} = \\sqrt{72} = 6\\sqrt{2}\\text{ (cm)}$，配 `r2`。',
    pitfall_summary:
      '最容易栽在 `l2`：看到 $70^\\circ$ 是锐角就不假思索分类算出 $70^\\circ$ 或 $40^\\circ$ 误选 `r4`，没看清题目写的是“外角”！锐角外角的背后藏着的恰恰是一个钝角内角 $110^\\circ$。',
    core_understanding:
      '两组必须烂熟于心的特殊勾股比例：①含 $30^\\circ, 60^\\circ, 90^\\circ$（等边三角形的一半）三边比为 $1 : \\sqrt{3} : 2$（边长为 $a$ 的等边三角形高为 $\\frac{\\sqrt{3}}{2}a$）；②含 $45^\\circ, 45^\\circ, 90^\\circ$（等腰直角三角形）三边比为 $1 : 1 : \\sqrt{2}$。',
    extension_tip:
      '家长追问：“反过来，如果等腰三角形的一个外角是钝角 $110^\\circ$，那它的顶角是唯一的还是有两个可能？”（答：相邻内角是 $180^\\circ - 110^\\circ = 70^\\circ$ 锐角，既可作顶角 $70^\\circ$，也可作底角得顶角 $40^\\circ$，这时反而有两个答案！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'l1: acute interior 50° -> apex 50° or 80° (r3); l2: acute exterior 70° -> obtuse interior 110° -> unique apex 110° (r1); l3: equilateral side 6 -> altitude sqrt(36-9)=3*sqrt(3) (r5); l4: isosceles right leg 6 -> hypotenuse sqrt(36+36)=6*sqrt(2) (r2).',
    },
    verify: V,
  },
  {
    id: 'q.geo.isosceles-pythagorean.9',
    topic_id: 'geo.isosceles-pythagorean',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】在等腰 $\\triangle ABC$ 中，腰 $AB = AC = 10\\text{ cm}$，底边 $BC = 12\\text{ cm}$。过顶点 $A$ 作底边上的高 $AD \\perp BC$ 于点 $D$，再过点 $B$ 作腰 $AC$ 上的高 $BE \\perp AC$ 于点 $E$，求腰上的高 $BE$ 的长。小宇的四步解答过程如下，请找出最早出错的一步并选出正确改法：',
    steps: [
      {
        id: 's1',
        label:
          '第一步（底边用“三线合一”求 $BD$）：在等腰 $\\triangle ABC$ 中，$AB = AC = 10\\text{ cm}$，$AD \\perp BC$，由“三线合一”得 $BD = \\frac{1}{2}BC = 6\\text{ cm}$',
      },
      {
        id: 's2',
        label:
          '第二步（求底边高 $AD$ 与三角形面积）：在 $\\text{Rt}\\triangle ABD$ 中，$\\angle ADB = 90^\\circ$，由勾股定理得 $AD = \\sqrt{10^2 - 6^2} = 8\\text{ cm}$，故面积 $S_{\\triangle ABC} = \\frac{1}{2} \\times 12 \\times 8 = 48\\text{ (cm}^2\\text{)}$',
      },
      {
        id: 's3',
        label:
          '第三步（确定腰 $AC$ 上的垂足位置）：因为 $BE \\perp AC$，对腰 $AC$ 同样使用“三线合一”得点 $E$ 是腰 $AC$ 的中点，即 $AE = \\frac{1}{2}AC = 5\\text{ cm}$',
      },
      {
        id: 's4',
        label:
          '第四步（算腰上的高 $BE$）：在 $\\text{Rt}\\triangle ABE$ 中，解得 $BE = \\sqrt{AB^2 - AE^2} = \\sqrt{10^2 - 5^2} = 5\\sqrt{3}\\text{ cm}$',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label:
          '“三线合一”只适用于底边，腰上的高不平分腰；应改用等积法 $\\frac{1}{2} \\times AC \\times BE = 48$，解得 $BE = 9.6\\text{ cm}$',
        math_value: '9.6',
      },
      {
        key: 'B',
        label:
          '应改用等积法列式 $AC \\times BE = 48$，直接用面积除以腰长解得 $BE = 4.8\\text{ cm}$',
        math_value: '4.8',
        misconception:
          '用三角形等积法求高时漏掉了面积公式里的 1/2（忘了先把面积 48 乘 2 再除以底 AC = 10），导致结果少了一半',
      },
      {
        key: 'C',
        label:
          '第三步点 $E$ 是 $AC$ 中点无误，错误在第四步勾股定理加减号，应改为 $BE = \\sqrt{10^2 + 5^2} = 5\\sqrt{5}\\text{ cm}$',
        misconception:
          '既没发现对腰误用“三线合一”的根本错误，又在 Rt△ABE 中把斜边 AB = 10 当成了直角边做平方相加',
      },
      {
        key: 'D',
        label:
          '等腰三角形各边上的高都相等，无需再算，应直接由第二步得出 $BE = AD = 8\\text{ cm}$',
        math_value: '8',
        misconception:
          '误以为等腰三角形腰上的高与底边上的高相等；其实只有两条相等腰上的高相等，因腰长 10 cm ≠ 底边 12 cm，腰上的高必不等于底边高',
      },
    ],
    correct_option: 'A',
    misconception_hint:
      '紧盯“三线合一”的前提：过点 B 向腰 AC 作高时，与 AC 相邻的两边是 BA = 10 cm 和 BC = 12 cm，这两边相等吗？',
    solving_tip:
      '这道题要求腰上的高，不能把腰当底边用“三线合一”。换一条边作底，面积不变，所以可以用 $\\text{底} \\times \\text{底高} = \\text{腰} \\times \\text{腰高}$ 求高。',
    explanation:
      '①前两步（`s1`、`s2`）都对。对底边 $BC$ 作高 $AD \\perp BC$，两侧腰 $AB = AC = 10\\text{ cm}$ 相等，符合“三线合一”，故 $BD = 6\\text{ cm}$，勾股求得 $AD = 8\\text{ cm}$，面积 $S_{\\triangle ABC} = \\frac{1}{2} \\times 12 \\times 8 = 48\\text{ (cm}^2\\text{)}$，前两步完全正确。\n②最先错在`s3`。过点 $B$ 向腰 $AC$ 作高 $BE$ 时，顶点 $B$ 两侧的边分别是 $BA = 10\\text{ cm}$ 和 $BC = 12\\text{ cm}$（$BA \\ne BC$！），以 $AC$ 为底时根本不是等腰对称方向，因此“三线合一”绝不适用，点 $E$ 不是 $AC$ 的中点！\n③同一个 $\\triangle ABC$ 的面积以腰 $AC = 10\\text{ cm}$ 为底、$BE$ 为高时仍等于 $48\\text{ cm}^2$，即 $\\frac{1}{2} \\times 10 \\times BE = 48$，解得 $BE = \\frac{96}{10} = 9.6\\text{ (cm)}$，故选 A。',
    pitfall_summary:
      '第一步能用“三线合一”，因为作的是底边上的高。第三步作的是腰上的高，不能照搬。求出 $BE = 9.6\\text{ cm}$ 后，还可以用勾股定理算出 $AE = \\sqrt{10^2 - 9.6^2} = 2.8\\text{ cm}$，和中点对应的 $5\\text{ cm}$ 差得很远。',
    core_understanding:
      '等腰三角形“底边高走三线合一 $+$ 勾股，腰上高走等积转化”是一对标准组合拳：$\\text{底} \\times h_{\\text{底}} = \\text{腰} \\times h_{\\text{腰}}$，无需知道垂足 $E$ 分腰的比例就能直接确定腰上的高。',
    extension_tip:
      '家长追问：“算出腰 $AC$ 上的高 $BE = 9.6\\text{ cm}$ 后，如果再过点 $C$ 作另一条腰 $AB$ 上的高 $CF$，不用算你能直接说出 $CF$ 有多长吗？”（答：也是 $9.6\\text{ cm}$！由轴对称性或等积法，等腰三角形**两条腰上的高**一定彼此相等。）',
    math_check: { kind: 'rational_eval', expression: '(12 * 8) / 10', expected: '48/5' },
    verify: V,
  },

  // ==================== 2. geo.similar-triangles (9 questions) ====================
  {
    id: 'q.geo.similar-triangles.1',
    topic_id: 'geo.similar-triangles',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '在 $\\triangle ABC$ 中，点 $D$、$E$ 分别在边 $AB$、$AC$ 上，且 $DE \\parallel BC$。已知 $AD = 6\\text{ cm}$，$DB = 10\\text{ cm}$，$BC = 40\\text{ cm}$，则线段 $DE$ 的长是多少？',
    options: [
      {
        key: 'A',
        label: '$24\\text{ cm}$',
        math_value: '24',
        misconception:
          '错把“上比全”列成了“上比下” DE / 40 = 6 / 10，忘了大三角形 △ABC 的对应边是整条边 AB = 6 + 10 = 16 cm',
      },
      {
        key: 'B',
        label: '$25\\text{ cm}$',
        math_value: '25',
        misconception:
          '错拿下半段 DB = 10 cm 当作小三角形 △ADE 的对应边，算成了 40 × 10 / 16 = 25 cm',
      },
      {
        key: 'C',
        label: '$20\\text{ cm}$',
        math_value: '20',
        misconception:
          '没有核对线段比例，凭印象把平行线 DE 当成了三角形中位线，直接取了底边 BC 的一半 40 ÷ 2 = 20 cm',
      },
      {
        key: 'D',
        label: '$15\\text{ cm}$',
        math_value: '15',
      },
    ],
    correct_option: 'D',
    solving_tip:
      '要求“A 字型”里的平行线段 $DE$，先把左边两段相加，得到 $AB = 6 + 10 = 16$。列比例式时，用小三角形的边长比大三角形的整条对应边长。',
    explanation:
      '①因为 $DE \\parallel BC$，所以同位角 $\\angle ADE = \\angle B$，$\\angle AED = \\angle C$，由两角分别相等（AA）得 $\\triangle ADE \\sim \\triangle ABC$。\n②点 $D$ 把边 $AB$ 分成 $AD = 6\\text{ cm}$ 和 $DB = 10\\text{ cm}$ 两段，故大三角形 $\\triangle ABC$ 的完整边长 $AB = AD + DB = 6 + 10 = 16\\text{ (cm)}$。\n③再求 $DE$ 的长。由相似三角形对应边成比例得 $\\frac{DE}{BC} = \\frac{AD}{AB}$，即 $\\frac{DE}{40} = \\frac{6}{16} = \\frac{3}{8}$，解得 $DE = 40 \\times \\frac{3}{8} = 15\\text{ (cm)}$，所以选 D。A 用了下半段代替整条边，B 把下半段当成了小三角形的边。C 把 D 当成了中点，可是上下两段并不相等。',
    pitfall_summary:
      '选 A（$24\\text{ cm}$）是把 $\\frac{AD}{DB} = \\frac{6}{10}$ 当成了 $\\frac{DE}{BC}$。左右两侧可以比较上段和下段（$\\frac{AD}{DB} = \\frac{AE}{EC}$）。但比较两条平行底边 $\\frac{DE}{BC}$ 时，就要用上段比整条边（$\\frac{AD}{AB}$）。',
    core_understanding:
      '比的是“小三角形的边 $:$ 大三角形的对应边”。下半截 $DBCE$ 是梯形，$DB$ 只是大三角形一条边的一部分。不能拿这一段去跟两个三角形的底边 $DE$、$BC$ 列对应边的比例式。',
    extension_tip:
      '家长追问：“如果还知道 $AC = 32\\text{ cm}$，你能算出 $AE$ 和 $EC$ 各长多少厘米吗？”（答：由 $\\frac{AE}{AC} = \\frac{3}{8}$ 得 $AE = 32 \\times \\frac{3}{8} = 12\\text{ cm}$，余下 $EC = 32 - 12 = 20\\text{ cm}$。）',
    math_check: { kind: 'rational_eval', expression: '40 * 6 / (6 + 10)', expected: '15' },
    verify: V,
  },
  {
    id: 'q.geo.similar-triangles.2',
    topic_id: 'geo.similar-triangles',
    role: 'confirm',
    question_type: 'numeric_or_fraction',
    prompt:
      '线段 $AD$ 与线段 $BC$ 相交于点 $O$，连接 $AB$、$CD$，已知 $AB \\parallel CD$（构成“8 字型”相似）。若 $OA = 6\\text{ cm}$，$OD = 9\\text{ cm}$，$CD = 12\\text{ cm}$，则线段 $AB$ 的长是多少厘米？',
    unit: 'cm',
    input_hint: '由 AB∥CD 得内错角 ∠A=∠D、∠B=∠C，故 △AOB ∽ △DOC；注意 OA 和 OD 本身就是上下两个独立三角形的完整边，不用相加！',
    require_simplified: true,
    correct_value: '8',
    solving_tip:
      '分清“8 字型（沙漏型）”和“A 字型”：8 字型的上下两个三角形在交点 $O$ 处顶着头、互不重叠，$OA$ 和 $OD$ 本身就是两个三角形各自的完整边，直接按内错角对位比！',
    explanation:
      '①因为 $AB \\parallel CD$，被直线 $AD$、$BC$ 所截，得内错角 $\\angle OAB = \\angle ODC$，$\\angle OBA = \\angle OCD$（外加对顶角 $\\angle AOB = \\angle DOC$），由 AA 判定 $\\triangle AOB \\sim \\triangle DOC$（注意顶点对应顺序：$A$ 对 $D$，$O$ 对 $O$，$B$ 对 $C$）。\n②对照 $\\triangle AOB \\sim \\triangle DOC$ 的字母次序，得 $\\frac{AB}{DC} = \\frac{OA}{OD}$。\n③将 $OA = 6\\text{ cm}$、$OD = 9\\text{ cm}$、$DC = CD = 12\\text{ cm}$ 代入，得 $\\frac{AB}{12} = \\frac{6}{9} = \\frac{2}{3}$，解得 $AB = 12 \\times \\frac{2}{3} = 8\\text{ (cm)}$。检验：上方 $\\triangle AOB$ 较小（$OA = 6 < 9 = OD$），算出的 $AB = 8 < 12 = CD$，大小比例一致！',
    pitfall_summary:
      '两大常见失误：一是和 A 字型串台，画蛇添足把 $6 + 9 = 15$ 相加算成 $12 \\times \\frac{6}{15} = 4.8\\text{ cm}$（8 字型两三角形不重叠，不需要加！）；二是比例上下写反算成 $12 \\times \\frac{9}{6} = 18\\text{ cm}$。',
    core_understanding:
      '不管是 A 字型还是 8 字型，都要用两个三角形完整的对应边来比。A 字型里，小三角形在大三角形里面，要把两段相加才是整条边。8 字型里，两个三角形在交点两侧，直接比对应边就行。',
    extension_tip:
      '家长追问：“在这道 8 字型题里，如果测得整条交叉线段 $BC = 10\\text{ cm}$，你能算出 $OB$ 和 $OC$ 各长多少厘米吗？”（答：因为 $OB : OC = OA : OD = 2 : 3$，总长 $10\\text{ cm}$ 按 $2 : 3$ 分配成 $5$ 份，每份 $2\\text{ cm}$，得 $OB = 4\\text{ cm}$，$OC = 6\\text{ cm}$！）',
    math_check: { kind: 'rational_eval', expression: '12 * 6 / 9', expected: '8' },
    verify: V,
  },
  {
    id: 'q.geo.similar-triangles.3',
    topic_id: 'geo.similar-triangles',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '在 $\\triangle ABC$ 中，点 $D$ 在边 $AB$ 上，点 $E$ 在边 $AC$ 上，连接 $DE$。已知 $AD = 4\\text{ cm}$，$AB = 12\\text{ cm}$，$AE = 6\\text{ cm}$，$AC = 8\\text{ cm}$。关于 $\\triangle ADE$ 与 $\\triangle ABC$ 是否相似，下列判断及对应写法完全正确的是哪一项？',
    options: [
      {
        key: 'A',
        label:
          '相似，因 $\\frac{AD}{AC} = \\frac{AE}{AB} = \\frac{1}{2}$ 且公共夹角 $\\angle A = \\angle A$，由 SAS 判定 $\\triangle ADE \\sim \\triangle ACB$',
      },
      {
        key: 'B',
        label:
          '不相似，因为 $\\frac{AD}{AB} = \\frac{1}{3}$ 而 $\\frac{AE}{AC} = \\frac{3}{4}$，左右两组同侧边不成比例',
        misconception:
          '只按平行正 A 字型核对了同侧边比 AD/AB 与 AE/AC，漏掉了短夹边对短夹边、长夹边对长夹边的“反 A 字型”交叉比例 AD/AC = AE/AB = 1/2',
      },
      {
        key: 'C',
        label:
          '相似，对应顺序为 $\\triangle ADE \\sim \\triangle ABC$，且能由此推出 $DE \\parallel BC$',
        misconception:
          '写反了对应顶点顺序：小三角形短边 AD = 4 对应大三角形较短边 AC = 8 而非 AB = 12，应为 △ADE ∽ △ACB，此时 ∠ADE = ∠C，DE 与 BC 不平行',
      },
      {
        key: 'D',
        label:
          '条件不足无法判断，因为不知道第三组边 $DE$ 与 $BC$ 的长度，不能使用三边成比例（SSS）',
        misconception:
          '忽略了图中隐含的公共夹角 ∠A = ∠A；已知两组夹边成比例加公共夹角相等即可由 SAS 直接判定相似，不需要第三边',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '共顶角 $\\angle A$ 的两个三角形检验 SAS 相似时，不要只看左右同侧配对！窍门是“短边配短边，长边配长边”：小三角形两夹边是 $4$ 和 $6$，大三角形两夹边是 $8$ 和 $12$，排好序一比立见分晓！',
    explanation:
      '①$\\triangle ADE$ 的两边 $AD$、$AE$ 与大三角形的两边 $AB$、$AC$ 共用同一个夹角 $\\angle A = \\angle A$。\n②看夹着 $\\angle A$ 的两条边。在 $\\triangle ADE$ 中，较短夹边 $AD = 4\\text{ cm}$，较长夹边 $AE = 6\\text{ cm}$；在大三角形中，较短夹边 $AC = 8\\text{ cm}$，较长夹边 $AB = 12\\text{ cm}$。计算比值：$\\frac{AD}{AC} = \\frac{4}{8} = \\frac{1}{2}$，$\\frac{AE}{AB} = \\frac{6}{12} = \\frac{1}{2}$，两组夹边严格成比例！\n③由“两边成比例且夹角相等（SAS）”判定相似；因 $AD$ 对应 $AC$、$AE$ 对应 $AB$，顶点 $D$ 对应顶点 $C$、顶点 $E$ 对应顶点 $B$，必须写作 $\\triangle ADE \\sim \\triangle ACB$（此时 $\\angle ADE = \\angle C$，$DE$ 与 $BC$ 不平行，称为“反 A 字型”），故选 A。',
    pitfall_summary:
      '只比同一侧的边，算出 $\\frac{AD}{AB} = \\frac{1}{3}$ 和 $\\frac{AE}{AC} = \\frac{3}{4}$ 不相等，就容易误选 B，认为两个三角形不相似。它们有一个公共角，除了同侧对应的正 A 字型，还要考虑交叉对应的反 A 字型。',
    core_understanding:
      '用 SAS 时，把夹着相等角的两条边按长短排好。用 SSS 时，就把三条边都排好。再用短边比短边、长边比长边，图形翻过来也不会把对应边弄错。',
    extension_tip:
      '家长追问：“既然已经证出 $\\triangle ADE \\sim \\triangle ACB$ 且相似比是 $\\frac{1}{2}$，如果再告诉你底边 $BC = 10\\text{ cm}$，那斜截线段 $DE$ 有多长？”（答：由对应边 $\\frac{DE}{CB} = \\frac{1}{2}$，直接算出 $DE = 10 \\times \\frac{1}{2} = 5\\text{ cm}$！）',
    math_check: { kind: 'order_compare', left: '4 / 8', op: '=', right: '6 / 12' },
    verify: V,
  },
  {
    id: 'q.geo.similar-triangles.4',
    topic_id: 'geo.similar-triangles',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '已知 $\\triangle ABC \\sim \\triangle DEF$，且它们的面积之比 $S_{\\triangle ABC} : S_{\\triangle DEF} = 9 : 25$。若较小三角形 $\\triangle ABC$ 的周长为 $18\\text{ cm}$，则较大三角形 $\\triangle DEF$ 的周长是多少厘米？',
    unit: 'cm',
    input_hint: '面积比等于相似比的平方（k² = 9/25），先开方还原出相似比 k = 3/5，再由“周长比等于相似比 k”求大三角形周长',
    require_simplified: true,
    correct_value: '30',
    solving_tip:
      '从“面积比”往回推“周长/边长”时必须先“降次开方”！面积比是 $k^2 = 9 : 25$，先开平方拿到相似比 $k = 3 : 5$，周长比跟相似比走一次方 $3 : 5$！',
    explanation:
      '①先求相似比 $k$。因为相似三角形的面积之比等于相似比的平方，即 $k^2 = \\frac{S_{\\triangle ABC}}{S_{\\triangle DEF}} = \\frac{9}{25}$（且 $k > 0$），所以 $\\triangle ABC$ 与 $\\triangle DEF$ 的相似比 $k = \\frac{3}{5}$。\n②相似三角形的周长之比等于相似比 $k$（一次方），即 $\\frac{C_{\\triangle ABC}}{C_{\\triangle DEF}} = \\frac{3}{5}$。\n③已知 $C_{\\triangle ABC} = 18\\text{ cm}$，列式 $\\frac{18}{C_{\\triangle DEF}} = \\frac{3}{5}$，解得 $C_{\\triangle DEF} = 18 \\times \\frac{5}{3} = 30\\text{ (cm)}$。验算：周长比 $18 : 30 = 3 : 5$，平方后面积比恰好为 $9 : 25$ ✓！',
    pitfall_summary:
      '最典型的错误是忘了把面积比开方，直接按 $\\frac{18}{C} = \\frac{9}{25}$ 算出 $50\\text{ cm}$！记住：长度和周长的单位是 $\\text{cm}$（一次方），面积的单位是 $\\text{cm}^2$（二次方），看单位上的角标也能提醒自己“面积带平方，周长不带平方”！',
    core_understanding:
      '所有“一维长度量”（对应边、对应高、对应中线、对应角平分线、周长）的比都等于相似比 $k$；“二维面积量”因为由底 $\\times$ 高两个一维量相乘得到（$k \\times k = k^2$），所以面积比恒等于 $k^2$。',
    extension_tip:
      '家长追问：“在这两个相似三角形（相似比 $3 : 5$）里，如果较小三角形某条边上的高是 $6\\text{ cm}$，那较大三角形对应边上的高是多少厘米？”（答：对应高也是长度量，比值等于 $3 : 5$，所以对应高为 $6 \\times \\frac{5}{3} = 10\\text{ cm}$！）',
    math_check: { kind: 'rational_eval', expression: '18 * 5 / 3', expected: '30' },
    verify: V,
  },
  {
    id: 'q.geo.similar-triangles.5',
    topic_id: 'geo.similar-triangles',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【纠错】如果两个等腰三角形各自都有一个 $100^\\circ$ 的内角，那么这两个等腰三角形一定相似。这个说法对吗？',
    correct_boolean: true,
    misconception_hint:
      '100° 是钝角。它能作等腰三角形的底角吗？两个三角形的三个内角分别是多少度？',
    solving_tip:
      '判断“各有一个等角的两等腰三角形是否一定相似”，关键看这个角是锐角还是直角/钝角：若是锐角可顶可底不一定相似，但若是 $\\ge 90^\\circ$ 的角，身份唯一确定为顶角！',
    explanation:
      '①先看 $100^\\circ$ 是顶角还是底角。三角形三个内角之和为 $180^\\circ$。因为 $100^\\circ > 90^\\circ$ 是钝角，如果它作等腰三角形的底角，两个相等底角之和就达到 $200^\\circ > 180^\\circ$，根本不可能！因此在两个等腰三角形中，$100^\\circ$ 都只能唯一充当顶角。\n②在每一个等腰三角形中，顶角均为 $100^\\circ$，两个相等的底角都唯一等于 $(180^\\circ - 100^\\circ) \\div 2 = 40^\\circ$，即两个三角形的三个内角全都是 $100^\\circ$、$40^\\circ$、$40^\\circ$。\n③两个三角形对应角分别相等（$100^\\circ = 100^\\circ$，$40^\\circ = 40^\\circ$），由“两角分别相等的两个三角形相似（AA）”知它们一定相似，故该说法正确！',
    pitfall_summary:
      '两个等腰三角形都有一个 $40^\\circ$ 的内角，不一定相似，因为它既可能是顶角，也可能是底角。别把这个结论直接搬过来。这里的 $100^\\circ$ 是钝角，只能是顶角。',
    core_understanding:
      '连接八年级等腰分类与九年级 AA 相似的分界线：两个等腰三角形各有一个 $\\alpha$ 角——当 $\\alpha \\ge 90^\\circ$（或特例 $\\alpha = 60^\\circ$ 皆为等边三角形）时一定相似；当 $0^\\circ < \\alpha < 90^\\circ$ 且 $\\alpha \\ne 60^\\circ$ 时，因一顶一底角度不同而不一定相似。',
    extension_tip:
      '家长追问：“除了 $\\ge 90^\\circ$ 的角以外，还有一个非常特殊的锐角度数，只要两个等腰三角形都有这个锐角，它们也一定相似——是几度？”（答：$60^\\circ$！因为有一个角是 $60^\\circ$ 的等腰三角形无论作顶角还是作底角都是等边三角形，任意两个等边三角形一定相似！）',
    math_check: { kind: 'rational_eval', expression: '(180 - 100) / 2', expected: '40' },
    verify: V,
  },
  {
    id: 'q.geo.similar-triangles.6',
    topic_id: 'geo.similar-triangles',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '下列四组条件中，能够确定 $\\triangle ABC$ 与 $\\triangle A\'B\'C\'$ **一定相似**的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label:
          '$\\angle A = 45^\\circ$，$\\angle B = 65^\\circ$；$\\angle A\' = 45^\\circ$，$\\angle C\' = 70^\\circ$',
      },
      {
        key: 'B',
        label:
          '$AB = 4$，$BC = 6$，$AC = 8$；$A\'B\' = 6$，$B\'C\' = 9$，$A\'C\' = 12$',
      },
      {
        key: 'C',
        label:
          '$AB = 6$，$AC = 4$，$\\angle B = 30^\\circ$；$A\'B\' = 9$，$A\'C\' = 6$，$\\angle B\' = 30^\\circ$',
        misconception:
          '选 C 可能是以为两边成比例，再有一个角相等就够了。可是 AB 和 AC 的夹角是 ∠A，不是 ∠B。只知道一边的对角相等（SSA），∠C 和 ∠C′ 可能一个是锐角，另一个是和它互补的钝角，不能保证相似。',
      },
      {
        key: 'D',
        label: '$\\triangle ABC$ 和 $\\triangle A\'B\'C\'$ 都是等腰直角三角形',
      },
    ],
    correct_options: ['A', 'B', 'D'],
    misconception_hint:
      '看 A 时，先用三角形内角和算出第三个角。看 C 时，先找 AB 与 AC 的夹角，看看是不是 ∠B。再用 AA、SAS 或 SSS 判断。',
    solving_tip:
      '①给了两个角，用 $180^\\circ$ 算出第三个角，再比较两组角（AA）。②给了三条边，按从短到长的顺序排好，看看三个比值是否相等（SSS）。③给了两边和一个角，要看这个角是不是夹角。不是夹角（SSA），就不能直接用 SAS。',
    explanation:
      '①A 项中，在 $\\triangle ABC$ 中，由内角和定理得 $\\angle C = 180^\\circ - 45^\\circ - 65^\\circ = 70^\\circ$；于是 $\\angle A = \\angle A\' = 45^\\circ$，$\\angle C = \\angle C\' = 70^\\circ$，满足“两角分别相等（AA）”，一定相似。\n②B 项中，两三角形三边均已按从小到大排列（且 $4 + 6 > 8$ 可构成三角形），计算对应比值 $\\frac{4}{6} = \\frac{6}{9} = \\frac{8}{12} = \\frac{2}{3}$，三组边比值全相等，满足“三边成比例（SSS）”，一定相似。\n③C 项中，虽然 $\\frac{AB}{A\'B\'} = \\frac{AC}{A\'C\'} = \\frac{2}{3}$ 且 $\\angle B = \\angle B\' = 30^\\circ$，但边 $AB$ 与 $AC$ 的公共顶点是 $A$，夹角应为 $\\angle A$ 而非 $\\angle B$！当 $AB = 6$、$\\angle B = 30^\\circ$、对边 $AC = 4$（大于点 $A$ 到射线 $BC$ 的垂距 $3$ 且小于 $6$）时，$\\angle C$ 既可以是锐角也可以是互补的钝角，因此 $\\triangle ABC$ 与 $\\triangle A\'B\'C\'$ 可能一锐一钝而不相似，C 错误。\n④D 项中，所有等腰直角三角形三个内角都是 $45^\\circ, 45^\\circ, 90^\\circ$，由 AA 判定任意两个等腰直角三角形一定相似。综上选 A、B、D。',
    pitfall_summary:
      '一容易漏选 A（只看到 $65^\\circ \\ne 70^\\circ$ 就以为不相似，忘了算出第三个角 $\\angle C = 70^\\circ$）；二容易多选 C（和全等一样，“两边成比例加其中一边的对角相等 SSA”在一般三角形中同样不能判定相似！）。',
    core_understanding:
      '可以把相似和全等的判定对着记。全等的 ASA、AAS 还要比边长，相似的 AA 只要两组角分别相等。用 SAS 时，全等要两边分别相等，相似要两边成比例，夹角都要相等。用 SSS 时，全等要三边分别相等，相似要三边成比例。只知道两边和其中一边的对角（SSA），一般都不能判定。',
    extension_tip:
      '家长追问：“既然任意两个等腰直角三角形都一定相似、任意两个等边三角形也都一定相似，那‘任意两个直角三角形’一定相似吗？”（答：不一定！例如含 $30^\\circ$ 的直角三角尺和含 $45^\\circ$ 的直角三角尺只有一组直角相等，锐角不等，并不相似。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'A: ∠C = 70° = ∠C\' and ∠A = ∠A\' = 45° (AA valid); B: 4/6 = 6/9 = 8/12 = 2/3 (SSS valid); C: non-included ∠B = 30° with 6*sin30° = 3 < 4 < 6 yields ambiguous acute/obtuse triangles (SSA invalid); D: angles fixed at 45°, 45°, 90° (AA valid).',
    },
    verify: V,
  },
  {
    id: 'q.geo.similar-triangles.7',
    topic_id: 'geo.similar-triangles',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '同一时刻太阳光线可看作互相平行。身高 $1.6\\text{ m}$ 的小亮直立在水平操场上，测得他的影长为 $2\\text{ m}$；同一时刻测得身旁直立于水平地面的旗杆影长为 $15\\text{ m}$。请将利用相似三角形求旗杆高度 $x\\text{ (m)}$ 的建模求解步骤按正确顺序排列：',
    items: [
      {
        id: 's4',
        label:
          '由比例性质交叉相乘得 $2x = 1.6 \\times 15 = 24$，解得 $x = 12$，检验符合实际，答：旗杆高度为 $12\\text{ m}$',
      },
      {
        id: 's2',
        label:
          '由太阳光线平行得光线与地面夹角相等，且人与旗杆均垂直于地面（两直角均为 $90^\\circ$），由 AA 判定两个直角三角形相似',
      },
      {
        id: 's1',
        label:
          '设旗杆高度为 $x\\text{ m}$，把“人高、人影、光线”与“旗杆高、旗杆影、光线”分别抽象为两个直角三角形',
      },
      {
        id: 's3',
        label:
          '由相似三角形对应直角边成比例（$\\frac{\\text{人高}}{\\text{旗杆高}} = \\frac{\\text{人影长}}{\\text{旗杆影长}}$），列出比例方程 $\\frac{1.6}{x} = \\frac{2}{15}$',
      },
    ],
    correct_order: ['s1', 's2', 's3', 's4'],
    misconception_hint:
      '先设未知数，在图上找出两个三角形。说明它们为什么相似，再把对应边的比写成等式，解出未知数并回答问题。',
    solving_tip:
      '①设未知数，找出两个直角三角形 $\\to$②太阳光线平行，形成的角相等 $+$ 两个物体都垂直于地面，可以用 AA 证明相似 $\\to$③用物高比物高、影长比影长，列出比例式 $\\to$④交叉相乘，求出高度。',
    explanation:
      '①先排 `s1`。实际问题几何建模先设未知数（设旗杆高为 $x\\text{ m}$），并明确构造出人与影、旗杆与影所在的两个直角三角形。\n②再排 `s2`。“无相似，不比例”，列比例方程前必须先交代相似依据——同一时刻太阳光线平行使仰角相等，加上人与旗杆都垂直于地面形成 $90^\\circ$ 直角，由 AA 证得两直角三角形相似。\n③接着排 `s3`、最后排 `s4`。由相似三角形对应边成比例列出 $\\frac{1.6}{x} = \\frac{2}{15}$，交叉相乘得 $2x = 24$，解得 $x = 12\\text{ (m)}$。故正确顺序为 `s1 -> s2 -> s3 -> s4`。',
    pitfall_summary:
      '一是在解答题中跳过 `s2`（不证相似就直接写比例式会扣过程分）；二是在 `s3` 列比例时对应错位写成 $\\frac{1.6}{15} = \\frac{2}{x}$（把人高配旗杆影、人影配旗杆高了！必须“高比高 $=$ 影比影”或“人高比人影 $=$ 旗杆高比旗杆影”）。',
    core_understanding:
      '古希腊的泰勒斯测金字塔的高度，用的就是这个方法。太阳光线可以看成互相平行，物体和影子组成的直角三角形就相似。量出地上的影长，就能算出不方便直接量的高度。',
    extension_tip:
      '家长追问：“如果是晚上站在路灯下（路灯是一个点光源，光线不再互相平行，而是从灯顶呈扇形射出），还能直接用刚才平行阳光的公式吗？那时候构成了什么相似模型？”（答：不能直接当平行光，而是人站在灯杆与影子顶端之间，构成了共影子顶点的“A 字型”相似三角形！）',
    math_check: { kind: 'linear_root', lhs: '1.6 / x', rhs: '2 / 15', root: '12' },
    verify: V,
  },
  {
    id: 'q.geo.similar-triangles.8',
    topic_id: 'geo.similar-triangles',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '在 $\\triangle ABC$ 中，点 $D$、$E$ 分别在边 $AB$、$AC$ 上，且 $DE \\parallel BC$。已知 $AD : DB = 2 : 1$，请将左侧四个几何量的比值与右侧对应的最简整数比进行一对一配对：',
    left_items: [
      {
        id: 'l1',
        label: '右侧边 $AC$ 被点 $E$ 分成的上下两段之比 $AE : EC$',
      },
      {
        id: 'l2',
        label: '$\\triangle ADE$ 与 $\\triangle ABC$ 的周长之比 $C_{\\triangle ADE} : C_{\\triangle ABC}$',
      },
      {
        id: 'l3',
        label: '$\\triangle ADE$ 与 $\\triangle ABC$ 的面积之比 $S_{\\triangle ADE} : S_{\\triangle ABC}$',
      },
      {
        id: 'l4',
        label: '上方 $\\triangle ADE$ 与下方梯形 $DBCE$ 的面积之比 $S_{\\triangle ADE} : S_{\\text{梯形 }DBCE}$',
      },
    ],
    right_options: [
      { id: 'r1', label: '$4 : 9$' },
      { id: 'r2', label: '$4 : 1$' },
      { id: 'r3', label: '$2 : 1$' },
      { id: 'r4', label: '$2 : 3$' },
      { id: 'r5', label: '$4 : 5$' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r4' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r5' },
    ],
    misconception_hint:
      '把 AD 看作 2 份、DB 看作 1 份，则整条边 AB 是 2 + 1 = 3 份（相似比 k = 2 : 3）；算梯形面积份数记得用大三角形份数 9 减去小三角形份数 4！',
    solving_tip:
      '用“份数法”秒解全套比值：设 $AD = 2$ 份、$DB = 1$ 份，则全长 $AB = 3$ 份 $\\Rightarrow$ 相似比 $k = 2 : 3$ $\\Rightarrow$ 大、小三角形面积分别为 $9$ 份和 $4$ 份 $\\Rightarrow$ 下方梯形占 $9 - 4 = 5$ 份！',
    explanation:
      '①看 `l1`，右侧分段比 $AE : EC$。因为 $DE \\parallel BC$，由平行线分线段成比例定理知左右两侧“上比下”相等，即 $AE : EC = AD : DB = 2 : 1$，配 `r3`。\n②看 `l2`，由 $AD : DB = 2 : 1$ 得“上比全”相似比 $k = AD : (AD + DB) = 2 : (2 + 1) = 2 : 3$；周长比等于相似比 $k$，故 $C_{\\triangle ADE} : C_{\\triangle ABC} = 2 : 3$，配 `r4`。\n③看 `l3`，面积比等于相似比的平方 $k^2 = 2^2 : 3^2 = 4 : 9$，配 `r1`（干扰项 `r2` 的 $4 : 1$ 是误拿“上比下 $2 : 1$”直接平方的典型错解）。\n④看 `l4`，把 $S_{\\triangle ADE}$ 看作 $4$ 份，则整个 $S_{\\triangle ABC}$ 为 $9$ 份，挖去上方小三角形后，下方梯形 $DBCE$ 的面积占 $9 - 4 = 5$ 份，故 $S_{\\triangle ADE} : S_{\\text{梯形 }DBCE} = 4 : 5$，配 `r5`。',
    pitfall_summary:
      '①$2 : 1$ 是上段和下段的比，不能直接平方得 $4 : 1$（`r2`）。②小三角形 $:$ 大三角形的面积比是 $4 : 9$。要求小三角形 $:$ 梯形的面积比，还要先算 $9 - 4 = 5$。',
    core_understanding:
      '在 A 字型平行分割中，“线段比（上 $:$ 下 $= m : n$） $\\to$ 相似比/周长比（$m : (m+n)$） $\\to$ 两三角形面积比（$m^2 : (m+n)^2$） $\\to$ 三角形与梯形面积比（$m^2 : [(m+n)^2 - m^2]$）”构成一条环环相扣的比例链。',
    extension_tip:
      '家长追问：“如果点 $D$、$E$ 正好是 $AB$、$AC$ 的中点（即中位线，$AD : DB = 1 : 1$），按刚才的份数法，上方小三角形和下方梯形的面积之比是多少？”（答：相似比 $1 : 2$，小、大三角形面积比 $1 : 4$，下方梯形占 $4 - 1 = 3$ 份，所以小三角形与梯形面积之比是 $1 : 3$！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'AD:DB = 2:1 with DE||BC => l1 AE:EC = 2:1 (r3); similarity ratio k = 2/(2+1) = 2:3 => l2 perimeter ratio = 2:3 (r4); l3 area ratio = k^2 = 4:9 (r1); l4 S_ADE : S_trapezoid = 4 : (9-4) = 4:5 (r5); distractor r2 (4:1) traps (2:1)^2.',
    },
    verify: V,
  },
  {
    id: 'q.geo.similar-triangles.9',
    topic_id: 'geo.similar-triangles',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】在 $\\triangle ABC$ 中，点 $D$、$E$ 分别在边 $AB$、$AC$ 上，且 $DE \\parallel BC$。已知 $AD = 2\\text{ cm}$，$DB = 3\\text{ cm}$，上方 $\\triangle ADE$ 的面积为 $8\\text{ cm}^2$，求下方梯形 $DBCE$ 的面积。小航的四步解答过程如下，请找出最早出错的一步并选出正确改法：',
    steps: [
      {
        id: 's1',
        label:
          '第一步（证平行相似）：因为 $DE \\parallel BC$，同位角 $\\angle ADE = \\angle B$，$\\angle AED = \\angle C$，由 AA 判定 $\\triangle ADE \\sim \\triangle ABC$',
      },
      {
        id: 's2',
        label:
          '第二步（求两三角形的相似比）：先算整条边 $AB = AD + DB = 2 + 3 = 5\\text{ (cm)}$，故 $\\triangle ADE$ 与 $\\triangle ABC$ 的相似比 $k = \\frac{AD}{AB} = \\frac{2}{5}$',
      },
      {
        id: 's3',
        label:
          '第三步（求大三角形 $\\triangle ABC$ 的面积）：由相似三角形面积之比等于相似比，列式 $\\frac{S_{\\triangle ADE}}{S_{\\triangle ABC}} = \\frac{2}{5}$，代入 $S_{\\triangle ADE} = 8$ 解得 $S_{\\triangle ABC} = 20\\text{ cm}^2$',
      },
      {
        id: 's4',
        label:
          '第四步（整体减部分求梯形面积）：$S_{\\text{梯形 }DBCE} = S_{\\triangle ABC} - S_{\\triangle ADE} = 20 - 8 = 12\\text{ (cm}^2\\text{)}$',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label:
          '第三步应改用“上比下”的平方列式 $\\frac{S_{\\triangle ADE}}{S_{\\triangle ABC}} = \\left(\\frac{2}{3}\\right)^2 = \\frac{4}{9}$，得 $S_{\\triangle ABC} = 18\\text{ cm}^2$，梯形面积改为 $10\\text{ cm}^2$',
        math_value: '10',
        misconception:
          '虽然想起了面积比要平方，却把第二步原本算对的“上比全 2/5”错改成了“上比下 2/3”',
      },
      {
        key: 'B',
        label:
          '面积比应等于相似比的平方 $\\left(\\frac{2}{5}\\right)^2 = \\frac{4}{25}$，解得 $S_{\\triangle ABC} = 50\\text{ cm}^2$，直接得出梯形 $DBCE$ 的面积为 $50\\text{ cm}^2$',
        math_value: '50',
        misconception:
          '算对了大三角形 △ABC 的总面积 50 cm²，却漏掉了第四步减去上方 △ADE 的 8 cm²，误把大三角形总面积当成了梯形面积',
      },
      {
        key: 'C',
        label:
          '相似三角形面积比等于相似比的平方 $k^2 = \\left(\\frac{2}{5}\\right)^2 = \\frac{4}{25}$，解得 $S_{\\triangle ABC} = 50\\text{ cm}^2$，进而梯形面积改为 $50 - 8 = 42\\text{ (cm}^2\\text{)}$',
        math_value: '42',
      },
      {
        key: 'D',
        label:
          '第三步面积比例无误，只需把第四步改成两块面积相加 $S_{\\text{梯形 }DBCE} = 20 + 8 = 28\\text{ (cm}^2\\text{)}$',
        math_value: '28',
        misconception:
          '既没发现第三步面积比漏平方的根本错误，又把“大三角形减小三角形求梯形面积”错改成了相加',
      },
    ],
    correct_option: 'C',
    misconception_hint:
      '小航前两步用上面一段比整条边，算出 k = 2/5，没有拿上段比下段。再看第三步，面积比等于 k 还是 k²？',
    solving_tip:
      '平行分块求梯形面积要连闯三道关：第一关相似比取“上比全”（$k = \\frac{2}{5}$），第二关面积比取“相似比的平方”（$k^2 = \\frac{4}{25}$），第三关求梯形“大减小”（$S_{\\triangle ABC} - S_{\\triangle ADE}$）！逐关核对小航卡在了哪一关！',
    explanation:
      '①前两步（`s1`、`s2`）都对。由 $DE \\parallel BC$ 用 AA 证出 $\\triangle ADE \\sim \\triangle ABC$，且先加出整边 $AB = 2 + 3 = 5\\text{ (cm)}$ 得出相似比 $k = \\frac{2}{5}$，前两步严谨无误。\n②最先错在`s3`。小航在第三步把“相似三角形的面积比”误当成等于一次方的相似比 $\\frac{2}{5}$，漏掉了平方！正确关系为 $\\frac{S_{\\triangle ADE}}{S_{\\triangle ABC}} = k^2 = \\left(\\frac{2}{5}\\right)^2 = \\frac{4}{25}$。\n③代入 $S_{\\triangle ADE} = 8\\text{ cm}^2$，由 $\\frac{8}{S_{\\triangle ABC}} = \\frac{4}{25}$ 解得大三角形总面积 $S_{\\triangle ABC} = 8 \\times \\frac{25}{4} = 50\\text{ (cm}^2\\text{)}$；再由第四步整体减部分，得下方梯形面积 $S_{\\text{梯形 }DBCE} = 50 - 8 = 42\\text{ (cm}^2\\text{)}$，故选 C。',
    pitfall_summary:
      '求面积比才要平方，别把原本正确的 $\\frac{2}{5}$ 改成 $\\frac{2}{3}$（误选 A）。算出 $S_{\\triangle ABC} = 50\\text{ cm}^2$ 后还要减去 $8\\text{ cm}^2$，否则会误选 B。',
    core_understanding:
      '梯形 $DBCE$ 是大三角形去掉小三角形后剩下的部分。先用面积比 $k^2$ 求出大三角形的面积，再减去小三角形的面积。',
    extension_tip:
      '家长追问：“反过来考你：如果题目先告诉我们下方梯形 $DBCE$ 的面积是 $42\\text{ cm}^2$（$AD = 2, DB = 3$ 不变），怎么一眼算出上方小三角形 $\\triangle ADE$ 的面积？”（答：面积比 $4 : 25$，小三角形占 $4$ 份、下方梯形占 $25 - 4 = 21$ 份；$21$ 份对应 $42\\text{ cm}^2$，每份 $2\\text{ cm}^2$，所以小三角形面积是 $4 \\times 2 = 8\\text{ cm}^2$！）',
    math_check: {
      kind: 'rational_eval',
      expression: '8 * (5 * 5) / (2 * 2) - 8',
      expected: '42',
    },
    verify: V,
  },
  {
    id: 'q.geo.similar-triangles.10',
    topic_id: 'geo.similar-triangles',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '在平面直角坐标系中，以原点 $O$ 为位似中心，把 $\\triangle ABC$ 放大成原来的 $2$ 倍，得到 $\\triangle A\'B\'C\'$。已知点 $A$ 的坐标是 $(2, 3)$，它的对应点 $A\'$ 的坐标可能是哪些？（多选）',
    options: [
      { key: 'A', label: '$(4, 6)$' },
      { key: 'B', label: '$(-4, -6)$' },
      { key: 'C', label: '$(1, 1.5)$', misconception: '把放大当成了缩小，坐标除以 2 得到的是缩小一半的图形。' },
      { key: 'D', label: '$(4, -6)$', misconception: '只给纵坐标变了号。这个点不在直线 OA 上，不可能是位似的对应点。' },
    ],
    correct_options: ['A', 'B'],
    misconception_hint: '位似中心是原点时，对应点的坐标是原坐标乘 $k$，或者乘 $-k$。',
    solving_tip: '以原点为位似中心、相似比为 $k$ 时，对应点是 $(kx, ky)$ 或 $(-kx, -ky)$，两种位置都要想到。',
    explanation:
      '①位似图形的对应点和位似中心在同一条直线上。对应点到位似中心的距离之比等于相似比。\n②放大后的三角形和原三角形在原点同侧时，把 $A$ 的横、纵坐标都乘 $2$，得到 $A\'(4, 6)$。\n③两个三角形在原点两侧时，横、纵坐标都乘 $-2$，得到 $A\'(-4, -6)$。\n④$(1, 1.5)$ 是缩小一半的结果。$(4, -6)$ 不在直线 $OA$ 上。所以选 A、B。',
    pitfall_summary: '只想到同侧一种情况，漏选 B；或者只给纵坐标变号，写成 $(4, -6)$。',
    core_understanding: '位似是特殊的相似。两个图形相似，各组对应点的连线都经过同一点，且各组对应边互相平行或在同一直线上，这两个图形就是位似图形。这个点叫作位似中心。',
    extension_tip: '以原点为位似中心，把图形缩小为原来的 $\\frac{1}{2}$，点 $(6, -4)$ 的对应点是什么？（答：$(3, -2)$ 或 $(-3, 2)$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '以原点为位似中心、相似比为 2：对应点为 (2x, 2y) 或 (-2x, -2y)',
    },
    verify: { status: 'confirmed', reviewer: 'RootTrace 内容组（逐题确认）', date: '2026-12-16' },
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'math-geo9',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
