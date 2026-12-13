import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 英语教研扩充组（双人核验）',
  date: '2026-12-08',
};

const TOPICS: Topic[] = [
  {
    id: 'eng.past-continuous-when-while',
    subject: 'english',
    name: '过去进行时（was / were doing）与 when / while',
    grade: 8,
    stage: '初中',
    module: 'eng_tense_voice',
    standard:
      '掌握过去进行时（was/were + V-ing）在过去具体时刻的构成与用法，熟练区分 when 与 while 引导过去长短动作及双长并行动作的时态搭配',
    curriculum_ref:
      "人教版初中英语（2024）八年级下册 Unit 5 语法：Past continuous tense（when / while）；英语课标（2022）三级语法",
    mastery:
      '见到过去具体时刻（at 8:00 last night / at that time）自觉用 was/were + doing；分清延续性长背景动作（while + was/were doing）与突发瞬间短动作（when + did），以及两个同时进行的持续动作（while ... was/were doing, ... was/were doing）',
    study_guide: {
      concept_plain:
        "一般过去时表示过去发生的、已完成的动作；过去进行时（was / were + V-ing）表示过去某一时刻正在进行的动作。一句话里有两个过去的动作时：持续时间较长的背景动作用过去进行时，常放在 while 后面；突然发生的短暂动作用一般过去时，常放在 when 后面。两个动作同时持续进行时（“一边……一边……”），常用 while 连接，两边都用过去进行时。",
      core_rules: [
        '过去精确时刻公式：句中出现精确到点的过去时间（at 8:00 last night / at this time yesterday / at that moment / from 7 to 9 last night）→ 用 was / were + V-ing（I / he / she / it 及单数主语用 was，we / you / they 及复数主语用 were）。',
        '长短动作“背景 + 插曲”口诀：长背景用进行（was / were doing，可配 while 或 when），短突袭用过去（一般过去时 did，只能配 when，绝不能跟在 while 后面）。',
        '双长并行口诀：两个持续性动作在过去同一时段同时进行（没有谁打断谁）→ 连词用 while，主句和从句都用过去进行时（While Mum was cooking, Dad was washing dishes.）。',
      ],
      steps: [
        '第一步圈时间信号：分清“笼统过去”（yesterday / last night → 一般过去时 did）和“精确到点的过去时刻”（at 9 p.m. last night / at that time → 过去进行时 was / were doing）。',
        '第二步比动作长短：同句出现两个动作时，先判谁是可持续几分钟到几小时的“长背景”（read, sleep, walk, cook, rain），谁是一秒钟发生的“短插曲”（ring, knock, arrive, go out, fall）。',
        '第三步配准连词与时态：while 后面只接延续性长动作（while + was / were doing）；瞬间短动作（did）前面只能用 when；若两边都是平行持续的长动作，连词选 while 且两边都用 was / were doing。',
        '第四步查主谓一致与 -ing 拼写：特别留意第一人称 I 配 was（不是 were），复数并列主语配 were；检查去不发音 e（making / writing）与重读闭音节双写（running / swimming / shopping）。',
      ],
      pitfall:
        '① 只看句末的 last night 就盲目填一般过去时，漏看了前面的精确时刻 at 8:00；② 在 while 后面误接瞬间短动作（错写成 while the bell rang 或 while the lights were going out）。',
      parent_tip:
        "用一句话问孩子：“昨晚停电时，我正在写作业。”哪个动作持续的时间长（正在写作业：was doing homework），哪个是突然发生的（停电：the lights went out）？能分清长短动作，就知道 while 后面通常接持续的动作，when 后面可以接突然发生的动作。",
      worked_example: {
        problem:
          '用括号内动词的适当形式或连词 when / while 填空：① — What ______ you ______ (do) at 7:30 yesterday evening? — I ______ (practice) the violin. ② My brother was riding his bike home ______ it suddenly ______ (begin) to rain heavily. ③ ______ Grandpa was watering the flowers, Grandma ______ (make) tea in the kitchen.',
        walkthrough: [
          '圈精确时刻定第①题：at 7:30 yesterday evening 确定昨晚七点半正在进行的动作 → 问句主语 you 配 were doing，答句主语 I 配 was practicing（practice 去 e 加 -ing）。',
          '比动作长短定第②题：“骑车回家（was riding）”是持续背景长动作，“突然开始下大雨”是半路发生的短插曲 → 突发短动作前填连词 when，begin 变不规则过去式 began。',
          '看平行动作定第③题：“爷爷浇花”与“奶奶泡茶”是同一时段互不打断的两个持续长动作 → 句首填连词 While，主句也用过去进行时 was making。',
          '复查易错点：人称搭配（you → were，I / Grandma → was）、去 e 加 -ing（practicing / making）以及 begin 的过去式 began 拼写全部准确。',
        ],
        answer: '① were；doing；was practicing　② when；began　③ While；was making',
      },
      mistake_contrast: {
        wrong:
          'While the alarm clock went off at 6:30 this morning, Leo and his brother was still sleeping.',
        correct:
          'When the alarm clock went off at 6:30 this morning, Leo and his brother were still sleeping.',
        analysis:
          '原句踩中两处典型陷阱：第一，go off（闹钟响起）是瞬间完成的短动作，而连词 while 后面只能接延续性的长动作，必须把 While 改为 When；第二，主句主语 Leo and his brother 是两个人（复数），过去进行时的助动词必须用 were 而不能用单数的 was。',
      },
      quick_checks: [
        {
          question:
            '同样说昨晚看纪录片：“I watched a documentary last night.”和“I was watching a documentary at 8 p.m. last night.”表达的意思有什么不同？',
          answer:
            '第一句用一般过去时 watched，强调整晚把纪录片“看了、看完了”这一事实；第二句带精确时刻 at 8 p.m.，用过去进行时 was watching，只定格昨晚八点整那一刻“正在看”的画面（当时还没看完）。',
        },
        {
          question:
            '为什么可以说“I was walking to school when I met Mr. Wu.”，却绝对不能说“I was walking to school while I met Mr. Wu.”？',
          answer:
            '因为 meet（偶遇）是一瞬间发生的非延续性短动作；when 既能接长动作也能接瞬间短动作，而 while 的本意是“在……持续期间”，后面只能接延续性的长动作（如 while I was walking）。',
        },
      ],
    },
    verify: V,
  },
  {
    id: 'eng.exclamative-and-conjunctions',
    subject: 'english',
    name: '感叹句（What / How）与连词（and / but / although）',
    grade: 8,
    stage: '初中',
    module: 'eng_clauses',
    anchor: true,
    standard:
      '掌握“去主谓看词尾”判定 What 与 How 感叹句的规则（含高频不可数名词），理解英语“双句单连词”规则（although/though 不与 but 连用，because 不与 so 连用）及并列连词辨析',
    curriculum_ref:
      "人教版初中英语（2024）七年级上册 Unit 4（and, but, because）、八年级上册 Unit 5（感叹句）、八年级下册 Unit 3（although）；英语课标（2022）三级句法",
    mastery:
      '熟练运用“括掉句末主谓看尾巴”准确选用 What a/an（可数单数）、What（不可数如 weather/news/advice/information/work/fun 或复数）与 How（形容词/副词），避免 although...but... 与 because...so... 中式双连词病句',
    study_guide: {
      concept_plain:
        "感叹句用 What 还是 How，可以先去掉句末的主语和谓语（如 it is、she runs）来判断：剩下的部分以名词结尾，用 What（可数名词单数前加 a/an，不可数名词和复数名词前不加）；以形容词或副词结尾，用 How。连词方面：英语连接两个分句只用一个连词，中文说“虽然……但是……”“因为……所以……”，英语里 although/though 和 but 不能同时用，because 和 so 也不能同时用。",
      core_rules: [
        '感叹句“断尾定词”口诀：从句末括掉“主语 + 谓语”（若省略主谓则直接看感叹号前最后一个词），括号前最后一个词是名词就用 What，是形容词或副词就用 How！',
        'What 冠词排查清单：可数单数用 What + a/an + adj. + 单数名词（useful / university 辅音音素 /j/ 开头用 a；honest / unusual 元音音素开头用 an）；复数名词与六大高频不可数名词（weather, news, advice, information, work, fun）前一律不加 a/an！',
        '复合句“单连词”规则（n 个分句只需 n - 1 个连词）：句中已有让步连词 although / though / even though，主句严禁再用并列连词 but（但可用副词 still / yet）；句中已有原因连词 because / since / as，主句严禁再用结果连词 so。',
      ],
      steps: [
        '做感叹句第 1 步——“括主谓”：从感叹号往前倒着找出主语和谓语用括号括住，例如 `______ good news (it is)!` 或 `______ fast (the boy runs)!`。',
        '做感叹句第 2 步——“看尾巴查可数”：括号前只剩形容词或副词 → 直接填 How；括号前以名词收尾 → 确定 What，再查该名词是可数单数（按紧邻词读音加 a 或 an）还是不可数/复数（只填 What，不加冠词）。',
        '做连词题第 1 步——“扫全句防重连”：落笔前务必扫一眼逗号另一侧的分句！看到 Although / Though 就把选项里的 but 划掉，看到 Because 就把选项里的 so 划掉（反之亦然）。',
        '做连词题第 2 步——“判逻辑选准词”：转折让步二选一（although 引导从句，或 but 连接后半句）；前因后果二选一（because 接原因，或 so 接结果）；“祈使句 + and / or + 陈述句”中顺承好结果用 and，警告坏结果（“否则”）用 or。',
      ],
      pitfall:
        '① 见到 What 感叹句就顺手加 a/an，在不可数名词前频频踩雷（错写 What a fine weather / What a good news / What a great fun，或把 useful 错配成 an useful）；② 只看半句顺着中文习惯选出 Although..., but... 或 Because..., so...。',
      parent_tip:
        "问孩子两个小问题：把 What a nice day! 里的 day 换成 weather 怎么说？（What nice weather!，weather 不可数，要去掉 a）“虽然雨很大，但比赛继续进行”能同时用 although 和 but 吗？（不能，只能用其中一个）",
      worked_example: {
        problem:
          '按要求填入恰当的感叹词或连词（不填词处写“/”）：① ______ exciting news our coach brought us! ② ______ carefully the nurse looked after the sick child! ③ ______ the mountain road was steep, ______ all the hikers reached the top before noon.',
        walkthrough: [
          '切主谓解第①题：把句末主语和谓语 `(our coach brought us)` 括掉，前面剩下 `exciting news`，落脚在名词 news 上 → 用 What；news 是不可数名词，绝不能加 an → 只填 What。',
          '切主谓解第②题：括掉主谓宾 `(the nurse looked after the sick child)`，括号前只剩修饰动作的副词 `carefully` → 直接填 How。',
          '查连词解第③题：两分句意为“虽然山路很陡，但所有徒步者都在中午前登顶了”，两个分句只能用 1 个连词 → 填“Although（或 Though）；/”，或者填“/；but”，绝不两空都填。',
          '通读核验：① What exciting news…! ② How carefully…! ③ Although…, all the hikers… 冠词与连词数量完全合乎规范。',
        ],
        answer: '① What　② How　③ Although（或 Though）；/（或第一空填 /，第二空填 but）',
      },
      mistake_contrast: {
        wrong:
          'What an useful advice Ms. Wang gave me! Because I followed it, so I made rapid progress.',
        correct:
          'What useful advice Ms. Wang gave me! Because I followed it, I made rapid progress.',
        analysis:
          '第一句连犯两处错误：advice（建议）是不可数名词，前面根本不能加任何不定冠词 a/an（退一步说，即便修饰可数单数如 book，useful 以辅音音素 /j/ 开头也只能用 a 而不用 an），应改为 What useful advice；第二句把从属连词 Because 与并列连词 so 叠用，违反英语“两句一连词”规则，必须删去 so（或删去 Because 保留 so）。',
      },
      quick_checks: [
        {
          question:
            '同样感叹雨下得大，为什么“___ heavy the rain is!”填 How，而“___ heavy rain it is!”却填 What？',
          answer:
            '用“括主谓”一秒就能分清：第一句括掉主谓 (the rain is)，前面只剩形容词 heavy，所以填 How；第二句括掉主谓 (it is)，前面剩名词短语 heavy rain（rain 是不可数名词），落脚在名词上所以填 What。',
        },
        {
          question:
            '“Although Grandpa is over seventy, he still goes jogging every morning.”句中既有 although 又有 still，算病句吗？',
          answer:
            '不算病句，完全正确！still（仍然）是副词而不是连词，它可以和连词 although 正常搭配来加强语气；英语真正禁止的是把连词 although 与并列连词 but 叠用在同一个复合句里。',
        },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  {
    from: 'eng.past-simple-irregular',
    to: 'eng.past-continuous-when-while',
    strength: 'hard',
    reason:
      '过去进行时与 when/while 复合句中，was/were 的过去形式及突发短动作的一般过去时（如 rang/began/went）直接依赖一般过去时与不规则动词基础',
    verify: V,
  },
  {
    from: 'eng.be-vs-aux-do',
    to: 'eng.past-continuous-when-while',
    strength: 'hard',
    reason:
      '过去进行时由助动词 was/were 加 V-ing 构成，其否定句（wasn’t/weren’t）和疑问句（Was/Were 提前）必须与一般过去时借用 didn’t/Did 的规则严格区分',
    verify: V,
  },
  {
    from: 'eng.past-continuous-when-while',
    to: 'eng.object-clause',
    strength: 'soft',
    reason:
      '主句为一般过去时的宾语从句中（如 He asked what I was doing at that time），常需把现在进行时同步呼应转换为过去进行时且保持陈述语序',
    verify: V,
  },
  {
    from: 'eng.nouns-count-plural',
    to: 'eng.exclamative-and-conjunctions',
    strength: 'hard',
    reason:
      '判断感叹句用 What a/an 还是只用 What，核心前提是准确识别中心名词属于可数单数、可数复数还是 weather/news/advice 等不可数名词',
    verify: V,
  },
  {
    from: 'eng.sentence-skeleton',
    to: 'eng.exclamative-and-conjunctions',
    strength: 'hard',
    reason:
      '感叹句“去主谓看词尾”必须先找准句末主谓骨架，并分清系动词配形容词（How happy she looks）与实义动词配副词（How fast she runs）',
    verify: V,
  },
  {
    from: 'eng.adj-adv-comparative',
    to: 'eng.exclamative-and-conjunctions',
    strength: 'soft',
    reason:
      'How 引导感叹句时需准确辨别形容词与副词的修饰对象，且理解感叹句本身已表达强烈程度而不再与比较级混搭',
    verify: V,
  },
];

const QUESTIONS: Question[] = [
  // ===========================================================================
  // Topic 1: eng.past-continuous-when-while (q.1 .. q.9)
  // Types used (7 distinct): choice (2), fill_blank (2), multi_choice (1),
  // true_false (1), step_order (1), match_pairs (1), error_spot (1)
  // ===========================================================================
  {
    id: 'q.eng.past-continuous-when-while.1',
    topic_id: 'eng.past-continuous-when-while',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '选择正确的动词形式填空：Lin Tao ______ an English novel in his bedroom when the lights suddenly ______ out last night.',
    options: [
      {
        key: 'A',
        label: 'read; went',
        misconception:
          '第一空“看英语小说”是停电那一刻正在持续的背景长动作，应用过去进行时 was reading，不能用一般过去时 read。',
      },
      {
        key: 'B',
        label: 'was reading; were going',
        misconception:
          '第二空“灯突然熄灭（go out）”是一瞬间发生的突发短动作，when 从句必须用一般过去时 went，不能用过去进行时。',
      },
      {
        key: 'C',
        label: 'was reading; went',
      },
      {
        key: 'D',
        label: 'is reading; went',
        misconception:
          '句末有明确过去时间 last night，背景动作发生在昨晚，be 动词必须用过去式 was 而不能用现在时 is。',
      },
    ],
    correct_option: 'C',
    solving_tip:
      '先对比前后两个动作的“时长”：看小说是早就开始的持续背景，灯灭了是半路突发的瞬间插曲，再结合 last night 确定过去时态！',
    explanation:
      '① 读懂句意：“昨晚灯突然熄灭的时候，林涛正在卧室里看一本英语小说。”\n② 分析第一空（长背景）：在停电那一刻，“看小说”这个动作正在持续进行中，作背景长动作要用过去进行时；主语 Lin Tao 是第三人称单数，且发生在 last night，因此填 was reading（排除 A、D）。\n③ 分析第二空（短插曲）：when 引导的从句中有 suddenly（突然），go out（熄灭）是一瞬间完成的短动作，打断了看书过程，必须用一般过去时 went（排除 B）。\n④ 代入验证：Lin Tao was reading ... when the lights suddenly went out 完美符合“长背景 was doing + when + 短突袭 did”结构，故选 C。',
    pitfall_summary:
      '最容易犯两个错误：① 看到句末 last night 就把两空都选成一般过去时（误选 A）；② 以为同一句话前后时态必须一模一样，把瞬间动作“熄灭”也选成了过去进行时（误选 B）。',
    core_understanding:
      '记住“长背景、短插曲”常用搭配：早就持续的背景画面用 was / were doing，突然闯进来打断它的瞬间动作用 when + 一般过去时 did。',
    extension_tip:
      '家长追问：如果想把这句话改用连词 while 开头连接，while 应该放在“林涛看小说”前面，还是放在“灯灭了”前面？（答：必须放在长动作前面：While Lin Tao was reading an English novel, the lights suddenly went out.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'ongoing background action (singular Lin Tao -> was reading) interrupted by sudden short event with when (go out -> went)',
    },
    verify: V,
  },
  {
    id: 'q.eng.past-continuous-when-while.2',
    topic_id: 'eng.past-continuous-when-while',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '用括号内动词的适当形式填空（两个英文单词）：— I called you at 8:00 last night, but nobody answered. — Sorry, my parents and I ______ (walk) our dog by the river at that time.',
    accepted_answers: ['were walking'],
    case_sensitive: false,
    placeholder: '输入两个英文单词，如 was reading',
    misconception_hint:
      '圈出精确时刻 at 8:00 last night / at that time，再看并列主语 my parents and I 是单数还是复数！',
    solving_tip:
      '先圈出对话里的两个精确过去时刻信号（at 8:00 last night 和 at that time），再数一数主语 my parents and I 一共有几个人，决定用 was 还是 were！',
    explanation:
      '① 读懂对话：“——昨晚八点整我给你打电话，但没人接。——抱歉，那时我和爸妈正在河边遛狗。”\n② 确定过去进行时：前句的 at 8:00 last night（昨晚八点整）和答句的 at that time（在那个时刻）都指向过去某一个精确的时间点，强调电话响起那一刻正在进行的动作，必须用“was / were + V-ing”。\n③ 核对主谓一致：很多同学只盯着紧挨空格的 I 就顺手写 was，但真正的主语是并列结构 my parents and I（爸妈和我，复数，相当于 we），因此助动词必须用复数形式 were，后接 walking。\n④ 复查拼写：walk 直接加 -ing 为 walking，填入 were walking 语法与语境完全吻合。',
    pitfall_summary:
      '这道题有两大高频失分点：① 只看到空格前面紧挨着代词 I，就掉进“就近假象”错填成 was walking；② 漏写助动词 were，只填了一个分词 walking。',
    core_understanding:
      '遇到“A and I”作主语时，它是两个人以上的复数团队（等于 we），过去进行时的助动词一律用 were，不要被贴在空格前的 I 骗了！',
    extension_tip:
      '家长追问：如果把答句主语改成“那时只有我一个人在河边遛狗（Only I ___ walking our dog at that time）”，助动词该换回什么？（答：换回单数助动词 was！因为第一人称单数 I 在过去进行时中固定搭配 was doing。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'specific past moment at 8:00 last night / at that time + plural compound subject my parents and I -> past continuous were walking',
    },
    verify: V,
  },
  {
    id: 'q.eng.past-continuous-when-while.3',
    topic_id: 'eng.past-continuous-when-while',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '对比时间状语选择正确的一项：— Did you see Clara at the community center yesterday afternoon? — Yes. She ______ old people use smartphones at 3:00 p.m., and then she ______ all the tables and went home at five.',
    options: [
      {
        key: 'A',
        label: 'was helping; cleaned',
      },
      {
        key: 'B',
        label: 'helped; was cleaning',
        misconception:
          '把两处时间信号弄反了：第一空有精确时刻 at 3:00 p.m. 应用过去进行时，第二空 and then … and went home 表示先擦完桌子、再回家的先后动作，应用一般过去时。',
      },
      {
        key: 'C',
        label: 'was helping; was cleaning',
        misconception:
          '第二空“之后把所有桌子擦干净，然后五点回家”陈述的是昨天下午已经做完的完整事实，并非某一刻正在进行，不能也用过去进行时。',
      },
      {
        key: 'D',
        label: 'were helping; cleaned',
        misconception:
          '时态分工选对了，但第一空主语 She 是第三人称单数，过去进行时助动词必须用 was 而非复数的 were。',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '同一段过去经历里出现了两个不同范围大小的时间词：第一空紧盯精确点 at 3:00 p.m.，第二空紧盯表示先后顺序的 and then … and went home！',
    explanation:
      '① 读懂对话：“——昨天下午你在社区中心见到克拉拉了吗？——见到了。下午三点整她正在帮老人使用智能手机，之后她把所有桌子都擦干净，五点就回家了。”\n② 突破第一空：句中给出了昨天下午的精确时刻点 at 3:00 p.m.，描述说话人当时看到她“正在做”的场景，用过去进行时；主语 She 是单数，填 was helping（排除 B、D）。\n③ 突破第二空：and then（然后）和 and went home at five（五点回了家）说明“擦完所有桌子”和“回家”是一件接一件完成的动作，擦完桌子才回家，应用一般过去时 cleaned（排除 C）。\n④ 对比小结：同一天发生的事，“某点正在做”用 was helping，“做完了某事”用 cleaned，故选 A。',
    pitfall_summary:
      '不少同学做并列句时容易“一刀切”——要么看问句是 Did you see 就全选过去式，要么看第一空是进行时就把第二空也顺手选成 was cleaning。',
    core_understanding:
      '一般过去时与过去进行时的核心分界线不在“是不是昨天”，而在“是不是精确到某一刻正在进行”：精确时刻点定格画面用 was/were doing，完整做完的事件用 did。',
    extension_tip:
      '家长追问：如果把第一句里的“at 3:00 p.m.”删掉，改成“她上周末去社区中心帮了老人们（She ___ old people last weekend）”，该填 was helping 还是 helped？（答：填一般过去时 helped，笼统过去时间陈述做过的事实。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'exact past point (yesterday afternoon + at 3:00 p.m.) -> singular was helping; completed action in a sequence (and then ... and went home) -> past simple cleaned',
    },
    verify: V,
  },
  {
    id: 'q.eng.past-continuous-when-while.4',
    topic_id: 'eng.past-continuous-when-while',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '下列关于过去进行时与 when / while 搭配的句子中，语法**完全正确**的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label: 'While the school bell rang, some students were still chatting in the hallway.',
        misconception:
          'ring（铃响）是瞬间短动作且用了一般过去时 rang，while 后面只能接延续性动作，此处必须把 While 改为 When。',
      },
      {
        key: 'B',
        label: 'While Mum was preparing breakfast, Dad was packing our picnic basket.',
      },
      {
        key: 'C',
        label: 'I writing an email to my pen pal at nine o’clock last Sunday evening.',
        misconception:
          '严重漏词：分词 writing 不能单独作谓语动词，必须在主语 I 后面加上过去时助动词 was（I was writing）。',
      },
      {
        key: 'D',
        label: 'Peter was waiting at the bus stop when he saw an old friend across the street.',
      },
    ],
    correct_options: ['B', 'D'],
    misconception_hint:
      '逐句排查两件事：① while 后面接的是不是延续性进行动作；② 进行时结构里有没有漏掉助动词 was / were！',
    solving_tip:
      '用“两把尺子”逐项扫描：第一把尺子查结构完整性（was / were + doing 缺一不可），第二把尺子查连词（while 后面严禁接瞬间动词过去式）！',
    explanation:
      '① 诊断 A 项（错误）：the school bell rang（上课铃响）是一瞬间结束的短动作，而连词 while 意为“在……持续期间”，后面只能接延续性动作，应改为 When the school bell rang...。\n② 诊断 B 项（正确）：“妈妈准备早饭”和“爸爸收拾野餐篮”是过去同一时段平行持续的两个长动作，用 While 连接且主从句都用过去进行时（was preparing / was packing），非常地道。\n③ 诊断 C 项（错误）：虽有精确时刻 at nine o’clock last Sunday evening，但直接写 I writing 漏掉了必不可少的助动词 was，不成句子。\n④ 诊断 D 项（正确）：“彼得在公交站等车（was waiting）”是长背景，“看见老朋友（when he saw...）”是突发短动作，符合长短动作标准搭配。故正确选项为 B、D。',
    pitfall_summary:
      '学生最容易漏看 A 项句首的 While（误以为只要一边过去式、一边过去进行时就一定对，忘了看 while 接的是哪一边），或漏看 C 项缺少助动词 was。',
    core_understanding:
      '一句话看透 when 与 while 的脾气：while 是“挑食大王”，只肯领着延续性的长动作（while + was/were doing）；when 是“全能选手”，领长动作、领突发短动作都可以。',
    extension_tip:
      '家长追问：如果坚持用 While（不换成 when）来改对 A 项，可以把 While 移到后半句 some students were still chatting 前面吗？（答：可以！While 必须跟着延续性动作 were chatting：While some students were still chatting in the hallway, the school bell rang. 或 The school bell rang while some students were still chatting in the hallway. 如果不坚持用 While，也可以直接把句首的 While 换成 When：When the school bell rang, some students were still chatting in the hallway.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'A invalid (*While + instantaneous rang); B valid (parallel While + was doing, was doing); C invalid (missing auxiliary was); D valid (was waiting + when + saw)',
    },
    verify: V,
  },
  {
    id: 'q.eng.past-continuous-when-while.5',
    topic_id: 'eng.past-continuous-when-while',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '根据长短动作搭配规则，用括号内动词的适当形式填空（一个英文单词）：While Aunt Mei was cutting vegetables in the kitchen, the doorbell suddenly ______ (ring).',
    accepted_answers: ['rang'],
    case_sensitive: false,
    placeholder: '输入动词的正确形式',
    misconception_hint:
      '前半句 While + was cutting 已经是背景长动作了，后半句“门铃突然响起”是突发短动作，注意 ring 是不规则动词！',
    solving_tip:
      '先看前半句 While Aunt Mei was cutting... 已经铺好了正在切菜的“长背景”，后半句带了信号词 suddenly（突然），立刻确定一般过去时并回忆 ring 的不规则过去式！',
    explanation:
      '① 读懂句意：“梅姨正在厨房切菜的时候，门铃突然响了。”\n② 判断动作分工：前半句由 While 引导过去进行时 was cutting（持续长背景），主句中的 the doorbell suddenly ___（门铃突然响起）是半路打断背景的瞬间短动作，必须使用一般过去时，绝不能填 was ringing。\n③ 拼写不规则过去式：动词 ring（响铃）属于典型的 A-B-C 型不规则动词（ring — rang — rung），其一般过去式是 rang，不能按规则变化乱加 -ed 写成 ringed，也不能把过去分词 rung 当过去式填进去。\n④ 代入复查：While Aunt Mei was cutting vegetables..., the doorbell suddenly rang 逻辑与拼写均准确无误。',
    pitfall_summary:
      '两大常见失分原因：① 受前半句 was cutting 的惯性影响，后半句也错填成进行时；② 判断出了一般过去时，却把 ring 的过去式错拼成 ringed 或 rung。',
    core_understanding:
      '在过去进行时的复合句里，不规则动词过去式依然是基本功（ring-rang, begin-began, fall-fell, break-broke）：长背景考 was/were doing，短插曲专考不规则过去式！',
    extension_tip:
      '家长追问：顺便抽背三组同规律的“i 变 a 再变 u”不规则动词：sing（唱）和 swim（游泳）的过去式分别是什么？（答：sing → sang，swim → swam，和 ring → rang 完全同一规律！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'While + past continuous background (was cutting) paired with sudden main-clause interruption -> irregular past simple of ring is rang',
    },
    verify: V,
  },
  {
    id: 'q.eng.past-continuous-when-while.6',
    topic_id: 'eng.past-continuous-when-while',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【病句辨析】判断下面这句话是否正确：“While Tom arrived at the train station last night, it was raining heavily outside.”',
    correct_boolean: false,
    misconception_hint:
      '看清楚连词 While 紧跟的动词 arrived（到达）：它是可以持续一段时间的动作，还是一瞬间完成的动作？',
    solving_tip:
      '见到句首的 While 立刻往后盯紧它的谓语动词 arrived——问自己：“到达车站”这个动作能持续进行半小时吗？',
    explanation:
      '① 拆解原句结构：后半句 it was raining heavily outside（外面正下着大雨）是持续进行的背景长动作，时态没问题；问题出在前半句的“While Tom arrived...”。\n② 找出核心病灶：arrive（到达）是一个典型的非延续性（瞬间）动词，“踏进车站”那一刻动作就完成了，不能持续；而连词 while 只能引导延续性动词（且通常搭配进行时），绝不能引导瞬间动词的一般过去时 arrived！\n③ 给出正确改法：把句首的 While 改为 When，即“When Tom arrived at the train station last night, it was raining heavily outside.”（或反过来用 while 引导下大雨：Tom arrived at the train station while it was raining heavily.）。\n④ 结论核对：原句连词与瞬间动词搭配错误，故判断为“错误（false）”。',
    pitfall_summary:
      '很多同学翻译成中文“当汤姆到达车站时”觉得通顺无比，因为中文的“当……时”不区分 when 和 while，结果忽略了英语中 while 拒接瞬间动词的硬性规定。',
    core_understanding:
      '遇到中文的“当……的时候”先别急着写 while！先看从句动词：是 arrive / ring / stop / begin / see 这类瞬间动作时，只能选 when；只有 walk / read / wait / rain 这类持续动作才能用 while。',
    extension_tip:
      '家长追问：如果把前半句改成“汤姆正在去火车站的路上走着时（___ Tom was walking to the train station）”，前面可以用 While 吗？（答：完全可以！was walking 是持续进行的动作，While 和 When 都能用。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'arrive is an instantaneous verb in past simple (arrived); conjunction while requires a durative ongoing action -> sentence is ungrammatical (false)',
    },
    verify: V,
  },
  {
    id: 'q.eng.past-continuous-when-while.7',
    topic_id: 'eng.past-continuous-when-while',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '连词成句：将下列打乱的词块按正确的英语特殊疑问句语序排列，询问“暴雨突然开始时男孩们正在操场上做什么”：',
    items: [
      { id: 'c1', label: 'when the heavy rain' },
      { id: 'c2', label: 'suddenly started?' },
      { id: 'c3', label: 'What were the boys' },
      { id: 'c4', label: 'doing on the playground' },
    ],
    correct_order: ['c3', 'c4', 'c1', 'c2'],
    misconception_hint:
      '过去进行时的特殊疑问句主干是“What + were + 主语 + doing + 地点”，最后接 when 引导的突发事件从句！',
    solving_tip:
      '先找大写开头的特殊疑问句排头兵（What + were + 主语），紧接着把拆开的现在分词 doing 拼完整，最后排 when 引导的时间状语从句！',
    explanation:
      '① 确定句首疑问主干：c3（What were the boys）以大写疑问词 What 开头，且把过去进行时的助动词 were 提到了主语 the boys 前面，构成特殊疑问语序开头，排第 1 位。\n② 补全进行时核心分词：助动词 were 和主语 the boys 后面必须紧跟现在分词 doing 才能构成完整的过去进行时谓语（were ... doing），连同地点状语 on the playground，因此 c4 排第 2 位。\n③ 引出突发时间从句：主句“男孩们正在操场上做什么”搭好后，用连词 when 引出突发事件的主语 the heavy rain，故 c1 排第 3 位。\n④ 收尾谓语与问号：从句主语 the heavy rain 后接一般过去时谓语 suddenly started? 并以问号收尾，故 c2 排第 4 位。整句为：What were the boys doing on the playground when the heavy rain suddenly started?',
    pitfall_summary:
      '容易犯两类语序错误：① 把 when 从句硬塞进 were the boys 和 doing 中间，拆散了主句谓语；② 忘记过去进行时疑问句里 doing 必须留在主语 the boys 后面。',
    core_understanding:
      '过去进行时特殊疑问句模板：“疑问词（What / Where）+ was / were + 主语 + doing (+ 地点) + when 从句？”助动词 was/were 往前跑，分词 doing 留原地！',
    extension_tip:
      '家长追问：如果把这道问句放进宾语从句“老师问暴雨开始时男孩们正在做什么（The teacher asked ___）”，c3 里的 were the boys 要怎么调语序？（答：调回陈述语序 what the boys were doing...，把 were 放回主语后面！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'unique grammatical order: What were the boys (c3) + doing on the playground (c4) + when the heavy rain (c1) + suddenly started? (c2)',
    },
    verify: V,
  },
  {
    id: 'q.eng.past-continuous-when-while.8',
    topic_id: 'eng.past-continuous-when-while',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '过去进行时“时态 · 单复数 · 句式”精准配对：请根据每句的主语单复数、长短动作分工及疑问句结构，为左侧每句匹配唯一正确的动词形式（右侧含 1 个干扰项）：',
    left_items: [
      {
        id: 'l1',
        label: 'At 9:00 last Saturday morning, I ______ my bookshelf when Leo knocked.',
      },
      {
        id: 'l2',
        label: 'While the twins ______ a model rocket, their puppy jumped onto the sofa.',
      },
      {
        id: 'l3',
        label: 'We were listening to an audio story when the bedroom lamp suddenly ______ out.',
      },
      {
        id: 'l4',
        label: '______ Emma waiting for her piano teacher at that time yesterday?',
      },
    ],
    right_options: [
      { id: 'r1', label: 'were making' },
      { id: 'r2', label: 'Was' },
      { id: 'r3', label: 'were tidying' },
      { id: 'r4', label: 'was tidying' },
      { id: 'r5', label: 'went' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r4' },
      { left_id: 'l2', right_id: 'r1' },
      { left_id: 'l3', right_id: 'r5' },
      { left_id: 'l4', right_id: 'r2' },
    ],
    misconception_hint:
      '重点防住两个易错点：① 第一人称 I 在过去时中配 was 绝不配 were（小心干扰项 were tidying）；② when 后面的突发“灯灭”用一般过去时！',
    solving_tip:
      '每句先看“长动作还是短动作”确定用进行时还是过去式，再用“放大镜”核对主语是单数（I / Emma → was）还是复数（the twins → were）！',
    explanation:
      '① 配对第 1 句（l1 → r4）：有精确过去时刻 At 9:00 last Saturday morning 且被敲门声打断，“整理书架”是持续背景长动作；主语 I 固定搭配单数过去助动词 was，故配 was tidying（排开错误搭配 I 的干扰项 r3 were tidying）。\n② 配对第 2 句（l2 → r1）：While 引导持续长动作“制作火箭模型”，主语 the twins（双胞胎，两个人）是复数名词，助动词用 were，故配 were making。\n③ 配对第 3 句（l3 → r5）：前半句 were listening 是背景长动作，when 引导的后半句中 lamp suddenly ___ out（台灯突然熄灭，go out）是突发瞬间短动作，用一般过去时 went。\n④ 配对第 4 句（l4 → r2）：句末有 at that time yesterday 和问号，主语 Emma 后已有现在分词 waiting，句首缺单数助动词构成一般疑问句，配大写 Was。',
    pitfall_summary:
      '最容易错的两处：① 受现在时 I 不用 is 的干扰，在过去时里误以为 I 要配 were 而错选 r3（were tidying）；② 没认出 the twins（双胞胎）是复数主语。',
    core_understanding:
      '过去进行时人称速记口诀：“单数和 I 都归 was 管，复数和 you 全归 were 管；一般疑问把 was/were 提句首，突发短动作直接用过去式 did”。',
    extension_tip:
      '家长追问：把第 4 句“Was Emma waiting for her piano teacher?”作否定回答，应该怎么答？（答：No, she wasn’t. 用 Was 提问就用 was / wasn’t 回答，不要答成 didn’t！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'l1 (subject I + background at 9:00) -> r4 was tidying (r3 were tidying is distractor); l2 (plural twins + While) -> r1 were making; l3 (when + sudden go out) -> r5 went; l4 (yes/no question singular Emma + waiting) -> r2 Was',
    },
    verify: V,
  },
  {
    id: 'q.eng.past-continuous-when-while.9',
    topic_id: 'eng.past-continuous-when-while',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】小宇在完成句子合并题“昨晚八点爸爸正在看新闻，这时电话突然响了（要求用连词 while 合并为一个复合句）”时写下了以下 4 步推导，请找出他**第一步出错**的位置并选出正确的修改方案：',
    steps: [
      {
        id: 's1',
        label:
          '第 1 步（判动作长短）：昨晚八点“爸爸看新闻”是持续进行的背景长动作，“电话突然响起”是打断背景的瞬间短动作。',
      },
      {
        id: 's2',
        label:
          '第 2 步（定两句时态）：持续长动作用过去进行时 Dad was watching the news；突发短动作用一般过去时 the phone suddenly rang。',
      },
      {
        id: 's3',
        label:
          '第 3 步（放连词 while）：因为题目要求用 while 连接，把 while 放在后面突发动作前，写成 Dad was watching the news while the phone suddenly rang.',
      },
      {
        id: 's4',
        label:
          '第 4 步（查单复数与过去式）：主语 Dad 是单数配 was watching，不规则动词 ring 的过去式是 rang，拼写无误。',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label:
          '把第 3 步改为：保留 while 位置不变，把后面改成进行时 Dad was watching the news while the phone was suddenly ringing.',
        misconception:
          '“电话突然响起”是打断看新闻的突发短插曲，并非与看新闻平行持续的背景动作，强行改成进行时违背了原句的长短动作逻辑。',
      },
      {
        key: 'B',
        label:
          '把第 3 步改为：while 必须引导持续长动作从句，应写成 While Dad was watching the news, the phone suddenly rang.',
      },
      {
        key: 'C',
        label:
          '把第 3 步改为：把 while 移到句首并将从句改为过去式 While Dad watched the news, the phone suddenly rang.',
        misconception:
          '虽然把 while 移到了看新闻前面，却误把持续背景动作改成了一般过去时 watched，丢掉了昨晚八点“正在看”的过去进行时要求。',
      },
      {
        key: 'D',
        label:
          '把第 3 步改为：把 while 移到句首并写成 While Dad were watching the news, the phone suddenly rang.',
        misconception:
          '连词 while 的位置调对了，但主语 Dad 是第三人称单数，助动词必须保持 was，改成复数 were 造成了主谓不一致。',
      },
    ],
    correct_option: 'B',
    misconception_hint:
      '前两步长短判断和时态拼写都对，重点检查第 3 步：连词 while 到底应该领着“长背景”还是领着“短插曲”？',
    solving_tip:
      '顺着小宇的推导往下查：第 1 步分清长短、第 2 步定准时态都没毛病，重点盯住第 3 步他把连词 while 贴在了哪个动作前面！',
    explanation:
      '① 核验前两步（s1、s2 均正确）：小宇准确判断出“看新闻”是长背景（Dad was watching the news）、“电话突然响起”是突发短动作（the phone suddenly rang），时态和动词变形完全正确。\n② 定位首错步骤（s3 出错）：连词 while 的核心语法约束是“在……持续期间”，它必须紧贴并引导延续性的长动作从句，绝不能放在瞬间短动作 the phone suddenly rang 前面！小宇受中文“爸爸正看新闻，这时……”的语序影响，误把 while 安在了后半句突发动作前。\n③ 对比修正方案：必须让 while 引导“爸爸正在看新闻”这一长背景从句，主句写突发短动作，即 While Dad was watching the news, the phone suddenly rang（也可写 The phone suddenly rang while Dad was watching the news），对应 B 项；A 项篡改了突发语义，C 项丢了进行时，D 项错用了复数 were。',
    pitfall_summary:
      '这是八年级句型转换题的头号陷阱：学生背熟了“一边进行时、一边过去式”，合并句子时却随便把 while 往两句中间一塞，忘了检查 while 后面跟的到底是长动作还是短动作！',
    core_understanding:
      '合并句子口诀：“用 when 放短动作前（...was doing when...did），用 while 必放长动作前（While...was doing, ...did）”——连词跟对主人比背时态更关键！',
    extension_tip:
      '家长追问：如果这道题要求不放句首，必须把 while 放在句子中间合并，应该怎么调换前后两句的顺序？（答：把突发短动作放前面作主句，while 领着长动作放后面：The phone suddenly rang while Dad was watching the news.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'first error at s3: while cannot introduce instantaneous clause "the phone suddenly rang"; must attach while to durative clause "While Dad was watching the news, ..." (option B)',
    },
    verify: V,
  },

  // ===========================================================================
  // Topic 2: eng.exclamative-and-conjunctions (q.1 .. q.9)
  // Types used (7 distinct): choice (2), fill_blank (2), multi_choice (1),
  // true_false (1), step_order (1), match_pairs (1), error_spot (1)
  // ===========================================================================
  {
    id: 'q.eng.exclamative-and-conjunctions.1',
    topic_id: 'eng.exclamative-and-conjunctions',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '选择正确的一项完成对话（“/”表示不填词）：— ______ useful advice Miss Lin gave us before the debate! — Yes! ______ our team felt nervous at first, ______ we won first prize in the end.',
    options: [
      {
        key: 'A',
        label: 'What a; Although; but',
        misconception:
          '连踩两处高频易错点：advice 是不可数名词不能加冠词 a；且英语中 although 与 but 绝不能在同一个复合句中同时使用。',
      },
      {
        key: 'B',
        label: 'What an; Although; /',
        misconception:
          'advice（建议）是不可数名词，前面不能加任何不定冠词 a/an（即便后接可数单数，useful 以辅音音素 /j/ 开头也不用 an）。',
      },
      {
        key: 'C',
        label: 'How; /; but',
        misconception:
          '第一句括掉主谓 Miss Lin gave us 后，感叹部分 useful advice 的中心词是名词 advice，必须用 What 引导而不能用 How。',
      },
      {
        key: 'D',
        label: 'What; Although; /',
      },
    ],
    correct_option: 'D',
    solving_tip:
      '第一空先把句末主谓“Miss Lin gave us”括掉，看尾巴上的 advice 可不可数；后两空紧盯“虽然……但是……”在英语里能不能同时填两个连词！',
    explanation:
      '① 突破第一空（感叹句）：在 “___ useful advice Miss Lin gave us...” 中，从后往前括掉主语和谓语 `(Miss Lin gave us before the debate)`，剩下 `useful advice`，落脚在名词 advice 上，确定 What（排除 C）；又因为 advice（建议）是经典不可数名词，前面严禁加 a 或 an，只填 What（排除 A、B）。\n② 突破后两空（让步连词）：答句前后两个分句“起初我们很紧张”与“最终赢得了一等奖”构成让步转折关系；根据英语“两个分句只需一个连接词”规则，句首填了从属连词 Although，主句前就绝不能再填并列连词 but，必须留空（/）。\n③ 综合核验：What useful advice...! 与 Although..., we won... 全部合乎课标句法规范，故选 D。',
    pitfall_summary:
      '最容易被 useful 迷惑：很多同学光顾着想“useful 开头是用 a 还是 an”，却忘了先看后面的中心名词 advice 根本不可数，压根儿不用冠词！',
    core_understanding:
      '做感叹句一定坚持“先看中心名词可不可数，再看形容词首音素定 a/an”；做复合句一定坚持“有 although 无 but，有 because 无 so”。',
    extension_tip:
      '家长追问：如果把第一句里的不可数名词 advice 换成它的可数同义词 suggestion（一条建议），句首应该改成什么？（答：改成 What a useful suggestion! 因为 suggestion 可数单数，且 useful 以辅音音素 /j/ 开头用 a。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'uncountable noun advice takes bare What (*What a/an invalid); two clauses take single conjunction Although without co-occurring but -> option D',
    },
    verify: V,
  },
  {
    id: 'q.eng.exclamative-and-conjunctions.2',
    topic_id: 'eng.exclamative-and-conjunctions',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '根据感叹句“去主谓看词尾”规则，填入恰当的感叹词（一个英文单词）：______ heavily it was snowing outside when we walked out of the museum!',
    accepted_answers: ['How'],
    case_sensitive: false,
    placeholder: '输入 What 或 How',
    misconception_hint:
      '把主语 it 及后面的谓语和状语全部括掉，看看横线后面剩下的唯一核心词是什么词性！',
    solving_tip:
      '别被句尾长长的 museum 干扰！先找到感叹句真正的主语 it 和谓语 was snowing 把后半截一把切掉，看留下的 heavily 是名词还是副词！',
    explanation:
      '① 读懂句意：“当我们走出博物馆时，外面的雪下得真大啊！”\n② 执行“断尾括主谓”：句中感叹的主体句是 “___ heavily it was snowing outside”，其中 it 是主语，was snowing 是过去进行时谓语（when... 是后面附带的时间状语从句）；把主谓及后面成分 `(it was snowing outside when...)` 全部括掉。\n③ 看词尾定感叹词：括号前面只剩下一个副词 heavily（猛烈地、大量地，用来修饰动词 snowing），没有任何中心名词；根据“落脚在形容词或副词上用 How”规则，横线处只能填 How。\n④ 对比检验：如果原句写的是 “___ heavy snow it was!”，中心词是不可数名词 snow 才填 What；此处是副词 heavily + 主语 it + 谓语 was snowing，填 How 完全正确。',
    pitfall_summary:
      '部分同学看到句中有 snowing 或 museum 就误以为感叹的是名词而填了 What，没有养成“先找主语 it 切开前后”的标准习惯。',
    core_understanding:
      '不管感叹句后面拖着多长的状语从句，只要找到紧跟感叹部分的主语（it / the boy / she）切一刀：刀左边只剩形容词或 `-ly` 副词，永远填 How！',
    extension_tip:
      '家长追问：把这句改成感叹名词短语“多么大的一场雪啊：___ heavy snow it was!”，横线上该改填什么？（答：改填 What！因为 snow 作名词“雪”不可数，不加 a，用 What heavy snow it was!）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'stripping subject + verb (it was snowing...) leaves adverb heavily -> exclamative How + adv + S + V',
    },
    verify: V,
  },
  {
    id: 'q.eng.exclamative-and-conjunctions.3',
    topic_id: 'eng.exclamative-and-conjunctions',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '选择正确的连词组合填空（“/”表示不填词）：Hurry up and put on your raincoat, ______ you will get all wet! Remember: ______ the flu spreads easily in cold rainy weather, ______ we must keep warm.',
    options: [
      {
        key: 'A',
        label: 'and; Because; so',
        misconception:
          '第一空前后是“快穿雨衣，否则会淋湿”的反面警告，不能用顺承好结果的 and；后两空更犯了 because 与 so 叠用的语法错误。',
      },
      {
        key: 'B',
        label: 'or; Because; /',
      },
      {
        key: 'C',
        label: 'or; Because; so',
        misconception:
          '英语复合句严守“双句单连词”原则，既然句首已经用了原因连词 Because，后面主句前就绝不能再重复使用结果连词 so。',
      },
      {
        key: 'D',
        label: 'but; Although; /',
        misconception:
          '“祈使句 + 否则（坏结果）”固定用并列连词 or 而不用 but；且第二句“冷雨天流感易传播”与“必须保暖”是因果关系而非让步转折关系。',
      },
    ],
    correct_option: 'B',
    solving_tip:
      '第一句认准“祈使句，+ ___ + 将来坏结果”固定句型；第二句先扫一眼前后因果逻辑，再死守“Because 和 so 不共戴天”规则！',
    explanation:
      '① 突破第一空（祈使句并列连词）：前半句“Hurry up and put on your raincoat（快穿上雨衣）”是祈使句，后半句“you will get all wet（你会浑身淋透）”是不按前面做就会引发的负面警告结果，对应固定句型“祈使句，or + 陈述句”（否则……），因此第一空填 or（排除 A、D）。\n② 突破后两空（因果单连词）：“冷雨天流感容易传播”是原因，“我们必须注意保暖”是结果，属于前因后果逻辑；英语连接两个分句只能用一个连词，句首用了从属连词 Because 引出原因，主句前就绝不能再填并列连词 so，第二空填 Because、第三空不填（/），排除 C。\n③ 代入通读，逻辑严密、句法规范，故选 B。',
    pitfall_summary:
      '做第二句时，同学心里默念中文“因为流感容易传播，所以我们必须保暖”太顺口了，一不留神就会落入 C 项 Because...so... 的母语负迁移陷阱！',
    core_understanding:
      '记牢两组并列与复合句规则：① “祈使句 + and（那么，迎好结果）/ or（否则，防坏结果）”；② “有 because 没 so，有 although 没 but”。',
    extension_tip:
      '家长追问：如果第二句第一空不填词（/），想把连词放在第二空表达“因此我们必须保暖”，该填哪个词？（答：第一空不填，第二空填 so：The flu spreads easily..., so we must keep warm.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'Imperative + warning consequence requires or; causal complex sentence takes Because alone without co-occurring so -> option B',
    },
    verify: V,
  },
  {
    id: 'q.eng.exclamative-and-conjunctions.4',
    topic_id: 'eng.exclamative-and-conjunctions',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '下列四个包含感叹句或连词的英语句子中，语法**完全正确**的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label: 'What great fun the children had making paper lanterns together!',
      },
      {
        key: 'B',
        label: 'Although the pocket dictionary looks thin, but it covers over ten thousand words.',
        misconception:
          '句中同时出现了从属连词 Although 和并列连词 but，违反英语“两句一连词”规则，必须删去其中一个。',
      },
      {
        key: 'C',
        label: 'What an honest boy our teammate Sam is!',
      },
      {
        key: 'D',
        label: 'How a wonderful science show the eighth-graders put on yesterday!',
        misconception:
          '括掉主谓 the eighth-graders put on yesterday 后，核心是可数单数名词短语 a wonderful science show，感叹名词必须用 What 而不能用 How（How 后不直接跟 a + adj. + 名词）。',
      },
    ],
    correct_options: ['A', 'C'],
    misconception_hint:
      '重点核查四处细节：① fun 可不可数；② although 有没有偷配 but；③ honest 首音素是不是元音；④ How 后面能不能跟“a + 形容词 + 名词”！',
    solving_tip:
      '逐项过筛：查感叹句时先括掉主谓看中心词和冠词（特别留意 fun 和 honest），查复合句时数一数两个分句之间是不是多塞了死对头连词！',
    explanation:
      '① 诊断 A 项（正确）：括掉主谓及状语 `(the children had making paper lanterns together)`（来自短语 have fun doing sth.），前面核心词组是 `great fun`；fun（乐趣、开心事）是高频不可数名词，前面不加 a，用 What great fun...! 完全正确。\n② 诊断 B 项（错误）：前半句用了让步连词 Although，后半句又重复加了转折连词 but，属于典型的双连词病句。\n③ 诊断 C 项（正确）：括掉句末主谓 `(our teammate Sam is)` 后剩下可数单数名词短语 `honest boy`，且 honest 首字母 h 不发音、以元音音素 /ɒ/ 开头，不定冠词必须用 an（What an honest boy...!），完全合乎语法。\n④ 诊断 D 项（错误）：中心词是单数名词 show，前面有冠词 a，应为 What a wonderful science show...!（若用 How 需写 How wonderful a science show...!，绝无 How a wonderful... 结构）。故正确选项为 A、C。',
    pitfall_summary:
      'A 项的 fun 最容易被学生误当成可数名词（误以为少了个 a 而不敢选 A）；C 项的 honest 开头字母是 h，粗心的同学容易误以为该用 a honest。',
    core_understanding:
      '两个必背语音与词法特例：① fun 永远不可数（What great fun! 绝不加 a）；② 定 a / an 看“读音音素”不看拼写字母——honest / hour 元音音素开头用 an，useful / university 辅音音素 /j/ 开头用 a！',
    extension_tip:
      '家长追问：既然 hour（小时）的 h 也不发音，“多么宝贵的一个小时啊！”用英语感叹句该怎么说？（答：What a valuable hour! 注意冠词紧挨的是 valuable 辅音开头用 a；如果是“多么漫长的一小时：What an hour!”紧挨 hour 才用 an！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'A valid (uncountable fun -> What great fun); B invalid (*Although...but...); C valid (vowel-sound honest -> What an honest boy); D invalid (*How a wonderful show)',
    },
    verify: V,
  },
  {
    id: 'q.eng.exclamative-and-conjunctions.5',
    topic_id: 'eng.exclamative-and-conjunctions',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '把陈述句“It is a very useful dictionary.”改写为感叹句，填入横线上缺失的两个英文单词（中间用一个空格隔开）：______ ______ useful dictionary it is!',
    accepted_answers: ['What a'],
    case_sensitive: false,
    placeholder: '输入两个英文单词，如 What a',
    misconception_hint:
      'dictionary 是可数名词单数；特别小心紧跟冠词的单词 useful 第一个发音音素是辅音 /j/ 还是元音！',
    solving_tip:
      '第一步括掉句末的 it is 确认尾巴是可数单数名词 dictionary；第二步在嘴边读一读 useful 的第一个音（/ˈjuːsfəl/），拍板用 a 还是 an！',
    explanation:
      '① 切掉主谓看尾巴：把句末的主语和系动词 `(it is)` 括起来，前面剩下 `useful dictionary`，中心词 dictionary（词典）是可数名词单数，因此必须选用 “What + a / an + 形容词 + 单数可数名词” 结构（去掉原陈述句里的程度副词 very）。\n② 辨音素定冠词：不定冠词选 a 还是 an，取决于后面紧挨着的单词 useful 的起始**发音音素**，而不是拼写首字母！useful 虽然以元音字母 u 开头，但它的读音是 /ˈjuːsfəl/，起始音素是半元音（归属辅音音素）/j/，和 you 的首音一样，因此必须用冠词 a，绝不能写 an。\n③ 拼装核对：填入 What a，整句 What a useful dictionary it is! 结构与语音规则完全正确。',
    pitfall_summary:
      '这道题是八年级期中期末的高频“假元音”陷阱：十个错题里有九个看到字母 u 就条件反射写成了 What an useful dictionary！',
    core_understanding:
      '冠词选 a / an 只听“耳朵”不看“眼睛”：读作 /juː/ 开头的 u 家族（a useful book / a university / a European town）一律用 a；读作 /ʌ/ 开头的 u 家族（an umbrella / an unusual day / an ugly duck）才用 an！',
    extension_tip:
      '家长追问：如果把 useful 换成 unusual（不寻常的），“多么不寻常的一天啊（___ ___ unusual day it is!）”前两个词该填什么？（答：填 What an！因为 unusual 读作 /ʌnˈjuːʒuəl/，开头是真正的元音音素 /ʌ/。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'singular countable noun dictionary + adjective useful starting with consonant sound /j/ -> What a useful dictionary it is!',
    },
    verify: V,
  },
  {
    id: 'q.eng.exclamative-and-conjunctions.6',
    topic_id: 'eng.exclamative-and-conjunctions',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【病句辨析】判断下面这句话在语法上是否正确：“Although the physics experiment was quite difficult, Claire still finished it patiently, and what fine work she did!”',
    correct_boolean: true,
    misconception_hint:
      '冷静检查两个容易误判的地方：① still 是连词还是副词，能不能和 Although 共存？② work 表示“工作/作业成果”时可不可数？',
    solving_tip:
      '不要一看见 Although 后面有个表转折语气的词就喊错！先分清主句里的 still 是不是连词 but，再查句末的 work 可不可数！',
    explanation:
      '① 检验前半句连词搭配（正确）：英语严禁把从属连词 Although 与并列连词 but 叠用，但句中主句使用的是 still（仍然）——still 是**副词**而非连词，并不承担连接分句的语法功能，在英语里 “Although ..., ... still ...” 是非常地道的标准搭配！\n② 检验后半句感叹结构（正确）：由并列连词 and 引出的感叹分句 “what fine work she did” 中，括掉主谓 `(she did)` 后中心词是 work（工作、作业成果）；work 作此义时是不可数名词（可数同义词是 job，作品才可数），前面不加冠词 a，直接用 what fine work 完全合乎语法。\n③ 综合判定：全句没有任何语法错误，故判断为“正确（true）”。',
    pitfall_summary:
      '很多背规则过猛的同学容易出现两处“矫枉过正”的误判：① 把合法的副词 still 冤枉成了违禁连词 but；② 把不可数名词 work 和可数名词 job 混淆，误以为漏了冠词 a。',
    core_understanding:
      '精细区分两条边界：① “Although 禁配连词 but，但欢迎副词 still（仍然）和副词 yet（然而）”；② “work（工作/活儿）不可数说 What hard work!，job（一份职业/差事）可数才说 What a good job!”。',
    extension_tip:
      '家长追问：如果把句末感叹句里的 work 换成可数名词 job，“她干得多漂亮啊！”英语口语里怎么感叹？（答：What a good job she did! 或简略说 What a good job! 因为 job 可数单数，必须加 a。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'adverb still validly co-occurs with conjunction Although (unlike conjunction but); noun work ("effort/task") is uncountable -> what fine work she did is grammatical (true)',
    },
    verify: V,
  },
  {
    id: 'q.eng.exclamative-and-conjunctions.7',
    topic_id: 'eng.exclamative-and-conjunctions',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '连词成句：将下列打乱的词块按正确的英语语序排列，组成一句包含 How 感叹句与让步状语从句的规范句子（注意大小写与标点）：',
    items: [
      { id: 'c1', label: 'she speaks English,' },
      { id: 'c2', label: 'for only two years!' },
      { id: 'c3', label: 'How fluently' },
      { id: 'c4', label: 'although she has learned it' },
    ],
    correct_order: ['c3', 'c1', 'c4', 'c2'],
    misconception_hint:
      '主句按“How + 副词 + 主语 + 谓语”顺序排列，逗号后面接单连词 although 引导的让步从句！',
    solving_tip:
      '先找大写开头的感叹词块（How + 副词）放句首，紧跟它所修饰的“主语 + 实义动词”分句，再用连词 although 引出后半句并以感叹号收尾！',
    explanation:
      '① 确定感叹句排头兵：四个词块中只有 c3（How fluently）首字母大写，把感叹词 How 与修饰说英语流利程度的副词 fluently 整体提至句首，排第 1 位。\n② 紧接感叹句主谓宾：按 “How + 副词 + 主语 + 谓语 (+ 宾语)” 固定陈述语序，fluently 修饰的是“她说英语”，且 c1（she speaks English,）末尾带逗号用于隔开主从句，故 c1 排第 2 位。\n③ 连接让步状语从句：主句完成后，不需要加 but，直接由单个从属连词 although 引出让步从句主干 she has learned it（虽然她学英语……），故 c4 排第 3 位。\n④ 时间段与感叹号收尾：现在完成时 has learned it 后接持续时间段 for only two years! 并以感叹号结束全句，故 c2 排第 4 位。整句为：How fluently she speaks English, although she has learned it for only two years!',
    pitfall_summary:
      '容易排错的地方是把 How fluently 和后面带 although 的分句直接拼在一起，忘了感叹副词 fluently 必须紧挨着它所修饰的主句“she speaks English”。',
    core_understanding:
      'How 感叹副词的标准语序：“How + 副词（fluently / fast / hard）+ 主语 + 实义动词”——注意后面必须是“主语在前、动词在后”的陈述语序，不能写成疑问语序 does she speak！',
    extension_tip:
      '家长追问：在这句“How fluently she speaks English!”里，为什么用副词 fluently 而不用形容词 fluent？（答：因为主句谓语 speaks 是实义动作动词，“说得流利”修饰动作用副词 fluently；如果是“她的英语很流利：How fluent her English is!”系动词 is 才配形容词 fluent。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'unique grammatical order: How fluently (c3) + she speaks English, (c1) + although she has learned it (c4) + for only two years! (c2)',
    },
    verify: V,
  },
  {
    id: 'q.eng.exclamative-and-conjunctions.8',
    topic_id: 'eng.exclamative-and-conjunctions',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '感叹句引导词配对：请先对每句执行“括掉句末主谓”，再仔细区分不可数名词、元音音素单数、辅音音素单数与纯形容词表语，为左侧每句匹配唯一正确的开头（右侧含 1 个干扰项）：',
    left_items: [
      {
        id: 'l1',
        label: '______ terrible weather the climbers met near the mountain top!',
      },
      {
        id: 'l2',
        label: '______ unusual experience it was to camp in the desert!',
      },
      {
        id: 'l3',
        label: '______ creative idea Leo shared at our class meeting!',
      },
      {
        id: 'l4',
        label: '______ creative the poster designed by Group Two looks!',
      },
    ],
    right_options: [
      { id: 'r1', label: 'What an' },
      { id: 'r2', label: 'How' },
      { id: 'r3', label: 'What' },
      { id: 'r4', label: 'How a' },
      { id: 'r5', label: 'What a' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r1' },
      { left_id: 'l3', right_id: 'r5' },
      { left_id: 'l4', right_id: 'r2' },
    ],
    misconception_hint:
      '特别对比第 3 句和第 4 句：虽然空格后第一个词都是 creative，但把各自的主谓括掉后，第 3 句还剩 idea，第 4 句只剩 creative！（另注意 experience 表“一次经历”时可数！）',
    solving_tip:
      '不要只看空格后面第一个形容词就瞎选！每句务必从句末把“主语 + 谓语”用括号框死，看括号左边最后一个词到底是名词还是形容词！',
    explanation:
      '① 配对第 1 句（l1 → r3）：括掉主谓 `(the climbers met near the mountain top)`，剩下名词短语 `terrible weather`；weather（天气）是不可数名词，不能加 a/an，配 What。\n② 配对第 2 句（l2 → r1）：括掉形式主谓及不定式 `(it was to camp in the desert)`，剩下 `unusual experience`；experience 表“经验”不可数，但此处表“一次露营经历”是可数单数名词，且 unusual 以元音音素 /ʌ/ 开头，配 What an。\n③ 配对第 3 句（l3 → r5）：括掉主谓 `(Leo shared at our class meeting)`，剩下 `creative idea`；idea 是可数单数名词，且 creative 以辅音音素 /k/ 开头，配 What a（排除错误混搭干扰项 r4 How a）。\n④ 配对第 4 句（l4 → r2）：句中 `the poster (designed by Group Two)` 整体是主语，`looks` 是系动词谓语；把整串主谓括掉后，前面只剩一个形容词 `creative` 作 looks 的表语，没有中心名词，故配 How！',
    pitfall_summary:
      '最精彩也最易错的对比在第 3、4 句和第 2 句：① 第 4 句看到 the poster 是名词就误以为填 What，没发现 the poster 其实是系动词 looks 的主语；② 第 2 句死背 experience 不可数，忘了它表“一次经历”时是可数名词。',
    core_understanding:
      '掌握两组高阶辨析：① 同一形容词开头（如 creative），后带中心名词归 What a（creative idea），后接“主语 + 系动词”归 How（creative + the poster looks）；② experience 作“经验”不可数，作“一次经历”可数！',
    extension_tip:
      '家长追问：“王老师教学经验真丰富（___ rich experience Mr. Wang has in teaching!）”这里的 experience 表示“经验”，前面该用 What 还是 What a？（答：只用 What！表“经验”时不可数，不加 a。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'l1 (uncountable weather) -> r3 What; l2 (countable singular experience + vowel sound /ʌ/ in unusual) -> r1 What an; l3 (countable singular idea + /k/ creative) -> r5 What a; l4 (adjective creative + subject the poster + linking verb looks) -> r2 How; r4 (*How a) is distractor',
    },
    verify: V,
  },
  {
    id: 'q.eng.exclamative-and-conjunctions.9',
    topic_id: 'eng.exclamative-and-conjunctions',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】小琳在完成语法综合改写题“把‘The news is very exciting.’改写为 What 感叹句，并接着用英语表达‘因为大家都听到了这个消息，所以教室里充满了欢呼声’”时写下了以下 4 步，请找出她**第一步出错**的位置并选出正确的修改方案：',
    steps: [
      {
        id: 's1',
        label:
          '第 1 步（选定感叹结构）：原句中心名词是 news，题目要求连同名词一起用 What 引导感叹句，且需去掉原句中的程度副词 very。',
      },
      {
        id: 's2',
        label:
          '第 2 步（加冠词拼感叹句）：因为形容词 exciting 以元音音素 /ɪ/ 开头，所以在前面加上不定冠词 an，写成：What an exciting news it is!',
      },
      {
        id: 's3',
        label:
          '第 3 步（检查双句单连词）：后一句包含“大家听到消息”与“教室充满欢呼”两个分句，英语中 because 与 so 不能同时使用，只能二选一。',
      },
      {
        id: 's4',
        label:
          '第 4 步（写出因果复合句）：只保留句首的 Because 引导原因状语从句，主句不加 so，写成：Because everyone heard the news, the classroom was full of cheers.',
      },
    ],
    error_step_id: 's2',
    correction_options: [
      {
        key: 'A',
        label:
          '把第 2 步改为：news 以辅音音素开头，冠词不应写 an 而应改成 a，写成 What a exciting news it is!',
        misconception:
          '既忽略了 news 是不可数名词根本不能加 a/an 的核心规则，又弄错了冠词 a/an 取决于紧邻词读音的原则。',
      },
      {
        key: 'B',
        label:
          '把第 2 步改为：news 以字母 s 结尾属于复数名词，不加 an 但句尾要改成复数 What exciting news they are!',
        misconception:
          '误把 news 词尾本身自带的字母 s 当成了复数词尾；news 是不可数名词而非复数名词，代词和系动词必须保持单数 it is。',
      },
      {
        key: 'C',
        label:
          '把第 2 步改为：news（新闻、消息）是不可数名词，无论前面形容词读音如何都绝不能加 a/an，应写成 What exciting news it is!',
      },
      {
        key: 'D',
        label:
          '把第 2 步改为：不可数名词短语不能用 What 引导感叹句，只能改成 How exciting news it is!',
        misconception:
          '不可数名词短语必须用“What + 形容词 + 不可数名词”感叹；若改用 How，则后面不能跟无冠词名词短语，必须写成 How exciting the news is!。',
      },
    ],
    correct_option: 'C',
    misconception_hint:
      '小琳对“元音音素配 an”和“because 不配 so”背得很熟，但她在加 an 之前漏问了关于中心名词 news 最严重的一个问题！',
    solving_tip:
      '逐行检查小琳的 4 步：后两步“because 不配 so”处理得非常规范，重点审视第 2 步——她在决定用 an 之前，有没有先查中心名词 news 可不可数？',
    explanation:
      '① 核验第 1 步（s1 正确）：确定以名词 news 为核心用 What 感叹并去掉 very，思路完全正确。\n② 定位首错步骤（s2 出错）：小琳直接跳到了“exciting 元音音素开头加 an”，却漏掉了最前提的一步——检查名词的可数性！news（新闻、消息）虽然末尾带字母 s，却是八年级必背的高频**不可数名词**，前面严禁添加任何不定冠词 a 或 an，正确写法只能是 What exciting news it is!（第 3、4 步关于 because 不与 so 连用的推导和改写均完全正确）。\n③ 辨析修改选项：A 项仍错加冠词 a；B 项误把不可数名词 news 当作复数改成 they are；D 项捏造了错误的 *How exciting news 结构；唯有 C 项精准指出不可数本质并给出正确句式。',
    pitfall_summary:
      '关于 news 有两个连环错误：① 忘了不可数乱加 an（What an exciting news）；② 看见末尾字母 s 误当复数把主谓写成 they are（记住名言 No news is good news，news 永远配单数 is / it is！）。',
    core_understanding:
      'What 感叹句冠词决策铁顺序：**先查中心名词可不可数**（不可数或复数直接过，0 冠词），**只有确认是可数单数后**，才去看紧邻形容词的首音素选 a 还是 an！',
    extension_tip:
      '家长追问：如果不用 What，改用 How 来感叹这句“The news is very exciting.”，应该怎么写？（答：How exciting the news is! 把形容词 exciting 提至 How 后，后面接主语 the news + 谓语 is。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'first error at s2: news is uncountable so indefinite article an is forbidden regardless of vowel-initial exciting -> What exciting news it is! (option C)',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'english-clause-extra',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
