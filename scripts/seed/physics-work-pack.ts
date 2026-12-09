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
    name: '力学中的功（W=Fs）不做功判定与机械功率（P=W/t=Fv）',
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
        "物理学中的“做功”要同时满足两个条件：有力作用在物体上；物体在这个力的方向上移动了距离。所以有三种不做功的情况：用力推石头没推动（有力没距离）；足球离开脚后靠惯性滚动（有距离没力）；提着水桶在水平地面上走（提力竖直向上，距离沿水平方向，力和距离垂直）。功率 $P = \\frac{W}{t}$ 表示做功的快慢，不是做功的多少；物体匀速运动时，还可以用 $P = Fv$ 计算（$v$ 的单位用 $\\text{m/s}$）。",
      core_rules: [
        '做功两要素与三零口诀：必须“有力 $F$”且“沿 $F$ 方向有距离 $s$”；推而不动（$s=0$）、离开手脚靠惯性滑行（$F=0$）、提物平走力距垂直（$F \\perp s$）全都做功为 $0\\text{ J}$。',
        '功的计算与同向配套：$W = Fs$（竖直提升克服重力 $W = Gh$，水平克服摩擦 $W = fs$；$F$ 用 $\\text{N}$，$s$ 用 $\\text{m}$，算出的功才是焦耳 $\\text{J}$）。',
        '功率双公式：$P = \\frac{W}{t}$（定义式，一切过程通用）与 $P = Fv$（匀速直线运动推导式，$v$ 必须用 $\\text{m/s}$，若给 $\\text{km/h}$ 先除以 $3.6$）。',
        '功与功率规则辨析：功 $W$ 是“做了多少”，功率 $P$ 是“做得多快”（$1\\text{ W} = 1\\text{ J/s}$）；功率大的机器做功快，但时间短时总功不一定多。',
      ],
      steps: [
        '先圈出题目问的是“哪个力”做的功：问重力做功就只找竖直方向升降的高度 $h$；问推力或拉力做功就找沿推拉方向移动的距离 $s$。',
        '动笔算之前先筛查“零功陷阱”：静止不动、手脚已脱离靠惯性飞出、力与运动方向垂直（如水平运动时的重力和支持力），直接写 $W = 0\\text{ J}$。',
        '把所有单位先换算成国际单位：质量 $\\text{g} \\div 1000 \\rightarrow \\text{kg}$ 算 $G = mg$，距离 $\\text{cm} \\div 100 \\rightarrow \\text{m}$，时间 $\\text{min} \\times 60 \\rightarrow \\text{s}$，速度 $\\text{km/h} \\div 3.6 \\rightarrow \\text{m/s}$。',
        '选对功率路径：已知功和时间用 $P = \\frac{W}{t}$；已知匀速速度和牵引力（或由二力平衡知 $F = f$）直接用 $P = Fv$；恒定功率汽车上坡减速则用 $F = \\frac{P}{v}$ 判断牵引力变大。',
      ],
      pitfall:
        '看到“运动员用 $100\\text{ N}$ 的力踢球，球在草地上滚了 $25\\text{ m}$”，就顺手算踢力做功 $100 \\times 25 = 2500\\text{ J}$。其实球离开脚后靠惯性滚动，脚对球已无作用力，滚动这 $25\\text{ m}$ 过程中踢力做功为 $0\\text{ J}$！',
      parent_tip:
        '让孩子拎着装满书的书包先站在原地 $5\\text{ s}$，再沿客厅平走 $3\\text{ m}$，最后把书包拎上书桌，分别说出三个阶段手向上的提力有没有做功及理由。',
      worked_example: {
        problem:
          '仓库管理员先把质量为 15 kg 的货箱从地面竖直匀速搬到 1.2 m 高的平板车上，用时 3 s；随后用 50 N 的水平推力推着平板车在水平地面上匀速前进了 18 m，用时 12 s（取 g = 10 N/kg）。求：(1) 搬上车过程中克服货箱重力做的功及功率；(2) 水平推行过程中，货箱重力做的功以及水平推力做功的功率。',
        walkthrough: [
          '分段对号入座：(1) 搬上车时竖直向上移动 $h = 1.2\\text{ m}$，货箱重力 $G = mg = 15\\text{ kg} \\times 10\\text{ N/kg} = 150\\text{ N}$。',
          '求搬运功与功率：$W_1 = Gh = 150\\text{ N} \\times 1.2\\text{ m} = 180\\text{ J}$，功率 $P_1 = \\frac{W_1}{t_1} = \\frac{180\\text{ J}}{3\\text{ s}} = 60\\text{ W}$。',
          '判水平阶段重力功：平板车水平前进 $18\\text{ m}$ 时，货箱在竖直方向没有移动距离（重力方向与位移垂直），所以货箱重力做功 $W_G = 0\\text{ J}$。',
          '求水平推力功率：水平推力与水平位移同向，$W_2 = Fs = 50\\text{ N} \\times 18\\text{ m} = 900\\text{ J}$，$P_2 = \\frac{900\\text{ J}}{12\\text{ s}} = 75\\text{ W}$；用 $v = \\frac{18\\text{ m}}{12\\text{ s}} = 1.5\\text{ m/s}$、$P_2 = Fv = 50\\text{ N} \\times 1.5\\text{ m/s} = 75\\text{ W}$ 复核完全一致。',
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
          '推导式 $P = Fv$ 得出瓦特（$1\\text{ W} = 1\\text{ N}\\cdot\\text{m/s}$）的前提是速度 $v$ 必须用 $\\text{m/s}$；直接拿 $\\text{km/h}$ 去乘牛顿，结果会凭空放大 $3.6$ 倍。',
      },
      quick_checks: [
        {
          question:
            '甲吊车的功率为 $6000\\text{ W}$，乙吊车的功率为 $2000\\text{ W}$，能断定甲吊车做的功一定比乙吊车多吗？为什么？',
          answer:
            '不能断定。功率只表示做功的快慢（甲每秒做功比乙多），由 $W = Pt$ 可知总功多少同时取决于功率 $P$ 和工作时间 $t$；若甲只工作 $1\\text{ s}$ 而乙工作 $10\\text{ s}$，乙做的功反而更多。',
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
    name: '杠杆力臂平衡（F₁l₁=F₂l₂）、滑轮组与机械效率',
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
        "杠杆的平衡条件是 $F_1 l_1 = F_2 l_2$，力臂 $l$ 是支点到力的作用线的垂直距离——力斜着拉时，力臂会比杆长短。滑轮组中，承担动滑轮的绳子段数为 $n$，则绳端移动的距离 $s = nh$；不计绳重和摩擦时，$F = \\frac{G + G_{\\text{动}}}{n}$。机械效率 $\\eta = \\frac{W_{\\text{有}}}{W_{\\text{总}}} \\times 100\\%$，表示有用功占总功的比例，总小于 $100\\%$。竖直提升物体时，有用功是 $Gh$；在水平地面上拉物体时，有用功是克服摩擦力做的功 $f s_{\\text{物}}$。",
      core_rules: [
        '力臂与杠杆平衡：$F_1 l_1 = F_2 l_2$；力臂 $l$ 是支点 $O$ 到力的作用线的垂直距离（最小动力法：连支点与动力作用点得最长力臂，动力方向与之垂直）。',
        '滑轮组绳段与省力：只数动滑轮及挂钩承担的绳段数 $n$；距离与速度恒满足 $s = nh$、$v_{\\text{绳}} = n v_{\\text{物}}$；仅在不计绳重和摩擦时 $F = \\frac{G + G_{\\text{动}}}{n}$。',
        '机械效率双场景规则：竖直提升 $\\eta = \\frac{W_{\\text{有}}}{W_{\\text{总}}} = \\frac{Gh}{Fs} = \\frac{G}{nF}$（不计绳重摩擦时 $\\eta = \\frac{G}{G + G_{\\text{动}}}$）；水平拉动 $\\eta = \\frac{f s_{\\text{物}}}{F s_{\\text{绳}}} = \\frac{f}{nF}$。',
        '提效规律：任何实际机械都有额外功，故 $\\eta < 100\\%$；同一滑轮组提升物重 $G$ 越大、或减轻动滑轮重并减小摩擦，$\\eta$ 越高（与提升高度 $h$、匀速快慢无关）。',
      ],
      steps: [
        '画力臂与求杠杆力：“一找支点 $O$，二延力的作用线，三从 $O$ 作垂线标直角”；若拉力由竖直变倾斜，力臂变短，维持平衡所需的拉力必定变大。',
        '判三类杠杆看力臂比：$l_1 > l_2$ 省力费距离（撬棒、羊角锤）；$l_1 < l_2$ 费力省距离（镊子、筷子、钓鱼竿）；$l_1 = l_2$ 等臂（天平、定滑轮）。',
        '解滑轮组先画截线定 $n$：$s = nh$ 无条件成立；再看题干是否写明“不计绳重和摩擦”——未写明时严禁套 $G_{\\text{动}} = nF - G$，必须由 $W_{\\text{额}} = Fs - Gh$ 求额外功。',
        '算机械效率先辨“竖直还是水平”：竖直提升用物重 $G$ 算 $W_{\\text{有}} = Gh$（若物体浸没水中打捞，挂钩有效拉力为 $G - F_{\\text{浮}}$）；水平拉动用地面摩擦力 $f$ 算 $W_{\\text{有}} = f s_{\\text{物}}$，物重 $G$ 是干扰项。',
      ],
      pitfall:
        '两大高频失分点：① 拉力与杠杆不垂直时，仍把支点到作用点的杆长 $OA$ 当作力臂代入 $F_1 l_1 = F_2 l_2$；② 水平滑轮组拉重 $400\\text{ N}$、受摩擦力 $80\\text{ N}$ 的木箱时，误用物重算有用功 $W_{\\text{有}} = G s_{\\text{物}}$，算出超过 $100\\%$ 的荒谬机械效率。',
      parent_tip:
        '拿厨房里的食品夹（或筷子）和开瓶器（或指甲刀主臂）给孩子比划：找出支点位置，让孩子解释为什么食品夹做成“费力杠杆”反而更好用（手指捏一点点，夹尖就能张合很大距离）。',
      worked_example: {
        problem:
          '建筑工人用“一动一定”组成的滑轮组（承担动滑轮的绳段数 n = 3）将重 G = 540 N 的砖块在 10 s 内竖直匀速提升了 h = 2 m，绳子自由端所用的拉力为 F = 200 N（不计绳重和滑轮轴处摩擦）。求：(1) 绳子自由端移动的距离 s 及拉力做功的功率 P；(2) 滑轮组的机械效率 η；(3) 动滑轮重 G动，并判断改提 740 N 砖块时机械效率如何变化。',
        walkthrough: [
          '由 $n = 3$ 求绳端距离、总功与功率：$s = nh = 3 \\times 2\\text{ m} = 6\\text{ m}$，$W_{\\text{总}} = Fs = 200\\text{ N} \\times 6\\text{ m} = 1200\\text{ J}$，$P = \\frac{W_{\\text{总}}}{t} = \\frac{1200\\text{ J}}{10\\text{ s}} = 120\\text{ W}$。',
          '竖直提升求有用功与机械效率：$W_{\\text{有}} = Gh = 540\\text{ N} \\times 2\\text{ m} = 1080\\text{ J}$，$\\eta = \\frac{W_{\\text{有}}}{W_{\\text{总}}} \\times 100\\% = \\frac{1080\\text{ J}}{1200\\text{ J}} \\times 100\\% = 90\\%$（用 $\\frac{G}{nF} = \\frac{540}{3 \\times 200} = 90\\%$ 验算一致）。',
          '不计绳重和摩擦求动滑轮重：由 $F = \\frac{G + G_{\\text{动}}}{n}$ 得 $G_{\\text{动}} = nF - G = 3 \\times 200\\text{ N} - 540\\text{ N} = 60\\text{ N}$。',
          '判断提效变化：改提 $G\' = 740\\text{ N}$ 时，同一滑轮组 $G_{\\text{动}} = 60\\text{ N}$ 不变，新效率 $\\eta\' = \\frac{740}{740 + 60} \\times 100\\% = 92.5\\% > 90\\%$，物重增大，机械效率变大。',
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
          '把“支点到力的作用点的杆长”误当成“力臂”；力倾斜时作用线不垂直于杆，垂线段（力臂）一定小于斜边（杆长），直接代杆长会把拉力少算一半。',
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
          '把“手觉得累”当成了做功；提力方向竖直向上，而水桶沿水平方向移动，力与移动方向垂直，在提力方向上没有距离，做功为 0 J。',
      },
      {
        key: 'B',
        label: '叉车用竖直向上的托力将重 $2000\\text{ N}$ 的货盘缓慢举高了 $1.5\\text{ m}$（叉车对货盘的托力）',
      },
      {
        key: 'C',
        label: '足球离开运动员的脚后，在水平草坪上继续向前滚动了 $18\\text{ m}$（滚动过程中运动员脚对球的踢力）',
        misconception:
          '混淆了踢球瞬间与离脚后的阶段；球离开脚后靠惯性向前滚动，此时脚与球已脱离，脚对球的踢力为 0 N（有距无力，做功为 0 J）。',
      },
      {
        key: 'D',
        label: '工人用 $300\\text{ N}$ 的水平力推静止在地面上的大木箱，木箱纹丝未动（工人对木箱的推力）',
        misconception:
          '只看到有力作用，忽略了做功的第二个必要因素；木箱静止未动，沿推力方向移动的距离 s = 0 m（有力无距，劳而无功）。',
      },
    ],
    correct_option: 'B',
    solving_tip: '紧扣力学做功的“双必要条件”逐项排查：① 此时此刻该力还在不在？② 沿这个力的方向有没有移动距离？',
    explanation:
      '① A 项提力竖直向上、移动方向水平，属于“力与位移垂直”，提力做功为 $0\\text{ J}$；② B 项叉车对货盘有竖直向上的托力，且货盘在竖直向上方向移动了 $1.5\\text{ m}$，同时满足“有力”且“在该力方向上有距离”，托力做功 $W = 2000\\text{ N} \\times 1.5\\text{ m} = 3000\\text{ J}$；③ C 项球离脚后靠惯性滚动（有距无力，$F = 0$），D 项推而不动（有力无距，$s = 0$），均不做功。故选 B。',
    pitfall_summary:
      '不要凭“人累不累”或“物体动没动”凭感觉判做功：力与运动方向必须同在一条线上（不垂直），且力与距离必须发生在同一时间段内。',
    core_understanding:
      '力学做功两要素缺一不可：作用在物体上的力 $F$，以及物体在“这个力 $F$ 的方向上”移动的距离 $s$。',
    extension_tip:
      '家长追问：“如果提着水桶走上三楼楼梯，手对水桶向上的提力做功了吗？”（答：做功了！上楼时水桶在竖直向上的方向上升高了楼层高度 $h$，有力且在力的方向上有距离。）',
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
    solving_tip: '把运动拆成“竖直上升 $6\\text{ m}$”和“水平平移 $10\\text{ m}$”两段，注意钢绳拉力始终竖直向上，水平平移段不要盲目相乘。',
    explanation:
      '① 先由二力平衡求钢绳竖直向上的拉力：$F = G = mg = 400\\text{ kg} \\times 10\\text{ N/kg} = 4000\\text{ N}$；② 第一段竖直匀速上升 $h = 6\\text{ m}$，移动方向与拉力同向，拉力做功 $W_1 = Fh = 4000\\text{ N} \\times 6\\text{ m} = 24000\\text{ J}$；③ 第二段水平匀速平移 $10\\text{ m}$，钢绳拉力竖直向上，与水平移动方向垂直，在拉力方向上没有距离，故 $W_2 = 0\\text{ J}$；④ 全程拉力做功 $W = W_1 + W_2 = 24000\\text{ J}$。',
    pitfall_summary:
      '最易错把两段路程直接相加算成 $4000\\text{ N} \\times (6\\text{ m} + 10\\text{ m}) = 64000\\text{ J}$，忽略了水平平移 $10\\text{ m}$ 与竖直拉力垂直、不做功。',
    core_understanding:
      '用 $W = Fs$ 计算功具有严格的“同向性”：竖直方向的拉力只对竖直方向移动的距离做功，水平位移是典型的干扰条件。',
    extension_tip:
      '家长追问：“若起重机接着又吊着这件 $400\\text{ kg}$ 的配件竖直匀速下降 $2\\text{ m}$，下降这段重力做了多少功？”（答：重力方向竖直向下，与下降位移同向，重力做功 $W_G = 4000\\text{ N} \\times 2\\text{ m} = 8000\\text{ J}$。）',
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
    solving_tip: '看到“平直公路匀速行驶 + 速度”，立即联想到“二力平衡求牵引力 $F = f$”与功率推导式“$P = Fv$”，注意两处单位换算。',
    explanation:
      '① 物流车匀速直线行驶，水平方向牵引力与阻力二力平衡：$F = f = 0.08 G = 0.08 \\times 1.5\\times 10^4\\text{ N} = 1200\\text{ N}$；② 将速度换算为国际单位：$v = 54\\text{ km/h} = 54 \\div 3.6\\text{ m/s} = 15\\text{ m/s}$；③ 代入匀速功率公式：$P = Fv = 1200\\text{ N} \\times 15\\text{ m/s} = 18000\\text{ W}$；④ 换算为千瓦：$18000\\text{ W} = 18\\text{ kW}$。',
    pitfall_summary:
      '两处单位错误：一是忘记把 $54\\text{ km/h}$ 除以 $3.6$ 化成 $15\\text{ m/s}$；二是算出 $18000\\text{ W}$ 后没看清空格后的单位是 $\\text{kW}$，漏除以 $1000$。',
    core_understanding:
      '匀速运动时 $P = \\frac{W}{t} = \\frac{Fs}{t} = Fv$，只需知道平衡阻力和国际单位下的速度就能一步求出功率，无需假设行驶时间。',
    extension_tip:
      '家长追问：“这辆物流车按 $18\\text{ kW}$ 的功率继续匀速行驶 $100\\text{ s}$，牵引力一共做了多少焦的功？”（答：$W = Pt = 18000\\text{ W} \\times 100\\text{ s} = 1.8\\times 10^6\\text{ J}$。）',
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
          '误以为匀速拉得越快滑动摩擦力就越大；其实压力和接触面粗糙程度都没变，滑动摩擦力不变，两次平衡拉力相等 F₁ = F₂。',
      },
      {
        key: 'B',
        label: '两次移动距离相同、做功相同，所以拉力做功的功率也相等（$P_1 = P_2$）',
        misconception:
          '把做功多少 W 与做功快慢 P 混为一谈；两次做功相等，但第二次用时只有第一次的一半，功率应是第一次的 2 倍。',
      },
      {
        key: 'C',
        label: '第一次拉动的时间更长，所以第一次拉力做的功更多（$W_1 > W_2$）',
        misconception:
          '误以为拉的时间越久做功就一定越多；由 W = Fs 可知，当拉力 F 和移动距离 s 都相等时，做功多少与耗时无关。',
      },
      {
        key: 'D',
        label: '两次水平拉力相等（$F_1 = F_2$）、做功相等（$W_1 = W_2$），且功率之比 $P_1 : P_2 = 1 : 2$',
      },
    ],
    correct_option: 'D',
    solving_tip: '按“摩擦力决定因素 → 二力平衡定拉力 $F$ → $W = Fs$ 比功 → $P = W/t$ 比功率”四步链条逐层推理。',
    explanation:
      '① 同一木块在同一水平桌面上滑动，压力与接触面粗糙程度均不变，故滑动摩擦力 $f$ 不变；两次均做匀速直线运动，由二力平衡知 $F_1 = F_2 = f$；② 两次水平移动距离均为 $s = 0.8\\text{ m}$，由 $W = Fs$ 知两次拉力做功相等，即 $W_1 = W_2$；③ 由 $P = \\frac{W}{t}$ 知，做功相等时功率与时间成反比，$\\frac{P_1}{P_2} = \\frac{t_2}{t_1} = \\frac{2\\text{ s}}{4\\text{ s}} = \\frac{1}{2}$。故选 D。',
    pitfall_summary:
      '中考常把这道题包装成 $s$-$t$ 图像（两条陡缓不同的斜线）：不要看图线更陡就以为拉力更大，匀速直线运动时拉力的大小只看摩擦力变没变！',
    core_understanding:
      '滑动摩擦力与匀速运动的快慢无关；相同距离下“快拉”与“慢拉”做的功一样多，只是“快拉”耗时短、功率更大。',
    extension_tip:
      '家长追问：“如果第二次用同样的时间 $4\\text{ s}$ 匀速拉动了 $1.6\\text{ m}$，那么两次拉力 $F_1 : F_2$ 和做功 $W_1 : W_2$ 各是多少？”（答：拉力仍相等 $F_1 : F_2 = 1 : 1$；第二次距离翻倍，故做功 $W_1 : W_2 = 1 : 2$。）',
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
        misconception: '功率只表示做功快慢（单位时间做的功），不知道工作时间长短就无法判断总功 W = Pt 的多少。',
      },
      {
        key: 'B',
        label: '把重 $20\\text{ N}$ 的木块沿长 $5\\text{ m}$、高 $2\\text{ m}$ 的斜面推到顶端，克服木块重力做的功是 $40\\text{ J}$（而不是 $100\\text{ J}$）',
      },
      {
        key: 'C',
        label: '物体只要受到力的作用并且运动了一段距离，这个力就一定对物体做了功',
        misconception: '漏掉了“在这个力的方向上”这一关键限制：当力的方向与运动方向垂直时（如水平滚动小球的重力），该力不做功。',
      },
      {
        key: 'D',
        label: '汽车发动机输出功率保持恒定时，上陡坡换低速挡减小行驶速度 $v$，是为了增大牵引力 $F$',
      },
    ],
    correct_options: ['B', 'D'],
    misconception_hint: '逐条核对：功看“同向力×同向距离”，功率看“快慢”而非“总量”，定功率爬坡用 P = Fv 分析。',
    solving_tip: '紧抓三个核心辨析：功率是快慢不是多少、克服重力做功只认竖直高度 $h$、恒定功率下 $F$ 与 $v$ 成反比。',
    explanation:
      '① A 错：由 $W = Pt$ 知做功多少由功率和时间共同决定，功率大只代表做功快；② B 对：重力方向竖直向下，克服重力做功只看竖直方向升高的高度 $h = 2\\text{ m}$，$W_G = Gh = 20\\text{ N} \\times 2\\text{ m} = 40\\text{ J}$（$5\\text{ m}$ 是沿斜面推力方向的距离）；③ C 错：若力与运动方向垂直，力对物体不做功；④ D 对：由 $P = Fv$ 知功率 $P$ 一定时，减小速度 $v$ 可增大牵引力 $F$。故正确选项为 B、D。',
    pitfall_summary:
      '斜面问题中最容易把“物重 $G$”和“斜面长 $s$”乱乘在一起（$20 \\times 5 = 100\\text{ J}$）——记住：$G$ 配竖直高度 $h$，沿斜面的推力 $F$ 才配斜面长 $s$！',
    core_understanding:
      '每一个力都有自己的方向账本：算哪个力的功，就只能乘物体在“那个力方向上”走过的距离。',
    extension_tip:
      '家长追问：“B 选项中如果沿斜面向上的推力是 $10\\text{ N}$，推力做了多少功？多出来的功去哪了？”（答：推力做功 $W_{\\text{总}} = Fs = 10\\text{ N} \\times 5\\text{ m} = 50\\text{ J}$；比克服重力做的 $40\\text{ J}$ 多出的 $10\\text{ J}$，用来克服斜面摩擦力做额外功了。）',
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
    solving_tip: '不要被甲的 $3000\\text{ J}$ 比 $800\\text{ J}$ 大迷惑，分别用 $P = \\frac{W}{t}$ 算出甲、乙每秒做的功再比快慢。',
    explanation:
      '① 比做功多少看总功 $W$：$W_{\\text{甲}} = 3000\\text{ J} > W_{\\text{乙}} = 800\\text{ J}$，故甲做功更多；② 比做功快慢看功率 $P = \\frac{W}{t}$：$P_{\\text{甲}} = \\frac{3000\\text{ J}}{10\\text{ s}} = 300\\text{ W}$，$P_{\\text{乙}} = \\frac{800\\text{ J}}{2\\text{ s}} = 400\\text{ W}$；③ 因为 $400\\text{ W} > 300\\text{ W}$，乙每秒做功 $400\\text{ J}$ 比甲每秒做功 $300\\text{ J}$ 更快，所以功率更大的是乙机器。',
    pitfall_summary:
      '看到 $3000\\text{ J} > 800\\text{ J}$ 就直觉以为甲也更快，忘了甲花的时间是乙的 $5$ 倍；比较做功快慢必须化成“相同时间内比做功”（即功率）。',
    core_understanding:
      '功率之于做功，就像速度之于路程：路程远不一定跑得快，做功多也不一定功率大，比快慢必须除以时间 $t$。',
    extension_tip:
      '家长追问：“如果让乙机器也连续工作 $10\\text{ s}$，它能做多少焦的功？”（答：$W\' = P_{\\text{乙}} t = 400\\text{ W} \\times 10\\text{ s} = 4000\\text{ J}$，相同时间内功率大的乙做功确实比甲的 $3000\\text{ J}$ 多。）',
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
    solving_tip: '盯紧题目限定的时间段——“实心球离开手后在空中飞行的过程中”，检查推力 $F$ 在这一过程里是否为零。',
    explanation:
      '① 判断：错误！② 原因分析：做功要求力与距离发生在同一过程中；实心球一旦离开手，手与球不再接触，手对球的推力立即变为 $F = 0\\text{ N}$，球在空中向前飞行 $9\\text{ m}$ 靠的是自身的惯性；③ 结论：在空中飞行阶段属于“有距离无推力”，手对实心球做的功为 $W = 0\\text{ J}$（手只在球未离手前推球加速的那一小段距离内做了功）。',
    pitfall_summary:
      '凡是“踢出去的足球、投出去的铅球/篮球、滑出去的冰壶”，只要问离手/离脚之后的滑行或飞行过程，人对该物体做的功一律是 $0\\text{ J}$！',
    core_understanding:
      '“惯性不是力”直接决定了“靠惯性运动的过程没有推力做功”——力已经撤去，再远的距离也不能算到那个力头上。',
    extension_tip:
      '家长追问：“实心球从空中最高点落回地面的过程中，有没有哪个力对实心球做了功？”（答：重力做了功！地球对球的重力 $20\\text{ N}$ 始终存在且竖直向下，球下落时在竖直向下方向移动了距离，因此重力做了功。）',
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
    misconception_hint: '把三种不做功（有力无距、有距无力、力距垂直）分清，不要被“50 N × 10 m = 500 J”凑数字的干扰项骗到。',
    solving_tip: '对每个情境先标出“力的方向”和“运动方向”：垂直选“力距垂直”，离手选“有距无力”，没动选“有力无距”，同向才算 $W = Fs$。',
    explanation:
      '① 情境一（背书包水平走）：重力竖直向下，位移沿水平方向，二者垂直，竖直方向无距离，配“不做功——力与距离垂直”；② 情境二（冰壶离手滑行）：手已离开冰壶，推力为 $0\\text{ N}$，配“不做功——有距离无力”；③ 情境三（推巨石未动）：$s = 0\\text{ m}$，配“不做功——有力无距离”；④ 情境四（竖直吊高货物）：拉力与位移均竖直向上，做功 $W = 2000\\text{ N} \\times 3\\text{ m} = 6000\\text{ J}$。干扰项把互相垂直的 $50\\text{ N}$ 和 $10\\text{ m}$ 强行相乘，是典型错误。',
    pitfall_summary:
      '做题时最忌看到题干里有一个“牛顿”和一个“米”就条件反射乘起来——动笔相乘前必须先过“是否同体、同时、同方向”三道安检！',
    core_understanding:
      '三种不做功情形正好对应违背做功两要素的三种方式：$s = 0$（推而不动）、$F = 0$（惯性滑行）、$F \\perp s$（平走提重物）。',
    extension_tip:
      '家长追问：“在冰壶滑行 $20\\text{ m}$ 慢慢停下来的过程中，冰面对冰壶的滑动摩擦力做功了吗？”（答：摩擦力做功了！滑动摩擦力水平向后阻碍冰壶运动，与水平滑行距离在同一直线上，摩擦力做功消耗了冰壶的动能。）',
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
    misconception_hint: '1 J = 1 N·m！检查步骤二里和 500 N 相乘的高度单位是不是“米（m）”，再用常识估一估中学生跳绳功率可能是 5000 W（相当于三台大功率电水壶）吗？',
    solving_tip: '遇到跳绳、引体向上、爬楼测功率题，逐行核查三个单位：质量是不是 $\\text{kg}$、每次高度是不是 $\\text{m}$、总时间是不是 $\\text{s}$。',
    explanation:
      '① 步骤一正确：$G = mg = 50\\text{ kg} \\times 10\\text{ N/kg} = 500\\text{ N}$；② 最早出错在步骤二：焦耳定义为 $1\\text{ J} = 1\\text{ N}\\cdot\\text{m}$，题给重心升高 $h = 5\\text{ cm}$ 未换算成米就直接相乘，导致单次做功放大了 $100$ 倍！正确算法为 $h = 0.05\\text{ m}$，$W_1 = 500\\text{ N} \\times 0.05\\text{ m} = 25\\text{ J}$；③ 代回后续正确关系：$W_{\\text{总}} = 120 \\times 25\\text{ J} = 3000\\text{ J}$，$P = \\frac{3000\\text{ J}}{60\\text{ s}} = 50\\text{ W}$；④ 常识检验：中学生跳绳或匀速上楼的功率通常在 $40\\sim 150\\text{ W}$ 之间，$5000\\text{ W}$ 远超人体极限，一眼可纠错。',
    pitfall_summary:
      '跳绳与俯卧撑估测功率有两大易错点：① 忘记把起跳高度 $5\\text{ cm}$ 除以 $100$ 化成 $0.05\\text{ m}$；② 误把“一上一下”路程乘 $2$（人克服重力做功只算上升段）。',
    core_understanding:
      '物理计算后一定要做“量级常识复核”：中学生持续运动的功率约几十瓦到一百多瓦，若算出几千瓦，十有八九是把厘米（$\\text{cm}$）当米（$\\text{m}$）代进去了。',
    extension_tip:
      '家长追问：“如果这位 $50\\text{ kg}$ 的同学用 $25\\text{ s}$ 从一楼爬到四楼（每层楼高 $3\\text{ m}$），他爬楼的平均功率是多少？”（答：一楼到四楼只升高了 $3$ 层即 $h = 9\\text{ m}$，$W = 500\\text{ N} \\times 9\\text{ m} = 4500\\text{ J}$，$P = 4500\\text{ J} \\div 25\\text{ s} = 180\\text{ W}$——注意别把四楼算成 $4$ 层！）',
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
          '拉力倾斜成 30° 后仍把杆长 OA = 60 cm 当作动力臂，忽略了力臂是支点到力的作用线的垂直距离（此时缩短为 30 cm）。',
      },
      {
        key: 'B',
        label: '$F = 22.5\\text{ N}$，$F\' = 45\\text{ N}$',
        math_value: '45',
        misconception:
          '误把 B 到 A 的间距 AB = 40 cm 当成了动力臂；力臂必须从支点 O 开始量起，竖直拉动时动力臂是 OA = 60 cm。',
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
          '把杠杆平衡条件 F₁l₁ = F₂l₂ 误算成了 F₁ / l₁ = F₂ / l₂，把省力杠杆的动力和阻力比例彻底算反了。',
      },
    ],
    correct_option: 'C',
    solving_tip: '记住“力臂认垂线不认杆长”：竖直拉水平杆时力臂等于 $OA$；斜拉成 $30^\\circ$ 角时，从 $O$ 向拉力作用线作垂线，力臂只剩 $OA$ 的一半！',
    explanation:
      '① 杠杆水平静止时，重物拉力竖直向下，阻力 $F_2 = G = 45\\text{ N}$，阻力臂 $l_2 = OB = 20\\text{ cm}$；② (1) 在 $A$ 点竖直向上拉时，$F \\perp OA$，动力臂最大为 $l_1 = OA = 60\\text{ cm}$，由 $F l_1 = G l_2$ 得 $F = \\frac{45\\text{ N} \\times 20\\text{ cm}}{60\\text{ cm}} = 15\\text{ N}$；③ (2) 拉力与水平杆成 $30^\\circ$ 角时，从支点 $O$ 向拉力作用线作垂线，垂线段为 $30^\\circ$ 角所对直角边，新动力臂 $l_1\' = \\frac{1}{2} OA = 30\\text{ cm}$，由 $F\' l_1\' = G l_2$ 得 $F\' = \\frac{45\\text{ N} \\times 20\\text{ cm}}{30\\text{ cm}} = 30\\text{ N}$。故选 C。',
    pitfall_summary:
      '只要力的方向不垂直于杠杆，支点到作用点的杆长就绝不是力臂！动力倾斜使动力臂减半，维持平衡所需的动力必然翻倍。',
    core_understanding:
      '力臂是“支点到力的作用线的垂直距离”；在同一作用点 $A$ 施力时，只有方向与 $OA$ 垂直才能取得最长力臂 $OA$，此时对应的动力 $15\\text{ N}$ 就是最小动力。',
    extension_tip:
      '家长追问：“如果在 $A$ 点保持拉力方向始终竖直向上不变，把杠杆从水平位置缓慢匀速向上拉起一个小角度，拉力 $F$ 的大小变不变？”（答：不变，仍是 $15\\text{ N}$！因为重力和拉力都始终竖直，由相似三角形可知动力臂与阻力臂同比例缩小，比值 $\\frac{l_2}{l_1} = \\frac{OB}{OA} = \\frac{1}{3}$ 保持不变。）',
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
    solving_tip: '竖直提升重物时，有用功认准 $W_{\\text{有}} = Gh$，总功认准 $W_{\\text{总}} = Fs$（其中 $s = nh$），也可用快捷式 $\\eta = \\frac{G}{nF}$ 互验。',
    explanation:
      '① 求有用功：$W_{\\text{有}} = Gh = 320\\text{ N} \\times 3\\text{ m} = 960\\text{ J}$；② 由承重绳段数 $n = 2$ 求绳子自由端移动距离：$s = nh = 2 \\times 3\\text{ m} = 6\\text{ m}$；③ 求拉力做的总功：$W_{\\text{总}} = Fs = 200\\text{ N} \\times 6\\text{ m} = 1200\\text{ J}$；④ 求机械效率：$\\eta = \\frac{W_{\\text{有}}}{W_{\\text{总}}} \\times 100\\% = \\frac{960\\text{ J}}{1200\\text{ J}} \\times 100\\% = 80\\%$（用 $\\eta = \\frac{G}{nF} = \\frac{320}{2 \\times 200} = 80\\%$ 验算一致，题中 $5\\text{ s}$ 是求功率才用的多余数据）。',
    pitfall_summary:
      '两个常见失误：一是忘记乘绳段数 $n = 2$，误把 $h = 3\\text{ m}$ 当作绳端距离 $s$；二是看到题干给了时间 $5\\text{ s}$ 就强行把时间代进效率公式里。',
    core_understanding:
      '竖直滑轮组中 $\\eta = \\frac{Gh}{F \\cdot nh} = \\frac{G}{nF}$，剩余 $20\\%$（即 $1200\\text{ J} - 960\\text{ J} = 240\\text{ J}$）是提升动滑轮、克服绳重及摩擦所做的额外功。',
    extension_tip:
      '家长追问：“这道题没有说‘不计绳重和摩擦’，能直接说动滑轮一定重 $2 \\times 200 - 320 = 80\\text{ N}$ 吗？”（答：不能！因为额外功 $240\\text{ J}$ 里还包含克服绳重和滑轮摩擦做的功，动滑轮的实际重力一定小于 $80\\text{ N}$。）',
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
    solving_tip: '题干明确“不计绳重和摩擦 + 同一个滑轮组”，说明 $F = \\frac{G + G_{\\text{动}}}{n}$ 可用且 $G_{\\text{动}}$ 是连接前后两次提升的不变量！',
    explanation:
      '① 第一次提升时，不计绳重和摩擦，由 $F_1 = \\frac{G_1 + G_{\\text{动}}}{n}$ 可求出动滑轮重力：$G_{\\text{动}} = n F_1 - G_1 = 3 \\times 80\\text{ N} - 210\\text{ N} = 30\\text{ N}$；② 改提重 $G_2 = 330\\text{ N}$ 的石料时，使用同一个滑轮组，故 $G_{\\text{动}} = 30\\text{ N}$ 和 $n = 3$ 均不变；③ 新拉力 $F_2 = \\frac{G_2 + G_{\\text{动}}}{n} = \\frac{330\\text{ N} + 30\\text{ N}}{3} = 120\\text{ N}$。',
    pitfall_summary:
      '不要以为拉力与物重成正比而算成 $80 \\times \\frac{330}{210}$！因为动滑轮重 $30\\text{ N}$ 是固定附加负担，不随物重按比例放大。',
    core_understanding:
      '不计绳重和摩擦的“同一滑轮组变物重”问题，解题通用桥梁就是先由第一次数据锁死不变的动滑轮重 $G_{\\text{动}} = nF_1 - G_1$（类比电学由铭牌先求不变电阻 $R$）。',
    extension_tip:
      '家长追问：“这两次提升的机械效率分别是多少？哪一次更高？”（答：第一次 $\\eta_1 = \\frac{210}{240} = 87.5\\%$，第二次 $\\eta_2 = \\frac{330}{360} \\approx 91.7\\%$；第二次物重更大，有用功占比更高，机械效率更高。）',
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
          '忘记浸没在水中的石材受到竖直向上的浮力 300 N，误按空气中直接挂 1200 N 重物去算拉力。',
      },
      {
        key: 'C',
        label: '$F = 500\\text{ N}$，$\\eta = 120\\%$',
        math_value: '120',
        misconception:
          '算拉力时扣除了浮力，算滑轮组有用功却误用 Gh = 1200h（水中打捞滑轮组对石材做的有用功是挂钩拉力 (G − F浮)h），导致效率超 100%。',
      },
      {
        key: 'D',
        label: '$F = 450\\text{ N}$，$\\eta = 100\\%$',
        math_value: '100',
        misconception:
          '计算绳端拉力时漏加了动滑轮重 G动 = 100 N，误以为不计摩擦时滑轮组不做额外功。',
      },
    ],
    correct_option: 'A',
    solving_tip: '水中打捞重物时，先把重物当作研究对象用阿基米德原理算出浮力，求出动滑轮挂钩受到的真实向下拉力 $F_{\\text{挂}} = G - F_{\\text{浮}}$，再代滑轮组公式！',
    explanation:
      '① 石材完全浸没在水中，$V_{\\text{排}} = V = 0.03\\text{ m}^3$，所受浮力 $F_{\\text{浮}} = \\rho_{\\text{水}} g V_{\\text{排}} = 1.0\\times 10^3\\text{ kg/m}^3 \\times 10\\text{ N/kg} \\times 0.03\\text{ m}^3 = 300\\text{ N}$；② 对石材受力平衡分析，动滑轮挂钩对石材向上的拉力为 $F_{\\text{挂}} = G - F_{\\text{浮}} = 1200\\text{ N} - 300\\text{ N} = 900\\text{ N}$；③ 不计绳重和摩擦，绳端拉力 $F = \\frac{F_{\\text{挂}} + G_{\\text{动}}}{n} = \\frac{900\\text{ N} + 100\\text{ N}}{2} = 500\\text{ N}$；④ 滑轮组对石材做的有用功为 $W_{\\text{有}} = F_{\\text{挂}} h = 900 h$，总功 $W_{\\text{总}} = F \\cdot 2h = 1000 h$，机械效率 $\\eta = \\frac{900 h}{1000 h} \\times 100\\% = 90\\%$。故选 A。',
    pitfall_summary:
      '水中打捞题不要用 $W_{\\text{有}} = Gh$ 去算滑轮组效率，否则会出现 $\\eta = 120\\% > 100\\%$ 违背能量守恒的笑话——滑轮组挂钩拉住的力是多少，它做的有用功就是多少乘 $h$！',
    core_understanding:
      '浮力与滑轮组综合的本质，就是把空气中的物重 $G$ 替换成动滑轮挂钩实际承受的有效载荷 $F_{\\text{挂}} = G - F_{\\text{浮}}$；当石材慢慢露出水面时，$F_{\\text{浮}}$ 减小，$F_{\\text{挂}}$ 增大，机械效率也随之增大。',
    extension_tip:
      '家长追问：“当这块石材完全离开水面后在空气中继续匀速上升时，绳端拉力和滑轮组机械效率会变成多少？”（答：出水后 $F_{\\text{浮}} = 0$，拉力增大为 $F\' = \\frac{1200 + 100}{2} = 650\\text{ N}$，效率升高为 $\\eta\' = \\frac{1200}{1300} \\approx 92.3\\%$。）',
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
        misconception: '功率 P = W总/t 描述做功快慢，机械效率 η = W有/W总 描述有用功占比，二者互不决定、没有必然联系。',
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
    misconception_hint: '分清“功率（快慢）”与“机械效率（有用功占比）”是两个独立物理量，并用 η = G / (G + G动) 判断物重与提升高度的影响。',
    solving_tip: '写下竖直滑轮组效率式 $\\eta = \\frac{Gh}{Fs} = \\frac{G}{nF}$ 和理想无摩擦式 $\\eta = \\frac{G}{G + G_{\\text{动}}}$，看公式里有没有高度 $h$、有没有时间 $t$。',
    explanation:
      '① A 对：实际机械总存在自重和摩擦，总有 $W_{\\text{额}} > 0$、$W_{\\text{有}} < W_{\\text{总}}$，故 $\\eta < 100\\%$；② B 错：功率和机械效率是两个毫无关联的独立指标（例如大功率老式柴油机功率很大但效率可能较低，小滑轮组功率小但效率可达 $90\\%$）；③ C 对：不计绳重和摩擦时 $\\eta = \\frac{G}{G + G_{\\text{动}}} = \\frac{1}{1 + G_{\\text{动}}/G}$，同一滑轮组 $G_{\\text{动}}$ 一定，$G$ 越大则分母越接近 $1$，$\\eta$ 越高；④ D 对：由 $\\eta = \\frac{Gh}{F \\cdot nh} = \\frac{G}{nF}$ 知上升高度 $h$ 被约掉，效率与提升高度无关。故选 A、C、D。',
    pitfall_summary:
      '学生常把“省力”“功率大”“机械效率高”混成一团夸奖词：省力不一定效率高（动滑轮比定滑轮省力，但因为要提动滑轮自重，效率反而常比定滑轮低）！',
    core_understanding:
      '功的原理告诉我们“使用任何机械都不省功”；机械效率只看你花的每一份总功里，有多少比例真正花在了目的（有用功）上。',
    extension_tip:
      '家长追问：“如果改变滑轮组的绕线方式（比如把 $n = 2$ 改绕成 $n = 3$）来提升同一个重物（不计绳重和摩擦），机械效率会变高吗？”（答：不变！更省力了，但绳端多走距离，额外功都是把同一个动滑轮提上去，$\\eta = \\frac{G}{G + G_{\\text{动}}}$ 与绕线股数 $n$ 无关。）',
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
    solving_tip: '不要一看到判断题就习惯性判错！逐句对照功率（$P = W_{\\text{总}}/t$）与机械效率（$\\eta = W_{\\text{有}}/W_{\\text{总}}$）的物理定义来验证。',
    explanation:
      '① 判断：正确！② 功率对比：$P_2 = 6000\\text{ W} > P_1 = 60\\text{ W}$，功率表示做功的快慢，说明起重机每秒做功远多于滑轮组，做功快得多；③ 机械效率对比：$\\eta_1 = 85\\% > \\eta_2 = 65\\%$，机械效率的定义正是有用功与总功的比值，说明滑轮组每做 $100\\text{ J}$ 总功就有 $85\\text{ J}$ 是有用功，占比确实大于起重机的 $65\\%$；④ 小芳准确区分了功率与机械效率，分析完全正确。',
    pitfall_summary:
      '很多同学不敢相信“小滑轮组的效率居然比大起重机高”，就是因为潜意识里把“劲儿大、做功快”和“效率高”画了等号。',
    core_understanding:
      '功率有单位（$\\text{W}$），比的是每秒做功的速度；机械效率无单位（百分数），比的是能量利用的精打细算程度，二者各管一摊。',
    extension_tip:
      '家长追问：“这台功率 $6000\\text{ W}$、机械效率 $65\\%$ 的起重机工作 $10\\text{ s}$，做的总功和有用功各是多少？”（答：总功 $W_{\\text{总}} = Pt = 6000\\text{ W} \\times 10\\text{ s} = 60000\\text{ J}$，有用功 $W_{\\text{有}} = \\eta W_{\\text{总}} = 65\\% \\times 60000\\text{ J} = 39000\\text{ J}$。）',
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
    misconception_hint: '解滑轮组综合题的标准因果链：先定绳段数 n → 求绳端距离 s 与拉力 F → 算总功 W总 与有用功 W有 → 求机械效率 η 并复核。',
    solving_tip: '顺着每一步需要的“前置数据”找先后：不知道 $n$ 就求不出 $s$ 和 $F$；不知道 $s$ 和 $F$ 就求不出 $W_{\\text{总}}$；有了 $W_{\\text{有}}$ 和 $W_{\\text{总}}$ 才能算 $\\eta$。',
    explanation:
      '① 第一步（`e1`）：根据绕线方式（“奇动偶定”，始端系在动滑轮挂钩上）画截线数出承重绳段数 $n = 3$；② 第二步（`e2`）：代入 $n = 3$ 算出绳端移动距离 $s = 3 \\times 2\\text{ m} = 6\\text{ m}$，并由不计绳重摩擦算出拉力 $F = (240 + 60) \\div 3 = 100\\text{ N}$；③ 第三步（`e3`）：算出总功 $W_{\\text{总}} = 100\\text{ N} \\times 6\\text{ m} = 600\\text{ J}$ 和有用功 $W_{\\text{有}} = 240\\text{ N} \\times 2\\text{ m} = 480\\text{ J}$；④ 第四步（`e4`）：相除求得机械效率 $\\eta = 80\\%$ 并复核。',
    pitfall_summary:
      '最怕第一步数错 $n$！若把绕过定滑轮后竖直向下拉的那种绕法（$n = 2$）和向上拉的这种绕法（$n = 3$）搞混，后面所有答案都会全盘皆错。',
    core_understanding:
      '“一动一定”滑轮组只有两种绕法：始端拴在定滑轮上时 $n = 2$（省一半力，可向下拉改方向）；始端拴在动滑轮上时 $n = 3$（省三分之二力，需向上拉）——简称“奇动偶定”。',
    extension_tip:
      '家长追问：“如果把这组滑轮改按 $n = 2$ 的方式绕线，还是提升这个 $240\\text{ N}$ 的重物（不计绳重和摩擦），绳端拉力会变成多少？”（答：$F\' = \\frac{240 + 60}{2} = 150\\text{ N}$，拉力变大了，但好处是人可以站在地面向下拉绳子。）',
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
    misconception_hint: '记住功的原理：省力的机械一定费距离，省距离的机械一定费力，世界上不存在“既省力又省距离还省功”的机械！',
    solving_tip: '对比动力作用点与阻力作用点离支点的远近：手握长柄是省力杠杆，手指按在中间夹前端是费力杠杆，定滑轮支点在圆心（等臂），动滑轮支点在边缘（直径比半径为 $2:1$）。',
    explanation:
      '① 羊角锤撬钉子：支点在锤头与木板接触处，手握长锤柄使 $l_1 > l_2$，属于省力费距离的省力杠杆（`r3`）；② 食品夹/镊子：支点在尾端连接处，手指按在中间，夹尖在最前端，$l_1 < l_2$，属于费力省距离的费力杠杆（`r1`）；③ 定滑轮：支点在转轴中心，动力臂和阻力臂都等于滑轮半径（$l_1 = l_2$），不省力但可向下拉绳升旗改变方向（`r5`）；④ 动滑轮：支点在一侧绳与轮切点，动力臂为直径、阻力臂为半径（$l_1 = 2 l_2$），省力但 $s = 2h$ 费距离（`r2`）。`r4` 违背功的原理，为错误干扰项。',
    pitfall_summary:
      '很多人把动滑轮的支点也误以为在圆心！动滑轮是绕着一侧不动的绳边瞬间转动的，所以动力臂是直径 $2R$、阻力臂是半径 $R$，这才有了省一半力的本领。',
    core_understanding:
      '滑轮和轮轴本质上都是“能连续转动的变形杠杆”；一切简单机械都受“省力必费距离、省距离必费力、绝不省功”的规则约束。',
    extension_tip:
      '家长追问：“理发师剪头发的剪刀（刀刃长、手柄短）和铁匠剪铁皮的剪刀（刀刃短、手柄长），哪个是省力杠杆、哪个是费力杠杆？”（答：剪铁皮需要大劲儿，手柄长刀刃短 $l_1 > l_2$，是省力杠杆；理发阻力小但追求一剪刀剪一长排，手柄短刀刃长 $l_1 < l_2$，是省距离的费力杠杆。）',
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
          '看到效率超过 100% 就强行颠倒分子分母凑小于 1 的数，没意识到真正病根是把不做功的物重 G 误当成了水平拉动的有用功阻力。',
      },
    ],
    correct_option: 'B',
    misconception_hint: '货箱是在“水平地面”上移动，重力的方向是竖直向下的——重力做功了吗？拉动货箱真正要克服的目标阻力是谁？',
    solving_tip: '一旦算出 $\\eta > 100\\%$，立刻警觉有用功找错了力！水平滑轮组的目的不是把货箱举上天，而是克服地面摩擦力 $f$ 让货箱水平平移。',
    explanation:
      '① 步骤一、二均正确：水平滑轮组有 $n = 2$ 段绳拉动滑轮，故 $s_{\\text{绳}} = 2 \\times 3\\text{ m} = 6\\text{ m}$，$W_{\\text{总}} = 75\\text{ N} \\times 6\\text{ m} = 450\\text{ J}$；② 最早出错在步骤三：货箱沿水平方向移动，竖直方向的重力 $G = 400\\text{ N}$ 与位移垂直，不做功（是干扰数据）！动滑轮拉货箱的水平拉力等于滑动摩擦力 $f = 120\\text{ N}$，有用功应为 $W_{\\text{有}} = f s_{\\text{物}} = 120\\text{ N} \\times 3\\text{ m} = 360\\text{ J}$；③ 代入步骤四得正确机械效率 $\\eta = \\frac{360\\text{ J}}{450\\text{ J}} \\times 100\\% = 80\\%$（也可用 $\\eta = \\frac{f}{nF} = \\frac{120}{2 \\times 75} = 80\\%$ 快速验算）。',
    pitfall_summary:
      '背死公式“$W_{\\text{有}} = Gh$”是水平滑轮组题的最常见的错误！记住通则：有用功永远是“不用滑轮组、直接用手匀速移动物体时必须做的功”——竖直提就是 $Gh$，水平拉就是 $f s_{\\text{物}}$。',
    core_understanding:
      '区分竖直与水平滑轮组只需盯住“目标阻力”：竖直抗重力（$\\eta = \\frac{G}{nF}$），水平抗地面摩擦力（$\\eta = \\frac{f}{nF}$），额外功则都来自滑轮轴摩擦与绳摩擦（竖直还含动滑轮重）。',
    extension_tip:
      '家长追问：“在这 $5\\text{ s}$ 的水平拉动过程中，绳端拉力做功的功率 $P$ 和克服滑轮自身摩擦所做的额外功 $W_{\\text{额}}$ 各是多少？”（答：拉力功率 $P = \\frac{W_{\\text{总}}}{t} = \\frac{450\\text{ J}}{5\\text{ s}} = 90\\text{ W}$；额外功 $W_{\\text{额}} = W_{\\text{总}} - W_{\\text{有}} = 450\\text{ J} - 360\\text{ J} = 90\\text{ J}$。）',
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
