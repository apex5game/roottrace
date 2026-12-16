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
        "说“昨晚看了电视”和“昨晚八点正在看电视”，重点不一样。后一句把时间停在了八点，说那时在做什么，这就是过去进行时。如果这时电话响了，可以用 when 把两件事连起来。",
      core_rules: [
        '过去进行时用 was 或 were 加动词的 -ing 形式。I、he、she、it 配 was，you、we、they 配 were。',
        '说正在做某事时突然发生另一件事，常用 when 引出突然发生的事。如 I was reading when the phone rang.',
        'while 常表示“在……期间”。两件事同时进行，可以说 While I was reading, Mum was cooking.',
      ],
      steps: [
        '先圈出过去的时间，看看是在说当时正在做什么，还是说后来做完了什么。',
        '再找主语，决定用 was 还是 were。提问时把它放在主语前，否定时在后面加 not。',
        '找出能持续一段时间的动作。用 while 时，把它放在说这段时间的分句前。',
        '最后检查突然发生的事有没有用对过去式。如 begin 变 began，ring 变 rang。',
      ],
      pitfall:
        '别把“正在写”写成 I writing，过去进行时还要有 was。也别把到达那一刻说成一段时间，用 When I arrived 更合适。',
      parent_tip:
        "用一句话问孩子：“昨晚停电时，我正在写作业。”哪个动作持续的时间长（正在写作业：was doing homework），哪个是突然发生的（停电：the lights went out）？能分清长短动作，就知道 while 后面通常接持续的动作，when 后面可以接突然发生的动作。",
      worked_example: {
        problem:
          '用括号内动词的适当形式或连词 when / while 填空：① — What ______ you ______ (do) at 7:30 yesterday evening? — I ______ (practice) the violin. ② My brother was riding his bike home ______ it suddenly ______ (begin) to rain heavily. ③ ______ Grandpa was watering the flowers, Grandma ______ (make) tea in the kitchen.',
        walkthrough: [
          '第一步：昨晚七点半在做什么？主语是 you，问句把 were 放在 you 前，后面填 doing。',
          '第二步：答句主语是 I，用 was。practice 去掉末尾的 e 再加 ing，写 was practicing。',
          '第三步：弟弟骑车回家的时候突然开始下雨。用 when 引出这件事，begin 用过去式 began。',
          '第四步：爷爷浇花和奶奶泡茶同时进行。句首先填 While，奶奶一个人泡茶，用 was making。',
        ],
        answer: '① were；doing；was practicing　② when；began　③ While；was making',
      },
      mistake_contrast: {
        wrong:
          'While the alarm clock went off at 6:30 this morning, Leo and his brother was still sleeping.',
        correct:
          'When the alarm clock went off at 6:30 this morning, Leo and his brother were still sleeping.',
        analysis:
          '闹钟响起说的是一个时刻，开头用 When。Leo 和兄弟是两个人，正在睡觉要说 were still sleeping。',
      },
      quick_checks: [
        {
          question:
            '同样说昨晚看纪录片：“I watched a documentary last night.”和“I was watching a documentary at 8 p.m. last night.”表达的意思有什么不同？',
          answer:
            '第一句只说昨晚看了纪录片。第二句说昨晚八点正在看，当时还没看完。',
        },
        {
          question:
            '为什么可以说“I was walking to school when I met Mr. Wu.”，却不说“I was walking to school while I met Mr. Wu.”？',
          answer:
            '碰见吴老师说的是那一刻，用 when。要用 while，可以说 I met Mr. Wu while I was walking to school.',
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
        "看到漂亮的风筝，可以说 What a beautiful kite! 也可以说 How beautiful it is! 前一句感叹的是风筝，后一句强调它有多漂亮。把两件事连起来说，还要看它们之间是因果、转折还是别的关系。",
      core_rules: [
        '感叹名词短语用 What。可数名词单数前要有 a 或 an，如 What a nice day! 复数和不可数名词前不用，如 What nice weather! 和 weather 类似，news、advice、information、fun 和表示“工作”的 work 都不可数。',
        '只感叹形容词或副词用 How，如 How fast he runs! 后面和陈述句一样，先说谁，再说做什么。',
        '连接同一对分句时，because 和 so 选一个，although 和 but 也选一个。提醒别人照做用 and 说这样做的结果，用 or 说不这样做的后果。',
      ],
      steps: [
        '先找到感叹句的主语和谓语，暂时遮住它们和后面的内容。',
        '再看前面剩什么。有名词短语想一想 What，只剩形容词或副词就用 How。',
        '看看名词能不能数。可数名词单数需要 a 或 an，读一读紧接着的词，看开头是不是元音。如 a useful book 和 an honest boy。',
        '最后读两句话，想清楚意思怎么连。检查有没有把“虽然”和“但是”都译出来。',
      ],
      pitfall:
        '别看到 exciting 读音以元音开头就加 an。先看 news 能不能数。也不要把 although 和 but 一起用来连接同一对分句。',
      parent_tip:
        "问孩子两个小问题：把 What a nice day! 里的 day 换成 weather 怎么说？（What nice weather!，weather 不可数，要去掉 a）“虽然雨很大，但比赛继续进行”能同时用 although 和 but 吗？（不能，只能用其中一个）",
      worked_example: {
        problem:
          '按要求填入恰当的感叹词或连词（不填词处写“/”）：① ______ exciting news our coach brought us! ② ______ carefully the nurse looked after the sick child! ③ ______ the mountain road was steep, ______ all the hikers reached the top before noon.',
        walkthrough: [
          '第一步：our coach brought us 前面是 exciting news。news 是不可数名词，不加 a 或 an，填 What。',
          '第二步：the nurse 前面只剩 carefully，说明护士照顾孩子有多细心，用 How。',
          '第三步：山路虽然陡，大家却在中午前到了山顶。开头用 Although 或 Though，后面就不填 but。',
          '第四步：也可以先说山路陡，第一空不填，后面用 but 说大家还是到了山顶。',
        ],
        answer: '① What　② How　③ Although（或 Though）；/（或第一空填 /，第二空填 but）',
      },
      mistake_contrast: {
        wrong:
          'What an useful advice Ms. Wang gave me! Because I followed it, so I made rapid progress.',
        correct:
          'What useful advice Ms. Wang gave me! Because I followed it, I made rapid progress.',
        analysis:
          'advice 不可数，所以去掉 an。后一句已经用 Because 说明原因，直接说结果，不再加 so。',
      },
      quick_checks: [
        {
          question:
            '同样感叹雨下得大，为什么“___ heavy the rain is!”填 How，而“___ heavy rain it is!”却填 What？',
          answer:
            '第一句的主语是 the rain，前面只有 heavy，用 How。第二句的主语是 it，前面是名词短语 heavy rain，用 What。',
        },
        {
          question:
            '“Although Grandpa is over seventy, he still goes jogging every morning.”句中既有 although 又有 still，算病句吗？',
          answer:
            '没错。still 是“仍然”，不是连接两部分的 but，所以能和 although 一起用。',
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
          '一看到 last night 就把两件事都写成一般过去时，没说出灯灭时正在读书。',
      },
      {
        key: 'B',
        label: 'was reading; were going',
        misconception:
          '以为两个动作发生在同一时间就都用进行时。这里说的是灯突然熄灭的那一刻。',
      },
      {
        key: 'C',
        label: 'was reading; went',
      },
      {
        key: 'D',
        label: 'is reading; went',
        misconception:
          '知道在看书，却用了现在的 is。昨晚正在看书要用 was reading。',
      },
    ],
    correct_option: 'C',
    solving_tip:
      '想象一下昨晚灯灭的那一刻，林涛在做什么。',
    explanation:
      '①昨晚灯突然灭了，当时林涛正在看小说。要说 was reading，A 的 read 没说出当时正在看，D 的 is reading 说的是现在。\n②灯是突然灭的，不是慢慢暗下去的。go out 用过去式 went out，不用 B 的 were going out。\n③连起来是 Lin Tao was reading ... when the lights suddenly went out. 选 C。',
    pitfall_summary:
      '别因为是昨晚的事，就把两个动作都写成一般过去时。先问哪个动作当时正在进行。',
    core_understanding:
      '说过去正在做某事时突然发生了另一件事，可以用 was 或 were 加动词的 -ing 形式，再用 when 引出那件事。',
    extension_tip:
      '改用 While 开头，先说看书还是灯灭？（答：先说看书。While Lin Tao was reading an English novel, the lights suddenly went out.）',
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
      'at that time 指电话打来的时候。再把 my parents and I 换成 we，想想该配 was 还是 were。',
    solving_tip:
      '找出 at that time 指几点，再看遛狗的是几个人。',
    explanation:
      '①at that time 指昨晚八点电话打来时。回答的是当时正在做什么，要用过去进行时。\n②主语不是单独的 I，而是 my parents and I，相当于 we，用 were。\n③walk 直接加 ing，填 were walking，意思是“当时正在遛狗”。',
    pitfall_summary:
      '紧挨着空格的是 I，容易顺手填 was。往前多看两个词，别漏掉爸妈。',
    core_understanding:
      '过去某时正在做的事用 was 或 were 加动词的 -ing 形式。几个人一起做用 were。',
    extension_tip:
      '只有我在遛狗，Only I ___ walking our dog at that time. 怎么填？（答：was。主语只剩 I。）',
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
          '把三点正在帮忙写成了帮过忙，又把后来擦完桌子说成了正在擦。',
      },
      {
        key: 'C',
        label: 'was helping; was cleaning',
        misconception:
          '看到下午三点就把后面的事也当成三点正在做，漏看了 then 和 went home。',
      },
      {
        key: 'D',
        label: 'were helping; cleaned',
        misconception:
          '想到老人不止一个就用了 were。帮忙的人是 She，应该配 was。',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '找出下午三点正在做的事，再看 then 后发生了什么。',
    explanation:
      '①下午三点，Clara 正在帮老人用手机。She 指一个人，要说 was helping，D 的 were 不对。\n②B 的 helped 只说帮过忙，没有突出三点看到的情景。后来是擦完桌子再回家，按顺序说 cleaned 和 went。\n③C 的 was cleaning 强调当时正在擦，并没说擦完。这里先填 was helping，再填 cleaned，选 A。',
    pitfall_summary:
      '别把整段话都当作三点钟的情景。then 说明已经说到后来的事了。',
    core_understanding:
      '描述过去某时正在做什么用过去进行时。按顺序说做完了哪些事，常用一般过去时。',
    extension_tip:
      '只说上周末去社区中心帮了老人，help 用什么形式？（答：helped。这里只说做过这件事。）',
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
          '把“当……时”都译成 While。说铃响的那一刻，这里要用 When。',
      },
      {
        key: 'B',
        label: 'While Mum was preparing breakfast, Dad was packing our picnic basket.',
      },
      {
        key: 'C',
        label: 'I writing an email to my pen pal at nine o’clock last Sunday evening.',
        misconception:
          '想到“正在写”就写 writing，漏了过去进行时里的 was。',
      },
      {
        key: 'D',
        label: 'Peter was waiting at the bus stop when he saw an old friend across the street.',
      },
    ],
    correct_options: ['B', 'D'],
    misconception_hint:
      '看看 while 后的事能不能持续一段时间。还有，写了 writing，前面是不是还要有 was？',
    solving_tip:
      '先找可以持续一段时间的动作，再看看动词前有没有漏掉 was 或 were。',
    explanation:
      '①A 说的是铃响那一刻，不是响铃的整段时间。这里把 While 改成 When 更合适。\n②B 中妈妈做早饭，爸爸收拾野餐篮。两件事同时在进行，用 While 连接没错。\n③C 想说当时正在写邮件，I writing 中间漏了 was。\n④D 中 Peter 正在等车时看见了老朋友，用 was waiting 和 when he saw。选 B、D。',
    pitfall_summary:
      '别把 when 和 while 都当成“当……时”就随意替换。先看后面说的是一段时间还是某一刻。',
    core_understanding:
      'while 常接持续的动作。说突然发生某事的那一刻，通常用 when。',
    extension_tip:
      'A 保留 while 可以怎么改？（答：The school bell rang while some students were still chatting in the hallway.）',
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
      '切菜是本来就在做的事。门铃突然响了，要用 ring 的过去式，不是过去分词。',
    solving_tip:
      '把 was cutting 和 suddenly 放在一起看，哪个动作突然发生？',
    explanation:
      '①梅姨当时正在切菜。While Aunt Mei was cutting vegetables 说的是这段时间。\n②这时门铃突然响了，强调响起的那一刻，用一般过去时，不填 was ringing。\n③ring 表示“铃响”时，过去式是 rang，过去分词才是 rung。填 rang。',
    pitfall_summary:
      '别一看是过去的事就加 ed。铃响的三个形式是 ring、rang、rung。',
    core_understanding:
      '说一件事正在进行时发生了另一件事，突然发生的那件事常用一般过去时。',
    extension_tip:
      '和 ring 变 rang 类似，sing 和 swim 的过去式怎么写？（答：sang 和 swam。都把中间的 i 换成 a。）',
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
      'arrived 是指到站那一刻，还是在去车站的路上走了好长时间？',
    solving_tip:
      '比较一下“到达车站”和“下大雨”，哪件事能持续一阵子？',
    explanation:
      '①雨当时一直在下，it was raining heavily 没有问题。\n②arrived 说的是到站那一刻。while 表示“在……这段时间里”，放在这里不合适。\n③可以说 When Tom arrived at the train station last night, it was raining heavily outside.\n④也可以让 while 接下雨的过程：Tom arrived at the train station while it was raining heavily. 原句错误。',
    pitfall_summary:
      '去车站的路上要花时间，但 arrive 只指抵达那一刻。别把两者混在一起。',
    core_understanding:
      '说“到达时”常用 when，表示“在下雨期间”可以用 while。',
    extension_tip:
      '改成“汤姆正走向车站时”，能用 While 吗？（答：能。Tom was walking to the station 说的是一个过程，用 While 或 When 都可以。）',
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
      '问当时在做什么，要把 were 放在 the boys 前面。暴雨开始的时间放在 when 后。',
    solving_tip:
      '先排出“男孩们正在做什么”，再加上暴雨开始的时间。',
    explanation:
      '①用 What 提问，把 were 放到 the boys 前面，先排 What were the boys。\n②接上 doing on the playground，才说完整“当时在操场上做什么”。\n③when 后面先放 the heavy rain，再放 suddenly started?，表示暴雨突然开始时。\n④顺序是 c3、c4、c1、c2。整句是 What were the boys doing on the playground when the heavy rain suddenly started?',
    pitfall_summary:
      '别把后面的 when 也当成提问。它只交代时间，后面先放主语，再放动词。',
    core_understanding:
      '问过去正在做什么，可以说 What was 或 What were，再接主语和 doing。',
    extension_tip:
      '把问题接在 The teacher asked 后面，were 放在哪儿？（答：放在 the boys 后，写 The teacher asked what the boys were doing ...）',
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
      '第一句的 I 要配 was 还是 were？最后一句已经有 waiting，问句开头还缺什么？',
    solving_tip:
      '先看主语是谁，再看句子是在提问还是在讲事情。',
    explanation:
      '①第 1 句说敲门时我正在整理书架。I 和 was 搭配，选 r4 的 was tidying，不选 r3 的 were tidying。\n②第 2 句说双胞胎当时正在做模型。两个人用 were making，配 r1。\n③第 3 句说听的时候灯突然灭了。go out 用过去式 went out，配 r5。\n④第 4 句问 Emma 昨天那时是不是在等。已有 waiting，句首只缺 Was，配 r2。',
    pitfall_summary:
      '看见过去的时间别急着填完整的过去进行时。若已有 waiting，就只缺 was 或 were。',
    core_understanding:
      '过去进行时中 I、he、she、it 常配 was，you、we、they 配 were。提问时把 was 或 were 放到主语前。',
    extension_tip:
      '问 Was Emma waiting for her piano teacher? 怎么简短回答？（答：Yes, she was. 或 No, she wasn\'t.）',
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
          '以为把 rang 改成 was ringing 就能接 while，却把突然响起说成了正在响。',
      },
      {
        key: 'B',
        label:
          '把第 3 步改为：while 必须引导持续长动作从句，应写成 While Dad was watching the news, the phone suddenly rang.',
      },
      {
        key: 'C',
        label:
          '把第 3 步改为：把 while 移到句首，并把两个时态对调，写成 While Dad watched the news, the phone was suddenly ringing.',
        misconception:
          '把 while 放对了，却把时态弄反了。看新闻是持续的，要用 was watching；电话响是一下子的事，要用 rang。',
      },
      {
        key: 'D',
        label:
          '把第 3 步改为：把 while 移到句首并写成 While Dad were watching the news, the phone suddenly rang.',
        misconception:
          '把 while 放对了，却把 Dad 当成多人。只有爸爸一个人，要用 was。',
      },
    ],
    correct_option: 'B',
    misconception_hint:
      '前两步分别写出了正在看新闻和电话突然响起。再想想 while 应该放在哪件事前面。',
    solving_tip:
      '看看 while 后面接的是看新闻的过程，还是电话响起的那一刻。',
    explanation:
      '①第 1、2 步用 Dad was watching the news 说爸爸正在看新闻，用 the phone suddenly rang 说电话突然响了，都对。\n②第 3 步把 while 放到了电话突然响起之前。这里要说“在爸爸看新闻期间”，while 应该放在 Dad 前。\n③A 把突然响起改成了正在响。C 把两个时态对调了，D 的 Dad 是一个人，不能配 were。\n④最早错在第 3 步。改成 While Dad was watching the news, the phone suddenly rang. 选 B。',
    pitfall_summary:
      '中文先说“爸爸在看新闻”，再说“这时电话响了”。别把“这时”直接换成 while。',
    core_understanding:
      'while 后面说的是持续一段时间的事，这件事不一定排在句子的后半段。',
    extension_tip:
      '把 while 放在中间怎么说？（答：The phone suddenly rang while Dad was watching the news.）',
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
          '想到一条建议就加了 a，又把“虽然……但是……”两个词都译了出来。advice 不可数，Although 后也不再用 but。',
      },
      {
        key: 'B',
        label: 'What an; Although; /',
        misconception:
          '看见 useful 以 u 开头就选 an。这里 advice 不可数，根本不需要冠词。',
      },
      {
        key: 'C',
        label: 'How; /; but',
        misconception:
          '只看见形容词 useful 就选了 How，没注意后面还有名词 advice。',
      },
      {
        key: 'D',
        label: 'What; Although; /',
      },
    ],
    correct_option: 'D',
    solving_tip:
      '先找 useful 在说什么，再看后两句话是怎样连起来的。',
    explanation:
      '①Miss Lin gave us 前面是 useful advice，感叹的是“多有用的建议”。有名词 advice，用 What，不用 C 的 How。\n②advice 不可数，不能因为中文说“一条建议”就加 a 或 an，A、B 都不对。\n③起初很紧张，最后却获了一等奖。前面用了 Although，后面就不再加 but。填 What、Although，最后一空不填，选 D。',
    pitfall_summary:
      '别见到 useful 就选 How。再往后看，还有名词 advice。',
    core_understanding:
      '感叹名词短语常用 What。用 although 表示“虽然”时，后面不用 but 再连一次。',
    extension_tip:
      '把 advice 换成一条建议 suggestion，开头怎么说？（答：What a useful suggestion! 这里 suggestion 可以数，useful 的开头是辅音 /j/。）',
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
      '先把 it was snowing 和后面的词遮住。空后剩下的 heavily 是名词，还是说明雪下得怎么样？',
    solving_tip:
      '先找到主语 it，看看它前面剩下什么词。',
    explanation:
      '①这句话说走出博物馆时，外面的雪下得真大。it was snowing 说的是当时正在下雪。\n②it 前面只有 heavily，说明雪下得有多大。它是副词，前面用 How。\n③如果说 heavy snow，才是感叹名词 snow，用 What。这里是 How heavily it was snowing ...，填 How。',
    pitfall_summary:
      'snowing 是动词的一部分，不是名词 snow。别因为中文有“雪”就填 What。',
    core_understanding:
      '感叹动作做得怎么样，用 How 加副词，如 How heavily it was snowing!',
    extension_tip:
      '改成 ___ heavy snow it was! 要填什么？（答：What。snow 在这里不可数，不加 a。）',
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
          '把“否则会淋湿”当成照做的结果用了 and，还把 Because 和 so 一起用了。',
      },
      {
        key: 'B',
        label: 'or; Because; /',
      },
      {
        key: 'C',
        label: 'or; Because; so',
        misconception:
          '第一空知道用 or，却把中文“因为……所以……”的两个连词都写了出来。',
      },
      {
        key: 'D',
        label: 'but; Although; /',
        misconception:
          '看见穿雨衣和淋湿就想到转折，没看出是在警告不穿的后果。后面说的也是原因，不是让步。',
      },
    ],
    correct_option: 'B',
    solving_tip:
      '先想想淋湿是穿上雨衣的结果，还是不穿的结果。',
    explanation:
      '①不赶紧穿雨衣才会淋湿。这里要说“否则”，用 or。A 的 and 像是穿了才会湿，D 的 but 只表示转折。\n②冷雨天流感容易传播，所以要保暖。前面用 Because 说原因，后面直接说结果，C 多了 so。\n③三处依次是 or、Because、不填，选 B。',
    pitfall_summary:
      '中文常说“因为……所以……”，英文不要把 because 和 so 一起搬进同一句话里连接这两部分。',
    core_understanding:
      '提醒别人做一件事，再说不照做的后果，可以用“祈使句，or ...”。',
    extension_tip:
      '去掉 Because，在结果前加哪个词？（答：so，如 Flu spreads easily in cold, wet weather, so we must keep warm.）',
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
          '照着中文把“虽然”和“但是”都写了出来。用了 Although 就不用再加 but。',
      },
      {
        key: 'C',
        label: 'What an honest boy our teammate Sam is!',
      },
      {
        key: 'D',
        label: 'How a wonderful science show the eighth-graders put on yesterday!',
        misconception:
          '看到 wonderful 就用了 How，却忽略后面的 show。感叹一场表演要用 What a。',
      },
    ],
    correct_options: ['A', 'C'],
    misconception_hint:
      '先看 fun 能不能数，再听 honest 的第一个音。还有，although 和 but 要不要都用？',
    solving_tip:
      '先找感叹的名词，再检查有没有两个词重复连接同一对分句。',
    explanation:
      '①A 感叹做灯笼很有趣。fun 在这里不可数，What great fun 不加 a，写得对。\n②B 想说词典虽然薄，收词却很多。已有 Although，就要去掉 but。\n③C 里 boy 是可数名词单数，honest 的 h 不发音，开头是元音，What an honest boy 写得对。\n④D 感叹的是一场精彩的科学表演。要说 What a wonderful science show，不能说 How a wonderful ...。选 A、C。',
    pitfall_summary:
      '别只看 honest 的第一个字母。读出第一个音，就知道为什么用 an。',
    core_understanding:
      '感叹一个人或一件东西时，常用 What a 或 What an。选 a 还是 an 要听后面那个词的第一个音。',
    extension_tip:
      '“多么宝贵的一个小时”里 hour 的 h 不发音，该用 an 吗？（答：What a precious hour! 冠词后紧接着 precious，开头是辅音，所以用 a。）',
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
      '先想 dictionary 是一本还是几本，再听 useful 开头的音和 you 像不像。',
    solving_tip:
      '先看 dictionary 能不能数，再读出 useful 的第一个音。',
    explanation:
      '①把 it is 放到句末，去掉 very。感叹的是一本有用的词典，dictionary 是可数名词单数，用 What 加 a 或 an。\n②useful 虽然以字母 u 开头，但开头的音是 /j/，和 you 一样，是辅音，所以用 a。\n③整句是 What a useful dictionary it is! 两个空填 What a。',
    pitfall_summary:
      '别一看见字母 u 就写 an。useful 开头读起来像 you，要用 a。',
    core_understanding:
      '选 a 或 an 看紧接着的那个词的读音，不看首字母。',
    extension_tip:
      '“多么不寻常的一天”怎么说？（答：What an unusual day! unusual 的第一个音是元音 /ʌ/。）',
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
      'still 是“仍然”，它会像 but 那样连接两句话吗？再看看 work 在这里能不能数。',
    solving_tip:
      '先比较 still 和 but 的作用，再看 work 在这里是什么意思。',
    explanation:
      '①Although 已经连接了两部分。still 只是副词，表示“仍然”，不是另一个连词 but，所以可以保留。\n②what fine work she did 感叹的是工作做得好。work 在这里不可数，不用加 a。\n③两处都说得通，判断为正确。',
    pitfall_summary:
      '别把 still 当成 but 删掉。still 说的是尽管实验难，仍然做到了。',
    core_understanding:
      'although 和 but 不一起连接同一对分句，但 although 后面的主句可以用 still 表示“仍然”。',
    extension_tip:
      '换成 job，怎样夸人干得漂亮？（答：What a good job! job 可以数，这里要加 a。）',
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
      '先说英语讲得多流利，再用 although 交代学英语的时间有多短。别把感叹句排成问句。',
    solving_tip:
      '先找感叹“多么流利”的词块，再找带感叹号的结尾。',
    explanation:
      '①fluently 说明说英语有多流利。How fluently 放在开头。\n②接上“she speaks English,”，先说谁，再说做什么。\n③although 引出“虽然只学了两年”，先排 although she has learned it，不再加 but。\n④for only two years! 放最后。顺序是 c3、c1、c4、c2，整句是 How fluently she speaks English, although she has learned it for only two years!',
    pitfall_summary:
      '感叹句不是问句。How fluently 后直接接 she speaks，不用把助动词提到前面。',
    core_understanding:
      'How 加副词可以感叹动作做得怎么样，后面接主语和谓语。',
    extension_tip:
      'How fluently she speaks English! 为什么不用 fluent？（答：这里说她讲得怎么样，用副词。说她的英语流利才用 Her English is fluent.）',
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
      '第 3、4 句都有 creative。哪句把 creative 和 idea 放在一起，哪句只说海报看起来怎么样？',
    solving_tip:
      '把每句的主语和后面部分先遮住，看看前面还有没有名词。',
    explanation:
      '①第 1 句的 terrible weather 中，weather 不可数，用 What，配 r3。\n②第 2 句的 experience 指一次经历，能数。unusual 以元音开头，用 What an，配 r1。\n③第 3 句的 idea 是可数名词单数。creative 以辅音 /k/ 开头，用 What a，配 r5，不用 r4 的 How a。\n④第 4 句的主语是整张海报，前面只剩形容词 creative，用 How，配 r2。',
    pitfall_summary:
      'experience 说“经验”时不可数，这里是“一次露营经历”，可以加 an。',
    core_understanding:
      '感叹名词短语用 What。只感叹形容词或副词时用 How。',
    extension_tip:
      'experience 表示教学经验，前面要加 a 吗？（答：不用。说经验有多少时，experience 不可数。）',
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
          '以为把 an 换成 a 就行。news 不可数，这里两个冠词都不用。',
      },
      {
        key: 'B',
        label:
          '把第 2 步改为：news 以字母 s 结尾属于复数名词，不加 an 但句尾要改成复数 What exciting news they are!',
        misconception:
          '看见 news 末尾的 s 就当成复数。这里用 it is，不是 they are。',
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
          '以为不可数名词不能跟 What。其实保留 exciting news 时恰好该用 What。',
      },
    ],
    correct_option: 'C',
    misconception_hint:
      '别急着读 exciting 的第一个音。先问问自己，news 是不是一个能直接加 a 或 an 的名词？',
    solving_tip:
      '先看 news 能不能数，再考虑 exciting 的读音。',
    explanation:
      '①第 1 步去掉 very，用 What 感叹 exciting news，没错。\n②第 2 步看见 exciting 以元音开头就加了 an。可是 news 是不可数名词，不能加 an，也不能像 A 那样换成 a。\n③B 看到 s 就当成复数，用了 they are。D 又把带名词的 exciting news 直接放在 How 后，都不对。\n④第 3、4 步用了 because 就不再用 so，没错。最早错在第 2 步，改成 What exciting news it is! 选 C。',
    pitfall_summary:
      '先问能不能用冠词，再听第一个音。news 末尾的 s 不是复数词尾。',
    core_understanding:
      'news 和 advice 一样不可数，感叹时可以直接用 What 加形容词和名词。',
    extension_tip:
      'The news is very exciting. 用 How 感叹怎么说？（答：How exciting the news is!）',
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
