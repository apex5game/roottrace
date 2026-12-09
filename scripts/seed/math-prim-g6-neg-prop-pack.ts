import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 课程扩充教研组（双人核验）',
  date: '2026-12-09',
};

const TOPICS: Topic[] = [
  {
    id: 'num.negative-numbers-intro',
    subject: 'math',
    name: '生活中的负数与直线上的正负数',
    grade: 6,
    stage: '小学',
    module: 'num_dec_ops',
    standard:
      '在熟悉的生活情境中了解负数的意义，会用正、负数表示日常生活中具有相反意义的量；知道 0 既不是正数也不是负数，能在带箭头的直线上表示正数、0 和负数并比较大小（2022课标·数与运算第三学段）',
    curriculum_ref:
      '人教版（2024）六年级上册综合与实践《生活中的负数》、人教版（2022审定）六年级下册第1单元《负数》',
    mastery:
      '能准确用正负数记录气温、海拔、收支与相对于标准值的达标误差，牢记 0 是正负数的分界点；能在带箭头的直线上准确标读负整数、负小数与负分数，比较两个负数的大小并计算跨 0℃ 的温差',
    study_guide: {
      concept_plain:
        '生活中经常遇到“零上与零下”“收入与支出”“高于海平面与低于海平面”这样意义相反的量。只用以前学的数不够区分，我们就规定其中一种为正（前面加“+”号，通常可省略），与它意义相反的就为负（前面必须写“-”号）。0 是正数和负数的分界点，0 既不是正数，也不是负数。在向右画箭头的直线上，0 右边是正数，0 左边是负数，越往右的数越大，越往左的数越小。',
      core_rules: [
        '相反意义的量与正负号：正数和负数成对表示相反意义的量；正号“$+$”可以省略（如 $+6$ 写作 $6$），但负号“$-$”绝对不能省略，读作“负几”。',
        '$0$ 的分界地位：$0$ 既不是正数，也不是负数，它是正数和负数的分界线（一切负数都小于 $0$，一切正数都大于 $0$）。',
        '直线定序比大小：在向右为正方向的直线上，从左到右的数依次增大（$\\text{负数} < 0 < \\text{正数}$）；两个负数比较，负号后面的数越大，在直线上离 $0$ 越远、位置越靠左，数值反而越小（如 $-5 < -2$）。',
        '基准误差与跨零温差：以某标准值 $M$ 为基准时，记作 $+a$ 表示 $M + a$，记作 $-b$ 表示 $M - b$；从零下 $b^\\circ\\text{C}$（即 $-b^\\circ\\text{C}$）升到零上 $a^\\circ\\text{C}$（即 $+a^\\circ\\text{C}$），要先升 $b^\\circ\\text{C}$ 到 $0^\\circ\\text{C}$ 再升 $a^\\circ\\text{C}$，总温差为 $(a + b)^\\circ\\text{C}$。',
      ],
      steps: [
        '第一步先定基准与正方向：看题目把哪一个方向或哪一个标准数值定为 $0$（如 $0^\\circ\\text{C}$、海平面 $0\\text{ m}$ 或食品标准净含量 $500\\text{ g}$），与正方向一致记“$+$”，相反记“$-$”。',
        '第二步在直线上从 $0$ 出发找点：正数从 $0$ 向右数格，负数从 $0$ 向左数格；遇到负小数如 $-1.5$，要从 $0$ 向左越过 $-1$ 继续向左走半格（落在 $-1$ 与 $-2$ 正中间）。',
        '第三步借助直线左右位置比大小：拿不准两个负数谁大时，想一想它们在直线上的位置（或者想温度计高低），靠右（温度更高）的数一定更大。',
        '第四步分段算跨零差距：求一正一负两个量（如 $+6^\\circ\\text{C}$ 与 $-4^\\circ\\text{C}$）相差多少时，分别算出它们到 $0$ 的距离再相加（$6 + 4 = 10^\\circ\\text{C}$）。',
      ],
      pitfall:
        '① 误以为“不带负号的数都是正数”，把 $0$ 错归入正数；② 在直线上标 $-1.5$ 或 $-\\frac{1}{4}$ 时方向数反，从 $-1$ 往右数标到了 $-0.5$ 的位置；③ 比较两个负数时受整数习惯干扰误判 $-8 > -3$，或算 $-4^\\circ\\text{C}$ 与 $+7^\\circ\\text{C}$ 的温差时错用 $7 - 4 = 3^\\circ\\text{C}$。',
      parent_tip:
        '结合冬天天气预报问孩子两个小问题：“零下 2 度和零下 8 度哪个更暖和（更大）？从零下 3 度升到零上 5 度一共升高了几度？”孩子能答出“-2 大于 -8”和“先升 3 度到 0 度再升 5 度共 8 度”，就说明真正理解了负数的大小和跨零距离。',
      worked_example: {
        problem:
          '在一条向右为正方向的直线上，点 $A$ 表示 $-2.5$，点 $B$ 表示 $+1.5$，点 $C$ 表示 $-1$。① 请把这三个数与 $0$ 按从小到大的顺序用“$<$”连接；② 点 $A$ 与点 $B$ 之间相距多少个单位长度？',
        walkthrough: [
          '在直线上定位各点相对于 $0$ 的左右位置：$-2.5$ 在 $0$ 左边 $2.5$ 格（位于 $-2$ 与 $-3$ 正中间），$-1$ 在 $0$ 左边 $1$ 格，$+1.5$ 在 $0$ 右边 $1.5$ 格。',
          '按“从左到右依次增大”排大小：最左边是 $-2.5$，向右依次经过 $-1$、$0$、$+1.5$，因此 $-2.5 < -1 < 0 < +1.5$。',
          '分段相加求跨 $0$ 两点距离：点 $A(-2.5)$ 到 $0$ 的距离是 $2.5$ 个单位，点 $B(+1.5)$ 到 $0$ 的距离是 $1.5$ 个单位，两点总距离为 $2.5 + 1.5 = 4$ 个单位长度。',
        ],
        answer: '① $-2.5 < -1 < 0 < +1.5$；② 相距 $4$ 个单位长度',
      },
      mistake_contrast: {
        wrong: '因为 $8 > 3$，所以 $-8 > -3$；某地气温从 $-3^\\circ\\text{C}$ 上升到 $+8^\\circ\\text{C}$，气温上升了 $8 - 3 = 5^\\circ\\text{C}$。',
        correct: '在直线上 $-8$ 在 $-3$ 的左边，所以 $-8 < -3$；气温从 $-3^\\circ\\text{C}$ 先升 $3^\\circ\\text{C}$ 到 $0^\\circ\\text{C}$，再升 $8^\\circ\\text{C}$ 到 $+8^\\circ\\text{C}$，一共上升了 $3 + 8 = 11^\\circ\\text{C}$。',
        analysis:
          '负号表示在分界点 $0$ 的反方向（左边或零下）：欠债越多、零下度数越大，实际数值越小；而跨越 $0$ 点计算温差或海拔差时，两段分别在 $0$ 的两侧，距离应当相加而不是把负号丢掉后相减。',
      },
      quick_checks: [
        {
          question: '“所有的自然数都是正数”这句话对吗？为什么？',
          answer: '不对。最小的自然数是 $0$，而 $0$ 既不是正数，也不是负数；除 $0$ 以外的自然数（$1, 2, 3, \\dots$）才是正数。',
        },
        {
          question: '一袋面粉包装袋上标有“净含量：$5\\text{ kg} \\pm 25\\text{ g}$”，这袋面粉实际质量在什么范围内都算合格？',
          answer: '先把单位统一：$5\\text{ kg} = 5000\\text{ g}$；最低不少于 $5000 - 25 = 4975\\text{ g}$，最高不超过 $5000 + 25 = 5025\\text{ g}$，即在 $4975\\text{ g} \\sim 5025\\text{ g}$ 之间均算合格。',
        },
      ],
    },
    verify: V,
  },
  {
    id: 'frac.direct-inverse-proportion',
    subject: 'math',
    name: '正比例与反比例、比例尺及图形放大缩小',
    grade: 6,
    stage: '小学',
    module: 'fraction',
    standard:
      '通过具体情境认识成正比例的量和成反比例的量，能根据给出的有正比例关系的数据在方格纸上画图；了解比例尺，会求平面图的比例尺以及根据比例尺求图上距离或实际距离；能在方格纸上按一定比将简单图形放大或缩小（2022课标·数量关系与图形的位置第三学段）',
    curriculum_ref:
      '人教版（2022审定）六年级下册第4单元《比例》（4.2 正比例和反比例、4.3 比例的应用：比例尺、图形的放大与缩小、用比例解决问题）',
    mastery:
      '能用“比值一定（y/x=k）”与“乘积一定（xy=k）”准确区分正比例、反比例与不成比例关系；熟练统一厘米与千米换算缩小/放大比例尺；掌握图形按 k:1 放大缩小时角度不变、周长比为 k、面积比为 k²，并能列正反比例式解决实际问题',
    study_guide: {
      concept_plain:
        '两种相关联的量（一个变，另一个跟着变），怎样判断它们成什么比例？就看它们变化时“谁保持不变”：如果两个量对应的“比值（商）”始终不变（$\\frac{y}{x} = k$），就成正比例，画在方格图上是一条从 $(0, 0)$ 出发的直线（射线）；如果两个量对应的“乘积”始终不变（$x \\times y = k$），就成反比例。如果只是“和一定”或带有平方（如正方形面积与边长），那就既不成正比例，也不成反比例。比例尺是“图上距离 $:$ 实际距离”的比，把图形按 $k : 1$ 放大时，每条边都乘 $k$，形状和角度都不变，面积会变成原来的 $k^2$ 倍。',
      core_rules: [
        '正比例与反比例判别公式：两种相关联的量 $x$、$y$，若**比值一定** $\\frac{y}{x} = k$（一定，$k \\neq 0$）则成**正比例**；若**乘积一定** $x \\times y = k$（一定，$k \\neq 0$）则成**反比例**；和一定、差一定或只与变量的平方成固定比值（如圆面积 $S = \\pi r^2$ 与半径 $r$）均**不成比例**。',
        '比例尺核心公式与换算：$\\text{比例尺} = \\text{图上距离} : \\text{实际距离}$（求比例尺前必须先统一单位，牢记 $1\\text{ km} = 1000\\text{ m} = 100000\\text{ cm}$，即千米化厘米添 $5$ 个 $0$）；地图缩小比例尺前项通常为 $1$（如 $1:500000$），精密零件放大比例尺后项通常为 $1$（如 $20:1$）。',
        '图形放大与缩小不变与变：把图形按 $k : 1$ 放大（或按 $1 : k$ 缩小），**图形的形状和各内角的度数完全不变**；所有对应边长和周长都乘 $k$（或除以 $k$），而**面积要乘 $k^2$（或除以 $k^2$）**。',
        '用比例解应用题三步法：先找题目里的**不变量**；若不变量是“商/单一量”（如匀速、单价、同一时刻物高与影长比），列正比例等比式 $\\frac{y_1}{x_1} = \\frac{y_2}{x_2}$；若不变量是“积/总量”（如总路程、房间总面积、齿轮总齿数），列反比例等积式 $x_1 y_1 = x_2 y_2$。',
      ],
      steps: [
        '第一步写出两量的数量关系式：判断比例关系时绝不凭感觉猜“同增同减”，老老实实写出“变量甲 $\\div$ 变量乙 $=$ ？”或“变量甲 $\\times$ 变量乙 $=$ ？”，核对等号右边是不是固定不变的常数。',
        '第二步比例尺计算先统一为厘米：涉及比例尺求图上距离或实际距离时，先把千米换算成厘米（$\\times 100000$）或毫米换算成厘米，再按 $\\text{实际距离} = \\text{图上距离} \\div \\text{比例尺}$ 计算。',
        '第三步图形缩放分开算边长和面积：按 $k : 1$ 放大图形时，先把原图形的每条底和高（或长和宽）各自乘 $k$ 画出新图形，再算新面积（验证新面积确实是原面积的 $k^2$ 倍）。',
        '第四步警惕铺方砖的“边长陷阱”：用方砖铺地时，保持不变的是房间总面积 $= \\text{每块方砖的面积} \\times \\text{块数}$，列反比例方程时必须用“边长 $\\times$ 边长”算出单块面积，绝不能直接用“边长 $\\times$ 块数”！',
      ],
      pitfall:
        '① 看到“边长越大，正方形面积也越大”就误判正方形面积与边长成正比例（实际 $\\frac{S}{a} = a$ 不是定值，不成比例）；② 精密零件图纸把“图上 $5\\text{ cm}$ 表示实际 $5\\text{ mm}$”的前后项写反成 $1:10$（正确应为放大比例尺 $10:1$）；③ 图形按 $3:1$ 放大后误以为面积也只变为 $3$ 倍（实际为 $9$ 倍），或误以为内角度数也跟着放大 $3$ 倍；④ 铺方砖问题误用“方砖边长 $\\times$ 块数”列反比例。',
      parent_tip:
        '拿一张长 4 厘米、宽 3 厘米的便签纸问孩子：“如果把长和宽都放大到原来的 2 倍，周长变成几倍？面积能铺下几张原来的便签纸？直角 90 度会变成 180 度吗？”孩子亲手比划出“铺 4 张（面积 4 倍）、直角还是 90 度”，缩放和比例尺就全通了。',
      worked_example: {
        problem:
          '学校会议室地面用边长 $4\\text{ dm}$ 的正方形地砖铺设，正好需要 $180$ 块。如果改用边长 $6\\text{ dm}$ 的正方形地砖铺同一间会议室，需要多少块？',
        walkthrough: [
          '找不变量定比例类型：同一间会议室的地面总面积固定不变，且 $\\text{每块地砖的面积} \\times \\text{块数} = \\text{会议室总面积}$（乘积一定），因此“每块地砖的面积”与“所需块数”成反比例关系。',
          '先算单块地砖面积（避开边长陷阱）：原方砖每块面积为 $4 \\times 4 = 16\\text{ dm}^2$，新方砖每块面积为 $6 \\times 6 = 36\\text{ dm}^2$。',
          '列反比例等积方程求解：设需要 $x$ 块新地砖，列式 $36x = 16 \\times 180$，计算右边总面积 $16 \\times 180 = 2880\\text{ dm}^2$，解得 $x = 2880 \\div 36 = 80$（块）。',
          '代入验算：$36 \\times 80 = 2880\\text{ dm}^2$，与 $16 \\times 180 = 2880\\text{ dm}^2$ 相等，合理无误。',
        ],
        answer: '需要 $80$ 块。',
      },
      mistake_contrast: {
        wrong: '铺同一间会议室，设改用边长 $6\\text{ dm}$ 的方砖需 $x$ 块，直接用“边长 $\\times$ 块数”列式：$6x = 4 \\times 180$，解得 $x = 120$（块）。',
        correct: '与块数成反比例的是“每块方砖的面积”而不是“边长”，应列式 $(6 \\times 6)x = (4 \\times 4) \\times 180$，即 $36x = 2880$，解得 $x = 80$（块）。',
        analysis:
          '地面是二维面积，铺满地面靠的是每块方砖的面积（$\\text{边长}^2$）累加等于总面积，而不是把方砖排成一排比总长度。边长从 $4\\text{ dm}$ 变为 $6\\text{ dm}$（扩大为 $1.5$ 倍），单块面积扩大为 $1.5^2 = 2.25$ 倍，所需块数应缩小为原来的 $\\frac{1}{2.25} = \\frac{4}{9}$，即 $180 \\times \\frac{4}{9} = 80$ 块。',
      },
      quick_checks: [
        {
          question: '圆的周长 $C$ 与半径 $r$ 成正比例吗？圆的面积 $S$ 与半径 $r$ 成正比例吗？为什么？',
          answer:
            '圆的周长 $C$ 与半径 $r$ 成正比例，因为 $\\frac{C}{r} = 2\\pi$（比值是固定常数）；但圆的面积 $S$ 与半径 $r$ 不成正比例，因为 $\\frac{S}{r} = \\pi r$，随着半径 $r$ 变化比值也在变，不是定值（$S$ 与 $r^2$ 才成正比例）。',
        },
        {
          question: '比例尺 $1 : 500000$ 和比例尺 $20 : 1$ 分别表示把实际物体缩小了还是放大了？',
          answer:
            '比例尺都是“图上距离 $:$ 实际距离”：$1 : 500000$ 表示图上 $1\\text{ cm}$ 代表实际 $500000\\text{ cm}$（$5\\text{ km}$），是把实际距离缩小了；$20 : 1$ 表示图上 $20\\text{ cm}$ 代表实际 $1\\text{ cm}$，是把细小零件放大到原来的 $20$ 倍画在图纸上。',
        },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  {
    from: 'num.decimals-meaning-ops',
    to: 'num.negative-numbers-intro',
    strength: 'hard',
    reason: '在带箭头的直线上标读 -1.5、-0.4 等负小数以及计算以标准值为基准的小数质量误差（如 500 - 0.5 = 499.5），依赖小数的意义与加减运算',
    verify: V,
  },
  {
    from: 'frac.meaning',
    to: 'num.negative-numbers-intro',
    strength: 'soft',
    reason: '在直线上找 -1/2、-3/4 等负分数的位置，需要先理解把 0 左侧的单位长度平均分成若干份的分数意义',
    verify: V,
  },
  {
    from: 'num.negative-numbers-intro',
    to: 'rat.number-line-sign',
    strength: 'hard',
    reason: '六年级用正负数表示相反意义的量、0 的分界属性以及在带箭头直线上比较负数大小，是七年级正式建立有理数、数轴三要素与相反数的直接先修课',
    verify: V,
  },
  {
    from: 'frac.ratio-proportion',
    to: 'frac.direct-inverse-proportion',
    strength: 'hard',
    reason: '判断正比例（比值一定）以及用正比例列比例式、按比例尺求实际距离，均建立在比值计算与比例基本性质“外项积等于内项积”解比例之上',
    verify: V,
  },
  {
    from: 'num.letters-percent',
    to: 'frac.direct-inverse-proportion',
    strength: 'soft',
    reason: '用字母关系式 y/x = k（一定）与 xy = k（一定）刻画正比例和反比例，需要运用用字母表示数与数量关系的抽象能力',
    verify: V,
  },
  {
    from: 'frac.direct-inverse-proportion',
    to: 'func.concept-eval',
    strength: 'soft',
    reason: '小学正比例关系 y/x = k（一定）及其从原点出发的直线型图象，是初中八年级正比例函数 y = kx 与一次函数概念的算术原型',
    verify: V,
  },
  {
    from: 'frac.direct-inverse-proportion',
    to: 'func.inverse-quadratic',
    strength: 'soft',
    reason: '小学反比例关系 xy = k（乘积一定）直接对应初中九年级反比例函数 y = k/x（k≠0）的等积本质',
    verify: V,
  },
  {
    from: 'frac.direct-inverse-proportion',
    to: 'geo.similar-triangles',
    strength: 'soft',
    reason: '六年级图形按 k:1 放大缩小时“内角不变、对应边与周长比为 k、面积比为 k²”，是九年级相似多边形与相似三角形性质的直观先导',
    verify: V,
  },
];

const QUESTIONS: Question[] = [
  // ==================== Topic 1: num.negative-numbers-intro (9 questions) ====================
  {
    id: 'q.num.negative-numbers-intro.1',
    topic_id: 'num.negative-numbers-intro',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '某品牌坚果包装袋上标有“标准净含量：$250\\text{ g}$”。质检员随机抽查了 $4$ 袋，超出标准净含量的克数记为正数，不足的克数记为负数，记录依次为：$+4\\text{ g}$、$-3\\text{ g}$、$0\\text{ g}$、$-5\\text{ g}$。这 $4$ 袋坚果中，最重的一袋比最轻的一袋多多少克？（ ）',
    options: [
      {
        key: 'A',
        label: '$1\\text{ g}$',
        math_value: '1',
        misconception: '把 +4 与 -5 直接按正负抵消算成了 5 - 4 = 1，混淆了差值与求和',
      },
      {
        key: 'B',
        label: '$7\\text{ g}$',
        math_value: '7',
        misconception: '误以为 -3 比 -5 更小，算成了 +4 与 -3 之间的差 4 + 3 = 7',
      },
      {
        key: 'C',
        label: '$9\\text{ g}$',
        math_value: '9',
      },
      {
        key: 'D',
        label: '$4\\text{ g}$',
        math_value: '4',
        misconception: '误把记录为 0 g 的一袋当成最轻的一袋，漏看了低于标准的负数袋',
      },
    ],
    correct_option: 'C',
    solving_tip: '既可以先还原出每一袋的真实克数（$250 + \\text{记录值}$）再拿最大减最小，也可以直接在记录值里比较出最高（$+4$）和最低（$-5$）算跨零差距。',
    explanation:
      '① 还原四袋坚果的实际质量：以 $250\\text{ g}$ 为基准，$+4\\text{ g}$ 对应 $250 + 4 = 254\\text{ g}$，$-3\\text{ g}$ 对应 $250 - 3 = 247\\text{ g}$，$0\\text{ g}$ 对应恰好 $250\\text{ g}$，$-5\\text{ g}$ 对应 $250 - 5 = 245\\text{ g}$。\n② 找出最重与最轻：最重的是 $254\\text{ g}$（记 $+4\\text{ g}$），最轻的是 $245\\text{ g}$（记 $-5\\text{ g}$，注意 $-5 < -3 < 0 < +4$）。\n③ 求两者质量之差：$254 - 245 = 9\\text{ g}$（或直接由超出标准 $4\\text{ g}$ 与低于标准 $5\\text{ g}$ 相加得 $4 + 5 = 9\\text{ g}$），故选 C。',
    pitfall_summary: '常见错误有两个：一是误以为 $-3 < -5$ 把 $-3\\text{ g}$ 当成最轻；二是直接用 $5 - 4 = 1\\text{ g}$ 把一超一缺两段差距相减了。',
    core_understanding: '记录值 $0\\text{ g}$ 并不代表袋子是空的（$0$ 克），而是代表“不多不少恰好等于标准值 $250\\text{ g}$”；正负记录值之间的真实差距与基准值 $250$ 的大小无关。',
    extension_tip: '家长追问：如果厂家规定净含量在“$250\\text{ g} \\pm 4\\text{ g}$”范围内算合格，刚才抽查的这 $4$ 袋里有几袋合格？（答案：$+4, -3, 0$ 共 $3$ 袋合格，$-5\\text{ g}$ 低于下限不合格）',
    math_check: {
      kind: 'rational_eval',
      expression: '(250 + 4) - (250 - 5)',
      expected: '9',
    },
    verify: V,
  },
  {
    id: 'q.num.negative-numbers-intro.2',
    topic_id: 'num.negative-numbers-intro',
    role: 'confirm',
    question_type: 'numeric_or_fraction',
    prompt:
      '北方某城市冬日凌晨的最低气温是 $-4^\\circ\\text{C}$，到了午后阳光充足，最高气温上升到 $+7^\\circ\\text{C}$。这一天该城市最高气温与最低气温相差多少摄氏度？',
    correct_value: '11',
    input_hint: '直接填写相差的摄氏度数（正整数）',
    solving_tip: '想象温度计上的液柱：从零下 $4^\\circ\\text{C}$ 爬升到零上 $7^\\circ\\text{C}$，中间必须先经过分界线 $0^\\circ\\text{C}$，把 $0^\\circ\\text{C}$ 下方和上方两段格数合起来。',
    explanation:
      '① 以 $0^\\circ\\text{C}$ 为分界点拆分升温过程：凌晨 $-4^\\circ\\text{C}$ 表示比 $0^\\circ\\text{C}$ 低 $4^\\circ\\text{C}$，午后 $+7^\\circ\\text{C}$ 表示比 $0^\\circ\\text{C}$ 高 $7^\\circ\\text{C}$。\n② 第一段从 $-4^\\circ\\text{C}$ 升到 $0^\\circ\\text{C}$，上升了 $4^\\circ\\text{C}$；第二段从 $0^\\circ\\text{C}$ 继续升到 $+7^\\circ\\text{C}$，又上升了 $7^\\circ\\text{C}$。\n③ 合并两段总温差：$4 + 7 = 11$（$^\\circ\\text{C}$）。反向验证：从 $+7^\\circ\\text{C}$ 往下降 $7^\\circ\\text{C}$ 到 $0^\\circ\\text{C}$，再降 $4^\\circ\\text{C}$ 恰好回到 $-4^\\circ\\text{C}$，共相差 $11^\\circ\\text{C}$。',
    pitfall_summary: '最容易看到数字 $7$ 和 $4$ 就随手列式 $7 - 4 = 3^\\circ\\text{C}$，那是“零上 $4^\\circ\\text{C}$ 到零上 $7^\\circ\\text{C}$”的温差，漏掉了零下这一整段。',
    core_understanding: '一正一负分布在 $0$ 的两侧，求两者的差距应当把它们各自到 $0$ 的距离相加；这正是初中七年级有理数减法 $7 - (-4) = 7 + 4 = 11$ 的生活直观原型。',
    extension_tip: '变式追问：如果第二天夜里寒潮来袭，气温从白天的 $+3^\\circ\\text{C}$ 一口气下降了 $8^\\circ\\text{C}$，夜里气温会降到多少摄氏度？（答案：先降 $3^\\circ\\text{C}$ 到 $0^\\circ\\text{C}$，再往零下降 $5^\\circ\\text{C}$，为 $-5^\\circ\\text{C}$）',
    math_check: {
      kind: 'rational_eval',
      expression: '7 + 4',
      expected: '11',
    },
    verify: V,
  },
  {
    id: 'q.num.negative-numbers-intro.3',
    topic_id: 'num.negative-numbers-intro',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '如下图所示，在向右为正方向的直线上，每 $1$ 大格表示 $1$ 个单位长度。点 $A$ 位于 $-1$ 与 $-2$ 的正中间，如果一只小蚂蚁从点 $A$ 出发，沿着直线**向右**爬行 $4$ 个单位长度到达点 $B$，那么点 $B$ 表示的数是（ ）。',
    diagram: {
      kind: 'number_line',
      caption: '向右为正方向的直线（点 A 位于 -1 与 -2 正中间）',
      min: -3,
      max: 4,
      step: 1,
      points: [
        { value: -1.5, label: 'A', showValue: false, color: 'red' },
        { value: 0, label: '0', showValue: true, color: 'teal' },
      ],
    },
    options: [
      {
        key: 'A',
        label: '$2.5$',
        math_value: '2.5',
      },
      {
        key: 'B',
        label: '$3.5$',
        math_value: '3.5',
        misconception: '读点 A 时从 -1 向右错看成了 -0.5，再加 4 算出了 3.5',
      },
      {
        key: 'C',
        label: '$-5.5$',
        math_value: '-5.5',
        misconception: '把“向右爬行 4 个单位”当成了继续向左移动 4 个单位，算成了 -(1.5 + 4) = -5.5',
      },
      {
        key: 'D',
        label: '$1.5$',
        math_value: '1.5',
        misconception: '误把点 A 读成了 -2.5，从 -2.5 向右走 4 格得到了 1.5',
      },
    ],
    correct_option: 'A',
    solving_tip: '先读准起点 $A$ 表示的负小数（从 $0$ 向左数 $1$ 格半是 $-1.5$），再分两步向右走：先走到分界点 $0$ 用掉 $1.5$ 格，看看还剩几格继续往 $0$ 右边走。',
    explanation:
      '① 读出起点 $A$ 的数值：点 $A$ 在 $0$ 的左边，且在 $-1$ 与 $-2$ 的正中间，离 $0$ 的距离是 $1.5$ 格，所以点 $A$ 表示 $-1.5$。\n② 分段模拟向右爬行 $4$ 个单位长度：从 $-1.5$ 向右先爬 $1.5$ 个单位长度正好到达分界点 $0$。\n③ 计算剩余路程落点：总共要向右爬 $4$ 个单位，到达 $0$ 后还剩 $4 - 1.5 = 2.5$ 个单位，从 $0$ 继续向右爬 $2.5$ 个单位到达 $+2.5$（即 $2.5$），故选 A。',
    pitfall_summary: '最容易在第一步读图时出错：看到点 $A$ 在 $-1$ 旁边半格，没看清是在 $-1$ 的左边（$-1.5$）还是右边（$-0.5$）。',
    core_understanding: '负小数和负整数一样，都是“从 $0$ 出发向左度量距离”：离 $0$ 越远负号后面的数越大；向右移动表示数值增加，向左移动表示数值减小。',
    extension_tip: '逆向追问：如果小蚂蚁从 $+1.5$ 出发，**向左**爬行 $3.5$ 个单位长度，最终会停在哪个数字上？（答案：先向左爬 $1.5$ 到 $0$，再向左爬 $2$ 格，停在 $-2$）',
    math_check: {
      kind: 'rational_eval',
      expression: '4 - 1.5',
      expected: '2.5',
    },
    verify: V,
  },
  {
    id: 'q.num.negative-numbers-intro.4',
    topic_id: 'num.negative-numbers-intro',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '关于正数、负数与带箭头的直线（向右为正），下列说法完全正确的有（ ）。',
    options: [
      {
        key: 'A',
        label: '$0$ 既不是正数，也不是负数，它是正数和负数的分界点',
      },
      {
        key: 'B',
        label: '比较两个负数的大小时，负号后面的数字越大，这个负数就越大（例如 $-6 > -2$）',
        misconception: '在直线上 -6 比 -2 更靠左，负号后面的数越大，实际数值反而越小（应为 -6 < -2）',
      },
      {
        key: 'C',
        label: '在向右为正的直线上，表示 $-\\frac{3}{4}$ 的点位于表示 $-\\frac{1}{4}$ 的点的左边',
      },
      {
        key: 'D',
        label: '若把向东走 $40\\text{ m}$ 记作 $+40\\text{ m}$，则从原点出发先向西走 $60\\text{ m}$、再向东走 $25\\text{ m}$，此时位置记作 $-35\\text{ m}$',
      },
    ],
    correct_options: ['A', 'C', 'D'],
    misconception_hint: '逐项在直线上画一画：0 在正负中间；0 左边的数离 0 越远越靠左、数值越小。',
    solving_tip: '判断正负数概念与位置题，抓住两条准则：“$0$ 独立居中不属于正也不属于负”以及“直线上越靠左数值越小”。',
    explanation:
      '① 核查 A：$0$ 是正负分界，既不是正数也不是负数，A 正确。\n② 核查 B：在向右为正的直线上，$-6$ 在 $0$ 左边 $6$ 格，$-2$ 在 $0$ 左边 $2$ 格，$-6$ 在 $-2$ 左边，故 $-6 < -2$，B 错误。\n③ 核查 C：把 $0$ 到 $-1$ 这一段平均分成 $4$ 份，从 $0$ 向左数 $1$ 份是 $-\\frac{1}{4}$，向左数 $3$ 份才是 $-\\frac{3}{4}$，因此 $-\\frac{3}{4}$ 在 $-\\frac{1}{4}$ 的左边（$-\\frac{3}{4} < -\\frac{1}{4}$），C 正确。\n④ 核查 D：向东为正，则向西为负；先向西 $60\\text{ m}$ 到原点西侧 $60\\text{ m}$，再往回向东走 $25\\text{ m}$，仍在原点西侧 $60 - 25 = 35\\text{ m}$ 处，记作 $-35\\text{ m}$，D 正确。故选 A、C、D。',
    pitfall_summary: '选项 C 的负分数定位是六年级高频易错点：很多同学看到 $\\frac{3}{4} > \\frac{1}{4}$，就误以为 $-\\frac{3}{4}$ 也在 $-\\frac{1}{4}$ 右边。',
    core_understanding: '正数世界与负数世界关于分界点 $0$ 呈镜像对称：离 $0$ 越远，正数越大，而负数却越小。',
    extension_tip: '思考追问：在 $-3.2$ 和 $-1.1$ 之间，一共有几个负整数？（答案：有 $-3$ 和 $-2$，共 $2$ 个负整数）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '0非正非负(A真)；-6<-2(B假)；-3/4在-1/4左侧(C真)；-60+25=-35(D真)',
    },
    verify: V,
  },
  {
    id: 'q.num.negative-numbers-intro.5',
    topic_id: 'num.negative-numbers-intro',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '六年级体质健康测试中，女生 $1$ 分钟仰卧起坐以 $36$ 个为达标标准：超过达标标准的个数记为正数，不足达标标准的个数记为负数。小敏做了 $41$ 个记作 $+5$，那么小芸做了 $34$ 个应记作______。（请填写带正负号的整数）',
    accepted_answers: ['-2', '－2', '−2'],
    placeholder: '请填写带正负号的整数，如 +3 或 -3',
    misconception_hint: '以 36 个为基准（相当于 0），34 个比 36 个少 2 个，不足标准必须带上负号“-”。',
    solving_tip: '先拿实际个数与基准线 $36$ 比多少（多用正号、少用负号），算出相差几个，再在数字前添上对应的符号。',
    explanation:
      '① 核对基准线与正负约定：题目以 $36$ 个为标准（即刚好做 $36$ 个记作 $0$），小敏 $41$ 个比 $36$ 个多 $41 - 36 = 5$ 个，记作 $+5$。\n② 分析小芸的成绩：小芸做了 $34$ 个，比标准 $36$ 个少（不足），因此符号必须取负号“$-$”。\n③ 计算相差个数：$36 - 34 = 2$（个），合起来应记作 $-2$。',
    pitfall_summary: '粗心错误主要有两类：一是只算出相差 $2$ 个却漏写了负号写成 $2$（变成超标 $2$ 个即 $38$ 个了）；二是直接把 $-34$ 填进去，忘了要先减基准值 $36$。',
    core_understanding: '以非零标准值为基准记数时，相当于把直线的“新零点”平移到了 $36$：所有高于 $36$ 的记正，低于 $36$ 的记负。',
    extension_tip: '反向追问：同组的小彤成绩被体育老师记作 $0$，小涵被记作 $-4$，她们俩实际各做了多少个？（答案：小彤做了 $36$ 个，小涵做了 $36 - 4 = 32$ 个）',
    math_check: {
      kind: 'rational_eval',
      expression: '34 - 36',
      expected: '-2',
    },
    verify: V,
  },
  {
    id: 'q.num.negative-numbers-intro.6',
    topic_id: 'num.negative-numbers-intro',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】在向右为正方向的直线上，把每 $1$ 大格平均分成 $10$ 小格（每小格代表 $0.1$）。小宇要标出 $-1.4$ 的位置，他先找到刻度 $-1$，然后从 $-1$ 出发**向右**数了 $4$ 小格标出该点。小宇标出的位置正确吗？',
    correct_boolean: false,
    misconception_hint: '所有负数都是从 0 出发向左数！-1.4 比 -1 离 0 更远（在 -1 与 -2 之间），应从 -1 继续向左数 4 小格；从 -1 向右数 4 小格实际上是 -0.6。',
    solving_tip: '标负小数或负分数时，从原点 $0$ 起步往左走：$-1.4$ 是从 $0$ 往左走 $1$ 大格再继续往左走 $4$ 小格，切勿走到 $-1$ 又掉头往右走！',
    explanation:
      '① 明确 $-1.4$ 的度量含义：在向右为正的直线上，负号表示在 $0$ 的左侧，距离 $0$ 一共 $1.4$ 个单位长度（即 $1$ 大格加 $4$ 小格）。\n② 确定正确位置：从 $0$ 向左走 $1$ 大格到达 $-1$，还需**继续向左**走 $4$ 小格（落在 $-1$ 与 $-2$ 之间），才是 $-1.4$。\n③ 剖析小宇的错位点：小宇从 $-1$ 掉头**向右**数了 $4$ 小格，此时该点在 $0$ 与 $-1$ 之间，离 $0$ 只有 $1 - 0.4 = 0.6$ 个单位长度，实际标出的是 $-0.6$ 而非 $-1.4$，故小宇标错了（判断为 False）。',
    pitfall_summary: '“整数部分向左找 $-1$，小数部分却习惯性向右数小格”是小学生在直线上标负小数时最隐蔽的高频错误。',
    core_understanding: '负小数 $-1.4$ 中的整数部分 $1$ 和小数部分 $0.4$ 方向一致，都指向负方向（向左），不能一半向左、一半向右。',
    extension_tip: '家长追问：如果在同一条直线上标出 $-0.7$ 和 $-1.7$，它们分别落在哪两个相邻整数刻度之间？（答案：$-0.7$ 落在 $0$ 与 $-1$ 之间，$-1.7$ 落在 $-1$ 与 $-2$ 之间）',
    math_check: {
      kind: 'order_compare',
      left: '-1.4',
      op: '<',
      right: '-1',
    },
    verify: V,
  },
  {
    id: 'q.num.negative-numbers-intro.7',
    topic_id: 'num.negative-numbers-intro',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '请把借助带箭头的直线将 $-2.5$、$+\\frac{3}{2}$、$0$、$-1$ 四个数按**从小到大**排列的四个步骤，按正确先后顺序排列。',
    items: [
      {
        id: 's1',
        label: '画好直线后，先在 $0$ 的右侧标出正数：$+\\frac{3}{2} = 1.5$，从 $0$ 向右数 $1.5$ 格标出 $+\\frac{3}{2}$',
      },
      {
        id: 's2',
        label: '按直线上“从左到右依次增大”的顺序读取各点，写出结论：$-2.5 < -1 < 0 < +\\frac{3}{2}$',
      },
      {
        id: 's3',
        label: '画出水平直线，标出向右的正方向箭头、分界点 $0$ 以及均匀的单位长度刻度',
      },
      {
        id: 's4',
        label: '标完正数后，再在 $0$ 的左侧标出两个负数：从 $0$ 向左数 $1$ 格标 $-1$，向左数 $2.5$ 格（$-2$ 与 $-3$ 中间）标 $-2.5$',
      },
    ],
    correct_order: ['s3', 's1', 's4', 's2'],
    misconception_hint: '先建好带方向、0 点和刻度的直线基准（s3），再先标 0 右侧的正数（s1）、后标 0 左侧的负数（s4），最后从左到右读出大小顺序（s2）。',
    solving_tip: '按照“先建尺子定零点 $\\rightarrow$ 再标正点与负点 $\\rightarrow$ 最后从左往右抄写不等式”的操作流程排序。',
    explanation:
      '① 第一步必须先建立比较基准：画直线、标出向右箭头、定好分界点 $0$ 和等距刻度（s3）。\n② 第二步在 $0$ 右边定位正数：将 $+\\frac{3}{2}$ 化为 $1.5$，在 $1$ 和 $2$ 正中间标出该点（s1）。\n③ 第三步在 $0$ 左边定位负数：从 $0$ 向左 $1$ 格标 $-1$，继续向左到 $2.5$ 格标 $-2.5$（s4）。\n④ 第四步根据直线上从左往右数值依次增大的规律，按从左到右顺序用“$<$”连接原数得 $-2.5 < -1 < 0 < +\\frac{3}{2}$（s2）。故顺序为 s3 $\\rightarrow$ s1 $\\rightarrow$ s4 $\\rightarrow$ s2。',
    pitfall_summary: '写最后一步不等式结论时，注意题目若要求排列原数，要把 $1.5$ 还原写回原题给出的分数形式 $+\\frac{3}{2}$，且看清是“从小到大（$<$）”还是“从大到小（$>$）”。',
    core_understanding: '带箭头的直线把抽象的正负数大小比较转化成了直观的“左右位置比较”，为初中数轴打下直接基础。',
    extension_tip: '变式练习：如果再加一个数 $-\\frac{5}{2}$，它在直线上和上面哪个数重合？（答案：$-\\frac{5}{2} = -2.5$，与 $-2.5$ 完全重合在同一个点上）',
    math_check: {
      kind: 'order_compare',
      left: '-2.5',
      op: '<',
      right: '-1',
    },
    verify: V,
  },
  {
    id: 'q.num.negative-numbers-intro.8',
    topic_id: 'num.negative-numbers-intro',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将左侧四个日常生活情境中的最终状态，与右侧对应的正负数记录结果准确配对（右侧含 $1$ 个干扰项）。',
    left_items: [
      { id: 'L1', label: '海平面记为 $0\\text{ m}$，吐鲁番盆地艾丁湖湖面低于海平面约 $154\\text{ m}$' },
      { id: 'L2', label: '电子公交卡原有余额 $0$ 元，充值 $+20$ 元后乘车累计刷掉 $14$ 元，当前卡内余额' },
      { id: 'L3', label: '冷冻室原本温度为 $-12^\\circ\\text{C}$，调温后温度上升了 $4^\\circ\\text{C}$，现在的温度' },
      { id: 'L4', label: '羽毛球标准质量为 $5.0\\text{ g}$，某只羽毛球实测质量为 $4.8\\text{ g}$，与标准质量的偏差' },
    ],
    right_options: [
      { id: 'R1', label: '$-8^\\circ\\text{C}$' },
      { id: 'R2', label: '$-0.2\\text{ g}$' },
      { id: 'R3', label: '$-154\\text{ m}$' },
      { id: 'R4', label: '$-16^\\circ\\text{C}$' },
      { id: 'R5', label: '$+6$ 元' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R3' },
      { left_id: 'L2', right_id: 'R5' },
      { left_id: 'L3', right_id: 'R1' },
      { left_id: 'L4', right_id: 'R2' },
    ],
    misconception_hint: '特别注意 L3：从零下 12℃“上升 4℃”是往更暖和的 0℃ 方向靠近 4 格，变成零下 8℃（-8℃），而不是变成更冷的 -16℃！',
    solving_tip: '逐条看清基准与变化方向：低于海平面记负；收入大于支出余额为正；零下升温是离 $0^\\circ\\text{C}$ 更近；低于标准质量记负。',
    explanation:
      '① L1 低于海平面 $154\\text{ m}$，与高于海平面相反，记作 $-154\\text{ m}$，匹配 R3。\n② L2 充值 $20$ 元减刷卡支出 $14$ 元，剩余 $20 - 14 = 6$ 元（盈余为正），记作 $+6$ 元，匹配 R5。\n③ L3 原温 $-12^\\circ\\text{C}$（零下 $12$ 度），上升 $4^\\circ\\text{C}$ 后离 $0^\\circ\\text{C}$ 更近，变为零下 $12 - 4 = 8$ 度，即 $-8^\\circ\\text{C}$，匹配 R1（干扰项 R4 的 $-16^\\circ\\text{C}$ 是把升温算成了降温 $4^\\circ\\text{C}$）。\n④ L4 实测 $4.8\\text{ g}$ 比标准 $5.0\\text{ g}$ 轻 $5.0 - 4.8 = 0.2\\text{ g}$，不足记负，为 $-0.2\\text{ g}$，匹配 R2。',
    pitfall_summary: 'L3 是整道题最容易配错的一组：很多孩子一看见“上升 $4$”就拿 $12 + 4 = 16$ 选了 $-16^\\circ\\text{C}$，忘了在零下区域升温会让负号后面的度数减小。',
    core_understanding: '在直线上，“上升/增加”永远代表向右移动：从 $-12$ 向右移动 $4$ 格到达的是 $-8$，而向左移动 $4$ 格（降温）才会到达 $-16$。',
    extension_tip: '生活追问：地下车库负二层记作 $-2$ 层，乘电梯往上走 $5$ 层会到达地上第几层？（答案：注意大楼没有“第 $0$ 层”，$-2 \\rightarrow -1 \\rightarrow 1 \\rightarrow 2 \\rightarrow 3 \\rightarrow 4$，实际到达地上 $4$ 层！）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'L1:-154m(R3); L2:20-14=+6元(R5); L3:-12+4=-8℃(R1); L4:4.8-5.0=-0.2g(R2)',
    },
    verify: V,
  },
  {
    id: 'q.num.negative-numbers-intro.9',
    topic_id: 'num.negative-numbers-intro',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】学校跳绳队选拔以 $1\\text{ 分钟 } 140\\text{ 次}$ 为标准（超过的次数记作正数，不足的次数记作负数），$5$ 名队员的记录分别为：$+8$、$-5$、$0$、$+12$、$-3$。下面是小磊计算这 $5$ 人实际跳绳总次数的过程，请找出他最早出错的一步并选出正确订正。',
    steps: [
      { id: 'step1', label: '第一步（算 $5$ 人都按标准跳的基准总次数）：$140 \\times 5 = 700$（次）' },
      { id: 'step2', label: '第二步（合并 $5$ 人的偏差记录）：$8 + 5 + 0 + 12 + 3 = 28$（次）' },
      { id: 'step3', label: '第三步（基准总数加上总偏差）：$700 + 28 = 728$（次）' },
    ],
    error_step_id: 'step2',
    correction_options: [
      {
        key: 'A',
        label: '第二步应只算正数之和 $8 + 12 = 20$，负数忽略不计，总次数为 $720$ 次',
        math_value: '720',
        misconception: '漏减了低于标准的 -5 和 -3 两人少跳的 8 次',
      },
      {
        key: 'B',
        label: '第二步应把正偏差相加、负偏差相减：$(8 + 12) - (5 + 3) = +12$（次），最终总次数为 $700 + 12 = 712$ 次',
        math_value: '712',
      },
      {
        key: 'C',
        label: '记录为 $0$ 的队员没跳，基准总数只应按 $4$ 人算 $140 \\times 4 = 560$，总次数为 $572$ 次',
        math_value: '572',
        misconception: '误以为记录 0 表示跳了 0 次，实际上记录 0 表示恰好跳了标准数 140 次',
      },
      {
        key: 'D',
        label: '第二步正负相抵应为 $(5 + 3) - (8 + 12) = -12$（次），最终总次数为 $700 - 12 = 688$ 次',
        math_value: '688',
        misconception: '正偏差总和 +20 大于负偏差总和 -8，合起来应是超出标准 12 次而非不足 12 次',
      },
    ],
    correct_option: 'B',
    misconception_hint: '记录里的 -5 和 -3 表示比 140 次少跳了 5 次和 3 次，合并总偏差时应当减去，不能把负号丢掉当成加号！',
    solving_tip: '核查“基准总数 $+$ 偏差和”简算法，重点盯住第二步处理负数记录时是“扣掉不足”还是“错加了不足”，也可以逐人还原真实次数相加来交叉验算。',
    explanation:
      '① 核查第一步：如果 $5$ 名队员每人都恰好跳满标准 $140$ 次（含记作 $0$ 的那名队员实际也是 $140$ 次），基准总数为 $140 \\times 5 = 700$ 次，step1 正确。\n② 定位错误在第二步（step2）：$+8$ 和 $+12$ 表示共多跳了 $8 + 12 = 20$ 次，而 $-5$ 和 $-3$ 表示共少跳了 $5 + 3 = 8$ 次；小磊把负号丢掉全加起来算成了 $+28$ 次，多算了 $16$ 次。正确净偏差应为多跳的 $20$ 次减去少跳的 $8$ 次，得 $+12$ 次。\n③ 逐人还原交叉验算：$5$ 人实际次数分别为 $148$、$135$、$140$、$152$、$137$，相加得 $148 + 135 + 140 + 152 + 137 = 712$（次），与 $700 + 12 = 712$（次）完全一致，故选 B。',
    pitfall_summary: '除了小磊犯的“丢负号全相加”外，选 C 的同学踩中了另一个经典误区——把“偏差记为 $0$”当成了“一下都没跳（$0$ 次）”。',
    core_understanding: '“基准值 $\\times$ 人数 $+$ 正偏差和 $-$ 负偏差和”是处理成组达标统计数据最省力的计算策略，正负抵消大大减少了三位数连加的计算量。',
    extension_tip: '延伸计算：根据刚才算出的总次数 $712$ 次，这 $5$ 名队员平均每人跳了多少次？（答案：$712 \\div 5 = 142.4$ 次，也可以直接用 $140 + 12 \\div 5 = 142.4$ 次！）',
    math_check: {
      kind: 'rational_eval',
      expression: '140 * 5 + (8 + 12) - (5 + 3)',
      expected: '712',
    },
    verify: V,
  },

  // ==================== Topic 2: frac.direct-inverse-proportion (9 questions) ====================
  {
    id: 'q.frac.direct-inverse-proportion.1',
    topic_id: 'frac.direct-inverse-proportion',
    role: 'primary',
    question_type: 'choice',
    prompt: '在下列四个实际情境中，两种相关联的量成**反比例关系**的是（ ）。',
    options: [
      {
        key: 'A',
        label: '读一本 $200$ 页的科普书，已经读完的页数与还没有读的页数',
        misconception: '已读页数 + 未读页数 = 200（和一定，不是乘积一定），虽然一增一减但不成反比例',
      },
      {
        key: 'B',
        label: '圆的周长 $C$ 与它的直径 $d$',
        misconception: 'C ÷ d = π（比值一定），圆的周长与直径成正比例关系而非反比例关系',
      },
      {
        key: 'C',
        label: '正方形的面积 $S$ 与它的边长 $a$',
        misconception: 'S ÷ a = a（比值随边长变化不是定值），S × a = a³ 也不是定值，故既不成正比例也不成反比例',
      },
      {
        key: 'D',
        label: '装订一批总页数固定的练习本，每本练习本的页数与装订成的本数',
      },
    ],
    correct_option: 'D',
    solving_tip: '判断成不成反比例，不要只看“一个变大、另一个变小”，必须写出乘积式：只有“量甲 $\\times$ 量乙 $=$ 固定不变的常数”才成反比例！',
    explanation:
      '① 检验 A：$\\text{已读页数} + \\text{未读页数} = 200$，是“和一定”而非“乘积一定”（如 $50 \\times 150 \\neq 100 \\times 100$），不成比例。\n② 检验 B：$\\frac{C}{d} = \\pi$（一定），比值固定不变，成正比例关系。\n③ 检验 C：正方形面积 $S = a^2$，$\\frac{S}{a} = a$ 随边长改变而改变，乘积也不固定，不成任何比例。\n④ 检验 D：$\\text{每本的页数} \\times \\text{装订的本数} = \\text{这批纸的总页数}$（一定），两种相关联量的乘积始终保持不变，严格满足反比例定义，故选 D。',
    pitfall_summary: '选项 A（“和一定”的一增一减）是反比例辨析题中迷惑性最强的干扰项，必须养成动手举两组数算一算乘积是否相等的习惯。',
    core_understanding: '正比例的本质是“比值（商）守恒”，反比例的本质是“乘积守恒”；加减法守恒（和一定、差一定）都不属于比例关系。',
    extension_tip: '对比追问：如果把 D 改成“每本练习本都是 $40$ 页，需要纸张的总页数与装订的本数”，这时成什么比例？（答案：$\\frac{\\text{总页数}}{\\text{本数}} = 40$ 比值一定，变成正比例关系了！）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'A:和一定不成比例；B:C/d=π正比例；C:S/a=a不成比例；D:每本页数×本数=总页数(一定)成反比例',
    },
    verify: V,
  },
  {
    id: 'q.frac.direct-inverse-proportion.2',
    topic_id: 'frac.direct-inverse-proportion',
    role: 'confirm',
    question_type: 'numeric_or_fraction',
    prompt:
      '在一幅比例尺为 $1 : 3000000$ 的高铁线路规划图上，量得甲、乙两座车站之间的图上距离是 $4\\text{ cm}$。甲、乙两座车站之间的实际距离是多少千米？',
    correct_value: '120',
    input_hint: '直接填写换算为“千米”后的整数',
    solving_tip: '根据比例尺 $1 : 3000000$ 的含义，图上 $1\\text{ cm}$ 代表实际 $3000000\\text{ cm}$，先把 $3000000\\text{ cm}$ 去掉 $5$ 个 $0$ 化成 $30\\text{ km}$，再乘图上厘米数最不容易数错零！',
    explanation:
      '① 解读比例尺意义：比例尺 $1 : 3000000$ 表示图上距离 $1\\text{ cm}$ 对应实际距离 $3000000\\text{ cm}$。\n② 换算单厘米代表的千米数：因为 $1\\text{ km} = 1000\\text{ m} = 100000\\text{ cm}$（进率是 $10$ 万，即 $5$ 个 $0$），所以 $3000000\\text{ cm} = 3000000 \\div 100000 = 30\\text{ km}$。\n③ 求图上 $4\\text{ cm}$ 对应的实际距离：$30 \\times 4 = 120$（$\\text{km}$）。（若列比例方程 $\\frac{4}{x} = \\frac{1}{3000000}$，得 $x = 12000000\\text{ cm} = 120\\text{ km}$，结果一致。）',
    pitfall_summary: '比例尺计算九成以上的失分都出在“数错 $0$ 的个数”：把 $1\\text{ km}$ 误记成 $1000\\text{ cm}$ 或 $10000\\text{ cm}$，导致算成 $12000\\text{ km}$ 或 $1200\\text{ km}$。',
    core_understanding: '厘米化千米要跨越两级单位：厘米 $\\xrightarrow{\\div 100}$ 米 $\\xrightarrow{\\div 1000}$ 千米，合起来一共除以 $100000$（小数点向左移 $5$ 位）。',
    extension_tip: '逆向追问：如果丙、丁两站的实际距离是 $210\\text{ km}$，画在同一幅比例尺为 $1 : 3000000$ 的地图上，图上距离应画多少厘米？（答案：$210 \\div 30 = 7\\text{ cm}$）',
    math_check: {
      kind: 'rational_eval',
      expression: '4 * 3000000 / 100000',
      expected: '120',
    },
    verify: V,
  },
  {
    id: 'q.frac.direct-inverse-proportion.3',
    topic_id: 'frac.direct-inverse-proportion',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '在方格纸上，把一个长 $6\\text{ cm}$、宽 $4\\text{ cm}$ 的长方形按 $3 : 1$ 的比放大，放大后得到的新长方形的**面积**是多少平方厘米？',
    correct_value: '216',
    input_hint: '直接填写放大后新长方形的面积数值（整数）',
    solving_tip: '按 $3 : 1$ 放大意味着长方形的“长”和“宽”要**同时**扩大到原来的 $3$ 倍，分别算出新长和新宽再相乘求面积，切勿只把原面积乘 $3$！',
    explanation:
      '① 分别求放大后的新长和新宽：原长 $6\\text{ cm}$ 按 $3 : 1$ 放大后为 $6 \\times 3 = 18\\text{ cm}$；原宽 $4\\text{ cm}$ 按 $3 : 1$ 放大后为 $4 \\times 3 = 12\\text{ cm}$。\n② 计算放大后新长方形的面积：$S_{\\text{新}} = 18 \\times 12 = 216$（$\\text{cm}^2$）。\n③ 面积倍数关系验算：原长方形面积 $S_{\\text{原}} = 6 \\times 4 = 24\\text{ cm}^2$，边长按 $3 : 1$ 放大，面积扩大为原来的 $3 \\times 3 = 9$ 倍，$24 \\times 9 = 216\\text{ cm}^2$，两种算法完全吻合。',
    pitfall_summary: '最常见错解是算出原面积 $6 \\times 4 = 24\\text{ cm}^2$ 后，直接用 $24 \\times 3 = 72\\text{ cm}^2$（只放大了一个维度，相当于只拉长了长、没拉长宽）。',
    core_understanding: '长度是一维量，按 $k : 1$ 放大变为 $k$ 倍；面积是长与宽两个一维量的乘积，两个因数各乘 $k$，乘积必然变为 $k \\times k = k^2$ 倍。',
    extension_tip: '举一反三：如果把这个放大后的长 $18\\text{ cm}$、宽 $12\\text{ cm}$ 的长方形再按 $1 : 2$ 的比缩小，缩小后的面积是多少平方厘米？（答案：长 $9\\text{ cm}$、宽 $6\\text{ cm}$，面积 $9 \\times 6 = 54\\text{ cm}^2$）',
    math_check: {
      kind: 'rational_eval',
      expression: '(6 * 3) * (4 * 3)',
      expected: '216',
    },
    verify: V,
  },
  {
    id: 'q.frac.direct-inverse-proportion.4',
    topic_id: 'frac.direct-inverse-proportion',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '一种精密芯片引脚的实际长度只有 $3.5\\text{ mm}$，工程师把它放大画在检验图纸上，量得图上长度是 $7\\text{ cm}$。这张检验图纸的比例尺是（ ）。',
    options: [
      {
        key: 'A',
        label: '$1 : 20$',
        misconception: '把比例尺前项和后项的顺序颠倒了，写成了“实际距离 : 图上距离”',
      },
      {
        key: 'B',
        label: '$20 : 1$',
      },
      {
        key: 'C',
        label: '$2 : 1$',
        misconception: '没有统一单位就直接用 7 ÷ 3.5 = 2，漏掉了 1 cm = 10 mm 的进率换算',
      },
      {
        key: 'D',
        label: '$20\\text{ mm} : 1\\text{ mm}$',
        misconception: '比例尺表示两个同类长度的倍比关系，化简后的比例尺前后项不能带计量单位',
      },
    ],
    correct_option: 'B',
    solving_tip: '求比例尺始终遵循两步：① 严格按“图上距离在前、实际距离在后”站队（不管谁大谁小！）；② 先统一成相同单位（毫米）再化简成不带单位的最简整数比。',
    explanation:
      '① 对准公式位置：$\\text{比例尺} = \\text{图上距离} : \\text{实际距离} = 7\\text{ cm} : 3.5\\text{ mm}$。\n② 统一长度单位：因为 $1\\text{ cm} = 10\\text{ mm}$，所以 $7\\text{ cm} = 70\\text{ mm}$，原比化为 $70\\text{ mm} : 3.5\\text{ mm} = 70 : 3.5$（比值无单位）。\n③ 化简为最简整数比：前后项同乘 $10$ 得 $700 : 35$，再同除以 $35$ 得 $20 : 1$，故选 B。',
    pitfall_summary: '做习惯了 $1 : 500000$ 这类地图缩小比例尺的同学，一算出 $20$ 和 $1$ 就会下意识写成 $1 : 20$（错选 A）；记住精密零件图纸是放大比例尺，前项比后项大！',
    core_understanding: '无论是缩小地图还是放大零件图，比例尺的定义只有一个——始终是“图上距离 $:$ 实际距离”，前项大于后项代表放大，前项小于后项代表缩小。',
    extension_tip: '顺向应用：在这张比例尺为 $20 : 1$ 的图纸上，如果测得另一个元件的图上宽度是 $5\\text{ cm}$，它的实际宽度是多少毫米？（答案：$5\\text{ cm} = 50\\text{ mm}$，$50 \\div 20 = 2.5\\text{ mm}$）',
    math_check: {
      kind: 'rational_eval',
      expression: '(7 * 10) / 3.5',
      expected: '20',
    },
    verify: V,
  },
  {
    id: 'q.frac.direct-inverse-proportion.5',
    topic_id: 'frac.direct-inverse-proportion',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '已知两种相关联的非零变量 $x$ 和 $y$ 满足等式 $\\frac{4}{x} = \\frac{y}{9}$，那么 $x$ 与 $y$ 成______关系。（请填“正比例”或“反比例”）',
    accepted_answers: ['反比例'],
    placeholder: '请填“正比例”或“反比例”',
    misconception_hint: '先利用比例的基本性质“内项之积等于外项之积”把分数比例式交叉相乘化简，看看是 x×y 等于常数，还是 y÷x 等于常数。',
    solving_tip: '看到形如 $\\frac{a}{x} = \\frac{y}{b}$ 的比例式，不要因为看见分数线就猜正比例！先用“外项积 $=$ 内项积”变形，看 $x$ 和 $y$ 最终是相乘还是相除。',
    explanation:
      '① 运用比例的基本性质变形：在比例 $\\frac{4}{x} = \\frac{y}{9}$（即 $4 : x = y : 9$）中，两个外项是 $4$ 和 $9$，两个内项是 $x$ 和 $y$。\n② 列出内项积等于外项积：$x \\times y = 4 \\times 9 = 36$。\n③ 对照比例判据：因为变量 $x$ 与 $y$ 对应的**乘积**始终等于固定常数 $36$（一定），所以 $x$ 与 $y$ 成**反比例**关系。',
    pitfall_summary: '很多同学一看到等式两边都是分数形式，不经变形就直接填了“正比例”，忽略了 $x$ 在左边分母、$y$ 在右边分子，交叉相乘后其实是乘积一定。',
    core_understanding: '判断隐蔽代数式中两变量的比例关系，核心动作是“把变量移到等号同一侧，把常数移到等号另一侧”，化成 $xy = k$ 或 $\\frac{y}{x} = k$ 的标准模样再下结论。',
    extension_tip: '对比变形：如果等式改成 $\\frac{x}{4} = \\frac{y}{9}$，$x$ 和 $y$ 成什么比例？（答案：交叉相乘得 $9x = 4y \\Rightarrow \\frac{y}{x} = \\frac{9}{4}$ 比值一定，成正比例！）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '由 4/x = y/9 外项积等于内项积得 x*y = 36（乘积为非零常数），严格满足反比例定义',
    },
    verify: V,
  },
  {
    id: 'q.frac.direct-inverse-proportion.6',
    topic_id: 'frac.direct-inverse-proportion',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】把一个三个内角分别为 $30^\\circ$、$60^\\circ$、$90^\\circ$ 的直角三角形按 $2 : 1$ 的比放大后，所得新三角形的周长是原来的 $2$ 倍，面积是原来的 $4$ 倍，而三个内角的度数依然是 $30^\\circ$、$60^\\circ$、$90^\\circ$。该说法正确吗？',
    correct_boolean: true,
    misconception_hint: '图形的放大与缩小只按比例改变边长（周长乘 k、面积乘 k²），绝不改变图形的形状和各内角的度数（三角形内角和恒为 180°）！',
    solving_tip: '逐项核对图形按 $k : 1$（这里 $k = 2$）放大的三条性质：① 周长乘 $k$？② 面积乘 $k^2$？③ 角度变不变？',
    explanation:
      '① 核对周长变化：按 $2 : 1$ 放大时，三角形的三条边长都变为原来的 $2$ 倍，三边之和（周长）也随之变为原来的 $2$ 倍。\n② 核对面积变化：直角三角形的两条直角边（底和高）各变为原来的 $2$ 倍，面积 $S = \\frac{1}{2}ab$ 变为原来的 $2 \\times 2 = 4$ 倍。\n③ 核对内角度数：图形放大只改变大小、不改变形状（任意三角形内角和恒为 $180^\\circ$），所以三个内角度数保持 $30^\\circ$、$60^\\circ$、$90^\\circ$ 完全不变。三项全对，故判断为 True。',
    pitfall_summary: '不少同学会误以为“整个三角形放大 $2$ 倍，角也跟着放大 $2$ 倍变成 $60^\\circ, 120^\\circ, 180^\\circ$”，实际上角的大小只与两边张开的程度有关，与边的长短无关。',
    core_understanding: '图形的放大与缩小属于“保角、成比例改变线段长度”的相似变换：角度是 $0$ 次量（$k^0 = 1$ 倍不变），长度是 $1$ 次量（$k$ 倍），面积是 $2$ 次量（$k^2$ 倍）。',
    extension_tip: '动手小思考：如果用一个能放大 $3$ 倍的放大镜去看一个 $25^\\circ$ 的角，从放大镜里看到的角是多少度？（答案：仍然是 $25^\\circ$！）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '按2:1放大：边长与周长×2，面积×2²=4，相似变换保角性使内角仍为30°、60°、90°(和180°)，命题为真',
    },
    verify: V,
  },
  {
    id: 'q.frac.direct-inverse-proportion.7',
    topic_id: 'frac.direct-inverse-proportion',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '在下列各组数量关系中，两种量成**正比例关系**的有（ ）。',
    options: [
      {
        key: 'A',
        label: '正方形的周长 $C$ 与它的边长 $a$',
      },
      {
        key: 'B',
        label: '同一种钢材每立方分米的质量一定，钢材的质量与体积',
      },
      {
        key: 'C',
        label: '长方形的周长固定为 $24\\text{ cm}$，它的长与宽',
        misconception: '长 + 宽 = 12 cm（和一定，不是比值一定），长与宽不成任何比例关系',
      },
      {
        key: 'D',
        label: '小学生每个年龄对应的身高（一个人的身高与他的年龄）',
        misconception: '身高与年龄虽然在成长期大体同增，但比值并不固定（成年后年龄增长身高不再按比例增长），不成正比例',
      },
    ],
    correct_options: ['A', 'B'],
    misconception_hint: '正比例不仅要求一个量随另一个量变化，还必须严格满足“两量对应的比值（商）始终是一个固定不变的数”。',
    solving_tip: '逐项做除法检验“$\\text{量甲} \\div \\text{量乙}$”是不是一个固定不变的常数：是定值就选，不是定值就排除。',
    explanation:
      '① 检验 A：正方形周长 $C = 4a$，故 $\\frac{C}{a} = 4$（固定常数），比值一定，成正比例。\n② 检验 B：$\\frac{\\text{钢材质量}}{\\text{钢材体积}} = \\text{每立方分米钢材的质量}$（固定不变），比值一定，成正比例。\n③ 检验 C：长方形周长 $24\\text{ cm}$ 意味着 $\\text{长} + \\text{宽} = 12\\text{ cm}$，是“和一定”而非比值一定，不成比例。\n④ 检验 D：人的身高与年龄没有固定不变的比值（如 $10$ 岁 $140\\text{ cm}$，不可能 $40$ 岁长到 $560\\text{ cm}$），不成正比例。故选 A、B。',
    pitfall_summary: '选项 D 是课本经典生活辨析题：很多同学把“你长我也长”误等同于正比例，忘了正比例必须是**均匀等倍**增长（商一定）。',
    core_understanding: '正比例图象在方格纸上必须是一条经过原点 $(0, 0)$ 的笔直射线，凡是增长快慢不一（弯曲）或一增一减的都不成正比例。',
    extension_tip: '追问辨析：同一时刻、同一地点，竖直立在阳光下的竹竿高度与它的影长成什么比例？（答案：太阳光线平行，物高与影长的比值一定，成正比例！）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'A:C/a=4(定值,正比例)；B:质量/体积=每立方分米质量(定值,正比例)；C:长+宽=12(和一定,不成比例)；D:身高/年龄非定值',
    },
    verify: V,
  },
  {
    id: 'q.frac.direct-inverse-proportion.8',
    topic_id: 'frac.direct-inverse-proportion',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '同一时刻、同一地点，一棵高 $1.8\\text{ m}$ 的小树在阳光下的影长是 $1.2\\text{ m}$，旁边教学楼的影长是 $10\\text{ m}$。请将用**正比例**求教学楼实际高度的四个标准步骤按正确顺序排列。',
    items: [
      {
        id: 's1',
        label: '根据比例的基本性质“内项之积等于外项之积”化为 $1.2x = 1.8 \\times 10 = 18$，解得 $x = 15$',
      },
      {
        id: 's2',
        label: '分析不变量：同一时刻同一地点太阳光下，$\\frac{\\text{物体高度}}{\\text{影长}}$ 的比值一定，物高与影长成正比例；设教学楼实际高为 $x\\text{ m}$',
      },
      {
        id: 's3',
        label: '检验 $\\frac{15}{10} = 1.5$ 与 $\\frac{1.8}{1.2} = 1.5$ 比值完全相等，写出答语：教学楼实际高 $15\\text{ m}$',
      },
      {
        id: 's4',
        label: '按“树高比树影 $=$ 楼高比楼影”的对应顺序，列出正比例等式 $\\frac{1.8}{1.2} = \\frac{x}{10}$',
      },
    ],
    correct_order: ['s2', 's4', 's1', 's3'],
    misconception_hint: '用比例解决问题遵循“判比例并设未知数（s2）→ 按对应关系列比例式（s4）→ 用基本性质解比例（s1）→ 验算比值并作答（s3）”的四步规范。',
    solving_tip: '按照“先定比例关系设 $x$ $\\rightarrow$ 再对位列比例式 $\\rightarrow$ 交叉相乘解出 $x$ $\\rightarrow$ 检验比值写答语”的标准流程排序。',
    explanation:
      '① 第一步先判别比例类型并设未知数：明确同一时刻物高与影长比值一定（成正比例），设教学楼高 $x\\text{ m}$（s2）。\n② 第二步注意前后项一一对应列出等比式：分子都放物高、分母都放影长，得 $\\frac{1.8}{1.2} = \\frac{x}{10}$（s4）。\n③ 第三步应用比例基本性质解比例：$1.2x = 18 \\Rightarrow x = 15$（s1）。\n④ 第四步代入验算两边的比值是否都等于 $1.5$ 并规范作答（s3）。故正确顺序为 s2 $\\rightarrow$ s4 $\\rightarrow$ s1 $\\rightarrow$ s3。',
    pitfall_summary: '列正比例式时最怕“一边是物高比影长、另一边却写成了影长比物高”（如错列成 $\\frac{1.8}{1.2} = \\frac{10}{x}$），养成左右两边分子同类、分母同类的习惯即可避免。',
    core_understanding: '同一时刻太阳光线互相平行，物体、影子和太阳光线围成的直角三角形形状相同，这正是九年级“相似三角形对应边成比例”在小学阶段的首次亮相。',
    extension_tip: '口算巩固：如果同一时刻测得旗杆的高度是 $12\\text{ m}$，它的影长是多少米？（答案：由物高是影长的 $1.5$ 倍，得影长 $12 \\div 1.5 = 8\\text{ m}$）',
    math_check: {
      kind: 'rational_eval',
      expression: '1.8 * 10 / 1.2',
      expected: '15',
    },
    verify: V,
  },
  {
    id: 'q.frac.direct-inverse-proportion.9',
    topic_id: 'frac.direct-inverse-proportion',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将左侧四个比例尺、图形缩放与正反比例应用题，与右侧对应的正确计算结果配对（右侧含 $1$ 个干扰项）。',
    left_items: [
      { id: 'L1', label: '自行车前齿轮有 $48$ 个齿，后齿轮有 $16$ 个齿，前齿轮蹬 $1$ 圈，后齿轮转动的圈数' },
      { id: 'L2', label: '在比例尺为 $1 : 500$ 的校园平面图上，量得花坛直径为 $2\\text{ cm}$，花坛的实际直径' },
      { id: 'L3', label: '把底为 $5\\text{ cm}$、高为 $4\\text{ cm}$ 的三角形按 $2 : 1$ 放大后，新三角形的面积' },
      { id: 'L4', label: '施工队修一条水渠，每天修 $60\\text{ m}$ 需 $15$ 天完成；若每天修 $75\\text{ m}$，完成所需的天数' },
    ],
    right_options: [
      { id: 'R1', label: '$10\\text{ m}$' },
      { id: 'R2', label: '$12$ 天' },
      { id: 'R3', label: '$3$ 圈' },
      { id: 'R4', label: '$20\\text{ cm}^2$' },
      { id: 'R5', label: '$40\\text{ cm}^2$' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R3' },
      { left_id: 'L2', right_id: 'R1' },
      { left_id: 'L3', right_id: 'R5' },
      { left_id: 'L4', right_id: 'R2' },
    ],
    misconception_hint: '注意 L3 三角形原面积是 5×4÷2 = 10 cm²，按 2:1 放大后面积变为 2² = 4 倍（40 cm²），干扰项 20 cm² 是误乘了 2 倍！',
    solving_tip: '逐题抓不变量速算：齿轮传动“齿数 $\\times$ 圈数”一定；比例尺乘 $500$ 后厘米化米；三角形缩放面积乘 $2^2$；工程总量一定“工效 $\\times$ 天数”一定。',
    explanation:
      '① L1 自行车链条传动中，前齿轮与后齿轮转过的总齿数相等（反比例）：$16 \\times \\text{圈数} = 48 \\times 1 \\Rightarrow \\text{圈数} = 48 \\div 16 = 3$（圈），匹配 R3。\n② L2 实际直径 $= 2 \\times 500 = 1000\\text{ cm} = 10\\text{ m}$，匹配 R1。\n③ L3 原三角形面积为 $5 \\times 4 \\div 2 = 10\\text{ cm}^2$，按 $2 : 1$ 放大后底为 $10\\text{ cm}$、高为 $8\\text{ cm}$，新面积为 $10 \\times 8 \\div 2 = 40\\text{ cm}^2$（即 $10 \\times 2^2 = 40\\text{ cm}^2$），匹配 R5（干扰项 R4 的 $20\\text{ cm}^2$ 是误将面积只乘了 $2$）。\n④ L4 水渠总长一定（反比例）：$60 \\times 15 \\div 75 = 900 \\div 75 = 12$（天），匹配 R2。',
    pitfall_summary: 'L1（课本《自行车里的数学》）容易把前后齿轮比算反，L3 既容易算三角形面积忘除以 $2$，又容易缩放面积时只乘 $k$ 忘乘 $k^2$。',
    core_understanding: '把机械齿轮、地图测绘、几何缩放与工程进度放在一起对比，能看清它们背后共同的比例骨架——“要么商守恒，要么积守恒”。',
    extension_tip: '课本拓展：在 L1 中，如果自行车后轮半径是 $30\\text{ cm}$（周长约 $1.884\\text{ m}$），蹬一圈前脚踏板，自行车能向前走多远？（答案：后轮转 $3$ 圈，走 $1.884 \\times 3 = 5.652\\text{ m}$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'L1:48*1/16=3圈(R3); L2:2*500cm=10m(R1); L3:(5*2)*(4*2)/2=40cm²(R5); L4:60*15/75=12天(R2)',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'math-prim-g6-neg-prop-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
