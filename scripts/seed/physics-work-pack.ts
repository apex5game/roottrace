import type { SeedTopicPack } from './validate-slice.ts';
import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';

const V: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 物理教研扩充组（双人核验）',
  date: '2026-12-08',
};

const TOPICS: Topic[] = [
  {
    id: 'phy.work-power-mech',
    subject: 'physics',
    name: '功（W=Fs）与功率（P=W/t）',
    grade: 8,
    stage: '初中',
    module: 'phy_mechanics',
    standard:
      '理解力学中做功的两个必要因素（作用在物体上的力，以及物体在这个力的方向上移动的距离），能准确判定三种不做功情形；掌握功的计算公式 W = Fs 与机械功率公式 P = W/t = Fv，严格区分做功多少与做功快慢',
    curriculum_ref:
      '物理课标（2022）能量：结合实例，认识功的概念，知道做功的过程就是能量转化或转移的过程；结合实例，理解功率的概念，能用功率公式进行简单计算',
    mastery:
      '判定某力是否做功时紧扣“有力”且“在该力方向上有距离”（提重物水平走重力不做功 $W_G=0$、靠惯性滑行无推力做功 $W=0$、推而不动劳而无功 $W=0$）；计算 $W=Fs$ 时力与距离同体同向同过程且化为 $\\text{N}$ 与 $\\text{m}$；会用 $P=W/t$ 与匀速推导式 $P=Fv$ 求功率，分清功率表示做功快慢而非做功多少',
    study_guide: {
      concept_plain:
        "用力推石头却推不动，人会累，推力却没做功。要做功，物体得在这个力的方向上移动一段距离。功率 $P = \\frac{W}{t}$ 表示做功有多快，不是做了多少功。物体沿力的方向做匀速直线运动时，还能用 $P = Fv$ 算功率，速度 $v$ 要用 $\\text{m/s}$。",
      core_rules: [
        '先看有没有力 $F$，再看沿 $F$ 的方向有没有移动距离 $s$。推不动石头（$s=0$），球离脚后没有踢力（$F=0$），提水桶水平走时提力与运动方向垂直（$F \\perp s$）。这些力做的功都是 $0\\text{ J}$。',
        '力和运动方向相同时，$W = Fs$。竖直提升时克服重力做功 $W = Gh$，水平拉动时克服摩擦力做功 $W = fs$。把 $F$ 换成 $\\text{N}$、$s$ 换成 $\\text{m}$，功的单位就是焦耳 $\\text{J}$。',
        '已知功和时间，用 $P = \\frac{W}{t}$ 算平均功率。沿力的方向做匀速直线运动时，还可以用 $P = Fv$。速度 $v$ 要用 $\\text{m/s}$，题目给的是 $\\text{km/h}$ 就先除以 $3.6$。',
        '功 $W$ 表示做了多少功，功率 $P$ 表示做得多快（$1\\text{ W} = 1\\text{ J/s}$）。功率大的机器每秒做功多，但工作时间短，总功不一定多。',
      ],
      steps: [
        '先看题目问哪个力做的功。算重力做的功，看物体升降的高度 $h$。算推力或拉力做的功，看物体沿推拉方向移动的距离 $s$。',
        '先看物体动没动，再看这个力还在不在，方向是否与运动方向垂直。推石头没推动，球离手后没有推力，水平前进时重力竖直向下。这些力都不做功，$W = 0\\text{ J}$。',
        '先换好单位。质量按 $\\text{g} \\div 1000 \\rightarrow \\text{kg}$ 换算后再用 $G = mg$ 算重力。距离按 $\\text{cm} \\div 100 \\rightarrow \\text{m}$、时间按 $\\text{min} \\times 60 \\rightarrow \\text{s}$、速度按 $\\text{km/h} \\div 3.6 \\rightarrow \\text{m/s}$ 换算。',
        '看题目给了哪些量。有功和时间就用 $P = \\frac{W}{t}$。已知匀速行驶的速度和牵引力，或能由二力平衡求出 $F = f$，就用 $P = Fv$。汽车功率不变时，按 $F = \\frac{P}{v}$，上坡减速能增大牵引力。',
      ],
      pitfall:
        '运动员用 $100\\text{ N}$ 的力踢球，球在草地上滚了 $25\\text{ m}$。能说踢力做功 $100 \\times 25 = 2500\\text{ J}$ 吗？不能。球离脚后靠惯性滚动，脚已经不再推球，所以滚动这 $25\\text{ m}$ 时踢力做功为 $0\\text{ J}$。',
      parent_tip:
        '让孩子拎着书包站 $5\\text{ s}$，保持书包的高度不变走 $3\\text{ m}$，最后把书包提到桌上。问：“哪一段向上的提力做了功？”孩子能说明只有最后一段书包向上移动了就可以了。',
      worked_example: {
        problem:
          '仓库管理员先把质量为 15 kg 的货箱从地面竖直匀速搬到 1.2 m 高的平板车上，用时 3 s；随后用 50 N 的水平推力推着平板车在水平地面上匀速前进了 18 m，用时 12 s（取 g = 10 N/kg）。求：(1) 搬上车过程中克服货箱重力做的功及功率；(2) 水平推行过程中，货箱重力做的功以及水平推力做功的功率。',
        walkthrough: [
          '第一步：搬上车时，货箱向上移动 $h = 1.2\\text{ m}$，货箱受到的重力是 $G = mg = 15\\text{ kg} \\times 10\\text{ N/kg} = 150\\text{ N}$。',
          '第二步：搬上车时克服重力做功 $W_1 = Gh = 150\\text{ N} \\times 1.2\\text{ m} = 180\\text{ J}$，功率是 $P_1 = \\frac{W_1}{t_1} = \\frac{180\\text{ J}}{3\\text{ s}} = 60\\text{ W}$。',
          '第三步：平板车水平前进 $18\\text{ m}$，货箱没有上下移动，所以重力做功 $W_G = 0\\text{ J}$。',
          '第四步：推力与运动方向相同，推力做功 $W_2 = Fs = 50\\text{ N} \\times 18\\text{ m} = 900\\text{ J}$，功率是 $P_2 = \\frac{900\\text{ J}}{12\\text{ s}} = 75\\text{ W}$。也可以先算速度 $v = \\frac{18\\text{ m}}{12\\text{ s}} = 1.5\\text{ m/s}$，再算 $P_2 = Fv = 50\\text{ N} \\times 1.5\\text{ m/s} = 75\\text{ W}$，结果一样。',
        ],
        answer:
          '(1) 克服货箱重力做功 180 J，功率为 60 W；(2) 水平推行时货箱重力做功为 0 J，水平推力功率为 75 W。',
      },
      mistake_contrast: {
        wrong:
          '小轿车以恒定牵引力 $F = 2000\\text{ N}$ 在平直公路上以 $v = 72\\text{ km/h}$ 匀速行驶，牵引力功率 $P = Fv = 2000 \\times 72 = 1.44\\times 10^5\\text{ W}$',
        correct:
          '先换算速度 $v = 72\\text{ km/h} = 72 \\div 3.6\\text{ m/s} = 20\\text{ m/s}$，牵引力功率 $P = Fv = 2000\\text{ N} \\times 20\\text{ m/s} = 4\\times 10^4\\text{ W} = 40\\text{ kW}$',
        analysis:
          '用 $P = Fv$ 算功率，单位是瓦特（$1\\text{ W} = 1\\text{ N}\\cdot\\text{m/s}$）。速度 $v$ 要用 $\\text{m/s}$。如果直接把 $\\text{km/h}$ 前的数乘以力的大小，结果就会是正确值的 $3.6$ 倍。',
      },
      quick_checks: [
        {
          question:
            '甲吊车的功率为 $6000\\text{ W}$，乙吊车的功率为 $2000\\text{ W}$，能断定甲吊车做的功一定比乙吊车多吗？为什么？',
          answer:
            '不能。甲每秒做的功多，但由 $W = Pt$ 可知，总功还要看功率 $P$ 和工作时间 $t$。如果甲只工作 $1\\text{ s}$，乙工作 $10\\text{ s}$，乙做的功反而更多。',
        },
        {
          question:
            '卡车以恒定的最大输出功率行驶，遇到陡坡时司机为什么要换入“低速挡”主动降低车速？',
          answer:
            '由 $P = Fv$ 变形得 $F = \\frac{P}{v}$；当发动机功率 $P$ 一定时，减小行驶速度 $v$ 可以换取更大的牵引力 $F$，帮助卡车克服斜坡阻力顺利爬坡。',
        },
      ],
    },
    verify: V,
  },
  {
    id: 'phy.lever-pulley-efficiency',
    subject: 'physics',
    name: '杠杆平衡条件（F₁l₁=F₂l₂）、滑轮组与机械效率',
    grade: 8,
    stage: '初中',
    module: 'phy_mechanics',
    anchor: true,
    standard:
      '理解力臂是支点到力的作用线的垂直距离，掌握杠杆平衡条件 F₁l₁ = F₂l₂ 与三类杠杆特点；掌握滑轮组承重绳段数 n 的判定、s = nh 及不计绳重摩擦时的省力公式；理解机械效率 η = W有/W总，会计算竖直提升与水平拉动物体的机械效率',
    curriculum_ref:
      '物理课标（2022）运动和相互作用 & 能量：知道简单机械，探究并了解杠杆的平衡条件；知道机械效率，了解提高机械效率的途径和意义',
    mastery:
      '找力臂必作“支点 $O$ 到力的作用线的垂线段”（力倾斜时力臂小于杆长，以最长杆长为力臂可求最小动力）；会用 $F_1 l_1 = F_2 l_2$ 判定省力、费力、等臂杠杆；数滑轮组承重绳段数 $n$ 只数直接连在动滑轮上的绳段，熟用 $s = nh$ 与不计绳重摩擦时的 $F = (G + G_{\\text{动}})/n$；算机械效率 $\\eta = W_{\\text{有}}/W_{\\text{总}}$ 时严格区分竖直提升（$W_{\\text{有}} = Gh$，$\\eta = G/(nF)$）与水平拉动（$W_{\\text{有}} = f s_{\\text{物}}$，$\\eta = f/(nF)$）',
    study_guide: {
      concept_plain:
        "用撬棒撬东西时，手离支点远一点，往往更省力。杠杆平衡时 $F_1 l_1 = F_2 l_2$，力臂 $l$ 是支点到力的作用线的垂直距离。用滑轮组提升重物，若有 $n$ 段绳承重，绳端移动的距离就是 $s = nh$，不计绳重和摩擦时 $F = \\frac{G + G_{\\text{动}}}{n}$。机械效率 $\\eta = \\frac{W_{\\text{有}}}{W_{\\text{总}}} \\times 100\\%$ 表示有用功占总功的比例，实际机械的效率小于 $100\\%$。竖直提升时有用功是 $Gh$，水平拉动时有用功是克服摩擦力做的功 $f s_{\\text{物}}$。",
      core_rules: [
        '杠杆平衡时 $F_1 l_1 = F_2 l_2$。力臂 $l$ 是支点 $O$ 到力的作用线的垂直距离。作用点固定时，沿垂直于支点和作用点连线的方向施力，力臂最长，最省力。',
        '数出直接拉住动滑轮和挂钩的绳段数 $n$。绳端移动的距离和速度分别满足 $s = nh$、$v_{\\text{绳}} = n v_{\\text{物}}$。不计绳重和摩擦时，拉力是 $F = \\frac{G + G_{\\text{动}}}{n}$。',
        '竖直提升时，机械效率为 $\\eta = \\frac{W_{\\text{有}}}{W_{\\text{总}}} = \\frac{Gh}{Fs} = \\frac{G}{nF}$。不计绳重和摩擦时，还可以用 $\\eta = \\frac{G}{G + G_{\\text{动}}}$。水平拉动时，机械效率为 $\\eta = \\frac{f s_{\\text{物}}}{F s_{\\text{绳}}} = \\frac{f}{nF}$。',
        '实际机械总要做额外功，所以 $\\eta < 100\\%$。同一滑轮组提起的物重 $G$ 越大，$\\eta$ 越高。减轻动滑轮或减小摩擦也能提高效率。只改变提升高度 $h$ 或匀速提升的快慢，效率不变。',
      ],
      steps: [
        '先找支点 $O$，再延长力的作用线，从 $O$ 向这条线作垂线，标出直角。拉水平杆时，把竖直拉改成斜拉，力臂变短，要维持平衡就得更用力。',
        '比较动力臂和阻力臂。$l_1 > l_2$ 时省力费距离，如撬棒、羊角锤。$l_1 < l_2$ 时费力省距离，如镊子、筷子和钓鱼竿。$l_1 = l_2$ 时两臂相等，如天平、定滑轮。',
        '数出承重绳段数 $n$，用 $s = nh$ 算绳端移动的距离。再看是否不计绳重和摩擦。没给这个条件，就不能直接用 $G_{\\text{动}} = nF - G$。要算额外功，可以用 $W_{\\text{额}} = Fs - Gh$。',
        '看物体是上升还是水平移动。竖直提升用物重 $G$ 算 $W_{\\text{有}} = Gh$，在水中打捞时还要扣除浮力，挂钩拉力是 $G - F_{\\text{浮}}$。水平拉动用摩擦力 $f$ 算 $W_{\\text{有}} = f s_{\\text{物}}$，不用物重 $G$。',
      ],
      pitfall:
        '①斜拉时，别把杆长 $OA$ 当作力臂代入 $F_1 l_1 = F_2 l_2$，要量支点到拉力作用线的垂直距离。②水平拉重 $400\\text{ N}$ 的木箱，要用摩擦力 $80\\text{ N}$ 算有用功。误用 $W_{\\text{有}} = G s_{\\text{物}}$，就会算出超过 $100\\%$ 的效率。',
      parent_tip:
        '让孩子找找食品夹和开瓶器的支点。再问：“食品夹用起来费力，为什么还要这样设计？”孩子能说出“手指只捏一点，夹尖就能移动很远”就可以了。',
      worked_example: {
        problem:
          '工人用一个动滑轮和一个定滑轮提升砖块，承重绳段数 n = 3。砖块重 G = 540 N，在 10 s 内竖直匀速上升 h = 2 m，绳端拉力 F = 200 N。不计绳重和摩擦。(1) 绳端移动的距离 s 和拉力的功率 P 各是多少？(2) 机械效率 η 是多少？(3) 动滑轮重 G动 是多少？改提 740 N 的砖块，效率怎样变化？',
        walkthrough: [
          '第一步：用 $n = 3$ 算绳端移动的距离 $s = nh = 3 \\times 2\\text{ m} = 6\\text{ m}$。拉力做的总功是 $W_{\\text{总}} = Fs = 200\\text{ N} \\times 6\\text{ m} = 1200\\text{ J}$，功率是 $P = \\frac{W_{\\text{总}}}{t} = \\frac{1200\\text{ J}}{10\\text{ s}} = 120\\text{ W}$。',
          '第二步：竖直提升砖块，有用功为 $W_{\\text{有}} = Gh = 540\\text{ N} \\times 2\\text{ m} = 1080\\text{ J}$，机械效率为 $\\eta = \\frac{W_{\\text{有}}}{W_{\\text{总}}} \\times 100\\% = \\frac{1080\\text{ J}}{1200\\text{ J}} \\times 100\\% = 90\\%$。用 $\\frac{G}{nF} = \\frac{540}{3 \\times 200} = 90\\%$ 验算，结果相同。',
          '第三步：不计绳重和摩擦，由 $F = \\frac{G + G_{\\text{动}}}{n}$ 得动滑轮重 $G_{\\text{动}} = nF - G = 3 \\times 200\\text{ N} - 540\\text{ N} = 60\\text{ N}$。',
          '第四步：改提 $G\' = 740\\text{ N}$ 的砖块，动滑轮重 $G_{\\text{动}} = 60\\text{ N}$ 不变。新效率为 $\\eta\' = \\frac{740}{740 + 60} \\times 100\\% = 92.5\\% > 90\\%$，比原来高。',
        ],
        answer:
          '(1) 绳端移动距离 6 m，拉力功率 120 W；(2) 机械效率为 90%；(3) 动滑轮重 60 N，改提 740 N 砖块时机械效率变大（升至 92.5%）。',
      },
      mistake_contrast: {
        wrong:
          '轻质杠杆 $OA$ 长 $40\\text{ cm}$，$O$ 为支点，水平静止时在 $A$ 端用与杠杆成 $30^\\circ$ 角的斜向上拉力 $F_1$ 拉住，直接代动力臂 $l_1 = OA = 40\\text{ cm}$',
        correct:
          '从支点 $O$ 向拉力 $F_1$ 的作用线作垂线，在含 $30^\\circ$ 角的直角三角形中，动力臂 $l_1 = \\frac{1}{2} OA = 20\\text{ cm}$（仅当 $F_1 \\perp OA$ 时动力臂才等于 $40\\text{ cm}$）',
        analysis:
          '这里把杆长当成了力臂。拉力是斜的，力臂是支点到拉力作用线的垂直距离，比杆长短。这道题直接用杆长，会把拉力少算一半。',
      },
      quick_checks: [
        {
          question:
            '用同一滑轮组把同一个重物第一次慢速匀速提升 $1\\text{ m}$，第二次快速匀速提升 $3\\text{ m}$（不计空气阻力），两次的机械效率谁更高？',
          answer:
            '两次机械效率完全相等。由 $\\eta = \\frac{Gh}{Fs} = \\frac{Gh}{F \\cdot nh} = \\frac{G}{nF}$ 可知，高度 $h$ 被约去，匀速运动时拉力 $F$ 也不随快慢改变，因此机械效率与提升高度和速度均无关。',
        },
        {
          question:
            '用 $n = 2$ 的滑轮组在水平桌面上匀速拉动重 $300\\text{ N}$ 的木块，木块所受滑动摩擦力为 $60\\text{ N}$，绳端水平拉力为 $40\\text{ N}$，机械效率是多少？',
          answer:
            '水平拉动时有用功是克服摩擦力做功（物重 $300\\text{ N}$ 不做功），故 $\\eta = \\frac{f s_{\\text{物}}}{F \\cdot 2 s_{\\text{物}}} = \\frac{f}{2F} = \\frac{60\\text{ N}}{2 \\times 40\\text{ N}} \\times 100\\% = 75\\%$。',
        },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  {
    from: 'phy.two-force-balance',
    to: 'phy.work-power-mech',
    strength: 'hard',
    reason:
      '计算匀速提升或水平匀速拉动物体所做的功与功率时，必须先用二力平衡由物重或滑动摩擦力求出拉力大小',
    verify: V,
  },
  {
    from: 'phy.speed-ratio',
    to: 'phy.work-power-mech',
    strength: 'hard',
    reason:
      '推导与运用机械功率公式 $P = W/t = Fv$，以及由运动路程和时间求匀速速度来算功率，都直接依赖速度公式与运动判读',
    verify: V,
  },
  {
    from: 'phy.unit-conversion',
    to: 'phy.work-power-mech',
    strength: 'hard',
    reason:
      '计算功（$\\text{J} = \\text{N}\\cdot\\text{m}$）与功率（$\\text{W} = \\text{J/s} = \\text{N}\\cdot\\text{m/s}$）前，必须先把 $\\text{cm}$ 化为 $\\text{m}$、$\\text{min}$ 化为 $\\text{s}$、$\\text{km/h}$ 除以 $3.6$ 化为 $\\text{m/s}$',
    verify: V,
  },
  {
    from: 'phy.work-power-mech',
    to: 'phy.lever-pulley-efficiency',
    strength: 'hard',
    reason:
      '滑轮组与简单机械的有用功、额外功、总功计算及机械效率 $\\eta = W_{\\text{有}}/W_{\\text{总}}$、拉绳功率 $P = Fv$ 均建立在功与功率的定义之上',
    verify: V,
  },
  {
    from: 'phy.force-gravity-friction',
    to: 'phy.lever-pulley-efficiency',
    strength: 'hard',
    reason:
      '杠杆阻力常为物体重力 $G = mg$，而滑轮组竖直提升（克服重力 $G$）与水平拉动（克服滑动摩擦力 $f$）的有用功分析离不开重力与摩擦力',
    verify: V,
  },
  {
    from: 'phy.buoyancy-archimedes',
    to: 'phy.lever-pulley-efficiency',
    strength: 'soft',
    reason:
      '简单机械综合题常考查滑轮组或杠杆从水中打捞重物：出水前挂钩对重物的有效拉力为 $G - F_{\\text{浮}}$，需结合阿基米德原理求解拉力与机械效率',
    verify: V,
  },
];

const QUESTIONS: Question[] = [
  // ==================== 1. phy.work-power-mech (9 questions) ====================
  {
    id: 'q.phy.work-power-mech.1',
    topic_id: 'phy.work-power-mech',
    role: 'primary',
    question_type: 'choice',
    prompt: '在下列四个生活与体育场景中，括号内所指的力对物体**做了功**的是（　）',
    options: [
      {
        key: 'A',
        label: '小华提着重 $30\\text{ N}$ 的水桶沿水平走廊匀速走了 $15\\text{ m}$（手对水桶竖直向上的提力）',
        misconception:
          '手提着水桶觉得累，就以为提力做了功。其实提力向上，水桶水平移动，没有升高，所以提力做功为 0 J。',
      },
      {
        key: 'B',
        label: '叉车用竖直向上的托力将重 $2000\\text{ N}$ 的货盘缓慢举高了 $1.5\\text{ m}$（叉车对货盘的托力）',
      },
      {
        key: 'C',
        label: '足球离开运动员的脚后，在水平草坪上继续向前滚动了 $18\\text{ m}$（滚动过程中运动员脚对球的踢力）',
        misconception:
          '把踢球时的力算到了球离脚以后。球离脚后靠惯性继续滚动，脚对球的力是 0 N，做功为 0 J。',
      },
      {
        key: 'D',
        label: '工人用 $300\\text{ N}$ 的水平力推静止在地面上的大木箱，木箱纹丝未动（工人对木箱的推力）',
        misconception:
          '看到人在推箱子，就以为推力做了功。木箱没动，沿推力方向移动的距离 s = 0 m，所以推力不做功。',
      },
    ],
    correct_option: 'B',
    solving_tip: '①物体移动时，这个力还在吗？②物体沿这个力的方向移动了吗？',
    explanation:
      '①A 中提力向上，物体却水平移动，两者垂直，提力做功为 $0\\text{ J}$。\n②B 中叉车向上托货盘，货盘也向上移动了 $1.5\\text{ m}$，托力做功 $W = 2000\\text{ N} \\times 1.5\\text{ m} = 3000\\text{ J}$。\n③C 中球靠惯性滚动，脚已经不再踢球（$F = 0$）。D 中用了力却没推动（$s = 0$）。这两个力都不做功，选 B。',
    pitfall_summary:
      '手提着水桶走会觉得累，但水桶没有升高，提力就没做功。要看这个力还在不在，还要看物体有没有沿力的方向移动。',
    core_understanding:
      '判断一个力是否做功，要看物体是否受到这个力 $F$，还要看物体沿这个力 $F$ 的方向移动的距离 $s$ 是不是零。',
    extension_tip:
      '如果提着水桶走上三楼楼梯，手对水桶向上的提力做功了吗？（答：做功了！上楼时水桶在竖直向上的方向上升高了楼层高度 $h$，有力且在力的方向上有距离。）',
    math_check: { kind: 'rule_verified', rule_note: 'B 同时满足竖直向上托力 F>0 且竖直向上位移 h=1.5m>0；A 垂直、C 无力、D 无距均不做功' },
    verify: V,
  },
  {
    id: 'q.phy.work-power-mech.2',
    topic_id: 'phy.work-power-mech',
    role: 'confirm',
    question_type: 'numeric_or_fraction',
    prompt:
      '港口起重机吊着质量为 $400\\text{ kg}$ 的集装箱配件，先将它竖直向上匀速吊高了 $6\\text{ m}$，接着又吊着它在水平方向上匀速平移了 $10\\text{ m}$ 后停下（取 $g = 10\\text{ N/kg}$）。在这整个过程中，起重机钢绳向上的拉力对配件一共做了多少焦的功？',
    unit: 'J',
    input_hint: '分两段分析钢绳拉力方向与移动方向的关系，只填数字',
    correct_value: '24000',
    solving_tip: '分开看竖直上升 $6\\text{ m}$ 和水平移动 $10\\text{ m}$ 这两段。钢绳一直向上拉，哪一段货物向上移动了？',
    explanation:
      '①货物匀速上升，拉力和重力平衡，所以 $F = G = mg = 400\\text{ kg} \\times 10\\text{ N/kg} = 4000\\text{ N}$。\n②竖直上升 $h = 6\\text{ m}$ 时，拉力与运动方向相同，做功 $W_1 = Fh = 4000\\text{ N} \\times 6\\text{ m} = 24000\\text{ J}$。\n③水平移动 $10\\text{ m}$ 时，拉力仍向上，跟运动方向垂直，所以 $W_2 = 0\\text{ J}$。\n④两段相加，全程拉力做功 $W = W_1 + W_2 = 24000\\text{ J}$。',
    pitfall_summary:
      '把两段路程相加会错算成 $4000\\text{ N} \\times (6\\text{ m} + 10\\text{ m}) = 64000\\text{ J}$。水平移动的 $10\\text{ m}$ 与竖直拉力垂直，这一段拉力不做功。',
    core_understanding:
      '用 $W = Fs$ 算竖直拉力做的功，只看货物升高了多少，不算水平移动的距离。',
    extension_tip:
      '若起重机接着又吊着这件 $400\\text{ kg}$ 的配件竖直匀速下降 $2\\text{ m}$，下降这段重力做了多少功？（答：重力方向竖直向下，与下降位移同向，重力做功 $W_G = 4000\\text{ N} \\times 2\\text{ m} = 8000\\text{ J}$。）',
    math_check: { kind: 'rational_eval', expression: '(400 * 10) * 6 + (400 * 10) * 0', expected: '24000' },
    verify: V,
  },
  {
    id: 'q.phy.work-power-mech.3',
    topic_id: 'phy.work-power-mech',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '一辆总重为 $1.5\\times 10^4\\text{ N}$ 的新能源物流车在平直公路上以 $54\\text{ km/h}$ 的速度匀速行驶，行驶时所受阻力为车总重的 $0.08$ 倍。此时物流车牵引力做功的功率是多少千瓦（$\\text{kW}$）？',
    unit: 'kW',
    input_hint: '先把 54 km/h 除以 3.6 化成 m/s，最后注意题目单位是 kW',
    correct_value: '18',
    solving_tip: '车在平直公路上匀速行驶，先用二力平衡求牵引力 $F = f$，再用 $P = Fv$ 算功率。别忘了换算速度和功率的单位。',
    explanation:
      '①物流车做匀速直线运动，牵引力和阻力平衡，$F = f = 0.08 G = 0.08 \\times 1.5\\times 10^4\\text{ N} = 1200\\text{ N}$。\n②先把速度换算成米每秒，$v = 54\\text{ km/h} = 54 \\div 3.6\\text{ m/s} = 15\\text{ m/s}$。\n③代入功率公式得 $P = Fv = 1200\\text{ N} \\times 15\\text{ m/s} = 18000\\text{ W}$。\n④换成千瓦就是 $18000\\text{ W} = 18\\text{ kW}$。',
    pitfall_summary:
      '先把 $54\\text{ km/h}$ 除以 $3.6$，换成 $15\\text{ m/s}$。算出 $18000\\text{ W}$ 后，看看空格后的单位是 $\\text{kW}$，还要除以 $1000$。',
    core_understanding:
      '车做匀速直线运动时，牵引力和阻力大小相等。用 $P = \\frac{W}{t} = \\frac{Fs}{t} = Fv$，把速度换成米每秒，就能求出功率，不必先设行驶时间。',
    extension_tip:
      '这辆物流车按 $18\\text{ kW}$ 的功率继续匀速行驶 $100\\text{ s}$，牵引力一共做了多少焦的功？（答：$W = Pt = 18000\\text{ W} \\times 100\\text{ s} = 1.8\\times 10^6\\text{ J}$。）',
    math_check: { kind: 'rational_eval', expression: '((15000 * 8 / 100) * (540 / 36)) / 1000', expected: '18' },
    verify: V,
  },
  {
    id: 'q.phy.work-power-mech.4',
    topic_id: 'phy.work-power-mech',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '用弹簧测力计沿水平方向拉着同一木块，先后两次在同一粗糙水平桌面上做匀速直线运动：第一次在 $4\\text{ s}$ 内匀速拉动了 $0.8\\text{ m}$，第二次在 $2\\text{ s}$ 内匀速拉动了 $0.8\\text{ m}$。比较这两次拉动过程，下列说法正确的是（　）',
    options: [
      {
        key: 'A',
        label: '第二次速度更大，所以水平拉力 $F_2 > F_1$，拉力做的功 $W_2 > W_1$',
        misconception:
          '以为拉得越快，滑动摩擦力就越大。其实压力和接触面的粗糙程度没变，滑动摩擦力就没变。两次都匀速拉动，所以 F₁ = F₂。',
      },
      {
        key: 'B',
        label: '两次移动距离相同、做功相同，所以拉力做功的功率也相等（$P_1 = P_2$）',
        misconception:
          '以为做的功 W 相等，功率 P 也相等。第二次只用了一半的时间就做了同样多的功，功率是第一次的 2 倍。',
      },
      {
        key: 'C',
        label: '第一次拉动的时间更长，所以第一次拉力做的功更多（$W_1 > W_2$）',
        misconception:
          '以为拉得越久，做功就越多。看 W = Fs，两次的拉力 F 和移动距离 s 都相同，所以做的功一样多。',
      },
      {
        key: 'D',
        label: '两次水平拉力相等（$F_1 = F_2$）、做功相等（$W_1 = W_2$），且功率之比 $P_1 : P_2 = 1 : 2$',
      },
    ],
    correct_option: 'D',
    solving_tip: '先看摩擦力变没变，再用二力平衡求拉力 $F$。接着用 $W = Fs$ 比做功多少，用 $P = W/t$ 比做功快慢。',
    explanation:
      '①同一木块在同一水平桌面上滑动，压力和接触面的粗糙程度都没变，所以滑动摩擦力 $f$ 不变。两次都做匀速直线运动，拉力与摩擦力平衡，$F_1 = F_2 = f$。\n②两次移动的距离都是 $s = 0.8\\text{ m}$，由 $W = Fs$ 得 $W_1 = W_2$。\n③按 $P = \\frac{W}{t}$，做功相等时，用时越短，功率越大，所以 $\\frac{P_1}{P_2} = \\frac{t_2}{t_1} = \\frac{2\\text{ s}}{4\\text{ s}} = \\frac{1}{2}$。A 把速度大当成拉力大，B 忘了两次用时不同，C 把用时长当成做功多。所以选 D。',
    pitfall_summary:
      '看 $s$-$t$ 图像，直线越陡表示速度越大，不是拉力越大。两次都做匀速直线运动，要比较拉力，就看摩擦力变没变。',
    core_understanding:
      '滑动摩擦力与匀速运动的快慢无关；相同距离下“快拉”与“慢拉”做的功一样多，只是“快拉”耗时短、功率更大。',
    extension_tip:
      '如果第二次用同样的时间 $4\\text{ s}$ 匀速拉动了 $1.6\\text{ m}$，那么两次拉力 $F_1 : F_2$ 和做功 $W_1 : W_2$ 各是多少？（答：拉力仍相等 $F_1 : F_2 = 1 : 1$；第二次距离翻倍，故做功 $W_1 : W_2 = 1 : 2$。）',
    math_check: { kind: 'rational_eval', expression: '2 / 4', expected: '1/2' },
    verify: V,
  },
  {
    id: 'q.phy.work-power-mech.5',
    topic_id: 'phy.work-power-mech',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '关于力学中的功和机械功率，下列说法中**正确**的有（多选）（　）',
    options: [
      {
        key: 'A',
        label: '功率大的机器做功一定比功率小的机器多',
        misconception: '以为功率大就一定做功多。功率只表示做功快慢，不知道工作时间，就不能比较总功 W = Pt。',
      },
      {
        key: 'B',
        label: '把重 $20\\text{ N}$ 的木块沿长 $5\\text{ m}$、高 $2\\text{ m}$ 的斜面推到顶端，克服木块重力做的功是 $40\\text{ J}$（而不是 $100\\text{ J}$）',
      },
      {
        key: 'C',
        label: '物体只要受到力的作用并且运动了一段距离，这个力就一定对物体做了功',
        misconception: '看到物体在动，就以为所有力都做功。小球水平滚动时，重力竖直向下，和运动方向垂直，所以重力不做功。',
      },
      {
        key: 'D',
        label: '汽车发动机输出功率保持恒定时，上陡坡换低速挡减小行驶速度 $v$，是为了增大牵引力 $F$',
      },
    ],
    correct_options: ['B', 'D'],
    misconception_hint: '先看物体沿力的方向移动了多远。功率说的是做功快慢，不是总共做了多少功。爬坡时功率不变，看看 P = Fv 中速度变小会怎样。',
    solving_tip: '分清做功多少和做功快慢。克服重力做功看升高的高度 $h$，功率不变时 $F$ 与 $v$ 成反比。',
    explanation:
      '①A 只看功率，没看时间。按 $W = Pt$，功率大表示做功快，不一定做功多。\n②B 中克服重力做功看竖直高度 $h = 2\\text{ m}$，所以 $W_G = Gh = 20\\text{ N} \\times 2\\text{ m} = 40\\text{ J}$。$5\\text{ m}$ 是沿斜面的距离，不能当高度。\n③C 忽略了方向。力与运动方向垂直时，这个力不做功。\n④D 中按 $P = Fv$，功率 $P$ 不变，减小速度 $v$ 就能增大牵引力 $F$。选 B、D。',
    pitfall_summary:
      '不能把物重 $G$ 乘以斜面长 $s$，这样会算成 $20 \\times 5 = 100\\text{ J}$。算克服重力做的功，用 $G$ 乘竖直高度 $h$。算沿斜面的推力 $F$ 做的功，才用斜面长 $s$。',
    core_understanding:
      '同一个物体沿斜面上升，算不同的力做的功，要分别看物体沿各个力的方向移动了多远。',
    extension_tip:
      'B 选项中如果沿斜面向上的推力是 $10\\text{ N}$，推力做了多少功？多出来的功去哪了？（答：推力做功 $W_{\\text{总}} = Fs = 10\\text{ N} \\times 5\\text{ m} = 50\\text{ J}$；比克服重力做的 $40\\text{ J}$ 多出的 $10\\text{ J}$，用来克服斜面摩擦力做额外功了。）',
    math_check: { kind: 'rule_verified', rule_note: 'B 中克服重力做功 W=Gh=20*2=40J 正确，D 中 P 一定时由 F=P/v 知减速增牵引力正确；A 混淆快慢与多少，C 忽略力距垂直情形' },
    verify: V,
  },
  {
    id: 'q.phy.work-power-mech.6',
    topic_id: 'phy.work-power-mech',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '甲机器在 $10\\text{ s}$ 内做了 $3000\\text{ J}$ 的功，乙机器在 $2\\text{ s}$ 内做了 $800\\text{ J}$ 的功。在这两台机器中，做功更多的是甲机器，而做功更快（即功率更大）的是______机器（选填“甲”或“乙”）。',
    accepted_answers: ['乙', '乙机器'],
    placeholder: '选填“甲”或“乙”',
    misconception_hint: '比“做功多少”直接看功 W（焦耳），比“做功快慢”要算每秒做多少功 P = W/t（瓦特）。',
    solving_tip: '甲做的功 $3000\\text{ J}$ 比 $800\\text{ J}$ 多，不一定做得更快。分别用 $P = \\frac{W}{t}$ 算出甲、乙每秒做多少功，再来比较。',
    explanation:
      '①比较总功 $W$，因为 $W_{\\text{甲}} = 3000\\text{ J} > W_{\\text{乙}} = 800\\text{ J}$，所以甲做功更多。\n②比较快慢要算功率 $P = \\frac{W}{t}$。甲是 $P_{\\text{甲}} = \\frac{3000\\text{ J}}{10\\text{ s}} = 300\\text{ W}$，乙是 $P_{\\text{乙}} = \\frac{800\\text{ J}}{2\\text{ s}} = 400\\text{ W}$。\n③因为 $400\\text{ W} > 300\\text{ W}$，乙每秒做功 $400\\text{ J}$，比甲每秒做的 $300\\text{ J}$ 多，所以乙的功率更大。',
    pitfall_summary:
      '看到 $3000\\text{ J} > 800\\text{ J}$ 就以为甲做功更快，可甲用的时间是乙的 $5$ 倍。要比快慢，得看各自每秒做多少功。',
    core_understanding:
      '跑得远不一定跑得快，做功多也不一定功率大。把做的功除以所用的时间 $t$，才能比较做功快慢。',
    extension_tip:
      '如果让乙机器也连续工作 $10\\text{ s}$，它能做多少焦的功？（答：$W\' = P_{\\text{乙}} t = 400\\text{ W} \\times 10\\text{ s} = 4000\\text{ J}$，相同时间内功率大的乙做功确实比甲的 $3000\\text{ J}$ 多。）',
    math_check: { kind: 'order_compare', left: '800 / 2', op: '>', right: '3000 / 10' },
    verify: V,
  },
  {
    id: 'q.phy.work-power-mech.7',
    topic_id: 'phy.work-power-mech',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【纠错】体育课实心球测试中，小强用 $80\\text{ N}$ 的推力将重 $20\\text{ N}$ 的实心球推出，球离开手后在空中向前飞行了 $9\\text{ m}$ 落地。小强算出：实心球在空中飞行的过程中，手对球做的功为 $W = Fs = 80\\text{ N} \\times 9\\text{ m} = 720\\text{ J}$。他的计算对吗？',
    correct_boolean: false,
    misconception_hint: '实心球离开手之后，手还挨着球吗？手对球还有 80 N 的推力吗？',
    solving_tip: '看清问的是球离手后在空中飞行的这段时间。这时手对球还有推力 $F$ 吗？',
    explanation:
      '①原说法错误。要算推力做的功，只能看推力还在时球移动了多远。\n②球一离手，手的推力就变为 $F = 0\\text{ N}$。球靠惯性继续向前飞了 $9\\text{ m}$。\n③球在空中飞行时，手对球做功为 $W = 0\\text{ J}$。手只在球离手前推球加速的那段距离内做了功。',
    pitfall_summary:
      '足球离脚后、铅球或篮球离手后、冰壶滑出后，人都不再推它们。只看这段运动，人对它们做的功都是 $0\\text{ J}$。',
    core_understanding:
      '惯性不是力。球离手后靠惯性继续运动，飞得再远，也不能把这段距离算进手的推力做的功里。',
    extension_tip:
      '实心球从空中最高点落回地面的过程中，有没有哪个力对实心球做了功？（答：重力做了功！地球对球的重力 $20\\text{ N}$ 始终存在且竖直向下，球下落时在竖直向下方向移动了距离，因此重力做了功。）',
    math_check: { kind: 'rational_eval', expression: '0 * 9', expected: '0' },
    verify: V,
  },
  {
    id: 'q.phy.work-power-mech.8',
    topic_id: 'phy.work-power-mech',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将下列四个力学情境中“括号内指定的力”是否做功及具体判据一一准确配对：',
    left_items: [
      { id: 'l1', label: '背着重 $50\\text{ N}$ 的书包在水平路面上匀速走 $10\\text{ m}$（判断书包所受重力是否做功）' },
      { id: 'l2', label: '冰壶离开运动员的手后，在水平冰面上滑行 $20\\text{ m}$（判断运动员手的推力是否做功）' },
      { id: 'l3', label: '用力推静止在地面上的巨石，巨石始终未动（判断推力是否做功）' },
      { id: 'l4', label: '升降机用 $2000\\text{ N}$ 的拉力将货物竖直匀速吊高 $3\\text{ m}$（判断钢绳拉力做功情况）' },
    ],
    right_options: [
      { id: 'r1', label: '不做功——有距离无力：物体靠惯性滑行，此时该力已变为 $0\\text{ N}$' },
      { id: 'r2', label: '做功 $6000\\text{ J}$——有力且物体沿该力的方向移动了 $3\\text{ m}$' },
      { id: 'r5', label: '不做功——力与距离垂直：竖直向下的重力方向上移动距离为 $0\\text{ m}$' },
      { id: 'r4', label: '做功 $500\\text{ J}$——只要背着重物走了 $10\\text{ m}$，重力就一定做了功' },
      { id: 'r3', label: '不做功——有力无距离：物体保持静止，移动距离 $s = 0\\text{ m}$' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r5' },
      { left_id: 'l2', right_id: 'r1' },
      { left_id: 'l3', right_id: 'r3' },
      { left_id: 'l4', right_id: 'r2' },
    ],
    misconception_hint: '物体没动、指定的力已经消失、力和运动方向垂直，这三种情况都不做功。先看看 50 N 和 10 m 是不是同一个方向，再判断能不能算 50 N × 10 m = 500 J。',
    solving_tip: '先看有没有力、物体动没动，再看力和运动方向是否垂直。两者同向时才直接用 $W = Fs$。',
    explanation:
      '①背着书包水平走，重力向下，与运动方向垂直，所以不做功。\n②冰壶离手后还在滑，但手的推力是 $0\\text{ N}$，有距离却没有推力。\n③推巨石没推动，$s = 0\\text{ m}$，有力却没有距离。\n④竖直吊起货物，拉力和运动方向都向上，做功 $W = 2000\\text{ N} \\times 3\\text{ m} = 6000\\text{ J}$。不能把方向互相垂直的 $50\\text{ N}$ 和 $10\\text{ m}$ 直接相乘。',
    pitfall_summary:
      '看到“牛顿”和“米”，别急着相乘。先看力作用在哪个物体上，再看这个力还在时，物体沿力的方向移动了多远。',
    core_understanding:
      '推石头没推动，$s = 0$。冰壶离手后，手的推力 $F = 0$。提着重物水平走，提力和运动方向垂直，$F \\perp s$。这些力都不做功。',
    extension_tip:
      '在冰壶滑行 $20\\text{ m}$ 慢慢停下来的过程中，冰面对冰壶的滑动摩擦力做功了吗？（答：摩擦力做功了！滑动摩擦力水平向后阻碍冰壶运动，与水平滑行距离在同一直线上，摩擦力做功消耗了冰壶的动能。）',
    math_check: { kind: 'rule_verified', rule_note: 'l1 对应力距垂直 r5，l2 对应惯性无推力 r1，l3 对应静止无距 r3，l4 对应 W=2000*3=6000J 的 r2，r4 为力距垂直误乘干扰项' },
    verify: V,
  },
  {
    id: 'q.phy.work-power-mech.9',
    topic_id: 'phy.work-power-mech',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '质量为 $50\\text{ kg}$ 的八年级学生小明参加一分钟跳绳测验，他在 $1\\text{ min}$ 内匀速起跳了 $120$ 次，每次起跳身体重心竖直上升的平均高度为 $5\\text{ cm}$（取 $g = 10\\text{ N/kg}$）。下面是同桌计算小明跳绳时克服重力做功平均功率的步骤，请找出**最早出错**的一步并选出正确改法：',
    steps: [
      { id: 's1', label: '步骤一：求小明的重力 $G = mg = 50\\text{ kg} \\times 10\\text{ N/kg} = 500\\text{ N}$' },
      { id: 's2', label: '步骤二：求起跳 $1$ 次克服重力做的功 $W_1 = Gh = 500\\text{ N} \\times 5\\text{ cm} = 2500\\text{ J}$' },
      { id: 's3', label: '步骤三：求 $1\\text{ min}$（即 $t = 60\\text{ s}$）内起跳 $120$ 次克服重力做的总功 $W_{\\text{总}} = 120 W_1$' },
      { id: 's4', label: '步骤四：求平均功率 $P = \\frac{W_{\\text{总}}}{t} = \\frac{120 \\times 2500\\text{ J}}{60\\text{ s}} = 5000\\text{ W}$' },
    ],
    error_step_id: 's2',
    correction_options: [
      {
        key: 'A',
        label: '步骤二应先把 $5\\text{ cm}$ 换算成 $0.05\\text{ m}$，得 $W_1 = 500\\text{ N} \\times 0.05\\text{ m} = 25\\text{ J}$（总功 $3000\\text{ J}$，功率 $50\\text{ W}$）',
        math_value: '50',
      },
      {
        key: 'B',
        label: '步骤二应把起跳上升和下落的距离加倍计算，取 $h = 10\\text{ cm} = 0.1\\text{ m}$，得 $W_1 = 50\\text{ J}$（功率 $100\\text{ W}$）',
        math_value: '100',
        misconception:
          '误把下落过程也算作人克服重力做功；跳绳时人只在蹬地起跳上升 0.05 m 的阶段克服重力做功，下落是重力做功。',
      },
      {
        key: 'C',
        label: '步骤一重力算错了，应为 $G = 50\\text{ kg} \\div 10\\text{ N/kg} = 5\\text{ N}$',
        math_value: '1/2',
        misconception:
          '把重力公式 G = mg 误记成了除法；质量 50 kg 的中学生所受重力确实是 500 N，步骤一完全正确。',
      },
      {
        key: 'D',
        label: '步骤二无误，错在步骤三和步骤四把 $1\\text{ min}$ 换成了 $60\\text{ s}$，功率应为 $120 \\times 2500 \\div 1 = 3\\times 10^5\\text{ W}$',
        math_value: '300000',
        misconception:
          '既漏掉了 cm 到 m 的单位换算，又违背了功率单位瓦特（1 W = 1 J/s）中时间必须用秒（s）的规定。',
      },
    ],
    correct_option: 'A',
    misconception_hint: '1 J = 1 N·m。第 2 步和 500 N 相乘的高度换成米（m）了吗？中学生跳绳的功率有可能达到 5000 W，相当于三台大功率电水壶吗？',
    solving_tip: '算跳绳、引体向上或爬楼的功率，先看质量有没有用 $\\text{kg}$，每次上升的高度有没有用 $\\text{m}$，总时间有没有用 $\\text{s}$。',
    explanation:
      '①第 1 步算得 $G = mg = 50\\text{ kg} \\times 10\\text{ N/kg} = 500\\text{ N}$，这一步对。\n②第 2 步最早出错。焦耳的定义是 $1\\text{ J} = 1\\text{ N}\\cdot\\text{m}$，重心升高的距离 $h = 5\\text{ cm}$ 没换成米，单次做功就算成了正确值的 $100$ 倍。先换算 $h = 0.05\\text{ m}$，再算 $W_1 = 500\\text{ N} \\times 0.05\\text{ m} = 25\\text{ J}$。\n③接着算总功 $W_{\\text{总}} = 120 \\times 25\\text{ J} = 3000\\text{ J}$，平均功率 $P = \\frac{3000\\text{ J}}{60\\text{ s}} = 50\\text{ W}$。\n④中学生跳绳或匀速上楼时，功率通常在 $40\\sim 150\\text{ W}$ 之间，$5000\\text{ W}$ 远远超出了这个范围。',
    pitfall_summary:
      '①算跳绳或俯卧撑的功率，先把高度 $5\\text{ cm}$ 除以 $100$ 换成 $0.05\\text{ m}$。②克服重力做功只算上升这一段，不能因为有上有下就乘 $2$。',
    core_understanding:
      '中学生持续运动的功率一般是几十瓦到一百多瓦。如果算出几千瓦，先看看是不是把厘米（$\\text{cm}$）当成米（$\\text{m}$）了。',
    extension_tip:
      '如果这位 $50\\text{ kg}$ 的同学用 $25\\text{ s}$ 从一楼爬到四楼，每层高 $3\\text{ m}$，平均功率是多少？（答：一楼到四楼只升高了 $3$ 层，即 $h = 9\\text{ m}$。所以 $W = 500\\text{ N} \\times 9\\text{ m} = 4500\\text{ J}$，$P = 4500\\text{ J} \\div 25\\text{ s} = 180\\text{ W}$。别把四楼算成 $4$ 层。）',
    math_check: { kind: 'rational_eval', expression: '(120 * (50 * 10 * (5 / 100))) / 60', expected: '50' },
    verify: V,
  },

  // ==================== 2. phy.lever-pulley-efficiency (9 questions) ====================
  {
    id: 'q.phy.lever-pulley-efficiency.1',
    topic_id: 'phy.lever-pulley-efficiency',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '一根轻质直杠杆 $OA$ 长 $60\\text{ cm}$，$O$ 为固定支点。在距支点 $20\\text{ cm}$ 的 $B$ 点悬挂一个重 $45\\text{ N}$ 的物体，使杠杆在水平位置保持静止：(1) 若在末端 $A$ 点施加**竖直向上**的拉力 $F$，拉力大小为多少？(2) 若保持杠杆水平静止不变，将 $A$ 点拉力改为斜向上且与水平杠杆成 $30^\\circ$ 角，拉力大小 $F\'$ 变为多少？（直角三角形中 $30^\\circ$ 角所对直角边等于斜边的一半）（　）',
    options: [
      {
        key: 'A',
        label: '$F = 15\\text{ N}$，$F\' = 15\\text{ N}$',
        math_value: '15',
        misconception:
          '拉力和杆成 30° 角时，还把杆长 OA = 60 cm 当成力臂。其实要量支点到拉力作用线的垂直距离，这时只有 30 cm。',
      },
      {
        key: 'B',
        label: '$F = 22.5\\text{ N}$，$F\' = 45\\text{ N}$',
        math_value: '45',
        misconception:
          '把 AB = 40 cm 当成了动力臂。力臂要从支点 O 量起，不是从 B 量起。竖直拉动时，动力臂是 OA = 60 cm。',
      },
      {
        key: 'C',
        label: '$F = 15\\text{ N}$，$F\' = 30\\text{ N}$',
        math_value: '30',
      },
      {
        key: 'D',
        label: '$F = 135\\text{ N}$，$F\' = 67.5\\text{ N}$',
        math_value: '67.5',
        misconception:
          '把杠杆平衡条件 F₁l₁ = F₂l₂ 记成了 F₁ / l₁ = F₂ / l₂。其实力臂越长，需要的力就越小。',
      },
    ],
    correct_option: 'C',
    solving_tip: '竖直拉水平杆时，力臂等于 $OA$。斜拉成 $30^\\circ$ 角时，从 $O$ 向拉力的作用线作垂线，力臂只有 $OA$ 的一半。',
    explanation:
      '①杠杆水平静止，重物向下拉，阻力是 $F_2 = G = 45\\text{ N}$，阻力臂是 $l_2 = OB = 20\\text{ cm}$。\n②第 (1) 问在 $A$ 点竖直向上拉，$F \\perp OA$，动力臂最长，为 $l_1 = OA = 60\\text{ cm}$。由 $F l_1 = G l_2$ 得 $F = \\frac{45\\text{ N} \\times 20\\text{ cm}}{60\\text{ cm}} = 15\\text{ N}$。\n③第 (2) 问拉力与水平杆成 $30^\\circ$ 角时，从支点 $O$ 向拉力作用线作垂线。垂线段是 $30^\\circ$ 角所对的直角边，所以动力臂为 $l_1\' = \\frac{1}{2} OA = 30\\text{ cm}$。由 $F\' l_1\' = G l_2$ 得 $F\' = \\frac{45\\text{ N} \\times 20\\text{ cm}}{30\\text{ cm}} = 30\\text{ N}$。A 没考虑斜拉时力臂变短。B 从挂重物的地方量力臂，D 把力和力臂的关系弄反了。选 C。',
    pitfall_summary:
      '斜拉时，杆长不是力臂。这道题里斜拉后动力臂减半，要让杠杆仍然平衡，拉力就得加倍。',
    core_understanding:
      '力臂是支点到力的作用线的垂直距离。在 $A$ 点施力，方向与 $OA$ 垂直时，力臂最长，等于 $OA$。这时最省力，只需 $15\\text{ N}$。',
    extension_tip:
      '如果在 $A$ 点保持拉力方向始终竖直向上不变，把杠杆从水平位置缓慢匀速向上拉起一个小角度，拉力 $F$ 的大小变不变？（答：不变，仍是 $15\\text{ N}$！因为重力和拉力都始终竖直，由相似三角形可知动力臂与阻力臂同比例缩小，比值 $\\frac{l_2}{l_1} = \\frac{OB}{OA} = \\frac{1}{3}$ 保持不变。）',
    math_check: { kind: 'rational_eval', expression: '(45 * 20) / (60 / 2)', expected: '30' },
    verify: V,
  },
  {
    id: 'q.phy.lever-pulley-efficiency.2',
    topic_id: 'phy.lever-pulley-efficiency',
    role: 'confirm',
    question_type: 'numeric_or_fraction',
    prompt:
      '工人用由一个定滑轮和一个动滑轮组成的滑轮组（承担动滑轮和货物的绳段数 $n = 2$），将重 $320\\text{ N}$ 的货物在 $5\\text{ s}$ 内竖直匀速提升了 $3\\text{ m}$，绳子自由端所用的拉力为 $200\\text{ N}$。该滑轮组在这次提升中的机械效率是多少？（只需填百分号前的数字，如 $85\\%$ 填 $85$）',
    unit: '%',
    input_hint: '填写百分号前的数字，例如 85',
    correct_value: '80',
    solving_tip: '竖直提升时，有用功是 $W_{\\text{有}} = Gh$，总功是 $W_{\\text{总}} = Fs$，其中 $s = nh$。还可以用 $\\eta = \\frac{G}{nF}$ 验算。',
    explanation:
      '①把重物提起来，有用功是 $W_{\\text{有}} = Gh = 320\\text{ N} \\times 3\\text{ m} = 960\\text{ J}$。\n②有 $n = 2$ 段绳承重，所以绳子自由端移动的距离是 $s = nh = 2 \\times 3\\text{ m} = 6\\text{ m}$。\n③用拉力乘绳端移动的距离，得总功 $W_{\\text{总}} = Fs = 200\\text{ N} \\times 6\\text{ m} = 1200\\text{ J}$。\n④用有用功除以总功，得机械效率 $\\eta = \\frac{W_{\\text{有}}}{W_{\\text{总}}} \\times 100\\% = \\frac{960\\text{ J}}{1200\\text{ J}} \\times 100\\% = 80\\%$。用 $\\eta = \\frac{G}{nF} = \\frac{320}{2 \\times 200} = 80\\%$ 验算，结果一样。题中的 $5\\text{ s}$ 是算功率时才需要的时间。',
    pitfall_summary:
      '别忘了乘承重绳段数 $n = 2$。$h = 3\\text{ m}$ 是重物升高的距离，不是绳端移动的距离 $s$。算机械效率不需要题目给的 $5\\text{ s}$。',
    core_understanding:
      '竖直滑轮组中 $\\eta = \\frac{Gh}{F \\cdot nh} = \\frac{G}{nF}$，剩余 $20\\%$（即 $1200\\text{ J} - 960\\text{ J} = 240\\text{ J}$）是提升动滑轮、克服绳重及摩擦所做的额外功。',
    extension_tip:
      '这道题没有说‘不计绳重和摩擦’，能直接说动滑轮一定重 $2 \\times 200 - 320 = 80\\text{ N}$ 吗？（答：不能！因为额外功 $240\\text{ J}$ 里还包含克服绳重和滑轮摩擦做的功，动滑轮的实际重力一定小于 $80\\text{ N}$。）',
    math_check: { kind: 'rational_eval', expression: '((320 * 3) / (200 * (2 * 3))) * 100', expected: '80' },
    verify: V,
  },
  {
    id: 'q.phy.lever-pulley-efficiency.3',
    topic_id: 'phy.lever-pulley-efficiency',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '用承担动滑轮绳段数 $n = 3$ 的滑轮组竖直匀速提升重 $G_1 = 210\\text{ N}$ 的石料时，绳子自由端的拉力为 $F_1 = 80\\text{ N}$（不计绳重和滑轮轴处摩擦）。若改用这**同一个**滑轮组竖直匀速提升重 $G_2 = 330\\text{ N}$ 的石料，绳子自由端所需的拉力 $F_2$ 是多少牛？',
    unit: 'N',
    input_hint: '抓住“同一个滑轮组动滑轮重 G动 不变”作桥梁，只填数字',
    correct_value: '120',
    solving_tip: '两次用同一个滑轮组，都不计绳重和摩擦，所以可以用 $F = \\frac{G + G_{\\text{动}}}{n}$。想想为什么两次的 $G_{\\text{动}}$ 不变。',
    explanation:
      '①第一次提升不计绳重和摩擦，由 $F_1 = \\frac{G_1 + G_{\\text{动}}}{n}$ 得动滑轮重 $G_{\\text{动}} = n F_1 - G_1 = 3 \\times 80\\text{ N} - 210\\text{ N} = 30\\text{ N}$。\n②改提重 $G_2 = 330\\text{ N}$ 的石料，用的还是同一个滑轮组，所以 $G_{\\text{动}} = 30\\text{ N}$ 和 $n = 3$ 都不变。\n③代入新的物重，得到拉力 $F_2 = \\frac{G_2 + G_{\\text{动}}}{n} = \\frac{330\\text{ N} + 30\\text{ N}}{3} = 120\\text{ N}$。',
    pitfall_summary:
      '直接按物重的比例算成 $80 \\times \\frac{330}{210}$，就忘了还要提起动滑轮。动滑轮重 $30\\text{ N}$，换了重物，它的重量也不变。',
    core_understanding:
      '不计绳重和摩擦时，先用第一次的数据算出动滑轮重 $G_{\\text{动}} = nF_1 - G_1$。换了重物，这个值不变。这和先看电器铭牌算出不变的电阻 $R$ 一样。',
    extension_tip:
      '这两次提升的机械效率分别是多少？哪一次更高？（答：第一次 $\\eta_1 = \\frac{210}{240} = 87.5\\%$，第二次 $\\eta_2 = \\frac{330}{360} \\approx 91.7\\%$；第二次物重更大，有用功占比更高，机械效率更高。）',
    math_check: { kind: 'rational_eval', expression: '(330 + (3 * 80 - 210)) / 3', expected: '120' },
    verify: V,
  },
  {
    id: 'q.phy.lever-pulley-efficiency.4',
    topic_id: 'phy.lever-pulley-efficiency',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '打捞队用 $n = 2$ 的滑轮组将沉在水底的一块实心石材竖直匀速吊起（石材未露出水面，不计水的阻力、绳重及滑轮摩擦）。已知石材体积为 $0.03\\text{ m}^3$、重力为 $1200\\text{ N}$，动滑轮重 $100\\text{ N}$（$\\rho_{\\text{水}} = 1.0\\times 10^3\\text{ kg/m}^3$，$g = 10\\text{ N/kg}$）。在石材完全浸没于水中匀速上升的过程中，绳端拉力 $F$ 和滑轮组的机械效率 $\\eta$ 分别是（　）',
    options: [
      {
        key: 'A',
        label: '$F = 500\\text{ N}$，$\\eta = 90\\%$',
        math_value: '90',
      },
      {
        key: 'B',
        label: '$F = 650\\text{ N}$，$\\eta \\approx 92.3\\%$',
        math_value: '1200/13',
        misconception:
          '把水中的石材当成在空气中提升的 1200 N 重物，忘了水还给石材一个向上的浮力 300 N。',
      },
      {
        key: 'C',
        label: '$F = 500\\text{ N}$，$\\eta = 120\\%$',
        math_value: '120',
        misconception:
          '求拉力时减了浮力，算有用功时却仍用 Gh = 1200h，结果效率超过 100%。水中提升石材，挂钩做的有用功是 (G − F浮)h。',
      },
      {
        key: 'D',
        label: '$F = 450\\text{ N}$，$\\eta = 100\\%$',
        math_value: '100',
        misconception:
          '以为不计摩擦就没有额外功。动滑轮也要跟着上升，算拉力时别漏了动滑轮重 G动 = 100 N。',
      },
    ],
    correct_option: 'A',
    solving_tip: '先用阿基米德原理算浮力。石材在水里受到浮力，挂钩只需承受 $F_{\\text{挂}} = G - F_{\\text{浮}}$，再用滑轮组的公式算拉力。',
    explanation:
      '①石材完全浸没在水中，$V_{\\text{排}} = V = 0.03\\text{ m}^3$，所以浮力是 $F_{\\text{浮}} = \\rho_{\\text{水}} g V_{\\text{排}} = 1.0\\times 10^3\\text{ kg/m}^3 \\times 10\\text{ N/kg} \\times 0.03\\text{ m}^3 = 300\\text{ N}$。\n②石材匀速上升，挂钩向上的拉力加上浮力等于石材的重力，所以拉力是 $F_{\\text{挂}} = G - F_{\\text{浮}} = 1200\\text{ N} - 300\\text{ N} = 900\\text{ N}$。\n③不计绳重和摩擦，绳端拉力是 $F = \\frac{F_{\\text{挂}} + G_{\\text{动}}}{n} = \\frac{900\\text{ N} + 100\\text{ N}}{2} = 500\\text{ N}$。\n④滑轮组对石材做的有用功是 $W_{\\text{有}} = F_{\\text{挂}} h = 900 h$，总功是 $W_{\\text{总}} = F \\cdot 2h = 1000 h$，所以机械效率为 $\\eta = \\frac{900 h}{1000 h} \\times 100\\% = 90\\%$。B 漏了浮力，C 算有用功时没有扣掉浮力，D 漏了动滑轮的重力。所以选 A。',
    pitfall_summary:
      '在水中打捞石材，如果用 $W_{\\text{有}} = Gh$，会算出 $\\eta = 120\\% > 100\\%$，这不符合能量守恒。水也在向上托石材，要用挂钩对石材的拉力乘以 $h$。',
    core_understanding:
      '在水中打捞时，不能直接用物重 $G$，要用挂钩实际承受的拉力 $F_{\\text{挂}} = G - F_{\\text{浮}}$。石材逐渐露出水面时，$F_{\\text{浮}}$ 减小，$F_{\\text{挂}}$ 增大，机械效率也会提高。',
    extension_tip:
      '当这块石材完全离开水面后在空气中继续匀速上升时，绳端拉力和滑轮组机械效率会变成多少？（答：出水后 $F_{\\text{浮}} = 0$，拉力增大为 $F\' = \\frac{1200 + 100}{2} = 650\\text{ N}$，效率升高为 $\\eta\' = \\frac{1200}{1300} \\approx 92.3\\%$。）',
    math_check: {
      kind: 'rational_eval',
      expression: '((1200 - 1000 * 10 * 3 / 100) / ((1200 - 1000 * 10 * 3 / 100) + 100)) * 100',
      expected: '90',
    },
    verify: V,
  },
  {
    id: 'q.phy.lever-pulley-efficiency.5',
    topic_id: 'phy.lever-pulley-efficiency',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '关于简单机械与机械效率，下列说法中**正确**的有（多选）（　）',
    options: [
      {
        key: 'A',
        label: '任何实际机械在使用时都不可避免要做额外功，因此机械效率一定小于 $100\\%$',
      },
      {
        key: 'B',
        label: '功率越大的机械做功越快，它的机械效率也一定越高',
        misconception: '以为做功越快，效率就越高。功率 P = W总/t 看做功快慢，机械效率 η = W有/W总 看有用功占总功的比例，两者没有必然联系。',
      },
      {
        key: 'C',
        label: '用同一滑轮组竖直匀速提升重物（不计绳重和摩擦），所提升的物重越大，滑轮组的机械效率越高',
      },
      {
        key: 'D',
        label: '用同一滑轮组把同一重物分别竖直匀速提升 $1\\text{ m}$ 和 $4\\text{ m}$，两次滑轮组的机械效率相等',
      },
    ],
    correct_options: ['A', 'C', 'D'],
    misconception_hint: '功率表示做功快慢，机械效率表示有用功占总功的比例。看看 η = G / (G + G动) 里有没有物重和提升高度。',
    solving_tip: '先写出竖直提升时的机械效率 $\\eta = \\frac{Gh}{Fs} = \\frac{G}{nF}$。不计绳重和摩擦时，还可以写成 $\\eta = \\frac{G}{G + G_{\\text{动}}}$。看看式子里有没有高度 $h$ 和时间 $t$。',
    explanation:
      '①A 中实际机械有自重和摩擦，要做额外功，所以 $W_{\\text{额}} > 0$、$W_{\\text{有}} < W_{\\text{总}}$，也就有 $\\eta < 100\\%$。\n②B 把做功快当成了效率高。老式柴油机功率大，效率却可能很低。小滑轮组功率小，效率也能达到 $90\\%$。\n③C 中不计绳重和摩擦，$\\eta = \\frac{G}{G + G_{\\text{动}}} = \\frac{1}{1 + G_{\\text{动}}/G}$。同一滑轮组的 $G_{\\text{动}}$ 不变，$G$ 越大，分母越接近 $1$，$\\eta$ 就越高。\n④D 中由 $\\eta = \\frac{Gh}{F \\cdot nh} = \\frac{G}{nF}$ 可见，提升高度 $h$ 约掉了，所以高度不影响效率。选 A、C、D。',
    pitfall_summary:
      '省力不一定效率高。比如动滑轮比定滑轮省力，但还要把动滑轮本身提起来，效率反而可能更低。功率大也只表示做功快。',
    core_understanding:
      '使用机械可以省力，但不能省功。机械效率告诉我们，做的总功里有多大一部分是有用功。',
    extension_tip:
      '如果改变滑轮组的绕线方式（比如把 $n = 2$ 改绕成 $n = 3$）来提升同一个重物（不计绳重和摩擦），机械效率会变高吗？（答：不变！更省力了，但绳端多走距离，额外功都是把同一个动滑轮提上去，$\\eta = \\frac{G}{G + G_{\\text{动}}}$ 与绕线股数 $n$ 无关。）',
    math_check: { kind: 'rule_verified', rule_note: 'A 实际机械必有额外功 η<100%，C 物重越大 η=G/(G+G动) 越大，D 效率与提升高度 h 无关；B 混淆独立物理量功率与机械效率' },
    verify: V,
  },
  {
    id: 'q.phy.lever-pulley-efficiency.6',
    topic_id: 'phy.lever-pulley-efficiency',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【概念辨析判断】某轻巧滑轮组的机械效率为 $\\eta_1 = 85\\%$、人拉绳的功率为 $P_1 = 60\\text{ W}$；工地上某大型燃油起重机的机械效率为 $\\eta_2 = 65\\%$、输出功率为 $P_2 = 6000\\text{ W}$。小芳分析说：“虽然大型起重机的功率远大于滑轮组（做功快得多），但滑轮组的机械效率更高，说明滑轮组所做的有用功占总功的比例更大。”小芳的分析正确吗？',
    correct_boolean: true,
    misconception_hint: '分别核对小芳说的两句话：① 6000 W > 60 W 是不是代表做功更快？② 85% > 65% 是不是代表有用功占总功的比例更大？',
    solving_tip: '先用功率（$P = W_{\\text{总}}/t$）比较做功快慢，再用机械效率（$\\eta = W_{\\text{有}}/W_{\\text{总}}$）比较有用功占总功的比例。',
    explanation:
      '①小芳说得对。做功快慢和有用功占多少是两回事。\n②因为 $P_2 = 6000\\text{ W} > P_1 = 60\\text{ W}$，起重机每秒做功比滑轮组多，所以做功更快。\n③因为 $\\eta_1 = 85\\% > \\eta_2 = 65\\%$，滑轮组每做 $100\\text{ J}$ 总功，就有 $85\\text{ J}$ 是有用功。这个比例比起重机的 $65\\%$ 高。\n④所以起重机功率大，滑轮组机械效率高，原说法正确。',
    pitfall_summary:
      '起重机做功快，不代表它的机械效率一定高。小滑轮组做的功虽然少，有用功占总功的比例却可能更大。',
    core_understanding:
      '功率有单位（$\\text{W}$），比的是每秒做多少功。机械效率没有单位，通常用百分数表示，比的是有用功占总功的比例。',
    extension_tip:
      '这台功率 $6000\\text{ W}$、机械效率 $65\\%$ 的起重机工作 $10\\text{ s}$，做的总功和有用功各是多少？（答：总功 $W_{\\text{总}} = Pt = 6000\\text{ W} \\times 10\\text{ s} = 60000\\text{ J}$，有用功 $W_{\\text{有}} = \\eta W_{\\text{总}} = 65\\% \\times 60000\\text{ J} = 39000\\text{ J}$。）',
    math_check: { kind: 'order_compare', left: '85 / 100', op: '>', right: '65 / 100' },
    verify: V,
  },
  {
    id: 'q.phy.lever-pulley-efficiency.7',
    topic_id: 'phy.lever-pulley-efficiency',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '用“一动一定”组成的滑轮组竖直匀速提升重 $G = 240\\text{ N}$ 的物体，绳子自由端从动滑轮挂钩出发绕过定滑轮后再连回动滑轮并向上拉出。已知动滑轮重 $G_{\\text{动}} = 60\\text{ N}$，物体被匀速提升高度 $h = 2\\text{ m}$（不计绳重和摩擦）。求拉力做的总功和该滑轮组的机械效率，请把解题步骤排成正确的先后顺序：',
    items: [
      {
        id: 'e3',
        label: '利用求出的拉力 $F$ 和绳端距离 $s$ 算出总功 $W_{\\text{总}} = Fs = 600\\text{ J}$，同时算出有用功 $W_{\\text{有}} = Gh = 480\\text{ J}$',
      },
      {
        id: 'e1',
        label: '在定、动滑轮之间画水平截线，根据“奇动偶定”（绳端从动滑轮引出）数出承担动滑轮的绳段数 $n = 3$',
      },
      {
        id: 'e4',
        label: '由求出的有用功与总功计算 $\\eta = \\frac{W_{\\text{有}}}{W_{\\text{总}}} \\times 100\\% = 80\\%$，并用 $\\frac{G}{G + G_{\\text{动}}} = \\frac{240}{300} = 80\\%$ 复核',
      },
      {
        id: 'e2',
        label: '利用所得绳段数 $n = 3$，求出绳端移动距离 $s = nh = 6\\text{ m}$ 及绳端拉力 $F = \\frac{G + G_{\\text{动}}}{n} = 100\\text{ N}$',
      },
    ],
    correct_order: ['e1', 'e2', 'e3', 'e4'],
    misconception_hint: '先数承重绳段数 n，再算绳端距离 s 和拉力 F。算出总功 W总 和有用功 W有 后，才能求机械效率 η。',
    solving_tip: '先数出 $n$，才能求 $s$ 和 $F$。知道 $s$ 和 $F$ 才能算 $W_{\\text{总}}$。最后用 $W_{\\text{有}}$ 和 $W_{\\text{总}}$ 求 $\\eta$。',
    explanation:
      '①绳头系在动滑轮挂钩上，画一条线数出直接拉住动滑轮的绳段数 $n = 3$（`e1`）。\n②用 $n = 3$ 算绳端移动的距离 $s = 3 \\times 2\\text{ m} = 6\\text{ m}$。不计绳重和摩擦，算出拉力 $F = (240 + 60) \\div 3 = 100\\text{ N}$（`e2`）。\n③分别算总功 $W_{\\text{总}} = 100\\text{ N} \\times 6\\text{ m} = 600\\text{ J}$ 和有用功 $W_{\\text{有}} = 240\\text{ N} \\times 2\\text{ m} = 480\\text{ J}$（`e3`）。\n④用有用功除以总功，得到机械效率 $\\eta = 80\\%$，再检查结果（`e4`）。',
    pitfall_summary:
      '数 $n$ 时，要看有几段绳直接拉着动滑轮。别把绕过定滑轮向下拉的绕法（$n = 2$）和这道题向上拉的绕法（$n = 3$）弄混。',
    core_understanding:
      '一个动滑轮配一个定滑轮，绳头固定在定滑轮上时 $n = 2$，人向下拉。绳头固定在动滑轮上时 $n = 3$，人向上拉。不计绳重和摩擦时，前一种拉力是总重的一半，后一种能省三分之二的力。',
    extension_tip:
      '如果把这组滑轮改按 $n = 2$ 的方式绕线，还是提升这个 $240\\text{ N}$ 的重物（不计绳重和摩擦），绳端拉力会变成多少？（答：$F\' = \\frac{240 + 60}{2} = 150\\text{ N}$，拉力变大了，但好处是人可以站在地面向下拉绳子。）',
    math_check: { kind: 'rational_eval', expression: '((240 * 2) / (((240 + 60) / 3) * (3 * 2))) * 100', expected: '80' },
    verify: V,
  },
  {
    id: 'q.phy.lever-pulley-efficiency.8',
    topic_id: 'phy.lever-pulley-efficiency',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将下列四种常见简单机械或工具的使用场景，与它们对应的杠杆实质及省力、省距离特点一一配对：',
    left_items: [
      { id: 'l1', label: '用羊角锤撬起钉在木板里的铁钉' },
      { id: 'l2', label: '用食品夹（或镊子）夹取盘中的食物' },
      { id: 'l3', label: '利用旗杆顶端的单只定滑轮匀速拉起国旗（不计摩擦）' },
      { id: 'l4', label: '利用单只动滑轮竖直匀速提起沙袋（不计绳重和摩擦，沙袋重远大于滑轮重）' },
    ],
    right_options: [
      { id: 'r1', label: '费力杠杆（$l_1 < l_2$）：费力但省距离，手指小幅移动即可让夹尖大幅开合' },
      { id: 'r2', label: '实质为 $l_1 = 2 l_2$ 的省力杠杆：$F = \\frac{1}{2}(G + G_{\\text{动}})$，省力但费一倍距离（$s = 2h$），不能改方向' },
      { id: 'r3', label: '省力杠杆（$l_1 > l_2$）：手握长柄使动力臂远大于阻力臂，省力但费距离' },
      { id: 'r4', label: '既能省一半的力，又能省一半的距离，从而帮人省掉一半的功' },
      { id: 'r5', label: '实质为等臂杠杆（$l_1 = l_2$）：不省力也不省距离（$s = h$），但可以改变施力方向' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r1' },
      { left_id: 'l3', right_id: 'r5' },
      { left_id: 'l4', right_id: 'r2' },
    ],
    misconception_hint: '想想功的原理：省力就要多走一段距离，少走一段距离就得多用力。使用机械能省功吗？',
    solving_tip: '先找支点，再比较动力臂和阻力臂。定滑轮的支点在圆心，动滑轮的支点在轮边，直径与半径之比是 $2:1$。',
    explanation:
      '①羊角锤撬钉子时，锤头和木板的接触处是支点。手握长柄，$l_1 > l_2$，省力但费距离（`r3`）。\n②食品夹或镊子的支点在尾端，手按中间，夹尖在前端。因为 $l_1 < l_2$，所以费力但省距离（`r1`）。\n③定滑轮的支点在轴心，两条力臂都等于半径（$l_1 = l_2$）。它不省力，但能改变用力方向，比如向下拉绳升旗（`r5`）。\n④动滑轮的支点在绳和轮相切的地方。动力臂是直径，阻力臂是半径（$l_1 = 2 l_2$），所以省力，但 $s = 2h$，费距离（`r2`）。机械不能省功，所以不选 `r4`。',
    pitfall_summary:
      '别把动滑轮的圆心当成支点。把动滑轮看成杠杆，这一刻的支点在滑轮和固定一侧绳子的接触处。动力臂是直径 $2R$，阻力臂是半径 $R$，所以理想情况下能省一半力。',
    core_understanding:
      '滑轮和轮轴都可以看成能连续转动的杠杆。使用简单机械，省力就费距离，省距离就费力，不能省功。',
    extension_tip:
      '理发师剪头发的剪刀（刀刃长、手柄短）和铁匠剪铁皮的剪刀（刀刃短、手柄长），哪个是省力杠杆、哪个是费力杠杆？（答：剪铁皮需要大劲儿，手柄长刀刃短 $l_1 > l_2$，是省力杠杆；理发阻力小但追求一剪刀剪一长排，手柄短刀刃长 $l_1 < l_2$，是省距离的费力杠杆。）',
    math_check: { kind: 'rule_verified', rule_note: '羊角锤 l1>l2 配 r3，食品夹 l1<l2 配 r1，定滑轮等臂配 r5，动滑轮 l1=2l2 配 r2，r4 违背功的原理' },
    verify: V,
  },
  {
    id: 'q.phy.lever-pulley-efficiency.9',
    topic_id: 'phy.lever-pulley-efficiency',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '用承担动滑轮水平绳段数 $n = 2$ 的滑轮组，在水平地面上匀速拉动重 $G = 400\\text{ N}$ 的货箱。已知货箱与水平地面间的滑动摩擦力 $f = 120\\text{ N}$，绳子自由端的水平拉力 $F = 75\\text{ N}$，在 $5\\text{ s}$ 内货箱沿水平方向匀速前进了 $s_{\\text{物}} = 3\\text{ m}$。下面是小刚求该滑轮组机械效率的解题步骤，请找出**最早出错**的一步并选出正确改法：',
    steps: [
      { id: 's1', label: '步骤一：由承重水平绳段数 $n = 2$ 求绳端移动距离 $s_{\\text{绳}} = n s_{\\text{物}} = 2 \\times 3\\text{ m} = 6\\text{ m}$' },
      { id: 's2', label: '步骤二：求绳端水平拉力做的总功 $W_{\\text{总}} = F s_{\\text{绳}} = 75\\text{ N} \\times 6\\text{ m} = 450\\text{ J}$' },
      { id: 's3', label: '步骤三：求滑轮组对货箱做的有用功 $W_{\\text{有}} = G s_{\\text{物}} = 400\\text{ N} \\times 3\\text{ m} = 1200\\text{ J}$' },
      { id: 's4', label: '步骤四：求机械效率 $\\eta = \\frac{W_{\\text{有}}}{W_{\\text{总}}} \\times 100\\% = \\frac{1200\\text{ J}}{450\\text{ J}} \\times 100\\% \\approx 266.7\\%$' },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label: '步骤一算错了，水平拉动时绳端移动距离等于货箱移动距离 $s_{\\text{绳}} = 3\\text{ m}$，总功应为 $225\\text{ J}$',
        math_value: '160',
        misconception:
          '把滑轮组的距离关系弄错了；只要有 2 段水平绳子承担动滑轮，无论竖直还是水平拉动都满足 s绳 = 2s物 = 6 m。',
      },
      {
        key: 'B',
        label: '步骤三应改为克服地面滑动摩擦力做有用功：$W_{\\text{有}} = f s_{\\text{物}} = 120\\text{ N} \\times 3\\text{ m} = 360\\text{ J}$（最终机械效率 $\\eta = 80\\%$）',
        math_value: '80',
      },
      {
        key: 'C',
        label: '步骤三应先用物重减去摩擦力，改写为 $W_{\\text{有}} = (G - f) s_{\\text{物}} = (400\\text{ N} - 120\\text{ N}) \\times 3\\text{ m} = 840\\text{ J}$',
        math_value: '560/3',
        misconception:
          '货箱在水平地面移动时，竖直向下的重力与水平位移垂直，重力做功为 0 J，不能把竖直方向的 G 和水平方向的 f 相减。',
      },
      {
        key: 'D',
        label: '步骤三无误，错在步骤四把分子分母写反了，应改为 $\\eta = \\frac{450\\text{ J}}{1200\\text{ J}} \\times 100\\% = 37.5\\%$',
        math_value: '75/2',
        misconception:
          '算出效率超过 100%，就把分子和分母颠倒，想凑出小于 1 的数。其实算错的是有用功，水平拉箱子时重力 G 不做功。',
      },
    ],
    correct_option: 'B',
    misconception_hint: '货箱在水平地面上移动，重力却竖直向下。重力做功了吗？拉着货箱向前滑时，要克服哪个力？',
    solving_tip: '如果算出 $\\eta > 100\\%$，先检查有用功是不是算错了。货箱水平移动，拉力要克服的是摩擦力 $f$，不是重力。',
    explanation:
      '①前两步都对。有 $n = 2$ 段绳拉动滑轮，所以绳端移动了 $s_{\\text{绳}} = 2 \\times 3\\text{ m} = 6\\text{ m}$，总功是 $W_{\\text{总}} = 75\\text{ N} \\times 6\\text{ m} = 450\\text{ J}$。\n②最早错在第 3 步。货箱水平移动，重力 $G = 400\\text{ N}$ 竖直向下，不做功。货箱匀速运动，水平拉力等于摩擦力 $f = 120\\text{ N}$，所以有用功是 $W_{\\text{有}} = f s_{\\text{物}} = 120\\text{ N} \\times 3\\text{ m} = 360\\text{ J}$。\n③把它代入第 4 步，得到机械效率 $\\eta = \\frac{360\\text{ J}}{450\\text{ J}} \\times 100\\% = 80\\%$。用 $\\eta = \\frac{f}{nF} = \\frac{120}{2 \\times 75} = 80\\%$ 验算，结果相同。',
    pitfall_summary:
      '看到滑轮组就用 $W_{\\text{有}} = Gh$，会把水平拉动也当成竖直提升。有用功要看想让物体怎样移动。竖直提升用 $Gh$，水平拉动要克服摩擦力，用 $f s_{\\text{物}}$。',
    core_understanding:
      '竖直提升要克服重力（$\\eta = \\frac{G}{nF}$），水平拉动要克服地面的摩擦力（$\\eta = \\frac{f}{nF}$）。两种情况都要克服滑轮轴处的摩擦和绳子与滑轮之间的摩擦，竖直提升时还要提起动滑轮。',
    extension_tip:
      '在这 $5\\text{ s}$ 的水平拉动过程中，绳端拉力做功的功率 $P$ 和克服滑轮自身摩擦所做的额外功 $W_{\\text{额}}$ 各是多少？（答：拉力功率 $P = \\frac{W_{\\text{总}}}{t} = \\frac{450\\text{ J}}{5\\text{ s}} = 90\\text{ W}$；额外功 $W_{\\text{额}} = W_{\\text{总}} - W_{\\text{有}} = 450\\text{ J} - 360\\text{ J} = 90\\text{ J}$。）',
    math_check: { kind: 'rational_eval', expression: '((120 * 3) / (75 * (2 * 3))) * 100', expected: '80' },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'physics-work',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
