import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 课程扩充教研组（双人核验）',
  date: '2026-12-08',
};

const TOPICS: Topic[] = [
  {
    id: 'geo.segments-angle-bisector',
    subject: 'math',
    name: '线段中点、角的度分秒换算与角平分线',
    grade: 7,
    stage: '初中',
    module: 'geometry',
    standard:
      '掌握正方体11种展开图找相对面、两点之间线段最短、无图三点共线线段分类讨论双解、双中点线段模型、度分秒60进制换算加减及双角平分线夹角模型',
    curriculum_ref:
      "人教版（2024）七年级上册第六章《几何图形初步》6.1～6.3（课标 2022 第四学段·图形的性质）",
    mastery:
      '能用“相间、Z端是对面”快速定位正方体展开图相对面，遇到无图共线线段或共顶点角问题能主动画出内分与外延两类草图求双解，熟练掌握双中点与双角平分线一半模型及度分秒六十进制互化与借位减法',
    study_guide: {
      concept_plain:
        "正方体有 $11$ 种展开图，想象把纸折起来，就能找出哪两个面相对。中点把线段分成相等的两段，角平分线把角分成相等的两个角。题目只说 $A$、$B$、$C$ 三点在同一直线上，没给图，就要试试不同的位置，答案可能有两个。角度换算用六十进制（$1^\\circ = 60'$，$1' = 60''$），不是十进制。",
      core_rules: [
        '正方体展开图里，同一行或同一列连续三格，首尾两格折起来相对。也可以找 Z 形两端的格子。有公共边的两个面一定相邻，不会相对。',
        '只知道 $A, B, C$ 三点在同一直线上，没给图，怎么办？画两张图看看。两段有重叠时，用长的减去短的；两段首尾相接时，把长度相加。',
        '点 $C$ 在线段 $AB$ 上，$M, N$ 分别是 $AC, BC$ 的中点，那么 $MN = \\frac{1}{2}AB$。两个角有一条公共边，另一条边分别在公共边两侧时，两条角平分线的夹角是两角和的一半。在同侧时，夹角是两角差的一半。',
        '度分秒六十进制规则：$1^\\circ = 60\'$，$1\' = 60\'\'$；小单位化大单位除以 $60$，大单位化小单位乘以 $60$，角度减法不够减时“借 $1^\\circ$ 当 $60\'$、借 $1\'$ 当 $60\'\'$”。',
      ],
      steps: [
        '第一步：看题目有没有图。只说三点共线或两个角共顶点时，画两张草图，看看它们是重叠还是接在一起。',
        '第二步：中点把线段平分，角平分线把角平分，可以写成 $MC = \\frac{1}{2}AC$、$\\angle MOC = \\frac{1}{2}\\angle AOC$。遇到连比，可以设一份为 $x$，再列方程。',
        '第三步：按60进制算角度。把度、分、秒分别对齐。相加满 $60$ 就进 $1$，相减不够减就借 $1$ 当 $60$。',
        '第四步：把两个答案放回题目里，看位置和方向是否都符合要求。角度答案里的分和秒都应小于 $60$。',
      ],
      pitfall:
        '①没给图时，别只画一种情况。已知直线上 $AB = 8\\text{ cm}, BC = 3\\text{ cm}$，除了 $AC = 11\\text{ cm}$，还要考虑点 $C$ 在线段 $AB$ 上的情况，这时 $AC = 5\\text{ cm}$。②度、分、秒不是十进制。不能把 $36.4^\\circ$ 写成 $36^\\circ 40\'$，应该算 $0.4 \\times 60\' = 24\'$，得到 $36^\\circ 24\'$。算 $90^\\circ - 28^\\circ 35\'$ 时，借 $1^\\circ$ 不能当成 $100\'$，否则会错算成 $61^\\circ 65\'$。',
      parent_tip:
        "随口问孩子两题：“90° 减去 35°20′ 是多少？”（54°40′，借 1° 要化成 60′）“直线上 AB＝12、BC＝4，没有给图，AC 等于多少？”（16 或 8，因为 C 可能在 B 的两侧）都答对，说明度分秒换算和“没有图要分情况”都掌握了。",
      worked_example: {
        problem:
          '已知同一条直线上有 $A, B, C$ 三点，线段 $AB = 12\\text{ cm}$，$BC = 4\\text{ cm}$，点 $M$ 是线段 $AC$ 的中点，求线段 $BM$ 的长。',
        walkthrough: [
          '第一步：题目未配图且仅说明三点共线，故点 $C$ 有“在线段 $AB$ 的延长线上”和“在线段 $AB$ 上”两种位置。',
          '第二步：如果点 $C$ 在 $AB$ 延长线上，那么 $AC = AB + BC = 12 + 4 = 16\\text{ cm}$；由 $M$ 为 $AC$ 中点得 $AM = \\frac{1}{2}AC = 8\\text{ cm}$，所以 $BM = AB - AM = 12 - 8 = 4\\text{ cm}$。',
          '第三步：如果点 $C$ 在线段 $AB$ 上，那么 $AC = AB - BC = 12 - 4 = 8\\text{ cm}$；由 $M$ 为 $AC$ 中点得 $AM = \\frac{1}{2}AC = 4\\text{ cm}$，所以 $BM = AB - AM = 12 - 4 = 8\\text{ cm}$。',
          '第四步：两种情况均符合题意，因此线段 $BM$ 的长为 $4\\text{ cm}$ 或 $8\\text{ cm}$。',
        ],
        answer: '$4\\text{ cm}$ 或 $8\\text{ cm}$',
      },
      mistake_contrast: {
        wrong:
          '$90^\\circ - 34^\\circ 42\' = 89^\\circ 100\' - 34^\\circ 42\' = 55^\\circ 58\'$；$25^\\circ 36\' = 25.36^\\circ$',
        correct:
          '$90^\\circ - 34^\\circ 42\' = 89^\\circ 60\' - 34^\\circ 42\' = 55^\\circ 18\'$；$25^\\circ 36\' = 25^\\circ + (36 \\div 60)^\\circ = 25.6^\\circ$',
        analysis:
          '度、分、秒严格遵循六十进制（$1^\\circ = 60\'$）而非十进制。减法借 $1^\\circ$ 只能当作 $60\'$ 参与运算，绝不能当成 $100\'$；将“分”换算成“度”必须除以 $60$（$36 \\div 60 = 0.6$），不能把分值直接拼在小数点后。',
      },
      quick_checks: [
        {
          question: '如何用一句口诀在正方体的11种展开图中快速找出相对面？',
          answer:
            '先找同一行或同一列里连续的三格，首尾两格折起来正好相对。要找的面不在同一行或同一列时，可以试着找“Z”字形两端的格子。',
        },
        {
          question:
            '点 $C$ 在定长线段 $AB$ 上任意滑动，$M, N$ 分别是 $AC, BC$ 的中点，为什么 $MN$ 的长度始终保持不变？',
          answer:
            '因为 $MN = MC + CN = \\frac{1}{2}AC + \\frac{1}{2}BC = \\frac{1}{2}(AC + BC) = \\frac{1}{2}AB$，只取决于 $AB$ 的总长度，与点 $C$ 的位置无关。',
        },
      ],
    },
    verify: V,
  },
  {
    id: 'geo.symmetry-perp-bisector',
    subject: 'math',
    name: "轴对称、垂直平分线与角平分线",
    grade: 8,
    stage: '初中',
    module: 'geometry',
    standard:
      '掌握轴对称图形识别、平面直角坐标系中关于x轴与y轴对称的坐标规律、线段垂直平分线与角平分线性质及判定定理、将军饮马作对称点求PA+PB最小值',
    curriculum_ref:
      "人教版（2024）八年级上册第十四章 14.3《角的平分线》及第十五章 15.1《图形的轴对称》、15.2《画轴对称的图形》（课标 2022 第四学段·图形的性质与变化）",
    mastery:
      '能准确辨析轴对称图形（如区分矩形、圆与一般平行四边形），熟练写出点关于x轴、y轴对称的坐标，灵活运用垂直平分线性质转化三角形周长、角平分线性质结合面积法求点到边距离，并能用对称化折为直求解将军饮马最短路径问题',
    study_guide: {
      concept_plain:
        "把一个图形沿某条直线对折，两旁的部分能完全重合，这个图形就是轴对称图形。在平面直角坐标系中，点 $(x, y)$ 关于 $x$ 轴的对称点是 $(x, -y)$，关于 $y$ 轴的对称点是 $(-x, y)$。线段垂直平分线上的点到线段两个端点的距离相等；角平分线上的点到角两边的距离（垂线段的长度）相等。求“在直线上找一点，使它到两个定点的距离之和最小”（将军饮马问题），通常作其中一点关于这条直线的对称点。",
      core_rules: [
        '把点 $(x, y)$ 上下翻折，关于 $x$ 轴对称的点是 $(x, -y)$。左右翻折，关于 $y$ 轴对称的点是 $(-x, y)$。哪条轴是对称轴，和它同名的坐标就不变。',
        '线段垂直平分线性质与判定：线段垂直平分线上的点与这条线段两个端点的距离相等（$PA = PB$）；反之，与线段两端点距离相等的点在这条线段的垂直平分线上。',
        '角平分线上的点到角两边的距离相等。注意量的是垂线段的长度（$PD \\perp OA, PE \\perp OB \\Rightarrow PD = PE$）。算面积时，可以把这两条垂线段当作两个三角形相等的高。',
        '在直线 $l$ 上找点 $P$，让它到直线同侧两点 $A, B$ 的距离之和 $PA + PB$ 最小。先作点 $A$ 关于 $l$ 的对称点 $A\'$，再连接 $A\'B$。这条线段和 $l$ 的交点就是要找的 $P$，距离之和最小，等于 $A\'B$ 的长。',
      ],
      steps: [
        '第一步：看到垂直平分线，把线上一点分别和线段两端连起来，标出相等的线段。看到角平分线，从线上一点向角的两边作垂线，标出相等的高。',
        '第二步：圈出题目说的是关于 $x$ 轴还是关于 $y$ 轴对称。和这条轴同名的坐标不变，另一个坐标变成相反数。',
        '第三步：求周长时，看看能不能用垂直平分线的性质，把折线换成一样长的直线段。用角平分线的性质求面积或高时，可以列式 $S = \\frac{1}{2} \\times \\text{底} \\times \\text{高}$。',
        '第四步：先画出一个定点关于直线的对称点 $\\rightarrow$ 把对称点和另一个定点连起来 $\\rightarrow$ 找出连线和直线的交点 $\\rightarrow$ 量出或算出连线的长，这就是最小值。',
      ],
      pitfall:
        '①点 $(x, y)$ 关于 $x$ 轴对称，别写成 $(-x, y)$。上下翻折时，横坐标 $x$ 不变，纵坐标 $y$ 才变号。②用角平分线的性质前，先看有没有直角符号。斜线段的长度不一定相等。③一般的平行四边形不是轴对称图形，因为找不到一条直线，能让两边对折后重合。',
      parent_tip:
        "问孩子：“点 (4, -7) 关于 x 轴、关于 y 轴对称的点分别是什么？”（(4, 7) 和 (-4, -7)）再问：“角平分线上的点到角两边的距离相等，这里的‘距离’指什么？”（垂线段的长度）都答对，基础就比较扎实。",
      worked_example: {
        problem:
          '在 $\\triangle ABC$ 中，$\\angle C = 90^\\circ$，$AD$ 平分 $\\angle CAB$ 交 $BC$ 于点 $D$。若 $CD = 3\\text{ cm}$，$AB = 10\\text{ cm}$，求 $\\triangle ABD$ 的面积。',
        walkthrough: [
          '第一步：过点 $D$ 作 $DE \\perp AB$ 于点 $E$，则线段 $DE$ 即为 $\\triangle ABD$ 在底边 $AB$ 上的高。',
          '第二步：因为 $AD$ 平分 $\\angle CAB$，且 $\\angle C = 90^\\circ$（即 $DC \\perp AC$）、$DE \\perp AB$，所以 $DE = CD = 3\\text{ cm}$。',
          '第三步：$S_{\\triangle ABD} = \\frac{1}{2} \\times AB \\times DE = \\frac{1}{2} \\times 10 \\times 3 = 15\\text{ cm}^2$。',
        ],
        answer: '$15\\text{ cm}^2$',
      },
      mistake_contrast: {
        wrong:
          '点 $P(-2, 5)$ 关于 $x$ 轴对称的点为 $P\'(2, 5)$；点 $D$ 在 $\\angle BAC$ 平分线上，$E$ 为 $AB$ 上任意一点，则 $DE = DF$（其中 $DF \\perp AC$）',
        correct:
          '点 $P(-2, 5)$ 关于 $x$ 轴对称的点为 $P\'(-2, -5)$；仅当过点 $D$ 作 $DE \\perp AB$ 且 $DF \\perp AC$（均为垂线段）时，才有 $DE = DF$',
        analysis:
          '第一处混淆了对称轴与变号坐标：关于 $x$ 轴对称是上下翻折，横坐标 $-2$ 不变，纵坐标 $5$ 变相反数 $-5$；第二处忽略了角平分线性质定理中的“垂直距离”硬性前提，斜线段与垂线段不能直接画等号。',
      },
      quick_checks: [
        {
          question:
            '到三角形三个顶点距离相等的点，与到三角形三条边垂直距离相等的点，分别是什么线的交点？',
          answer:
            '到三个顶点距离相等的点是三角形三条边垂直平分线的交点；到三条边垂直距离相等的点（内部）是三角形三条角平分线的交点。',
        },
        {
          question:
            '在“将军饮马”问题中，作点 $A$ 关于直线 $l$ 的对称点 $A\'$ 后，为什么 $A\'B$ 的长就是 $PA + PB$ 的最小值？',
          answer:
            '因为直线 $l$ 垂直平分 $AA\'$，对 $l$ 上任意点 $P$ 恒有 $PA = PA\'$，所以 $PA + PB = PA\' + PB$；根据“两点之间，线段最短”，当 $A\', P, B$ 三点共线时取得最小值 $A\'B$。',
        },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  { from: 'geo.angle-measure', to: 'geo.segments-angle-bisector', strength: 'hard', reason: '度分秒六十进制换算（1°=60′, 1′=60″）与角平分线倍数关系计算建立在小学角的度量与直角平角基础之上', verify: V },
  { from: 'eq.transpose-solve', to: 'geo.segments-angle-bisector', strength: 'soft', reason: '复杂线段比例与角平分线设元导角问题常借助一元一次方程求解', verify: V },
  { from: 'geo.congruent-triangles', to: 'geo.symmetry-perp-bisector', strength: 'hard', reason: '线段垂直平分线定理、角平分线性质定理及轴对称对应边角相等均依托全等三角形（SAS/AAS/HL）严格证明', verify: V },
  { from: 'func.coord-point', to: 'geo.symmetry-perp-bisector', strength: 'hard', reason: '八年级平面直角坐标系中关于 x 轴对称（x,-y）与关于 y 轴对称（-x,y）的坐标变化规律直接建立在点的坐标与象限特征之上', verify: V },
];

const QUESTIONS: Question[] = [
  // ==================== Topic 1: geo.segments-angle-bisector (9 questions, 8 types) ====================
  {
    id: 'q.geo.segments-angle-bisector.1',
    topic_id: 'geo.segments-angle-bisector',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '已知点 $A, B, C$ 在同一条直线上，线段 $AB = 10\\text{ cm}$，$BC = 6\\text{ cm}$。若点 $M$ 是线段 $AC$ 的中点，则线段 $AM$ 的长为（ ）。',
    options: [
      {
        key: 'A',
        label: '$8\\text{ cm}$',
        misconception: '只考虑了点 $C$ 在线段 $AB$ 延长线上一种情况，漏掉了点 $C$ 在线段 $AB$ 上的另一解',
      },
      {
        key: 'B',
        label: '$2\\text{ cm}$',
        misconception: '只考虑了点 $C$ 在线段 $AB$ 内部一种情况，漏掉了点 $C$ 在线段 $AB$ 延长线上的另一解',
      },
      {
        key: 'C',
        label: '$8\\text{ cm}$ 或 $2\\text{ cm}$',
      },
      {
        key: 'D',
        label: '$16\\text{ cm}$ 或 $4\\text{ cm}$',
        misconception: '正确分两类求出了线段 $AC$ 的总长，但忘记点 $M$ 是 $AC$ 中点还需除以 $2$',
      },
    ],
    correct_option: 'C',
    solving_tip: '题目只说在同一条直线上，没给图。分别画出点 $C$ 在线段 $AB$ 上和在 $AB$ 延长线上的情况。',
    explanation:
      '①题目未配图且未指明点 $C$ 相对于线段 $AB$ 的内外位置，必须分两类讨论。\n②如果点 $C$ 在线段 $AB$ 的延长线上，此时 $AC = AB + BC = 10 + 6 = 16\\text{ cm}$，因为点 $M$ 是 $AC$ 的中点，所以 $AM = \\frac{1}{2}AC = \\frac{1}{2} \\times 16 = 8\\text{ cm}$。\n③如果点 $C$ 在线段 $AB$ 上，此时 $AC = AB - BC = 10 - 6 = 4\\text{ cm}$，因为点 $M$ 是 $AC$ 的中点，所以 $AM = \\frac{1}{2}AC = \\frac{1}{2} \\times 4 = 2\\text{ cm}$。\n④综上，线段 $AM$ 的长为 $8\\text{ cm}$ 或 $2\\text{ cm}$，所以选 C。',
    pitfall_summary:
      '最常见失误是默认三点按从左到右 $A\\rightarrow B\\rightarrow C$ 排列，只算 $10 + 6 = 16$ 再折半得 $8\\text{ cm}$，导致白白丢掉一半分数。',
    core_understanding:
      '没给图时，两条线段从同一点沿直线伸出，可能同向，也可能反向。同向时求两端的距离用减法，反向时用加法。',
    extension_tip:
      '在本题相同条件下，线段 $BM$ 的长是多少？（答：当 $C$ 在延长线上时 $BM = 10 - 8 = 2\\text{ cm}$；当 $C$ 在 $AB$ 上时 $BM = 10 - 2 = 8\\text{ cm}$，故也是 $2\\text{ cm}$ 或 $8\\text{ cm}$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '无图三点共线双解：AC=10+6=16时AM=8；AC=10-6=4时AM=2',
    },
    verify: V,
  },
  {
    id: 'q.geo.segments-angle-bisector.2',
    topic_id: 'geo.segments-angle-bisector',
    role: 'confirm',
    question_type: 'numeric_or_fraction',
    prompt:
      '将角度 $36^\\circ 24\'$ 换算为以“度（$^\\circ$）”为单位的小数（或最简分数）形式，其数值等于多少？',
    correct_value: '36.4',
    unit: '°',
    input_hint: '直接填写小数或最简分数（如 36.4 或 182/5），无需输入度符号',
    solving_tip: '把分（$\'$）换成度（$^\\circ$）要除以 $60$，不能把 $24$ 直接写在小数点后面。',
    explanation:
      '①角度采用六十进制，$1^\\circ = 60\'$，因此 $1\' = \\left(\\frac{1}{60}\\right)^\\circ$。\n②把分换成度，得到 $24\' = (24 \\div 60)^\\circ = 0.4^\\circ$。\n③再和整数度相加，得到 $36^\\circ 24\' = 36^\\circ + 0.4^\\circ = 36.4^\\circ$（写成分数为 $\\frac{182}{5}$）。\n④把小数部分换回分，得到 $0.4 \\times 60\' = 24\'$，还原无误。',
    pitfall_summary:
      '把 $36^\\circ 24\'$ 写成 $36.24^\\circ$，是把分当成了小数部分。分不是 $0$ 时，先除以 $60$ 才能换成度。',
    core_understanding:
      '角度的度、分、秒和时间的时、分、秒一样，都用六十进制。相邻单位之间，小单位换大单位除以 $60$，大单位换小单位乘 $60$。',
    extension_tip:
      '把 $28.75^\\circ$ 换算成“度分”形式是多少？（答：$0.75 \\times 60\' = 45\'$，所以等于 $28^\\circ 45\'$）',
    math_check: {
      kind: 'rational_eval',
      expression: '36 + 24 / 60',
      expected: '36.4',
    },
    verify: V,
  },
  {
    id: 'q.geo.segments-angle-bisector.3',
    topic_id: 'geo.segments-angle-bisector',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '一个正方体礼盒的平面展开图呈“1-4-1”型：第一行最左格写着“探”；第二行从左到右连续 $4$ 格依次写着“溯”、“源”、“诊”、“断”；第三行最右格写着“学”。将它折叠还原成正方体后，与写着“探”字的面相对的面上的字是______。（只填一个汉字）',
    accepted_answers: ['学', '“学”', '学字'],
    placeholder: '请填写相对面上的一个汉字',
    misconception_hint:
      '先在第二行4个连续正方形里用“同行隔一个是相对面”配好两对相对面，剩下的上下两个正方形必然互为对面（也可直接看“Z端是对面”）。',
    solving_tip: '把“1-4-1”型展开图中间的 4 格围成一圈。上下各一格，正好盖住顶面和底面，所以这两个面相对。',
    explanation:
      '①第二行连续排列“溯、源、诊、断”四格，隔一格配对可得“溯”与“诊”相对、“源”与“断”相对。\n②正方体共有 $6$ 个面、$3$ 组相对面，除去中间配好的 $2$ 组侧面，第一行的“探”与第三行的“学”分别作为上下两个底面，折叠后必然互为相对面。\n③“探”与“学”没有公共边，完全符合相对面特征，所以填“学”。',
    pitfall_summary:
      '不少同学在脑中硬折容易晕向，误把拐角处的“源”或斜对角的“断”当成“探”的对面；先排除同行“相间”配对是最稳妥的方法。',
    core_understanding:
      '正方体的 11 种展开图里，属于“1-4-1”型的有 6 种。中间 4 格围成一圈，上下各 1 格，无论接在哪一列，折好后都是顶面和底面。',
    extension_tip:
      '在同一个展开图中，与写着“溯”字的面相对的是哪个字？（答：第二行隔开“源”字的“诊”字）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '正方体1-4-1展开图：第二行溯对诊、源对断，上下底面探必对学',
    },
    verify: V,
  },
  {
    id: 'q.geo.segments-angle-bisector.4',
    topic_id: 'geo.segments-angle-bisector',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '已知线段 $AB = 18\\text{ cm}$，点 $C$ 是线段 $AB$ 上一点（不与端点重合），点 $M$ 是线段 $AC$ 的中点，点 $N$ 是线段 $BC$ 的中点。当 $AC = 5\\text{ cm}$ 时，线段 $MN$ 的长是多少 $\\text{cm}$？',
    correct_value: '9',
    unit: 'cm',
    input_hint: '直接填写数字',
    solving_tip: '左右两段各取一半，加起来就是整段的一半，即 $MN = \\frac{1}{2}AB$。也可以分别算出两段的长度再相加。',
    explanation:
      '①由 $AB = 18\\text{ cm}$，$AC = 5\\text{ cm}$ 且点 $C$ 在线段 $AB$ 上，得 $BC = AB - AC = 18 - 5 = 13\\text{ cm}$。\n②因为 $M, N$ 分别是 $AC, BC$ 的中点，所以 $MC = \\frac{1}{2}AC = 2.5\\text{ cm}$，$CN = \\frac{1}{2}BC = 6.5\\text{ cm}$。\n③把两段加起来，得到 $MN = MC + CN = 2.5 + 6.5 = 9\\text{ cm}$，恰等于 $\\frac{1}{2}AB = \\frac{1}{2} \\times 18 = 9\\text{ cm}$。',
    pitfall_summary:
      '有些同学看到 $AC = 5\\text{ cm}$ 除以 $2$ 出现小数就慌了神，甚至误算成 $BC - AC$ 的一半；紧扣 $MN = MC + CN$ 绝不会错。',
    core_understanding:
      '把两段的一半相加，就是总长的一半：$MN = \\frac{1}{2}(AC + BC) = \\frac{1}{2}AB$。所以即使不知道 $AC$ 的长度，也能算出两中点之间的距离。',
    extension_tip:
      '若点 $C$ 跑到线段 $AB$ 的延长线上（仍保持 $AB = 18\\text{ cm}$），$M, N$ 仍为 $AC, BC$ 中点，$MN$ 还是 $9\\text{ cm}$ 吗？（答：是的。此时 $MN = MC - NC = \\frac{1}{2}(AC - BC) = \\frac{1}{2}AB = 9\\text{ cm}$）',
    math_check: {
      kind: 'rational_eval',
      expression: '5 / 2 + (18 - 5) / 2',
      expected: '9',
    },
    verify: V,
  },
  {
    id: 'q.geo.segments-angle-bisector.5',
    topic_id: 'geo.segments-angle-bisector',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】小宇在做一道无图几何题时写道：“已知共顶点的两个角 $\\angle AOB = 80^\\circ$，$\\angle BOC = 30^\\circ$，$OM$ 平分 $\\angle AOB$，$ON$ 平分 $\\angle BOC$，则 $\\angle MON$ 的度数一定等于 $\\frac{1}{2}(80^\\circ + 30^\\circ) = 55^\\circ$。”小宇的解答完整且正确，对吗？',
    correct_boolean: false,
    misconception_hint:
      '注意题目没有给图。射线 $OC$ 既可以在 $\\angle AOB$ 的外部（两半角相加得 $55^\\circ$），也可以在 $\\angle AOB$ 的内部（两半角相减得 $25^\\circ$），小宇漏解了。',
    solving_tip: '两个角有共同的顶点，但题目没给图。射线 $OC$ 在 $\\angle AOB$ 外面和里面时，答案可能不同。',
    explanation:
      '①因为 $OM$ 平分 $\\angle AOB$，$ON$ 平分 $\\angle BOC$，所以 $\\angle MOB = \\frac{1}{2} \\times 80^\\circ = 40^\\circ$，$\\angle BON = \\frac{1}{2} \\times 30^\\circ = 15^\\circ$。\n②如果射线 $OC$ 在 $\\angle AOB$ 外部，那么 $\\angle MON = \\angle MOB + \\angle BON = 40^\\circ + 15^\\circ = 55^\\circ$。\n③如果射线 $OC$ 在 $\\angle AOB$ 内部，那么 $\\angle MON = \\angle MOB - \\angle BON = 40^\\circ - 15^\\circ = 25^\\circ$。\n④小宇断言“一定等于 $55^\\circ$”漏掉了 $25^\\circ$ 这一解，故判断为错误（False）。',
    pitfall_summary:
      '做双角平分线题最怕“脑补唯一图形”，忘记无图时小角既可以贴在大角外侧，也可以叠在大角内部，导致双解漏一解。',
    core_understanding:
      '两条角平分线的夹角怎么算？两个角挨在一起就把度数相加再除以二，得到 $\\frac{1}{2}(\\alpha + \\beta)$；一个角在另一个角里就用差的一半 $\\frac{1}{2}|\\alpha - \\beta|$。',
    extension_tip:
      '若把题中的 $\\angle AOB = 80^\\circ$ 改成任意度数 $\\alpha$（$\\alpha > 30^\\circ$），射线 $OC$ 在 $\\angle AOB$ 内部时 $\\angle MON$ 与 $\\alpha$ 有关吗？（答：有关，$\\angle MON = \\frac{1}{2}(\\alpha - 30^\\circ)$；但若求 $\\angle AOC$ 与 $\\angle BOC$ 的双平分线夹角才恒为 $\\frac{1}{2}\\alpha$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '无图共顶点双角平分线双解：40°+15°=55°或40°-15°=25°，单一55°漏解故为false',
    },
    verify: V,
  },
  {
    id: 'q.geo.segments-angle-bisector.6',
    topic_id: 'geo.segments-angle-bisector',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '关于七年级《几何图形初步》中的线段、距离与角平分线性质，下列说法**正确**的有（ ）。',
    options: [
      {
        key: 'A',
        label: '平面内若点 $M$ 满足 $MA = MB$，则点 $M$ 一定是线段 $AB$ 的中点',
        misconception: '忽略了点 $M$ 必须在线段 $AB$ 上这一前提；例如等腰三角形顶点到两底角顶点距离相等，但并不在底边上',
      },
      {
        key: 'B',
        label: '互为邻补角的两个角的平分线互相垂直（两条平分线的夹角恒为 $90^\\circ$）',
      },
      {
        key: 'C',
        label: '将角度 $18^\\circ 15\'$ 换算成以度为单位的小数是 $18.15^\\circ$',
        misconception: '误把六十进制的 $15\'$ 当成十进制小数直接拼接，正确换算应为 $18 + 15 \\div 60 = 18.25^\\circ$',
      },
      {
        key: 'D',
        label: '连接两点的线段的长度，叫做这两点间的距离',
      },
    ],
    correct_options: ['B', 'D'],
    misconception_hint:
      '紧扣教材定义：线段中点必须先在“线段上”；“距离”指的是线段的“长度”（数值）而非线段本身；度分秒进率是 $60$。',
    solving_tip: '中点要在线段上，邻补角的平分线所夹的角是 $180^\\circ$ 的一半。换算度分秒要看 $\\div 60$，距离指的是线段的长度。',
    explanation:
      '①A 中，若点 $M$ 不在线段 $AB$ 上（如等腰三角形的顶点到底边两端距离相等，但它不在底边上），虽有 $MA = MB$，但不是线段 $AB$ 的中点，A 错误。\n②B 中，邻补角之和为 $180^\\circ$，两条角平分线的夹角是邻补角之和的一半，即 $\\frac{1}{2} \\times 180^\\circ = 90^\\circ$，即互相垂直，B 正确。\n③C 中，$15\' = (15 \\div 60)^\\circ = 0.25^\\circ$，所以 $18^\\circ 15\' = 18.25^\\circ \\neq 18.15^\\circ$，C 错误。\n④D 中，教材严格区分图形与数量，“连接两点的线段的长度”才是两点间的距离，D 正确。所以选 B、D。',
    pitfall_summary:
      'A 项中，仅凭 $MA = MB \\Rightarrow$ 还不能判断是中点。说两点间的距离时，也别漏掉“连接两点的线段的长度”里的“长度”。',
    core_understanding:
      '点 $M$ 是线段 $AB$ 的中点，要同时满足两件事：点 $M$ 在线段 $AB$ 上，并且 $MA = MB$。也可以写成 $MA + MB = AB$ 且 $MA = MB$。',
    extension_tip:
      '为什么说“连接两点的线段叫做两点间的距离”是错的？（答：因为“线段”是一个几何图形，而“距离”是一个非负数值，必须加上“的长度”三个字）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'A缺共线前提错，B邻补角平分线夹角180°/2=90°对，C应为18.25°错，D教材距离定义对',
    },
    verify: V,
  },
  {
    id: 'q.geo.segments-angle-bisector.7',
    topic_id: 'geo.segments-angle-bisector',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '已知线段 $AB$ 上顺次有两点 $C, D$，满足 $AC : CD : DB = 2 : 3 : 4$，点 $M$ 是 $AC$ 的中点，点 $N$ 是 $DB$ 的中点。若 $MN = 24\\text{ cm}$，请将用方程思想求线段 $AB$ 总长度的规范步骤按先后顺序排列：',
    items: [
      {
        id: 's1',
        label: '叠加表达中间段并列方程：由 $MN = MC + CD + DN = x + 3x + 2x = 6x$，列方程 $6x = 24$，解得 $x = 4$',
      },
      {
        id: 's2',
        label: '按连比设参量：设 $AC = 2x\\text{ cm}$，$CD = 3x\\text{ cm}$，$DB = 4x\\text{ cm}$，则总长 $AB = 9x\\text{ cm}$',
      },
      {
        id: 's3',
        label: '回代参量求目标总长：$AB = 9x = 9 \\times 4 = 36\\text{ cm}$',
      },
      {
        id: 's4',
        label: '利用中点性质折半表示：因 $M, N$ 分别为 $AC, DB$ 的中点，故 $MC = \\frac{1}{2}AC = x\\text{ cm}$，$DN = \\frac{1}{2}DB = 2x\\text{ cm}$',
      },
    ],
    correct_order: ['s2', 's4', 's1', 's3'],
    misconception_hint: '几何连比设元法标准流程：先按比例设每一份为 $x$ $\\rightarrow$ 用 $x$ 表示中点半段 $\\rightarrow$ 根据已知长度列方程解出 $x$ $\\rightarrow$ 回代求总长。',
    solving_tip: '题目给了连比 $2 : 3 : 4$。设一份为 $x$，就能把每条线段的长都用含 $x$ 的式子写出来。',
    explanation:
      '①按 s2，见连比 $2:3:4$ 设 $AC = 2x, CD = 3x, DB = 4x$，这样就能写出总长 $AB = 2x + 3x + 4x = 9x$。\n②按 s4，利用 $M, N$ 为两端线段的中点，写出靠近中间的半段 $MC = x$，$DN = 2x$。\n③按 s1，观察图形构成 $MN = MC + CD + DN = x + 3x + 2x = 6x$，结合已知 $MN = 24$ 列一元一次方程 $6x = 24$，解得 $x = 4$。\n④按 s3，将 $x = 4$ 代入 $AB = 9x$ 得 $AB = 36\\text{ cm}$，验算 $MC+CD+DN = 4+12+8 = 24\\text{ cm}$ 和题目给的一样。',
    pitfall_summary:
      '常见错误是不设未知数硬凑算术比例，或者算出 $x = 4$ 后误把 $x$ 当作最终答案忘了回代 $AB = 9x$。',
    core_understanding:
      '题目给了各段的长度比，就设一份为 $x$。把每段的长度都写出来，再用图中相等的长度列方程。',
    extension_tip:
      '本题中若改为已知 $AB = 45\\text{ cm}$，那么 $MN$ 的长度是多少？（答：$9x = 45 \\Rightarrow x = 5$，所以 $MN = 6x = 30\\text{ cm}$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '设份数2x,3x,4x -> 中点半段x,2x -> 6x=24得x=4 -> AB=9x=36，顺序s2->s4->s1->s3',
    },
    verify: V,
  },
  {
    id: 'q.geo.segments-angle-bisector.8',
    topic_id: 'geo.segments-angle-bisector',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】已知 $\\angle AOB = 90^\\circ$，射线 $OC$ 在 $\\angle AOB$ 内部，且 $\\angle BOC = 34^\\circ 46\'$，$OD$ 平分 $\\angle AOC$，求 $\\angle AOD$ 的度数。某同学写出了如下四步推导，请找出他**最早出错**的一步并选出正确订正：',
    steps: [
      {
        id: 'step1',
        label: '第一步：由图可知 $\\angle AOC = \\angle AOB - \\angle BOC = 90^\\circ - 34^\\circ 46\'$。',
      },
      {
        id: 'step2',
        label: '第二步：向 $90^\\circ$ 借 $1^\\circ$ 化作 $100\'$，算得 $\\angle AOC = 89^\\circ 100\' - 34^\\circ 46\' = 55^\\circ 54\'$。',
      },
      {
        id: 'step3',
        label: '第三步：因为 $OD$ 平分 $\\angle AOC$，所以 $\\angle AOD = \\frac{1}{2}\\angle AOC$。',
      },
      {
        id: 'step4',
        label: '第四步：将数值折半得出 $\\angle AOD = \\frac{1}{2} \\times 55^\\circ 54\' = 27^\\circ 57\'$。',
      },
    ],
    error_step_id: 'step2',
    correction_options: [
      {
        key: 'A',
        label: '无需借位，直接用 $90^\\circ - 34^\\circ = 56^\\circ$ 再添上 $46\'$，得 $\\angle AOC = 56^\\circ 46\'$',
        misconception: '漏减了 $46\'$ 反而倒加上 $46\'$，验算 $56^\\circ 46\' + 34^\\circ 46\' = 91^\\circ 32\' \\neq 90^\\circ$',
      },
      {
        key: 'B',
        label: '度分秒为六十进制，借 $1^\\circ$ 应化为 $60\'$，得 $\\angle AOC = 89^\\circ 60\' - 34^\\circ 46\' = 55^\\circ 14\'$（进而 $\\angle AOD = 27^\\circ 37\'$）',
      },
      {
        key: 'C',
        label: '借 $1^\\circ$ 化作 $60\'$ 后度位保持 $90^\\circ$ 不变，得 $\\angle AOC = 90^\\circ 60\' - 34^\\circ 46\' = 56^\\circ 14\'$',
        misconception: '向度位借了 $1^\\circ$ 化作 $60\'$ 后忘记把 $90^\\circ$ 退位减 $1$ 变成 $89^\\circ$，凭空多算了 $1^\\circ$',
      },
      {
        key: 'D',
        label: '先把 $34^\\circ 46\'$ 写成 $34.46^\\circ$，算得 $\\angle AOC = 90^\\circ - 34.46^\\circ = 55.54^\\circ$',
        misconception: '依然把六十进制的 $46\'$ 当作十进制小数 $0.46^\\circ$ 处理，与借 $1^\\circ$ 当 $100\'$ 犯了同源错误',
      },
    ],
    correct_option: 'B',
    misconception_hint: '整度减度分时必须“借 $1^\\circ$ 当 $60\'$”（$90^\\circ = 89^\\circ 60\'$），而且奇数度除以 $2$ 余下的 $1^\\circ$ 也要化为 $60\'$ 并入分位再除以 $2$。',
    solving_tip: '检查进位和借位有没有按 $60$ 算。尤其要看有没有写成 $100\'$，或把分直接写在小数点后面。',
    explanation:
      '①第一步角度和差关系 $\\angle AOC = 90^\\circ - 34^\\circ 46\'$ 正确。\n②第二步开始算错了。角度换算用六十进制（$1^\\circ = 60\'$），$90^\\circ$ 借出 $1^\\circ$ 后必须写成 $89^\\circ 60\'$，该同学误按十进制写成 $89^\\circ 100\'$，导致从第二步起结果全错。\n③正确的差是 $\\angle AOC = 89^\\circ 60\' - 34^\\circ 46\' = 55^\\circ 14\'$，再求一半 $\\angle AOD = 55^\\circ 14\' \\div 2 = (54^\\circ + 74\') \\div 2 = 27^\\circ 37\'$，故错误在 step2，选 B。',
    pitfall_summary:
      '本题暗藏双重60进制考验：一是减法“借 $1^\\circ$ 当 $60\'$”，二是除法中奇数 $55^\\circ \\div 2 = 27^\\circ$ 余 $1^\\circ$，余下的 $1^\\circ$ 必须化为 $60\'$ 加到 $14\'$ 上得 $74\' \\div 2 = 37\'$。',
    core_understanding:
      '十进制满 $10$ 进一，度、分、秒之间满 $60$ 进一。做减法借一时，也要按这个数来换。',
    extension_tip:
      '计算 $180^\\circ - 76^\\circ 35\'$ 等于多少？（答：化为 $179^\\circ 60\' - 76^\\circ 35\' = 103^\\circ 25\'$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'step2误借1°为100′；正确为89°60′-34°46′=55°14′，折半(54°+74′)/2=27°37′',
    },
    verify: V,
  },
  {
    id: 'q.geo.segments-angle-bisector.9',
    topic_id: 'geo.segments-angle-bisector',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将左侧的《几何图形初步》典型情境与右侧对应的正确结论或数值进行一对一配对：',
    left_items: [
      {
        id: 'L1',
        label: '把弯曲的河道改直以缩短轮船航程所依据的基本几何事实',
      },
      {
        id: 'L2',
        label: '将小数角度 $12.3^\\circ$ 换算为“度、分”形式的结果',
      },
      {
        id: 'L3',
        label: '已知 $\\angle AOB = 100^\\circ$，射线 $OC$ 在其内部，$OM, ON$ 分别平分 $\\angle AOC, \\angle BOC$，则 $\\angle MON$ 的度数',
      },
      {
        id: 'L4',
        label: '正方体展开图中同一行连续排列三个正方形时，左右两头正方形折叠后的关系',
      },
    ],
    right_options: [
      { id: 'R1', label: '$50^\\circ$' },
      { id: 'R2', label: '互为相对面（同行相间是对面）' },
      { id: 'R3', label: '两点之间，线段最短' },
      { id: 'R4', label: '$12^\\circ 30\'$' },
      { id: 'R5', label: '$12^\\circ 18\'$' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R3' },
      { left_id: 'L2', right_id: 'R5' },
      { left_id: 'L3', right_id: 'R1' },
      { left_id: 'L4', right_id: 'R2' },
    ],
    misconception_hint: '特别警惕干扰项 $12^\\circ 30\'$：$0.3^\\circ$ 化为分要乘以 $60$（$0.3 \\times 60\' = 18\'$），而 $12^\\circ 30\'$ 其实是 $12.5^\\circ$。',
    solving_tip: '先用线段的性质和展开图找出 L1、L4。再乘 $60$ 算出 $0.3^\\circ = 18\'$，最后把两个角各取一半，算出 $50^\\circ$。',
    explanation:
      '①L1 中，河道改直缩短路程直接对应基本事实“两点之间，线段最短”（R3）。\n②L2 中，$0.3^\\circ = (0.3 \\times 60)\' = 18\'$，所以 $12.3^\\circ = 12^\\circ 18\'$（R5），排除了十进制错觉干扰项 R4（$12^\\circ 30\' = 12.5^\\circ$）。\n③L3 中，射线 $OC$ 在 $\\angle AOB$ 内部，把平分后得到的两个小角加起来，得到 $\\angle MON = \\frac{1}{2}\\angle AOC + \\frac{1}{2}\\angle BOC = \\frac{1}{2}\\angle AOB = 50^\\circ$（R1）。\n④L4 中，同行连续三格首尾两格中间恰隔一格，由“相间是对面”知折叠后互为相对面（R2）。',
    pitfall_summary:
      '学生最容易在 L2 上误连 $12^\\circ 30\'$，记住 $0.5^\\circ$ 才是 $30\'$（半度即半小时的30分钟），$0.3^\\circ$ 一定比 $30\'$ 小得多。',
    core_understanding:
      '把 $1^\\circ = 60\'$ 和熟悉的 $1\\text{ 小时} = 60\\text{ 分钟}$ 比一比，例如 $0.5\\text{ 小时} = 30\\text{ 分钟}$，$0.3\\text{ 小时} = 18\\text{ 分钟}$，就知道换算时该乘还是除。',
    extension_tip:
      '在 L3 中若把 $\\angle AOB = 100^\\circ$ 换成 $\\angle AOB = 74^\\circ$，其余条件不变，$\\angle MON$ 是多少度？（答：$\\frac{1}{2} \\times 74^\\circ = 37^\\circ$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'L1->R3公理，L2->R5(0.3*60=18′)，L3->R1(100°/2=50°)，L4->R2相间是对面',
    },
    verify: V,
  },
  {
    id: 'q.geo.segments-angle-bisector.10',
    topic_id: 'geo.segments-angle-bisector',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt: '从点 $O$ 看，灯塔 $A$ 在北偏东 $35^\\circ$ 方向，小岛 $B$ 在南偏东 $25^\\circ$ 方向。$\\angle AOB$ 是多少度？',
    correct_value: '120',
    unit: '°',
    input_hint: '直接填写数字，不用写度的符号',
    solving_tip: '先画出南北方向线。北偏东 $35^\\circ$ 从正北向东转，南偏东 $25^\\circ$ 从正南向东转。',
    explanation:
      '①正北方向和正南方向组成一个平角，是 $180^\\circ$。\n②$OA$ 从正北向东偏了 $35^\\circ$，$OB$ 从正南向东偏了 $25^\\circ$，两条射线都在东边。\n③所以 $\\angle AOB = 180^\\circ - 35^\\circ - 25^\\circ = 120^\\circ$。',
    pitfall_summary: '把南偏东 $25^\\circ$ 当成从正东量起，或者直接把两个角相加写成 $60^\\circ$。方位角都从正北或正南量起。',
    core_understanding: '方位角用北偏东、南偏西这样的说法表示，度数从正北或正南方向量起。画出十字方向线，再用平角和直角求角。',
    extension_tip: '如果小岛 $B$ 改在北偏西 $40^\\circ$ 方向，$\\angle AOB$ 是多少度？（答：两条射线在正北两侧，$35^\\circ + 40^\\circ = 75^\\circ$）',
    math_check: {
      kind: 'rational_eval',
      expression: '180 - 35 - 25',
      expected: '120',
    },
    verify: { status: 'unverified', notes: '2026-12-16 覆盖补题草稿：已通过程序检查，等待盲解核验后再进入正式诊断' },
  },

  // ==================== Topic 2: geo.symmetry-perp-bisector (9 questions, 8 types) ====================
  {
    id: 'q.geo.symmetry-perp-bisector.1',
    topic_id: 'geo.symmetry-perp-bisector',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '在平面直角坐标系中，已知点 $A(m - 1, 4)$ 与点 $B(3, n + 2)$ 关于 $x$ 轴对称，则 $m + n$ 的值为（ ）。',
    options: [
      {
        key: 'A',
        label: '$6$',
        math_value: '6',
        misconception: '忘记关于 $x$ 轴对称时纵坐标要变相反数，错列 $n + 2 = 4$ 算出 $n = 2, m + n = 6$',
      },
      {
        key: 'B',
        label: '$0$',
        math_value: '0',
        misconception: '把 $x$ 轴对称与 $y$ 轴对称记反，错按横坐标变号、纵坐标不变列 $m - 1 = -3, n + 2 = 4$',
      },
      {
        key: 'C',
        label: '$-8$',
        math_value: '-8',
        misconception: '误以为关于 $x$ 轴对称时横、纵坐标都要变相反数，错列 $m - 1 = -3$ 且 $n + 2 = -4$',
      },
      {
        key: 'D',
        label: '$-2$',
        math_value: '-2',
      },
    ],
    correct_option: 'D',
    solving_tip: '关于 $x$ 轴对称的两点，横坐标相等，纵坐标互为相反数。用这两个关系列方程。',
    explanation:
      '①关于 $x$ 轴对称的两点，横坐标相等（$x$ 不变），纵坐标互为相反数（$y$ 变号）。\n②由横坐标相等得 $m - 1 = 3$，解得 $m = 4$；由纵坐标互为相反数得 $n + 2 = -4$，解得 $n = -6$。\n③代入求得 $m + n = 4 + (-6) = -2$。\n④点 $A(3, 4)$ 与点 $B(3, -4)$ 恰关于 $x$ 轴上下对称，所以选 D。',
    pitfall_summary:
      '记不清哪个坐标变号，就画出坐标轴，标出点 $(3, 4)$。沿 $x$ 轴向下翻折，看看它是不是落在 $(3, -4)$。',
    core_understanding:
      '对称轴垂直平分两个不同的对应点之间的线段。$x$ 轴是水平的，所以连线竖直，横坐标相同。两点到 $x$ 轴一样远，纵坐标互为相反数。',
    extension_tip:
      '若本题改为点 $A(m - 1, 4)$ 与点 $B(3, n + 2)$ 关于 $y$ 轴对称，则 $m + n$ 等于多少？（答：关于 $y$ 轴对称 $y$ 不变、$x$ 变号，所以 $m - 1 = -3 \\Rightarrow m = -2$，$n + 2 = 4 \\Rightarrow n = 2$，得 $m + n = 0$）',
    math_check: {
      kind: 'rational_eval',
      expression: '(3 + 1) + (-4 - 2)',
      expected: '-2',
    },
    verify: V,
  },
  {
    id: 'q.geo.symmetry-perp-bisector.2',
    topic_id: 'geo.symmetry-perp-bisector',
    role: 'confirm',
    question_type: 'numeric_or_fraction',
    prompt:
      '在 $\\triangle ABC$ 中，边 $AB$ 的垂直平分线分别交 $AB, AC$ 于点 $D, E$，连接 $BE$。若 $AC = 13\\text{ cm}$，$BC = 8\\text{ cm}$，则 $\\triangle BEC$ 的周长是多少 $\\text{cm}$？',
    correct_value: '21',
    unit: 'cm',
    input_hint: '直接填写整数',
    solving_tip: '垂直平分线与另一边交于 $E$，所以 $EB = EA$。用相等的线段替换，就能把 $BE + EC$ 合成整条边 $AC$。',
    explanation:
      '①因为点 $E$ 在线段 $AB$ 的垂直平分线上，所以点 $E$ 到线段 $AB$ 两端点的距离相等，即 $EB = EA$。\n②$\\triangle BEC$ 的周长 $= BE + EC + BC = AE + EC + BC$。\n③因为点 $E$ 在边 $AC$ 上，所以 $AE + EC = AC = 13\\text{ cm}$，所以 $\\triangle BEC$ 的周长 $= AC + BC = 13 + 8 = 21\\text{ cm}$。',
    pitfall_summary:
      '不少同学苦苦纠结 $AE$ 和 $EC$ 各自具体是多少厘米而卡壳；其实几何求周长讲究“整体代换”，根本无需单独求出 $AE$ 或 $AB$ 的长。',
    core_understanding:
      '垂直平分线上的点到两端一样远，所以 $EB = EA$。把 $EB$ 换成与它相等的那一段，就能拼成整条边 $AC$。',
    extension_tip:
      '逆向若已知 $\\triangle BEC$ 的周长为 $21\\text{ cm}$，$AC = 13\\text{ cm}$，$AD = 5\\text{ cm}$（$D$ 为垂足中点），则 $\\triangle ABC$ 的周长是多少？（答：$BC = 21 - 13 = 8\\text{ cm}$，$AB = 2AD = 10\\text{ cm}$，总周长为 $13 + 8 + 10 = 31\\text{ cm}$）',
    math_check: {
      kind: 'rational_eval',
      expression: '13 + 8',
      expected: '21',
    },
    verify: V,
  },
  {
    id: 'q.geo.symmetry-perp-bisector.3',
    topic_id: 'geo.symmetry-perp-bisector',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '在 $\\triangle ABC$ 中，$AD$ 是 $\\angle BAC$ 的平分线（点 $D$ 在边 $BC$ 上），过点 $D$ 分别作 $DE \\perp AB$ 于点 $E$，$DF \\perp AC$ 于点 $F$。已知 $AB = 9\\text{ cm}$，$AC = 7\\text{ cm}$，且 $\\triangle ABC$ 的面积为 $24\\text{ cm}^2$，则点 $D$ 到边 $AB$ 的距离 $DE$ 是多少 $\\text{cm}$？',
    correct_value: '3',
    unit: 'cm',
    input_hint: '直接填写数字',
    solving_tip: '由 $DE = DF$ 可知两条高相等，设它们都是 $h$。沿角平分线把大三角形分成两个小三角形，把它们的面积加起来。',
    explanation:
      '①因为 $AD$ 平分 $\\angle BAC$，且 $DE \\perp AB$，$DF \\perp AC$，所以 $DE = DF$。\n②将 $\\triangle ABC$ 沿 $AD$ 拆分为 $\\triangle ABD$ 与 $\\triangle ACD$，则 $S_{\\triangle ABC} = S_{\\triangle ABD} + S_{\\triangle ACD} = \\frac{1}{2} \\cdot AB \\cdot DE + \\frac{1}{2} \\cdot AC \\cdot DF$。\n③因 $DF = DE$，得 $\\frac{1}{2} \\times (9 + 7) \\times DE = 24$，即 $8 \\cdot DE = 24$，解得 $DE = 3\\text{ cm}$。\n④代回原式，得到 $\\frac{1}{2}\\times 9\\times 3 + \\frac{1}{2}\\times 7\\times 3 = 13.5 + 10.5 = 24\\text{ cm}^2$，正确。',
    pitfall_summary:
      '计算三角形面积时最容易漏乘 $\\frac{1}{2}$，把 $(9 + 7) \\times DE = 24$ 错算成 $DE = 1.5\\text{ cm}$；列式时要先把 $\\frac{1}{2}$ 写在最前面。',
    core_understanding:
      '角平分线上的点到两边的距离相等，可以用这个关系算面积。反过来，利用等高三角形的面积比等于底边之比，还能得到 $S_{\\triangle ABD} : S_{\\triangle ACD} = AB : AC = 9 : 7$。',
    extension_tip:
      '在本题条件下，$\\triangle ABD$ 与 $\\triangle ACD$ 的面积之比是多少？（答：因为它们的高 $DE = DF$ 相等，所以面积比等于底边之比 $AB : AC = 9 : 7$）',
    math_check: {
      kind: 'rational_eval',
      expression: '24 * 2 / (9 + 7)',
      expected: '3',
    },
    verify: V,
  },
  {
    id: 'q.geo.symmetry-perp-bisector.4',
    topic_id: 'geo.symmetry-perp-bisector',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '在平面直角坐标系中求解“将军饮马”问题：已知定点 $A(3, -5)$ 与定点 $B(1, 2)$，要在 $y$ 轴上找一动点 $P$ 使 $PA + PB$ 最小，第一步需作出点 $A(3, -5)$ 关于 $y$ 轴（动点所在直线）的对称点 $A\'$，则点 $A\'$ 的坐标是______。（请按标准坐标格式填写，如 `(1, 2)`）',
    accepted_answers: ['(-3, -5)', '(-3,-5)', '（-3，-5）', '（-3, -5）'],
    placeholder: '请填写带括号的坐标，如 (-1, 2)',
    misconception_hint:
      '动点 $P$ 在 $y$ 轴上运动，对称轴就是 $y$ 轴。按“关于 $y$ 轴对称 $y$ 不变、$x$ 变相反数”，纵坐标 $-5$ 不变，横坐标 $3$ 变为 $-3$。',
    solving_tip: '动点在哪条直线上，就用哪条直线作对称轴。这里动点在 $y$ 轴上，所以要找点 $A$ 关于 $y$ 轴的对称点。',
    explanation:
      '①因为动点 $P$ 在 $y$ 轴上运动，要将折线 $PA + PB$ 化折为直，必须以动点所在直线——即 $y$ 轴为对称轴作其中一个定点的对称点。\n②点 $A(3, -5)$ 关于 $y$ 轴对称，“关于 $y$ 轴对称 $y$ 不变，$x$ 变相反数”。\n③横坐标由 $3$ 变为 $-3$，纵坐标保持 $-5$ 不变，因此对称点 $A\'$ 的坐标为 $(-3, -5)$。',
    pitfall_summary:
      '常见两个错误：一是忘记带括号只写 `-3, -5` 不成坐标；二是把横纵坐标同时变号错写成 `(-3, 5)` 或关于 $x$ 轴对称写成 `(3, 5)`。',
    core_understanding:
      '先写出对称点的坐标，再连接 $A\'B$。这条线段与对称轴的交点就是要找的位置。',
    extension_tip:
      '如果把动点 $P$ 改为在 $x$ 轴上运动，点 $A(3, -5)$ 应该关于哪条轴作对称？对称点坐标变成多少？（答：关于 $x$ 轴作对称，坐标为 $(3, 5)$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '点A(3,-5)关于y轴对称：y=-5不变，x=3变相反数-3，得(-3,-5)',
    },
    verify: V,
  },
  {
    id: 'q.geo.symmetry-perp-bisector.5',
    topic_id: 'geo.symmetry-perp-bisector',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '关于轴对称图形、线段垂直平分线及角平分线的性质与判定，下列说法**正确**的有（ ）。',
    options: [
      {
        key: 'A',
        label: '等边三角形、长方形（矩形）和圆都是轴对称图形，其中圆有无数条对称轴',
      },
      {
        key: 'B',
        label: '一般的平行四边形沿对角线对折后两边能完全重合，因此一般平行四边形也是轴对称图形',
        misconception: '典型视觉错觉。拿一张平行四边形纸片沿对角线实际对折就会发现两个三角形顶点错开并不重合，一般平行四边形不是轴对称图形',
      },
      {
        key: 'C',
        label: '到三角形三个顶点距离相等的点，是这个三角形三条边垂直平分线的交点',
      },
      {
        key: 'D',
        label: '到三角形三条边所在直线垂直距离相等的点，也是这个三角形三条边垂直平分线的交点',
        misconception: '张冠李戴了两条定理。三角形内部到三边距离相等的点是三条角平分线的交点（内心），而不是垂直平分线的交点；把三角形外部也算上，到三边所在直线距离相等的点一共有 $4$ 个，但它们都不是三边垂直平分线的交点',
      },
    ],
    correct_options: ['A', 'C'],
    misconception_hint:
      '牢记两大区分：①一般平行四边形不是轴对称图形（矩形、菱形、正方形才是）；②到“顶点”等距找垂直平分线，到“边”等距找角平分线。',
    solving_tip: '想想一般的平行四边形能不能对折后完全重合。再看交点到三个顶点的距离相等，还是到三条边的距离相等。',
    explanation:
      '①A 中，等边三角形有 $3$ 条对称轴，矩形有 $2$ 条对称轴，圆经过圆心的任意直线都是对称轴（无数条），A 正确。\n②B 中，一般平行四边形对角线分出的两个三角形虽全等，但沿对角线翻折后两边斜率不同无法重合，故不是轴对称图形，B 错误。\n③C 中，由垂直平分线判定定理，$PA = PB$ 且 $PB = PC$ 则点 $P$ 同时在三边垂直平分线上，C 正确。\n④D 中，在角的内部到角两边距离相等的点在角平分线上，所以三角形内部到三边距离相等的点是三条角平分线的交点（内心）；在三角形外部还有 $3$ 个这样的点（旁心）。这些点一般都不是三边垂直平分线的交点（只有等边三角形的内心恰好与外心重合，不能当作一般结论），D 错误。所以选 A、C。',
    pitfall_summary:
      '一般平行四边形沿对角线分成两个全等三角形，但沿对角线对折，两个三角形不一定重合。全等不等于关于这条线对称。',
    core_understanding:
      'C 中，三边垂直平分线交于外心，到三个顶点一样远，是外接圆的圆心。D 中，三条角平分线交于内心，到三边一样远，是内切圆的圆心。',
    extension_tip:
      '让孩子剪一个邻边不等的普通平行四边形纸片折一折，问它有几条对称轴？（答：$0$ 条，亲手折一次终身不会再错选）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'A正确；B一般平行四边形非轴对称图形；C三边垂直平分线交点到三顶点等距正确；D应为角平分线交点',
    },
    verify: V,
  },
  {
    id: 'q.geo.symmetry-perp-bisector.6',
    topic_id: 'geo.symmetry-perp-bisector',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】如果两个图形关于某条直线成轴对称，那么对称轴一定是任意一对对应点所连线段的垂直平分线；同时，在角的内部到角的两边垂直距离相等的点，一定在这个角的平分线上。这一说法正确吗？',
    correct_boolean: true,
    misconception_hint:
      '这两句话正是人教版八年级教材中“轴对称基本性质”与“角平分线判定定理”的原汁原味表述，前提条件（对应点连线、角的内部、垂直距离）仔细无误。',
    solving_tip: '前半句要看对称轴是不是垂直平分每对不同对应点的连线。后半句要看点是否在角的内部，量的是不是垂直距离。',
    explanation:
      '①把两个成轴对称的图形沿对称轴对折，对应点就会重合。所以折痕垂直平分每对不同的对应点之间的线段，前半句正确。\n②设点 $P$ 在 $\\angle AOB$ 内部，$PD \\perp OA$ 于 $D$，$PE \\perp OB$ 于 $E$ 且 $PD = PE$，连接 $OP$，在 $\\text{Rt}\\triangle PDO$ 和 $\\text{Rt}\\triangle PEO$ 中由 $\\text{HL}$（斜边 $OP = OP$，直角边 $PD = PE$）可证全等，得 $\\angle POD = \\angle POE$，即点 $P$ 必在角平分线上，后半句也正确。因此判断为正确（True）。',
    pitfall_summary:
      '做判断题不能看到长句子就怀疑有诈；要学会抓定理的限定词——本题明确写了“角的内部”与“垂直距离”，没有任何漏洞。',
    core_understanding:
      '这些结论都可以用全等三角形来证明。轴对称和垂直平分线用 $\\text{SAS}$，角平分线的性质用 $\\text{AAS}$，判定角平分线可以用直角三角形的 $\\text{HL}$。',
    extension_tip:
      '在角平分线判定定理中，如果去掉“在角的内部”这五个字，平面内到角两边所在直线垂直距离相等的点都在这个角的平分线上吗？（答：不在，还可能在它的邻补角的平分线上）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '轴对称基本性质与角平分线判定定理（含角的内部、垂直距离完整条件）均为真命题',
    },
    verify: V,
  },
  {
    id: 'q.geo.symmetry-perp-bisector.7',
    topic_id: 'geo.symmetry-perp-bisector',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '【将军饮马最值证明】已知定直线 $l$ 同侧有两定点 $A, B$，求作直线 $l$ 上一点 $P$ 使 $PA + PB$ 最小，并证明直线上任意异于 $P$ 的另一点 $P\'$ 均满足 $P\'A + P\'B > PA + PB$。请将作图与几何证明步骤按正确逻辑顺序排列：',
    items: [
      {
        id: 's1',
        label: '连线定交点：连接 $A\'B$ 交直线 $l$ 于点 $P$（即为所求最优点），并在直线 $l$ 上任取异于点 $P$ 的另一点 $P\'$，连接 $P\'A, P\'B, P\'A\'$',
      },
      {
        id: 's2',
        label: '比较得最值：在 $\\triangle A\'P\'B$ 中由“两点之间，线段最短”（两边之和大于第三边）得 $P\'A\' + P\'B > A\'B$，即 $P\'A + P\'B > PA + PB$',
      },
      {
        id: 's3',
        label: '作对称点：过点 $A$ 作定直线 $l$ 的垂线并倍长垂线段，作出点 $A$ 关于直线 $l$ 的对称点 $A\'$（使直线 $l$ 垂直平分 $AA\'$）',
      },
      {
        id: 's4',
        label: '等量化折为直：由线段垂直平分线性质得 $PA = PA\'$ 且 $P\'A = P\'A\'$，故 $PA + PB = PA\' + PB = A\'B$，$P\'A + P\'B = P\'A\' + P\'B$',
      },
    ],
    correct_order: ['s3', 's1', 's4', 's2'],
    misconception_hint: '先作对称点 $\\rightarrow$ 连线找交点，再另取一点作比较 $\\rightarrow$ 用垂直平分线的性质换成相等的线段 $\\rightarrow$ 用三角形两边之和大于第三边，说明为什么这样走最短。',
    solving_tip: '先作对称点（s3） $\\rightarrow$ 连线找交点（s1） $\\rightarrow$ 换成相等的线段（s4） $\\rightarrow$ 比较长短（s2）。',
    explanation:
      '①按 s3，先作点 $A$ 关于直线 $l$ 的对称点 $A\'$。这条直线就是两点连线的垂直平分线。\n②按 s1，连接 $A\'B$，它和直线 $l$ 的交点是 $P$。再在直线上另取一个不同于 $P$ 的点 $P\'$，用来比较。\n③按 s4，因为 $l$ 垂直平分 $AA\'$，所以 $PA = PA\'$、$P\'A = P\'A\'$。这样就能把原来两段路中的一段换成一样长的另一段。\n④按 s2，在 $\\triangle A\'P\'B$ 中，两边之和大于第三边，所以 $P\'A\' + P\'B > A\'B = PA + PB$。这就说明走直线最短。',
    pitfall_summary:
      '很多学生只背了“作对称连起来最短”，遇到解答题让证明“为什么这个交点比其他点都短”就无从下笔，关键是任取另一点 $P\'$ 构造 $\\triangle A\'P\'B$。',
    core_understanding:
      '先借助轴对称，把一段路换成和它一样长的另一段。再用“两点之间线段最短”，就能看出交点为什么是最合适的位置。',
    extension_tip:
      '如果点 $A$ 和点 $B$ 本来就在直线 $l$ 的两侧（异侧），求直线 $l$ 上动点 $P$ 使 $PA + PB$ 最小还需要作对称点吗？（答：不需要。异侧两点直接连接 $AB$，与直线 $l$ 的交点就是使 $PA + PB = AB$ 最小的点 $P$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '将军饮马作图与证明严格顺序：作对称点s3 -> 连A′B定P并取P′ s1 -> 垂直平分线代换s4 -> 三边关系比大小s2',
    },
    verify: V,
  },
  {
    id: 'q.geo.symmetry-perp-bisector.8',
    topic_id: 'geo.symmetry-perp-bisector',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】在 $\\triangle ABC$ 中，$AD$ 平分 $\\angle BAC$，点 $E$ 在边 $AB$ 上（$DE$ 与 $AB$ 不垂直），$DE = 5\\text{ cm}$；过点 $D$ 作 $DF \\perp AC$ 于点 $F$，测得 $DF = 4\\text{ cm}$。已知 $AB = 10\\text{ cm}$，求 $\\triangle ABD$ 的面积。某同学书写了如下四步解答，请找出**最早出错**的一步并选出正确订正：',
    steps: [
      {
        id: 'step1',
        label: '第一步：审题确认点 $D$ 在 $\\angle BAC$ 的平分线 $AD$ 上，且已知 $DF \\perp AC$，$DF = 4\\text{ cm}$。',
      },
      {
        id: 'step2',
        label: '第二步：由角平分线性质知点 $D$ 到角两边距离相等，直接取 $DE = 5\\text{ cm}$ 作为 $\\triangle ABD$ 底边 $AB$ 上的高。',
      },
      {
        id: 'step3',
        label: '第三步：写出三角形面积公式 $S_{\\triangle ABD} = \\frac{1}{2} \\times AB \\times \\text{高}$。',
      },
      {
        id: 'step4',
        label: '第四步：代入数值计算得出 $S_{\\triangle ABD} = \\frac{1}{2} \\times 10 \\times 5 = 25\\text{ cm}^2$。',
      },
    ],
    error_step_id: 'step2',
    correction_options: [
      {
        key: 'A',
        label: '过点 $D$ 作 $DH \\perp AB$ 于点 $H$，由角平分线性质及 $DF \\perp AC$ 得底边 $AB$ 上的高 $DH = DF = 4\\text{ cm}$（最终面积为 $20\\text{ cm}^2$）',
      },
      {
        key: 'B',
        label: '应取斜线段 $DE = 5\\text{ cm}$ 与垂线段 $DF = 4\\text{ cm}$ 的平均值 $4.5\\text{ cm}$ 作为底边 $AB$ 上的高',
        misconception: '斜线段不是点到直线的距离，把斜线段与垂线段取平均值没有任何几何定理依据',
      },
      {
        key: 'C',
        label: '因为 $DE$ 与 $AB$ 不垂直，所以底边 $AB$ 上的高应取斜线段 $DE$ 的一半即 $2.5\\text{ cm}$',
        misconception: '在没有特殊角和直角三角形依据的情况下凭空将斜线段折半当高，忽略了过点 $D$ 作 $DH \\perp AB$ 后由角平分线性质可直接得高 $DH = DF = 4\\text{ cm}$',
      },
      {
        key: 'D',
        label: '题干未给出边 $AB$ 上的垂线段，缺少条件无法求出 $\\triangle ABD$ 的面积',
        misconception: '忽略了几何辅助线基本功——过角平分线上点 $D$ 向边 $AB$ 补作垂线即可由 $DF = 4\\text{ cm}$ 直接导出高',
      },
    ],
    correct_option: 'A',
    misconception_hint: '$DE$ 和 $AB$ 不垂直，$DE = 5\\text{ cm}$ 是斜线段的长，不能当高。作 $DH \\perp AB$，再用角平分线的性质，得到 $DH = DF = 4\\text{ cm}$。',
    solving_tip: '先看有没有垂直（$90^\\circ$）符号。$DE$ 和 $AB$ 不垂直，$DE$ 就不能当作距离，要另画垂线。',
    explanation:
      '①第一步写出的条件没错。第二步里，和 $AB$ 不垂直的 $DE = 5\\text{ cm}$ 不能当作点 $D$ 到 $AB$ 的距离。高一定要和底垂直，所以最早出错的是 step2。\n②过点 $D$ 作 $DH \\perp AB$ 于点 $H$。因为 $AD$ 平分 $\\angle BAC$，又有 $DH \\perp AB$、$DF \\perp AC$，所以 $DH = DF = 4\\text{ cm}$。\n③三角形的面积是 $S_{\\triangle ABD} = \\frac{1}{2} \\times AB \\times DH = \\frac{1}{2} \\times 10 \\times 4 = 20\\text{ cm}^2$，选 A。',
    pitfall_summary:
      '命题人最爱在角平分线的一侧画垂线（$DF = 4$）、另一侧故意画一条更长的斜线（$DE = 5$）做诱饵；记住“无垂直，不相等，自己补垂线”。',
    core_understanding:
      '垂线段最短公理也从侧面印证了题设数据的合理性：点 $D$ 到直线 $AB$ 的垂线段 $DH = 4\\text{ cm}$ 严格小于斜线段 $DE = 5\\text{ cm}$。',
    extension_tip:
      '若在题中再补充已知 $AC = 8\\text{ cm}$，那么整个 $\\triangle ABC$ 的总面积是多少？（答：$S_{\\triangle ACD} = \\frac{1}{2} \\times 8 \\times 4 = 16\\text{ cm}^2$，总面积为 $20 + 16 = 36\\text{ cm}^2$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'step2误将非垂直斜线段DE=5当高；应作DH⊥AB得高DH=DF=4，面积10*4/2=20',
    },
    verify: V,
  },
  {
    id: 'q.geo.symmetry-perp-bisector.9',
    topic_id: 'geo.symmetry-perp-bisector',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将左侧的八年级轴对称、坐标变换与最值条件同右侧对应的正确结果进行一对一配对：',
    left_items: [
      {
        id: 'L1',
        label: '平面直角坐标系中，点 $M(4, -3)$ 关于 $x$ 轴对称的点的坐标',
      },
      {
        id: 'L2',
        label: '平面直角坐标系中，点 $M(4, -3)$ 关于 $y$ 轴对称的点的坐标',
      },
      {
        id: 'L3',
        label: '直线 $l$ 同侧两点 $A, B$，点 $A$ 关于 $l$ 的对称点为 $A\'$，已知 $AB = 6, A\'B = 10$，动点 $P$ 在 $l$ 上时 $PA + PB$ 的最小值',
      },
      {
        id: 'L4',
        label: '线段 $AB$ 的垂直平分线经过点 $E$，若 $EA = 5$，则线段 $EB$ 的长度',
      },
    ],
    right_options: [
      { id: 'R1', label: '$10$' },
      { id: 'R2', label: '$5$' },
      { id: 'R3', label: '$(4, 3)$' },
      { id: 'R4', label: '$(-4, 3)$' },
      { id: 'R5', label: '$(-4, -3)$' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R3' },
      { left_id: 'L2', right_id: 'R5' },
      { left_id: 'L3', right_id: 'R1' },
      { left_id: 'L4', right_id: 'R2' },
    ],
    misconception_hint: '注意干扰项 $(-4, 3)$ 是横纵坐标全都变号的结果（关于原点中心对称），既不是关于 $x$ 轴对称也不是关于 $y$ 轴对称。',
    solving_tip: 'L1、L2 先看哪一个坐标不变。L3 求最短距离要看经过对称点的连线 $A\'B$，不是同侧两点的连线 $AB$。L4 用垂直平分线的性质可得 $EB = EA$。',
    explanation:
      '①L1 中，点 $M(4, -3)$ 关于 $x$ 轴对称，横坐标 $4$ 不变，纵坐标 $-3$ 变相反数 $3$，得 $(4, 3)$（R3）。\n②L2 中，点 $M(4, -3)$ 关于 $y$ 轴对称，纵坐标 $-3$ 不变，横坐标 $4$ 变相反数 $-4$，得 $(-4, -3)$（R5），排除了双变号干扰项 R4 $(-4, 3)$。\n③L3 中，用对称的办法可得 $PA + PB = PA\' + PB \\ge A\'B = 10$，故最小值为 $10$（R1），而非同侧直接距离 $AB = 6$。\n④L4 中，点 $E$ 在线段 $AB$ 的垂直平分线上，到两端点距离相等，所以 $EB = EA = 5$（R2）。',
    pitfall_summary:
      '在将军饮马题（L3）中，不要被题目故意给出的同侧线段 $AB = 6$ 迷惑——同侧两点连线不经过直线 $l$，化折为直靠的是对称点连线 $A\'B = 10$。',
    core_understanding:
      '关于坐标轴对称时，只把另一个坐标换成相反数。$(-4, 3)$ 是两个坐标都变号，表示关于原点对称。求最短路和用垂直平分线换线段，都要找出相等的长度。',
    extension_tip:
      '如果把点 $M(4, -3)$ 先关于 $x$ 轴对称，再把所得的点关于 $y$ 轴对称，最终落在哪个坐标？（答：先得 $(4, 3)$，再得 $(-4, 3)$，恰为干扰项 R4）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'L1->R3(x不变y变号)，L2->R5(y不变x变号)，L3->R1(将军饮马A′B=10)，L4->R2(垂直平分线EB=EA=5)',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'math-mid78-geo-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
