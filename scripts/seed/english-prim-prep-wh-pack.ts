import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 课程扩充教研组（双人核验）',
  date: '2026-12-08',
};

const TOPICS: Topic[] = [
  {
    id: 'eng.prepositions-time-place',
    subject: 'english',
    name: "时间介词与方位介词",
    grade: 5,
    stage: '小学',
    module: 'eng_foundation',
    standard: '精准运用时间介词 at/on/in（含带修饰语的具体某天早中晚用 on），辨析 in (the) front of、across/through、between/among 及交通介词搭配',
    curriculum_ref: '英语课标（2022）二级语法及人教PEP版五下 Unit 3、初中（2024）七上 Units 3 & 6、附录七《介词》',
    mastery: '遇到带星期、日期或特征修饰的具体某天早中晚自觉用 on；分清内外部前排（有无 the）、平面与立体穿过（across / through）及零冠词与有冠词交通表达',
    study_guide: {
      concept_plain:
        "时间介词：in 用于年、月、季节以及泛指的上午、下午、晚上（in the morning）；on 用于具体的某一天，包括星期、日期、节日，以及某一天的上午、下午（on Sunday afternoon、on a cold winter morning）；at 用于具体的时刻（at 7:30、at noon、at night）。方位和方式介词：in front of 指在某物外部的前面，in the front of 指在某物内部的前部；across 指从表面横穿，through 指从内部穿过；between 用于两者之间，among 用于三者或以上之中；by bus 表示乘车方式，前面不加冠词，如果有冠词或物主代词，要说 on a bus、in Dad's car。",
      core_rules: [
        '时间介词口诀：年月季节泛早晚用 in，钟点正午夜晚瞬间用 at，星期几号及带修饰的具体某天早中晚一律用 on！',
        '内外前排与穿过口诀：无 the 在外（in front of 门外大树），有 the 在内（in the front of 室内讲台）；平面表面横穿用 across（过马路/河面/广场），立体空间内穿用 through（穿森林/窗户/隧道）。',
        '两者多者与交通规则：两者之间 between A and B，三者及以上之中用 among；by + 零冠词交通工具（by subway），一旦有 a / the / one’s 隔开就换 on（大型公交地铁火车或骑车：on a bus）或 in（小型轿车出租车：in my dad’s car），步行固定 on foot。',
      ],
      steps: [
        '第一步（判时间跨度与左邻修饰语）：先看核心时间词是“大于一天（in）”“某一天（on）”还是“钟点瞬间（at）”；若看到 morning / afternoon / evening，立刻向左看有没有星期、日期或形容词修饰——只要有修饰语（如 Monday / a snowy），果断判给 on！',
        '第二步（画参照物包含关系图）：遇到“在……前面”，先问大物体有没有把小物体包在内部——包在内部前排就加 the（in the front of），独立在外部前方就不加 the（in front of）。',
        '第三步（辨二维表面与三维内部及数量）：表达“穿过”时，踩在平面上过街、过桥、游过河面选 across，钻进森林、隧道、窗框内部选 through；再数对象是明确 2 个（between）还是 ≥3 个群体（among）。',
        '第四步（查交通工具前的限定词）：交通工具名词前干干净净无冠词、无物主代词时填 by；若有 a / the / my / dad’s 等限定词，能站立走动的大型车船飞机及单车填 on，弯腰坐进去的小轿车或出租车填 in。',
      ],
      pitfall:
        '头号高频易错错误是一看到 morning / afternoon / evening 就条件反射盲填 in！记住：只有泛指的 in the morning / afternoon / evening 才用 in；只要带上了具体某天或天气特征修饰（如 on Sunday afternoon、on the morning of June 1st、on a cold winter morning），落点已经确定到具体某一天，必须改用 on！',
      parent_tip:
        "问孩子：“在一个寒冷的冬天早晨”用 in 还是 on？（on a cold winter morning，具体某一天的早晨用 on）“老师站在教室前部讲课”用 in front of 还是 in the front of？（in the front of，指在教室内部的前部）能答对并说出理由，说明介词辨析掌握了。",
      worked_example: {
        problem:
          '用恰当的介词（at / on / in / across / through）填空：① Our school science fair opens ______ 8:30 ______ Friday morning. ② Be careful when you walk ______ the busy street, and never run ______ the dark tunnel. ③ My cousin was born ______ October, ______ a warm autumn afternoon.',
        walkthrough: [
          '第①题判时间：8:30 是精确钟点填 at；Friday morning 虽然末尾是 morning，但前面有 Friday 确定具体星期五上午，填 on。',
          '第②题画空间：street（街道）是从二维路面横穿，填 across；tunnel（隧道）是三维管状立体空间，从内部穿过填 through。',
          '第③题比跨度与修饰语：单独的 October（十月）大于一天填 in；a warm autumn afternoon 带有特征修饰语“一个温暖的秋日下午”，特指具体某天下午，必须填 on。',
        ],
        answer: '① at; on　② across; through　③ in; on',
      },
      mistake_contrast: {
        wrong: 'We went to the museum by a bus in Sunday morning, and waited in the front of the building gate.',
        correct: 'We went to the museum on a bus (或 by bus) on Sunday morning, and waited in front of the building gate.',
        analysis:
          '一句踩中三大高频介词陷阱：① by 表交通方式必须零冠词（by bus），一旦带了冠词 a 就必须改为 on a bus；② Sunday morning 是具体周日的早上，不能看 morning 填 in，必须用 on；③ 在建筑物大门外等候属于外部前方，不能加 the，应写 in front of。',
      },
      quick_checks: [
        {
          question: '为什么“in the evening”用 in，而“on a rainy evening”却必须换成 on？',
          answer:
            '因为 in the evening 是泛指日常“在晚上”；而 a rainy evening 给晚上加上了具体天气特征修饰，特指“某一个下雨的晚上”，属于具体某天的时段，必须用 on。',
        },
        {
          question: '“阳光穿过玻璃窗照进房间”和“小船横渡湖面”，分别用 across 还是 through？为什么？',
          answer:
            '阳光穿过窗户框的立体内部空间用 through（through the window）；小船在湖水表面滑行属于二维平面横穿，用 across（across the lake）。',
        },
      ],
    },
    verify: V,
  },
  {
    id: 'eng.wh-family-questions',
    subject: 'english',
    name: '特殊疑问词的区分（who / whose / how many / how much 等）',
    grade: 7,
    stage: '初中',
    module: 'eng_clauses',
    standard: '精准辨析 Who/Whose 与 What/Which，掌握 How many/much/often/long/soon/far 与答语信号对位，区分三大 like 问句',
    curriculum_ref: '英语课标（2022）二级至三级语法；人教版初中英语（2024）七年级上册 Units 6–7、七年级下册 Unit 3（衔接人教PEP版五下 Unit 2）',
    mastery: '能依据答语信号词（所有格、频度词、for 时间段、in 时间段、距离）直接选出对应疑问词，分清 Whose + 名词打包提问及三大 like 问句的外貌、性格与喜好分工',
    study_guide: {
      concept_plain:
        "特殊疑问词要根据回答的内容来选：问“谁”用 Who，问“谁的”用 Whose（后面常接名词，如 Whose dictionary is this?）；问“什么”用 What，在给定的范围中问“哪一个”用 Which。How 开头的词组要根据答语来判断：数量（可数）用 How many，数量（不可数）或价格用 How much，频率用 How often，时间长度用 How long，“多久以后”用 How soon，距离用 How far。What is he like? 问性格，What does he look like? 问外貌，What does he like? 问喜好。",
      core_rules: [
        '人物归属与范围口诀：问人身份关系用 Who（答姓名/称呼），问物归属主人用 Whose（答 mine / Lily’s）；无范围泛问用 What，有范围选择（or / of the three）用 Which。',
        'How 数量价格与距离口诀：How many + 可数名词复数问个数；How much + 不可数名词问分量（或单独问价格多少钱）；How far 问两地距离（答 5 kilometers / ten minutes’ walk）。',
        'How 时间三兄弟信号对位规则：答语表频率（twice a week / every day / hardly ever）选 How often；答语表持续时长（for three hours / since Monday）选 How long；答语是“in + 时间段”配将来时表“多久以后”（in ten minutes）必选 How soon！',
        '三大 like 问句秒分公式：What does he look like?（look like 看上去像→问高矮胖瘦外貌）；What is he like?（be like 像怎样的人→主问性格品质，也可兼顾印象）；What does he like?（does + 动词喜欢→问兴趣爱好）。',
      ],
      steps: [
        '第一步（先读答语圈信号词）：做特殊疑问词题要“以答定问”！先圈出答语里的 ’s / mine（归属）、频度词、for + 时间段、in + 时间段、距离或性格/外貌形容词。',
        '第二步（观察空格后是否紧跟名词）：若横线后直接跟着名词（如 ______ bag / ______ apples / ______ milk），优先确定 Whose（谁的）、Which（哪一个）、How many（接可数复数）或 How much（接不可数名词）。',
        '第三步（核对时态与介词严防时间混用）：看到问句是一般将来时 will 且答语为“in + 时间段”（十分钟后），严禁误选 How long，必须确定 How soon；看到 for / since 表持续才选 How long；看到次数或频度副词选 How often。',
        '第四步（拆解谓语识别三大 like 问句）：句中有 look 必问外貌长相；没有 look 时，前面配 be 动词（is / are）说明 like 是介词“像”（问性格品质），前面配助动词（do / does）说明 like 是动词“喜欢”（问喜好）。',
      ],
      pitfall:
        '最高频两大失分陷阱：① 看到答语“In ten minutes.（十分钟以后）”里有时间段，就按中文“多长时间”误选 How long！记住“将来时 + in + 时间段”问的是还要过多久才发生，必须用 How soon；② 把同音词 Who’s（= Who is 谁是）和 Whose（谁的）混淆，答语是 Tom’s / hers 时绝不能填 Who’s！',
      parent_tip:
        "问孩子：回答是 twice a week、for two weeks、in two weeks 时，分别用哪个词组提问？（How often、How long、How soon）再让孩子说说 What is he like?（他是什么样的人）和 What does he like?（他喜欢什么）有什么不同。",
      worked_example: {
        problem:
          '根据答语填入恰当的特殊疑问词（组）：① — ______ badminton racket is this on the bench? — It’s Leo’s. ② — ______ will the high-speed train arrive? — In fifteen minutes. ③ — ______ is your new math teacher like? — She is patient and humorous.',
        walkthrough: [
          '第①题看答语与空格后名词：答语 It’s Leo’s（是利奥的）表示归属，空格后紧跟名词词组 badminton racket，询问“谁的球拍”填 Whose。',
          '第②题抓将来时与 in + 时间段：问句含 will arrive，答语 In fifteen minutes 意为“十五分钟后”，询问“多久以后到达”填 How soon。',
          '第③题看 be ... like 结构与性格答语：答语 patient and humorous 描述内在性格，对应固定句型 What + be + 主语 + like?，句首填 What（不能填副词 How）。',
        ],
        answer: '① Whose　② How soon　③ What',
      },
      mistake_contrast: {
        wrong: '— How long will your dad come back from Shanghai? — In three days. / — Who’s notebook is that? — Mine.',
        correct: '— How soon will your dad come back from Shanghai? — In three days. / — Whose notebook is that? — Mine.',
        analysis:
          '第一组问句为将来时 will come back，答语“In three days（三天以后）”指距离动作发生还要过多久，必须用 How soon（How long 只能对应 for three days 持续三天）；第二组空格后紧跟名词 notebook 且答语为名词性物主代词 Mine（我的），问归属必须用所有格疑问词 Whose，而 Who’s 是 Who is 的缩写。',
      },
      quick_checks: [
        {
          question: '答语里同样都有“two hours”，回答“For two hours.”和回答“In two hours.”提问词有什么本质区别？',
          answer:
            '“For two hours.（持续两小时）”描述动作延续的时长，用 How long 提问；“In two hours.（两小时以后）”配合将来时描述还要等多久才发生，必须用 How soon 提问。',
        },
        {
          question: '新转来一位同学，问“What does he look like?”“What is he like?”和“What does he like?”分别在问什么？',
          answer:
            'What does he look like? 问高矮胖瘦等外貌长相；What is he like? 主要问友善或内向等性格品质；What does he like? 问他喜欢踢球还是看书等个人喜好。',
        },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  { from: 'eng.numbers-ordinals-possessive', to: 'eng.prepositions-time-place', strength: 'soft', reason: '时刻钟点（at 7:30）、具体几月几日序数词日期（on May 1st）与年份月份的表达直接决定时间介词 at/on/in 的选用', verify: V },
  { from: 'eng.be-vs-aux-do', to: 'eng.wh-family-questions', strength: 'hard', reason: '构建语法正确的特殊疑问句及区分 What is he like?（外貌性格）与 What does he like?（喜好）必须先掌握 be 动词与助动词 do/does 的分工', verify: V },
  { from: 'eng.there-be-quantifiers', to: 'eng.wh-family-questions', strength: 'soft', reason: 'How many（后接可数名词复数）与 How much（后接不可数名词或问价格）的精准区分建立在可数/不可数与数量词基础之上', verify: V },
  { from: 'eng.wh-family-questions', to: 'eng.wh-question-order', strength: 'soft', reason: '熟练识别特殊疑问词及 How old / How many books / Whose bag 等不可拆分的疑问词组，是将特殊疑问句准确还原为宾语从句陈述语序的前提', verify: V },
];

const QUESTIONS: Question[] = [
  // ==================== Topic 1: eng.prepositions-time-place (9 questions) ====================
  {
    id: 'q.eng.prepositions-time-place.1',
    topic_id: 'eng.prepositions-time-place',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '阅读句子并选出三处空格完全正确的时间介词组合：\n"Our winter camp started ______ 9:00 every day ______ January, and we first arrived there ______ a cold snowy morning."',
    options: [
      {
        key: 'A',
        label: 'in; on; in',
        misconception: '9:00 是精确钟点应用 at 而非 in，January 是月份应用 in 而非 on，且第三空看到 morning 就盲填 in，忽略了具体特征修饰语',
      },
      {
        key: 'B',
        label: 'at; in; in',
        misconception: '前两空钟点用 at、月份用 in 正确，但第三空被末尾 morning 误导盲填 in，忽略了带修饰语的具体某天早晨必须用 on',
      },
      {
        key: 'C',
        label: 'at; in; on',
      },
      {
        key: 'D',
        label: 'on; at; on',
        misconception: '混淆了钟点与月份的介词分工：9:00 是精确时刻应用 at 而非 on，January 是月份长时段应用 in 而非 at',
      },
    ],
    correct_option: 'C',
    solving_tip: '按“时间范围大小”逐空判断：第一空看钟点 9:00，第二空看月份 January，第三空重点看 morning 左边的修饰语 a cold snowy！',
    explanation:
      '① 第一空后面是精确时刻 9:00，小于一天的时间点范围最小，用介词 at（at 9:00）；\n② 第二空后面是月份 January（一月），属于大于一天的长时段，用介词 in（in January）；\n③ 第三空核心词虽然是 morning，但前面带有形容词修饰语“a cold snowy（一个寒冷下雪的）”，特指具体某一天的早晨，不再是泛指的 in the morning，必须改用介词 on（on a cold snowy morning）。三空合起来选 C。',
    pitfall_summary: '最容易掉进 B 选项陷阱：不少同学背熟了 in the morning，一看到 morning 就不看前面的定语直接填 in，凡是有具体日期、星期或特征形容词修饰的早中晚一律用 on。',
    core_understanding: '英语时间介词由“时间范围大小”决定：at 对应点（时刻），on 对应日（某一天或具体某天的早中晚），in 对应面（月、季、年及泛指早中晚）。',
    extension_tip: '变式追问：如果把第三空改成“______ the morning of January 15th”，该填什么介词？（答案：依然填 on，因为确定到了 1 月 15 日那一天的早晨。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '英语课标二级及人教七上介词规则：钟点用 at，月份用 in，具体特征修饰的某天早晨用 on',
    },
    verify: V,
  },
  {
    id: 'q.eng.prepositions-time-place.2',
    topic_id: 'eng.prepositions-time-place',
    role: 'confirm',
    question_type: 'choice',
    prompt:
      '选出最符合空间方位与动作画面的一项填空：\n"The bus driver sits ______ the bus, watching a group of ducks walk slowly ______ the road."',
    options: [
      {
        key: 'A',
        label: 'in front of; across',
        misconception: 'in front of the bus 指站在公交车车头外面的马路上，而司机开车必须坐在车厢内部前排，漏掉了关键的定冠词 the',
      },
      {
        key: 'B',
        label: 'in the front of; across',
      },
      {
        key: 'C',
        label: 'in the front of; through',
        misconception: '第一空车厢内部前排正确，但第二空鸭子过马路是从路面表面横穿应用 across，through 表示从立体空间内部钻过去',
      },
      {
        key: 'D',
        label: 'in front of; through',
        misconception: '两处空间画面均判断失误：司机在车厢内部前排必须加 the，鸭子从平坦马路表面横穿应用 across 而非立体内穿的 through',
      },
    ],
    correct_option: 'B',
    solving_tip: '第一空先画图判断“司机是在公交车肚子里面还是车头外面”；第二空判断“马路是二维表面横穿还是三维内部穿过”。',
    explanation:
      '① 第一空：公交车司机开车时坐在车厢“内部”的前排驾驶座上，属于大物体内部的前端，必须加定冠词 the，用 in the front of the bus（若不加 the 说 in front of the bus，就变成站在车头外面的马路上挡车了；地道英语也常说 at the front of the bus，同样表示车厢内部前部）；\n② 第二空：鸭子排着队过马路，是从平坦的路面“二维表面”从一边走到另一边，用横穿介词 across（walk across the road）；through 只用于森林、窗户、隧道等三维立体内部穿过。\n③ 综合两空，唯一正确的是 B。',
    pitfall_summary: 'in front of 与 in the front of 只差一个 the，意思却一内一外截然相反；巧记“有 the 有遮挡（在室内/车内前部），无 the 无遮挡（在室外/车外前方）”。',
    core_understanding: '空间介词的本质是几何拓扑关系：包含关系决定 in front of 是否加 the，维度差异（二维表面 vs 三维腔体）决定用 across 还是 through。',
    extension_tip: '追问检验：如果说“公交车前面停着一辆自行车”，英语该加 the 吗？（答案：不加 the，自行车在公交车外部前方，应说 A bike is in front of the bus。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '空间介词规则：车厢内部前排用 in the front of，从马路表面横穿用 across',
    },
    verify: V,
  },
  {
    id: 'q.eng.prepositions-time-place.3',
    topic_id: 'eng.prepositions-time-place',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '根据前半句与后半句的时间对比，在横线上填入唯一恰当的时间介词（at / on / in）：\n"We usually play basketball in the afternoon, but ______ Sunday afternoon we visited the science museum."',
    accepted_answers: ['on', 'On'],
    placeholder: '请填写一个英语时间介词（at / on / in）',
    misconception_hint:
      '不要顺着前半句 in the afternoon 的视觉惯性填 in！后半句 afternoon 前面加上了 Sunday（周日），确定到了具体某一天的下午，必须改填 on。',
    solving_tip: '对比前后半句：前半句是泛指日常下午（in the afternoon），后半句 afternoon 左边多了具体星期词 Sunday！',
    explanation:
      '① 先看前半句：in the afternoon 没有任何具体日期修饰，泛指平时“在下午”，属于固定搭配用 in；\n② 再看后半句空格后的时间词组 Sunday afternoon：核心时段虽然是 afternoon，但前面加上了星期名词 Sunday 修饰，把时间精确确定在“星期日那一天”的下午；\n③ 根据时间介词规则，凡是具体某一天以及具体某一天的早、中、晚，一律由“管某一天”的介词 on 接管，因此填 on。',
    pitfall_summary: '同句对比题最考验抗干扰能力：前半句故意给出 in the afternoon 诱发思维定势，审题时一定要往名词左边多看一眼有没有星期或日期限定。',
    core_understanding: '在英语时间短语如 Sunday afternoon 中，限定词 Sunday 将时间范围收敛到了“单日级别”，介词选择服从单日尺度（on）而非泛指时段（in）。',
    extension_tip: '变式追问：把 Sunday afternoon 换成 Children’s Day（儿童节）或 New Year’s Eve（除夕夜），前面填什么介词？（答案：都填 on，具体节日或某天前夜均属“单日级别”。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '星期修饰的具体某天下午 Sunday afternoon 必须配时间介词 on',
    },
    verify: V,
  },
  {
    id: 'q.eng.prepositions-time-place.4',
    topic_id: 'eng.prepositions-time-place',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】判断下面这句英语中的交通方式介词搭配是否正确：\n"My father usually goes to work by his car, and sometimes he goes on foot."',
    correct_boolean: false,
    misconception_hint:
      '前半句错误！by 表示乘坐交通工具时后面必须“零冠词、零物主代词”（只能说 by car）；一旦 car 前面有 his 修饰，小轿车必须改成 in his car。',
    solving_tip: '紧盯交通工具名词 car 和 foot 前面的限定词：检查 by 后面有没有多余的冠词或物主代词！',
    explanation:
      '① 检查后半句：on foot（步行）是固定零冠词搭配，完全正确；\n② 检查前半句 by his car：英语中“by + 交通工具单数名词”表示出行方式时，中间严禁插入任何冠词（a / an / the）或形容词性物主代词（my / his），只能说 by car；\n③ 如果一定要保留物主代词 his 来强调“开他自己的小汽车”，因为小汽车空间低矮需要弯腰坐进去，介词必须换成 in（即 in his car）。原句写成 by his car 属于典型语法错误，故判断为错误（false）。',
    pitfall_summary: '学生常把中文“坐他的车”直译成 by his car；牢记口诀：“by 后紧贴交通词，中间有词立刻换——大车能站就用 on，小车坐进就用 in”。',
    core_understanding: 'by car 是抽象的方式状语（零限定词表类别方式），而 in his car / on a bus 是具体的空间位置短语（人在具体某辆车厢内部或甲板平台上）。',
    extension_tip: '追问转换：“乘地铁去学校”如果不用 by subway，而要用定冠词 the subway，前面该配哪个介词？（答案：on the subway，地铁车厢高大可站立走动，有冠词时用 on。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '交通介词语法：by car 必须零限定词，带物主代词 his 须改为 in his car，故原句错误',
    },
    verify: V,
  },
  {
    id: 'q.eng.prepositions-time-place.5',
    topic_id: 'eng.prepositions-time-place',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '【多选题】下列四个英语句子中，方位、穿过或时间介词使用**完全正确**的有哪些？（选出所有正确项）',
    options: [
      {
        key: 'A',
        label: 'There is a tall apple tree in front of our house.',
      },
      {
        key: 'B',
        label: 'Emma sits among Lily and Lucy in the music room.',
        misconception: 'Lily 和 Lucy 只有明确的两位同学，在“两者之间（between A and B）”必须用 between，among 仅用于三者及以上之中',
      },
      {
        key: 'C',
        label: 'Bright sunlight shone into the bedroom through the clean glass window.',
      },
      {
        key: 'D',
        label: 'Owls usually rest during the day and come out to hunt at night.',
      },
    ],
    correct_options: ['A', 'C', 'D'],
    misconception_hint:
      '逐项用介词标尺核对：屋外的树不加 the（A正确）；Lily 和 Lucy 仅两人，必须用 between 而非 among（B错误）；阳光穿过立体窗框用 through（C正确）；在夜晚固定搭配 at night（D正确）。',
    solving_tip: '逐句抓考点信号词：A 句看树与房子的内外关系；B 句数人数（Lily and Lucy）；C 句看阳光穿窗的立体画面；D 句看 night 固定搭配。',
    explanation:
      '① 审 A 项：苹果树长在房子外面的院子前方，不在屋子内部，用无 the 的 in front of our house 完全正确；\n② 审 B 项：Lily and Lucy 是明确的两个人，构成“在 A 和 B 两者之间”，必须用固定结构 between Lily and Lucy，用 among（三者及以上）属于范围误用，排除 B；\n③ 审 C 项：阳光透过窗户框架立体空间照进卧室，属于三维内部穿过，用 through the clean glass window 正确；\n④ 审 D 项：尽管 morning / afternoon / evening 泛指时配 in the，但“在夜晚、在正午”属于固定瞬间/时段搭配 at night / at noon，用 at night 正确。因此选 A、C、D。',
    pitfall_summary: '特别注意两处反直觉细节：① in the evening 用 in，但 at night 却固定用 at 且不加 the；② between 不仅用于两个人，凡是有 and 连接明确两方（between A and B）都必须用 between。',
    core_understanding: '综合题要把“内外（有无 the）、维数（across/through）、个数（2个 between / ≥3个 among）、固定时间短语（at noon/night）”四把标尺分开逐一校验。',
    extension_tip: '变式追问：如果把 B 句中的“Lily and Lucy”改成“her classmates（她的同学们，全班几十人）”，用 among 对不对？（答案：完全正确，三者及以上的群体之中正好用 among her classmates。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '多选核验：A 外部前方无 the 正确，B 两者之间误用 among 错误，C 穿窗用 through 正确，D 固定搭配 at night 正确',
    },
    verify: V,
  },
  {
    id: 'q.eng.prepositions-time-place.6',
    topic_id: 'eng.prepositions-time-place',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '根据空间穿过介词的辨析规则，在横线上填入恰当的介词（across 或 through）：\n"It took the hikers two hours to walk ______ the thick forest and reach the mountain village."',
    accepted_answers: ['through', 'Through'],
    placeholder: '请填写 across 或 through',
    misconception_hint:
      '森林（the thick forest）是由高大树木立体包围的三维内部空间，徒步者在林间内部穿行必须填 through；across 只用于马路、桥面或河面等二维表面。',
    solving_tip: '抓住宾语 the thick forest（茂密的森林），想象人是在森林“头顶之上踩平面过”还是“钻在树林立体空间内部穿行”。',
    explanation:
      '① 区分两个“穿过”介词的几何画面：across 对应“十字交叉在平面表面横过”（如 walk across the bridge / swim across the river）；through 对应“从三维立体空间的内部通道穿过”；\n② 本题宾语是 the thick forest（茂密的森林），徒步者四周和头顶都被树木环绕，是从森林立体空间内部穿行而过；\n③ 因此唯一恰当的介词是 through（walk through the thick forest）。',
    pitfall_summary: '中文里“走过马路”和“走过森林”都说“走过/穿过”，容易混为一谈；做题时只要把宾语画成几何体——平面薄片选 across，立体盒子/管道选 through。',
    core_understanding: '英语动词短语习惯用介词精确编码空间维度：walk 是动作方式，而 across（二维横切）与 through（三维贯穿）负责精准刻画路径轨迹。',
    extension_tip: '配对追问：徒步者走出森林后还要“游过一条小河（swim ______ a small river）”，这一空该换填哪个词？（答案：填 across，游泳是在河水表面从一岸横渡到另一岸。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '从三维立体空间 the thick forest 内部穿过必须使用介词 through',
    },
    verify: V,
  },
  {
    id: 'q.eng.prepositions-time-place.7',
    topic_id: 'eng.prepositions-time-place',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '【连词成句排序】将下列打乱的四个英文词块按规范的“主谓 + 地点状语 + 小时间 + 大时间”语序排列成一句通顺的话：',
    items: [
      { id: 's1', label: 'at 8:30' },
      { id: 's2', label: 'in the front of the classroom' },
      { id: 's3', label: 'on Tuesday morning.' },
      { id: 's4', label: 'The art teacher stood' },
    ],
    correct_order: ['s4', 's2', 's1', 's3'],
    misconception_hint:
      '英语与中文状语顺序相反：句首放主谓（The art teacher stood），接着“先地点、后时间”，且多个时间状语并列时遵循“先小时间（钟点 at 8:30）、后大时间（具体某天上午 on Tuesday morning.）”。',
    solving_tip: '先找大写首字母定主谓开头、找句号定结尾；再按英语规则“地点在前、时间在后，小时间在前、大时间在后”排中间两块！',
    explanation:
      '① 确定句首主谓结构：s4（The art teacher stood）首字母大写，包含主语“美术老师”和谓语动词“站立”，排在第一位；\n② 安排地点与时间先后：英语标准语序是“先地点状语，后时间状语”，美术老师站在教室内部前排讲台区，因此 s2（in the front of the classroom；地道英语也常说 at the front of the classroom，同样表示教室内部前部）紧跟谓语 stood 之后，排第二位；\n③ 排列大小两个时间介词短语：英语时间从小到大排列，精确钟点 s1（at 8:30）跨度更小排在前，具体周二上午 s3（on Tuesday morning.）跨度更大且带句末句号排在最后。完整句子为：The art teacher stood in the front of the classroom at 8:30 on Tuesday morning.',
    pitfall_summary: '最容易受中文语序影响把时间放到地点前面，或者像中文“周二早上八点半”那样把 on Tuesday morning 排在 at 8:30 前面；记住英语时空观总是“从小到大、由近及远”。',
    core_understanding: '此题同时串联了三大核心规则：教室内部前排带 the（in the front of）、钟点配 at + 具体某天上午配 on、英语状语“地点优先于时间，小单位优先于大单位”。',
    extension_tip: '语序自测：把“五一节那天早上七点（7:00 / May 1st）”用英语从小到大排出来怎么说？（答案：at 7:00 on the morning of May 1st 或 at 7:00 on May 1st。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '英语标准陈述句语序：主谓（s4）+ 地点（s2）+ 钟点小时间（s1）+ 某天大时间（s3）',
    },
    verify: V,
  },
  {
    id: 'q.eng.prepositions-time-place.8',
    topic_id: 'eng.prepositions-time-place',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '【语境介词精准配对】将左侧四个典型英文句子与右侧唯一匹配的介词及语法依据一一配对（右侧含 1 个干扰项）：',
    left_items: [
      { id: 'L1', label: 'The coffee shop sits right ______ the library and the cinema.' },
      { id: 'L2', label: 'A wooden cabin is hidden ______ hundreds of green pine trees.' },
      { id: 'L3', label: 'Grandpa arrived in Beijing ______ the afternoon of May 1st.' },
      { id: 'L4', label: 'Aunt Mary drove us home ______ her new electric car.' },
    ],
    right_options: [
      { id: 'R1', label: 'on（确定到具体某一天的下午）' },
      { id: 'R2', label: 'by（后接零冠词交通工具，不可带 her/a）' },
      { id: 'R3', label: 'in（有物主代词 her 隔开且坐在小轿车内）' },
      { id: 'R4', label: 'between（用于明确的 A and B 两者之间）' },
      { id: 'R5', label: 'among（用于三者及以上的群体之中）' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R4' },
      { left_id: 'L2', right_id: 'R5' },
      { left_id: 'L3', right_id: 'R1' },
      { left_id: 'L4', right_id: 'R3' },
    ],
    misconception_hint:
      '重点核对两处易错配对：L3 虽然有 afternoon，但限定了 of May 1st（5月1日当天下午），必须配 R1（on）；L4 中 car 前面有物主代词 her new 修饰，绝不能配零冠词专用的 R2（by），而要配 R3（in）！',
    solving_tip: '逐句圈出关键词：L1 圈“... and ...”；L2 圈“hundreds of”；L3 圈“of May 1st”；L4 圈交通工具前的“her new”！',
    explanation:
      '① L1 出现明确的两处建筑“the library and the cinema”，属于典型的两者之间结构 between A and B，对应 R4；\n② L2 宾语是“hundreds of green pine trees（成百上千棵松树）”，在三者及以上的众多物体之中用 among，对应 R5；\n③ L3 时间短语“the afternoon of May 1st”明确指向 5 月 1 日那一天的下午，属于具体某天的早中晚，必须用 on，对应 R1；\n④ L4 交通工具 car 前面带有物主代词和形容词“her new”，打破了 by car 的零冠词条件，小轿车坐进内部必须改用 in，对应 R3（R2 的 by 为干扰项）。',
    pitfall_summary: 'R2（by）是专门检验“零冠词规则”的试金石：看到句子表达“坐车”不要急着连 by，先看交通工具名词前有没有 a / the / her 等限定词拦路。',
    core_understanding: '介词选择不是死背中文词义，而是识别句法结构信号：and 连接双项触发 between，复数大群体触发 among，单日修饰触发 on，带限定词的小型车辆触发 in。',
    extension_tip: '变式思考：如果把 L4 里的“her new electric car”改成“a double-decker bus（一辆双层公交车）”，介词该从 in 换成什么？（答案：换成 on，因为双层公交车内部高大可站立走动，说 on a double-decker bus。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '一对一配对核验：L1->R4(between), L2->R5(among), L3->R1(on), L4->R3(in)，R2(by)为干扰项且顺位已打乱',
    },
    verify: V,
  },
  {
    id: 'q.eng.prepositions-time-place.9',
    topic_id: 'eng.prepositions-time-place',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】小林把“周六早晨七点半，我们乘公交车出发，最后停在动物园大门前”拆成四步译成英文，请找出他**最早出错**的一步，并选出正确订正方案：',
    steps: [
      { id: 'step1', label: '第一步（写精确出发钟点）：At 7:30' },
      { id: 'step2', label: '第二步（写具体周六早晨）：in Saturday morning,' },
      { id: 'step3', label: '第三步（写零冠词交通方式）：we set off by bus' },
      { id: 'step4', label: '第四步（写大门外部前方）：and stopped in front of the zoo gate.' },
    ],
    error_step_id: 'step2',
    correction_options: [
      {
        key: 'A',
        label: '把第一步改为 On 7:30',
        misconception: '7:30 是精确钟点时刻，处于时间范围最小的一层，必须用 at，改成 on 反而是错的',
      },
      {
        key: 'B',
        label: '把第三步改为 we set off by a bus',
        misconception: 'by 加交通工具表示出行方式时必须保持零冠词（by bus），加上不定冠词 a 反而违反了零冠词规则',
      },
      {
        key: 'C',
        label: '把第四步改为 and stopped in the front of the zoo gate.',
        misconception: '公交车停在动物园大门外面的马路上，属于外部前方，不能加 the（加 the 就变成停在大门内部前排了）',
      },
      {
        key: 'D',
        label: '把第二步改为 on Saturday morning,',
      },
    ],
    correct_option: 'D',
    misconception_hint:
      '仔细排查四步介词：7:30 用 At 正确；by bus 零冠词正确；停在大门外部用 in front of 正确；唯独第二步 Saturday morning 是“具体星期六的早晨”，绝不能看 morning 填 in！',
    solving_tip: '按时间、方式、空间四步逐一排查：重点盯紧第二步 morning 左边有没有具体哪一天的修饰词！',
    explanation:
      '① 核查第一步：At 7:30 表示精确钟点时刻，用介词 at 完全正确；\n② 核查第二步：in Saturday morning 踩中了本知识点头号高频陷阱！虽然末尾是 morning，但前面有星期名词 Saturday 限定，指“星期六那一天”的早晨，必须由管具体某天的介词 on 接管，应改为 on Saturday morning, ——这是最早（也是唯一）出错的一步；\n③ 核查第三、四步：by bus 符合“by + 零冠词交通工具”规则；公交车停在动物园大门外部前方，用无 the 的 in front of the zoo gate 也完全正确。因此定位 step2 并选 D 订正。',
    pitfall_summary: '写作文和做翻译题时，学生在单选里能注意到的“具体某天早中晚用 on”，一旦自己动笔写就极易滑回 in Saturday morning，必须在成文自检时专门盯着 morning / afternoon / evening 左边看一眼。',
    core_understanding: '一句完整的出行叙事句往往同时覆盖“时刻（at）+ 具体某天时段（on）+ 交通方式（by/on/in）+ 目的地相对方位（in front of）”，四步全对才算真正建立介词体系。',
    extension_tip: '迁移自检：如果把第四步改成“我们坐在公交车前排座位上”，这时候该用 in front of the bus 还是 in the front of the bus？（答案：in the front of the bus，人在车厢内部前排必须加 the。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '分步找错核验：step1/step3/step4 均符合介词语法，step2 中 Saturday morning 属具体某天早晨应改 in 为 on',
    },
    verify: V,
  },

  // ==================== Topic 2: eng.wh-family-questions (9 questions) ====================
  {
    id: 'q.eng.wh-family-questions.1',
    topic_id: 'eng.wh-family-questions',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '根据答语的信号词与问句时态，选出唯一正确的特殊疑问词组：\n"— ______ will the school bus arrive at our stop?\n— In twenty minutes. Let’s wait under the shelter."',
    options: [
      {
        key: 'A',
        label: 'How often',
        misconception: 'How often 用于询问动作发生的频率（答语应为 twice a week / every morning 等），不能匹配“In twenty minutes（二十分钟后）”',
      },
      {
        key: 'B',
        label: 'How long',
        misconception: '最典型的中文直译陷阱：How long 询问动作持续时长（对应 for twenty minutes），不能用于“将来时 + in + 时间段（多久以后）”',
      },
      {
        key: 'C',
        label: 'How far',
        misconception: 'How far 用于询问两地之间的空间距离（答语应为公里数或步行几分钟的路程），此处问的是还要等多久才到达',
      },
      {
        key: 'D',
        label: 'How soon',
      },
    ],
    correct_option: 'D',
    solving_tip: '做 How 家族辨析题先圈两个信号：问句里的将来时助动词 will，以及答语开头的“In + 时间段（In twenty minutes）”！',
    explanation:
      '① 审答语核心信号词：In twenty minutes 与将来时连用，意思不是“在二十分钟内”，而是“二十分钟以后（从现在算起再过二十分钟）”；\n② 对照问句时态：问句 will the school bus arrive 是一般将来时，询问“校车还要过多久才会到站”；\n③ 匹配 How 时间三兄弟：How often 管频率（多久一次），How long 管持续时长（配 for + 时间段），唯有 How soon 专门询问“多久以后发生”（常用搭配正是“将来时 + in + 时间段”）。因此选 D。',
    pitfall_summary: '中文常把“校车还要多长时间到？”说成“多长时间”，极易把学生误导到 How long（选项 B）；牢记规则：“答语 for + 时间段选 How long，答语 in + 时间段（表将来）必选 How soon！”',
    core_understanding: 'How long 测量的是动作本身占据的时间段长度（duration），而 How soon 测量的是从当前时刻到未来事件发生时刻之间的等待倒计时（countdown）。',
    extension_tip: '对比追问：如果把对话改成“— ______ did the bus ride take? — About twenty minutes.”，这时该换哪个词组？（答案：换用 How long，询问车程持续耗费了多长时间。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '特殊疑问词组对位规则：一般将来时 will + 答语 In twenty minutes（二十分钟后）必须用 How soon 提问',
    },
    verify: V,
  },
  {
    id: 'q.eng.wh-family-questions.2',
    topic_id: 'eng.wh-family-questions',
    role: 'confirm',
    question_type: 'choice',
    prompt:
      '阅读两处答语的描述角度，选出依次填入①②两处最贴切的一组特殊疑问句：\n"① — ____________ — Tall and thin, with short curly hair.\n② — ____________ — Very kind and always ready to help others."',
    options: [
      {
        key: 'A',
        label: '① What does your cousin look like?　② What is he like?',
      },
      {
        key: 'B',
        label: '① What does your cousin like?　② What does he look like?',
        misconception: '把问兴趣爱好的 What does...like? 错配给了外貌答语，又把专门问外貌长相的 look like 错配给了内在性格品质答语',
      },
      {
        key: 'C',
        label: '① How does your cousin look like?　② What does he like?',
        misconception: '①处犯了经典中式语病：介词 like 后缺宾语必须用代词 What 而绝不能用副词 How；②处问成了个人爱好而非性格品质',
      },
      {
        key: 'D',
        label: '① What is your cousin like?　② What does he like?',
        misconception: '②处 What does he like? 中的 like 是实义动词“喜欢”，用于提问喜欢什么食物或运动，不能提问 kind 这样的性格品质',
      },
    ],
    correct_option: 'A',
    solving_tip: '先给两句答语贴标签：①句“又高又瘦、短卷发”是外貌长相；②句“善良又乐于助人”是性格品质——再去匹配三大 like 问句公式！',
    explanation:
      '① 分析第一组答语“Tall and thin, with short curly hair”：全部在描述看得见的高矮胖瘦与发型外貌，精准对应含感官动词 look 的外貌问句 What does your cousin look like?（注意：绝不能说 How does...look like?，因为介词 like 需要代词 What 作宾语）；\n② 分析第二组答语“Very kind and always ready to help others”：描述的是人物内在性格与品格，应使用“be + like（像……样的人）”结构，即 What is he like?；\n③ 而干扰项中的 What does he like? 里助动词 does 说明 like 是实义动词“喜欢”，只能回答 swimming / music 等喜好。故正确组合为 A。',
    pitfall_summary: '两大高频易错点：① 严禁拼凑出“How ... look like”这种混搭错句（要么说 What does he look like?，要么去掉 like 说 How does he look?）；② 区分 is like（像什么人→性格）与 does like（喜欢什么→爱好）。',
    core_understanding: '同一个单词 like 拥有双重词性：配 be 动词或 look 时它是介词“像”（问特征属性），配助动词 do/does 时它是及物动词“喜欢”（问喜好对象）。',
    extension_tip: '补全三胞胎：如果答语变成“He likes playing chess and collecting stamps.”，问句该怎么问？（答案：What does he like? 或 What does he like doing?）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '三大 like 问句分工：外貌答语配 What does...look like?，性格品质答语配 What is...like?',
    },
    verify: V,
  },
  {
    id: 'q.eng.wh-family-questions.3',
    topic_id: 'eng.wh-family-questions',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '根据答语的所有格信号与空格后的名词，在句首填入恰当的特殊疑问词（首字母大写）：\n"— ______ dictionary is lying on the teacher’s desk?\n— It’s Emma’s. Her name is on the cover."',
    accepted_answers: ['Whose', 'whose'],
    placeholder: '请填写一个特殊疑问词（如 Who / Whose / Which）',
    misconception_hint:
      '不要误填同音词 Who’s 或人物词 Who！答语 It’s Emma’s（是艾玛的）回答物品归属，且空格后紧跟名词 dictionary，必须填所有格疑问词 Whose。',
    solving_tip: '同时抓住两处确凿证据：一是答语里的所有格“Emma’s（艾玛的）”，二是横线后面紧跟着名词 dictionary（词典）！',
    explanation:
      '① 审答语定提问方向：答语“It’s Emma’s.”使用了名词所有格，回答的是“这本词典是谁的”，针对物品归属提问；\n② 审句法结构验词性：空格后面紧跟单数名词 dictionary，再接谓语动词 is lying，说明空格处需要一个能作定语修饰名词的疑问词，构成打包疑问词组“______ dictionary（谁的词典）”；\n③ 排除同音干扰项：Who’s 是 Who is 的缩写，若填入会造成一句出现两个 is（Who is dictionary is lying...）的严重语病，因此唯一正确答案是 Whose。',
    pitfall_summary: '听力和拼写中最容易把 Whose（谁的）与 Who’s（谁是）写串；检验绝招是把 Who’s 展开成 Who is 代回原句读一遍，句子立刻不通顺就能发现写错了。',
    core_understanding: 'Whose 既是疑问代词也是疑问限定词：既可以打包修饰名词（Whose dictionary is this?），也可以单独前置（Whose is this dictionary?），两种句式意思完全等价。',
    extension_tip: '句式互换练习：如果问句是主系表结构“Whose umbrella is that?”，改写成 Whose 后面不紧跟名词的等价问句怎么说？（答案：Whose is that umbrella?）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '答语 Emma’s 表所属关系且空格后紧跟名词 dictionary，句首唯一正确疑问词为 Whose',
    },
    verify: V,
  },
  {
    id: 'q.eng.wh-family-questions.4',
    topic_id: 'eng.wh-family-questions',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】判断下面两组对话中的特殊疑问词使用是否**全部正确**：\n"① — Which season do you prefer, spring or autumn? — Autumn.\n② — How much honey do we need for the fruit salad? — Just two spoons."',
    correct_boolean: true,
    misconception_hint:
      '两组对话全部正确！第①组在句尾给出了“spring or autumn”明确二选一范围，必须用 Which；第②组虽然答语有复数量词 two spoons，但被修饰词 honey（蜂蜜）是不可数名词，提问时必须用 How much！',
    solving_tip: '第①组看句末有没有给定选择范围；第②组不要只看答语 two spoons，要看问句空格后面紧跟的名词 honey 可不可数！',
    explanation:
      '① 核验第一组：句尾明确列出了选择范围“spring or autumn（春天还是秋天）”，在有限定范围的选项里挑“哪一个”应当使用 Which season，而非毫无范围泛问的 What season，第一组正确；\n② 核验第二组：很多同学看到答语“two spoons（两勺）”里有复数 -s 就误以为该用 How many，其实决定用 How many 还是 How much 的关键是**问句中紧跟在后面的那个名词**——honey（蜂蜜）是液体/半流体类不可数名词，提问不可数名词的用量必须用 How much honey（除非问句本身写成了 How many spoons of honey），第二组也完全正确。\n③ 两组均正确，故判断为 true。',
    pitfall_summary: '第二组是最经典的“答语量词反方法”考点：答语回答“two cups / three bottles / two spoons”时，只要问句里没出现 cups/bottles/spoons 而直接跟不可数名词（milk / water / honey），就必须坚持用 How much！',
    core_understanding: 'What 与 Which 的边界在于“候选集是否封闭已知”；How many 与 How much 的边界严格取决于“紧随其后的核心名词的语法可数性”。',
    extension_tip: '变式改写：如果想在第②组问句里改用 How many 来提问，问句前半部分该怎么改？（答案：把量词复数加进问句——How many spoons of honey do we need...?）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '正误核验：给定二选一范围用 Which 正确，紧接不可数名词 honey 用 How much 正确，整题为 true',
    },
    verify: V,
  },
  {
    id: 'q.eng.wh-family-questions.5',
    topic_id: 'eng.wh-family-questions',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '【多选题】下列四组英语问答中，特殊疑问词组与名词可数性或答语意义**完全匹配且语法正确**的有哪些？（选出所有正确项）',
    options: [
      {
        key: 'A',
        label: '— How many sheep are there on Uncle Wang’s farm? — Sixteen.',
      },
      {
        key: 'B',
        label: '— How much are these cotton socks? — Twenty yuan a pair.',
      },
      {
        key: 'C',
        label: '— How many homework do you have every evening? — About an hour’s work.',
        misconception: 'homework（家庭作业）是高频不可数名词，绝不能搭配只接可数名词复数的 How many，应改为 How much homework',
      },
      {
        key: 'D',
        label: '— How far is it from your home to the city library? — About fifteen minutes’ bus ride.',
      },
    ],
    correct_options: ['A', 'B', 'D'],
    misconception_hint:
      '注意排查三个核心细节：sheep 单复数同形（配 are there 是可数复数，用 How many 正确）；How much 问价格时主语是复数 socks 也照样用 How much（正确）；fifteen minutes’ bus ride 是用乘车路程表示距离（配 How far 正确）；唯独 homework 不可数，配 How many 错误！',
    solving_tip: 'A、C 两项查空格后名词的可数性与单复数（sheep vs homework）；B 项看答语是不是在报价钱；D 项看“十五分钟车程”是在答距离还是答时长！',
    explanation:
      '① 审 A 项：sheep（绵羊）属于单复数同形的可数名词，后接 are there 且答语为基数词 Sixteen，询问可数名词复数数量用 How many sheep 完全正确；\n② 审 B 项：答语“Twenty yuan a pair（二十元一双）”回答商品价格，英语中无论所买物品是单数（is this shirt）还是复数（are these cotton socks），询问价格统一用 How much，完全正确；\n③ 审 C 项：homework（家庭作业）与 advice、information、news 同属高频不可数名词，没有复数形式，绝不能用 How many 修饰（应为 How much homework），排除 C；\n④ 审 D 项：“fifteen minutes’ bus ride（十五分钟的公交车路程）”与“ten minutes’ walk”一样，是用通行时间来衡量两地之间的空间距离，精准回答 How far is it from A to B?，完全正确。故选 A、B、D。',
    pitfall_summary: '两大易错认知：① 看到 D 项答语里有 minutes 就误以为问的是 How long——注意末尾的中心词是 ride / walk（车程/步程），本质是距离单位而非持续时间；② 误以为复数商品问价格要改用 How many。',
    core_understanding: 'How much 具有“不可数数量限定词”和“价格疑问词”双重身份；而 How far 的答语既可以用米/公里（5 kilometers），也可以用“所有格时间 + walk/ride/drive”表示路程远近。',
    extension_tip: '快速辨析：答语是“It takes fifteen minutes by bus.”和答语是“It’s fifteen minutes’ bus ride.”，分别对应哪个疑问词组？（答案：前者有动词 takes 表耗时用 How long；后者表路程距离用 How far。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '多选核验：A 单复同形复数用 How many 对，B 问价格用 How much 对，C 不可数 homework 误用 How many 错，D 车程表距离用 How far 对',
    },
    verify: V,
  },
  {
    id: 'q.eng.wh-family-questions.6',
    topic_id: 'eng.wh-family-questions',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '根据答语开头的频度信号词，在横线上填入恰当的特殊疑问词组（两个英文单词，首字母大写）：\n"— ______ do you eat fast food?\n— Hardly ever. My parents cook healthy meals at home."',
    accepted_answers: ['How often', 'how often'],
    placeholder: '请填写两个单词组成的 How 疑问词组',
    misconception_hint:
      '答语 Hardly ever（几乎从不）属于典型频度副词短语，和 always / twice a week / every day 一样回答动作发生的“频率”，必须填 How often。',
    solving_tip: '确定答语第一句“Hardly ever.（几乎从不）”——这是回答“发生频率有多高”，立刻调出频率专属疑问词组！',
    explanation:
      '① 识别答语信号词：Hardly ever 意为“几乎从不”，与 always、usually、often、sometimes、never 以及 once a week、twice a month 同属“频度家族”，用来说明某动作多久发生一次；\n② 对位 How 疑问词组：专门针对频率提问的疑问词组是 How often（多久一次）；\n③ 区分近似干扰：如果答语只说“Twice.（两次）”而不带周期（如 a week），才用 How many times（多少次）；像 Hardly ever 这种描述日常习惯频率的答语，唯一标准问法就是 How often。',
    pitfall_summary: '很多同学只背过看到 twice a week 选 How often，遇到 hardly ever（几乎不）、seldom（很少）或 every two days（每两天一次）时认不出它是频率词，结果错填成 When 或 How long。',
    core_understanding: 'How often 提问的是“次数 ÷ 单位时间”构成的频率比率或频度等级，凡是频度副词（always ~ never）及“次数 + a + 时间周期”都是它的专属答语标志。',
    extension_tip: '易混对比：如果答语只有“Only twice.（就吃过两次，没有每周/每月）”，问句“______ have you tried durian?”该填什么？（答案：填 How many times，问总次数而非频率。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '频度短语 Hardly ever（几乎从不）回答习惯发生频率，唯一对应特殊疑问词组 How often',
    },
    verify: V,
  },
  {
    id: 'q.eng.wh-family-questions.7',
    topic_id: 'eng.wh-family-questions',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '【特殊疑问句连词成句】将下列四个打乱的英文词块排列成一句语法严密的特殊疑问句（注意疑问词组不可拆散）：',
    items: [
      { id: 's1', label: 'borrow from the library' },
      { id: 's2', label: 'every month?' },
      { id: 's3', label: 'How many storybooks' },
      { id: 's4', label: 'does your sister' },
    ],
    correct_order: ['s3', 's4', 's1', 's2'],
    misconception_hint:
      '特殊疑问句语序公式：“打包特殊疑问词组（How many storybooks）+ 一般疑问句语序（助动词 does + 主语 your sister + 动词原形 borrow...）+ 句末时间状语（every month?）”！',
    solving_tip: '第一步先把“How many + 可数复数名词”整体放句首；第二步紧接“助动词 does + 主语”；第三步接还原后的动词原形短语，最后放带问号的时间词！',
    explanation:
      '① 确定句首不可拆分的疑问词组：How many 修饰可数名词复数 storybooks，两者必须像胶水粘在一起整体置于句首，故 s3（How many storybooks）排第一；\n② 切换一般疑问句倒装语序：句中实义动词是 borrow，主语 your sister 为第三人称单数，必须借助助动词 does 放在主语前，故 s4（does your sister）排第二；\n③ 助动词后谓语还原原形：前面有了助动词 does，后面的谓语动词必须用原形 borrow，接地点状语 from the library，故 s1 排第三；\n④ 句尾接时间状语收尾：带问号的 s2（every month?）排第四。完整句子：How many storybooks does your sister borrow from the library every month?',
    pitfall_summary: '初学者组特殊疑问句最常犯两个错误：① 把 storybooks 丢在后面只把 How many 放句首；② 忘了加助动词 does，写成陈述语序 How many storybooks your sister borrows。',
    core_understanding: '识别“How many storybooks / Whose umbrella / Which bus”这类整体打包疑问词组，不仅是造出正确特殊疑问句的核心，更是初中把特殊疑问句改写为宾语从句陈述语序的必备基本功。',
    extension_tip: '高阶衔接挑战：如果在这句话前面加上“Can you tell me...”，把后半句变成宾语从句，does 和 borrow 要发生什么变化？（答案：去掉助动词 does，恢复陈述语序并把三单加回动词：...how many storybooks your sister borrows from the library every month?）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '特殊疑问句语序：打包疑问词组（s3）+ 助动词与主语（s4）+ 动词原形短语（s1）+ 时间状语及问号（s2）',
    },
    verify: V,
  },
  {
    id: 'q.eng.wh-family-questions.8',
    topic_id: 'eng.wh-family-questions',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】小宇想写出规范英文问句来询问“你的新同桌性格怎么样？（对应答语：He is friendly and quiet.）”，请找出他推导组句四步中**最早出错**的一步，并选出正确订正：',
    steps: [
      {
        id: 'step1',
        label: '第一步（判答语选词性）：答语 friendly and quiet 描述人物内在性格，不能用动词“喜欢”，而要用介词 like（像……样的人）。',
      },
      {
        id: 'step2',
        label: '第二步（选句首疑问词）：介词 like 后面缺少宾语“什么样”，句首必须用疑问代词 What，不能用副词 How。',
      },
      {
        id: 'step3',
        label: '第三步（配助动词与主语）：主语 your new deskmate 是第三人称单数，因此在 What 后面配 does your new deskmate。',
      },
      {
        id: 'step4',
        label: '第四步（句尾补词成句）：在主语后面放上 like? 组成完整问句。',
      },
    ],
    error_step_id: 'step3',
    correction_options: [
      {
        key: 'A',
        label: '把第二步改为选疑问副词 How（组成 How does your new deskmate like?）',
        misconception: '介词或及物动词 like 后面必须由代词 What 充当宾语，用副词 How 会导致 like 缺少宾语而成典型病句',
      },
      {
        key: 'B',
        label: '把第三步改为配助动词 do your new deskmate',
        misconception: '不仅三单主谓不一致，而且只要用了助动词 do/does，句尾的 like 就变成了动词“喜欢”，变成问爱好而非性格',
      },
      {
        key: 'C',
        label: '把第三步改为配 be 动词 is your new deskmate（组成 What is your new deskmate like?）',
      },
      {
        key: 'D',
        label: '把第四步改为在句尾放 look like?（组成 What does your new deskmate look like?）',
        misconception: 'What does...look like? 专门用于询问高矮胖瘦等外貌长相，与答语 friendly and quiet（友善文静的性格）不匹配',
      },
    ],
    correct_option: 'C',
    misconception_hint:
      '既然第一步已经正确判断出此处的 like 是介词“像”而不是实义动词“喜欢”，介词短语不能单独作谓语，也绝不能配助动词 does，必须与 be 动词（is）搭档构成 be like！',
    solving_tip: '顺着第一步的结论往下验：句中只有介词 like 没有实义动词时，疑问句到底该请“be 动词”还是请“助动词 does”出马？',
    explanation:
      '① 核查第一步与第二步：询问性格品质确实要用介词 like（像……样的人），且介词宾语由疑问代词 What 充当，前两步逻辑完全严密；\n② 找出第三步严重矛盾：因为句中没有实义动词，like 是介词，必须靠 be 动词构成系表结构“be like（像……）”；小宇在第三步错配了助动词 does，直接把句尾的 like 逼成了实义动词“喜欢”，整句话变成了“What does your new deskmate like?（你的新同桌喜欢什么？）”，与性格答语彻底跑偏！\n③ 正确订正应将第三步改为配 be 动词 is your new deskmate，与第四步拼成标准性格问句：What is your new deskmate like? 因此定位 step3，选 C。',
    pitfall_summary: '这道题直击“be 动词与助动词 do/does 分工”在特殊疑问句里的灵魂应用：记住“介词 like 找 be 动词（is like 像什么人），实义动词 like 找助动词（does like 喜欢什么物）”。',
    core_understanding: '三大 like 问句表面只差一两个小词，底层其实是两套完全不同的谓语骨架：系表骨架（be + prep. like）负责描绘主体特质，动宾骨架（do/does + v. like）负责询问动作指向的喜好对象。',
    extension_tip: '一步检验法：如果答语改成“He likes science fiction books.”，小宇原来的第三步“does your new deskmate”对不对？（答案：这时就完全对了，因为答语回答喜好，like 变回实义动词“喜欢”，正好配助动词 does！）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '分步找错核验：step1/step2 正确，step3 误给介词 like 配助动词 does（最早出错步），应改为 be 动词 is（选 C）',
    },
    verify: V,
  },
  {
    id: 'q.eng.wh-family-questions.9',
    topic_id: 'eng.wh-family-questions',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '【答语反向确定配对】根据左侧四组对话的答语信号与空格后成分，与右侧唯一正确的特殊疑问词（组）一一配对（右侧含 1 个干扰项）：',
    left_items: [
      { id: 'L1', label: '— ______ is the girl in a yellow raincoat? — She is my cousin Mia.' },
      { id: 'L2', label: '— ______ do you stay in Grandma’s village every summer? — For about three weeks.' },
      { id: 'L3', label: '— ______ is the nearest metro station from here? — About two kilometers.' },
      { id: 'L4', label: '— ______ milk is left in the fridge? — Only half a bottle.' },
    ],
    right_options: [
      { id: 'R1', label: 'How far（询问两地距离，配公里数或路程）' },
      { id: 'R2', label: 'How much（修饰不可数名词询问剩余分量）' },
      { id: 'R3', label: 'How soon（询问多久以后发生，配将来时 + in 时间段）' },
      { id: 'R4', label: 'Who（询问人物身份或亲属关系）' },
      { id: 'R5', label: 'How long（询问动作持续时长，配 for + 时间段）' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R4' },
      { left_id: 'L2', right_id: 'R5' },
      { left_id: 'L3', right_id: 'R1' },
      { left_id: 'L4', right_id: 'R2' },
    ],
    misconception_hint:
      '抓住每题唯一确凿证据：L1 答人物身份配 Who（R4）；L2 答“For about three weeks（持续约三周）”配 How long（R5，注意区分干扰项 R3 How soon）；L3 答两公里距离配 How far（R1）；L4 紧跟不可数名词 milk 配 How much（R2）。',
    solving_tip: '严格执行“先圈答语信号词”：L1 圈 my cousin Mia；L2 圈 For about three weeks；L3 圈 two kilometers；L4 圈空格后的不可数名词 milk！',
    explanation:
      '① L1 答语“She is my cousin Mia.”点明女孩的身份与亲属关系（不是归属所有格），句首用人物疑问代词 Who，对应 R4；\n② L2 答语“For about three weeks.”由介词 for 引出持续三周的时间段，询问每年夏天在奶奶村里住多长时间，对应持续时长词组 How long（R5）；\n③ L3 问句含 from here 且答语“About two kilometers.”给出两公里空间距离，对应距离疑问词组 How far（R1）；\n④ L4 空格后紧跟液体不可数名词 milk，答语“Only half a bottle.”回答剩余牛奶的量，修饰不可数名词必须用 How much（R2）。R3（How soon）因无“将来时 + in + 时间段”语境而成为干扰项。',
    pitfall_summary: '把 R3（How soon）和 R5（How long）放在同一题里同台对比，就是为了强化条件反射：看到答语开头是 For + 时间段，立刻连 How long；看到答语开头是 In + 时间段且问句是将来时，才连 How soon。',
    core_understanding: '英语特殊疑问词体系是一个高度结构化的“问—答映射表”，只要把“身份（Who）/ 归属（Whose）/ 可数（How many）/ 不可数（How much）/ 距离（How far）/ 频率（How often）/ 持续（How long）/ 倒计时（How soon）”八个锚点对准答语信号，就能做到准确选出。',
    extension_tip: '干扰项激活练习：请把 L2 的问句和答语微调两处，让它变成必须连 R3（How soon）的对话！（答案：— How soon will you go to Grandma’s village? — In about three weeks.）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '一对一配对核验：L1->R4(Who), L2->R5(How long), L3->R1(How far), L4->R2(How much)，R3(How soon)为干扰项且顺位已打乱',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'english-prim-prep-wh-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
