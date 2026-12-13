import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 课程扩充教研组（双人核验）',
  date: '2026-12-08',
};

const TOPICS: Topic[] = [
  {
    id: 'geo.circle-chord-tangent',
    subject: 'math',
    name: '圆：垂径定理、圆周角、切线与扇形',
    grade: 9,
    stage: '初中',
    module: 'geometry',
    standard:
      '义务教育数学课程标准（2022年版）第四学段（7~9年级）“图形与几何·图形的性质”：探索并证明垂径定理、圆周角定理及其推论，了解圆内接四边形对角互补；探索切线与过切点半径的关系及切线长定理，会计算圆的弧长、扇形的面积与圆锥侧面积。',
    curriculum_ref:
      "人教版（2024）九年级上册第二十九章《圆》、第三十章《直线与圆的位置关系》（垂径定理、圆周角、切线的判定与性质、弧长和扇形面积）",
    mastery:
      '能过圆心作弦的垂线构造“半径、弦心距、半弦”直角三角形利用勾股定理求值；熟练运用圆周角定理、直径对直角与圆内接四边形对角互补导角；掌握切线的性质与判定及切线长定理，准确计算弧长、扇形面积与圆锥侧面展开扇形。',
    study_guide: {
      concept_plain:
        "圆上每一点到圆心的距离都等于半径。垂径定理：垂直于弦的直径平分这条弦，因此半径、弦心距和半弦构成直角三角形。圆周角定理：同弧所对的圆周角等于它所对圆心角的一半；直径所对的圆周角是直角。切线垂直于过切点的半径。弧长和扇形面积按“圆心角占 $360^\\circ$ 的几分之几”来计算。",
      core_rules: [
        '垂径勾股铁三角：垂直于弦的直径平分弦，弦心距 $d$、半弦 $\\frac{a}{2}$ 与半径 $R$ 满足 $R^2 = d^2 + \\left(\\frac{a}{2}\\right)^2$。',
        '圆周角三大推论：同弧所对圆周角等于圆心角的一半；直径所对圆周角是 $90^\\circ$ 直角；圆内接四边形对角互补（和为 $180^\\circ$）。',
        '切线与切线长口诀：见切点连半径得垂直（$OM \\perp l$）；从圆外一点引两条切线，切线长相等且连心线平分夹角（$PA = PB$）。',
        '弧长扇形与圆锥对接：弧长 $l = \\frac{n\\pi R}{180}$，扇形面积 $S = \\frac{n\\pi R^2}{360} = \\frac{1}{2}lR$；圆锥底面周长 $2\\pi r$ 等于侧面展开扇形弧长 $l$，母线为扇形半径 $R$。',
      ],
      steps: [
        '第一步（见弦作垂构直角）：凡求弦长、弦心距或拱桥管道半径，立刻过圆心向弦作垂线并连端点半径，先取半弦 $\\frac{a}{2}$，再列勾股方程 $R^2 = d^2 + \\left(\\frac{a}{2}\\right)^2$。',
        '第二步（见弧找角看直径）：导角时先确定所对的同一段弧，用“圆周角 $= \\frac{1}{2}$ 圆心角”转化；见直径立刻连出 $90^\\circ$ 圆周角，见圆内接四边形立刻写对角之和等于 $180^\\circ$。',
        '第三步（切线辅助线二选一）：已知切线或已指明公共点证切线时“连半径，用/证垂直”；未指明公共点证相切时“过圆心作垂直，证垂线段等于半径”。',
        '第四步（扇形圆锥分清双半径）：区分圆锥底面半径 $r$ 与母线（展开扇形半径 $R$），紧紧抓住“底面周长 $2\\pi r =$ 展开扇形弧长 $l$”即 $\\frac{r}{R} = \\frac{n}{360}$ 换算。',
      ],
      pitfall:
        '三大高频易错错误：① 垂径定理列勾股方程时忘记把整弦除以 $2$，或拱高 $h$ 与弦心距 $d$ 混淆（劣弧拱桥中弦心距 $d = R - h$ 而非 $h$）；② 忽略一条非直径的弦在圆中所对圆周角有优弧顶点和劣弧顶点两个互补解；③ 圆锥侧面展开计算中把底面半径 $r$ 和扇形半径（母线 $R$）张冠李戴。',
      parent_tip:
        "用一个碗和一根筷子比作圆和弦，问孩子：“弦长 8 cm，圆心到弦的距离是 3 cm，求半径时勾股定理里用 8 还是 4？”（用一半 4，半径是 5 cm）再问：“把纸杯侧面剪开铺平是扇形，扇形的弧长等于纸杯哪里的长度？”（杯口或杯底圆的周长）都答对，说明会把实物转化成几何图形。",
      worked_example: {
        problem:
          '某地下圆柱形排水管道的横截面为 $\\odot O$，测得管内水面宽 $AB = 16\\text{ dm}$，水面低于圆心且最深处水深（拱高）$CD = 4\\text{ dm}$，求该排水管道横截面的半径 $R$。',
        walkthrough: [
          '过圆心 $O$ 作 $OD \\perp AB$ 交水面弦 $AB$ 于点 $C$、交管道底部于点 $D$，由垂径定理得半弦 $AC = \\frac{1}{2}AB = 8\\text{ dm}$。',
          '设管道截面半径 $OA = OD = R\\text{ dm}$，因水面在圆心下方且水深 $CD = 4\\text{ dm}$，故弦心距 $OC = OD - CD = R - 4$。',
          '在 $\\text{Rt}\\triangle OAC$ 中由勾股定理列方程：$R^2 = (R - 4)^2 + 8^2$，展开化简得 $8R = 80$。',
          '解得 $R = 10$，代回检验弦心距 $OC = 6\\text{ dm}$，满足 $6^2 + 8^2 = 10^2$ 且水深 $4 < 10$，完全吻合。',
        ],
        answer: '$10\\text{ dm}$',
      },
      mistake_contrast: {
        wrong:
          '弦长 $AB = 16$、弦心距 $d = 6$ 求半径：$R^2 = 6^2 + 16^2 = 292$；底面半径 $r = 3$、母线 $R = 5$ 的圆锥侧面积：$S_{\\text{侧}} = \\pi r^2 = 9\\pi$。',
        correct:
          '先取半弦 $\\frac{AB}{2} = 8$，由 $R^2 = 6^2 + 8^2 = 100$ 得 $R = 10$；圆锥侧面展开扇形弧长为 $2\\pi r = 6\\pi$、扇形半径为母线 $R = 5$，故 $S_{\\text{侧}} = \\frac{1}{2} \\times 6\\pi \\times 5 = 15\\pi$。',
        analysis:
          '第一处错在直接拿整条弦长 $16$ 代入勾股定理，漏掉了“平分弦”取半弦 $8$；第二处错把圆锥底面积公式 $\\pi r^2$ 当成了侧面积公式 $\\pi r R$（即 $\\frac{1}{2}lR$）。',
      },
      quick_checks: [
        {
          question: '同一段劣弧所对的圆心角如果是 $110^\\circ$，它所对的圆周角是多少度？直径所对的圆周角又是多少度？',
          answer:
            '同弧所对的圆周角等于圆心角的一半，即 $55^\\circ$；直径（对应 $180^\\circ$ 半圆弧）所对的圆周角恒为 $90^\\circ$ 直角。',
        },
        {
          question: '证明一条直线是圆的切线时，“连半径证垂直”和“作垂直证半径”分别在什么情形下选用？',
          answer:
            '当直线与圆已有明确公共点时，连结圆心与该公共点，证明半径垂直于直线；当未指明公共点时，过圆心向直线作垂线，证明垂线段长等于圆的半径。',
        },
      ],
    },
    verify: V,
  },
  {
    id: 'geo.trig-right-triangle',
    subject: 'math',
    name: '锐角三角函数与解直角三角形',
    grade: 9,
    stage: '初中',
    module: 'geometry',
    standard:
      '义务教育数学课程标准（2022年版）第四学段（7~9年级）“图形与几何·图形的变化”：利用相似的直角三角形探索并认识锐角三角函数（$\\sin A, \\cos A, \\tan A$），知道 $30^\\circ, 45^\\circ, 60^\\circ$ 角的三角函数值；能用锐角三角函数解直角三角形，解决与仰角、俯角、坡度（坡比）、方向角相关的实际问题。',
    curriculum_ref:
      "人教版九年级下册第二十八章《锐角三角函数》（28.1 锐角三角函数，28.2 解直角三角形及其应用；当前课本库中 9 下为 2013 审定版）",
    mastery:
      '能在直角三角形及平移构造的格点直角三角形中准确求锐角的 $\\sin, \\cos, \\tan$ 值并结合勾股定理知二求三；熟记 $30^\\circ, 45^\\circ, 60^\\circ$ 特殊角函数值与互余关系 $\\sin A = \\cos(90^\\circ - A)$；能将仰俯角、坡度（$i = h:l = \\tan \\alpha$）与方向角实际测量问题转化为直角三角形模型求解。',
    study_guide: {
      concept_plain:
        "在直角三角形中，锐角的大小确定后，三条边之间的比值就确定了，与三角形的大小无关。在 $\\text{Rt}\\triangle ABC$（$\\angle C = 90^\\circ$）中，对于锐角 $A$：$\\sin A = \\frac{\\text{对边}}{\\text{斜边}}$，$\\cos A = \\frac{\\text{邻边}}{\\text{斜边}}$，$\\tan A = \\frac{\\text{对边}}{\\text{邻边}}$。利用这些关系，可以测量河宽、塔高等不便直接测量的距离。",
      core_rules: [
        '定义定位口诀（先找直角定斜边，再盯锐角分对邻）：$\\sin A = \\frac{\\text{对边}}{\\text{斜边}}$，$\\cos A = \\frac{\\text{邻边}}{\\text{斜边}}$，$\\tan A = \\frac{\\text{对边}}{\\text{邻边}}$；互余角满足 $\\sin A = \\cos(90^\\circ - A)$。',
        '特殊角阶梯记忆法：$30^\\circ, 45^\\circ, 60^\\circ$ 的 $\\sin$ 值依次为 $\\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}$，$\\cos$ 值刚好倒序；$\\tan$ 值依次为 $\\frac{\\sqrt{3}}{3}, 1, \\sqrt{3}$。',
        '仰角与俯角基准规则：向上看的仰角和向下看的俯角，统统是“视线与水平线的夹角”，绝不能当成视线与竖直墙面或铅垂线的夹角！',
        '坡度（坡比）定义式：坡度 $i = \\text{铅直高度 } h : \\text{水平宽度 } l = \\tan \\alpha$（$\\alpha$ 为坡角），斜坡面长度 $s = \\sqrt{h^2 + l^2}$ 绝不能当水平宽！',
      ],
      steps: [
        '第一步（无直角先作垂线或平移）：遇到网格斜角、航海方向角或双仰角测塔等非直角三角形，先过关键点作水平线/铅垂高（网格角可平移顶点连格点），拆分成含已知角的直角三角形。',
        '第二步（标三边按需选函数）：先圈出 $90^\\circ$ 对面的斜边，再看已知边与待求边相对锐角是“对、邻、斜”中的哪两项——涉及斜边用 $\\sin$ 或 $\\cos$，只涉及两直角边直接用 $\\tan$。',
        '第三步（双直角共边设未知数）：前后两处仰角测高或山顶看塔问题，设公共铅直边（或较短直角边）为 $x$，用两个特殊角的 $\\tan$ 表示两段水平距离，列差或和的方程解出 $x$。',
        '第四步（回归实际情境验算）：核查锐角的 $\\sin A, \\cos A$ 是否在 $(0, 1)$ 内，二次根式是否化为最简，并检查是否需要加上测角仪本身距地面的高度。',
      ],
      pitfall:
        '三大夺命陷阱：① 画俯角时没有先过观测点画水平虚线，误把视线与铅垂塔身的夹角标成俯角，导致 $30^\\circ$ 与 $60^\\circ$ 颠倒；② 坡度 $i = 1:2.4$ 时误把 $2.4$ 当作斜坡长（实为水平宽，三边比应为 $5:12:13$）；③ 测高题解出直角三角形铅直边后漏加人眼或测角仪离地高度。',
      parent_tip:
        "走斜坡时问孩子：“坡度 1:12 的意思是升高 1 米、水平前进 12 米，还是沿斜坡走 12 米？”（水平前进 12 米）“从阳台往下看汽车，俯角是视线和哪条线的夹角？”（水平线）都答对，说明分清了坡度和俯角的意思。",
      worked_example: {
        problem:
          '某水库大坝横断面迎水坡的坡度为 $i = 1:\\sqrt{3}$，测得迎水坡斜面长 $AB = 20\\text{ m}$，求该大坝的铅直高度 $BC$ 以及迎水坡的坡角 $\\alpha$。',
        walkthrough: [
          '过坡顶 $B$ 作水平底面的垂线 $BC \\perp AC$ 于点 $C$，根据坡度定义得 $i = \\frac{\\text{铅直高度 } BC}{\\text{水平宽度 } AC} = \\tan \\alpha$。',
          '由 $\\tan \\alpha = \\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3}$ 且 $\\alpha$ 为锐角，对照特殊角三角函数值得坡角 $\\alpha = 30^\\circ$。',
          '在 $\\text{Rt}\\triangle ABC$ 中已知斜边 $AB = 20\\text{ m}$ 求 $\\alpha$ 的对边 $BC$，选用正弦函数：$BC = AB \\cdot \\sin 30^\\circ = 20 \\times \\frac{1}{2} = 10\\text{ m}$。',
          '验算：水平宽 $AC = 10\\sqrt{3}\\text{ m}$，满足 $BC:AC = 1:\\sqrt{3}$ 且 $10^2 + (10\\sqrt{3})^2 = 400 = 20^2$，结果准确。',
        ],
        answer: '铅直高度为 $10\\text{ m}$，坡角 $\\alpha = 30^\\circ$',
      },
      mistake_contrast: {
        wrong:
          '在 $30\\text{ m}$ 高的楼顶 $A$ 测得地面目标 $B$ 的俯角为 $60^\\circ$，标出视线与竖直楼身夹角 $\\angle BAC = 60^\\circ$，得水平距离 $BC = 30 \\cdot \\tan 60^\\circ = 30\\sqrt{3}\\text{ m}$。',
        correct:
          '过楼顶 $A$ 作水平虚线 $AD \\parallel CB$，俯角为 $\\angle DAB = 60^\\circ$，由内错角相等得 $\\angle ABC = 60^\\circ$，故水平距离 $BC = \\frac{AC}{\\tan 60^\\circ} = \\frac{30}{\\sqrt{3}} = 10\\sqrt{3}\\text{ m}$。',
        analysis:
          '错误根源是没有先过观测点作水平基准线，把俯角错标在视线与铅垂线之间，导致直角三角形内锐角变成余角，正切乘除彻底算反。',
      },
      quick_checks: [
        {
          question: '在 $\\text{Rt}\\triangle ABC$ 中，$\\angle C = 90^\\circ$，若把三边长度同时扩大为原来的 $3$ 倍，$\\sin A$ 和 $\\tan A$ 的值会变大吗？',
          answer:
            '不会改变。因为放大前后的两个直角三角形相似，对应边的比值仅由锐角 $A$ 的度数唯一决定，与边长的具体尺寸无关。',
        },
        {
          question: '已知锐角 $A$ 满足 $\\sin A = \\frac{3}{5}$，不求角度你能直接说出 $\\cos(90^\\circ - A)$ 和 $\\tan A$ 的值吗？',
          answer:
            '由互余关系立得 $\\cos(90^\\circ - A) = \\sin A = \\frac{3}{5}$；设对边为 $3k$、斜边为 $5k$，由勾股定理得邻边为 $4k$，故 $\\tan A = \\frac{3}{4}$。',
        },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  { from: 'geo.isosceles-pythagorean', to: 'geo.circle-chord-tangent', strength: 'hard', reason: '圆中两条半径构成等腰三角形，垂径定理作弦心距与切线垂直于过切点半径均核心依赖勾股定理 r² = d² + (a/2)² 列方程求解', verify: V },
  { from: 'geo.trapezoid-circle-area', to: 'geo.circle-chord-tangent', strength: 'hard', reason: '九年级弧长公式 l=nπR/180 与扇形面积公式 S=nπR²/360（及 S=½lR）建立在小学圆的周长与圆面积公式之上', verify: V },
  { from: 'geo.rect-rhombus-square', to: 'geo.circle-chord-tangent', strength: 'soft', reason: '圆内接直角三角形直径对直角、切线长定理对称筝形及正方形内切外接圆常调用特殊四边形与斜边中线性质', verify: V },
  { from: 'geo.similar-triangles', to: 'geo.trig-right-triangle', strength: 'hard', reason: '当锐角 A 确定时，所有含锐角 A 的直角三角形均相似，对应边比值不变——相似三角形是正弦、余弦、正切函数有良定义的理论根基', verify: V },
  { from: 'alg.quad-radicals-pure', to: 'geo.trig-right-triangle', strength: 'hard', reason: '30°、45°、60° 特殊角三角函数值（√2/2、√3/2、√3/3、√3）的混合运算与仰俯角建模求解全程依赖二次根式化简计算', verify: V },
];

const QUESTIONS: Question[] = [
  // ==================== Topic 1: geo.circle-chord-tangent ====================
  {
    id: 'q.geo.circle-chord-tangent.1',
    topic_id: 'geo.circle-chord-tangent',
    role: 'primary',
    question_type: 'numeric_or_fraction',
    prompt:
      '一座圆弧形石拱桥的桥拱是一段劣弧。现测得桥下水面跨度（弦长）$AB = 24\\text{ m}$，拱顶 $C$ 到水面 $AB$ 的最大铅直距离（拱高）$CD = 8\\text{ m}$。求这座石拱桥桥拱所在圆的半径是多少米？',
    correct_value: '13',
    unit: 'm',
    input_hint: '直接填写整数或最简分数',
    solving_tip:
      '看到“圆弧拱桥 + 水面跨度 + 拱高”，立刻过圆心向水面弦作垂线，构造“半径 $R$、弦心距 $R-8$、半弦 $12$”直角三角形列勾股方程。',
    explanation:
      '① 设桥拱所在圆的圆心为 $O$，半径为 $R\\text{ m}$。连结 $OA$，因 $C$ 为劣弧 $AB$ 的拱顶（中点）且 $CD \\perp AB$ 于点 $D$，由垂径定理知直线 $CD$ 必过圆心 $O$，且平分弦 $AB$，故半弦 $AD = \\frac{1}{2}AB = 12\\text{ m}$。\n② 因为桥拱是劣弧，圆心 $O$ 位于水面 $AB$ 下方，故圆心到水面的弦心距 $OD = OC - CD = (R - 8)\\text{ m}$。\n③ 在 $\\text{Rt}\\triangle OAD$ 中，由勾股定理 $OA^2 = OD^2 + AD^2$ 列方程：$R^2 = (R - 8)^2 + 12^2$。\n④ 展开得 $R^2 = R^2 - 16R + 64 + 144$，化简得 $16R = 208$，解得 $R = 13$。验算：弦心距 $OD = 13 - 8 = 5\\text{ m}$，恰好构成 $5, 12, 13$ 勾股数组，$5^2 + 12^2 = 13^2$ 完全成立。',
    pitfall_summary:
      '最常见错误一是忘记把跨度 $24\\text{ m}$ 除以 $2$，直接拿 $24$ 当直角边；错误二是误把拱高 $8\\text{ m}$ 直接当成弦心距 $OD$，漏写了 $OD = R - 8$。',
    core_understanding:
      '垂径定理与勾股定理是解决一切圆中弦长、弓形高与管道液面宽度问题的常用搭配，核心在于用半径 $R$ 统一表示弦心距，利用平方项对消解一元一次方程。',
    extension_tip:
      '变式追问：若大雨后水面上升了 $7\\text{ m}$（此时水面距拱顶仅 $1\\text{ m}$，弦心距变为 $13 - 1 = 12\\text{ m}$），此时桥下水面跨度变为多少米？（答案：半弦为 $\\sqrt{13^2 - 12^2} = 5\\text{ m}$，水面跨度为 $10\\text{ m}$）',
    math_check: {
      kind: 'rational_eval',
      expression: '(8 * 8 + (24 / 2) * (24 / 2)) / (2 * 8)',
      expected: '13',
    },
    verify: V,
  },
  {
    id: 'q.geo.circle-chord-tangent.2',
    topic_id: 'geo.circle-chord-tangent',
    role: 'confirm',
    question_type: 'choice',
    prompt:
      '已知四边形 $ABCD$ 内接于 $\\odot O$，劣弧 $AC$ 所对的圆心角 $\\angle AOC = 116^\\circ$。若顶点 $D$ 位于优弧 $AC$ 上，顶点 $B$ 位于劣弧 $AC$ 上，则 $\\angle ABC$ 的度数为（　　）',
    options: [
      {
        key: 'A',
        label: '$58^\\circ$',
        math_value: '58',
        misconception: '只算出了优弧上顶点 $D$ 所对应的圆周角 $\\angle ADC = 58^\\circ$，误把劣弧上的角 $\\angle ABC$ 当成了它',
      },
      {
        key: 'B',
        label: '$122^\\circ$',
        math_value: '122',
      },
      {
        key: 'C',
        label: '$64^\\circ$',
        math_value: '64',
        misconception: '误以为圆周角与圆心角互补，直接用 $180^\\circ - 116^\\circ = 64^\\circ$ 求解',
      },
      {
        key: 'D',
        label: '$116^\\circ$',
        math_value: '116',
        misconception: '混淆了圆周角与圆心角的倍数关系，误认为圆内接四边形的内角等于圆心角',
      },
    ],
    correct_option: 'B',
    solving_tip:
      '看清顶点所在弧的位置！点 $D$ 在优弧上则它对着劣弧 $AC$，先由圆周角定理求 $\\angle ADC$，再用“圆内接四边形对角互补”求 $\\angle ABC$。',
    explanation:
      '① 确定弧与角的对应关系：顶点 $D$ 在优弧 $AC$ 上，因此圆周角 $\\angle ADC$ 所对的弧正是劣弧 $AC$。\n② 由圆周角定理（同弧所对的圆周角等于它所对圆心角的一半），得 $\\angle ADC = \\frac{1}{2}\\angle AOC = \\frac{1}{2} \\times 116^\\circ = 58^\\circ$。\n③ 因为四边形 $ABCD$ 内接于 $\\odot O$，根据圆内接四边形对角互补性质，有 $\\angle ABC + \\angle ADC = 180^\\circ$。\n④ 代入得 $\\angle ABC = 180^\\circ - 58^\\circ = 122^\\circ$。另解验算：$\\angle ABC$ 所对优弧的圆心角（优角）为 $360^\\circ - 116^\\circ = 244^\\circ$，取一半同样得 $122^\\circ$，故选 B。',
    pitfall_summary:
      '极易不看顶点 $B$ 在劣弧上，看见圆心角 $116^\\circ$ 就条件反射除以 $2$ 选 $58^\\circ$！务必牢记：顶点在劣弧上时，它张口对着的是对面的优弧，必为钝角。',
    core_understanding:
      '圆内接四边形对角之和恒为 $180^\\circ$，本质是因为一对对角所对的两段弧恰好拼成整圆 $360^\\circ$，而圆周角之和等于整圆度数的一半。',
    extension_tip:
      '变式追问：若将边 $CB$ 向点 $B$ 外延长至点 $E$，构成圆内接四边形的外角 $\\angle ABE$，它的度数是多少？（答案：圆内接四边形的外角等于它的内对角 $\\angle ADC$，即 $58^\\circ$）',
    math_check: {
      kind: 'rational_eval',
      expression: '180 - 116 / 2',
      expected: '122',
    },
    verify: V,
  },
  {
    id: 'q.geo.circle-chord-tangent.3',
    topic_id: 'geo.circle-chord-tangent',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '一把传统手工折扇完全展开后形成一个圆心角为 $120^\\circ$、扇骨外沿半径 $R = 30\\text{ cm}$ 的完整扇形（计算时忽略中心轴空隙，$\\pi$ 取 $3.14$）。求这把折扇完全展开后的扇形面积是多少 $\\text{cm}^2$？',
    correct_value: '942',
    unit: 'cm²',
    input_hint: '直接填写准确数字',
    solving_tip:
      '已知圆心角度数 $n = 120^\\circ$ 和扇形半径 $R = 30\\text{ cm}$，直接代入扇形面积公式 $S = \\frac{n\\pi R^2}{360}$，先约分 $\\frac{120}{360} = \\frac{1}{3}$ 再乘 $3.14$ 最快且不易算错。',
    explanation:
      '① 提取已知量：扇形圆心角 $n = 120^\\circ$，半径 $R = 30\\text{ cm}$，圆周率近似值 $\\pi = 3.14$。\n② 写出扇形面积公式：$S = \\frac{n\\pi R^2}{360}$。\n③ 先约分简化运算：$\\frac{120}{360} = \\frac{1}{3}$，再与 $R^2 = 30 \\times 30 = 900$ 相乘得 $\\frac{1}{3} \\times 900 = 300$。\n④ 代入 $\\pi = 3.14$ 得 $S = 300 \\times 3.14 = 942\\text{ cm}^2$。用第二公式验算：先算弧长 $l = \\frac{120 \\times 3.14 \\times 30}{180} = 62.8\\text{ cm}$，再算 $S = \\frac{1}{2}lR = \\frac{1}{2} \\times 62.8 \\times 30 = 942\\text{ cm}^2$，结果完全一致。',
    pitfall_summary:
      '常见失误一是把扇形面积公式的分母 $360$ 误写成弧长公式的分母 $180$，导致结果翻倍成 $1884$；失误二是忘了对半径 $30$ 平方，算成 $\\frac{120 \\times 3.14 \\times 30}{360} = 31.4$，这个数既不是面积，也只是弧长 $62.8\\text{ cm}$ 的一半。',
    core_understanding:
      '圆心角为 $n^\\circ$ 的扇形占整个圆的 $\\frac{n}{360}$，因此它的弧长占圆周长 $2\\pi R$ 的 $\\frac{n}{360}$，面积占圆面积 $\\pi R^2$ 的 $\\frac{n}{360}$，不必死记硬背。',
    extension_tip:
      '变式追问：如果扇骨内侧还有一段半径 $r = 10\\text{ cm}$ 的无纸空白小扇形（纸面为扇环，$\\pi$ 仍取 $3.14$），纸面面积应减去多少？（答案：减去 $\\frac{120}{360} \\times 3.14 \\times 10^2 \\approx 104.67\\text{ cm}^2$，保留准确分数为 $\\frac{314}{3}\\text{ cm}^2$）',
    math_check: {
      kind: 'rational_eval',
      expression: '120 * 3.14 * 30 * 30 / 360',
      expected: '942',
    },
    verify: V,
  },
  {
    id: 'q.geo.circle-chord-tangent.4',
    topic_id: 'geo.circle-chord-tangent',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '已知一个圆锥形沙堆的底面圆半径 $r = 3\\text{ m}$，圆锥的铅直高 $h = 4\\text{ m}$。若要给这个圆锥沙堆的整个侧面铺设防尘布（接缝忽略不计），所需防尘布的最小面积（即圆锥侧面积）为 ______ $\\text{m}^2$（结果保留 $\\pi$，如 `12π`）。',
    accepted_answers: ['15π', '15pi'],
    placeholder: '请填写含 π 的最简结果，如 12π',
    misconception_hint: '切勿把圆锥铅直高 4 m 当作展开扇形的半径！应先用勾股定理求出母线长 R = 5 m，再用 S = πrR 计算。',
    solving_tip:
      '算圆锥侧面积先过“母线关”！底面半径 $r$、铅直高 $h$ 与母线 $R$ 构成直角三角形，先由勾股定理求母线 $R$，再用 $S_{\\text{侧}} = \\frac{1}{2} \\times 2\\pi r \\times R = \\pi r R$。',
    explanation:
      '① 先求圆锥母线长 $R$（即侧面展开扇形的半径）：在由圆锥的高 $h = 4\\text{ m}$、底面半径 $r = 3\\text{ m}$ 和母线 $R$ 组成的直角三角形中，由勾股定理得 $R = \\sqrt{r^2 + h^2} = \\sqrt{3^2 + 4^2} = 5\\text{ m}$。\n② 求侧面展开扇形的弧长 $l$：扇形弧长等于圆锥底面圆的周长，即 $l = 2\\pi r = 2\\pi \\times 3 = 6\\pi\\text{ m}$。\n③ 代入扇形面积公式求侧面积：$S_{\\text{侧}} = \\frac{1}{2}lR = \\frac{1}{2} \\times 6\\pi \\times 5 = 15\\pi\\text{ m}^2$（也可直接用圆锥侧面积简明公式 $S_{\\text{侧}} = \\pi r R = \\pi \\times 3 \\times 5 = 15\\pi\\text{ m}^2$）。',
    pitfall_summary:
      '最高频错误是没求母线，直接拿圆锥的高 $h = 4\\text{ m}$ 代入 $\\pi r h$ 错得 $12\\pi$；或者套用扇形面积公式时漏乘 $\\frac{1}{2}$ 错得 $30\\pi$。',
    core_understanding:
      '立体圆锥与平面展开扇形有两条铁打的桥梁：圆锥母线 $R =$ 展开扇形半径，圆锥底面周长 $2\\pi r =$ 展开扇形弧长，所有圆锥侧面问题都靠这两条桥梁转化。',
    extension_tip:
      '变式追问：将这个圆锥的侧面沿一条母线剪开铺平后，所得扇形的圆心角是多少度？（答案：由 $\\frac{n}{360} = \\frac{r}{R} = \\frac{3}{5}$，解得 $n = 216^\\circ$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '圆锥母线 R=√(3²+4²)=5，底面周长 l=2π×3=6π，侧面积 S=½×6π×5=15π',
    },
    verify: V,
  },
  {
    id: 'q.geo.circle-chord-tangent.5',
    topic_id: 'geo.circle-chord-tangent',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】小宇在做圆的专题练习时写道：“在半径为 $2\\text{ cm}$ 的 $\\odot O$ 中有一条长为 $2\\sqrt{3}\\text{ cm}$ 的弦 $AB$，可求得劣弧 $AB$ 所对圆心角 $\\angle AOB = 120^\\circ$，因此弦 $AB$ 所对的圆周角一定等于 $60^\\circ$。” 请判断小宇的结论是否正确。',
    correct_boolean: false,
    misconception_hint: '一条“弧”所对的圆周角只有一个度数，但一条非直径的“弦”对着优弧和劣弧两段弧，所对圆周角有两个互补解！',
    solving_tip:
      '审题紧盯关键词：题目问的是“弧所对的圆周角”还是“弦所对的圆周角”？只要是非直径的弦且没给图形限制顶点位置，必分优弧和劣弧两种情况讨论！',
    explanation:
      '① 核验圆心角：过点 $O$ 作 $OD \\perp AB$ 于点 $D$，则半弦 $AD = \\sqrt{3}\\text{ cm}$，在 $\\text{Rt}\\triangle OAD$ 中斜边 $OA = 2\\text{ cm}$，得 $OD = 1\\text{ cm}$，$\\angle AOD = 60^\\circ$，故劣弧 $AB$ 所对圆心角 $\\angle AOB = 120^\\circ$ 无误。\n② 分类讨论圆周角顶点位置：当圆周角顶点 $P$ 在优弧 $AB$ 上时，它对劣弧 $AB$，度数为 $\\frac{1}{2} \\times 120^\\circ = 60^\\circ$；当圆周角顶点 $P\'$ 在劣弧 $AB$ 上时，四边形 $APBP\'$ 内接于圆，对角互补，度数为 $180^\\circ - 60^\\circ = 120^\\circ$。\n③ 因此弦 $AB$ 所对的圆周角为 $60^\\circ$ 或 $120^\\circ$，小宇断言“一定等于 $60^\\circ$”漏掉了钝角解，结论错误。',
    pitfall_summary:
      '无图几何题中最容易漏解的两类圆问题：一是“一条非直径的弦所对的圆周角（两解互补）”，二是“圆内两条平行弦之间的距离（圆心在两弦同侧或异侧两解）”。',
    core_understanding:
      '圆周角定理的准确表述是“同弧或等弧所对的圆周角相等”，而不是“同弦所对的圆周角相等”——因为一条非直径弦把圆分成优弧与劣弧两段不等的弧。',
    extension_tip:
      '变式追问：如果这条弦恰好是长为 $4\\text{ cm}$ 的直径，它所对的圆周角还有两个不同的度数吗？（答案：没有，直径把圆平分为两个半圆，两侧圆周角都是 $90^\\circ$，此时唯一确定）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '半径2中弦长2√3对应圆心角120°，弦所对圆周角顶点可在优弧(60°)或劣弧(120°)，断言唯一60°为假',
    },
    verify: V,
  },
  {
    id: 'q.geo.circle-chord-tangent.6',
    topic_id: 'geo.circle-chord-tangent',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '关于 $\\odot O$（半径为 $R$）的核心定理与计算规律，下列说法中**完全正确**的有（　　）（多选）',
    options: [
      {
        key: 'A',
        label: '平分弦的直径一定垂直于这条弦，并且平分弦所对的两条弧',
        misconception: '漏掉了“被平分的这条弦不是直径”的关键限制条件——圆内任意两条不垂直的直径也互相平分',
      },
      {
        key: 'B',
        label: '半圆（或直径）所对的圆周角是直角；反之，$90^\\circ$ 的圆周角所对的弦一定是直径',
      },
      {
        key: 'C',
        label: '经过半径的外端并且垂直于这条半径的直线是圆的切线',
      },
      {
        key: 'D',
        label: '若将扇形的半径扩大为原来的 $2$ 倍，同时圆心角缩小为原来的 $\\frac{1}{2}$，则弧长不变，扇形面积扩大为原来的 $2$ 倍',
      },
    ],
    correct_options: ['B', 'C', 'D'],
    misconception_hint: '逐条检验定理成立的前提条件：尤其注意垂径定理推论“平分弦（不是直径）的直径垂直于弦”中的括号限制！',
    solving_tip:
      '遇到几何概念多选题，专门用“极端特例法（如把普通弦换成直径）”和“公式代入缩放法”逐项排查。',
    explanation:
      '① 检验 A：反例——取圆中两条夹角为 $60^\\circ$ 的直径，一条直径显然平分另一条直径（也是一种特殊的弦），但它们并不垂直！教材定理原文必须限定“平分弦（不是直径）的直径垂直于弦”，故 A 错误。\n② 检验 B：这是圆周角定理的核心推论及其逆定理，直径对应 $180^\\circ$ 弧，一半恰为 $90^\\circ$，反之亦然，故 B 正确。\n③ 检验 C：切线的判定定理必须同时满足“经过半径外端”和“垂直于这条半径”两个条件，缺一不可，C 表述严密正确。\n④ 检验 D：设原弧长 $l = \\frac{n\\pi R}{180}$、原面积 $S = \\frac{1}{2}lR$；变化后新弧长 $l\' = \\frac{\\frac{1}{2}n \\cdot \\pi \\cdot 2R}{180} = l$（不变），新面积 $S\' = \\frac{1}{2}l\' \\cdot (2R) = 2S$（扩大为 $2$ 倍），故 D 正确。综上选 B、C、D。',
    pitfall_summary:
      '选项 A 是中考判断题常青树陷阱，“直径也是弦”这五个字专治不记定理括号前提；选项 C 若少写“外端”或“这条半径”也会变成假命题。',
    core_understanding:
      '数学定理的严谨性体现在每一个限定词上；而公式 $S = \\frac{1}{2}lR$ 把扇形类比为“曲边三角形（底为弧长 $l$、高为半径 $R$）”，看缩放倍率比 $\\frac{n\\pi R^2}{360}$ 更直观。',
    extension_tip:
      '变式追问：如果一条直线“垂直于圆的半径”，它一定是圆的切线吗？为什么？（答案：不一定，该直线可能经过圆心或穿过圆内部，必须加上“经过这条半径的外端”才与圆相切）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'A缺“不是直径”反例两斜交直径；B为圆周角推论；C为切线判定定理；D由l\'=l及S\'=½l(2R)=2S成立',
    },
    verify: V,
  },
  {
    id: 'q.geo.circle-chord-tangent.7',
    topic_id: 'geo.circle-chord-tangent',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '已知：在等腰 $\\triangle ABC$ 中，$AB = AC$，以腰 $AB$ 为直径作 $\\odot O$ 交底边 $BC$ 于点 $D$，过点 $D$ 作 $DE \\perp AC$，垂足为 $E$。求证：直线 $DE$ 是 $\\odot O$ 的切线。请将下列打乱的证明步骤按严谨的因果顺序排列：',
    items: [
      {
        id: 's1',
        label: '在 $\\triangle ABC$ 中，由 $AB = AC$ 且 $AD \\perp BC$，根据等腰三角形“三线合一”得 $BD = CD$，即点 $D$ 为 $BC$ 的中点。',
      },
      {
        id: 's2',
        label: '又因已知 $DE \\perp AC$ 且已证 $OD \\parallel AC$，故 $OD \\perp DE$；由于 $OD$ 是 $\\odot O$ 的半径，所以直线 $DE$ 是 $\\odot O$ 的切线。',
      },
      {
        id: 's3',
        label: '连结 $OD$ 和 $AD$，因为 $AB$ 是 $\\odot O$ 的直径，由圆周角定理推论得 $\\angle ADB = 90^\\circ$，即 $AD \\perp BC$。',
      },
      {
        id: 's4',
        label: '因为点 $O$ 是直径 $AB$ 的中点，点 $D$ 是 $BC$ 的中点，所以 $OD$ 是 $\\triangle ABC$ 的中位线，从而 $OD \\parallel AC$。',
      },
    ],
    correct_order: ['s3', 's1', 's4', 's2'],
    misconception_hint: '已知点 D 在圆上证切线，目标确定“连半径 OD，证 OD ⊥ DE”；先借直径 AB 得 AD ⊥ BC，再推 D 为中点、OD 为中位线平行 AC。',
    solving_tip:
      '点 $D$ 是明确在 $\\odot O$ 上的公共点，证明切线的总路线是“连半径 $OD \\to$ 证 $OD \\parallel AC \\to$ 借 $DE \\perp AC$ 转出 $OD \\perp DE$”。',
    explanation:
      '① 第一步排 `s3`：证切线先连半径 $OD$，同时看到“$AB$ 是直径”立刻连 $AD$ 构造直径所对圆周角 $\\angle ADB = 90^\\circ$，得出 $AD \\perp BC$。\n② 第二步排 `s1`：有了 $AD \\perp BC$，结合已知等腰条件 $AB = AC$，利用“三线合一”推出点 $D$ 是底边 $BC$ 的中点。\n③ 第三步排 `s4`：结合圆心 $O$ 是 $AB$ 中点与刚证出的 $D$ 是 $BC$ 中点，由三角形中位线定理证得 $OD \\parallel AC$。\n④ 第四步排 `s2`：由平行线性质将 $DE \\perp AC$ 转化为 $OD \\perp DE$，满足“经过半径外端且垂直于该半径”，得出 $DE$ 是 $\\odot O$ 的切线。',
    pitfall_summary:
      '很多同学一上来没连 $AD$，想直接说点 $D$ 是 $BC$ 中点——在未证明 $AD \\perp BC$ 之前，绝不能凭肉眼把圆与底边的交点直接当作中点使用！',
    core_understanding:
      '这道经典母题串联了九年级圆与八年级几何的四大核心工具：直径对直角、等腰三角形三线合一、三角形中位线平行性质、连半径证垂直判切线。',
    extension_tip:
      '变式追问：在上面证明成立的条件下，若 $AB = 10$、$BC = 12$，你能算出切线段 $DE$ 的长吗？（答案：$BD = 6, AD = 8$，在 $\\text{Rt}\\triangle ADC$ 中由面积法 $DE = \\frac{AD \\cdot DC}{AC} = \\frac{8 \\times 6}{10} = 4.8$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '直径AB=>∠ADB=90°(s3)=>等腰三线合一D为BC中点(s1)=>中位线OD∥AC(s4)=>OD⊥DE得切线(s2)，因果唯一',
    },
    verify: V,
  },
  {
    id: 'q.geo.circle-chord-tangent.8',
    topic_id: 'geo.circle-chord-tangent',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '请将左侧四个圆与扇形的几何计算场景，与右侧对应的准确计算结果进行一对一配对（右侧含 $1$ 个易错干扰项）：',
    left_items: [
      { id: 'L1', label: '半径 $R = 6\\text{ cm}$、圆心角为 $150^\\circ$ 的扇形弧长 $l$' },
      { id: 'L2', label: '弧长 $l = 8\\pi\\text{ cm}$、半径 $R = 6\\text{ cm}$ 的扇形面积 $S$' },
      { id: 'L3', label: '半径 $R = 10\\text{ cm}$ 的圆中，弦心距 $d = 6\\text{ cm}$ 的整条弦长 $AB$' },
      { id: 'L4', label: '点 $P$ 到圆心距离 $OP = 13\\text{ cm}$、圆半径 $5\\text{ cm}$ 时，过 $P$ 所作切线的切线长 $PA$' },
    ],
    right_options: [
      { id: 'R1', label: '$24\\pi\\text{ cm}^2$' },
      { id: 'R2', label: '$12\\text{ cm}$' },
      { id: 'R3', label: '$5\\pi\\text{ cm}$' },
      { id: 'R4', label: '$8\\text{ cm}$' },
      { id: 'R5', label: '$16\\text{ cm}$' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R3' },
      { left_id: 'L2', right_id: 'R1' },
      { left_id: 'L3', right_id: 'R5' },
      { left_id: 'L4', right_id: 'R2' },
    ],
    misconception_hint: '注意区分半弦与整条弦长（8 cm 是半弦干扰项！），且切线垂直于过切点的半径，OP=13 是直角三角形的斜边。',
    solving_tip:
      '先看单位可秒分长度（$\\text{cm}$）与面积（$\\text{cm}^2$），再分别套弧长公式、$S = \\frac{1}{2}lR$、垂径勾股两倍半弦及切线直角勾股计算。',
    explanation:
      '① 算 `L1`：代入弧长公式 $l = \\frac{n\\pi R}{180} = \\frac{150 \\times \\pi \\times 6}{180} = 5\\pi\\text{ cm}$，故 `L1` 配 `R3`。\n② 算 `L2`：已知弧长和半径求扇形面积，用曲边三角形公式 $S = \\frac{1}{2}lR = \\frac{1}{2} \\times 8\\pi \\times 6 = 24\\pi\\text{ cm}^2$，故 `L2` 配 `R1`。\n③ 算 `L3`：由垂径定理及勾股定理得半弦长为 $\\sqrt{10^2 - 6^2} = 8\\text{ cm}$，整条弦长 $AB = 2 \\times 8 = 16\\text{ cm}$（`R4` 的 $8\\text{ cm}$ 是忘了乘 $2$ 的干扰项），故 `L3` 配 `R5`。\n④ 算 `L4`：切线垂直于过切点的半径 $OA$，$\\angle OAP = 90^\\circ$，斜边 $OP = 13\\text{ cm}$，故切线长 $PA = \\sqrt{13^2 - 5^2} = 12\\text{ cm}$，`L4` 配 `R2`。',
    pitfall_summary:
      '最易错配的是把 `L3` 配给 `R4`（$8\\text{ cm}$），切记勾股定理算出的只是“半弦”，求弦长最后一步必须乘 $2$！',
    core_understanding:
      '垂径定理和切线性质虽然图形不同，但底层计算都归结为含半径的直角三角形勾股定理：垂径中半径 $R$ 是斜边，而切线中连心线段 $OP$ 才是斜边。',
    extension_tip:
      '变式追问：在 `L4` 的情境中，若从点 $P$ 向该圆引两条切线 $PA, PB$（$A, B$ 为切点），四边形 $OAPB$ 的面积是多少？（答案：由两个全等直角三角形拼成，面积为 $2 \\times \\frac{1}{2} \\times 5 \\times 12 = 60\\text{ cm}^2$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'L1:150π×6/180=5π(R3); L2:½×8π×6=24π(R1); L3:2√(10²-6²)=16(R5); L4:√(13²-5²)=12(R2)',
    },
    verify: V,
  },
  {
    id: 'q.geo.circle-chord-tangent.9',
    topic_id: 'geo.circle-chord-tangent',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】已知一个圆锥模型的底面半径 $r = 4\\text{ cm}$，母线长 $R = 12\\text{ cm}$，求该圆锥侧面展开图扇形的圆心角 $n$ 以及圆锥的全面积 $S_{\\text{全}}$（结果保留 $\\pi$）。某同学的解题步骤如下，请找出**最早出错**的一步并选出正确订正：',
    steps: [
      {
        id: 'step1',
        label: '第一步：圆锥底面圆的周长为 $C = 2\\pi r = 2\\pi \\times 4 = 8\\pi\\text{ cm}$，此即侧面展开扇形的弧长 $l = 8\\pi\\text{ cm}$。',
      },
      {
        id: 'step2',
        label: '第二步：侧面展开扇形的半径等于圆锥母线长 $R = 12\\text{ cm}$，由 $8\\pi = \\frac{n\\pi \\times 12}{180}$ 解得扇形圆心角 $n = 120^\\circ$。',
      },
      {
        id: 'step3',
        label: '第三步：计算圆锥侧面积（即展开扇形面积）时，代入 $S_{\\text{侧}} = \\frac{1}{2}lr = \\frac{1}{2} \\times 8\\pi \\times 4 = 16\\pi\\text{ cm}^2$。',
      },
      {
        id: 'step4',
        label: '第四步：加上底面圆面积 $S_{\\text{底}} = \\pi r^2 = 16\\pi\\text{ cm}^2$，得圆锥全面积 $S_{\\text{全}} = 16\\pi + 16\\pi = 32\\pi\\text{ cm}^2$。',
      },
    ],
    error_step_id: 'step3',
    correction_options: [
      {
        key: 'A',
        label: '第三步公式系数有误，无需乘 $\\frac{1}{2}$，应为 $S_{\\text{侧}} = lr = 8\\pi \\times 4 = 32\\pi\\text{ cm}^2$（全面积 $48\\pi\\text{ cm}^2$）',
        misconception: '既保留了错用底面半径 $r = 4$ 的毛病，又把扇形面积公式 $S = \\frac{1}{2}lR$ 中的系数 $\\frac{1}{2}$ 删掉了',
      },
      {
        key: 'B',
        label: '第三步应代入圆心角算 $S_{\\text{侧}} = \\frac{120\\pi \\times 4^2}{360} = \\frac{16\\pi}{3}\\text{ cm}^2$（全面积 $\\frac{64\\pi}{3}\\text{ cm}^2$）',
        misconception: '在扇形面积公式 $\\frac{n\\pi R^2}{360}$ 中同样把底面半径 $r = 4$ 误当作展开扇形的半径 $R = 12$',
      },
      {
        key: 'C',
        label: '第三步展开扇形的半径应取母线长 $R = 12\\text{ cm}$，故 $S_{\\text{侧}} = \\frac{1}{2}lR = \\frac{1}{2} \\times 8\\pi \\times 12 = 48\\pi\\text{ cm}^2$（进而全面积 $S_{\\text{全}} = 48\\pi + 16\\pi = 64\\pi\\text{ cm}^2$）',
      },
      {
        key: 'D',
        label: '第三步没错，错在第四步圆锥全面积不应加底面积，直接等于 $16\\pi\\text{ cm}^2$',
        misconception: '混淆了“侧面积”与“全面积（表面积）”的定义，圆锥全面积必须等于侧面积加上底面圆面积',
      },
    ],
    correct_option: 'C',
    misconception_hint: '在扇形面积公式 S = ½lR 中，R 指的是该扇形自身的半径（即圆锥母线 12 cm），绝不是圆锥底面圆的半径 r = 4 cm！',
    solving_tip:
      '逐行核查字母含义：凡是在算“展开扇形”的弧长或面积，公式里的半径一律是圆锥母线 $R = 12$；只有算底面周长和底面圆面积时才用 $r = 4$。',
    explanation:
      '① 核查第一步：圆锥底面周长 $C = 2\\pi r = 8\\pi\\text{ cm}$，与侧面展开扇形弧长 $l$ 相等，正确。\n② 核查第二步：展开扇形半径为母线 $R = 12\\text{ cm}$，代入 $8\\pi = \\frac{n\\pi \\times 12}{180}$ 解得 $n = 120^\\circ$（也可用 $\\frac{r}{R} = \\frac{4}{12} = \\frac{1}{3}$ 乘 $360^\\circ$ 秒算），正确。\n③ 定位第三步错误：扇形面积公式 $S = \\frac{1}{2}lR$ 中的半径必须是该扇形自身的半径（母线 $R = 12\\text{ cm}$），该同学在此处滑回去了底面半径 $r = 4\\text{ cm}$，正确值应为 $S_{\\text{侧}} = \\frac{1}{2} \\times 8\\pi \\times 12 = 48\\pi\\text{ cm}^2$。\n④ 订正后续结果：加上底面积 $\\pi r^2 = 16\\pi\\text{ cm}^2$，全面积 $S_{\\text{全}} = 48\\pi + 16\\pi = 64\\pi\\text{ cm}^2$，故选 C。',
    pitfall_summary:
      '不少同学第二步求圆心角时还记得用母线 $12$，一到第三步写 $\\frac{1}{2}lr$ 就顺手代回 $r = 4$；直接记住圆锥侧面积公式 $S_{\\text{侧}} = \\pi r R$（一底半径乘一母线）可避免代错。',
    core_understanding:
      '圆锥全面积 $S_{\\text{全}} = S_{\\text{侧}} + S_{\\text{底}} = \\pi r R + \\pi r^2 = \\pi r(R + r)$，把两个半径的角色彻底分开，提取公因式 $\\pi r$ 后算得既快又准。',
    extension_tip:
      '变式追问：求这个底面半径 $r = 4\\text{ cm}$、母线 $R = 12\\text{ cm}$ 的圆锥模型的铅直高度 $h$ 是多少？（答案：在轴截面直角三角形中 $h = \\sqrt{R^2 - r^2} = \\sqrt{12^2 - 4^2} = \\sqrt{128} = 8\\sqrt{2}\\text{ cm}$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'step1 l=8π正确，step2 n=120°正确，step3误用r=4代R=12，正确S侧=½×8π×12=48π，S全=64π',
    },
    verify: V,
  },

  // ==================== Topic 2: geo.trig-right-triangle ====================
  {
    id: 'q.geo.trig-right-triangle.1',
    topic_id: 'geo.trig-right-triangle',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '在 $\\text{Rt}\\triangle ABC$ 中，$\\angle C = 90^\\circ$，已知两条直角边长分别为 $BC = 5$、$AC = 12$，则 $\\sin A$ 与 $\\tan B$ 的值分别为（　　）',
    options: [
      {
        key: 'A',
        label: '$\\sin A = \\frac{5}{13}$，$\\tan B = \\frac{12}{5}$',
      },
      {
        key: 'B',
        label: '$\\sin A = \\frac{12}{13}$，$\\tan B = \\frac{5}{12}$',
        misconception: '把锐角 $A$ 和锐角 $B$ 的对边与邻边全部看反了，实际算成了 $\\cos A$ 与 $\\tan A$',
      },
      {
        key: 'C',
        label: '$\\sin A = \\frac{5}{12}$，$\\tan B = \\frac{12}{13}$',
        misconception: '混淆了正弦与正切的定义，求 $\\sin A$ 时忘了除斜边 $13$，求 $\\tan B$ 时反而除成了斜边',
      },
      {
        key: 'D',
        label: '$\\sin A = \\frac{5}{13}$，$\\tan B = \\frac{5}{12}$',
        misconception: '切换到 $\\angle B$ 求正切时没有重新区分对边和邻边，把 $\\tan A = \\frac{5}{12}$ 误当作了 $\\tan B$',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '先用勾股定理补齐斜边 $AB$，再牢记“看哪个角，哪个角正对面的边就是对边”——切角时对边和邻边的身份要立刻互换！',
    explanation:
      '① 勾股知二求三：在 $\\text{Rt}\\triangle ABC$ 中，$\\angle C = 90^\\circ$，故 $AB$ 为斜边，由勾股定理得 $AB = \\sqrt{AC^2 + BC^2} = \\sqrt{12^2 + 5^2} = 13$。\n② 站在 $\\angle A$ 的视角：$\\angle A$ 的对边是 $BC = 5$，斜边是 $AB = 13$，根据正弦定义得 $\\sin A = \\frac{\\text{对边}}{\\text{斜边}} = \\frac{BC}{AB} = \\frac{5}{13}$。\n③ 切换到 $\\angle B$ 的视角：此时 $\\angle B$ 的对边变为 $AC = 12$，邻边变为 $BC = 5$，根据正切定义得 $\\tan B = \\frac{\\text{对边}}{\\text{邻边}} = \\frac{AC}{BC} = \\frac{12}{5}$。\n④ 对照选项可知 A 完全正确。',
    pitfall_summary:
      '很多同学图画好后在边上写死“对边、邻边”，结果从求 $\\angle A$ 换到求 $\\angle B$ 时忘了擦掉重写，导致第二问直接写成 $\\tan A = \\frac{5}{12}$ 误选 D。',
    core_understanding:
      '在同一个直角三角形中，斜边是唯一固定的（直角对面），而“对边”和“邻边”是相对于所选锐角的动态角色；由此直接导出互余关系 $\\sin A = \\cos B$ 与 $\\tan A \\cdot \\tan B = 1$。',
    extension_tip:
      '变式追问：在本题的 $\\text{Rt}\\triangle ABC$ 中，若过点 $C$ 作斜边的高 $CD \\perp AB$ 于点 $D$，则 $\\sin \\angle BCD$ 等于多少？（答案：由同角的余角相等知 $\\angle BCD = \\angle A$，无需算 $CD$ 长度，直接得 $\\sin \\angle BCD = \\sin A = \\frac{5}{13}$！）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'Rt△ABC中∠C=90°，AB=√(5²+12²)=13，sinA=BC/AB=5/13，tanB=AC/BC=12/5',
    },
    verify: V,
  },
  {
    id: 'q.geo.trig-right-triangle.2',
    topic_id: 'geo.trig-right-triangle',
    role: 'confirm',
    question_type: 'numeric_or_fraction',
    prompt:
      '计算特殊角三角函数混合算式的值：$4\\sin 30^\\circ + \\sqrt{3}\\tan 60^\\circ - \\cos^2 45^\\circ =$ ？（请填写最简分数或小数）',
    correct_value: '9/2',
    input_hint: '填写最简假分数（如 9/2）或精确小数（如 4.5）',
    solving_tip:
      '先把每个特殊角三角函数值逐个默写替换（注意 $\\cos^2 45^\\circ$ 表示 $(\\cos 45^\\circ)^2$），先算乘法与乘方消去根号，最后做有理数加减。',
    explanation:
      '① 逐项代入特殊角三角函数准确值：$\\sin 30^\\circ = \\frac{1}{2}$，$\\tan 60^\\circ = \\sqrt{3}$，$\\cos 45^\\circ = \\frac{\\sqrt{2}}{2}$。\n② 分别化简三项：第一项 $4\\sin 30^\\circ = 4 \\times \\frac{1}{2} = 2$；第二项 $\\sqrt{3}\\tan 60^\\circ = \\sqrt{3} \\times \\sqrt{3} = 3$；第三项 $\\cos^2 45^\\circ = \\left(\\frac{\\sqrt{2}}{2}\\right)^2 = \\frac{2}{4} = \\frac{1}{2}$。\n③ 合并加减：$2 + 3 - \\frac{1}{2} = 5 - \\frac{1}{2} = \\frac{9}{2}$（即 $4.5$）。\n④ 逆向核查易混值：$\\tan 60^\\circ = \\sqrt{3} > 1$（而非 $\\frac{\\sqrt{3}}{3}$），$\\cos 45^\\circ$ 平方后分子为 $2$、分母为 $4$，约分为 $\\frac{1}{2}$ 无误。',
    pitfall_summary:
      '两大常见错点：一是把 $\\tan 60^\\circ = \\sqrt{3}$ 与 $\\tan 30^\\circ = \\frac{\\sqrt{3}}{3}$ 记反；二是算 $\\cos^2 45^\\circ$ 时只给分子 $\\sqrt{2}$ 平方而忘了给分母 $2$ 平方，错算成 $\\frac{2}{2} = 1$。',
    core_understanding:
      '符号 $\\sin^2 \\alpha, \\cos^2 \\alpha, \\tan^2 \\alpha$ 是 $(\\sin \\alpha)^2, (\\cos \\alpha)^2, (\\tan \\alpha)^2$ 的国际通用简写，防止与给角度平方 $\\cos(\\alpha^2)$ 相混淆。',
    extension_tip:
      '变式追问：不查表，试计算 $\\sin^2 30^\\circ + \\cos^2 30^\\circ$ 与 $\\sin^2 60^\\circ + \\cos^2 60^\\circ$ 的值，你发现了什么恒等规律？（答案：结果都等于 $1$；对任意锐角 $A$，由勾股定理 $a^2 + b^2 = c^2$ 两边同除以 $c^2$ 恒有 $\\sin^2 A + \\cos^2 A = 1$）',
    math_check: {
      kind: 'rational_eval',
      expression: '4 * (1 / 2) + 3 - 2 / 4',
      expected: '9/2',
    },
    verify: V,
  },
  {
    id: 'q.geo.trig-right-triangle.3',
    topic_id: 'geo.trig-right-triangle',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '在边长为 $1$ 的正方形网格（平面直角坐标系）中，已知四个格点分别为 $P(1, 1)$、$Q(5, 3)$、$M(1, 3)$、$N(4, 7)$。现将射线 $MN$ 在网格内平移，使端点 $M$ 与点 $P$ 重合得到射线 $PR$，则平移后所成锐角 $\\angle QPR$ 的正切值 $\\tan \\angle QPR =$ ______（请填写最简分数，如 `3/5`）。',
    accepted_answers: ['1/2', '0.5'],
    placeholder: '请填写最简分数，如 3/5',
    misconception_hint: '平移不改变射线方向：M(1,3) 平移到 P(1,1) 是向下平移 2 格，N(4,7) 同步平移到格点 R(4,5)，连结 QR 用勾股定理逆定理检验 ∠PQR 是否为直角！',
    solving_tip:
      '网格求非横平竖直锐角的正切，秘诀是“平移聚顶点，连格点算三边平方和”——只要发现两短边平方和等于长边平方，格点直角三角形就现身了！',
    explanation:
      '① 平移找格点：点 $M(1, 3)$ 平移到点 $P(1, 1)$，横坐标不变、纵坐标减 $2$；将点 $N(4, 7)$ 按相同方式向下平移 $2$ 个单位，得到对应格点 $R(4, 5)$，此时 $\\angle QPR$ 即为所求锐角。\n② 连结格点 $Q(5, 3)$ 与 $R(4, 5)$，在 $\\triangle PQR$ 中用网格勾股定理算三边的平方：\n$PQ^2 = (5 - 1)^2 + (3 - 1)^2 = 16 + 4 = 20$（即 $PQ = 2\\sqrt{5}$）；\n$QR^2 = (4 - 5)^2 + (5 - 3)^2 = 1 + 4 = 5$（即 $QR = \\sqrt{5}$）；\n$PR^2 = (4 - 1)^2 + (5 - 1)^2 = 9 + 16 = 25$（即 $PR = 5$）。\n③ 证直角：因为 $PQ^2 + QR^2 = 20 + 5 = 25 = PR^2$，由勾股定理的逆定理知 $\\angle PQR = 90^\\circ$！\n④ 求正切：在 $\\text{Rt}\\triangle PQR$ 中，$\\tan \\angle QPR = \\frac{\\text{对边 } QR}{\\text{邻边 } PQ} = \\frac{\\sqrt{5}}{2\\sqrt{5}} = \\frac{1}{2}$。',
    pitfall_summary:
      '网格斜置锐角最忌讳强行向斜边作非格点垂线去估读长度！另外算出三边后要看清直角在点 $Q$（$PR = 5$ 是斜边），别把 $\\frac{QR}{PR} = \\frac{\\sqrt{5}}{5}$（正弦）当成正切。',
    core_understanding:
      '平移保持角的度数不变，而网格格点之间的距离平方永远是整数；利用勾股定理逆定理在格点间“抓直角”，是中考网格三角函数压轴小题的标准通法。',
    extension_tip:
      '变式追问：在上述格点 $\\text{Rt}\\triangle PQR$ 中，锐角 $\\angle QPR$ 的正弦值 $\\sin \\angle QPR$ 是多少？（答案：$\\sin \\angle QPR = \\frac{QR}{PR} = \\frac{\\sqrt{5}}{5}$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'P(1,1),Q(5,3),R(4,5)中PQ²=20,QR²=5,PR²=25，PQ²+QR²=PR²故∠PQR=90°，tan∠QPR=√5/(2√5)=1/2',
    },
    verify: V,
  },
  {
    id: 'q.geo.trig-right-triangle.4',
    topic_id: 'geo.trig-right-triangle',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '某景区无障碍观景斜坡的坡度（坡比）为 $i = 1 : 2.4$。若一名游客沿该斜坡面向上行走了 $26\\text{ m}$，则他所在位置的铅直高度上升了（　　）',
    options: [
      {
        key: 'A',
        label: '$\\frac{65}{6}\\text{ m}$',
        math_value: '65/6',
        misconception: '误把坡度 $1:2.4$ 当成了“铅直高度 : 斜坡长 $= 5:12$”，直接拿斜坡长 $26 \\times \\frac{5}{12}$ 错算',
      },
      {
        key: 'B',
        label: '$24\\text{ m}$',
        math_value: '24',
        misconception: '正确拆出了 $5:12:13$ 直角三角形，但错把水平方向前进的宽度 $24\\text{ m}$ 当成了铅直上升高度',
      },
      {
        key: 'C',
        label: '$10\\text{ m}$',
        math_value: '10',
      },
      {
        key: 'D',
        label: '$12\\text{ m}$',
        math_value: '12',
        misconception: '混淆了三边比例份数与实际长度，把水平宽所占的 $12$ 份直接当作铅直高度数值',
      },
    ],
    correct_option: 'C',
    solving_tip:
      '见到坡度 $i = 1 : 2.4$ 先化为最简整数比 $5 : 12$，死死记住它是“铅直高 $h$ : 水平宽 $l$”（两直角边之比），先用勾股定理算出斜坡占 $13$ 份！',
    explanation:
      '① 化简坡度比：根据定义，坡度 $i = \\frac{\\text{铅直高度 } h}{\\text{水平宽度 } l} = \\frac{1}{2.4} = \\frac{10}{24} = \\frac{5}{12}$。\n② 设份数求斜坡份数：设铅直高度 $h = 5k\\text{ m}$，水平宽度 $l = 12k\\text{ m}$，在横断面直角三角形中由勾股定理得斜坡长 $s = \\sqrt{(5k)^2 + (12k)^2} = 13k\\text{ m}$。\n③ 利用实际斜坡长求解：游客“沿斜坡面向上行走 $26\\text{ m}$”即斜边 $s = 13k = 26$，解得 $k = 2$。\n④ 求铅直上升高度：$h = 5k = 5 \\times 2 = 10\\text{ m}$（同时水平前进了 $12k = 24\\text{ m}$，满足 $10^2 + 24^2 = 26^2$），故选 C。',
    pitfall_summary:
      '十个做错坡度题的学生里有九个把“坡度 $i = h : l$”误当成了 $\\sin \\alpha = h : s$！牢记：坡度就是坡角的正切 $\\tan \\alpha$，绝不含斜边。',
    core_understanding:
      '工程上之所以用“铅直高 : 水平宽”定义坡度，是因为施工图纸的水平投影距离和海拔高差最容易在地图与水准仪上直接读取。',
    extension_tip:
      '变式追问：如果另一段台阶坡面坡度为 $i = 1 : 0.75$，沿着坡面走 $15\\text{ m}$，水平方向前进了多少米？（答案：$i = 4:3$，三边比 $4:3:5$，$5k = 15 \\Rightarrow k = 3$，水平前进 $3k = 9\\text{ m}$，铅直上升 $12\\text{ m}$）',
    math_check: {
      kind: 'rational_eval',
      expression: '26 * 5 / 13',
      expected: '10',
    },
    verify: V,
  },
  {
    id: 'q.geo.trig-right-triangle.5',
    topic_id: 'geo.trig-right-triangle',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】在 $\\text{Rt}\\triangle ABC$ 中，$\\angle C = 90^\\circ$。小琳在复习卡上总结道：“因为 $\\angle A + \\angle B = 90^\\circ$，所以必有 $\\sin A = \\cos B$；而且当锐角 $A$ 的度数从 $30^\\circ$ 逐渐增大到 $60^\\circ$ 时，$\\sin A$ 和 $\\tan A$ 的值都随之增大，$\\cos A$ 的值则随之减小。” 请判断小琳的总结是否正确。',
    correct_boolean: true,
    misconception_hint: '对照 30°、45°、60° 特殊角函数值表即可直观验证：sin 从 1/2 升到 √3/2，tan 从 √3/3 升到 √3，cos 从 √3/2 降到 1/2！',
    solving_tip:
      '分成两段逐一核验：前半句在直角三角形中对比 $\\sin A$ 和 $\\cos B$ 的定义分子分母；后半句直接代入 $30^\\circ, 45^\\circ, 60^\\circ$ 的特殊值检验单调趋势。',
    explanation:
      '① 核验互余关系：在 $\\text{Rt}\\triangle ABC$（$\\angle C = 90^\\circ$）中，$\\angle A + \\angle B = 90^\\circ$，$\\angle A$ 的对边 $BC$ 恰好是 $\\angle B$ 的邻边，斜边同为 $AB$，因此 $\\sin A = \\frac{BC}{AB} = \\cos B$ 恒成立。\n② 核验锐角三角函数增减性：固定斜边长不变，当锐角 $A$ 在 $(0^\\circ, 90^\\circ)$ 内逐渐增大时，对边变长、邻边变短。对照特殊角数值：$\\sin A$ 从 $\\frac{1}{2}$ 增至 $\\frac{\\sqrt{3}}{2}$，$\\tan A$ 从 $\\frac{\\sqrt{3}}{3}$ 增至 $\\sqrt{3}$，$\\cos A$ 从 $\\frac{\\sqrt{3}}{2}$ 减至 $\\frac{1}{2}$。\n③ 小琳的前后两段总结均严密无误，故判断为正确。',
    pitfall_summary:
      '容易误以为所有三角函数都随角度增大而增大，忽略了“余弦 $\\cos$”是邻边比斜边——角度越大邻边越短，因此锐角余弦函数是单调递减的！',
    core_understanding:
      '“余弦（cosine）”中的“余”字，本义就是“余角的正弦”：$\\cos A = \\sin(90^\\circ - A)$，掌握这个词源就能瞬间理解为什么 $\\cos$ 与 $\\sin$ 的增减趋势完全相反。',
    extension_tip:
      '变式追问：利用互余关系与增减性，不查表如何比较 $\\sin 50^\\circ$ 与 $\\cos 48^\\circ$ 的大小？（答案：先统一成正弦，$\\cos 48^\\circ = \\sin(90^\\circ - 48^\\circ) = \\sin 42^\\circ$；因为 $50^\\circ > 42^\\circ$ 且正弦递增，所以 $\\sin 50^\\circ > \\cos 48^\\circ$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'Rt△ABC中∠A+∠B=90°有sinA=BC/AB=cosB；在(0°,90°)内sinA、tanA严格递增，cosA严格递减，命题为真',
    },
    verify: V,
  },
  {
    id: 'q.geo.trig-right-triangle.6',
    topic_id: 'geo.trig-right-triangle',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '一艘科考船在点 $A$ 处测得小岛灯塔 $P$ 在它的**北偏东 $60^\\circ$** 方向；科考船保持**正东**航向航行 $20\\text{ 海里}$ 到达点 $B$ 处，此时测得灯塔 $P$ 在它的**北偏东 $30^\\circ$** 方向。已知灯塔 $P$ 周围 $16\\text{ 海里}$ 范围内有暗礁，若科考船继续沿正东方向直行（记点 $B$ 正东延长线上一点为 $C$），下列结论中**正确**的有（　　）（多选）',
    options: [
      {
        key: 'A',
        label: '视线与正东航线的夹角分别为 $\\angle PAB = 30^\\circ$，$\\angle PBC = 60^\\circ$',
      },
      {
        key: 'B',
        label: '在点 $B$ 处科考船与灯塔 $P$ 的距离 $BP = 20\\text{ 海里}$',
      },
      {
        key: 'C',
        label: '灯塔 $P$ 到正东航线的最短距离为 $10\\text{ 海里}$，继续向正东航行会有触礁危险',
        misconception: '在 $\\text{Rt}\\triangle PBH$ 中错把 $\\cos 60^\\circ = \\frac{1}{2}$ 用在对边垂线段 $PH$ 上，误将水平段 $BH = 10\\text{ 海里}$ 当作最短距离',
      },
      {
        key: 'D',
        label: '灯塔 $P$ 到正东航线的最短距离为 $10\\sqrt{3}\\text{ 海里}$（大于 $16\\text{ 海里}$），继续向正东航行没有触礁危险',
      },
    ],
    correct_options: ['A', 'B', 'D'],
    misconception_hint: '方向角“北偏东 θ”是从正北方向往东转 θ，与正东航线的夹角应为 90° - θ！判断触礁要比较灯塔到航线的垂线段长 PH 与暗礁半径 16 海里。',
    solving_tip:
      '航海避礁题三步法：① 用 $90^\\circ$ 减方向角转出航线夹角；② 留意 $30^\\circ$ 与外角 $60^\\circ$ 隐藏的等腰三角形；③ 过灯塔向航线作垂线段算最短距离并与暗礁半径比平方。',
    explanation:
      '① 转方向角为航线内角：正北与正东垂直（$90^\\circ$）。在点 $A$ 处北偏东 $60^\\circ$，故 $\\angle PAB = 90^\\circ - 60^\\circ = 30^\\circ$；在点 $B$ 处北偏东 $30^\\circ$，故正东延长线夹角（$\\triangle PAB$ 的外角）$\\angle PBC = 90^\\circ - 30^\\circ = 60^\\circ$，选项 A 正确。\n② 利用等腰三角形求 $BP$：由三角形外角性质得 $\\angle APB = \\angle PBC - \\angle PAB = 60^\\circ - 30^\\circ = 30^\\circ = \\angle PAB$，故 $\\triangle PAB$ 为等腰三角形，$BP = AB = 20\\text{ 海里}$，选项 B 正确。\n③ 作垂线判定是否触礁：过点 $P$ 作 $PH \\perp AC$ 于点 $H$，则垂线段 $PH$ 为最短距离。在 $\\text{Rt}\\triangle PBH$ 中，$\\angle PBH = 60^\\circ$，斜边 $BP = 20$，故 $PH = BP \\cdot \\sin 60^\\circ = 20 \\times \\frac{\\sqrt{3}}{2} = 10\\sqrt{3}\\text{ 海里}$（而 $BH = 10\\text{ 海里}$ 是水平距离）。\n④ 比大小：$(10\\sqrt{3})^2 = 300 > 16^2 = 256$，即 $10\\sqrt{3} > 16$，最短距离超过暗礁范围，无触礁危险，故 C 错、D 正确。综上选 A、B、D。',
    pitfall_summary:
      '最常见的错法是把“北偏东 $60^\\circ$”直接标在视线与正东航线 $AB$ 之间（标成了 $60^\\circ$），忘记方向角是以正北或正南铅垂线为起始边度量的！',
    core_understanding:
      '“$30^\\circ$ 与外角 $60^\\circ$”是解直角三角形测距中的常用模型（倍角等腰模型），先用等腰直接得出斜边 $BP = AB$，能省去列方程有理化的繁琐计算。',
    extension_tip:
      '变式追问：如果暗礁半径扩大为 $18\\text{ 海里}$（$18^2 = 324 > 300$），科考船从点 $B$ 继续向正东航行多少海里时刚好处在暗礁区边缘？（答案：设边缘点为 $E$，在 $\\text{Rt}\\triangle PHE$ 中 $HE = \\sqrt{18^2 - 300} = 2\\sqrt{6}$，又 $BH = 10$，故在 $B$ 东侧 $(10 - 2\\sqrt{6})\\text{ 海里}$ 处首次进入暗礁区）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '∠PAB=30°,∠PBC=60°=>∠APB=30°=>BP=AB=20=>最短距离PH=20sin60°=10√3，因300>256故安全，A、B、D正确',
    },
    verify: V,
  },
  {
    id: 'q.geo.trig-right-triangle.7',
    topic_id: 'geo.trig-right-triangle',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '数学实践小组测量古塔 $MN$（$N$ 为塔底，$M$ 为塔顶）的高度：先在水平地面 $A$ 处架设高为 $1.5\\text{ m}$ 的测角仪 $AC$，测得塔顶 $M$ 的仰角为 $30^\\circ$；再向塔底方向水平前进 $20\\text{ m}$ 到达 $B$ 处，架设同一测角仪 $BD$，测得塔顶 $M$ 的仰角为 $45^\\circ$（$A, B, N$ 在同一条水平直线上）。请将下列打乱的求解步骤按严谨的先后顺序排列：',
    items: [
      {
        id: 's1',
        label: '利用两处水平视线距离之差 $CE - DE = CD$ 列方程 $\\sqrt{3}x - x = 20$，分母有理化解得 $x = \\frac{20}{\\sqrt{3} - 1} = 10(\\sqrt{3} + 1)\\text{ m}$。',
      },
      {
        id: 's2',
        label: '过测角仪顶端 $C, D$ 作水平基准线 $CE \\perp MN$ 于点 $E$，由矩形性质得 $CD = AB = 20\\text{ m}$、$EN = AC = 1.5\\text{ m}$，且仰角 $\\angle MCE = 30^\\circ$、$\\angle MDE = 45^\\circ$。',
      },
      {
        id: 's3',
        label: '将塔顶高于视线的部分与测角仪离地高度相加，求得古塔总高度 $MN = ME + EN = (10\\sqrt{3} + 11.5)\\text{ m}$。',
      },
      {
        id: 's4',
        label: '设公共铅直边 $ME = x\\text{ m}$，在 $\\text{Rt}\\triangle MDE$ 与 $\\text{Rt}\\triangle MCE$ 中分别用正切表示水平段：$DE = \\frac{x}{\\tan 45^\\circ} = x$，$CE = \\frac{x}{\\tan 30^\\circ} = \\sqrt{3}x$。',
      },
    ],
    correct_order: ['s2', 's4', 's1', 's3'],
    misconception_hint: '解实际测量题遵循“作水平线构双直角矩形(s2) -> 设公共边用 tan 表水平段(s4) -> 列差值方程有理化求解(s1) -> 加测角仪高度还原总高(s3)”。',
    solving_tip:
      '双仰角测高标准四部曲：先作水平辅助线拆分图形，再设公共高 $ME = x$ 表示两段水平边，接着用前进距离列方程解 $x$，最后一步不要忘加测角仪高度！',
    explanation:
      '① 第一步排 `s2`（几何建模）：测角仪有 $1.5\\text{ m}$ 高度，必须先过镜头 $C, D$ 作水平基准线 $CE \\perp MN$ 于点 $E$，才能把仰角 $30^\\circ, 45^\\circ$ 放入两个共边直角三角形中，并由矩形性质转移 $CD = 20\\text{ m}$、$EN = 1.5\\text{ m}$。\n② 第二步排 `s4`（设元表边）：设两个直角三角形的公共铅直直角边 $ME = x\\text{ m}$，利用 $45^\\circ$ 和 $30^\\circ$ 的正切分别写出 $DE = x$ 与 $CE = \\sqrt{3}x$。\n③ 第三步排 `s1`（列式求解）：由 $CE - DE = CD$ 列出一元一次方程 $(\\sqrt{3} - 1)x = 20$，上下同乘 $(\\sqrt{3} + 1)$ 有理化得 $x = 10\\sqrt{3} + 10$。\n④ 第四步排 `s3`（回归实际总高）：加上矩形底部高度 $EN = 1.5\\text{ m}$，得总塔高 $MN = 10\\sqrt{3} + 10 + 1.5 = (10\\sqrt{3} + 11.5)\\text{ m}$。',
    pitfall_summary:
      '中考阅卷中最可惜的失分点就在最后一步 `s3`：九成丢分同学解出 $x = 10\\sqrt{3} + 10$ 就匆忙作答，忘了古塔底部还有一段等于测角仪高度的 $1.5\\text{ m}$！',
    core_understanding:
      '双直角三角形（“母子型”共边模型）只要设公共铅直边为 $x$，就能把 $30^\\circ$ 和 $45^\\circ$ 转化为 $CE = \\sqrt{3}x, DE = x$；若是 $30^\\circ$ 和 $60^\\circ$，则是 $CE = \\sqrt{3}x, DE = \\frac{\\sqrt{3}}{3}x$，一套模板通解所有双仰角测高题。',
    extension_tip:
      '变式追问：如果第二次在 $B$ 处测得的仰角不是 $45^\\circ$ 而是 $60^\\circ$（其他条件不变），$ME$ 的长会变成多少？（答案：无需列分式方程，由外角 $60^\\circ$ 与 $30^\\circ$ 知 $MD = CD = 20\\text{ m}$，直接算 $ME = 20\\sin 60^\\circ = 10\\sqrt{3}\\text{ m}$，总塔高 $(10\\sqrt{3} + 1.5)\\text{ m}$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '先作水平线构矩形(s2)=>设ME=x表DE=x,CE=√3x(s4)=>列(√3-1)x=20解x=10(√3+1)(s1)=>加1.5得10√3+11.5(s3)',
    },
    verify: V,
  },
  {
    id: 'q.geo.trig-right-triangle.8',
    topic_id: 'geo.trig-right-triangle',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '请将左侧四个锐角三角函数计算与转换关系，与右侧对应的准确结果进行一对一配对（右侧含 $1$ 个易错干扰项）：',
    left_items: [
      { id: 'L1', label: '特殊角差值 $\\tan 60^\\circ - \\tan 30^\\circ$ 的化简结果' },
      { id: 'L2', label: '已知锐角 $A$ 满足 $\\cos A = \\frac{4}{5}$ 时，$\\sin(90^\\circ - A)$ 的值' },
      { id: 'L3', label: '已知锐角 $A$ 满足 $\\cos A = \\frac{4}{5}$ 时，$\\tan A$ 的值' },
      { id: 'L4', label: '坡角为 $30^\\circ$ 的斜坡所对应的坡度 $i$（写成比值形式）' },
    ],
    right_options: [
      { id: 'R1', label: '$\\frac{3}{4}$' },
      { id: 'R2', label: '$\\frac{\\sqrt{3}}{3}$' },
      { id: 'R3', label: '$\\frac{3}{5}$' },
      { id: 'R4', label: '$\\frac{2\\sqrt{3}}{3}$' },
      { id: 'R5', label: '$\\frac{4}{5}$' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R4' },
      { left_id: 'L2', right_id: 'R5' },
      { left_id: 'L3', right_id: 'R1' },
      { left_id: 'L4', right_id: 'R2' },
    ],
    misconception_hint: '切记 tan(60° - 30°) ≠ tan 60° - tan 30°！同时区分 sin(90° - A) = cos A = 4/5 与干扰项 sin A = 3/5。',
    solving_tip:
      '严禁把三角函数符号当分配律拆括号！`L1` 必须老老实实代入 $\\sqrt{3}$ 和 $\\frac{\\sqrt{3}}{3}$ 相减；`L2`、`L3` 画出 $3k, 4k, 5k$ 直角三角形一看便知。',
    explanation:
      '① 算 `L1`：$\\tan 60^\\circ - \\tan 30^\\circ = \\sqrt{3} - \\frac{\\sqrt{3}}{3} = \\frac{2\\sqrt{3}}{3}$（绝不能把角度直接相减当成 $\\tan 30^\\circ = \\frac{\\sqrt{3}}{3}$！），故 `L1` 配 `R4`。\n② 算 `L2`：根据互余角三角函数关系 $\\sin(90^\\circ - A) = \\cos A$，无需算其他边，直接得 $\\frac{4}{5}$（`R3` 的 $\\frac{3}{5}$ 是错求成 $\\sin A$ 的干扰项），故 `L2` 配 `R5`。\n③ 算 `L3`：由 $\\cos A = \\frac{4}{5}$ 设锐角 $A$ 的邻边为 $4k$、斜边为 $5k$，由勾股定理得对边为 $\\sqrt{(5k)^2 - (4k)^2} = 3k$，故 $\\tan A = \\frac{\\text{对边}}{\\text{邻边}} = \\frac{3k}{4k} = \\frac{3}{4}$，`L3` 配 `R1`。\n④ 算 `L4`：坡度 $i$ 等于坡角的正切值，即 $i = \\tan 30^\\circ = \\frac{\\sqrt{3}}{3}$，`L4` 配 `R2`。',
    pitfall_summary:
      '初学者极易犯“函数符号线性分配”的严重错误，误以为 $\\tan 60^\\circ - \\tan 30^\\circ = \\tan(60^\\circ - 30^\\circ) = \\tan 30^\\circ$，务必通过数值计算彻底破除这一幻觉！',
    core_understanding:
      '已知一个锐角的任一三角函数值（如 $\\cos A = \\frac{4}{5}$），等价于知道了直角三角形两边的比例，通过“设参数 $k$ + 勾股定理”即可求出其余所有三角函数值。',
    extension_tip:
      '变式追问：若锐角 $A$ 满足 $\\tan A = 2$，你能用“设 $k$ 法”快速求出 $\\sin A$ 的值吗？（答案：设对边 $2k$、邻边 $k$，则斜边为 $\\sqrt{5}k$，故 $\\sin A = \\frac{2k}{\\sqrt{5}k} = \\frac{2\\sqrt{5}}{5}$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'L1:√3-√3/3=2√3/3(R4); L2:sin(90°-A)=cosA=4/5(R5); L3:对3k邻4k得tanA=3/4(R1); L4:i=tan30°=√3/3(R2)',
    },
    verify: V,
  },
  {
    id: 'q.geo.trig-right-triangle.9',
    topic_id: 'geo.trig-right-triangle',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】一架航拍无人机悬停在距水平地面铅直高度 $PH = 60\\text{ m}$ 的空中点 $P$ 处（$PH \\perp$ 水平地面于点 $H$），此时无人机镜头向下测得地面目标点 $A$ 的**俯角**为 $30^\\circ$，求目标点 $A$ 到点 $H$ 的水平距离 $AH$。某同学的解答步骤如下，请找出**最早出错**的一步并选出正确订正：',
    steps: [
      {
        id: 'step1',
        label: '第一步：由题意知铅垂线 $PH$ 垂直于水平地面，在 $\\text{Rt}\\triangle PHA$ 中，$\\angle PHA = 90^\\circ$，铅直直角边 $PH = 60\\text{ m}$。',
      },
      {
        id: 'step2',
        label: '第二步：因为从点 $P$ 测得点 $A$ 的俯角为 $30^\\circ$，所以视线 $PA$ 与铅垂线 $PH$ 的夹角 $\\angle HPA = 30^\\circ$。',
      },
      {
        id: 'step3',
        label: '第三步：在 $\\text{Rt}\\triangle PHA$ 中，根据正切函数定义得 $AH = PH \\cdot \\tan \\angle HPA$。',
      },
      {
        id: 'step4',
        label: '第四步：将 $PH = 60, \\angle HPA = 30^\\circ$ 代入，解得水平距离 $AH = 60 \\times \\frac{\\sqrt{3}}{3} = 20\\sqrt{3}\\text{ m}$。',
      },
    ],
    error_step_id: 'step2',
    correction_options: [
      {
        key: 'A',
        label: '第二步俯角应标为钝角 $\\angle HPA = 150^\\circ$，再用补角三角函数计算',
        misconception: '没有理解俯角的水平线基准定义，且直角三角形 $\\text{Rt}\\triangle PHA$ 的锐角不可能是钝角 $150^\\circ$',
      },
      {
        key: 'B',
        label: '第二步应先过点 $P$ 作水平虚线 $PM \\parallel HA$，俯角是视线与水平线的夹角 $\\angle MPA = 30^\\circ$，由内错角相等得 $\\angle PAH = 30^\\circ$（即 $\\angle HPA = 60^\\circ$，进而算得 $AH = 60\\sqrt{3}\\text{ m}$）',
      },
      {
        key: 'C',
        label: '第二步 $\\angle HPA = 30^\\circ$ 正确，最早错在第三步应将 $AH$ 当斜边用 $AH = \\frac{PH}{\\sin 30^\\circ} = 120\\text{ m}$',
        misconception: '既未识别出把俯角当成视线与铅垂线夹角的根本错误，又把直角边 $AH$ 错认成了斜边 $PA$',
      },
      {
        key: 'D',
        label: '第二步应由俯角为 $30^\\circ$ 得 $\\angle PAH = 30^\\circ$，但最终仍用 $AH = PH \\cdot \\tan 30^\\circ$ 算得 $20\\sqrt{3}\\text{ m}$',
        misconception: '虽然正确转出了 $\\angle PAH = 30^\\circ$，但在求 $\\angle PAH$ 的邻边 $AH$ 时把除法 $AH = \\frac{PH}{\\tan 30^\\circ}$ 错写成了乘法',
      },
    ],
    correct_option: 'B',
    misconception_hint: '画俯角的第一规则：先过空中观测点 P 画一条水平虚线！俯角是视线 PA 与这条水平虚线的夹角，绝不是与铅垂线 PH 的夹角！',
    solving_tip:
      '凡题目出现“俯角”二字，立刻检查空中观测点处有没有画水平虚线——只要把度数直接标在视线与竖直铅垂线之间，这一步必定是错源！',
    explanation:
      '① 核查第一步：铅垂线 $PH \\perp$ 水平地面 $AH$，$\\angle PHA = 90^\\circ$ 且 $PH = 60\\text{ m}$，正确。\n② 定位最早错步（第二步）：俯角严格定义为“在水平线以下，视线与水平线的夹角”。正确画法是过点 $P$ 作水平虚线 $PM \\parallel HA$，则俯角 $\\angle MPA = 30^\\circ$；由两直线平行内错角相等得地面仰角 $\\angle PAH = 30^\\circ$，而视线与铅垂线的夹角实为余角 $\\angle HPA = 90^\\circ - 30^\\circ = 60^\\circ$！该同学没画水平线，把 $30^\\circ$ 错安在了 $\\angle HPA$ 上。\n③ 订正计算结果：在 $\\text{Rt}\\triangle PHA$ 中，$AH = \\frac{PH}{\\tan 30^\\circ} = PH \\cdot \\tan 60^\\circ = 60\\sqrt{3}\\text{ m}$（视线斜距 $PA = 120\\text{ m}$），故选 B。',
    pitfall_summary:
      '“从上方看下方的俯角”永远等于“从下方看上方的仰角”（因为两条水平线平行，它们是一对内错角）！做题时直接把俯角度数转移到底部水平角 $\\angle PAH$ 上，100% 不会标反。',
    core_understanding:
      '仰角和俯角都是从水平线量起的正角：视线在水平线上方时，视线与水平线的夹角叫仰角；视线在水平线下方时，叫俯角。本题的俯角 $30^\\circ$ 是视线 $PA$ 与过点 $P$ 的水平线的夹角，而不是与铅垂线 $PH$ 的夹角。',
    extension_tip:
      '变式追问：若这架保持 $60\\text{ m}$ 高度不变的无人机朝目标点 $A$ 正上方水平飞行一段距离到达点 $P\'$ 后，测得点 $A$ 的俯角变为 $60^\\circ$，无人机水平飞行了多少米？（答案：此时新水平距离为 $\\frac{60}{\\tan 60^\\circ} = 20\\sqrt{3}\\text{ m}$，故水平飞行了 $60\\sqrt{3} - 20\\sqrt{3} = 40\\sqrt{3}\\text{ m}$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'step1正确；step2误将俯角30°当作视线与铅垂线夹角∠HPA，正确应为∠PAH=30°(∠HPA=60°)，AH=60√3',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'math-mid9-circle-trig-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
