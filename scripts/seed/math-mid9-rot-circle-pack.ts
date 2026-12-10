import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 课程扩充教研组（双人核验）',
  date: '2026-12-09',
};

const TOPICS: Topic[] = [
  {
    id: 'geo.rotation-central-symmetry',
    subject: 'math',
    name: '图形的旋转、中心对称与关于原点对称的坐标',
    grade: 9,
    stage: '初中',
    module: 'geometry',
    standard:
      '义务教育数学课程标准（2022年版）第四学段（7~9年级）“图形与几何·图形的变化”：通过具体实例认识平面图形关于旋转中心的旋转，探索它的基本性质；了解中心对称、中心对称图形的概念，探索它们的基本性质；在直角坐标系中探索并掌握关于原点对称的点的坐标特征。',
    curriculum_ref:
      '人教版（2024）九年级上册第二十八章《旋转》（28.1 图形的旋转、28.2 中心对称：中心对称及其性质、中心对称图形、关于原点对称的点的坐标）',
    mastery:
      '能准确识别旋转中心、旋转方向和旋转角，利用“对应点到旋转中心距离相等、对应点与旋转中心连线夹角等于旋转角、旋转前后图形全等”进行共顶点导角与勾股线段计算；理解中心对称性质并准确辨析轴对称图形与中心对称图形；熟练运用点 P(x, y) 关于原点对称的坐标规律 P\'(-x, -y) 求对称点坐标及含参未知数。',
    study_guide: {
      concept_plain:
        '把一个平面图形绕着平面内某一定点 $O$ 转动一个角度，叫作图形的旋转，点 $O$ 叫旋转中心，转动的角叫旋转角。旋转不改变图形的形状和大小（旋转前后图形全等），每一个对应点到旋转中心的距离都相等（$OA = OA\'$），且任意一对对应点与旋转中心连线的夹角都等于旋转角（$\\angle AOA\' = \\alpha$）。当图形绕某点旋转 $180^\\circ$ 能与另一图形重合时叫中心对称；在平面直角坐标系中，点 $P(x, y)$ 绕原点旋转 $180^\\circ$ 得到关于原点的对称点 $P\'(-x, -y)$，横、纵坐标同时变为相反数。',
      core_rules: [
        '旋转三要素与全等性：描述旋转必须指明旋转中心、旋转方向（顺时针或逆时针）和旋转角；旋转前后的图形全等，对应线段相等、对应角相等。',
        '旋转角与等腰模型：对应点到旋转中心距离相等（$OA = OA\'$），且 $\\angle AOA\' = \\angle BOB\' = \\alpha$，故 $\\triangle OAA\'$ 必为等腰三角形；当旋转角 $\\alpha = 60^\\circ$ 时，$\\triangle OAA\'$ 为等边三角形；当 $\\alpha = 90^\\circ$ 时，$\\triangle OAA\'$ 为等腰直角三角形。',
        '中心对称与中心对称图形辨析：成中心对称的两图形对称点连线都经过对称中心且被平分；平行四边形、矩形、菱形、正方形、圆、正六边形等偶数边正多边形是中心对称图形，而等边三角形、正五边形、一般等腰梯形不是中心对称图形，一般平行四边形也不是轴对称图形。',
        '三类坐标对称对比规律：点 $P(x, y)$ 关于原点对称的点为 $P\'(-x, -y)$（横纵全变号）；关于 $x$ 轴对称的点为 $(x, -y)$（横同纵反）；关于 $y$ 轴对称的点为 $(-x, y)$（纵同横反）。',
      ],
      steps: [
        '第一步（定中心找对应）：在旋转几何题中先圈出旋转中心 $O$，写出成对的对应顶点（$A \\leftrightarrow A\'$、$B \\leftrightarrow B\'$），在图上标出相等的对应边与对应角。',
        '第二步（连中心认准旋转角）：将对应点与旋转中心相连，标出 $OA = OA\'$、$OB = OB\'$ 以及旋转角 $\\angle AOA\' = \\angle BOB\' = \\alpha$，切勿把原三角形内角或重叠部分夹角误当成旋转角。',
        '第三步（构等腰或全等求解）：见到 $60^\\circ$ 旋转角连结对应点构造等边三角形，见到 $90^\\circ$ 旋转角构造等腰直角三角形，结合勾股定理或共顶点 $\\text{SAS}$ 全等求角度与线段长。',
        '第四步（倒置验对称与坐标变号）：判断中心对称图形时将图形倒置 $180^\\circ$ 检验能否与自身重合；求关于原点对称的坐标或参数时，令横坐标互为相反数、纵坐标也互为相反数列式求解。',
      ],
      pitfall:
        '三大高频易错点：① 找错旋转角——当 $\\triangle OAB$ 绕点 $O$ 旋转到 $\\triangle OA\'B\'$ 且有部分重叠时，误把重叠夹角 $\\angle A\'OB$ 当成旋转角（真正的旋转角是对应边夹角 $\\angle AOA\'$ 或 $\\angle BOB\'$）；② 混淆对称图形——误以为一般平行四边形是轴对称图形，或误以为等边三角形、正五边形是中心对称图形；③ 求关于原点对称的点时只改变了一个坐标的符号，算成了关于坐标轴对称。',
      parent_tip:
        '拿一张平行四边形纸片，让孩子按住中心转半圈（$180^\\circ$），问：“转半圈能重合说明它是什么对称图形？一般平行四边形对折能重合吗？”（中心对称图形；对折不能重合，不是轴对称图形）再问：“点 $(3, -5)$ 关于原点对称的坐标是多少？”（$(-3, 5)$）都能答准，说明旋转对称和坐标规律已经掌握扎实。',
      worked_example: {
        problem:
          '在 $\\text{Rt}\\triangle ABC$ 中，$\\angle ACB = 90^\\circ$，$\\angle A = 35^\\circ$。将 $\\triangle ABC$ 绕直角顶点 $C$ 旋转一定角度（旋转角小于 $180^\\circ$）得到 $\\triangle A\'B\'C$，若点 $B$ 的对应点 $B\'$ 恰好落在斜边 $AB$ 上，求此次旋转的旋转角 $\\angle BCB\'$ 的度数以及 $\\angle ACB\'$ 的度数。',
        walkthrough: [
          '在 $\\text{Rt}\\triangle ABC$ 中，由直角三角形两锐角互余得 $\\angle B = 90^\\circ - \\angle A = 90^\\circ - 35^\\circ = 55^\\circ$。',
          '由旋转的性质知，对应点 $B$ 与 $B\'$ 到旋转中心 $C$ 的距离相等，即 $CB = CB\'$，故 $\\triangle CBB\'$ 为等腰三角形。',
          '因为点 $B\'$ 落在斜边 $AB$ 上，所以 $\\angle CB\'B = \\angle B = 55^\\circ$，由三角形内角和定理得旋转角 $\\angle BCB\' = 180^\\circ - 2 \\times 55^\\circ = 70^\\circ$。',
          '由于点 $B\'$ 位于斜边 $AB$ 上，射线 $CB\'$ 在 $\\angle ACB$ 内部，故 $\\angle ACB\' = \\angle ACB - \\angle BCB\' = 90^\\circ - 70^\\circ = 20^\\circ$（在 $\\triangle ACB\'$ 中验算：$35^\\circ + 125^\\circ + 20^\\circ = 180^\\circ$，吻合）。',
        ],
        answer: '旋转角 $\\angle BCB\' = 70^\\circ$，$\\angle ACB\' = 20^\\circ$',
      },
      mistake_contrast: {
        wrong:
          '将 $\\triangle OAB$（$\\angle AOB = 70^\\circ$）绕点 $O$ 旋转得到 $\\triangle OA\'B\'$，射线 $OA\'$ 在 $\\angle AOB$ 内部且 $\\angle A\'OB = 25^\\circ$，答旋转角为 $25^\\circ$；求点 $P(4, -3)$ 关于原点的对称点，答 $P\'(-4, -3)$。',
        correct:
          '对应边 $OA$ 与 $OA\'$ 的夹角才是旋转角，因 $OA\'$ 在 $\\angle AOB$ 内部，故旋转角 $\\angle AOA\' = 70^\\circ - 25^\\circ = 45^\\circ$；点 $P(4, -3)$ 关于原点对称时横、纵坐标同时变为相反数，得 $P\'(-4, 3)$。',
        analysis:
          '第一处错把旋转后与原图形的重叠夹角 $\\angle A\'OB$ 当作旋转角，忽略了旋转角必须是“对应点与旋转中心连线的夹角 $\\angle AOA\'$”；第二处只改变了横坐标符号，把“关于原点对称”误算成了“关于 $y$ 轴对称”。',
      },
      quick_checks: [
        {
          question:
            '如果把长为 $5\\text{ cm}$ 的线段 $OA$ 绕点 $O$ 逆时针旋转 $60^\\circ$ 得到线段 $OA\'$，连结 $AA\'$，那么线段 $AA\'$ 的长度是多少？为什么？',
          answer:
            '长度为 $5\\text{ cm}$。因为对应点到旋转中心距离相等（$OA = OA\' = 5\\text{ cm}$），且旋转角 $\\angle AOA\' = 60^\\circ$，有一个角是 $60^\\circ$ 的等腰三角形是等边三角形，故 $AA\' = OA = 5\\text{ cm}$。',
        },
        {
          question: '一般平行四边形、等边三角形、矩形、正五边形、正六边形中，哪些是中心对称图形？',
          answer:
            '一般平行四边形、矩形、正六边形是中心对称图形（绕中心旋转 $180^\\circ$ 能与自身重合）；等边三角形和正五边形只是轴对称图形，旋转 $180^\\circ$ 后顶点朝向相反，不是中心对称图形。',
        },
      ],
    },
    verify: V,
  },
  {
    id: 'geo.incircle-regular-polygon',
    subject: 'math',
    name: '切线长定理、三角形的内切圆与正多边形和圆',
    grade: 9,
    stage: '初中',
    module: 'geometry',
    standard:
      '义务教育数学课程标准（2022年版）第四学段（7~9年级）“图形与几何·图形的性质”：探索并证明切线长定理，了解三角形的内心与内切圆，知道内心到三角形三边的距离相等；了解正多边形的概念及正多边形与圆的关系，能利用正多边形的中心角、外接圆半径与边心距进行相关的度量计算。',
    curriculum_ref:
      '人教版（2024）九年级上册第三十章《直线与圆的位置关系》（30.1 直线与圆（含切线长定理）、30.2 三角形的内切圆、30.3 正多边形与圆）',
    mastery:
      '能运用切线长定理（PA = PB，OP 平分 ∠APB 且垂直平分弦 AB）进行外切三角形周长与线段转化；准确区分三角形内心与外心，掌握内心张角公式、面积法内切圆半径公式 S = ½(a+b+c)r 与直角三角形内切圆半径公式 r = (a+b-c)/2；能在正多边形“外接圆半径 R、边心距 r、半边长 a/2”直角三角形中熟练求解正三角形、正方形、正六边形的边长、边心距与面积。',
    study_guide: {
      concept_plain:
        '从圆外一点向圆引两条切线，这点和切点之间的线段长叫作切线长。切线长定理指出：从圆外一点引圆的两条切线，它们的切线长相等（$PA = PB$），且这一点和圆心的连线平分两条切线的夹角。与三角形各边都相切的圆叫内切圆，圆心叫内心，是三角形三条角平分线的交点，内心到三角形三边的距离都相等。把圆分成 $n$（$n \\ge 3$）等份，依次连结各分点所得的多边形是圆内接正 $n$ 边形，其中心角为 $\\frac{360^\\circ}{n}$，外接圆半径 $R$、边心距 $r$ 与半边长 $\\frac{a}{2}$ 构成直角三角形。',
      core_rules: [
        '切线长定理与对称性：从圆外一点 $P$ 引 $\\odot O$ 的两条切线 $PA, PB$（$A, B$ 为切点），则 $PA = PB$，$\\angle APO = \\angle BPO$，且连心线 $OP$ 垂直平分切点弦 $AB$。',
        '内心与外心严格对比：内心是三角形三条角平分线的交点，到三边的距离相等（内切圆圆心），且 $\\angle BIC = 90^\\circ + \\frac{1}{2}\\angle A$；外心是三边垂直平分线的交点，到三个顶点的距离相等（外接圆圆心）。',
        '三角形内切圆半径双公式：任意三角形面积 $S = \\frac{1}{2}(a + b + c)r$；直角三角形（两直角边 $a, b$，斜边 $c$）内切圆半径 $r = \\frac{a + b - c}{2}$（如 $3, 4, 5$ 直角三角形 $r = 1$；$5, 12, 13$ 直角三角形 $r = 2$）。',
        '正多边形与圆特征三角形：正 $n$ 边形中心角 $\\alpha_n = \\frac{360^\\circ}{n}$，满足 $R^2 = r^2 + \\left(\\frac{a}{2}\\right)^2$；正六边形边长 $a = R$（中心角 $60^\\circ$），正方形边长 $a = \\sqrt{2}R$（中心角 $90^\\circ$），正三角形中心角 $120^\\circ$、边心距 $r = \\frac{1}{2}R$、边长 $a = \\sqrt{3}R$。',
      ],
      steps: [
        '第一步（见双切线标等长）：看到圆外一点引两条切线或三角形内切圆，立刻在各顶点处标出成对相等的切线长（如 $AF = AE, BF = BD, CD = CE$），用等量代换转化周长或列方程求切点分段。',
        '第二步（求内切圆半径先辨角型）：先验证三角形是否为直角三角形——若是直角三角形，直接代 $r = \\frac{a + b - c}{2}$；若是非直角三角形，先求高算出面积 $S$ 与周长，再用 $S = \\frac{1}{2}(a + b + c)r$ 求解。',
        '第三步（辨清内心与外心再导角）：审题看清点是“内心/角平分线交点”还是“外心/外接圆心”；若点 $I$ 是内心，利用两底角各取一半导角，得 $\\angle BIC = 90^\\circ + \\frac{1}{2}\\angle A$。',
        '第四步（正多边形画垂径三角形）：连结正 $n$ 边形中心 $O$ 与一顶点 $A$（得外接圆半径 $R$），过 $O$ 向边 $AB$ 作垂线 $OM$（得边心距 $r$ 与半边长 $\\frac{a}{2}$），利用锐角 $\\angle AOM = \\frac{180^\\circ}{n}$，结合勾股定理与含 $30^\\circ$、$45^\\circ$ 角的特殊直角三角形边长关系求解。',
      ],
      pitfall:
        '三大高频易错点：① 混淆内心与外心——误认为三角形内心到三个顶点的距离相等，或把内心张角 $90^\\circ + \\frac{1}{2}\\angle A$ 与外心圆心角 $2\\angle A$ 记混；② 直角三角形内切圆半径公式漏除以 $2$，或把 $r = \\frac{a + b - c}{2}$ 错误套用到非直角三角形上；③ 正多边形计算中把中心角 $\\frac{360^\\circ}{n}$ 直接当成特征直角三角形的锐角（应取中心角的一半 $\\frac{180^\\circ}{n}$）。',
      parent_tip:
        '用熟悉的“两直角边 6 和 8、斜边 10”直角三角形考考孩子：“它的外接圆半径和内切圆半径分别是多少？”（外接圆半径是斜边一半 $5$，内切圆半径是 $(6 + 8 - 10) \\div 2 = 2$）再问：“圆内接正六边形的边长和圆的半径是什么关系？”（相等）都答对，说明内心、外心和正多边形关系非常清晰。',
      worked_example: {
        problem:
          '已知等腰 $\\triangle ABC$ 的底边 $BC = 10\\text{ cm}$，两腰 $AB = AC = 13\\text{ cm}$，$\\odot I$ 是 $\\triangle ABC$ 的内切圆，分别切 $BC, AC, AB$ 于点 $D, E, F$。求切线长 $AF$ 的长度以及内切圆 $\\odot I$ 的半径 $r$。',
        walkthrough: [
          '由切线长定理知 $AF = AE$，$BF = BD$，$CD = CE$；因 $AB = AC = 13\\text{ cm}$，故 $BD = CD = \\frac{1}{2}BC = 5\\text{ cm}$。',
          '从而切线长 $AF = AB - BF = 13 - 5 = 8\\text{ cm}$（检验：$AF + AE + BD + BF + CD + CE = 8 + 8 + 5 + 5 + 5 + 5 = 36\\text{ cm}$，恰等于三角形周长）。',
          '连结 $AD$，由等腰三角形对称性知 $AD \\perp BC$，在 $\\text{Rt}\\triangle ABD$ 中由勾股定理得高 $AD = \\sqrt{13^2 - 5^2} = 12\\text{ cm}$，故面积 $S_{\\triangle ABC} = \\frac{1}{2} \\times 10 \\times 12 = 60\\text{ cm}^2$。',
          '代入一般三角形面积与内切圆半径公式 $S = \\frac{1}{2}(AB + BC + AC)r$，得 $60 = \\frac{1}{2} \\times (13 + 10 + 13)r = 18r$，解得 $r = \\frac{10}{3}\\text{ cm}$。',
        ],
        answer: '切线长 $AF = 8\\text{ cm}$，内切圆半径 $r = \\frac{10}{3}\\text{ cm}$',
      },
      mistake_contrast: {
        wrong:
          '求两直角边为 $5, 12$、斜边为 $13$ 的直角三角形内切圆半径：写 $r = 5 + 12 - 13 = 4$；求半径 $R = 4$ 的圆内接正方形边长：写 $a = R = 4$。',
        correct:
          '直角三角形内切圆半径公式需除以 $2$，即 $r = \\frac{5 + 12 - 13}{2} = 2$；圆内接正方形中心角为 $90^\\circ$，两条半径 $R = 4$ 与正方形一边构成等腰直角三角形，边长 $a = \\sqrt{4^2 + 4^2} = 4\\sqrt{2}$。',
        analysis:
          '第一处漏掉了公式 $r = \\frac{a + b - c}{2}$ 中的分母 $2$（两直角边之和减斜边等于正方形两邻边之和 $2r$）；第二处把正六边形才成立的 $a = R$ 错误套用到了圆内接正方形上。',
      },
      quick_checks: [
        {
          question: '三角形的“内心”和“外心”分别是什么线的交点？它们各自到三角形哪里的距离相等？',
          answer:
            '内心是三角形三条角平分线的交点，到三角形三条边的距离相等；外心是三角形三边垂直平分线的交点，到三角形三个顶点的距离相等。',
        },
        {
          question: '在半径为 $6\\text{ cm}$ 的圆中，内接正六边形的中心角是多少度？它的边长和周长各是多少？',
          answer:
            '中心角为 $\\frac{360^\\circ}{6} = 60^\\circ$；因为顶角为 $60^\\circ$ 的等腰三角形是等边三角形，所以正六边形边长等于外接圆半径 $6\\text{ cm}$，周长为 $6 \\times 6 = 36\\text{ cm}$。',
        },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  {
    from: 'geo.congruent-triangles',
    to: 'geo.rotation-central-symmetry',
    strength: 'hard',
    reason: '旋转前后的图形全等，利用对应线段相等（OA = OA\'、OB = OB\'）和旋转角相等构造 SAS 全等三角形是解决共顶点旋转问题的核心方法',
    verify: V,
  },
  {
    from: 'geo.symmetry-perp-bisector',
    to: 'geo.rotation-central-symmetry',
    strength: 'hard',
    reason: '辨析轴对称图形与中心对称图形，以及对比关于 x 轴、y 轴对称与关于原点对称 (-x, -y) 的坐标符号规律，均以轴对称和坐标对称性质为先修对比基准',
    verify: V,
  },
  {
    from: 'geo.isosceles-pythagorean',
    to: 'geo.rotation-central-symmetry',
    strength: 'soft',
    reason: '旋转中对应点与旋转中心连线相等（OA = OA\'）必然形成等腰或等边三角形，求对应点连线 AA\' 长度或旋转扫过线段关系常需结合勾股定理计算',
    verify: V,
  },
  {
    from: 'geo.circle-chord-tangent',
    to: 'geo.incircle-regular-polygon',
    strength: 'hard',
    reason: '切线长定理推导、三角形内切圆“连内心与切点得垂直半径”以及正多边形外接圆半径与边心距垂径直角三角形，直接建立在圆的切线性质和垂径定理之上',
    verify: V,
  },
  {
    from: 'geo.symmetry-perp-bisector',
    to: 'geo.incircle-regular-polygon',
    strength: 'hard',
    reason: '准确区分三角形内心（三条角平分线交点，到三边距离相等）与外心（三边垂直平分线交点，到三顶点距离相等），依赖角平分线与垂直平分线的轨迹性质',
    verify: V,
  },
  {
    from: 'geo.isosceles-pythagorean',
    to: 'geo.incircle-regular-polygon',
    strength: 'soft',
    reason: '在正三角形、正方形、正六边形的“外接圆半径 R — 边心距 r — 半边长 a/2”特征直角三角形中，用勾股定理 R² = r² + (a/2)² 及“30° 角所对直角边等于斜边一半”互求边长、边心距与面积；求直角三角形内切圆半径前也需先用勾股定理求斜边',
    verify: V,
  },
];

const QUESTIONS: Question[] = [
  // ==================== Topic 1: geo.rotation-central-symmetry ====================
  {
    id: 'q.geo.rotation-central-symmetry.1',
    topic_id: 'geo.rotation-central-symmetry',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '在同一平面内，已知 $\\triangle OAB$ 中 $\\angle AOB = 68^\\circ$。将 $\\triangle OAB$ 绕顶点 $O$ 旋转一定角度（旋转角小于 $68^\\circ$）得到 $\\triangle OA\'B\'$，使得旋转后的对应边 $OA\'$ 恰好落在 $\\angle AOB$ 的内部，且测得重叠部分的夹角 $\\angle A\'OB = 22^\\circ$。则此次旋转的旋转角大小以及 $\\angle AOB\'$ 的度数分别为（　　）',
    options: [
      {
        key: 'A',
        label: '旋转角为 $22^\\circ$，$\\angle AOB\' = 90^\\circ$',
        misconception: '误把旋转后重叠部分的夹角 $\\angle A\'OB = 22^\\circ$ 当成旋转角，进而错算 $\\angle AOB\' = 68^\\circ + 22^\\circ = 90^\\circ$',
      },
      {
        key: 'B',
        label: '旋转角为 $68^\\circ$，$\\angle AOB\' = 136^\\circ$',
        misconception: '误把原三角形的内角 $\\angle AOB = 68^\\circ$ 当成了旋转角，混淆了图形原有顶角与旋转角的概念，进而错算 $\\angle AOB\' = 68^\\circ + 68^\\circ = 136^\\circ$',
      },
      {
        key: 'C',
        label: '旋转角为 $46^\\circ$，$\\angle AOB\' = 114^\\circ$',
      },
      {
        key: 'D',
        label: '旋转角为 $46^\\circ$，$\\angle AOB\' = 92^\\circ$',
        misconception: '算对了旋转角 $46^\\circ$，但求 $\\angle AOB\'$ 时误用 $2 \\times 46^\\circ = 92^\\circ$，漏掉了旋转后顶角 $\\angle A\'OB\' = 68^\\circ$',
      },
    ],
    correct_option: 'C',
    solving_tip:
      '找旋转角紧盯“对应点与旋转中心连线的夹角”：$OA$ 转到了 $OA\'$，因此 $\\angle AOA\'$（以及 $\\angle BOB\'$）才是真正的旋转角，切勿被重叠角 $\\angle A\'OB$ 迷惑。',
    explanation:
      '① 识别旋转角：在旋转变换 $\\triangle OAB \\to \\triangle OA\'B\'$ 中，旋转中心为点 $O$，射线 $OA$ 与 $OA\'$ 是对应边，射线 $OB$ 与 $OB\'$ 是对应边，因此旋转角为 $\\angle AOA\' = \\angle BOB\'$。\n② 求旋转角度数：因为射线 $OA\'$ 落在 $\\angle AOB$ 的内部，且 $\\angle AOB = 68^\\circ$、$\\angle A\'OB = 22^\\circ$，所以旋转角 $\\angle AOA\' = \\angle AOB - \\angle A\'OB = 68^\\circ - 22^\\circ = 46^\\circ$。\n③ 求 $\\angle AOB\'$ 的度数：由于 $OA$ 向 $OB$ 方向旋转了 $46^\\circ$，射线 $OB$ 也向同一方向（远离 $OA$ 一侧）旋转了 $\\angle BOB\' = 46^\\circ$，故 $\\angle AOB\' = \\angle AOB + \\angle BOB\' = 68^\\circ + 46^\\circ = 114^\\circ$（也可用旋转全等 $\\angle A\'OB\' = \\angle AOB = 68^\\circ$，得 $\\angle AOB\' = \\angle AOA\' + \\angle A\'OB\' = 46^\\circ + 68^\\circ = 114^\\circ$）。\n④ 对照各选项可知 C 完全正确。',
    pitfall_summary:
      '共顶点旋转题中最常见的错误就是看见已知角 $22^\\circ$ 或原顶角 $68^\\circ$ 就直接当作旋转角；务必先写出对应字母“$A$ 对 $A\'$”，认准 $\\angle AOA\'$ 才是旋转角。',
    core_understanding:
      '共顶点旋转必出一对“等角重叠模型”：因为 $\\angle AOA\' = \\angle BOB\'$ 且 $\\angle AOB = \\angle A\'OB\'$，无论怎么重叠，总角 $\\angle AOB\'$ 始终等于“一个原顶角 $+$ 一个旋转角”。',
    extension_tip:
      '变式追问：如果将 $\\triangle OAB$（$\\angle AOB = 68^\\circ$）绕点 $O$ 向相反方向旋转 $46^\\circ$，使边 $OB\'$ 落在 $\\angle AOB$ 内部，此时重叠角 $\\angle AOB\'$ 是多少度？（答案：$68^\\circ - 46^\\circ = 22^\\circ$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'OA\'在∠AOB=68°内部且∠A\'OB=22°，旋转角∠AOA\'=68°-22°=46°=∠BOB\'，∠AOB\'=68°+46°=114°',
    },
    verify: V,
  },
  {
    id: 'q.geo.rotation-central-symmetry.2',
    topic_id: 'geo.rotation-central-symmetry',
    role: 'confirm',
    question_type: 'numeric_or_fraction',
    prompt:
      '在平面直角坐标系中，已知点 $A(2a - 1,\\ 5)$ 与点 $B(-7,\\ b + 2)$ 关于原点 $O$ 对称，求 $a + b$ 的值。',
    correct_value: '-3',
    input_hint: '直接填写准确整数或最简分数',
    solving_tip:
      '关于原点对称的两个点，横坐标互为相反数（相加为 $0$），纵坐标也互为相反数（相加也为 $0$），分别列出关于 $a$ 和 $b$ 的一元一次方程求解。',
    explanation:
      '① 写出关于原点对称的坐标规律：平面直角坐标系中，点 $P(x, y)$ 关于原点 $O$ 的对称点为 $P\'(-x, -y)$，即两对称点的横坐标之和为 $0$、纵坐标之和也为 $0$。\n② 列横坐标方程求 $a$：由 $(2a - 1) + (-7) = 0$，得 $2a - 1 = 7$，移项得 $2a = 8$，解得 $a = 4$。\n③ 列纵坐标方程求 $b$：由 $5 + (b + 2) = 0$，得 $b + 2 = -5$，解得 $b = -7$。\n④ 代入求值并验算：$a + b = 4 + (-7) = -3$。代回检验：点 $A$ 坐标为 $(2 \\times 4 - 1,\\ 5) = (7, 5)$，点 $B$ 坐标为 $(-7,\\ -7 + 2) = (-7, -5)$，横、纵坐标均互为相反数，确系关于原点对称。',
    pitfall_summary:
      '易错点一是把“互为相反数”列成了“相等”（写成 $2a - 1 = -7$ 错得 $a = -3$）；易错点二是只把其中一个坐标变号，混淆成了关于 $x$ 轴或 $y$ 轴对称。',
    core_understanding:
      '两个点关于原点中心对称，几何意义是原点 $O(0, 0)$ 恰好是线段 $AB$ 的中点，由中点坐标公式 $\\frac{x_A + x_B}{2} = 0$、$\\frac{y_A + y_B}{2} = 0$ 同样直接导出两坐标之和均为 $0$。',
    extension_tip:
      '变式追问：如果本题改为“点 $A(2a - 1,\\ 5)$ 与点 $B(-7,\\ b + 2)$ 关于 $x$ 轴对称”，那么 $a + b$ 的值会变成多少？（答案：横坐标相等 $2a - 1 = -7 \\Rightarrow a = -3$，纵坐标相反 $b = -7$，此时 $a + b = -10$）',
    math_check: {
      kind: 'rational_eval',
      expression: '(7 + 1) / 2 + (-5 - 2)',
      expected: '-3',
    },
    verify: V,
  },
  {
    id: 'q.geo.rotation-central-symmetry.3',
    topic_id: 'geo.rotation-central-symmetry',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '现有五种常见几何图形：① 一般平行四边形（非矩形、非菱形）；② 等边三角形；③ 正五边形；④ 正六边形；⑤ 菱形。其中**既是轴对称图形又是中心对称图形**的共有几个？**只是中心对称图形而不是轴对称图形**的是哪一个？（　　）',
    options: [
      {
        key: 'A',
        label: '既是轴对称又是中心对称的有 $2$ 个（④⑤）；只是中心对称而不是轴对称的是 ①',
      },
      {
        key: 'B',
        label: '既是轴对称又是中心对称的有 $3$ 个（①④⑤）；没有只是中心对称而不是轴对称的图形',
        misconception: '误以为一般平行四边形沿对角线对折后两边能重合，错把它也当成了轴对称图形',
      },
      {
        key: 'C',
        label: '既是轴对称又是中心对称的有 $4$ 个（②③④⑤）；只是中心对称而不是轴对称的是 ①',
        misconception: '误以为所有正多边形都是中心对称图形，忽略了等边三角形和正五边形等奇数边正多边形绕中心旋转 $180^\\circ$ 后不能与自身重合',
      },
      {
        key: 'D',
        label: '既是轴对称又是中心对称的有 $1$ 个（④）；只是中心对称而不是轴对称的是 ①⑤',
        misconception: '忽略了菱形的两条对角线所在直线就是它的两条对称轴，误认为菱形不是轴对称图形',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '逐个做“对折检验（轴对称）”与“倒置 $180^\\circ$ 检验（中心对称）”，牢记一般平行四边形对折不重合，奇数边正多边形倒置不重合。',
    explanation:
      '① 分析 ① 一般平行四边形：绕对角线交点旋转 $180^\\circ$ 能与自身重合，是中心对称图形；但无论沿对角线还是对边中点连线对折都不能重合，不是轴对称图形。\n② 分析 ② 等边三角形与 ③ 正五边形：它们都是奇数边正多边形，分别有 $3$ 条和 $5$ 条对称轴，是轴对称图形；但最小旋转重合角分别为 $120^\\circ$ 和 $72^\\circ$，均不能整除 $180^\\circ$，倒置后顶点朝向相反，都不是中心对称图形。\n③ 分析 ④ 正六边形与 ⑤ 菱形：正六边形（偶数边正多边形）有 $6$ 条对称轴且绕中心转 $180^\\circ$ 重合；菱形沿两条对角线对折重合且绕对角线交点转 $180^\\circ$ 重合，两者都既是轴对称图形又是中心对称图形。\n④ 综上，既是轴对称又是中心对称的有 $2$ 个（④⑤），只是中心对称而不是轴对称的是 ①，故选 A。',
    pitfall_summary:
      '“一般平行四边形不是轴对称图形”与“等边三角形、正五边形不是中心对称图形”是图形对称辨析题中最容易误判的两类高频图形。',
    core_understanding:
      '正 $n$ 边形一定有 $n$ 条对称轴（都是轴对称图形）；而只有当边数 $n$ 为偶数时，$\\frac{360^\\circ}{n}$ 才能整除 $180^\\circ$，此时正 $n$ 边形才同时是中心对称图形。',
    extension_tip:
      '变式追问：在上述图形之外，再看“非矩形的等腰梯形”，它属于哪一类对称图形？（答案：等腰梯形只有 $1$ 条过两底中点的对称轴，只是轴对称图形，不是中心对称图形）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '①仅中心对称；②③仅轴对称；④⑤既轴对称又中心对称（共2个），故A正确',
    },
    verify: V,
  },
  {
    id: 'q.geo.rotation-central-symmetry.4',
    topic_id: 'geo.rotation-central-symmetry',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '在平面直角坐标系中，先将点 $P(-3,\\ 4)$ 作关于 $x$ 轴的轴对称变换得到点 $P_1$，再将点 $P_1$ 绕原点 $O$ 旋转 $180^\\circ$（即关于原点作中心对称变换）得到点 $P_2$，则点 $P_2$ 的坐标为 ______（请按标准坐标格式填写，如 `(1, -2)`）。',
    accepted_answers: ['(3, 4)', '(3,4)', '（3，4）', '（3, 4）', '(3，4)'],
    placeholder: '请填写坐标，如 (1, -2)',
    misconception_hint: '分两步依次变号：第一步关于 x 轴对称“横不变、纵变号”得 (-3, -4)；第二步关于原点对称“横、纵同时变号”得 (3, 4)。',
    solving_tip:
      '复合对称变换切忌心算跳步！严格按先后顺序写出中间点 $P_1$ 的坐标，再对 $P_1$ 的横、纵坐标同时取相反数求 $P_2$。',
    explanation:
      '① 第一步求点 $P_1$：点 $P(-3, 4)$ 关于 $x$ 轴对称，遵循“横坐标不变，纵坐标变为相反数”的规律，得点 $P_1$ 的坐标为 $(-3, -4)$。\n② 第二步求点 $P_2$：将点 $P_1(-3, -4)$ 绕原点 $O$ 旋转 $180^\\circ$，即求点 $P_1$ 关于原点的对称点，遵循“横、纵坐标同时变为相反数”的规律。\n③ 对 $(-3, -4)$ 的横、纵坐标分别取相反数，得 $-(-3) = 3$，$-(-4) = 4$，故点 $P_2$ 的坐标为 $(3, 4)$。',
    pitfall_summary:
      '常见失误一是第一步关于 $x$ 轴对称时误把横坐标变号写成 $(3, 4)$，导致第二步错得 $(-3, -4)$；失误二是漏写括号或把横纵坐标顺序颠倒。',
    core_understanding:
      '对比起点 $P(-3, 4)$ 与终点 $P_2(3, 4)$ 可以发现：先关于 $x$ 轴反射 $(x, y) \\to (x, -y)$，再绕原点旋转 $180^\\circ$ 得 $(-x, y)$，两次变换合成的效果恰好等价于一次关于 $y$ 轴的轴对称变换。',
    extension_tip:
      '变式追问：若把点 $P(-3, 4)$ 绕原点 $O$ 按逆时针方向旋转 $90^\\circ$（而非 $180^\\circ$），所得对应点的坐标是多少？（答案：第二象限转到第三象限，横纵绝对值互换并定号，得 $(-4, -3)$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'P(-3,4)关于x轴对称得P1(-3,-4)，再关于原点对称横纵全变号得P2(3,4)',
    },
    verify: V,
  },
  {
    id: 'q.geo.rotation-central-symmetry.5',
    topic_id: 'geo.rotation-central-symmetry',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】已知 $\\triangle ABC$ 与 $\\triangle A\'B\'C\'$ 关于点 $O$ 成中心对称（点 $O$ 不在 $\\triangle ABC$ 各边所在的直线上），小琳总结了三条性质：① $\\triangle ABC \\cong \\triangle A\'B\'C\'$；② 线段 $AA\'$、$BB\'$、$CC\'$ 都经过点 $O$ 且被点 $O$ 平分；③ 对应边满足 $AB \\parallel A\'B\'$ 且 $AB = A\'B\'$。请判断小琳总结的这三条性质是否全部正确。',
    correct_boolean: true,
    misconception_hint: '中心对称是旋转角为 180° 的特殊旋转：两图形全等，对称点连线都经过对称中心且被平分，且不经过对称中心的对应线段平行且相等！',
    solving_tip:
      '抓住“中心对称就是绕点 $O$ 旋转 $180^\\circ$”这一本质，用旋转全等判断 ①，用中心对称性质定理判断 ②，再连结 $OA, OB, OA\', OB\'$ 证全等或平行四边形判断 ③。',
    explanation:
      '① 核验结论 ①：中心对称是把 $\\triangle ABC$ 绕点 $O$ 旋转 $180^\\circ$ 得到 $\\triangle A\'B\'C\'$，由旋转前后图形全等可知 $\\triangle ABC \\cong \\triangle A\'B\'C\'$，结论 ① 正确。\n② 核验结论 ②：根据中心对称的基本性质，成中心对称的两个图形中，对称点所连线段都经过对称中心，而且被对称中心所平分，即 $OA = OA\'$、$OB = OB\'$、$OC = OC\'$，结论 ② 正确。\n③ 核验结论 ③：因为点 $O$ 不在直线 $AB$ 上，在四边形 $ABA\'B\'$ 中，对角线 $AA\'$ 与 $BB\'$ 相交于点 $O$ 且互相平分（$OA = OA\'$，$OB = OB\'$），故四边形 $ABA\'B\'$ 是平行四边形，从而对边 $AB \\parallel A\'B\'$ 且 $AB = A\'B\'$，结论 ③ 正确。三条性质全部正确。',
    pitfall_summary:
      '部分同学对结论 ③ 不敢肯定，误以为旋转后对应边夹角不固定；实际上旋转 $180^\\circ$ 时对应射线方向完全相反，不共线时对应线段必然平行且相等。',
    core_understanding:
      '作一个多边形关于点 $O$ 的中心对称图形时，正是依靠性质 ②——将每个顶点与点 $O$ 相连并延长一倍找到对称顶点，再顺次连结各对称顶点即可完成作图。',
    extension_tip:
      '变式追问：如果题目去掉括号限制，对称中心 $O$ 恰好落在边 $AB$ 上（例如 $O$ 是 $AB$ 的中点），此时直线 $AB$ 与直线 $A\'B\'$ 是什么位置关系？（答案：两直线重合，且点 $A\'$ 与 $B$ 重合、点 $B\'$ 与 $A$ 重合）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '中心对称即旋转180°全等(①真)，对称点连线过O且被平分(②真)，O不在直线AB上时ABA\'B\'对角线互相平分为平行四边形故AB∥A\'B\'且相等(③真)',
    },
    verify: V,
  },
  {
    id: 'q.geo.rotation-central-symmetry.6',
    topic_id: 'geo.rotation-central-symmetry',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '关于平面图形的旋转、中心对称与坐标系中的对称变换，下列说法中**完全正确**的有（　　）（多选）',
    options: [
      {
        key: 'A',
        label: '图形旋转时，旋转中心既可以是图形上的某一点，也可以在图形内部或外部，且旋转中心在旋转过程中保持不动',
      },
      {
        key: 'B',
        label: '将长为 $6\\text{ cm}$ 的线段 $OA$ 绕端点 $O$ 逆时针旋转 $90^\\circ$ 得到线段 $OA\'$，则对应点连线 $AA\' = 6\\text{ cm}$',
        misconception: '误把旋转 $60^\\circ$ 形成等边三角形的结论套用到 $90^\\circ$ 上，旋转 $90^\\circ$ 时 $\\triangle OAA\'$ 为等腰直角三角形，$AA\' = 6\\sqrt{2}\\text{ cm}$',
      },
      {
        key: 'C',
        label: '平面直角坐标系中，点 $M(-5, 2)$ 与其关于原点的对称点 $M_1(5, -2)$ 到原点的距离相等，且原点 $O$ 是线段 $MM_1$ 的中点',
      },
      {
        key: 'D',
        label: '正方形、圆和正八边形绕各自的中心旋转 $180^\\circ$ 后都能与自身重合，因此它们都是中心对称图形',
      },
    ],
    correct_options: ['A', 'C', 'D'],
    misconception_hint: '注意区分旋转角 60°（等边三角形 AA\' = OA）与旋转角 90°（等腰直角三角形 AA\' = √2 OA）的不同边长关系！',
    solving_tip:
      '逐项对照旋转定义、特殊旋转角形成的等腰三角形边长比、关于原点对称的几何意义以及偶数边正多边形的对称性进行排查。',
    explanation:
      '① 检验 A：旋转中心可以是平面内任意选定的定点（在图形上、图形内或图形外均可），它自身的对应点就是它自己，旋转过程中位置不动，A 正确。\n② 检验 B：由旋转性质得 $OA = OA\' = 6\\text{ cm}$，旋转角 $\\angle AOA\' = 90^\\circ$，故 $\\triangle OAA\'$ 是等腰直角三角形，由勾股定理得斜边 $AA\' = \\sqrt{6^2 + 6^2} = 6\\sqrt{2}\\text{ cm} \\ne 6\\text{ cm}$，故 B 错误。\n③ 检验 C：点 $M(-5, 2)$ 关于原点对称的点为 $M_1(5, -2)$，两点连线中点为 $\\left(\\frac{-5+5}{2}, \\frac{2-2}{2}\\right) = (0, 0)$，且 $OM = OM_1 = \\sqrt{29}$，C 正确。\n④ 检验 D：正方形（$n=4$）和正八边形（$n=8$）均为偶数边正多边形，连同圆一起，绕各自中心旋转 $180^\\circ$ 均与自身重合，都是中心对称图形，D 正确。综上选 A、C、D。',
    pitfall_summary:
      '选项 B 是非常隐蔽的计算陷阱：只有旋转角为 $60^\\circ$ 时才有 $AA\' = OA$；当旋转角为 $90^\\circ$ 时 $AA\' = \\sqrt{2}OA$，当旋转角为 $180^\\circ$ 时 $AA\' = 2OA$。',
    core_understanding:
      '对应点到旋转中心距离相等（$OA = OA\'$）决定了 $\\triangle OAA\'$ 永远是顶角为旋转角 $\\alpha$ 的等腰三角形，一切对应点距离计算都归结为解这个等腰三角形。',
    extension_tip:
      '变式追问：在选项 B 中，如果将长为 $6\\text{ cm}$ 的线段 $OA$ 绕端点 $O$ 旋转 $120^\\circ$ 得到 $OA\'$，此时对应点之间的距离 $AA\'$ 是多少？（答案：顶角 $120^\\circ$ 的等腰三角形底边为腰长的 $\\sqrt{3}$ 倍，即 $6\\sqrt{3}\\text{ cm}$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'A旋转中心定义正确；B旋转90°应为6√2而非6；C原点为MM1中点且OM=OM1=√29正确；D正方形/圆/正八边形均为中心对称图形正确',
    },
    verify: V,
  },
  {
    id: 'q.geo.rotation-central-symmetry.7',
    topic_id: 'geo.rotation-central-symmetry',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '已知点 $P$ 是等边 $\\triangle ABC$ 内部一点，且 $PA = 3$，$PB = 4$，$PC = 5$。现将 $\\triangle BPC$ 绕顶点 $B$ 旋转 $60^\\circ$，使边 $BC$ 与边 $BA$ 重合，点 $P$ 的对应点为 $P\'$，连结 $PP\'$，求 $\\angle APB$ 的度数。请将下列打乱的推理步骤按严谨的因果顺序排列：',
    items: [
      {
        id: 's1',
        label: '在 $\\triangle BPP\'$ 中，由 $BP = BP\' = 4$ 且顶角 $\\angle PBP\' = 60^\\circ$，判定 $\\triangle BPP\'$ 是等边三角形，故 $PP\' = 4$，$\\angle BPP\' = 60^\\circ$。',
      },
      {
        id: 's2',
        label: '将两个相邻角相加，得 $\\angle APB = \\angle APP\' + \\angle BPP\' = 90^\\circ + 60^\\circ = 150^\\circ$。',
      },
      {
        id: 's3',
        label: '由旋转的性质知 $\\triangle BP\'A \\cong \\triangle BPC$，故对应边 $AP\' = CP = 5$，$BP\' = BP = 4$，且旋转角 $\\angle PBP\' = \\angle CBA = 60^\\circ$。',
      },
      {
        id: 's4',
        label: '在 $\\triangle APP\'$ 中，因 $PA^2 + PP\'^2 = 3^2 + 4^2 = 25 = 5^2 = AP\'^2$，由勾股定理的逆定理证得 $\\angle APP\' = 90^\\circ$。',
      },
    ],
    correct_order: ['s3', 's1', 's4', 's2'],
    misconception_hint: '必须先利用旋转性质搬移边长与旋转角（s3），才能证出等边三角形得到第三边 PP\' = 4（s1），进而用勾股逆定理证出 90° 直角（s4），最后拼出 ∠APB = 150°（s2）。',
    solving_tip:
      '这是共顶点等边三角形“旋转搬边”的经典方法：三条分散的线段 $3, 4, 5$ 无法直接算角，靠旋转 $60^\\circ$ 把它们集中到同一个三角形 $\\triangle APP\'$ 中。',
    explanation:
      '① 第一步排 `s3`：一切推理始于旋转变换本身——利用旋转全等将分散的线段 $PC = 5$ 搬移为 $AP\' = 5$，同时得出 $BP\' = BP = 4$ 以及旋转角 $\\angle PBP\' = 60^\\circ$。\n② 第二步排 `s1`：有了 $BP = BP\' = 4$ 和夹角 $60^\\circ$，才能判定 $\\triangle BPP\'$ 是等边三角形，从而获得关键桥梁边 $PP\' = 4$ 和内角 $\\angle BPP\' = 60^\\circ$。\n③ 第三步排 `s4`：此时 $\\triangle APP\'$ 的三边长 $PA = 3$、$PP\' = 4$、$AP\' = 5$ 才全部凑齐，通过 $3^2 + 4^2 = 5^2$ 及勾股定理逆定理证出 $\\angle APP\' = 90^\\circ$。\n④ 第四步排 `s2`：把已证出的 $90^\\circ$ 与 $60^\\circ$ 相加，得出 $\\angle APB = 150^\\circ$。',
    pitfall_summary:
      '很多同学看见 $3, 4, 5$ 就想在没证明 $PP\' = 4$ 之前直接说 $\\angle APP\' = 90^\\circ$；缺少等边三角形过渡步 `s1`，三角形 $\\triangle APP\'$ 的第三边长度根本未知。',
    core_understanding:
      '当几何图形中存在共顶点的两条相等线段（如等边三角形的 $BA = BC$、正方形的邻边、等腰直角三角形的两腰）时，绕该公共顶点旋转顶角度数，可以把分散的条件聚合到一起。',
    extension_tip:
      '变式追问：如果点 $P$ 在正方形 $ABCD$ 内部，且 $PA = 1$、$PB = 2$、$PC = 3$，将 $\\triangle BPC$ 绕点 $B$ 旋转 $90^\\circ$ 使 $BC$ 与 $BA$ 重合，你能用同样思路求出 $\\angle APB$ 吗？（答案：$PP\' = 2\\sqrt{2}$，$1^2 + (2\\sqrt{2})^2 = 9 = 3^2$，故 $\\angle APB = 90^\\circ + 45^\\circ = 135^\\circ$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '旋转全等得AP\'=5、BP\'=4、∠PBP\'=60°(s3)=>△BPP\'等边得PP\'=4、∠BPP\'=60°(s1)=>3²+4²=5²勾股逆定理∠APP\'=90°(s4)=>∠APB=150°(s2)',
    },
    verify: V,
  },
  {
    id: 'q.geo.rotation-central-symmetry.8',
    topic_id: 'geo.rotation-central-symmetry',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '请将左侧四个关于坐标对称或线段旋转的几何问题，与右侧对应的准确结果进行一对一配对（右侧含 $1$ 个易错干扰项）：',
    left_items: [
      { id: 'L1', label: '平面直角坐标系中，点 $P(3, -4)$ 关于原点 $O$ 对称的点的坐标' },
      { id: 'L2', label: '平面直角坐标系中，点 $P(3, -4)$ 关于 $y$ 轴对称的点的坐标' },
      { id: 'L3', label: '长 $4\\text{ cm}$ 的线段 $OA$ 绕端点 $O$ 旋转 $60^\\circ$ 到 $OA\'$，对应点距离 $AA\'$' },
      { id: 'L4', label: '长 $4\\text{ cm}$ 的线段 $OA$ 绕端点 $O$ 旋转 $90^\\circ$ 到 $OA\'$，对应点距离 $AA\'$' },
    ],
    right_options: [
      { id: 'R1', label: '$4\\sqrt{2}\\text{ cm}$' },
      { id: 'R2', label: '$(3, 4)$' },
      { id: 'R3', label: '$(-3, 4)$' },
      { id: 'R4', label: '$4\\text{ cm}$' },
      { id: 'R5', label: '$(-3, -4)$' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R3' },
      { left_id: 'L2', right_id: 'R5' },
      { left_id: 'L3', right_id: 'R4' },
      { left_id: 'L4', right_id: 'R1' },
    ],
    misconception_hint: '右侧 (3, 4) 是点 P(3, -4) 关于 x 轴对称的干扰项！关于原点对称是“横纵全变号”，关于 y 轴对称是“纵不变、横变号”。',
    solving_tip:
      '前两项按坐标对称变号口诀区分（原点对称变两个号，$y$ 轴对称只变横坐标符号）；后两项分别按等边三角形和等腰直角三角形求底边。',
    explanation:
      '① 配 `L1`：点 $P(3, -4)$ 关于原点对称时横、纵坐标同时变为相反数，得 $(-3, 4)$，故 `L1` 配 `R3`。\n② 配 `L2`：点 $P(3, -4)$ 关于 $y$ 轴对称时纵坐标不变、横坐标变为相反数，得 $(-3, -4)$（`R2` 的 $(3, 4)$ 是关于 $x$ 轴对称的干扰项），故 `L2` 配 `R5`。\n③ 配 `L3`：$OA = OA\' = 4\\text{ cm}$ 且旋转角 $\\angle AOA\' = 60^\\circ$，$\\triangle OAA\'$ 为等边三角形，故 $AA\' = 4\\text{ cm}$，`L3` 配 `R4`。\n④ 配 `L4`：$OA = OA\' = 4\\text{ cm}$ 且旋转角 $\\angle AOA\' = 90^\\circ$，$\\triangle OAA\'$ 为等腰直角三角形，故 $AA\' = \\sqrt{4^2 + 4^2} = 4\\sqrt{2}\\text{ cm}$，`L4` 配 `R1`。',
    pitfall_summary:
      '最易混淆的是把“关于 $y$ 轴对称”记成“变 $y$ 的符号”而误选 `R2` $(3, 4)$；跨过 $y$ 轴左右翻折时高度 $y$ 不变，改变的恰恰是横坐标 $x$ 的正负。',
    core_understanding:
      '不管是坐标平面内的对称，还是几何平面内的定角旋转，抓住不变量（到轴的距离或到旋转中心的距离 $OA = OA\'$）就能避免死记硬背出错。',
    extension_tip:
      '变式追问：在 `L1` 中，点 $P(3, -4)$ 与它关于原点的对称点 $P\'(-3, 4)$ 之间的线段 $PP\'$ 长度是多少？（答案：$OP = \\sqrt{3^2 + (-4)^2} = 5$，故 $PP\' = 2OP = 10$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'L1原点对称(-3,4)->R3；L2关于y轴对称(-3,-4)->R5；L3旋转60°等边4cm->R4；L4旋转90°等腰直角4√2cm->R1',
    },
    verify: V,
  },
  {
    id: 'q.geo.rotation-central-symmetry.9',
    topic_id: 'geo.rotation-central-symmetry',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】在 $\\text{Rt}\\triangle ABC$ 中，$\\angle ACB = 90^\\circ$，$CA = 6$，$CB = 8$。将 $\\triangle ABC$ 绕直角顶点 $C$ 旋转 $90^\\circ$ 得到 $\\triangle A\'B\'C$，使得点 $A$ 的对应点 $A\'$ 恰好落在直角边 $CB$ 上，连结 $BB\'$，求线段 $BB\'$ 的长及 $\\triangle BB\'A\'$ 的周长。某同学的解题过程如下，请找出**最早出错**的一步并选出正确订正：',
    steps: [
      {
        id: 'step1',
        label: '第一步：在 $\\text{Rt}\\triangle ABC$ 中由勾股定理得 $AB = \\sqrt{6^2 + 8^2} = 10$；由旋转前后图形全等得 $A\'B\' = AB = 10$，$CA\' = CA = 6$，$CB\' = CB = 8$。',
      },
      {
        id: 'step2',
        label: '第二步：因为点 $A\'$ 落在直角边 $CB$ 上，所以 $BA\' = CB - CA\' = 8 - 6 = 2$，且旋转角 $\\angle ACA\' = 90^\\circ$。',
      },
      {
        id: 'step3',
        label: '第三步：因为旋转角为 $90^\\circ$ 且 $\\angle ACB = 90^\\circ$，所以点 $B, C, B\'$ 三点共线，故 $BB\' = CB + CB\' = 8 + 8 = 16$。',
      },
      {
        id: 'step4',
        label: '第四步：由此求得 $\\triangle BB\'A\'$ 的周长为 $BB\' + BA\' + A\'B\' = 16 + 2 + 10 = 28$。',
      },
    ],
    error_step_id: 'step3',
    correction_options: [
      {
        key: 'A',
        label: '第三步点 $B\'$ 与点 $B$ 重合，故 $BB\' = 0$（不存在 $\\triangle BB\'A\'$）',
        misconception: '本题旋转角为 $90^\\circ$ 而非 $360^\\circ$，非旋转中心的顶点 $B$ 旋转后不可能与自身重合',
      },
      {
        key: 'B',
        label: '第三步任意一对对应点与旋转中心连线的夹角都等于旋转角，故 $\\angle BCB\' = \\angle ACA\' = 90^\\circ$（真正共线的是 $A, C, B\'$），在等腰 $\\text{Rt}\\triangle BCB\'$ 中 $BB\' = \\sqrt{8^2 + 8^2} = 8\\sqrt{2}$（进而 $\\triangle BB\'A\'$ 周长为 $12 + 8\\sqrt{2}$）',
      },
      {
        key: 'C',
        label: '第三步 $\\triangle BCB\'$ 是等边三角形，故 $BB\' = CB = 8$（进而 $\\triangle BB\'A\'$ 周长为 $20$）',
        misconception: '误套用了旋转角为 $60^\\circ$ 时的等边三角形结论，忽略了本题旋转角为 $90^\\circ$',
      },
      {
        key: 'D',
        label: '第二步最早出错，$BA\'$ 的长度应为 $CB + CA\' = 8 + 6 = 14$',
        misconception: '题目已明确点 $A\'$ 落在直角边 $CB$（线段 $CB$）上而非 $BC$ 的延长线上，因此 $BA\' = CB - CA\' = 2$ 完全正确',
      },
    ],
    correct_option: 'B',
    misconception_hint: '点 B 与 B\' 是一对对应点！根据旋转性质，对应点与旋转中心 C 所连线段的夹角 ∠BCB\' 必须等于旋转角 90°，怎么会是 180° 平角呢？',
    solving_tip:
      '检查旋转题步骤时紧抓一条准则：每一对对应点与旋转中心连线的夹角都相等（$\\angle ACA\' = \\angle BCB\' = \\text{旋转角}$），绝不可能一对夹 $90^\\circ$、另一对夹 $180^\\circ$。',
    explanation:
      '① 核查第一步与第二步：在 $\\text{Rt}\\triangle ABC$ 中 $AB = 10$，旋转全等得 $A\'B\' = 10, CA\' = 6, CB\' = 8$；因点 $A\'$ 在边 $CB$ 上，$BA\' = 8 - 6 = 2$，旋转角 $\\angle ACA\' = 90^\\circ$，前两步均正确。\n② 定位第三步错误：点 $B$ 与 $B\'$ 是对应点，由旋转性质知 $\\angle BCB\'$ 必须等于旋转角 $90^\\circ$，而三点共线意味着夹角为 $180^\\circ$！（实际上，由于 $CA$ 转向 $CB$，故 $CB$ 转向 $CA$ 的反向延长线，真正共线的是点 $A, C, B\'$，即 $\\angle ACB\' = 90^\\circ + 90^\\circ = 180^\\circ$）。\n③ 正确计算 $BB\'$：在 $\\triangle BCB\'$ 中，$CB = CB\' = 8$ 且 $\\angle BCB\' = 90^\\circ$，由勾股定理得 $BB\' = \\sqrt{8^2 + 8^2} = 8\\sqrt{2}$。\n④ 订正周长：$\\triangle BB\'A\'$ 的周长为 $8\\sqrt{2} + 2 + 10 = 12 + 8\\sqrt{2}$，故选 B。',
    pitfall_summary:
      '画草图不准时，极易把“非对应点 $A, C, B\'$ 共线”张冠李戴成“对应点 $B, C, B\'$ 共线”；只要牢记 $\\angle BCB\' = \\alpha = 90^\\circ$，一眼就能识破错误。',
    core_understanding:
      '旋转是刚体运动，图形上从旋转中心发出的所有射线都以完全相同的方向转过完全相同的角度，不存在某条射线转 $90^\\circ$ 而另一条射线转 $180^\\circ$ 的情况。',
    extension_tip:
      '变式追问：在本题旋转后的图形中，求 $\\triangle BB\'A\'$ 的面积是多少？（答案：以 $BA\' = 2$ 为底，点 $B\'$ 到直线 $CB$ 的垂线段长即 $CB\' = 8$，故面积为 $\\frac{1}{2} \\times 2 \\times 8 = 8$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'step1 AB=A\'B\'=10正确，step2 BA\'=8-6=2正确，step3误认B,C,B\'共线，实为∠BCB\'=90°，BB\'=8√2，周长12+8√2',
    },
    verify: V,
  },

  // ==================== Topic 2: geo.incircle-regular-polygon ====================
  {
    id: 'q.geo.incircle-regular-polygon.1',
    topic_id: 'geo.incircle-regular-polygon',
    role: 'primary',
    question_type: 'numeric_or_fraction',
    prompt:
      '一块直角三角形木板 $\\text{Rt}\\triangle ABC$ 中，$\\angle C = 90^\\circ$，已知两条直角边的长分别为 $AC = 8\\text{ cm}$、$BC = 15\\text{ cm}$。现要在这块木板内部锯出一个面积最大的圆形木片（即 $\\text{Rt}\\triangle ABC$ 的内切圆），求这个内切圆的半径 $r$ 是多少厘米？',
    correct_value: '3',
    unit: 'cm',
    input_hint: '直接填写整数或最简分数',
    solving_tip:
      '面积最大的内部圆就是三角形的内切圆！先用勾股定理求出斜边 $AB$，再直接代入直角三角形内切圆半径公式 $r = \\frac{a + b - c}{2}$ 求解。',
    explanation:
      '① 求斜边长：在 $\\text{Rt}\\triangle ABC$ 中，$\\angle C = 90^\\circ$，$AC = 8\\text{ cm}$，$BC = 15\\text{ cm}$，由勾股定理得斜边 $AB = \\sqrt{AC^2 + BC^2} = \\sqrt{8^2 + 15^2} = \\sqrt{289} = 17\\text{ cm}$。\n② 代入直角三角形内切圆半径公式：$r = \\frac{AC + BC - AB}{2} = \\frac{8 + 15 - 17}{2} = \\frac{6}{2} = 3\\text{ cm}$。\n③ 用面积法交叉验算：直角三角形面积 $S = \\frac{1}{2} \\times 8 \\times 15 = 60\\text{ cm}^2$，周长 $C = 8 + 15 + 17 = 40\\text{ cm}$；代入 $S = \\frac{1}{2}Cr$ 得 $60 = \\frac{1}{2} \\times 40 \\times r = 20r$，同样解得 $r = 3\\text{ cm}$。',
    pitfall_summary:
      '常见错误一是公式漏除以 $2$，直接算成 $8 + 15 - 17 = 6\\text{ cm}$；错误二是混淆了内切圆半径与外接圆半径（外接圆半径为斜边一半 $\\frac{17}{2} = 8.5\\text{ cm}$）。',
    core_understanding:
      '直角三角形中，内心与直角边上的两个切点及直角顶点构成边长为 $r$ 的正方形，其余两对切线长之和恰好拼成斜边 $c$，故两直角边之和减去斜边恒等于 $2r$。',
    extension_tip:
      '变式追问：对于这个三边长为 $8\\text{ cm}, 15\\text{ cm}, 17\\text{ cm}$ 的直角三角形，它的外接圆半径 $R$ 与内切圆半径 $r$ 之和 $R + r$ 等于多少？（答案：$R = \\frac{17}{2} = 8.5\\text{ cm}$，$R + r = 8.5 + 3 = 11.5\\text{ cm}$，恰等于两直角边之和的一半 $\\frac{8 + 15}{2}$！）',
    math_check: {
      kind: 'rational_eval',
      expression: '(8 + 15 - 17) / 2',
      expected: '3',
    },
    verify: V,
  },
  {
    id: 'q.geo.incircle-regular-polygon.2',
    topic_id: 'geo.incircle-regular-polygon',
    role: 'confirm',
    question_type: 'choice',
    prompt:
      '从 $\\odot O$ 外一点 $P$ 引圆的两条切线 $PA, PB$，切点分别为 $A, B$。已知 $\\odot O$ 的半径 $OA = 5\\text{ cm}$，点 $P$ 到圆心 $O$ 的距离 $OP = 13\\text{ cm}$。若在劣弧 $AB$ 上任取一点 $M$，过点 $M$ 作 $\\odot O$ 的第三条切线，分别交线段 $PA, PB$ 于点 $C, D$，则 $\\triangle PCD$ 的周长为（　　）',
    options: [
      {
        key: 'A',
        label: '$12\\text{ cm}$',
        math_value: '12',
        misconception: '只算出了一条切线长 $PA = 12\\text{ cm}$，在折叠转化 $\\triangle PCD$ 周长时漏加了另一侧对称的切线长 $PB$',
      },
      {
        key: 'B',
        label: '$24\\text{ cm}$',
        math_value: '24',
      },
      {
        key: 'C',
        label: '$26\\text{ cm}$',
        math_value: '26',
        misconception: '误把点 $P$ 到圆心的连心线段 $OP = 13\\text{ cm}$ 当作切线长 $PA$，直接用 $2 \\times 13 = 26\\text{ cm}$ 计算周长',
      },
      {
        key: 'D',
        label: '$17\\text{ cm}$',
        math_value: '17',
        misconception: '没有利用切线垂直于过切点的半径列勾股定理，误将半径 $5\\text{ cm}$ 与切线长 $12\\text{ cm}$ 直接相加',
      },
    ],
    correct_option: 'B',
    solving_tip:
      '先连结 $OA$ 用切线性质和勾股定理求出切线长 $PA = PB$；再把第三条切线 $CD$ 在切点 $M$ 处拆成 $CM + DM$，用切线长定理分别折回到 $CA$ 和 $DB$ 上。',
    explanation:
      '① 求切线长 $PA, PB$：因为 $PA$ 切 $\\odot O$ 于点 $A$，所以 $OA \\perp PA$，$\\angle OAP = 90^\\circ$。在 $\\text{Rt}\\triangle OAP$ 中，$OA = 5\\text{ cm}$，斜边 $OP = 13\\text{ cm}$，由勾股定理得 $PA = \\sqrt{OP^2 - OA^2} = \\sqrt{13^2 - 5^2} = 12\\text{ cm}$。由切线长定理知 $PB = PA = 12\\text{ cm}$。\n② 拆解第三条切线：因为 $CD$ 切 $\\odot O$ 于点 $M$，所以点 $C$ 引出的两条切线长相等（$CM = CA$），点 $D$ 引出的两条切线长也相等（$DM = DB$）。\n③ 转化 $\\triangle PCD$ 的周长：$C_{\\triangle PCD} = PC + CD + PD = PC + (CM + DM) + PD = (PC + CA) + (PD + DB) = PA + PB$。\n④ 代入数值：$C_{\\triangle PCD} = 12 + 12 = 24\\text{ cm}$，与切点 $M$ 在劣弧 $AB$ 上的具体位置无关，故选 B。',
    pitfall_summary:
      '不少同学看到“点 $M$ 是任取的动点”就误以为条件不足，或强行取中点硬算 $CD$ 的长；实际上无论点 $M$ 怎么滑动，$\\triangle PCD$ 的周长恒为定值 $2PA$。',
    core_understanding:
      '切线长定理的精髓在于“折线拉直”——把横截切线段 $CD$ 从切点 $M$ 剪开，左右两半分别外翻贴合到 $CA$ 和 $DB$ 上，三角形周长瞬间化归为两条母切线长之和。',
    extension_tip:
      '变式追问（换一组数据，和本题的 $5\\text{ cm}$、$13\\text{ cm}$ 无关）：若从圆外另一点 $P$ 引出的两条切线夹角 $\\angle APB = 50^\\circ$，同样作第三条切线交 $PA, PB$ 于点 $C, D$，连结 $OC, OD$，你能求出圆心处张角 $\\angle COD$ 的度数吗？（答案：$\\angle AOB = 130^\\circ$，由连心线平分对应切点圆心角得 $\\angle COD = \\frac{1}{2}\\angle AOB = 65^\\circ$，也是与 $M$ 位置无关的定值！）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'OA⊥PA，PA=PB=√(13²-5²)=12cm，由切线长定理CM=CA、DM=DB，△PCD周长=PA+PB=24cm',
    },
    verify: V,
  },
  {
    id: 'q.geo.incircle-regular-polygon.3',
    topic_id: 'geo.incircle-regular-polygon',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '在 $\\triangle ABC$ 中，已知 $\\angle A = 64^\\circ$。若点 $I$ 是 $\\triangle ABC$ 的**内心**（即三角形内切圆的圆心），连结 $IB, IC$，则 $\\angle BIC$ 的度数为（　　）',
    options: [
      {
        key: 'A',
        label: '$128^\\circ$',
        math_value: '128',
        misconception: '把“内心”误当成了外接圆圆心“外心”，错用了同弧所对圆心角等于圆周角 $2$ 倍（$2 \\times 64^\\circ = 128^\\circ$）计算',
      },
      {
        key: 'B',
        label: '$116^\\circ$',
        math_value: '116',
        misconception: '误以为内心张角 $\\angle BIC$ 与顶角 $\\angle A$ 互补，直接用 $180^\\circ - 64^\\circ = 116^\\circ$ 求解',
      },
      {
        key: 'C',
        label: '$58^\\circ$',
        math_value: '58',
        misconception: '只求出了两底角一半之和 $\\angle IBC + \\angle ICB = 58^\\circ$，忘了在 $\\triangle BIC$ 中用 $180^\\circ$ 减去它',
      },
      {
        key: 'D',
        label: '$122^\\circ$',
        math_value: '122',
      },
    ],
    correct_option: 'D',
    solving_tip:
      '看清“内心”二字立刻翻译为“三条角平分线的交点”！先算 $\\angle ABC + \\angle ACB$ 的总和，折半得到 $\\angle IBC + \\angle ICB$，再用三角形内角和求 $\\angle BIC$。',
    explanation:
      '① 求两底角之和：在 $\\triangle ABC$ 中，由三角形内角和定理及 $\\angle A = 64^\\circ$，得 $\\angle ABC + \\angle ACB = 180^\\circ - 64^\\circ = 116^\\circ$。\n② 利用内心性质折半：因为点 $I$ 是 $\\triangle ABC$ 的内心，所以 $IB$ 平分 $\\angle ABC$、$IC$ 平分 $\\angle ACB$，故 $\\angle IBC + \\angle ICB = \\frac{1}{2}(\\angle ABC + \\angle ACB) = \\frac{1}{2} \\times 116^\\circ = 58^\\circ$。\n③ 在 $\\triangle BIC$ 中求张角：$\\angle BIC = 180^\\circ - (\\angle IBC + \\angle ICB) = 180^\\circ - 58^\\circ = 122^\\circ$。\n④ 用内心张角公式验算：$\\angle BIC = 90^\\circ + \\frac{1}{2}\\angle A = 90^\\circ + \\frac{1}{2} \\times 64^\\circ = 122^\\circ$，结果完全一致，故选 D。',
    pitfall_summary:
      '这是几何考试中区分度极高的一道易混题：若点 $O$ 是锐角 $\\triangle ABC$ 的**外心**，$\\angle BOC = 2\\angle A = 128^\\circ$；若点 $I$ 是**内心**，$\\angle BIC = 90^\\circ + \\frac{1}{2}\\angle A = 122^\\circ$，一字之差公式完全不同。',
    core_understanding:
      '即使忘记公式 $\\angle BIC = 90^\\circ + \\frac{1}{2}\\angle A$，只要记住“内心是角平分线交点”，把 $\\angle ABC + \\angle ACB$ 整体打包除以 $2$，十秒钟就能现推出来且绝不记混。',
    extension_tip:
      '变式追问：如果已知点 $I$ 是 $\\triangle ABC$ 的内心，且测得 $\\angle BIC = 135^\\circ$，你能反推出 $\\angle A$ 是多少度、$\\triangle ABC$ 是什么三角形吗？（答案：由 $90^\\circ + \\frac{1}{2}\\angle A = 135^\\circ$ 得 $\\angle A = 90^\\circ$，是以 $\\angle A$ 为直角的直角三角形）',
    math_check: {
      kind: 'rational_eval',
      expression: '90 + 64 / 2',
      expected: '122',
    },
    verify: V,
  },
  {
    id: 'q.geo.incircle-regular-polygon.4',
    topic_id: 'geo.incircle-regular-polygon',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '已知圆内接正六边形 $ABCDEF$ 的外接圆半径 $R = 4\\text{ cm}$，则这个正六边形的面积为 ______ $\\text{cm}^2$（结果保留根号，写作形如 `12√3` 的最简根式）。',
    accepted_answers: ['24√3', '24*√3'],
    placeholder: '请填写最简根式，如 12√3',
    misconception_hint: '正六边形可分割为 6 个边长等于外接圆半径 R = 4 cm 的全等等边三角形！每个小等边三角形的底为 4 cm、高（边心距）为 2√3 cm。',
    solving_tip:
      '连结圆心与正六边形的六个顶点，利用中心角 $60^\\circ$ 把正六边形拆成 $6$ 个边长为 $R = 4\\text{ cm}$ 的等边三角形，先求一个等边三角形的高（边心距）和面积再乘 $6$。',
    explanation:
      '① 拆分图形定边长：设外接圆圆心为 $O$，连结 $OA, OB$，正六边形的中心角 $\\angle AOB = \\frac{360^\\circ}{6} = 60^\\circ$。因为 $OA = OB = R = 4\\text{ cm}$，所以 $\\triangle OAB$ 是等边三角形，正六边形的边长 $AB = R = 4\\text{ cm}$。\n② 求边心距 $r$（即 $\\triangle OAB$ 的高）：过点 $O$ 作 $OM \\perp AB$ 于点 $M$，则半边长 $AM = 2\\text{ cm}$，在 $\\text{Rt}\\triangle OAM$ 中由勾股定理得边心距 $r = OM = \\sqrt{4^2 - 2^2} = \\sqrt{12} = 2\\sqrt{3}\\text{ cm}$。\n③ 计算正六边形总面积：一个等边三角形的面积 $S_{\\triangle OAB} = \\frac{1}{2} \\times 4 \\times 2\\sqrt{3} = 4\\sqrt{3}\\text{ cm}^2$，故正六边形面积 $S = 6 \\times 4\\sqrt{3} = 24\\sqrt{3}\\text{ cm}^2$。',
    pitfall_summary:
      '常见失误一是只算了一个小等边三角形的面积 $4\\sqrt{3}$ 忘了乘 $6$；失误二是求 $\\triangle OAB$ 面积时漏乘 $\\frac{1}{2}$，错算成 $6 \\times 4 \\times 2\\sqrt{3} = 48\\sqrt{3}$。',
    core_understanding:
      '正 $n$ 边形的面积都可以用统一公式 $S = \\frac{1}{2} C r$（周长 $C$ 乘边心距 $r$ 的一半）计算，类比圆的面积公式 $S = \\frac{1}{2} (2\\pi R) R = \\pi R^2$，形式高度统一。',
    extension_tip:
      '变式追问：在同一个半径 $R = 4\\text{ cm}$ 的圆中，它的内接正方形的面积是多少？（答案：正方形两条对角线即为两条互相垂直的直径，长均为 $8\\text{ cm}$，面积为 $\\frac{1}{2} \\times 8 \\times 8 = 32\\text{ cm}^2$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'R=4正六边形边长a=4，边心距r=√(4²-2²)=2√3，总面积S=6×(½×4×2√3)=24√3',
    },
    verify: V,
  },
  {
    id: 'q.geo.incircle-regular-polygon.5',
    topic_id: 'geo.incircle-regular-polygon',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】小航在复习三角形的内切圆时写道：“三角形的内心是三角形内切圆的圆心，它是三角形三条角平分线的交点，因此三角形的内心到三角形三个顶点的距离一定都相等。” 请判断小航的说法是否正确。',
    correct_boolean: false,
    misconception_hint: '角平分线上的点到角“两边”的距离相等！因此内心是到三角形“三条边”的距离相等；到“三个顶点”距离相等的是外心（三边垂直平分线的交点）。',
    solving_tip:
      '顺着生成轨迹去检验等距对象：角平分线的性质是“到角两边的距离相等”，垂直平分线的性质才是“到线段两端点（顶点）的距离相等”。',
    explanation:
      '① 核验前半句：三角形的内心确系三角形内切圆的圆心，也是三角形三条内角平分线的交点，前半句表述正确。\n② 核验后半句：根据角平分线的性质定理，角平分线上的点到角两边的垂线段距离相等，因此三条角平分线的交点（内心）到三角形**三条边**的距离相等（都等于内切圆半径 $r$），而不是到三个顶点的距离相等！\n③ 举反例印证：在三边为 $3, 4, 5$ 的直角三角形中，内切圆半径 $r = 1$，内心到直角顶点的距离为 $\\sqrt{1^2 + 1^2} = \\sqrt{2}$，到另两顶点的距离分别为 $\\sqrt{1^2 + 2^2} = \\sqrt{5}$ 和 $\\sqrt{1^2 + 3^2} = \\sqrt{10}$，三者互不相等。故小航的说法错误。',
    pitfall_summary:
      '“内心对三边等距、外心对三顶点等距”是圆与三角形概念判断题的高频设伏点，不少同学前半句背对了“角平分线交点”，后半句却顺嘴接上了“到三顶点距离相等”。',
    core_understanding:
      '看“圆贴着谁”就能一眼分清：内切圆贴着三角形的**三条边**，所以圆心（内心）到三边距离等于半径；外接圆穿过三角形的**三个顶点**，所以圆心（外心）到三顶点距离等于半径。',
    extension_tip:
      '变式追问：有没有哪一种特殊的三角形，它的内心到三个顶点的距离真的都相等？（答案：等边三角形！由“三线合一”知等边三角形的内心与外心重合，此时既到三边等距，也到三顶点等距）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '内心为三条角平分线交点，到三边距离相等而非到三顶点距离相等（3-4-5直角三角形内心到三顶点距离为√2,√5,√10不等），命题为假',
    },
    verify: V,
  },
  {
    id: 'q.geo.incircle-regular-polygon.6',
    topic_id: 'geo.incircle-regular-polygon',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '关于切线长定理、三角形内切圆以及正多边形与圆的性质，下列说法中**完全正确**的有（　　）（多选）',
    options: [
      {
        key: 'A',
        label: '从圆外一点 $P$ 引 $\\odot O$ 的两条切线 $PA, PB$（$A, B$ 为切点），连结 $OP, AB$，则直线 $OP$ 一定垂直平分弦 $AB$',
      },
      {
        key: 'B',
        label: '任何一个正多边形都有唯一一个外接圆和唯一一个内切圆，并且这两个圆是同心圆',
      },
      {
        key: 'C',
        label: '各边都相等的圆内接多边形一定是正多边形；同理，各角都相等的圆内接多边形也一定是正多边形',
        misconception: '后半句不成立！例如长与宽不相等的矩形可以内接于圆，它的四个内角都等于 $90^\\circ$（各角都相等），但它不是正方形',
      },
      {
        key: 'D',
        label: '在同一个圆中，其内接正方形的中心角为 $90^\\circ$，内接正三角形的边心距等于该圆半径的 $\\frac{1}{2}$',
      },
    ],
    correct_options: ['A', 'B', 'D'],
    misconception_hint: '警惕选项 C 的后半句：画一个圆内接非正方形的矩形（长方形），它的四个角都是 90°，立刻就能推翻“各角相等的圆内接多边形必是正多边形”！',
    solving_tip:
      '用垂直平分线逆定理检验 A，用正多边形同心圆性质检验 B，用“圆内接矩形”特例检验 C，用特征直角三角形特殊角检验 D。',
    explanation:
      '① 检验 A：由切线长定理知 $PA = PB$，又圆的半径 $OA = OB$，点 $P$ 和点 $O$ 到线段 $AB$ 两端点的距离分别相等，故直线 $OP$ 是线段 $AB$ 的垂直平分线，A 正确。\n② 检验 B：任意正多边形的各顶点到中心的距离都相等（外接圆半径 $R$），中心到各边的垂线段长也都相等（边心距即内切圆半径 $r$），故外接圆与内切圆唯一且同心，B 正确。\n③ 检验 C：前半句“圆内接等边多边形必为正多边形”成立（等弦对等弧进而各内角所对弧相等）；但后半句不成立——反例：长 $8$、宽 $6$ 的矩形内接于半径为 $5$ 的圆，四个角均为 $90^\\circ$，却不是正方形，故 C 错误。\n④ 检验 D：圆内接正方形中心角为 $\\frac{360^\\circ}{4} = 90^\\circ$；圆内接正三角形中心角为 $120^\\circ$，特征直角三角形中半中心角为 $60^\\circ$、另一锐角为 $30^\\circ$，含 $30^\\circ$ 角的直角三角形中 $30^\\circ$ 角所对直角边等于斜边一半，故边心距 $r = \\frac{1}{2}R$，D 正确。综上选 A、B、D。',
    pitfall_summary:
      '选项 C 是正多边形概念题的经典易错点：正多边形要求“各边相等”且“各角相等”同时满足，在圆内接条件下“各边相等”能推出“各角相等”，反之当边数为偶数时“各角相等”推不出“各边相等”。',
    core_understanding:
      '几何概念辨析不能凭“对称语感”想当然觉得逆命题或对偶句也成立，常备“长方形、菱形、等腰梯形”这三个反例能快速验证多边形命题的真假。',
    extension_tip:
      '变式追问：在选项 D 的同一个圆（半径为 $R$）中，它的内接正三角形的边长与内接正六边形的边长之比是多少？（答案：正三角形边长为 $\\sqrt{3}R$，正六边形边长为 $R$，两者之比为 $\\sqrt{3}:1$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'A由PA=PB及OA=OB得OP垂直平分AB正确；B正多边形外接圆与内切圆同心正确；C反例圆内接非正方形矩形错误；D正方形中心角90°且正三角形边心距R/2正确',
    },
    verify: V,
  },
  {
    id: 'q.geo.incircle-regular-polygon.7',
    topic_id: 'geo.incircle-regular-polygon',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '已知在 $\\text{Rt}\\triangle ABC$ 中，$\\angle C = 90^\\circ$，$BC = a$，$AC = b$，$AB = c$，$\\odot I$ 是 $\\text{Rt}\\triangle ABC$ 的内切圆（半径为 $r$），分别切 $BC, AC, AB$ 于点 $D, E, F$。求证：$r = \\frac{a + b - c}{2}$。请将下列打乱的证明步骤按严谨的因果顺序排列：',
    items: [
      {
        id: 's1',
        label: '由切线长定理及已证的 $CD = CE = r$，可得斜边两侧的切线长分别为 $AF = AE = b - r$，$BF = BD = a - r$。',
      },
      {
        id: 's2',
        label: '连结 $ID, IE, IF$，由圆的切线性质定理得 $ID \\perp BC$，$IE \\perp AC$，$IF \\perp AB$，且半径 $ID = IE = IF = r$。',
      },
      {
        id: 's3',
        label: '因为切点 $F$ 在斜边 $AB$ 上，由 $AB = AF + BF$ 得 $c = (b - r) + (a - r) = a + b - 2r$，移项整理即得 $r = \\frac{a + b - c}{2}$。',
      },
      {
        id: 's4',
        label: '在四边形 $CEID$ 中，因 $\\angle C = \\angle IDC = \\angle IEC = 90^\\circ$ 且邻边 $ID = IE = r$，故四边形 $CEID$ 是正方形，从而 $CD = CE = r$。',
      },
    ],
    correct_order: ['s2', 's4', 's1', 's3'],
    misconception_hint: '不能一上来就直接默认 CD = CE = r！必须先连半径得垂直（s2），再结合 ∠C = 90° 证明四边形 CEID 是正方形（s4），才能推出 CD = CE = r。',
    solving_tip:
      '回忆教材推导脉络：“连切点半径得三个直角 $\\to$ 证直角顶点处小四边形为正方形 $\\to$ 用切线长定理表示 $AF, BF \\to$ 拼成斜边 $c$ 解出 $r$”。',
    explanation:
      '① 第一步排 `s2`：见切点先连内心与三个切点的半径 $ID, IE, IF$，由切线的性质定理得出三个垂直关系及 $ID = IE = IF = r$，为后续判定特殊四边形准备条件。\n② 第二步排 `s4`：结合已知直角 $\\angle C = 90^\\circ$ 与刚得出的 $\\angle IDC = \\angle IEC = 90^\\circ$，先定矩形，再由邻边相等 $ID = IE = r$ 证得四边形 $CEID$ 是正方形，拿到核心等量 $CD = CE = r$。\n③ 第三步排 `s1`：有了 $CD = CE = r$，才能用整条直角边减去 $r$ 并结合切线长定理得出 $AF = AE = b - r$、$BF = BD = a - r$。\n④ 第四步排 `s3`：将 $AF$ 与 $BF$ 相加等于斜边 $AB = c$，列出 $c = a + b - 2r$，解出公式 $r = \\frac{a + b - c}{2}$。',
    pitfall_summary:
      '许多同学只死记结论公式却忽略了 `s4` 需要 $\\angle C = 90^\\circ$ 才能证出正方形 $CEID$——这正是为什么非直角三角形中 $CD \\ne r$、不能用该公式的根本原因！',
    core_understanding:
      '亲手理顺这四步推导，不仅记牢了直角三角形内切圆半径公式，更清楚理解了该公式的适用边界（必须有 $90^\\circ$ 内角才能围出边长为 $r$ 的正方形）。',
    extension_tip:
      '变式追问：如果不用切线长定理，改用面积法 $S = \\frac{1}{2}(a + b + c)r = \\frac{1}{2}ab$，如何化简出同一个公式？（答案：两边乘 $2$ 后分子分母同乘 $(a + b - c)$，利用勾股定理 $(a+b)^2 - c^2 = a^2 + 2ab + b^2 - (a^2 + b^2) = 2ab$ 约去 $ab$ 即得 $r = \\frac{a + b - c}{2}$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '连半径得垂直(s2)=>三个直角加邻边相等证CEID为正方形得CD=CE=r(s4)=>切线长AF=b-r、BF=a-r(s1)=>c=AF+BF=a+b-2r解出r(s3)',
    },
    verify: V,
  },
  {
    id: 'q.geo.incircle-regular-polygon.8',
    topic_id: 'geo.incircle-regular-polygon',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '已知 $\\odot O$ 的半径 $R = 6\\text{ cm}$，请将左侧四个与该圆内接正多边形相关的几何量，与右侧对应的准确数值进行一对一配对（右侧含 $1$ 个易错干扰项）：',
    left_items: [
      { id: 'L1', label: '半径 $R = 6\\text{ cm}$ 的圆内接正三角形的边心距 $r_3$' },
      { id: 'L2', label: '半径 $R = 6\\text{ cm}$ 的圆内接正方形的边长 $a_4$' },
      { id: 'L3', label: '半径 $R = 6\\text{ cm}$ 的圆内接正六边形的周长 $C_6$' },
      { id: 'L4', label: '半径 $R = 6\\text{ cm}$ 的圆内接正三角形的边长 $a_3$' },
    ],
    right_options: [
      { id: 'R1', label: '$6\\sqrt{2}\\text{ cm}$' },
      { id: 'R2', label: '$3\\sqrt{3}\\text{ cm}$' },
      { id: 'R3', label: '$6\\sqrt{3}\\text{ cm}$' },
      { id: 'R4', label: '$3\\text{ cm}$' },
      { id: 'R5', label: '$36\\text{ cm}$' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R4' },
      { left_id: 'L2', right_id: 'R1' },
      { left_id: 'L3', right_id: 'R5' },
      { left_id: 'L4', right_id: 'R3' },
    ],
    misconception_hint: '右侧 3√3 cm 是圆内接正三角形的“半边长”（或正六边形的边心距）干扰项！求正三角形整条边长最后必须乘 2 得 6√3 cm。',
    solving_tip:
      '统一画出“外接圆半径 $R = 6$、边心距 $r$、半边长 $\\frac{a}{2}$”特征直角三角形：正三角形锐角 $60^\\circ$，正方形锐角 $45^\\circ$，正六边形锐角 $30^\\circ$。',
    explanation:
      '① 算 `L1`：圆内接正三角形中心角为 $120^\\circ$，特征直角三角形中半中心角为 $60^\\circ$（另一锐角 $30^\\circ$ 对着边心距 $r_3$），故 $r_3 = \\frac{1}{2}R = 3\\text{ cm}$，`L1` 配 `R4`。\n② 算 `L2`：圆内接正方形中心角为 $90^\\circ$，两条半径 $R = 6\\text{ cm}$ 与正方形一边构成等腰直角三角形，故边长 $a_4 = \\sqrt{2}R = 6\\sqrt{2}\\text{ cm}$，`L2` 配 `R1`。\n③ 算 `L3`：圆内接正六边形边长等于外接圆半径 $a_6 = R = 6\\text{ cm}$，故周长 $C_6 = 6 \\times 6 = 36\\text{ cm}$，`L3` 配 `R5`。\n④ 算 `L4`：在 `L1` 的直角三角形中，正三角形半边长为 $\\sqrt{6^2 - 3^2} = 3\\sqrt{3}\\text{ cm}$（`R2` 是未乘 $2$ 的半边长干扰项），整条边长 $a_3 = 2 \\times 3\\sqrt{3} = 6\\sqrt{3}\\text{ cm}$，`L4` 配 `R3`。',
    pitfall_summary:
      '求正多边形边长时最容易把特征直角三角形中算出的半边长 $3\\sqrt{3}\\text{ cm}$ 直接当作最终边长，务必像垂径定理求弦长一样在最后一步乘 $2$。',
    core_understanding:
      '同圆（外接圆半径均为 $R$）内接正三角形、正方形、正六边形的边长依次为 $\\sqrt{3}R$、$\\sqrt{2}R$、$1R$（随边数增加单调递减），而边心距依次为 $\\frac{1}{2}R$、$\\frac{\\sqrt{2}}{2}R$、$\\frac{\\sqrt{3}}{2}R$（随边数增加单调递增趋近于 $R$）。',
    extension_tip:
      '变式追问：如果一个正三角形的**内切圆**半径（即边心距）为 $2\\text{ cm}$，那么它的**外接圆**半径和边长分别是多少？（答案：由 $r = \\frac{1}{2}R$ 得外接圆半径 $R = 4\\text{ cm}$，边长为 $4\\sqrt{3}\\text{ cm}$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'R=6时：正三角形边心距r3=R/2=3(R4)，正方形边长a4=√2R=6√2(R1)，正六边形周长C6=6R=36(R5)，正三角形边长a3=√3R=6√3(R3)',
    },
    verify: V,
  },
  {
    id: 'q.geo.incircle-regular-polygon.9',
    topic_id: 'geo.incircle-regular-polygon',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】在等腰 $\\triangle ABC$ 中，已知两腰 $AB = AC = 10\\text{ cm}$，底边 $BC = 12\\text{ cm}$，$\\odot I$ 是 $\\triangle ABC$ 的内切圆，分别切 $AB, BC, AC$ 于点 $F, D, E$。求切线长 $AF$ 的长、内切圆 $\\odot I$ 的半径 $r$ 及内切圆面积 $S_{\\odot I}$（保留 $\\pi$）。某同学的解题步骤如下，请找出**最早出错**的一步并选出正确订正：',
    steps: [
      {
        id: 'step1',
        label: '第一步：设 $AF = AE = x$，$BF = BD = y$，$CD = CE = z$，由切线长定理及周长 $10 + 12 + 10 = 32\\text{ cm}$ 得 $x + y + z = 16\\text{ cm}$，故 $AF = 16 - BC = 4\\text{ cm}$，$BD = CD = 6\\text{ cm}$。',
      },
      {
        id: 'step2',
        label: '第二步：连结 $AD$，由等腰对称性知 $AD \\perp BC$，在 $\\text{Rt}\\triangle ABD$ 中由勾股定理得高 $AD = \\sqrt{10^2 - 6^2} = 8\\text{ cm}$，故 $S_{\\triangle ABC} = \\frac{1}{2} \\times 12 \\times 8 = 48\\text{ cm}^2$。',
      },
      {
        id: 'step3',
        label: '第三步：求内切圆半径 $r$ 时，代入公式 $r = \\frac{AB + AC - BC}{2} = \\frac{10 + 10 - 12}{2} = 4\\text{ cm}$。',
      },
      {
        id: 'step4',
        label: '第四步：由此求得内切圆 $\\odot I$ 的面积为 $S_{\\odot I} = \\pi r^2 = 16\\pi\\text{ cm}^2$。',
      },
    ],
    error_step_id: 'step3',
    correction_options: [
      {
        key: 'A',
        label: '第三步代错了被减边，应取 $r = \\frac{10 + 12 - 10}{2} = 6\\text{ cm}$（进而内切圆面积为 $36\\pi\\text{ cm}^2$）',
        misconception: '仍然把直角三角形专用公式套用在非直角三角形上，且求出的半径 $6\\text{ cm}$ 对应的直径 $12\\text{ cm}$ 已超过三角形的高 $8\\text{ cm}$',
      },
      {
        key: 'B',
        label: '第三步应用面积公式 $48 = (10 + 12 + 10)r$，解得 $r = \\frac{3}{2}\\text{ cm}$（进而内切圆面积为 $\\frac{9}{4}\\pi\\text{ cm}^2$）',
        misconception: '使用一般三角形面积与内切圆半径公式 $S = \\frac{1}{2}(a + b + c)r$ 时漏掉了系数 $\\frac{1}{2}$，导致半径算小了一半',
      },
      {
        key: 'C',
        label: '第三步公式 $r = \\frac{a + b - c}{2}$ 仅适用于直角三角形；对非直角三角形应由面积法 $S = \\frac{1}{2}(AB + BC + AC)r$，即 $48 = \\frac{1}{2} \\times 32r$ 解得 $r = 3\\text{ cm}$（进而内切圆面积为 $9\\pi\\text{ cm}^2$）',
      },
      {
        key: 'D',
        label: '第一步最早出错，内切圆切点平分各边，故切线长 $AF$ 应等于 $\\frac{1}{2}AB = 5\\text{ cm}$',
        misconception: '内切圆切点并不平分一般边，只有等腰三角形底边上的切点才恰为底边中点，两腰被切点分成 $4\\text{ cm}$ 和 $6\\text{ cm}$ 两段',
      },
    ],
    correct_option: 'C',
    misconception_hint: '在 10, 10, 12 的等腰三角形中，10² + 10² ≠ 12²，顶角 ∠BAC 不是 90°！四边形 AEIF 不是正方形，因此切线长 AF = 4 cm 绝不等于内切圆半径 r！',
    solving_tip:
      '看到 $r = \\frac{a + b - c}{2}$ 必须第一时间做“勾股验直角”：先看三边是否满足 $a^2 + b^2 = c^2$，凡不是直角三角形，一律改走面积法 $S = \\frac{1}{2}(a + b + c)r$。',
    explanation:
      '① 核查第一步：设三对相等切线长为 $x, y, z$，半周长 $x + y + z = \\frac{10 + 12 + 10}{2} = 16\\text{ cm}$，故 $AF = x = 16 - (y + z) = 16 - BC = 4\\text{ cm}$，同理 $BD = CD = 6\\text{ cm}$，第一步完全正确。\n② 核查第二步：底边高 $AD = \\sqrt{10^2 - 6^2} = 8\\text{ cm}$，三角形面积 $S = \\frac{1}{2} \\times 12 \\times 8 = 48\\text{ cm}^2$，第二步完全正确。\n③ 定位第三步错误：在 $\\triangle ABC$ 中，$10^2 + 10^2 = 200 \\ne 144 = 12^2$，$\\angle BAC \\ne 90^\\circ$，因此四边形 $AEIF$ 只是有一对对角为直角的筝形而非正方形，$r \\ne AF$，绝不能套用直角三角形专用公式 $r = \\frac{a + b - c}{2}$！正确解法是代入一般三角形面积公式 $S = \\frac{1}{2}(AB + BC + AC)r$，即 $48 = \\frac{1}{2} \\times 32r = 16r$，解得 $r = 3\\text{ cm}$。\n④ 订正第四步：内切圆面积应为 $S_{\\odot I} = \\pi \\times 3^2 = 9\\pi\\text{ cm}^2$，故选 C。',
    pitfall_summary:
      '这里有一个极具迷惑性的巧合：任何三角形中某顶点处的切线长都等于 $\\frac{b + c - a}{2}$（本题 $AF = \\frac{10 + 10 - 12}{2} = 4\\text{ cm}$），但只有当该顶角为 $90^\\circ$ 时，这段切线长才恰好等于内切圆半径 $r$！',
    core_understanding:
      '面积公式 $S = \\frac{1}{2}(a + b + c)r$ 对**任意三角形**（锐角、直角、钝角三角形）都普遍成立，连结内心与三个顶点把大三角形剖分成三个以 $r$ 为高的小三角形即可一眼看懂。',
    extension_tip:
      '变式追问：在本题等腰 $\\triangle ABC$ 中，你还能用相似三角形验证 $r = 3\\text{ cm}$ 吗？（答案：$\\text{Rt}\\triangle AFI \\sim \\text{Rt}\\triangle ADB$，故 $\\frac{IF}{BD} = \\frac{AF}{AD}$，即 $\\frac{r}{6} = \\frac{4}{8} = \\frac{1}{2}$，同样解得 $r = 3\\text{ cm}$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'step1 AF=16-12=4正确，step2高AD=8、面积S=48正确，step3误将直角三角形公式套用于10-10-12非直角三角形，由48=½×32r得r=3、面积9π',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'math-mid9-rot-circle-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
