import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 课程扩充教研组（双人核验）',
  date: '2026-12-08',
};

const TOPICS: Topic[] = [
  {
    id: 'geo.trapezoid-circle-area',
    subject: 'math',
    name: '梯形与组合图形面积、圆的周长与圆及圆环面积',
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
        '梯形与土地面积：$S_{\\text{梯}} = (a + b)h \\div 2$；大面积进率记准 $1\\text{ km}^2 = 100$ 公顷 $= 1000000\\text{ m}^2$（$1$ 公顷 $= 10000\\text{ m}^2$）。',
        '圆与半圆周长：整圆周长 $C = \\pi d = 2\\pi r$；半圆周长等于圆弧长加封口直径，即 $C_{\\text{半圆}} = \\pi r + 2r = 5.14r$（取 $\\pi = 3.14$，直径 $2r$ 绝不能漏！）。',
        '圆与圆环面积：整圆面积 $S = \\pi r^2$；圆环面积等于外圆减内圆，即 $S_{\\text{环}} = \\pi(R^2 - r^2)$（先各自平方再相减，绝不是 $\\pi(R - r)^2$！）。',
        '方圆经典组合（取 $\\pi = 3.14$）：外方内圆（正方形边长 $2r$）四角空隙 $= 0.86r^2$；外圆内方（圆内最大正方形对角线 $2r$，面积 $2r^2$）弓形空隙 $= 1.14r^2$。',
      ],
      steps: [
        '第一步【圈单位与找半径】：先核对各长度单位是否一致（涉及公顷、平方千米牢记 $10000$ 与 $100$ 的进率）；凡是圆的计算，无论给直径 $d$ 还是周长 $C$，先统一算出半径 $r$。',
        '第二步【辨周长还是面积】：求周长时用手指沿封闭图形外边界走一圈，把所有弯弧和直边相加；求组合面积时标清是“分割相加”还是“添补相减”。',
        '第三步【套公式与提公因式】：梯形面积勿忘“$\\div 2$”；圆环面积优先算 $3.14 \\times (R^2 - r^2)$，只做一次小数乘法，大幅降低竖式计算出错率。',
        '第四步【查量纲与估量级】：周长带长度单位，面积带平方单位；圆面积大约是 $r^2$ 的 $3$ 倍多一点，若结果差十倍或少加直径可立刻察觉。',
      ],
      pitfall:
        '三大高频重灾区：① 求“半圆的周长”时只算圆周长的一半 $\\pi r$，漏加底部封口的直径 $2r$；② 求圆环面积时把 $\\pi(R^2 - r^2)$ 误算成 $\\pi(R - r)^2$，或把内圆直径直接加上环宽当作外圆半径；③ 把公顷与平方米的进率 $10000$ 误记成普通面积单位间的 $100$！',
      parent_tip:
        "把一张圆形纸片对折成半圆，让孩子用手指沿半圆边缘摸一圈，问：“除了弯弯的弧，手指还走过了哪条边？”孩子会发现还有一条直径，所以半圆的周长是 πr＋2r，不能只写 πr。",
      worked_example: {
        problem:
          '社区公园有一块圆形草坪，直径是 $12\\text{ m}$，工人叔叔在草坪外围紧贴边缘修了一条宽 $2\\text{ m}$ 的环形塑胶步道。求这条环形塑胶步道的面积是多少平方米？（$\\pi$ 取 $3.14$）',
        walkthrough: [
          '先将内圆直径换算为内圆半径：$r = 12 \\div 2 = 6\\text{ (m)}$（切记不能直接拿直径 $12$ 加环宽！）。',
          '求出外圆半径：外圆半径等于内圆半径加步道宽度，即 $R = 6 + 2 = 8\\text{ (m)}$。',
          '利用圆环面积公式先算内外半径的平方差：$R^2 - r^2 = 8^2 - 6^2 = 64 - 36 = 28\\text{ (m}^2\\text{)}$。',
          '乘圆周率得出步道面积：$S = 3.14 \\times 28 = 87.92\\text{ (m}^2\\text{)}$。',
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
    name: '长方体正方体与圆柱圆锥的表面积、体积及排水法',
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
        '圆柱与圆锥体积：圆柱体积 $V = \\pi r^2 h$；等底等高圆锥体积 $V = \\frac{1}{3}Sh = \\frac{1}{3}\\pi r^2 h$，反求圆锥的高或底面积时必须先乘 $3$：$h = 3V \\div S$，$S = 3V \\div h$！',
      ],
      steps: [
        '第一步【辨问题与数面数】：先圈出求的是“棱长总和（铁丝框架）”、“表面积（铁皮/玻璃，先数清有几个面）”还是“体积/容积”，并先把长度与容积单位统一。',
        '第二步【定底面与算高差】：遇到圆柱先算出底面半径 $r$；遇到排水法，必须用容器的底面积乘“水面升降高度差 $\\Delta h$”（完全浸没且未溢水时与原有水深无关）。',
        '第三步【锁紧三分之一与三倍】：见“求圆锥体积”立刻在算式最前面写 $\\frac{1}{3} \\times$；见“已知圆锥体积反求高或底面积”立刻先写 $3 \\times V$，杜绝中途遗忘。',
        '第四步【核进率与代回验算】：相邻体积单位（$\\text{m}^3, \\text{dm}^3, \\text{cm}^3$）进率是 $1000$；求出圆锥的高后代回 $\\frac{1}{3}Sh$ 口算检验是否等于已知体积。',
      ],
      pitfall:
        '四大高频失分点：① 无盖鱼缸（$5$ 个面）、通风管（$4$ 个面）、无盖圆柱水桶（$1$ 个底面）盲目套用完整表面积公式多算不存在的面；② 求圆锥体积忘乘 $\\frac{1}{3}$，或已知圆锥体积和底面积反求高时直接用 $V \\div S$ 忘先乘 $3$；③ 排水法误拿放入物体后的总水深代替上升高度差 $\\Delta h$；④ 把 $\\text{dm}^3$ 与 $\\text{cm}^3$ 的进率 $1000$ 错当成 $100$。',
      parent_tip:
        "指着家里的水杯问孩子：“做一个没有盖的杯子，底面要算几个？”再问：“圆锥和圆柱底面积相同、体积也相同，圆锥的高是圆柱的几倍？”能答出“1 个”和“3 倍”，说明最容易错的两点掌握了。",
      worked_example: {
        problem:
          '工地上有一个圆锥形沙堆，底面直径是 $6\\text{ m}$，高是 $1.5\\text{ m}$。如果把这堆沙子全部铺在一条宽 $5\\text{ m}$ 的平直跑道基层上，铺沙厚度为 $0.03\\text{ m}$，能铺多少米长？（$\\pi$ 取 $3.14$）',
        walkthrough: [
          '先求圆锥沙堆底面半径：$r = 6 \\div 2 = 3\\text{ (m)}$。',
          '计算圆锥沙堆体积（切记乘 $\\frac{1}{3}$）：$V = \\frac{1}{3} \\times 3.14 \\times 3^2 \\times 1.5 = 14.13\\text{ (m}^3\\text{)}$。',
          '利用等积变形原理，沙子铺成长方体薄层后体积不变：$V_{\\text{长方体}} = \\text{长} \\times \\text{宽} \\times \\text{厚} = 14.13\\text{ m}^3$。',
          '反求铺沙长度：$a = 14.13 \\div (5 \\times 0.03) = 14.13 \\div 0.15 = 94.2\\text{ (m)}$。',
        ],
        answer: '94.2 米',
      },
      mistake_contrast: {
        wrong:
          '圆锥体积是 $36\\text{ cm}^3$，底面积是 $12\\text{ cm}^2$，求高：$h = 36 \\div 12 = 3\\text{ (cm)}$',
        correct:
          '圆锥体积是 $36\\text{ cm}^3$，底面积是 $12\\text{ cm}^2$，求高：$h = 36 \\times 3 \\div 12 = 108 \\div 12 = 9\\text{ (cm)}$',
        analysis:
          '由圆锥体积公式 $V = \\frac{1}{3}Sh$ 两边同乘 $3$ 得 $3V = Sh$（即先还原为等底等高圆柱的体积），再除以底面积才得 $h = 3V \\div S$。直接用 $V \\div S$ 算出的是等底等体积圆柱的高，只有圆锥真实高度的 $\\frac{1}{3}$！',
      },
      quick_checks: [
        {
          question: '圆柱的侧面沿高剪开展开后如果正好是一个正方形，说明圆柱的什么和什么相等？',
          answer:
            '说明圆柱的底面周长（$2\\pi r$）和圆柱的高（$h$）相等，注意绝不是底面直径和高相等！',
        },
        {
          question:
            '用排水法测一块完全浸没且未溢水的鹅卵石体积时，原来水深 $10\\text{ cm}$、放入后水深 $13\\text{ cm}$，应该用哪个高度乘容器底面积？',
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
      '先抓住题干末尾的单位“公顷”！先用梯形面积公式 $S = (a + b)h \\div 2$ 算出平方米数，再除以进率 $10000$ 换算为公顷。',
    explanation:
      '① 计算梯形上、下底之和：$180 + 320 = 500\\text{ (m)}$。\n② 代入梯形面积公式求平方米数：$S = 500 \\times 160 \\div 2 = 80000 \\div 2 = 40000\\text{ (m}^2\\text{)}$。\n③ 将平方米换算为公顷：因为 $1\\text{ 公顷} = 10000\\text{ m}^2$，低级单位化高级单位除以进率，得 $40000 \\div 10000 = 4\\text{ (公顷)}$。\n④ 验算：$4\\text{ 公顷} = 40000\\text{ m}^2$，$40000 \\times 2 \\div 160 = 500\\text{ m} = 180 + 320$，完全吻合。',
    pitfall_summary:
      '最常见两处失误：一是算梯形面积时漏掉“$\\div 2$”算成 $80000\\text{ m}^2$；二是把公顷与平方米的进率误当成 $100$，错填成 $400$ 公顷。',
    core_understanding:
      '两个完全相同的梯形可拼成底为 $(a+b)$、高为 $h$ 的平行四边形，故梯形面积必须除以 $2$；边长 $100\\text{ m}$ 的正方形面积为 $1$ 公顷，故 $1\\text{ 公顷} = 10000\\text{ m}^2$。',
    extension_tip:
      '追问：多少块这样 $4$ 公顷的试验田拼在一起，总面积刚好是 $1$ 平方千米？（答案：$1\\text{ km}^2 = 100$ 公顷，$100 \\div 4 = 25$ 块。）',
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
      '看见“半圆的周长”立刻画图描边：封闭半圆的边界由“一条半圆弧 $+$ 一条封口直径”组成，公式确定 $C_{\\text{半圆}} = \\pi r + 2r$！',
    explanation:
      '① 计算半圆弧的长度（整圆周长的一半）：$L_{\\text{弧}} = \\pi r = 3.14 \\times 5 = 15.7\\text{ (cm)}$。\n② 计算底部封口直径的长度：$d = 2r = 2 \\times 5 = 10\\text{ (cm)}$。\n③ 相加得半圆周长：$C_{\\text{半圆}} = 15.7 + 10 = 25.7\\text{ (cm)}$。\n④ 快捷口诀验算：当 $\\pi = 3.14$ 时，$C_{\\text{半圆}} = (\\pi + 2)r = 5.14 \\times 5 = 25.7\\text{ (cm)}$，故正确选项为 C。',
    pitfall_summary:
      '“半圆的周长”绝不等于“圆周长的一半”！圆周长的一半只是弯弯的弧线 $\\pi r$，而半圆是封闭图形，必须加上剪开处露出的那条直径 $2r$。',
    core_understanding:
      '周长的本质是封闭图形一周所有边界线的总长度。把整圆剪成两个半圆，总弧长不变，但中间多剪开了一刀，两个半圆周长之和比整圆周长多出 $2$ 条直径。',
    extension_tip:
      '追问：反之，已知一个半圆的周长是 $15.42\\text{ cm}$（$\\pi$ 取 $3.14$），它的半径是多少？（答案：由 $5.14r = 15.42$ 得 $r = 15.42 \\div 5.14 = 3\\text{ cm}$。）',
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
      '抓住“向内挖去”确定用添补相减法：剩余面积 $=$ 直角梯形面积 $-$ 半圆面积；注意垂直腰 $6\\text{ cm}$ 是半圆的直径而非半径！',
    explanation:
      '① 先求完整直角梯形的面积：$S_{\\text{梯}} = (8 + 12) \\times 6 \\div 2 = 20 \\times 6 \\div 2 = 60\\text{ (cm}^2\\text{)}$。\n② 求挖去半圆的半径：半圆以长 $6\\text{ cm}$ 的垂直腰为直径，故 $r = 6 \\div 2 = 3\\text{ (cm)}$。\n③ 求挖去半圆的面积：$S_{\\text{半圆}} = 3.14 \\times 3^2 \\div 2 = 28.26 \\div 2 = 14.13\\text{ (cm}^2\\text{)}$。\n④ 相减得剩余面积：$S = 60 - 14.13 = 45.87\\text{ (cm}^2\\text{)}$。验算：$45.87 + 14.13 = 60\\text{ cm}^2$，计算无误。',
    pitfall_summary:
      '两个易错点：一是直接把直径 $6\\text{ cm}$ 当半径代入 $\\pi r^2$；二是求半圆面积时忘记除以 $2$，误减了整圆面积 $28.26\\text{ cm}^2$。',
    core_understanding:
      '处理多边形与圆的组合图形，核心是“化复合为基本”：有凹口用“大减小”，有凸起用“分块加”，且共享边往往就是圆的直径或半径桥梁。',
    extension_tip:
      '追问：如果把挖去的半圆改成向外拼接在垂直腰外侧，拼成的新图形总面积是多少？（答案：$60 + 14.13 = 74.13\\text{ cm}^2$。）',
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
      '圆环面积等于外圆面积减内圆面积 $\\pi R^2 - \\pi r^2$，提取公因式 $\\pi$ 后是 $\\pi(R^2 - r^2)$，平方差不等于差的平方！',
    solving_tip:
      '逐行核对公式原型：圆环是由大圆挖去同心小圆得到的，面积差为 $\\pi R^2 - \\pi r^2$，重点检查第二步括号里的平方位置是否正确。',
    explanation:
      '① 定位错误步骤：第一步读取 $R = 5\\text{ cm}$、$r = 3\\text{ cm}$ 无误；第二步把圆环面积公式 $\\pi(R^2 - r^2)$ 错写成了 $\\pi(R - r)^2$，故最早出错在 step2。\n② 代数对比：$R^2 - r^2 = 5^2 - 3^2 = 25 - 9 = 16$，而 $(R - r)^2 = (5 - 3)^2 = 4$，两者相差整整 $12$！\n③ 正确计算：$S = 3.14 \\times (25 - 9) = 3.14 \\times 16 = 50.24\\text{ (cm}^2\\text{)}$，对应正确订正项 B。\n④ 分开验算：外圆面积 $3.14 \\times 25 = 78.5$，内圆面积 $3.14 \\times 9 = 28.26$，$78.5 - 28.26 = 50.24\\text{ cm}^2$。',
    pitfall_summary:
      '初学者极易凭直觉把 $R^2 - r^2$ 偷懒算成 $(R - r)^2$（即拿环宽直接平方乘 $\\pi$），实际上 $(R-r)^2$ 只是半径为环宽的小圆面积，远小于真实圆环面积。',
    core_understanding:
      '乘法分配律只能提取公因数 $\\pi$：$\\pi R^2 - \\pi r^2 = \\pi(R^2 - r^2)$；到了初中还会学到平方差公式 $R^2 - r^2 = (R + r)(R - r)$，比 $(R - r)^2$ 多乘了 $(R+r)/(R-r)$ 倍。',
    extension_tip:
      '追问：如果题目改给“内圆直径是 $6\\text{ cm}$，环宽是 $2\\text{ cm}$”，外圆半径 $R$ 是多少？（答案：先算 $r = 6 \\div 2 = 3\\text{ cm}$，再算 $R = 3 + 2 = 5\\text{ cm}$，切勿用 $6 + 2$！）',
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
      '“外圆内方”中正方形边长未知，破题关键是连对角线！正方形的对角线就是圆的直径 $2r$，将正方形劈成两个底为 $2r$、高为 $r$ 的三角形来求面积。',
    explanation:
      '① 求外圆的面积：$S_{\\text{圆}} = 3.14 \\times 6^2 = 3.14 \\times 36 = 113.04\\text{ (dm}^2\\text{)}$。\n② 求圆内最大正方形的面积：连接一条对角线（长等于直径 $2 \\times 6 = 12\\text{ dm}$），把正方形分成两个底为 $12\\text{ dm}$、高为 $6\\text{ dm}$ 的等腰直角三角形，故 $S_{\\text{正}} = 2 \\times (12 \\times 6 \\div 2) = 72\\text{ (dm}^2\\text{)}$。\n③ 相减得四个弓形空隙总面积：$S_{\\text{空隙}} = 113.04 - 72 = 41.04\\text{ (dm}^2\\text{)}$。\n④ 比例系数验算：外圆内方空隙 $= (\\pi - 2)r^2 = 1.14 \\times 36 = 41.04\\text{ (dm}^2\\text{)}$，故选 D。',
    pitfall_summary:
      '切忌卡在“求不出正方形边长”上，更不能把圆的半径 $r$ 或直径 $2r$ 直接当成圆内接正方形的边长；直径 $2r$ 是内接正方形的对角线而非边长！',
    core_understanding:
      '对比记忆方圆双模型（取 $\\pi = 3.14$）：外方内圆时正方形边长 $= 2r$、面积 $= 4r^2$，空隙 $= 0.86r^2$；外圆内方时正方形对角线 $= 2r$、面积 $= 2r^2$，空隙 $= 1.14r^2$。',
    extension_tip:
      '追问：若在该圆外面再套一个紧贴圆周的最小大正方形（外方内圆），大正方形面积是圆内小正方形面积的几倍？（答案：$4r^2 \\div 2r^2 = 2$ 倍！）',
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
      '必须先由已知周长求出内圆半径 $r$，才能加路宽得外圆半径 $R$，再算平方差 $R^2 - r^2$，最后乘 $\\pi$！',
    solving_tip:
      '顺着未知量的依赖链条排顺序：题目只给了周长和路宽，没给半径，所以第一步必须从周长破局反求内圆半径 $r$！',
    explanation:
      '① 第一步（s3）：已知内圆周长 $C = 25.12\\text{ m}$，由 $r = C \\div \\pi \\div 2$ 算出内圆半径 $r = 25.12 \\div 3.14 \\div 2 = 4\\text{ (m)}$。\n② 第二步（s1）：有了内圆半径 $4\\text{ m}$，加上外围路宽 $1\\text{ m}$，得到外圆半径 $R = 4 + 1 = 5\\text{ (m)}$。\n③ 第三步（s4）：先算括号内的平方差 $R^2 - r^2 = 25 - 16 = 9\\text{ (m}^2\\text{)}$。\n④ 第四步（s2）：乘 $\\pi = 3.14$ 得环形小路面积 $3.14 \\times 9 = 28.26\\text{ (m}^2\\text{)}$，故唯一正确顺序为 s3 → s1 → s4 → s2。',
    pitfall_summary:
      '常见失误是反求内圆半径时只除以 $3.14$ 得 $8\\text{ m}$（求成了直径 $d$），忘记再除以 $2$，直接拿 $8 + 1 = 9$ 当外圆半径导致全题算错。',
    core_understanding:
      '半径 $r$ 是圆的唯一核心参数：无论题目给的是直径 $d$ 还是周长 $C$，解决圆与圆环面积问题的标准动作永远是“先归一化求出半径 $r$”。',
    extension_tip:
      '追问：如果要在这条石子小路的最外圈装一圈防护栏杆，栏杆长多少米？（答案：即求外圆周长 $2 \\times 3.14 \\times 5 = 31.4\\text{ m}$。）',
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
      '虽然算出的数字都是 $12.56$，但周长的单位是长度单位 $\\text{cm}$，面积的单位是面积单位 $\\text{cm}^2$，不同类量不能比较大小或说相等！',
    solving_tip:
      '遇到“周长和面积相等”或“表面积和体积相等”的判断题，立刻盯住两个量的单位（量纲）是否是同一种物理/几何量！',
    explanation:
      '① 核查数值：当 $r = 2\\text{ cm}$、$\\pi$ 取 $3.14$ 时，周长 $C = 12.56\\text{ cm}$，面积 $S = 12.56\\text{ cm}^2$，两者的纯数值确实都是 $12.56$。\n② 核查量纲与意义：周长表示绕圆一周边界线的长短（一维长度量，单位 $\\text{cm}$），面积表示圆面所占平面的大小（二维面积量，单位 $\\text{cm}^2$），意义与度量单位完全不同，根本无法画等号。\n③ 换单位反证：若把 $r = 2\\text{ cm}$ 改写成 $r = 20\\text{ mm}$，则周长变为 $125.6\\text{ mm}$，而面积变为 $1256\\text{ mm}^2$，连数值也立刻不再相同！故原说法错误（false）。',
    pitfall_summary:
      '很多同学只看算式得数都是 $12.56$ 就草率判对，忽略了数学中只有“同类量（相同量纲）”才能比较大小或判定相等。',
    core_understanding:
      '物理与几何中的“量 $=$ 数值 $\\times$ 单位”。离开单位谈两个不同维度的几何量相等在概念上不成立，换一套单位制数值关系就会改变。',
    extension_tip:
      '追问：同样道理，“棱长为 $6\\text{ cm}$ 的正方体，它的表面积和体积相等”这句话对吗？（答案：同样错误！$216\\text{ cm}^2$ 与 $216\\text{ cm}^3$ 量纲不同，不能说相等。）',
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
      '重点审视 D 项：圆面积推导剪拼成近似长方形时，上下两条长之和等于圆周长 $2\\pi r$，左右还多出两条半径 $2r$，周长变大了！',
    solving_tip:
      '逐项用公式或定义核验：土地单位查进率（$100$ 与 $10000$），倍数变化看一次方还是平方，梯形看 $(a+b)$ 整体，圆剪拼看边界增减。',
    explanation:
      '① 核验 A：边长 $1000\\text{ m}$ 的正方形面积是 $1\\text{ km}^2 = 1000000\\text{ m}^2$，又因 $1\\text{ 公顷} = 10000\\text{ m}^2$，故 $1\\text{ km}^2 = 100$ 公顷，A 正确。\n② 核验 B：设新半径为 $3r$，新周长 $2\\pi(3r) = 3 \\times (2\\pi r)$（扩大到 $3$ 倍），新面积 $\\pi(3r)^2 = 9\\pi r^2$（扩大到 $3^2 = 9$ 倍），B 正确。\n③ 核验 C：新上下底之和为 $(a + 2) + (b - 2) = a + b$，高 $h$ 不变，由 $S = (a + b)h \\div 2$ 知面积不变，C 正确。\n④ 核验 D：剪拼成近似长方形后面积仍为 $\\pi r^2$，但长方形周长 $= 2\\pi r + 2r$，比圆周长多了 $2r$，D 错误。故正确选项为 A、B、C。',
    pitfall_summary:
      'B 项易错选成面积也扩大 $3$ 倍或扩大 $6$ 倍（把 $3^2$ 算成 $3 \\times 2$）；D 项是教材推导圆面积公式时的经典考题，极易忽略多出来的两条半径。',
    core_understanding:
      '在相似几何图形中，所有一维长度量（半径、直径、周长）成相同倍数 $k$ 缩放，而所有二维面积量成平方倍数 $k^2$ 缩放。',
    extension_tip:
      '追问：在 D 项中，如果剪拼成的近似长方形周长比原来圆的周长多出 $8\\text{ cm}$，原来圆的半径是多少？（答案：多出的就是 $2r = 8\\text{ cm}$，故 $r = 4\\text{ cm}$！）',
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
      '特别小心 R2（$6.28\\text{ cm}$）是计算半圆周长时漏加直径 $4\\text{ cm}$ 得到的典型错解！',
    solving_tip:
      '先看单位做快速分流：面积配 $\\text{cm}^2$（L1、L3），周长配 $\\text{cm}$（L2），土地换算配“公顷”（L4），再精细核对数值排掉干扰项。',
    explanation:
      '① 计算 L1（外方内圆）：正方形边长 $4\\text{ cm}$，则内切圆直径 $4\\text{ cm}$、半径 $r = 2\\text{ cm}$，四角阴影面积 $= 4^2 - 3.14 \\times 2^2 = 16 - 12.56 = 3.44\\text{ (cm}^2\\text{)}$，配 R3。\n② 计算 L2（半圆周长）：直径 $d = 4\\text{ cm}$、半径 $r = 2\\text{ cm}$，周长 $=$ 半圆弧 $+$ 直径 $= 3.14 \\times 2 + 4 = 6.28 + 4 = 10.28\\text{ (cm)}$，配 R5（R2 漏加直径为干扰项）。\n③ 计算 L3（梯形面积）：$S = (3 + 5) \\times 4 \\div 2 = 16\\text{ (cm}^2\\text{)}$，配 R1。\n④ 计算 L4（土地换算）：$1\\text{ km}^2 = 100$ 公顷，故 $0.08 \\times 100 = 8$ 公顷，配 R4。',
    pitfall_summary:
      'L2 最容易误配给 R2（$6.28\\text{ cm}$），再次印证“半圆周长必须加直径”；L1 若把正方形边长 $4\\text{ cm}$ 误当成圆的半径也会算错。',
    core_understanding:
      '本组配对浓缩了本节点四大核心运算：梯形面积公式、平方千米与公顷百倍进率、含直径的封闭半圆周长以及外方内圆 $0.86r^2$ 模型。',
    extension_tip:
      '追问：在 L1 中，圆的面积占外围正方形面积的百分之几？（答案：$12.56 \\div 16 = 0.785 = 78.5\\%$，所有外方内圆中圆都占正方形的 $\\frac{\\pi}{4} \\approx 78.5\\%$！）',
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
      '第一眼圈出关键词“无盖”！无盖长方体鱼缸没有顶面，只需算 $1$ 个底面（长 $\\times$ 宽）加上前后左右 $4$ 个侧面的面积。',
    explanation:
      '① 分析面的构成：无盖鱼缸共 $5$ 个玻璃面，包含 $1$ 个底面（$a \\times b$）、前后面各 $1$ 个（$2 \\times a \\times h$）、左右面各 $1$ 个（$2 \\times b \\times h$）。\n② 计算底面面积：$8 \\times 5 = 40\\text{ (dm}^2\\text{)}$。\n③ 计算四个侧面总面积：$2 \\times (8 \\times 6 + 5 \\times 6) = 2 \\times (48 + 30) = 2 \\times 78 = 156\\text{ (dm}^2\\text{)}$。\n④ 求和得总面积：$40 + 156 = 196\\text{ (dm}^2\\text{)}$。\n⑤ 换法验算：完整 $6$ 个面表面积为 $2 \\times (40 + 48 + 30) = 236\\text{ dm}^2$，减去顶面 $40\\text{ dm}^2$ 得 $236 - 40 = 196\\text{ dm}^2$，完全一致。',
    pitfall_summary:
      '最常见两类错法：一是盲目套完整表面积公式 $2(ab+ah+bh)$ 算成 $236\\text{ dm}^2$（多算了顶盖）；二是减错了面，误减了一个前侧面 $48\\text{ dm}^2$。',
    core_understanding:
      '解决生活化长正方体表面积问题，必须养成“先想实物缺哪几个面，再列对应长宽/长高/宽高组合”的习惯：鱼缸游泳池算 $5$ 面，烟囱通风管算 $4$ 面。',
    extension_tip:
      '追问：这个鱼缸最多能装多少升水（玻璃厚度忽略不计）？（答案：$V = 8 \\times 5 \\times 6 = 240\\text{ dm}^3 = 240\\text{ L}$。）',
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
      '审题连闯两关：① 看见“底面直径 $6\\text{ cm}$”先除以 $2$ 得半径 $r = 3\\text{ cm}$；② 看见“圆锥体积”立刻在算式开头写上 $\\frac{1}{3} \\times$！',
    explanation:
      '① 由直径求底面半径：$r = 6 \\div 2 = 3\\text{ (cm)}$。\n② 计算圆锥底面积：$S = \\pi r^2 = 3.14 \\times 3^2 = 28.26\\text{ (cm}^2\\text{)}$。\n③ 代入圆锥体积公式（先约分更简便）：$V = \\frac{1}{3}Sh = \\frac{1}{3} \\times 3.14 \\times 9 \\times 10 = 3.14 \\times 3 \\times 10 = 94.2\\text{ (cm}^3\\text{)}$。\n④ 对照检验：等底等高圆柱体积为 $282.6\\text{ cm}^3$，$282.6 \\div 3 = 94.2\\text{ cm}^3$，故正确选项为 A。',
    pitfall_summary:
      'B 项 $282.6$ 是圆锥考题最常见的错误——算完底面积乘高太顺手，最后忘了除以 $3$；算圆锥体积时把 $\\frac{1}{3}$ 写在算式最左侧能有效防漏。',
    core_understanding:
      '实验倒水/倒沙法证明：等底等高的圆锥容积恰好是圆柱容积的 $\\frac{1}{3}$，即 $V_{\\text{锥}} = \\frac{1}{3}V_{\\text{柱}} = \\frac{1}{3}\\pi r^2 h$。',
    extension_tip:
      '追问：如果每立方厘米铁重 $7.8$ 克，这个圆锥铁块重多少克？（答案：$94.2 \\times 7.8 = 734.76$ 克。）',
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
      '先统一容积与体积单位（$1\\text{ L} = 1000\\text{ cm}^3$）！完全浸没且未溢水时，可用“水与石总体积 $-$ 水的体积”，或先求原水深再用 $S_{\\text{底}} \\times \\Delta h$。',
    explanation:
      '① 统一单位：因为 $1\\text{ L} = 1\\text{ dm}^3 = 1000\\text{ cm}^3$，所以倒入水的体积 $V_{\\text{水}} = 6 \\times 1000 = 6000\\text{ (cm}^3\\text{)}$。\n② 求水槽底面积与放入前水深：$S_{\\text{底}} = 25 \\times 20 = 500\\text{ (cm}^2\\text{)}$，原水深 $h_1 = 6000 \\div 500 = 12\\text{ (cm)}$。\n③ 求水面上升高度差：$\\Delta h = 15 - 12 = 3\\text{ (cm)}$。\n④ 用排水法公式求奇石体积：$V_{\\text{石}} = S_{\\text{底}} \\times \\Delta h = 500 \\times 3 = 1500\\text{ (cm}^3\\text{)}$。\n⑤ 整体法交叉验算：放入后水与石总体积 $= 25 \\times 20 \\times 15 = 7500\\text{ cm}^3$，$7500 - 6000 = 1500\\text{ cm}^3$，完全吻合！',
    pitfall_summary:
      '常见两处陷阱：一是把 $6\\text{ L}$ 误换算成 $600\\text{ cm}^3$（记错进率）；二是直接拿变化后的总水深 $15\\text{ cm}$ 乘底面积得 $7500\\text{ cm}^3$，把水也算进了石头体积里。',
    core_understanding:
      '阿基米德排水法的本质是“空间等价替换”：不规则石块占据了水下的空间，把等体积的水向上推高了一层标准长方体（或圆柱）水柱 $S_{\\text{底}} \\times \\Delta h$。',
    extension_tip:
      '追问：如果这个水槽的总高度只有 $14\\text{ cm}$，放入这块 $1500\\text{ cm}^3$ 的奇石后会溢出多少毫升水？（答案：水面本该升到 $15\\text{ cm}$，超出 $1\\text{ cm}$，溢出 $500 \\times 1 = 500\\text{ cm}^3 = 500\\text{ mL}$！）',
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
        misconception: '逆运算方向反了，反求圆锥的高应把体积先乘 $3$ 而不是再除以 $3$',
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
      '由 $V = \\frac{1}{3}Sh$ 两边同乘 $3$ 得 $3V = Sh$，因此已知圆锥体积和底面积反求高时，必须先把体积乘 $3$ 再除以底面积！',
    solving_tip:
      '重点盯防“已知圆锥体积反求高或底面积”那一步！正向求圆锥体积要乘 $\\frac{1}{3}$，逆向求高就必须先乘 $3$ 还原成等底等高圆柱的体积。',
    explanation:
      '① 逐行排查：第一步利用橡皮泥变形前后体积守恒得 $V = 75.36\\text{ cm}^3$ 正确；第二步求圆锥底面积 $S = 3.14 \\times 9 = 28.26\\text{ cm}^2$ 正确；第三步直接用 $V \\div S$ 漏掉了先乘 $3$，故最早出错在 step3。\n② 正确逆推：由 $V = \\frac{1}{3}Sh$ 得 $h = 3V \\div S = 75.36 \\times 3 \\div 28.26 = 226.08 \\div 28.26 = 8\\text{ (cm)}$，对应选项 C。\n③ 代回验算：$\\frac{1}{3} \\times 28.26 \\times 8 = 9.42 \\times 8 = 75.36\\text{ cm}^3$，与原橡皮泥体积完全一致！',
    pitfall_summary:
      '正向漏乘 $\\frac{1}{3}$ 和逆向漏乘 $3$ 是圆锥单元孪生错题王！只要养成“列方程 $\\frac{1}{3} \\times 28.26 \\times h = 75.36$”或“算完代回验算”的习惯就能百分百防错。',
    core_understanding:
      '体积相等、底面积也相等的圆柱和圆锥，圆锥由于向上收尖，高度必须达到圆柱高度的 $3$ 倍才能装下同样多的体积（等积等底则 $h_{\\text{锥}} = 3h_{\\text{柱}}$）。',
    extension_tip:
      '追问：原圆柱形橡皮泥如果底面半径也是 $3\\text{ cm}$，它原来的高是多少厘米？（答案：$h_{\\text{柱}} = 75.36 \\div 28.26 = \\frac{8}{3}\\text{ cm}$，恰好是捏成圆锥高 $8\\text{ cm}$ 的 $\\frac{1}{3}$！）',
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
      '抓住展开图桥梁：“展开长方形的长 $=$ 圆柱底面周长 $2\\pi r$”！先由 $25.12$ 反求出底面半径 $r$，再用“侧面积 $+ 2 \\times$ 底面积”求完整表面积。',
    explanation:
      '① 求圆柱侧面积：侧面展开长方形面积即为侧面积，$S_{\\text{侧}} = 25.12 \\times 10 = 251.2\\text{ (cm}^2\\text{)}$。\n② 由底面周长反求底面半径：$r = 25.12 \\div 3.14 \\div 2 = 4\\text{ (cm)}$。\n③ 求上、下两个底面的总面积：$2S_{\\text{底}} = 2 \\times 3.14 \\times 4^2 = 2 \\times 50.24 = 100.48\\text{ (cm}^2\\text{)}$。\n④ 相加得完整表面积：$S_{\\text{表}} = 251.2 + 100.48 = 351.68\\text{ (cm}^2\\text{)}$，故正确选项为 B。',
    pitfall_summary:
      '两处易错点：一是由底面周长 $25.12$ 求半径时忘了除以 $2$，错用 $r = 8$ 算底面积；二是看漏“带盖/完整表面积”，只加了一个底面或完全忘加底面。',
    core_understanding:
      '圆柱展开图把三维曲面拉平为二维平面图形：“$1$ 个长方形侧面（长 $2\\pi r$、宽 $h$）$+ 2$ 个全等圆底面”，表面积公式 $2\\pi r(h + r)$ 正由此而来。',
    extension_tip:
      '追问：这个茶叶罐的容积（忽略罐壁厚度）是多少立方厘米？（答案：$V = \\pi r^2 h = 3.14 \\times 4^2 \\times 10 = 502.4\\text{ cm}^3$，恰为选项 D 的数值。）',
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
      '注意两次守恒接力：改焊铁丝框架时是“棱长总和不变（$72\\text{ cm}$）”，倒水入量筒时是“水的体积不变（$216\\text{ cm}^3$）”！',
    solving_tip:
      '分清两段不同的守恒量：第一段拆焊铁丝靠“棱长总和 $4(a+b+h) = 12a_{\\text{正}}$”，第二段倒水靠“正方体容积 $=$ 圆柱水柱体积”！',
    explanation:
      '① 第一步（s2）：长方体有 $4$ 组长、宽、高，算出铁丝总长 $L = 4 \\times (9 + 6 + 3) = 72\\text{ (cm)}$。\n② 第二步（s4）：改焊正方体铁丝总长不变，正方体共 $12$ 条相等的棱，故棱长 $a = 72 \\div 12 = 6\\text{ (cm)}$。\n③ 第三步（s1）：正方体水箱装满水体积 $V = a^3 = 6^3 = 216\\text{ (cm}^3\\text{)}$。\n④ 第四步（s3）：倒入圆柱量筒水的体积不变，由 $V = S_{\\text{底}}h$ 得水深 $h = 216 \\div 54 = 4\\text{ (cm)}$。严格先后顺序为 s2 → s4 → s1 → s3。',
    pitfall_summary:
      '极易有人在第一步误算长方体体积 $9 \\times 6 \\times 3 = 162$ 去开立方——铁丝改焊框架守恒的是“12 条棱总长度”，橡皮泥改捏实心块守恒的才是“体积”！',
    core_understanding:
      '抓住几何变换中的“不变量”是高年级应用题的核心思维：铁丝框架变形守恒的是棱长总和（一维），液体倾倒或金属熔铸变形守恒的是体积（三维）。',
    extension_tip:
      '追问：长宽高的和相等时，长方体（$9,6,3$）与正方体（$6,6,6$）谁的体积更大？（答案：长方体体积 $9 \\times 6 \\times 3 = 162\\text{ cm}^3$，正方体 $216\\text{ cm}^3$，棱长总和相等时正方体体积最大！）',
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
      '等底等高时圆柱占 $3$ 份、圆锥占 $1$ 份，削去木屑占 $3 - 1 = 2$ 份，即圆锥体积的 $2$ 倍：$18 \\times 2 = 36\\text{ dm}^3$，结论完全正确！',
    solving_tip:
      '用“份数法”秒解等底等高削木料问题：画 $3$ 格代表原圆柱，留下的最大圆锥占 $1$ 格，削掉的木屑自然占 $2$ 格！',
    explanation:
      '① 确定份数关系：在与圆柱等底等高的前提下，圆柱体积是最大圆锥体积的 $3$ 倍。若设圆锥体积为 $1$ 份，则原圆柱体积为 $3$ 份，削去木屑的体积为 $3 - 1 = 2$ 份。\n② 计算原圆柱与削去体积：已知 $1$ 份（圆锥）$= 18\\text{ dm}^3$，则原圆柱体积 $= 18 \\times 3 = 54\\text{ (dm}^3\\text{)}$，削去木屑体积 $= 54 - 18 = 36\\text{ (dm}^3\\text{)}$（或直接 $18 \\times 2 = 36\\text{ dm}^3$）。\n③ 核对题干结论：题干给出削去体积为 $36\\text{ dm}^3$，完全正确（true）。',
    pitfall_summary:
      '学生常把“原圆柱体积（$3$ 倍 $= 54$）”和“削去部分体积（$2$ 倍 $= 36$）”混为一谈，或看到 $18$ 就直接除以 $3$ 得 $6$，审题时必须看清给的是圆柱还是圆锥、问的是留下还是削去。',
    core_understanding:
      '等底等高“柱锥削切三连比”：$V_{\\text{柱}} : V_{\\text{削去}} : V_{\\text{锥}} = 3 : 2 : 1$，知其中任意一个量即可按份数口算其余两个量。',
    extension_tip:
      '追问：反过来，如果题目说“削去木屑的体积是 $36\\text{ dm}^3$”，原圆柱木料的体积是多少？（答案：削去占 $2$ 份对应 $36$，每份 $18$，原圆柱占 $3$ 份 $= 54\\text{ dm}^3$。）',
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
      '注意锯木头规律“段数 $- 1 =$ 锯的次数，每锯 $1$ 次多出 $2$ 个底面”；以及 $1\\text{ dm}^3 = 1\\text{ L} = 1000\\text{ mL}$，D 项少乘了一个 $10$！',
    solving_tip:
      '联系实物结构逐一检验：通风管看两头通不通气，侧面展开看长和宽对应谁，锯木头算锯了几刀，容积换算查进率 $1000$。',
    explanation:
      '① 核验 A：通风管两端必须开口才能排风，没有上下（或左右）两个端口底面，只需算 $4$ 个侧面铁皮面积，A 正确。\n② 核验 B：圆柱侧面沿高剪开是长方形，长 $=$ 底面周长，宽 $=$ 高；当底面周长等于高时，长与宽相等，展开图必为正方形，B 正确。\n③ 核验 C：锯成 $3$ 段只需平行底面锯 $3 - 1 = 2$ 刀，每锯 $1$ 刀露出 $2$ 个圆形新切面，共增加 $2 \\times 2 = 4$ 个底面面积，C 正确。\n④ 核验 D：$1\\text{ dm}^3 = 1\\text{ L} = 1000\\text{ mL}$，故 $50\\text{ dm}^3 = 50000\\text{ mL} \\neq 5000\\text{ mL}$，D 错误。故正确选项为 A、B、C。',
    pitfall_summary:
      'C 项常被误算成增加 $3$ 个或 $6$ 个底面（记住：锯 $n$ 段锯 $n-1$ 次，增加 $2(n-1)$ 个截面）；D 项是把面积单位进率 $100$ 混入体积单位进率 $1000$ 的典型错误。',
    core_understanding:
      '立体几何的切割与拼接本质是“内部截面与外部表面的转化”：每切一刀就多暴露一对（$2$ 个）全等截面；每拼合一次就藏起一对（$2$ 个）接触面。',
    extension_tip:
      '追问：在 C 项中，如果锯成 $3$ 段后表面积一共增加了 $48\\text{ dm}^2$，原来整根 $2\\text{ m}$（即 $20\\text{ dm}$）长的圆柱木料体积是多少？（答案：$1$ 个底面积 $= 48 \\div 4 = 12\\text{ dm}^2$，注意 $2\\text{ m} = 20\\text{ dm}$，$V = 12 \\times 20 = 240\\text{ dm}^3$！）',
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
      '警惕干扰项 R3（$2\\text{ dm}$）：它是反求圆锥的高时直接用 $24 \\div 12$、忘记先把圆锥体积乘 $3$ 得到的头号错解！',
    solving_tip:
      '先按量纲分类：铁皮面积配 $\\text{dm}^2$（L1），两个体积配 $\\text{dm}^3$（L2、L4），圆锥的高配 $\\text{dm}$（L3，牢记先乘 $3$ 再除以底面积！）。',
    explanation:
      '① 计算 L1（通风管 $4$ 个侧面）：横截面是边长 $2\\text{ dm}$ 的正方形，4 个侧面完全相同，总面积 $= 4 \\times (2 \\times 10) = 80\\text{ (dm}^2\\text{)}$，配 R4。\n② 计算 L2（圆柱体积）：$V = \\pi r^2 h = 3.14 \\times 2^2 \\times 5 = 3.14 \\times 20 = 62.8\\text{ (dm}^3\\text{)}$，配 R1。\n③ 计算 L3（圆锥反求高）：$h = 3V \\div S = 3 \\times 24 \\div 12 = 72 \\div 12 = 6\\text{ (dm)}$，配 R5（R3 的 $2\\text{ dm}$ 为忘乘 $3$ 的干扰项）。\n④ 计算 L4（排水法体积）：$V_{\\text{石}} = S_{\\text{底}} \\times \\Delta h = 30 \\times 0.8 = 24\\text{ (dm}^3\\text{)}$，配 R2。',
    pitfall_summary:
      'L3 与干扰项 R3 的正面对决是小学立体几何毕业考常考陷阱：已知圆锥 $V$ 和 $S$ 求 $h$，漏乘 $3$ 就会落入 $2\\text{ dm}$ 的圈套；L1 通风管若误加两端正方形口会错算成 $88\\text{ dm}^2$。',
    core_understanding:
      '四组配对串联了小学立体几何四大支柱：缺面表面积（通风管 $4$ 面）、圆柱体积 $\\pi r^2 h$、圆锥体积公式逆运算 $h = 3V \\div S$ 以及排水法 $V = S_{\\text{底}}\\Delta h$。',
    extension_tip:
      '追问：在 L4 中，如果改把石块从水中捞出，桶内水面会下降多少分米？（答案：取出与放入体积等价，水面同样下降 $\\Delta h = 24 \\div 30 = 0.8\\text{ dm}$。）',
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
