import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'confirmed',
  reviewer: 'RootTrace 课程扩充教研组（逐题确认）',
  date: '2026-12-08',
};

const TOPICS: Topic[] = [
  {
    id: 'geo.trapezoid-circle-area',
    subject: 'math',
    name: '梯形与组合图形面积、圆的周长和面积',
    grade: 6,
    stage: '小学',
    module: 'geometry',
    standard:
      '探索并掌握梯形面积公式，认识公顷和平方千米；掌握圆的周长与面积公式，能解决半圆周长、圆环面积及方圆组合图形面积问题（2022版课标第三学段图形与几何）',
    curriculum_ref:
      "人教版（2024）五年级上册第六单元《多边形的面积》、六年级上册第四单元《圆》",
    mastery:
      '能熟练运用梯形面积公式及公顷、平方千米进率换算，会用分割添补法求组合图形面积；取 π=3.14 精确计算圆周长、半圆周长（含直径）、圆面积、圆环面积及外方内圆/外圆内方阴影面积',
    verify: V,
    study_guide: {
      concept_plain:
        "两个完全一样的梯形可以拼成一个平行四边形，所以梯形面积＝（上底＋下底）×高÷2。把圆平均分成许多小扇形，可以拼成一个近似的长方形：长是圆周长的一半 $\\pi r$，宽是半径 $r$，所以圆的面积 $S = \\pi r^2$。求组合图形的面积，可以把它分割成几个简单图形相加，或者补成一个大图形再减去多余部分。",
      core_rules: [
        '梯形面积是 $S_{\\text{梯}} = (a + b)h \\div 2$。量土地面积常用平方千米和公顷。换算时记住：$1\\text{ km}^2 = 100$ 公顷 $= 1000000\\text{ m}^2$，$1$ 公顷 $= 10000\\text{ m}^2$。',
        '圆的周长是 $C = \\pi d = 2\\pi r$。半圆除了弯弯的弧，还有一条直边，所以周长是 $C_{\\text{半圆}} = \\pi r + 2r = 5.14r$（取 $\\pi = 3.14$）。别把直径 $2r$ 漏了。',
        '圆的面积是 $S = \\pi r^2$。用外圆面积减去内圆面积，就得到圆环面积 $S_{\\text{环}} = \\pi(R^2 - r^2)$。要先把两个半径分别平方，再相减，不能写成 $\\pi(R - r)^2$。',
        '看看正方形和圆谁在外面（取 $\\pi = 3.14$）。正方形里放一个最大的圆，正方形边长是 $2r$，四角空出来的面积 $= 0.86r^2$。圆里放一个最大的正方形，正方形对角线是 $2r$，面积是 $2r^2$，四周空出来的面积 $= 1.14r^2$。',
      ],
      steps: [
        '第一步：先把长度换成同一种单位。公顷和平方米的进率是 $10000$，平方千米和公顷的进率是 $100$。算圆的面积时，已知直径 $d$ 或周长 $C$，先求半径 $r$。',
        '第二步：求周长，用手指沿着边走一圈，把弯的和直的部分都加起来。求面积，可以分成几块再相加，也可以先补成大图形，再减去补上的部分。',
        '第三步：算梯形面积别漏了“$\\div 2$”。算圆环面积可以用 $3.14 \\times (R^2 - r^2)$。这样只要做一次小数乘法，不容易算错。',
        '第四步：检查单位，周长用长度单位，面积用平方单位。圆面积应该比 $r^2$ 的 $3$ 倍多一点。如果差了十倍，再查查算式。算半圆周长还要检查有没有加直径。',
      ],
      pitfall:
        '下面三处要留心。①求“半圆的周长”时只算圆周长的一半 $\\pi r$，漏加底部封口的直径 $2r$；②求圆环面积时把 $\\pi(R^2 - r^2)$ 误算成 $\\pi(R - r)^2$，或把内圆直径直接加上环宽当作外圆半径；③把公顷与平方米的进率 $10000$ 误记成普通面积单位间的 $100$。',
      parent_tip:
        "把一张圆形纸片对折成半圆，让孩子用手指沿半圆边缘摸一圈，问：“除了弯弯的弧，手指还走过了哪条边？”孩子会发现还有一条直径，所以半圆的周长是 πr＋2r，不能只写 πr。",
      worked_example: {
        problem:
          '社区公园有一块圆形草坪，直径是 $12\\text{ m}$，工人叔叔在草坪外围紧贴边缘修了一条宽 $2\\text{ m}$ 的环形塑胶步道。求这条环形塑胶步道的面积是多少平方米？（$\\pi$ 取 $3.14$）',
        walkthrough: [
          '第一步：先将内圆直径换算为内圆半径：$r = 12 \\div 2 = 6\\text{ (m)}$（不能直接拿直径 $12$ 加环宽）。',
          '第二步：求出外圆半径：外圆半径等于内圆半径加步道宽度，即 $R = 6 + 2 = 8\\text{ (m)}$。',
          '第三步：利用圆环面积公式先算内外半径的平方差：$R^2 - r^2 = 8^2 - 6^2 = 64 - 36 = 28\\text{ (m}^2\\text{)}$。',
          '第四步：乘圆周率得出步道面积：$S = 3.14 \\times 28 = 87.92\\text{ (m}^2\\text{)}$。',
        ],
        answer: '87.92 平方米',
      },
      mistake_contrast: {
        wrong:
          '半径 $4\\text{ cm}$ 的半圆周长：$3.14 \\times 4 = 12.56\\text{ (cm)}$；外半径 $5\\text{ cm}$、内半径 $3\\text{ cm}$ 的圆环面积：$3.14 \\times (5 - 3)^2 = 12.56\\text{ (cm}^2\\text{)}$',
        correct:
          '半径 $4\\text{ cm}$ 的半圆周长：$3.14 \\times 4 + 2 \\times 4 = 20.56\\text{ (cm)}$；外半径 $5\\text{ cm}$、内半径 $3\\text{ cm}$ 的圆环面积：$3.14 \\times (5^2 - 3^2) = 50.24\\text{ (cm}^2\\text{)}$',
        analysis:
          '半圆是封闭图形，周长必须包含圆周长的一半（弧长 $\\pi r$）和封口直径 $2r$，只算 $\\pi r$ 只是半圆弧长；圆环面积是大圆面积减小圆面积 $\\pi R^2 - \\pi r^2 = \\pi(R^2 - r^2)$，平方差绝不等于差的平方 $(R - r)^2$。',
      },
      quick_checks: [
        {
          question: '为什么 $1$ 公顷等于 $10000$ 平方米，而不是 $100$ 平方米？',
          answer:
            '因为边长为 $100$ 米的正方形土地面积定义为 $1$ 公顷，面积 $= 100\\text{ m} \\times 100\\text{ m} = 10000\\text{ m}^2$，边长进率是 $100$，面积进率就是 $100 \\times 100 = 10000$。',
        },
        {
          question: '在“外圆内方”（圆里画一个最大的正方形）中，不知道正方形边长怎么用圆的半径 $r$ 求正方形面积？',
          answer:
            '连接正方形的一条对角线（即圆的直径 $2r$），把正方形分成两个底为 $2r$、高为 $r$ 的等腰直角三角形，总面积 $= 2 \\times (2r \\times r \\div 2) = 2r^2$。',
        },
      ],
    },
  },
  {
    id: 'geo.solids-cuboid-cylinder',
    subject: 'math',
    name: '长方体、正方体、圆柱与圆锥的表面积和体积',
    grade: 6,
    stage: '小学',
    module: 'geometry',
    standard:
      '掌握长方体、正方体、圆柱的表面积与体积公式及圆锥体积公式，掌握容积单位换算，能用排水法测量并计算不规则物体的体积（2022版课标第三学段图形与几何）',
    curriculum_ref:
      "人教版五年级下册第3单元《长方体和正方体》、六年级下册第3单元《圆柱与圆锥》",
    mastery:
      '能准确计算长正方体棱长总和与实际生活缺面表面积（无盖鱼缸、通风管）、体积容积换算及排水法求不规则物体体积；取 π=3.14 熟练计算圆柱侧面积、表面积、体积与圆锥体积，反求圆锥的高或底面积时不漏乘 3',
    verify: V,
    study_guide: {
      concept_plain:
        "立体图形的表面积，是它所有面的面积之和（注意：无盖的鱼缸只有 $5$ 个面，通风管两端是空的，只算 $4$ 个侧面）。体积是物体所占空间的大小。长方体、正方体、圆柱的体积都可以用“底面积×高”（$V = Sh$）计算；圆锥的体积是和它等底等高的圆柱体积的 $\\frac{1}{3}$。形状不规则的物体，可以放进水里，用水面升高部分的体积求出它的体积（排水法）。",
      core_rules: [
        '长正方体棱长与表面积：长方体棱长总和 $= 4(a + b + h)$，正方体棱长总和 $= 12a$；完整长方体表面积 $= 2(ab + ah + bh)$（无盖鱼缸算 $5$ 个面，烟囱通风管只算 $4$ 个侧面）。',
        '体积容积与排水法：柱体体积 $V = Sh$（长方体 $V = abh$）；容积换算 $1\\text{ L} = 1\\text{ dm}^3 = 1000\\text{ cm}^3 = 1000\\text{ mL}$；完全浸没且未溢水时，$V_{\\text{物}} = S_{\\text{底}} \\times \\Delta h$。',
        '圆柱展开图与表面积：侧面沿高剪开是长方形，长 $=$ 底面周长 $2\\pi r$，宽 $=$ 高 $h$，侧面积 $S_{\\text{侧}} = 2\\pi rh$；完整表面积 $= 2\\pi rh + 2\\pi r^2$（无盖水桶只加 $1$ 个底）。',
        '圆柱与圆锥体积：圆柱体积 $V = \\pi r^2 h$；等底等高圆锥体积 $V = \\frac{1}{3}Sh = \\frac{1}{3}\\pi r^2 h$，倒过来求圆锥的高或底面积时必须先乘 $3$：$h = 3V \\div S$，$S = 3V \\div h$。',
      ],
      steps: [
        '第一步：看题目问什么。做铁丝框架，算所有棱的总长。用铁皮或玻璃做箱子，先数有几个面，再算表面积。问占多少空间算体积，问能装多少算容积。计算前先统一单位。',
        '第二步：遇到圆柱，先求底面半径 $r$。用排水法时，物体要完全浸没，水不能溢出。用容器底面积乘水面升降的高度 $\\Delta h$，别乘原来的水深。',
        '第三步：求圆锥体积，先写 $\\frac{1}{3} \\times$。反过来，已知圆锥体积，求高或底面积，先写 $3 \\times V$，这样就不容易漏掉。',
        '第四步：检查体积单位（$\\text{m}^3, \\text{dm}^3, \\text{cm}^3$），这里相邻两级的进率是 $1000$。求出圆锥的高后，把它放回 $\\frac{1}{3}Sh$ 算一算，看看是不是题目给的体积。',
      ],
      pitfall:
        '①无盖鱼缸只有 $5$ 个面，通风管只算 $4$ 个面，无盖圆柱水桶只有 $1$ 个底面。别把没有的面也算进去。②算圆锥体积别漏乘 $\\frac{1}{3}$。反过来求高，不能只算 $V \\div S$，还要乘 $3$。③用排水法，要看水面升高了多少（$\\Delta h$），不是看最后水有多深。④$\\text{dm}^3$ 和 $\\text{cm}^3$ 的进率是 $1000$，不是 $100$。',
      parent_tip:
        "指着家里的水杯问孩子：“做一个没有盖的杯子，底面要算几个？”再问：“圆锥和圆柱底面积相同、体积也相同，圆锥的高是圆柱的几倍？”能答出“1 个”和“3 倍”，说明最容易错的两点掌握了。",
      worked_example: {
        problem:
          '工地上有一个圆锥形沙堆，底面直径是 $6\\text{ m}$，高是 $1.5\\text{ m}$。如果把这堆沙子全部铺在一条宽 $5\\text{ m}$ 的平直跑道基层上，铺沙厚度为 $0.03\\text{ m}$，能铺多少米长？（$\\pi$ 取 $3.14$）',
        walkthrough: [
          '第一步：先求圆锥沙堆底面半径：$r = 6 \\div 2 = 3\\text{ (m)}$。',
          '第二步：计算圆锥沙堆体积（别漏乘 $\\frac{1}{3}$）：$V = \\frac{1}{3} \\times 3.14 \\times 3^2 \\times 1.5 = 14.13\\text{ (m}^3\\text{)}$。',
          '第三步：沙子铺成长方体薄层后体积不变：$V_{\\text{长方体}} = \\text{长} \\times \\text{宽} \\times \\text{厚} = 14.13\\text{ m}^3$。',
          '第四步：倒过来求铺沙长度：$a = 14.13 \\div (5 \\times 0.03) = 14.13 \\div 0.15 = 94.2\\text{ (m)}$。',
        ],
        answer: '94.2 米',
      },
      mistake_contrast: {
        wrong:
          '圆锥体积是 $36\\text{ cm}^3$，底面积是 $12\\text{ cm}^2$，求高：$h = 36 \\div 12 = 3\\text{ (cm)}$',
        correct:
          '圆锥体积是 $36\\text{ cm}^3$，底面积是 $12\\text{ cm}^2$，求高：$h = 36 \\times 3 \\div 12 = 108 \\div 12 = 9\\text{ (cm)}$',
        analysis:
          '由圆锥体积公式 $V = \\frac{1}{3}Sh$ 两边同乘 $3$ 得 $3V = Sh$（即先还原为等底等高圆柱的体积），再除以底面积才得 $h = 3V \\div S$。直接用 $V \\div S$ 算出的是等底等体积圆柱的高，只有圆锥真实高度的 $\\frac{1}{3}$。',
      },
      quick_checks: [
        {
          question: '圆柱的侧面沿高剪开展开后如果正好是一个正方形，说明圆柱的什么和什么相等？',
          answer:
            '说明圆柱的底面周长（$2\\pi r$）和圆柱的高（$h$）相等，注意绝不是底面直径和高相等。',
        },
        {
          question:
            '在直立的圆柱形容器中用排水法测鹅卵石的体积。石头完全浸没，水没有溢出。测量时，原来水深 $10\\text{ cm}$、放入后水深 $13\\text{ cm}$，应该用哪个高度乘容器底面积？',
          answer:
            '应该用水面上升的高度差 $\\Delta h = 13 - 10 = 3\\text{ cm}$ 乘容器底面积，原来 $10\\text{ cm}$ 对应的是水的体积，不能算进石头里。',
        },
      ],
    },
  },
];

