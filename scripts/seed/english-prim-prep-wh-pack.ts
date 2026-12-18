import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'confirmed',
  reviewer: 'RootTrace 课程扩充教研组（逐题确认）',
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
        "“在七点”“在星期一”“在五月”都有一个“在”，英语却分别用 at、on、in。选这些介词，先看说的是钟点、哪一天还是月份。说地点和方向时，可以在脑子里画一幅图。比如，走过马路和走进树林再穿出来，走法就不一样。",
      core_rules: [
        '钟点前用 at，具体某天前用 on，月份、季节、年份前用 in。平常说 in the morning，但星期天早晨要说 on Sunday morning。',
        '在外面前方说 in front of，在里面靠前说 in the front of。在两者之间常用 between，在一群人或物当中常用 among。',
        '横过马路用 across，从树林里穿过用 through。说出行方式可以用 by bus、by car 或 on foot。带上 a 或 my 时，可以说 on a bus、in my car。',
      ],
      steps: [
        '第一步：读完空后面的词，看看说的是时间、位置、方向还是怎么出行。',
        '第二步：遇到时间，先找有没有说哪一天。再分清是几点还是几月。',
        '第三步：遇到位置或方向，把人和物画出来，看看是在里面、外面，还是从一边走向另一边。',
        '第四步：遇到交通工具，看看前面有没有 a、the、my 等词。最后把整个短语读一遍。',
      ],
      pitfall:
        '别只看到 morning 就用 in，前面有 Sunday 要用 on。别把 by bus 和 on a bus 合成 by a bus。说“在车前面”时，想清楚人在车内还是车外。',
      parent_tip:
        "请孩子画一辆公交车，司机在车内前部，自行车在车外前方。给司机标上 in the front of the bus，给自行车标上 in front of the bus。多出来的 the 帮我们区分了里面和外面。",
      worked_example: {
        problem:
          '用恰当的介词（at / on / in / across / through）填空：① Our school science fair opens ______ 8:30 ______ Friday morning. ②（横过马路，从隧道里穿过）Be careful when you walk ______ the busy street, and never run ______ the dark tunnel. ③ My cousin was born ______ October, ______ a warm autumn afternoon.',
        walkthrough: [
          '第一步：8:30 是钟点，前面填 at。Friday morning 是星期五那天的早晨，前面填 on。',
          '第二步：过马路是从一边走到另一边，填 across。穿隧道是从里面穿过，填 through。',
          '第三步：October 是十月，填 in。a warm autumn afternoon 说的是秋天某个温暖的下午，填 on。',
        ],
        answer: '① at; on　② across; through　③ in; on',
      },
      mistake_contrast: {
        wrong: 'We went to the museum by a bus in Sunday morning, and waited in the front of the building gate.',
        correct: 'We went to the museum on a bus (或 by bus) on Sunday morning, and waited in front of the building gate.',
        analysis:
          '坐公交车可以说 by bus 或 on a bus，不能混在一起。星期天早上用 on Sunday morning。在大门外面等，用 in front of，不加 the。',
      },
      quick_checks: [
        {
          question: '为什么说 in the evening，却说 on a rainy evening？',
          answer:
            '前者只说在晚上，后者说的是某个下雨的晚上。',
        },
        {
          question: '阳光穿窗而过和小船横渡湖面，分别用哪个词？',
          answer:
            '阳光透过窗户用 through。小船从湖的一边到另一边用 across。',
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
        "别人回答“是小明的”，你就知道问的是“谁的”，不是“谁”。英语里的疑问词也可以这样选。先想想答句告诉了你什么，再看问句还缺什么。比如“二十分钟后到”问的是还要等多久，不是路有多远。",
      core_rules: [
        '问人用 Who，问谁的用 Whose，问地点用 Where，问时间用 When，问原因用 Why。问什么常用 What，在给出的选项中挑一个常用 Which。',
        '能直接数的东西问多少个，用 How many 加复数名词。问牛奶、蜂蜜等的量或问价钱，用 How much。',
        '问多远用 How far，问持续多久用 How long，问还要过多久用 How soon。问多久一次用 How often，问总共几次用 How many times。',
        '问长相常说 What does he look like? 问性格常说 What is he like? 问喜欢什么说 What does he like?',
      ],
      steps: [
        '第一步：读答句，圈出能说明问什么的词，像 Emma’s、two kilometers、twice a week。',
        '第二步：分清答的是人、物、时间、地点，还是数量、价格或距离。',
        '第三步：看空后面紧跟的名词或动词。比如问蜂蜜的量用 How much honey，问几勺用 How many spoons。',
        '第四步：连起来读问答，试试用中文再问一遍，看看答句能不能答上。',
      ],
      pitfall:
        'Who’s 和 Whose 听起来一样，但 Who’s 可以展开成 Who is 或 Who has。问“谁的书”用 Whose book。遇到时间别只看数字，还要看前面的 for 或 in。',
      parent_tip:
        "玩一轮“听答案猜问题”。“住了三天”问住了多久，用 How long。“三天后到”问还要多久，用 How soon。“每周三次”问多常一次，用 How often。",
      worked_example: {
        problem:
          '根据答语填入恰当的特殊疑问词（组）：① — ______ badminton racket is this on the bench? — It’s Leo’s. ②（问还要等多久）— ______ will the high-speed train arrive? — In fifteen minutes. ③ — ______ is your new math teacher like? — She is patient and humorous.',
        walkthrough: [
          '第一步：It’s Leo’s. 说明球拍是利奥的。问谁的球拍，填 Whose。',
          '第二步：In fifteen minutes 表示十五分钟后到。问还要过多久，填 How soon。',
          '第三步：有耐心又幽默，说的是性格。用“What is your new math teacher like?”，填 What。',
        ],
        answer: '① Whose　② How soon　③ What',
      },
      mistake_contrast: {
        wrong: '— How long will your dad come back from Shanghai? — In three days. / — Who’s notebook is that? — Mine.',
        correct: '— How soon will your dad come back from Shanghai? — In three days. / — Whose notebook is that? — Mine.',
        analysis:
          'In three days 表示三天以后回来，不是持续三天，要用 How soon。Mine 表示“我的”，所以第二句要问 Whose notebook，不能写成 Who’s notebook。',
      },
      quick_checks: [
        {
          question: 'For two hours. 和 In two hours. 分别可以回答什么问题？',
          answer:
            '问持续多久用 How long。问还要过多久才到用 How soon。',
        },
        {
          question: '“What does he look like?”“What is he like?”和“What does he like?”分别问什么？',
          answer:
            '第一句问长相，第二句常问性格，第三句问爱好。',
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
        misconception: '钟点和某天的早晨都用了 in，月份却用了 on。',
      },
      {
        key: 'B',
        label: 'at; in; in',
        misconception: '只记住了 in the morning，没看见前面还说了这是怎样的一个早晨。',
      },
      {
        key: 'C',
        label: 'at; in; on',
      },
      {
        key: 'D',
        label: 'on; at; on',
        misconception: '记得有 at 和 on，但用反了位置。钟点用 at，月份用 in。',
      },
    ],
    correct_option: 'C',
    solving_tip: '把三个时间读完整，分清几点、几月和哪一天的早晨。',
    explanation:
      '①9:00 是钟点，说 at 9:00。A 用 in，D 用 on，都不对。\n②January 是一月，说 in January。\n③a cold snowy morning 说的是某个寒冷又下雪的早晨，要用 on。B 只看到了 morning，用了 in，所以选 C。',
    pitfall_summary: '平时说 in the morning，但说到某一天的早晨，要换成 on。',
    core_understanding: '钟点前用 at，月份前用 in，具体某天的早晨前用 on。',
    extension_tip: '换成“1 月 15 日的早晨”呢？（答：on the morning of January 15th。）',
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
        misconception: '只想到司机在前面，没想到司机坐在车里。',
      },
      {
        key: 'B',
        label: 'in the front of; across',
      },
      {
        key: 'C',
        label: 'in the front of; through',
        misconception: '把“过马路”当成了“穿过隧道”。过马路用 across。',
      },
      {
        key: 'D',
        label: 'in front of; through',
        misconception: '既把司机放到了车外，又把横过路面当成了从里面穿过。',
      },
    ],
    correct_option: 'B',
    solving_tip: '想象一下，司机坐在车里还是车外？鸭子是怎样过马路的？',
    explanation:
      '①司机坐在车厢里面的前部，用 in the front of the bus。A 和 D 少了 the，就成了在车外的前方。\n②鸭子从路的一边走到另一边，说 walk across the road。C 的 through 常指从里面穿过，比如穿过隧道。\n③两处合起来是 in the front of 和 across，选 B。',
    pitfall_summary: '中文都说“前面”，英语要分车里和车外。想想司机的座位在哪里。',
    core_understanding: 'in front of 指在外面前方，in the front of 指在里面靠前的部分。',
    extension_tip: '自行车停在公交车前面，怎么说？（答：A bike is in front of the bus. 自行车在车外。）',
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
      'Sunday 回答的是“哪一天”还是“几点钟”？',
    solving_tip: '把前后两个 afternoon 前面的词比一比。',
    explanation:
      '①前面只说“在下午”，没有说哪天，用 in the afternoon。\n②后面多了 Sunday，说的是星期日那天的下午。\n③说某一天的下午用 on，所以填 on。',
    pitfall_summary: '两个地方都有 afternoon，却不能都填 in。要把 Sunday 一起读出来。',
    core_understanding: '只说上午、下午或晚上常用 in。说的是具体哪天的上午、下午或晚上，就用 on。',
    extension_tip: '儿童节那天用什么介词？（答：用 on，说 on Children’s Day。）',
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
      '比较 by car 和 in my car，哪一种能把 my 换成 his？',
    solving_tip: '看看 car 前面除了 by，还有没有别的词。',
    explanation:
      '①on foot 表示步行，这里没错。\n②说“坐小汽车”可以用 by car。by 和 car 之间不加 his。\n③想保留 his，要说 in his car。因此原句的 by his car 不对。',
    pitfall_summary: '把 by car 和 in his car 拼成了 by his car。读的时候把这两种说法分开。',
    core_understanding: '说出行方式可以用 by 加交通工具名，如 by bus、by car。步行说 on foot。',
    extension_tip: '坐地铁除了 by subway，还能怎样用 the subway 来说？（答：on the subway。）',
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
        misconception: '只想到“在中间”，没看见句中清楚地说了是哪两个人。',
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
      '看看 B 里 Emma 坐在哪两个人之间。',
    solving_tip: '把每句话画成小图，再看介词能不能说出图里的位置、方向或时间。',
    explanation:
      '①A 的苹果树在房子外面前方，用 in front of our house，正确。\n②B 说坐在 Lily 和 Lucy 两个人之间，应该用 between Lily and Lucy，不用 among。\n③C 的阳光透过玻璃窗照进来，用 through，正确。\n④D 的 during the day 是“白天”，at night 是“夜里”，都对。选 A、C、D。',
    pitfall_summary: 'among 和 between 都能译成“在……中间”。说在两个点名的人之间，用 between。',
    core_understanding: '在两个人之间说 between A and B。在一群人当中常用 among。',
    extension_tip: '把 Lily and Lucy 换成 her classmates 呢？（答：可以说 among her classmates，意思是“在同学们当中”。）',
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
      '穿过树林更像过马路，还是更像穿过隧道？',
    solving_tip: '想一想，人在林子里走，还是从林子上方过去？',
    explanation:
      '①从桥的一头走到另一头可以说 walk across the bridge。从一个地方内部穿过常用 through。\n②the thick forest 是茂密的森林。徒步的人走在树林里，身边都是树。\n③所以说 walk through the thick forest，填 through。',
    pitfall_summary: '中文都说“穿过”，不一定都用 across。走进树林再走出来，用 through。',
    core_understanding: 'across 常指从一边到另一边，through 常指从里面穿过。',
    extension_tip: '“游过一条小河”怎么说？（答：swim across a small river，意思是从一岸游到另一岸。）',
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
      '哪个词块能回答“站在哪里”？哪个词块末尾有句号？',
    solving_tip: '先说谁站着，再说站在哪里，最后说时间。',
    explanation:
      '①s4 的 The art teacher stood 说美术老师站着，放在开头。\n②老师站在教室里面的前部，接 s2 的 in the front of the classroom。\n③先放 s1 的 at 8:30，再放带句号的 s3 的 “on Tuesday morning.”。\n④顺序是 s4 → s2 → s1 → s3。连起来是 The art teacher stood in the front of the classroom at 8:30 on Tuesday morning.',
    pitfall_summary: '别把 in the front of 里的 the 漏了。老师站在教室里，不是教室外。',
    core_understanding: '这句话先说地点，再说时间。时间先说几点，再说哪天。',
    extension_tip: '“5 月 1 日早上七点”怎么说？（答：at 7:00 on the morning of May 1st。）',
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
      '先分清“两座建筑之间”和“一片树林当中”。',
    solving_tip: '先把四组分成位置、时间和出行方式，再选介词。',
    explanation:
      '①L1 指在图书馆和电影院之间，用 between，配 R4。\n②L2 指在几百棵松树当中，用 among，配 R5。\n③L3 指 5 月 1 日那天的下午，用 on，配 R1。\n④L4 的 car 前有 her new，要说 in her new car，配 R3。R2 的 by 可以用在 by car 里，这里不合适。',
    pitfall_summary: '看到 car 就想选 by。先看看前面有没有 her 这样的词。',
    core_understanding: '介词常和后面几个词一起用。比较 by car 和 in her car 就能看出区别。',
    extension_tip: '把 her new car 换成 a double-decker bus 呢？（答：用 on，说 on a double-decker bus。）',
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
        misconception: '把几点钟当成了某一天。7:30 前用 at。',
      },
      {
        key: 'B',
        label: '把第三步改为 we set off by a bus',
        misconception: '觉得 bus 是单数就加 a，但表示乘车方式时说 by bus。',
      },
      {
        key: 'C',
        label: '把第四步改为 and stopped in the front of the zoo gate.',
        misconception: '看到“前面”就加 the，忘了车停在大门外面。',
      },
      {
        key: 'D',
        label: '把第二步改为 on Saturday morning,',
      },
    ],
    correct_option: 'D',
    misconception_hint:
      '在 in the morning 和 on Saturday morning 里，哪一个说清楚了是哪一天？',
    solving_tip: '按顺序看四处，先查时间，再查怎么去、停在哪儿。',
    explanation:
      '①第一步的 7:30 是钟点，用 At，不能像 A 那样换成 On。\n②第二步说星期六早晨，不是平时的早晨。要把 in Saturday morning 改成 on Saturday morning。\n③第三步的 by bus 是对的，B 多加了 a。第四步说停在动物园大门外，C 加了 the 就变成里面的前部了。\n④最先错的是第二步，选 D。',
    pitfall_summary: '看到 morning 容易顺手填 in。先往前看，有没有说明是星期几。',
    core_understanding: '说具体某天的早晨，用 on，如 on Saturday morning。',
    extension_tip: '坐在公交车里面的前排怎么说？（答：in the front of the bus。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '分步找错核验：step1/step3/step4 均符合介词语法，step2 中 Saturday morning 属具体某天早晨应改 in 为 on',
    },
    verify: V,
  },
  {
    id: 'q.eng.prepositions-time-place.10',
    topic_id: 'eng.prepositions-time-place',
    role: 'practice',
    question_type: 'fill_blank',
    prompt: '从 past 和 to 中选词说钟点：7:45 可以说成 "It\'s a quarter ______ eight."，横线上填什么词？',
    accepted_answers: ['to', 'To'],
    placeholder: '请填写一个英语单词',
    misconception_hint: '7:45 离 8 点还差几分钟？',
    solving_tip: '过了半小时，常说“差几分钟到下一个整点”。a quarter 是 15 分钟。',
    explanation:
      '①7:45 离 8:00 还差 15 分钟。\n②15 分钟是一刻钟，英语说 a quarter。\n③“差多少分钟到几点”用 to，所以说 It\'s a quarter to eight，填 to。',
    pitfall_summary: '容易填 past。past 表示“过了几点多少分”，a quarter past eight 是 8:15，不是 7:45。',
    core_understanding: '30 分钟以内用 past，说“过了几点”；超过 30 分钟用 to，说“差几分钟到下一点”。也可以直接读 seven forty-five。',
    extension_tip: '8:30 用 past 怎么说？（答：It\'s half past eight，half 表示半小时）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '超过半点用 to 表示差几分到下一整点：7:45 = a quarter to eight',
    },
    verify: { status: 'confirmed', reviewer: 'RootTrace 内容组（逐题确认）', date: '2026-12-16' },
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
        misconception: '以为问校车多久来一次，实际问这一次还要等多久。',
      },
      {
        key: 'B',
        label: 'How long',
        misconception: '看到了二十分钟，没注意是二十分钟以后。',
      },
      {
        key: 'C',
        label: 'How far',
        misconception: '想到校车要走一段路，但答句没有说路有多远。',
      },
      {
        key: 'D',
        label: 'How soon',
      },
    ],
    correct_option: 'D',
    solving_tip: '先读答句，特别留意 twenty minutes 前面的 In。',
    explanation:
      '①In twenty minutes 在这里是“二十分钟后”。问句里有 will，校车还没到。\n②A 的 How often 问多久一次，B 的 How long 问持续多久。这里不是问车隔多久来一趟，也不是问坐多久。\n③C 的 How far 问多远。这里问还要等多久车才到，用 D 的 How soon，选 D。',
    pitfall_summary: '看到 twenty minutes 就选 How long，容易漏看 In。这里是“再过二十分钟”，不是“持续二十分钟”。',
    core_understanding: '问还要多久才发生，常用 How soon。回答常用 in 加一段时间。',
    extension_tip: '改问“坐车花了多长时间”呢？（答：How long did the bus ride take?）',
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
        misconception: '把“喜欢什么”当成了“长什么样”，第二句又问成了长相。',
      },
      {
        key: 'C',
        label: '① How does your cousin look like?　② What does he like?',
        misconception: '想到中文“长得怎么样”就用 How，没注意后面有 like。',
      },
      {
        key: 'D',
        label: '① What is your cousin like?　② What does he like?',
        misconception: '把第二句的 like 当成“喜欢”，但回答说的是性格。',
      },
    ],
    correct_option: 'A',
    solving_tip: '看两句回答，分清哪句说长相，哪句说性格。',
    explanation:
      '①又高又瘦、留着短卷发，说的是长相。问“What does your cousin look like?”，不用 C 的“How...look like?”。\n②善良、乐于助人，说的是性格。问“What is he like?”。\n③B 先问爱好，再问长相。D 第二句也在问喜欢什么，都和回答对不上。选 A。',
    pitfall_summary: '三个问句都有 like。别只看这个词，还要看前面是 look、is 还是 does。',
    core_understanding: '问长相常用“What does he look like?”，问性格常用“What is he like?”，问爱好用“What does he like?”。',
    extension_tip: '答句是 He likes playing chess. 怎么问？（答：What does he like doing?）',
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
      '答句说的是“这是埃玛”，还是“这是埃玛的”？',
    solving_tip: '先看 Emma’s 末尾的 ’s 表示什么。',
    explanation:
      '①It’s Emma’s. 是“这是埃玛的”，所以问的是词典是谁的。\n②空后紧跟 dictionary，合起来要问“谁的词典”，用 Whose dictionary。\n③Who’s 在这里展开是 Who is，后面还有 is lying，就多了一个 is。填 Whose。',
    pitfall_summary: 'Whose 和 Who’s 读音一样。把 Who’s 展开来读，就知道放在这里不通。',
    core_understanding: '问一件东西属于谁，用 Whose 加物品名。',
    extension_tip: 'Whose umbrella is that? 还能怎么问？（答：Whose is that umbrella?）',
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
      '能直接说“两个蜂蜜”吗？能直接数的是蜂蜜还是勺子？',
    solving_tip: '第一组看 or 两边有什么，第二组看问句里问的是蜂蜜还是勺子。',
    explanation:
      '①第一组让人在春天和秋天之间选一个。用 Which season 问“哪个季节”，对。\n②第二组问蜂蜜的量，honey 不能直接按个数来数，要用 How much honey。\n③答句虽说 two spoons（两勺），但问句问的不是几勺。两组都对。',
    pitfall_summary: '看到答句里的 spoons 就想改成 How many。先回到问句，看看空后跟的是什么。',
    core_understanding: '问多少个用 How many，问多少蜂蜜用 How much。',
    extension_tip: '想问需要几勺蜂蜜呢？（答：How many spoons of honey do we need?）',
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
        misconception: '中文可以说“几项作业”，就以为 homework 能直接按个数来数。',
      },
      {
        key: 'D',
        label: '— How far is it from your home to the city library? — About fifteen minutes’ bus ride.',
      },
    ],
    correct_options: ['A', 'B', 'D'],
    misconception_hint:
      'D 里的 bus ride 指车程。想想“十五分钟的车程”和“花了十五分钟”的区别。',
    solving_tip: '读答句，分清问的是数量、价钱还是路程。',
    explanation:
      '①A 的 sheep 单复数写法一样。答句说有十六只，用 How many sheep，正确。\n②B 的 Twenty yuan a pair 是一双二十元。问价格用 How much，正确。\n③C 的 homework 是不可数名词，不能用 How many，要说 How much homework。\n④D 说两地相隔十五分钟的车程，用 How far 问多远，正确。选 A、B、D。',
    pitfall_summary: '看到 socks 是复数就想用 How many。但答句是价钱，不是几双。',
    core_understanding: '先想问的是什么，再看名词能不能数。问价格不论买几件都可以用 How much。',
    extension_tip: '问坐车花多久和问两地多远分别用什么？（答：问花多久用 How long，问多远用 How far。）',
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
    accepted_answers: ['How often', 'How frequently'],
    case_sensitive: true,
    placeholder: '请填写两个单词组成的 How 疑问词组',
    misconception_hint:
      '把 Hardly ever 换成“Once a week.”，想想问句会不会变。',
    solving_tip: '先想想 Hardly ever 是说总共几次，还是说平时常不常做。',
    explanation:
      '①Hardly ever 是“几乎从不”，说的是平时很少做。\n②问平时多久一次，用 How often。\n③How many times 问一共几次，答句可以是“Twice.”，和这里不同。所以填 How often，也可填 How frequently。',
    pitfall_summary: '“几乎从不”没有说具体次数，但也能回答“多久一次”。',
    core_understanding: '问频率，也就是一件事做得多不多、多久做一次，用 How often。',
    extension_tip: '只回答“Only twice.”，要问一共吃过几次榴莲，怎么问？（答：How many times have you tried durian?）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '频度短语 Hardly ever（几乎从不）回答习惯发生频率，可用 How often 或 How frequently 提问',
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
      '先找到有 How many 的卡片和带问号的卡片。',
    solving_tip: '先把“多少本故事书”放在一起，再找是谁借书。',
    explanation:
      '①s3 的 How many storybooks 问多少本故事书，放在句首。\n②your sister 指一个人，问句用 does，接 s4 的 does your sister。\n③有了 does，borrow 用原形，接 s1 的 borrow from the library。\n④s2 的 every month? 放在最后。顺序是 s3 → s4 → s1 → s2，连起来是 How many storybooks does your sister borrow from the library every month?',
    pitfall_summary: '别把 storybooks 放到 borrow 后面。问“多少本故事书”时，这几个词要一起放在开头。',
    core_understanding: '用 does 提问时，后面的动词用原形，如 does your sister borrow。',
    extension_tip: '前面加 Can you tell me，后半句怎么变？（答：用陈述句的顺序，写成 how many storybooks your sister borrows from the library every month?）',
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
        misconception: '把“怎么样”直接换成 How，却没有看句尾还有 like。',
      },
      {
        key: 'B',
        label: '把第三步改为配助动词 do your new deskmate',
        misconception: '以为只要把 does 换成 do 就行，但主语是一个同桌。',
      },
      {
        key: 'C',
        label: '把第三步改为配 be 动词 is your new deskmate（组成 What is your new deskmate like?）',
      },
      {
        key: 'D',
        label: '把第四步改为在句尾放 look like?（组成 What does your new deskmate look like?）',
        misconception: '想到 look like，却没注意答句说的是性格，不是长相。',
      },
    ],
    correct_option: 'C',
    misconception_hint:
      '“善良”和“喜欢看书”，哪个能回答 “What does he like?”？',
    solving_tip: '先读答句，想想它说的是性格、长相还是爱好。',
    explanation:
      '①题目问新同桌的性格，前两步选 like 和 What 都对。\n②第三步用了 does，就变成问“新同桌喜欢什么”。B 换成 do 仍是问爱好，而且一个同桌不能配 do。\n③A 换成 How 也问不出性格。D 加 look 就变成了问长相。\n④第三步要用 is，连起来是 What is your new deskmate like? 所以选 C。',
    pitfall_summary: 'What does...like? 和 What is...like? 只差一个词，问的却是两件事。',
    core_understanding: '问性格常用 “What is...like?”，此时 like 不是“喜欢”。',
    extension_tip: '如果回答“He likes science fiction books.”，原来的 does 对吗？（答：对，这时问的是爱好。）',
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
      '先找出能回答“多远”的 two kilometers，再看 half a bottle 说的是什么。',
    solving_tip: '把答句里的名字、时间、距离和数量分别圈出来。',
    explanation:
      '①L1 回答是表亲 Mia，问“谁”用 Who，配 R4。\n②L2 的 For about three weeks 表示住了大约三周。问住多久用 How long，配 R5。\n③L3 的 two kilometers 是两千米。问多远用 How far，配 R1。\n④L4 问还剩多少牛奶，用 How much，配 R2。R3 的 How soon 问还要过多久，这里没有这样的回答。',
    pitfall_summary: '看到 three weeks 别急着选。for 表示持续三周，in 在将来时里可以表示三周后。',
    core_understanding: '答句说的是谁、多久、多远还是多少，决定了问句用哪个疑问词。',
    extension_tip: '怎样改第二组才能用 How soon？（答：—How soon will you go to Grandma’s village? —In about three weeks.）',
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