const DEPENDENCIES: Dependency[] = [
  { from: 'geo.area-triangle-quad', to: 'geo.trapezoid-circle-area', strength: 'hard', reason: '用两个完全相同的梯形拼成平行四边形推导梯形面积 S=(a+b)h÷2 以及割补求方圆组合阴影面积，必须先掌握平行四边形与三角形面积', verify: V },
  { from: 'num.decimals-meaning-ops', to: 'geo.trapezoid-circle-area', strength: 'hard', reason: '含圆周率 π≈3.14 的圆周长、圆面积与圆环面积计算涉及高频两位小数乘法运算', verify: V },
  { from: 'geo.rect-perim-area', to: 'geo.solids-cuboid-cylinder', strength: 'hard', reason: '长方体正方体六个面展开图表面积与圆柱侧面展开长方形面积计算直接调用长方形与正方形周长面积公式', verify: V },
  { from: 'geo.trapezoid-circle-area', to: 'geo.solids-cuboid-cylinder', strength: 'hard', reason: '计算圆柱表面积（底面圆面积+侧面积）、圆柱体积 V=πr²h 与圆锥体积 V=(1/3)πr²h 必须先掌握圆的周长与面积公式', verify: V },
];

const QUESTIONS: Question[] = [
  // ==================== Topic 1: geo.trapezoid-circle-area (9 questions) ====================
  {
    id: 'q.geo.trapezoid-circle-area.1',
    topic_id: 'geo.trapezoid-circle-area',
    role: 'primary',
    question_type: 'numeric_or_fraction',
    prompt:
      '现代农业示范园有一块梯形水稻试验田，上底长 $180\\text{ m}$，下底长 $320\\text{ m}$，高是 $160\\text{ m}$。这块梯形试验田的面积是多少公顷？',
    correct_value: '4',
    unit: '公顷',
    input_hint: '先算出平方米数再换算成公顷，直接填写数字',
    solving_tip:
      '先用梯形面积公式 $S = (a + b)h \\div 2$ 算出多少平方米。题目问多少公顷，还要除以 $10000$。',
    explanation:
      '①先把梯形的上底和下底加起来，得到 $180 + 320 = 500\\text{ (m)}$。\n②再乘高、除以二，面积是 $S = 500 \\times 160 \\div 2 = 80000 \\div 2 = 40000\\text{ (m}^2\\text{)}$。\n③因为 $1\\text{ 公顷} = 10000\\text{ m}^2$，换成公顷要除以进率，得 $40000 \\div 10000 = 4\\text{ (公顷)}$。\n④换回去检查，$4\\text{ 公顷} = 40000\\text{ m}^2$，$40000 \\times 2 \\div 160 = 500\\text{ m} = 180 + 320$，和题目给的一样。',
    pitfall_summary:
      '最常见两处失误：一是算梯形面积时漏掉“$\\div 2$”算成 $80000\\text{ m}^2$；二是把公顷与平方米的进率误当成 $100$，错填成 $400$ 公顷。',
    core_understanding:
      '两个完全相同的梯形可拼成底为 $(a+b)$、高为 $h$ 的平行四边形，故梯形面积必须除以 $2$；边长 $100\\text{ m}$ 的正方形面积为 $1$ 公顷，所以 $1\\text{ 公顷} = 10000\\text{ m}^2$。',
    extension_tip:
      '多少块这样 $4$ 公顷的试验田拼在一起，总面积刚好是 $1$ 平方千米？（答：$1\\text{ km}^2 = 100$ 公顷，$100 \\div 4 = 25$ 块）',
    math_check: {
      kind: 'rational_eval',
      expression: '(180 + 320) * 160 / 2 / 10000',
      expected: '4',
    },
    verify: V,
  },
  {
    id: 'q.geo.trapezoid-circle-area.2',
    topic_id: 'geo.trapezoid-circle-area',
    role: 'confirm',
    question_type: 'choice',
    prompt:
      '手工课上，小宇把一张半径为 $5\\text{ cm}$ 的圆形卡纸沿直径对折剪成两个完全相同的半圆。其中一个半圆的周长是多少厘米？（$\\pi$ 取 $3.14$）',
    options: [
      {
        key: 'A',
        label: '$15.7\\text{ cm}$',
        math_value: '15.7',
        misconception: '只算了圆周长的一半（半圆弧长 $\\pi r$），漏加了半圆底部封口的直径 $2r = 10\\text{ cm}$',
      },
      {
        key: 'B',
        label: '$20.7\\text{ cm}$',
        math_value: '20.7',
        misconception: '意识到要加直边，但把底部封口的直径 $2r = 10\\text{ cm}$ 误加成了单个半径 $r = 5\\text{ cm}$',
      },
      {
        key: 'C',
        label: '$25.7\\text{ cm}$',
        math_value: '25.7',
      },
      {
        key: 'D',
        label: '$31.4\\text{ cm}$',
        math_value: '31.4',
        misconception: '误算成了整个圆的周长 $2\\pi r$，忽略了对折剪开后弧长减半且底部是一条直的直径',
      },
    ],
    correct_option: 'C',
    solving_tip:
      '沿半圆的边描一圈，弯的和直的都要算。半圆周长是一条半圆弧的长 $+$ 一条直径的长，也就是 $C_{\\text{半圆}} = \\pi r + 2r$。',
    explanation:
      '①弧长是整圆周长的一半，算得 $L_{\\text{弧}} = \\pi r = 3.14 \\times 5 = 15.7\\text{ (cm)}$。\n②直边就是直径，长是 $d = 2r = 2 \\times 5 = 10\\text{ (cm)}$。\n③两段相加，半圆的周长是 $C_{\\text{半圆}} = 15.7 + 10 = 25.7\\text{ (cm)}$。\n④还可以这样检查。当 $\\pi = 3.14$ 时，$C_{\\text{半圆}} = (\\pi + 2)r = 5.14 \\times 5 = 25.7\\text{ (cm)}$，所以选 C。',
    pitfall_summary:
      '“半圆的周长”绝不等于“圆周长的一半”。圆周长的一半只是弯弯的弧线 $\\pi r$，而半圆是封闭图形，必须加上剪开处露出的那条直径 $2r$。',
    core_understanding:
      '沿着图形的边走一圈，走过的总长度就是周长。把整圆剪成两个半圆，总弧长不变，但中间多剪开了一刀，两个半圆周长之和比整圆周长多出 $2$ 条直径。',
    extension_tip:
      '反之，已知一个半圆的周长是 $15.42\\text{ cm}$（$\\pi$ 取 $3.14$），它的半径是多少？（答：由 $5.14r = 15.42$ 得 $r = 15.42 \\div 5.14 = 3\\text{ cm}$）',
    math_check: {
      kind: 'rational_eval',
      expression: '3.14 * 5 + 2 * 5',
      expected: '25.7',
    },
    verify: V,
  },
  {
    id: 'q.geo.trapezoid-circle-area.3',
    topic_id: 'geo.trapezoid-circle-area',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '一块指示牌的形状是在一个直角梯形木板（上底 $8\\text{ cm}$，下底 $12\\text{ cm}$，垂直腰即高为 $6\\text{ cm}$）的垂直腰一侧，向内挖去一个以该垂直腰为直径的半圆。这块指示牌剩余的面积是多少平方厘米？（$\\pi$ 取 $3.14$）',
    correct_value: '45.87',
    unit: 'cm²',
    input_hint: '用梯形面积减去半圆面积，直接填写小数',
    solving_tip:
      '挖去的部分要减掉：剩余面积 $=$ 直角梯形面积 $-$ 半圆面积。垂直腰 $6\\text{ cm}$ 是半圆的直径，不是半径。',
    explanation:
      '①先算完整的直角梯形的面积，得到 $S_{\\text{梯}} = (8 + 12) \\times 6 \\div 2 = 20 \\times 6 \\div 2 = 60\\text{ (cm}^2\\text{)}$。\n②半圆以长 $6\\text{ cm}$ 的垂直腰为直径，所以 $r = 6 \\div 2 = 3\\text{ (cm)}$。\n③挖去的是半个圆，面积是 $S_{\\text{半圆}} = 3.14 \\times 3^2 \\div 2 = 28.26 \\div 2 = 14.13\\text{ (cm}^2\\text{)}$。\n④从梯形面积里减去半圆面积，得到 $S = 60 - 14.13 = 45.87\\text{ (cm}^2\\text{)}$。验算：$45.87 + 14.13 = 60\\text{ cm}^2$，计算无误。',
    pitfall_summary:
      '两个易错点：一是直接把直径 $6\\text{ cm}$ 当半径代入 $\\pi r^2$；二是求半圆面积时忘记除以 $2$，误减了整圆面积 $28.26\\text{ cm}^2$。',
    core_understanding:
      '图形凹进去一块，就从大图形的面积里减去那一块。凸出来一块，就把它加上。看看相接的边是圆的直径还是半径。',
    extension_tip:
      '如果把挖去的半圆改成向外拼接在垂直腰外侧，拼成的新图形总面积是多少？（答：$60 + 14.13 = 74.13\\text{ cm}^2$）',
    math_check: {
      kind: 'rational_eval',
      expression: '(8 + 12) * 6 / 2 - 3.14 * 3 * 3 / 2',
      expected: '45.87',
    },
    verify: V,
  },
  {
    id: 'q.geo.trapezoid-circle-area.4',
    topic_id: 'geo.trapezoid-circle-area',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '机械厂冲压一批金属圆环垫片，已知垫片的内圆半径是 $3\\text{ cm}$，外圆半径是 $5\\text{ cm}$。下面是小浩计算单个垫片面积（$\\pi$ 取 $3.14$）的过程，请找出他最早出错的一步并选出正确订正：',
    steps: [
      { id: 'step1', label: '第一步：读取内外圆半径，外圆半径 $R = 5\\text{ cm}$，内圆半径 $r = 3\\text{ cm}$。' },
      { id: 'step2', label: '第二步：列圆环面积算式 $S = \\pi(R - r)^2 = 3.14 \\times (5 - 3)^2$。' },
      { id: 'step3', label: '第三步：先算括号及平方，得 $S = 3.14 \\times 2^2 = 3.14 \\times 4$。' },
      { id: 'step4', label: '第四步：算出垫片面积 $S = 12.56\\text{ cm}^2$。' },
    ],
    error_step_id: 'step2',
    correction_options: [
      {
        key: 'A',
        label: '第二步应改为 $S = 3.14 \\times (5^2 + 3^2) = 3.14 \\times 34 = 106.76\\text{ cm}^2$',
        math_value: '106.76',
        misconception: '把外圆面积减内圆面积误写成了相加，圆环是中间挖空所以必须用减法',
      },
      {
        key: 'B',
        label: '第二步应改为 $S = \\pi(R^2 - r^2) = 3.14 \\times (5^2 - 3^2) = 3.14 \\times 16 = 50.24\\text{ cm}^2$',
        math_value: '50.24',
      },
      {
        key: 'C',
        label: '第二步应改为 $S = 2 \\times 3.14 \\times (5 - 3) = 12.56\\text{ cm}^2$',
        math_value: '12.56',
        misconception: '误套用了内外圆周长之差公式 $2\\pi(R - r)$，混淆了周长与面积公式',
      },
      {
        key: 'D',
        label: '第二步应改为 $S = 3.14 \\times (5^2 - 3^2) \\div 2 = 25.12\\text{ cm}^2$',
        math_value: '25.12',
        misconception: '完整圆环的面积不需要除以 $2$，除以 $2$ 算出的是半个圆环的面积',
      },
    ],
    correct_option: 'B',
    misconception_hint:
      '圆环面积等于外圆面积减内圆面积 $\\pi R^2 - \\pi r^2$，提取公因式 $\\pi$ 后是 $\\pi(R^2 - r^2)$，平方差不等于差的平方。',
    solving_tip:
      '从大圆里挖去同心的小圆，剩下的圆环面积是 $\\pi R^2 - \\pi r^2$。看看第二步把平方写在哪里了。',
    explanation:
      '①第一步读取 $R = 5\\text{ cm}$、$r = 3\\text{ cm}$ 无误；第二步把圆环面积公式 $\\pi(R^2 - r^2)$ 错写成了 $\\pi(R - r)^2$，故最早出错在 step2。\n②把两种算法比一比，$R^2 - r^2 = 5^2 - 3^2 = 25 - 9 = 16$，而 $(R - r)^2 = (5 - 3)^2 = 4$，两者相差整整 $12$。\n③应该这样算，$S = 3.14 \\times (25 - 9) = 3.14 \\times 16 = 50.24\\text{ (cm}^2\\text{)}$，对应正确订正项 B。\n④外圆面积 $3.14 \\times 25 = 78.5$，内圆面积 $3.14 \\times 9 = 28.26$，$78.5 - 28.26 = 50.24\\text{ cm}^2$。',
    pitfall_summary:
      '把 $R^2 - r^2$ 算成 $(R - r)^2$，就是用环宽的平方乘 $\\pi$。这样算出的 $(R-r)^2$ 只是一个以环宽为半径的小圆的面积，不是圆环的面积。',
    core_understanding:
      '乘法分配律只能提取公因数 $\\pi$：$\\pi R^2 - \\pi r^2 = \\pi(R^2 - r^2)$；到了初中还会学到平方差公式 $R^2 - r^2 = (R + r)(R - r)$，比 $(R - r)^2$ 多乘了 $(R+r)/(R-r)$ 倍。',
    extension_tip:
      '如果题目改给“内圆直径是 $6\\text{ cm}$，环宽是 $2\\text{ cm}$”，外圆半径 $R$ 是多少？（答：先算 $r = 6 \\div 2 = 3\\text{ cm}$，再算 $R = 3 + 2 = 5\\text{ cm}$，切勿用 $6 + 2$）',
    math_check: {
      kind: 'rational_eval',
      expression: '3.14 * (5 * 5 - 3 * 3)',
      expected: '50.24',
    },
    verify: V,
  },
  {
    id: 'q.geo.trapezoid-circle-area.5',
    topic_id: 'geo.trapezoid-circle-area',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '传统中式花窗常用“外圆内方”设计：在一个半径为 $6\\text{ dm}$ 的圆形木框内，嵌入一个面积最大的正方形窗格。圆形木框与正方形窗格之间的四个弓形空隙总面积是多少平方分米？（$\\pi$ 取 $3.14$）',
    options: [
      {
        key: 'A',
        label: '$30.96\\text{ dm}^2$',
        math_value: '30.96',
        misconception: '误套用了“外方内圆”公式 $0.86r^2 = 0.86 \\times 36 = 30.96$，把外方内圆与外圆内方弄反了',
      },
      {
        key: 'B',
        label: '$72\\text{ dm}^2$',
        math_value: '72',
        misconception: '只算出了圆内最大正方形窗格的面积 $2r^2 = 72$，忘记用圆面积减去正方形面积求空隙',
      },
      {
        key: 'C',
        label: '$77.04\\text{ dm}^2$',
        math_value: '77.04',
        misconception: '误把圆的半径 $6\\text{ dm}$ 当作正方形边长算得 $6^2 = 36$，再用 $113.04 - 36 = 77.04$',
      },
      {
        key: 'D',
        label: '$41.04\\text{ dm}^2$',
        math_value: '41.04',
      },
    ],
    correct_option: 'D',
    solving_tip:
      '连一条正方形的对角线，它就是圆的直径 $2r$。这样就能分成两个底为 $2r$、高为 $r$ 的三角形。',
    explanation:
      '①先算外圆的面积，得到 $S_{\\text{圆}} = 3.14 \\times 6^2 = 3.14 \\times 36 = 113.04\\text{ (dm}^2\\text{)}$。\n②连接一条对角线（长等于直径 $2 \\times 6 = 12\\text{ dm}$），把正方形分成两个底为 $12\\text{ dm}$、高为 $6\\text{ dm}$ 的等腰直角三角形，所以 $S_{\\text{正}} = 2 \\times (12 \\times 6 \\div 2) = 72\\text{ (dm}^2\\text{)}$。\n③用圆面积减去正方形面积，四块空隙一共是 $S_{\\text{空隙}} = 113.04 - 72 = 41.04\\text{ (dm}^2\\text{)}$。\n④换个算法检查，外圆内方空隙 $= (\\pi - 2)r^2 = 1.14 \\times 36 = 41.04\\text{ (dm}^2\\text{)}$，所以选 D。',
    pitfall_summary:
      '不用先求正方形的边长。半径 $r$ 和直径 $2r$ 都不是边长，直径 $2r$ 正好是正方形的对角线。',
    core_understanding:
      '取 $\\pi = 3.14$，把两种摆法比一比。正方形里放最大的圆，正方形边长 $= 2r$，面积 $= 4r^2$，四角空出来的面积 $= 0.86r^2$。圆里放最大的正方形，正方形对角线 $= 2r$，面积 $= 2r^2$，四周空出来的面积 $= 1.14r^2$。',
    extension_tip:
      '若在该圆外面再套一个紧贴圆周的最小大正方形（外方内圆），大正方形面积是圆内小正方形面积的几倍？（答：$4r^2 \\div 2r^2 = 2$ 倍）',
    math_check: {
      kind: 'rational_eval',
      expression: '3.14 * 6 * 6 - 2 * 6 * 6',
      expected: '41.04',
    },
    verify: V,
  },
  {
    id: 'q.geo.trapezoid-circle-area.6',
    topic_id: 'geo.trapezoid-circle-area',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '公园里有一个圆形花坛，测得花坛外沿周长是 $25.12\\text{ m}$。现要在花坛外围紧贴边缘修一条宽 $1\\text{ m}$ 的环形石子小路，求这条小路的面积（$\\pi$ 取 $3.14$）。请将下列解题步骤按正确先后顺序排列：',
    items: [
      { id: 's1', label: '用花坛内圆半径加上路宽，求出小路外沿的外圆半径：$R = 4 + 1 = 5\\text{ (m)}$' },
      { id: 's2', label: '代入圆环面积公式乘圆周率得出小路面积：$S = 3.14 \\times 9 = 28.26\\text{ (m}^2\\text{)}$' },
      { id: 's3', label: '先由花坛周长反求出内圆半径：$r = 25.12 \\div 3.14 \\div 2 = 4\\text{ (m)}$' },
      { id: 's4', label: '计算外圆半径与内圆半径的平方差：$R^2 - r^2 = 5^2 - 4^2 = 9\\text{ (m}^2\\text{)}$' },
    ],
    correct_order: ['s3', 's1', 's4', 's2'],
    misconception_hint:
      '必须先由已知周长求出内圆半径 $r$，才能加路宽得外圆半径 $R$，再算平方差 $R^2 - r^2$，最后乘 $\\pi$。',
    solving_tip:
      '只知道周长和路宽，要先用周长算出内圆半径 $r$，才能求外圆半径。',
    explanation:
      '①按 s3，已知内圆周长 $C = 25.12\\text{ m}$，由 $r = C \\div \\pi \\div 2$ 算出内圆半径 $r = 25.12 \\div 3.14 \\div 2 = 4\\text{ (m)}$。\n②按 s1，有了内圆半径 $4\\text{ m}$，加上外围路宽 $1\\text{ m}$，得到外圆半径 $R = 4 + 1 = 5\\text{ (m)}$。\n③按 s4，先算括号内的平方差 $R^2 - r^2 = 25 - 16 = 9\\text{ (m}^2\\text{)}$。\n④按 s2，乘 $\\pi = 3.14$ 得环形小路面积 $3.14 \\times 9 = 28.26\\text{ (m}^2\\text{)}$，故唯一正确顺序为 s3 → s1 → s4 → s2。',
    pitfall_summary:
      '常见失误是倒过来求内圆半径时只除以 $3.14$ 得 $8\\text{ m}$（求成了直径 $d$），忘记再除以 $2$，直接拿 $8 + 1 = 9$ 当外圆半径导致全题算错。',
    core_understanding:
      '求圆或圆环的面积要用半径 $r$。题目给直径 $d$ 或周长 $C$ 时，先把它换成半径 $r$。',
    extension_tip:
      '如果要在这条石子小路的最外圈装一圈防护栏杆，栏杆长多少米？（答：即求外圆周长 $2 \\times 3.14 \\times 5 = 31.4\\text{ m}$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '各步骤数值严格构成因果依赖链：C=25.12 -> r=4 (s3) -> R=5 (s1) -> R²-r²=9 (s4) -> S=28.26 (s2)',
    },
    verify: V,
  },
  {
    id: 'q.geo.trapezoid-circle-area.7',
    topic_id: 'geo.trapezoid-circle-area',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】小轩在复习笔记上写道：“当一个圆的半径 $r = 2\\text{ cm}$ 时，$C = 2 \\times 3.14 \\times 2 = 12.56$，$S = 3.14 \\times 2^2 = 12.56$，所以半径是 $2\\text{ cm}$ 的圆，它的周长和面积相等。”这个说法对吗？',
    correct_boolean: false,
    misconception_hint:
      '虽然算出的数字都是 $12.56$，但周长的单位是长度单位 $\\text{cm}$，面积的单位是面积单位 $\\text{cm}^2$，不同类量不能比较大小或说相等。',
    solving_tip:
      '先看单位。周长量长度，面积量一片有多大，体积量占了多少空间，能只看数字就说它们相等吗？',
    explanation:
      '①当 $r = 2\\text{ cm}$、$\\pi$ 取 $3.14$ 时，周长 $C = 12.56\\text{ cm}$，面积 $S = 12.56\\text{ cm}^2$。两个得数里的数字确实都是 $12.56$。\n②周长说的是绕圆一圈有多长，单位是 $\\text{cm}$。面积说的是圆面有多大，单位是 $\\text{cm}^2$。一个是长度，一个是面积，不能说它们相等。\n③把 $r = 2\\text{ cm}$ 写成 $r = 20\\text{ mm}$，周长就是 $125.6\\text{ mm}$，面积就是 $1256\\text{ mm}^2$，连得数里的数字都不一样了。所以原说法错误（false）。',
    pitfall_summary:
      '看到两个得数都是 $12.56$，别急着判对。还要看算的是长度还是面积。',
    core_understanding:
      '一个量要连着单位一起看：量 $=$ 数值 $\\times$ 单位。周长和面积是两种不同的量，换个单位，原来相同的数就可能不同了。',
    extension_tip:
      '同样道理，“棱长为 $6\\text{ cm}$ 的正方体，它的表面积和体积相等”这句话对吗？（答：同样错误。$216\\text{ cm}^2$ 与 $216\\text{ cm}^3$ 单位不同，不能说相等）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '周长（一维长度，cm）与面积（二维面积，cm²）量纲不同，换算为 20 mm 后数值分别为 125.6 与 1256，故不可判相等，命题为假',
    },
    verify: V,
  },
  {
    id: 'q.geo.trapezoid-circle-area.8',
    topic_id: 'geo.trapezoid-circle-area',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '下列关于土地面积单位、梯形面积以及圆的周长与面积性质的说法中，正确的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label: '$1$ 平方千米等于 $100$ 公顷，也等于 $1000000$ 平方米',
      },
      {
        key: 'B',
        label: '一个圆的半径扩大到原来的 $3$ 倍，它的周长扩大到原来的 $3$ 倍，面积扩大到原来的 $9$ 倍',
      },
      {
        key: 'C',
        label: '梯形的上底增加 $2\\text{ cm}$，下底减少 $2\\text{ cm}$，高不变，则梯形的面积也不变',
      },
      {
        key: 'D',
        label: '把一个圆形纸片剪拼成近似长方形后，图形的面积不变，周长也不变',
        misconception:
          '圆剪拼成近似长方形后面积不变，但近似长方形左右两侧多出了两条宽（即两条半径 $2r$），因此周长比原圆周长增加了 $2r$',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    misconception_hint:
      '重点审视 D 项：圆面积推导剪拼成近似长方形时，上下两条长之和等于圆周长 $2\\pi r$，左右还多出两条半径 $2r$，周长变大了。',
    solving_tip:
      '换土地面积单位要看进率（$100$ 与 $10000$）。半径变了，周长和面积各变成几倍？梯形要看 $(a+b)$，剪拼圆时要看边界多了哪几段。',
    explanation:
      '①A 中，边长 $1000\\text{ m}$ 的正方形面积是 $1\\text{ km}^2 = 1000000\\text{ m}^2$，又因 $1\\text{ 公顷} = 10000\\text{ m}^2$，所以 $1\\text{ km}^2 = 100$ 公顷，A 正确。\n②B 中，设新半径为 $3r$，新周长 $2\\pi(3r) = 3 \\times (2\\pi r)$（扩大到 $3$ 倍），新面积 $\\pi(3r)^2 = 9\\pi r^2$（扩大到 $3^2 = 9$ 倍），B 正确。\n③C 中，新上下底之和为 $(a + 2) + (b - 2) = a + b$，高 $h$ 不变，由 $S = (a + b)h \\div 2$ 知面积不变，C 正确。\n④D 中，剪拼成近似长方形后面积仍为 $\\pi r^2$，但长方形周长 $= 2\\pi r + 2r$，比圆周长多了 $2r$，D 错误。所以选 A、B、C。',
    pitfall_summary:
      'B 中，面积不是扩大 $3$ 倍，也不是扩大 $6$ 倍，别把 $3^2$ 算成 $3 \\times 2$。D 中，剪拼后外面一圈多了两条半径。',
    core_understanding:
      '半径、直径和周长都按同样的倍数 $k$ 变化。算面积时半径要乘自己，所以面积按 $k^2$ 变化。',
    extension_tip:
      '在 D 项中，如果剪拼成的近似长方形周长比原来圆的周长多出 $8\\text{ cm}$，原来圆的半径是多少？（答：多出的就是 $2r = 8\\text{ cm}$，所以 $r = 4\\text{ cm}$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'A(1km²=100公顷=10^6m²)、B(C∝r, S∝r² -> 3倍与9倍)、C((a+2)+(b-2)=a+b)均正确；D剪拼后周长增加2r故错误',
    },
    verify: V,
  },
  {
    id: 'q.geo.trapezoid-circle-area.9',
    topic_id: 'geo.trapezoid-circle-area',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '请将左侧四个几何情境与右侧对应的精确结果一对一配对（右侧含 $1$ 个易错干扰项，圆周率 $\\pi$ 均取 $3.14$）：',
    left_items: [
      { id: 'L1', label: '边长 $4\\text{ cm}$ 的正方形内画一个最大的圆（外方内圆），四角阴影总面积' },
      { id: 'L2', label: '直径为 $4\\text{ cm}$ 的半圆形量角器模型的周长' },
      { id: 'L3', label: '上底 $3\\text{ cm}$、下底 $5\\text{ cm}$、高 $4\\text{ cm}$ 的梯形纸片面积' },
      { id: 'L4', label: '占地面积为 $0.08$ 平方千米的城市湿地公园换算成公顷数' },
    ],
    right_options: [
      { id: 'R1', label: '$16\\text{ cm}^2$' },
      { id: 'R2', label: '$6.28\\text{ cm}$' },
      { id: 'R3', label: '$3.44\\text{ cm}^2$' },
      { id: 'R4', label: '$8$ 公顷' },
      { id: 'R5', label: '$10.28\\text{ cm}$' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R3' },
      { left_id: 'L2', right_id: 'R5' },
      { left_id: 'L3', right_id: 'R1' },
      { left_id: 'L4', right_id: 'R4' },
    ],
    misconception_hint:
      '特别小心 R2（$6.28\\text{ cm}$）是计算半圆周长时漏加直径 $4\\text{ cm}$ 得到的典型错解。',
    solving_tip:
      '先按单位配对。面积用 $\\text{cm}^2$（L1、L3），周长用 $\\text{cm}$（L2），土地面积换成公顷（L4）。再核对得数。',
    explanation:
      '①L1 中，正方形边长 $4\\text{ cm}$，则内切圆直径 $4\\text{ cm}$、半径 $r = 2\\text{ cm}$，四角阴影面积 $= 4^2 - 3.14 \\times 2^2 = 16 - 12.56 = 3.44\\text{ (cm}^2\\text{)}$，配 R3。\n②L2 中，直径 $d = 4\\text{ cm}$、半径 $r = 2\\text{ cm}$，周长 $=$ 半圆弧 $+$ 直径 $= 3.14 \\times 2 + 4 = 6.28 + 4 = 10.28\\text{ (cm)}$，配 R5（R2 漏加直径为干扰项）。\n③L3 的梯形面积是 $S = (3 + 5) \\times 4 \\div 2 = 16\\text{ (cm}^2\\text{)}$，配 R1。\n④L4 中，$1\\text{ km}^2 = 100$ 公顷，所以 $0.08 \\times 100 = 8$ 公顷，配 R4。',
    pitfall_summary:
      'L2 如果只算弧长，就会选 R2（$6.28\\text{ cm}$）。求半圆周长还要加上直径。L1 别把正方形的边长 $4\\text{ cm}$ 当成圆的半径。',
    core_understanding:
      '梯形面积要除以二，平方千米换公顷要乘一百。半圆周长要加直径，正方形减去里面的圆，剩下的面积是 $0.86r^2$。',
    extension_tip:
      '在 L1 中，圆的面积占外围正方形面积的百分之几？（答：$12.56 \\div 16 = 0.785 = 78.5\\%$，所有外方内圆中圆都占正方形的 $\\frac{\\pi}{4} \\approx 78.5\\%$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'L1: 16-3.14*4=3.44(R3); L2: 3.14*2+4=10.28(R5); L3: (3+5)*4/2=16(R1); L4: 0.08*100=8公顷(R4); R2(6.28)为漏加直径干扰项',
    },
    verify: V,
  },

  // ==================== Topic 2: geo.solids-cuboid-cylinder (9 questions) ====================
  {
    id: 'q.geo.solids-cuboid-cylinder.1',
    topic_id: 'geo.solids-cuboid-cylinder',
    role: 'primary',
    question_type: 'numeric_or_fraction',
    prompt:
      '水族馆定制一个无盖的长方体玻璃生态鱼缸，长 $8\\text{ dm}$，宽 $5\\text{ dm}$，高 $6\\text{ dm}$。制作这个鱼缸至少需要多少平方分米的玻璃？（接头处与玻璃厚度忽略不计）',
    correct_value: '196',
    unit: 'dm²',
    input_hint: '注意“无盖”只有 5 个面，直接填写数字',
    solving_tip:
      '鱼缸没有盖，不算顶面。只要算 $1$ 个底面（长 $\\times$ 宽）和前后左右 $4$ 个侧面的面积。',
    explanation:
      '①无盖鱼缸共 $5$ 个玻璃面，包含 $1$ 个底面（$a \\times b$）、前后面各 $1$ 个（$2 \\times a \\times h$）、左右面各 $1$ 个（$2 \\times b \\times h$）。\n②底面面积是 $8 \\times 5 = 40\\text{ (dm}^2\\text{)}$。\n③前后左右四个面的面积加起来是 $2 \\times (8 \\times 6 + 5 \\times 6) = 2 \\times (48 + 30) = 2 \\times 78 = 156\\text{ (dm}^2\\text{)}$。\n④再加上底面，玻璃一共要用 $40 + 156 = 196\\text{ (dm}^2\\text{)}$。\n⑤也可以先把盖子算进去。完整 $6$ 个面表面积为 $2 \\times (40 + 48 + 30) = 236\\text{ dm}^2$，减去顶面 $40\\text{ dm}^2$ 得 $236 - 40 = 196\\text{ dm}^2$，完全一致。',
    pitfall_summary:
      '直接用 $2(ab+ah+bh)$ 算出 $236\\text{ dm}^2$，就多算了顶盖。要去掉的是顶盖，不是前面那一块 $48\\text{ dm}^2$。',
    core_understanding:
      '先看实物有几个面，再分别算面积。无盖的长方体鱼缸和游泳池算 $5$ 个面，两头开口的方形烟囱和通风管只算 $4$ 个面。',
    extension_tip:
      '这个鱼缸最多能装多少升水（玻璃厚度忽略不计）？（答：$V = 8 \\times 5 \\times 6 = 240\\text{ dm}^3 = 240\\text{ L}$）',
    math_check: {
      kind: 'rational_eval',
      expression: '8 * 5 + 2 * (8 * 6 + 5 * 6)',
      expected: '196',
    },
    verify: V,
  },
  {
    id: 'q.geo.solids-cuboid-cylinder.2',
    topic_id: 'geo.solids-cuboid-cylinder',
    role: 'confirm',
    question_type: 'choice',
    prompt:
      '科学实验室有一个圆锥形实心铁块模型，测得它的底面直径是 $6\\text{ cm}$，高是 $10\\text{ cm}$。这个圆锥形铁块的体积是多少立方厘米？（$\\pi$ 取 $3.14$）',
    options: [
      {
        key: 'A',
        label: '$94.2\\text{ cm}^3$',
        math_value: '94.2',
      },
      {
        key: 'B',
        label: '$282.6\\text{ cm}^3$',
        math_value: '282.6',
        misconception: '漏乘了圆锥体积公式中的 $\\frac{1}{3}$，误算成了等底等高圆柱的体积 $\\pi r^2 h$',
      },
      {
        key: 'C',
        label: '$376.8\\text{ cm}^3$',
        math_value: '376.8',
        misconception: '直接把底面直径 $6\\text{ cm}$ 当作半径代入 $\\frac{1}{3}\\pi \\times 6^2 \\times 10$，未先除以 $2$',
      },
      {
        key: 'D',
        label: '$31.4\\text{ cm}^3$',
        math_value: '31.4',
        misconception: '计算底面积 $\\pi r^2$ 时把 $3^2$ 漏算了平方只乘了一个 $3$，导致结果缩小为正确值的 $\\frac{1}{3}$',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '①把底面直径 $6\\text{ cm}$ 除以 $2$，得到半径 $r = 3\\text{ cm}$。②算圆锥体积时，先在算式开头写上“$\\frac{1}{3} \\times$”。',
    explanation:
      '①直径除以二，底面半径是 $r = 6 \\div 2 = 3\\text{ (cm)}$。\n②圆锥的底面积是 $S = \\pi r^2 = 3.14 \\times 3^2 = 28.26\\text{ (cm}^2\\text{)}$。\n③算体积时可以先约分，得到 $V = \\frac{1}{3}Sh = \\frac{1}{3} \\times 3.14 \\times 9 \\times 10 = 3.14 \\times 3 \\times 10 = 94.2\\text{ (cm}^3\\text{)}$。\n④等底等高圆柱体积为 $282.6\\text{ cm}^3$，$282.6 \\div 3 = 94.2\\text{ cm}^3$，所以选 A。',
    pitfall_summary:
      '选 B 得到 $282.6$，是因为算完底面积乘高，忘了再除以 $3$。可以先把 $\\frac{1}{3}$ 写在算式最前面，提醒自己。',
    core_understanding:
      '实验倒水/倒沙法证明：等底等高的圆锥容积恰好是圆柱容积的 $\\frac{1}{3}$，即 $V_{\\text{锥}} = \\frac{1}{3}V_{\\text{柱}} = \\frac{1}{3}\\pi r^2 h$。',
    extension_tip:
      '如果每立方厘米铁重 $7.8$ 克，这个圆锥铁块重多少克？（答：$94.2 \\times 7.8 = 734.76$ 克）',
    math_check: {
      kind: 'rational_eval',
      expression: '3.14 * 3 * 3 * 10 / 3',
      expected: '94.2',
    },
    verify: V,
  },
  {
    id: 'q.geo.solids-cuboid-cylinder.3',
    topic_id: 'geo.solids-cuboid-cylinder',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '一个长方体透明实验水槽从里面量长 $25\\text{ cm}$，宽 $20\\text{ cm}$。先向槽内倒入 $6\\text{ L}$ 水，再将一块假山奇石完全浸没在水中（水未溢出），此时测得水面高度变为 $15\\text{ cm}$。这块假山奇石的体积是多少立方厘米？',
    correct_value: '1500',
    unit: 'cm³',
    input_hint: '先把 6 L 换算成 cm³，再用排水法计算，直接填写数字',
    solving_tip:
      '先统一容积与体积单位（$1\\text{ L} = 1000\\text{ cm}^3$）。完全浸没且未溢水时，可用“水与石总体积 $-$ 水的体积”，或先求原水深再用 $S_{\\text{底}} \\times \\Delta h$。',
    explanation:
      '①因为 $1\\text{ L} = 1\\text{ dm}^3 = 1000\\text{ cm}^3$，所以倒入水的体积 $V_{\\text{水}} = 6 \\times 1000 = 6000\\text{ (cm}^3\\text{)}$。\n②水槽的底面积是 $S_{\\text{底}} = 25 \\times 20 = 500\\text{ (cm}^2\\text{)}$，原水深 $h_1 = 6000 \\div 500 = 12\\text{ (cm)}$。\n③水面升高了 $\\Delta h = 15 - 12 = 3\\text{ (cm)}$。\n④水面升高的这部分水柱的体积就是石头的体积，算得 $V_{\\text{石}} = S_{\\text{底}} \\times \\Delta h = 500 \\times 3 = 1500\\text{ (cm}^3\\text{)}$。\n⑤还可以用总体积减去水的体积。放入后水与石总体积 $= 25 \\times 20 \\times 15 = 7500\\text{ cm}^3$，$7500 - 6000 = 1500\\text{ cm}^3$，和题目给的一样。',
    pitfall_summary:
      '有两种常见错法。一是把 $6\\text{ L}$ 误换算成 $600\\text{ cm}^3$（记错进率）；二是直接拿变化后的总水深 $15\\text{ cm}$ 乘底面积得 $7500\\text{ cm}^3$，把水也算进了石头体积里。',
    core_understanding:
      '石块完全没入水里，水又没溢出来，水面升高的那一部分体积就是石块的体积。用底面积乘上升的高度，得到 $S_{\\text{底}} \\times \\Delta h$。',
    extension_tip:
      '如果这个水槽的总高度只有 $14\\text{ cm}$，放入这块 $1500\\text{ cm}^3$ 的奇石后会溢出多少毫升水？（答：水面本该升到 $15\\text{ cm}$，超出 $1\\text{ cm}$，溢出 $500 \\times 1 = 500\\text{ cm}^3 = 500\\text{ mL}$）',
    math_check: {
      kind: 'rational_eval',
      expression: '25 * 20 * 15 - 6 * 1000',
      expected: '1500',
    },
    verify: V,
  },
  {
    id: 'q.geo.solids-cuboid-cylinder.4',
    topic_id: 'geo.solids-cuboid-cylinder',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '把一块体积为 $75.36\\text{ cm}^3$ 的圆柱形橡皮泥，重新捏成一个底面半径为 $3\\text{ cm}$ 的圆锥。求捏成的圆锥的高是多少厘米（$\\pi$ 取 $3.14$）。下面是小彤的解题步骤，请找出她最早出错的一步并选出正确订正：',
    steps: [
      { id: 'step1', label: '第一步：由等积变形可知，捏成的圆锥体积等于原橡皮泥体积 $V = 75.36\\text{ cm}^3$。' },
      { id: 'step2', label: '第二步：计算圆锥的底面积 $S = \\pi r^2 = 3.14 \\times 3^2 = 28.26\\text{ cm}^2$。' },
      { id: 'step3', label: '第三步：根据体积和底面积反求圆锥的高，列式 $h = V \\div S = 75.36 \\div 28.26$。' },
      { id: 'step4', label: '第四步：化简得出圆锥的高 $h = \\frac{8}{3}\\text{ cm}$。' },
    ],
    error_step_id: 'step3',
    correction_options: [
      {
        key: 'A',
        label: '第三步应改为 $h = 75.36 \\div 3 \\div 28.26 = \\frac{8}{9}\\text{ cm}$',
        math_value: '8/9',
        misconception: '把乘除弄反了。求圆锥的高，要先把体积乘 $3$，不是再除以 $3$',
      },
      {
        key: 'B',
        label: '第三步应改为 $h = 75.36 \\times 3 \\div (3.14 \\times 3) = 24\\text{ cm}$',
        math_value: '24',
        misconception: '虽然记得体积先乘 $3$，却把底面积 $28.26$ 误改成了 $\\pi r = 9.42$，漏掉了半径的平方',
      },
      {
        key: 'C',
        label: '第三步应改为 $h = 3V \\div S = 75.36 \\times 3 \\div 28.26 = 226.08 \\div 28.26 = 8\\text{ cm}$',
        math_value: '8',
      },
      {
        key: 'D',
        label: '第三步应改为 $h = 75.36 \\times 2 \\div 28.26 = \\frac{16}{3}\\text{ cm}$',
        math_value: '16/3',
        misconception: '把圆锥体积公式中的 $\\frac{1}{3}$ 与三角形面积公式中的 $\\frac{1}{2}$ 混淆，误乘了 $2$ 而非 $3$',
      },
    ],
    correct_option: 'C',
    misconception_hint:
      '由 $V = \\frac{1}{3}Sh$ 两边同乘 $3$ 得 $3V = Sh$，因此已知圆锥体积和底面积倒过来求高时，必须先把体积乘 $3$ 再除以底面积。',
    solving_tip:
      '求圆锥体积要乘 $\\frac{1}{3}$。反过来求高，就先乘 $3$，算出等底等高的圆柱的体积。',
    explanation:
      '①第一步利用橡皮泥变形前后体积守恒得 $V = 75.36\\text{ cm}^3$ 正确；第二步求圆锥底面积 $S = 3.14 \\times 9 = 28.26\\text{ cm}^2$ 正确；第三步直接用 $V \\div S$ 漏掉了先乘 $3$，故最早出错在 step3。\n②由 $V = \\frac{1}{3}Sh$ 得 $h = 3V \\div S = 75.36 \\times 3 \\div 28.26 = 226.08 \\div 28.26 = 8\\text{ (cm)}$，对应选项 C。\n③把求出的高代回去，得到 $\\frac{1}{3} \\times 28.26 \\times 8 = 9.42 \\times 8 = 75.36\\text{ cm}^3$，与原橡皮泥体积完全一致。',
    pitfall_summary:
      '求圆锥体积别漏乘 $\\frac{1}{3}$，反过来求高别漏乘 $3$。可以先列出 $\\frac{1}{3} \\times 28.26 \\times h = 75.36$，算完再把高代回去检查。',
    core_understanding:
      '体积相等、底面积也相等的圆柱和圆锥，圆锥由于向上收尖，高度必须达到圆柱高度的 $3$ 倍才能装下同样多的体积（等积等底则 $h_{\\text{锥}} = 3h_{\\text{柱}}$）。',
    extension_tip:
      '原圆柱形橡皮泥如果底面半径也是 $3\\text{ cm}$，它原来的高是多少厘米？（答：$h_{\\text{柱}} = 75.36 \\div 28.26 = \\frac{8}{3}\\text{ cm}$，恰好是捏成圆锥高 $8\\text{ cm}$ 的 $\\frac{1}{3}$）',
    math_check: {
      kind: 'rational_eval',
      expression: '75.36 * 3 / (3.14 * 3 * 3)',
      expected: '8',
    },
    verify: V,
  },
  {
    id: 'q.geo.solids-cuboid-cylinder.5',
    topic_id: 'geo.solids-cuboid-cylinder',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '一个带盖圆柱形茶叶罐的侧面包装纸沿高剪开后，展开是一个长 $25.12\\text{ cm}$、宽 $10\\text{ cm}$ 的长方形（其中长方形的长恰好围成茶叶罐的底面圆周，宽是茶叶罐的高）。这个圆柱形茶叶罐的完整表面积是多少平方厘米？（$\\pi$ 取 $3.14$）',
    options: [
      {
        key: 'A',
        label: '$251.2\\text{ cm}^2$',
        math_value: '251.2',
        misconception: '只计算了圆柱的侧面积 $25.12 \\times 10$，漏加了上、下两个圆形底面的面积',
      },
      {
        key: 'B',
        label: '$351.68\\text{ cm}^2$',
        math_value: '351.68',
      },
      {
        key: 'C',
        label: '$301.44\\text{ cm}^2$',
        math_value: '301.44',
        misconception: '只加了 $1$ 个底面的面积 $50.24\\text{ cm}^2$，忘了带盖茶叶罐有上、下 $2$ 个底面',
      },
      {
        key: 'D',
        label: '$502.4\\text{ cm}^2$',
        math_value: '502.4',
        misconception: '误套用圆柱体积公式算出了 $\\pi r^2 h = 3.14 \\times 4^2 \\times 10 = 502.4$，混淆了表面积与体积',
      },
    ],
    correct_option: 'B',
    solving_tip:
      '展开后，长方形的长 $=$ 圆柱底面周长 $2\\pi r$。先用 $25.12$ 算出底面半径 $r$，再用“侧面积 $+ 2 \\times$ 底面积”算表面积。',
    explanation:
      '①侧面展开长方形面积即为侧面积，$S_{\\text{侧}} = 25.12 \\times 10 = 251.2\\text{ (cm}^2\\text{)}$。\n②用底面周长求半径，得到 $r = 25.12 \\div 3.14 \\div 2 = 4\\text{ (cm)}$。\n③两个底面的面积加起来是 $2S_{\\text{底}} = 2 \\times 3.14 \\times 4^2 = 2 \\times 50.24 = 100.48\\text{ (cm}^2\\text{)}$。\n④再加上侧面积，表面积是 $S_{\\text{表}} = 251.2 + 100.48 = 351.68\\text{ (cm}^2\\text{)}$，所以选 B。',
    pitfall_summary:
      '两处易错点：一是由底面周长 $25.12$ 求半径时忘了除以 $2$，错用 $r = 8$ 算底面积；二是看漏“带盖/完整表面积”，只加了一个底面或完全忘加底面。',
    core_understanding:
      '沿高剪开圆柱的侧面，展开后有 $1$ 个长方形（长 $2\\pi r$、宽 $h$），还有 $+ 2$ 个一样大的圆形底面。把这些面积加起来，就得到 $2\\pi r(h + r)$。',
    extension_tip:
      '这个茶叶罐的容积（忽略罐壁厚度）是多少立方厘米？（答：$V = \\pi r^2 h = 3.14 \\times 4^2 \\times 10 = 502.4\\text{ cm}^3$，恰为选项 D 的数值）',
    math_check: {
      kind: 'rational_eval',
      expression: '25.12 * 10 + 2 * 3.14 * 4 * 4',
      expected: '351.68',
    },
    verify: V,
  },
  {
    id: 'q.geo.solids-cuboid-cylinder.6',
    topic_id: 'geo.solids-cuboid-cylinder',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '用一根铁丝恰好焊成一个长 $9\\text{ cm}$、宽 $6\\text{ cm}$、高 $3\\text{ cm}$ 的长方体框架；现将铁丝拆开改焊成一个正方体框架并配薄片做成正方体水箱（损耗与壁厚忽略），装满水后全部倒入底面积为 $54\\text{ cm}^2$ 的圆柱形量筒中，求量筒内水深。请将下列解题步骤按正确先后顺序排列：',
    items: [
      { id: 's1', label: '算出正方体水箱装满水时水的体积：$V = 6 \\times 6 \\times 6 = 216\\text{ (cm}^3\\text{)}$' },
      { id: 's2', label: '先求长方体棱长总和得到铁丝总长度：$L = 4 \\times (9 + 6 + 3) = 72\\text{ (cm)}$' },
      { id: 's3', label: '利用水的体积不变求出圆柱形量筒内的水深：$h = 216 \\div 54 = 4\\text{ (cm)}$' },
      { id: 's4', label: '由铁丝总长度不变及正方体 $12$ 条棱相等，求出正方体棱长：$a = 72 \\div 12 = 6\\text{ (cm)}$' },
    ],
    correct_order: ['s2', 's4', 's1', 's3'],
    misconception_hint:
      '先看什么没变。铁丝换个形状，所有棱的总长没变，还是 $72\\text{ cm}$。把水倒进量筒，水的体积没变，还是 $216\\text{ cm}^3$。',
    solving_tip:
      '看看什么没变。改焊铁丝时，棱长总和 $4(a+b+h) = 12a_{\\text{正}}$；倒水时，正方体容积 $=$ 圆柱里水的体积。',
    explanation:
      '①按 s2，长方体有 $4$ 组长、宽、高，算出铁丝总长 $L = 4 \\times (9 + 6 + 3) = 72\\text{ (cm)}$。\n②按 s4，改焊正方体铁丝总长不变，正方体共 $12$ 条相等的棱，故棱长 $a = 72 \\div 12 = 6\\text{ (cm)}$。\n③按 s1，正方体水箱装满水体积 $V = a^3 = 6^3 = 216\\text{ (cm}^3\\text{)}$。\n④按 s3，倒入圆柱量筒水的体积不变，由 $V = S_{\\text{底}}h$ 得水深 $h = 216 \\div 54 = 4\\text{ (cm)}$。严格先后顺序为 s2 → s4 → s1 → s3。',
    pitfall_summary:
      '不要先算长方体的体积 $9 \\times 6 \\times 3 = 162$ 再找正方体的边长。铁丝改焊后，12 条棱的总长不变；橡皮泥换个形状，才是体积不变。',
    core_understanding:
      '想想什么没变。铁丝改焊成另一个框架，棱长总和不变。水倒进别的容器里，没有洒出来，水的体积就不变。',
    extension_tip:
      '长宽高的和相等时，长方体（$9,6,3$）与正方体（$6,6,6$）谁的体积更大？（答：长方体体积 $9 \\times 6 \\times 3 = 162\\text{ cm}^3$，正方体 $216\\text{ cm}^3$，棱长总和相等时正方体体积最大）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '严格数值因果链：铁丝总长 L=4*(9+6+3)=72 (s2) -> 正方体棱长 a=72/12=6 (s4) -> 水体积 V=6³=216 (s1) -> 量筒水深 h=216/54=4 (s3)',
    },
    verify: V,
  },
  {
    id: 'q.geo.solids-cuboid-cylinder.7',
    topic_id: 'geo.solids-cuboid-cylinder',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】把一段实心圆柱形木料削成一个与它等底等高的最大圆锥，已知削成的圆锥体积是 $18\\text{ dm}^3$，那么削去木屑的体积是 $36\\text{ dm}^3$。这个结论正确吗？',
    correct_boolean: true,
    misconception_hint:
      '等底等高时圆柱占 $3$ 份、圆锥占 $1$ 份，削去木屑占 $3 - 1 = 2$ 份，即圆锥体积的 $2$ 倍：$18 \\times 2 = 36\\text{ dm}^3$，结论正确。',
    solving_tip:
      '画 $3$ 格表示原来的圆柱。等底等高的圆锥占 $1$ 格，削掉的木料就占 $2$ 格。',
    explanation:
      '①在与圆柱等底等高的前提下，圆柱体积是最大圆锥体积的 $3$ 倍。若设圆锥体积为 $1$ 份，则原圆柱体积为 $3$ 份，削去木屑的体积为 $3 - 1 = 2$ 份。\n②已知 $1$ 份（圆锥）$= 18\\text{ dm}^3$，则原圆柱体积 $= 18 \\times 3 = 54\\text{ (dm}^3\\text{)}$，削去木屑体积 $= 54 - 18 = 36\\text{ (dm}^3\\text{)}$（或直接 $18 \\times 2 = 36\\text{ dm}^3$）。\n③题目给出削去体积为 $36\\text{ dm}^3$，正确（true）。',
    pitfall_summary:
      '原圆柱的体积是圆锥的 $3$ 倍（$= 54$），削去的部分是圆锥的 $2$ 倍（$= 36$）。题目给的 $18$ 是圆锥的体积，不能再除以 $3$ 得到 $6$。先看清问的是留下的还是削去的。',
    core_understanding:
      '从圆柱里削出一个等底等高的圆锥，体积之比是 $V_{\\text{柱}} : V_{\\text{削去}} : V_{\\text{锥}} = 3 : 2 : 1$。知道其中一个体积，就能按份数算出另外两个。',
    extension_tip:
      '反过来，如果题目说“削去木屑的体积是 $36\\text{ dm}^3$”，原圆柱木料的体积是多少？（答：削去占 $2$ 份对应 $36$，每份 $18$，原圆柱占 $3$ 份 $= 54\\text{ dm}^3$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '等底等高 V_柱 = 3V_锥 = 54 dm³，削去体积 = V_柱 - V_锥 = 2V_锥 = 36 dm³，命题为真',
    },
    verify: V,
  },
  {
    id: 'q.geo.solids-cuboid-cylinder.8',
    topic_id: 'geo.solids-cuboid-cylinder',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '下列关于长方体、正方体、圆柱与圆锥的实际生活应用说法中，正确的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label: '制作一节长 $2\\text{ m}$、横截面是边长 $0.3\\text{ m}$ 正方形的长方体铁皮通风管，只需计算 $4$ 个侧面的面积，两端通风口不封底',
      },
      {
        key: 'B',
        label: '当圆柱的底面周长和高相等时，把它的侧面沿高剪开，展开图一定是一个正方形',
      },
      {
        key: 'C',
        label: '把一根长 $2\\text{ m}$ 的圆柱形木料平行于底面锯成 $3$ 段小圆柱，表面积一共增加了 $4$ 个底面的面积',
      },
      {
        key: 'D',
        label: '一个家用储水箱的容积是 $50\\text{ dm}^3$，换算成毫升是 $5000\\text{ mL}$',
        misconception:
          '立方分米（升）与立方厘米（毫升）之间的进率是 $1000$ 而非 $100$，因此 $50\\text{ dm}^3 = 50\\text{ L} = 50000\\text{ mL}$',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    misconception_hint:
      '注意锯木头规律“段数 $- 1 =$ 锯的次数，每锯 $1$ 次多出 $2$ 个底面”；以及 $1\\text{ dm}^3 = 1\\text{ L} = 1000\\text{ mL}$，D 项少乘了一个 $10$。',
    solving_tip:
      '联系实物结构逐一检验：通风管看两头通不通气，侧面展开看长和宽对应谁，锯木头算锯了几刀，容积换算查进率 $1000$。',
    explanation:
      '①A 中，通风管两端必须开口才能排风，没有上下（或左右）两个端口底面，只需算 $4$ 个侧面铁皮面积，A 正确。\n②B 中，圆柱侧面沿高剪开是长方形，长 $=$ 底面周长，宽 $=$ 高；当底面周长等于高时，长与宽相等，展开图必为正方形，B 正确。\n③C 中，锯成 $3$ 段只需平行底面锯 $3 - 1 = 2$ 刀，每锯 $1$ 刀露出 $2$ 个圆形新切面，共增加 $2 \\times 2 = 4$ 个底面面积，C 正确。\n④D 中，$1\\text{ dm}^3 = 1\\text{ L} = 1000\\text{ mL}$，所以 $50\\text{ dm}^3 = 50000\\text{ mL} \\neq 5000\\text{ mL}$，D 错误。所以选 A、B、C。',
    pitfall_summary:
      'C 项常被误算成增加 $3$ 个或 $6$ 个底面（记住：锯 $n$ 段锯 $n-1$ 次，增加 $2(n-1)$ 个截面）；D 项是把面积单位进率 $100$ 混入体积单位进率 $1000$ 的典型错误。',
    core_understanding:
      '切一刀，原来藏在里面的 $2$ 个相同的面露了出来。把两块拼起来，贴在一起的 $2$ 个面又藏起来了。',
    extension_tip:
      '在 C 项中，如果锯成 $3$ 段后表面积一共增加了 $48\\text{ dm}^2$，原来整根 $2\\text{ m}$（即 $20\\text{ dm}$）长的圆柱木料体积是多少？（答：$1$ 个底面积 $= 48 \\div 4 = 12\\text{ dm}^2$，注意 $2\\text{ m} = 20\\text{ dm}$，$V = 12 \\times 20 = 240\\text{ dm}^3$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'A(通风管算4个侧面)、B(底面周长=高时沿高展开为正方形)、C(锯3段切2刀增4个底面)均正确；D项 50dm³=50000mL 故错误',
    },
    verify: V,
  },
  {
    id: 'q.geo.solids-cuboid-cylinder.9',
    topic_id: 'geo.solids-cuboid-cylinder',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '请将左侧四个立体图形问题与右侧对应的精确结果一对一配对（右侧含 $1$ 个易错干扰项，圆周率 $\\pi$ 取 $3.14$）：',
    left_items: [
      { id: 'L1', label: '长 $10\\text{ dm}$、横截面为边长 $2\\text{ dm}$ 正方形的长方体铁皮通风管，所需铁皮面积' },
      { id: 'L2', label: '底面半径 $2\\text{ dm}$、高 $5\\text{ dm}$ 的实心圆柱体钢件体积' },
      { id: 'L3', label: '体积为 $24\\text{ dm}^3$、底面积为 $12\\text{ dm}^2$ 的圆锥体木模的高' },
      { id: 'L4', label: '底面积 $30\\text{ dm}^2$ 的圆柱水桶放入石块完全浸没（未溢水），水面上升 $0.8\\text{ dm}$，石块体积' },
    ],
    right_options: [
      { id: 'R1', label: '$62.8\\text{ dm}^3$' },
      { id: 'R2', label: '$24\\text{ dm}^3$' },
      { id: 'R3', label: '$2\\text{ dm}$' },
      { id: 'R4', label: '$80\\text{ dm}^2$' },
      { id: 'R5', label: '$6\\text{ dm}$' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R4' },
      { left_id: 'L2', right_id: 'R1' },
      { left_id: 'L3', right_id: 'R5' },
      { left_id: 'L4', right_id: 'R2' },
    ],
    misconception_hint:
      'R3（$2\\text{ dm}$）是直接用 $24 \\div 12$ 算出的。求圆锥的高，要先把体积乘 $3$，再除以底面积。',
    solving_tip:
      '先按单位分类：铁皮面积配 $\\text{dm}^2$（L1），两个体积配 $\\text{dm}^3$（L2、L4），圆锥的高配 $\\text{dm}$（L3，牢记先乘 $3$ 再除以底面积）。',
    explanation:
      '①L1 只算通风管的 $4$ 个侧面。横截面是边长 $2\\text{ dm}$ 的正方形，4 个侧面完全相同，总面积 $= 4 \\times (2 \\times 10) = 80\\text{ (dm}^2\\text{)}$，配 R4。\n②L2 的圆柱体积是 $V = \\pi r^2 h = 3.14 \\times 2^2 \\times 5 = 3.14 \\times 20 = 62.8\\text{ (dm}^3\\text{)}$，配 R1。\n③L3 用圆锥的体积求高，得到 $h = 3V \\div S = 3 \\times 24 \\div 12 = 72 \\div 12 = 6\\text{ (dm)}$，配 R5（R3 的 $2\\text{ dm}$ 为忘乘 $3$ 的干扰项）。\n④L4 用底面积乘水面升高的高度，得到 $V_{\\text{石}} = S_{\\text{底}} \\times \\Delta h = 30 \\times 0.8 = 24\\text{ (dm}^3\\text{)}$，配 R2。',
    pitfall_summary:
      'L3 已知圆锥的 $V$ 和 $S$ 求 $h$，漏乘 $3$ 就会错选 R3 的 $2\\text{ dm}$。L1 的通风管两端开口，把两头也算进去就会得到 $88\\text{ dm}^2$。',
    core_understanding:
      '通风管两头开口，只算 $4$ 个面。圆柱体积用 $\\pi r^2 h$，圆锥求高用 $h = 3V \\div S$，石块的体积可以用排水法算：$V = S_{\\text{底}}\\Delta h$。',
    extension_tip:
      '在 L4 中，如果改把石块从水中捞出，桶内水面会下降多少分米？（答：取出与放入体积等价，水面同样下降 $\\Delta h = 24 \\div 30 = 0.8\\text{ dm}$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'L1: 4*2*10=80dm²(R4); L2: 3.14*4*5=62.8dm³(R1); L3: 24*3/12=6dm(R5); L4: 30*0.8=24dm³(R2); R3(2dm)为圆锥求高忘乘3干扰项',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'math-prim-geo2-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
