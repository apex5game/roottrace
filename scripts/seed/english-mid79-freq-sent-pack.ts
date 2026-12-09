import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 课程扩充教研组（双人核验）',
  date: '2026-12-09',
};

const TOPICS: Topic[] = [
  {
    id: 'eng.adverbs-freq-alt-questions',
    subject: 'english',
    name: '频度副词与选择疑问句',
    grade: 7,
    stage: '初中',
    module: 'eng_foundation',
    standard:
      '掌握频度副词（always/usually/often/sometimes/seldom/hardly ever/never）的频率梯度、句中位置及否定属性，熟练运用 How often 提问频率，并掌握选择疑问句（A or B）的两种结构与非 Yes/No 应答规范',
    curriculum_ref:
      '英语课标（2022）三级语法；人教版（2024）七年级下册 Unit 3《Keep Fit》语法：Adverbs of frequency、Unit 4《Eat Well》语法：Alternative questions 及书末 Grammar 附录（p.90, p.96）',
    mastery:
      '能按“be/情态/助动词之后、实义动词之前”安放频度副词且不漏掉三单动词 -s/-es，不在 seldom/hardly ever/never 句中重复加 not，能区分 How often 与 How many times/How long/How soon，并对含 or 的选择疑问句直接择一或用 Both/Either/Neither 作答而不用 Yes/No',
    study_guide: {
      concept_plain:
        '这一节连接七年级下册“运动健身”和“健康饮食”两个核心生活话题。第一部分是“频度副词”：用来说明做一件事有多频繁，按频率从高到低依次是 always（总是，100%）→ usually（通常）→ often（经常）→ sometimes（有时）→ seldom / hardly ever（很少/几乎从不）→ never（从不，0%）。它们在句子里的标准位置是“站在 am/is/are、情态动词或助动词后面，站在实义动词前面”，而且主语是第三人称单数时，后面的实义动词照样要加 -s/-es。第二部分是“选择疑问句”：用连词 or 提供两个或多个选项让对方挑（如吃米饭还是面条），回答时绝对不能说 Yes 或 No，必须直接说出选哪一个，或者用 Both / Either / Neither 回答。朗读选择疑问句要用“前升后降”的语调（rice↗ or noodles↘），这也是它和一般疑问句在口语中的区别。',
      core_rules: [
        '频度梯度与位置口诀：always (100%) > usually > often > sometimes > seldom / hardly ever > never (0%)；位置记住“be 情助后，实义前”（如 She is always friendly. / He often plays badminton.），三单主语后的实义动词仍须加 -s/-es。',
        '隐形否定不叠加规则：seldom（很少）、hardly ever（几乎从不）、never（从不）本身已经自带否定含义，同一个分句里不能再加 don\'t / doesn\'t / not（严禁写 *He doesn\'t never eat sweets.）。',
        '频率提问四词分工：问频度副词或“次数 + 时间段”（once a week / twice a month / every day）一律用 How often；只问次数（three times）用 How many times；问持续时长（for an hour）用 How long；问还要多久（in ten minutes）用 How soon。',
        '选择疑问句双结构与应答准则：① 一般疑问句 + or + 备选项（Do you eat rice or noodles?）；② 特殊疑问句, A, B, or C?（What would you like, tea, juice, or coffee?）。回答时严禁用 Yes / No，必须择一作答，或答 Both. / Either is OK. / Neither.；朗读时用“升—降”语调：or 前的选项读升调（↗），最后一个选项读降调（↘），如 Do you eat rice↗ or noodles↘?（若整句都读升调，就变成问“吃不吃米饭或面条”的一般疑问句，可用 Yes/No 回答）。',
      ],
      steps: [
        '第一步定频度副词位置并查三单：先找句中的谓语动词——若是 am/is/are 或 can/will，把频度副词放在它后面；若是 play/eat/drink 等实义动词，把频度副词放在它前面，并立刻核对主语是否为 he/she/单数名词，若是则实义动词必须保持 -s/-es。',
        '第二步排查双重否定病句：只要句中出现了 seldom、hardly ever 或 never，检查前面有没有多余的 don\'t / doesn\'t / isn\'t，若有必须删去否定助动词并恢复实义动词的正常时态人称变形。',
        '第三步看答语尾巴选疑问词：答语是频度副词或“次数 + a week/month/year”选 How often；答语只有“次数”没有周期选 How many times；答语是 for + 时间段选 How long。',
        '第四步识别 or 选择疑问句并淘汰 Yes/No：只要疑问句里用 or 给出并列备选项供对方挑选，做应答题时先把所有带 Yes 或 No 开头的选项全部划掉，再选符合语境的具体选项或 Both / Either / Neither。',
      ],
      pitfall:
        '① 在三单主语加了频度副词后忘记给实义动词加 -s（误写为 *She never eat junk food.）；② 把 hardly ever / never 与 doesn\'t 叠用造成双重否定错误；③ 看到选择疑问句以 Do you... 或 Is he... 开头，顺口用 Yes 或 No 回答。',
      parent_tip:
        '用早餐场景用英语问孩子：“Would you like bread or eggs for breakfast?”如果孩子脱口而出“Yes”，就笑着提醒他：“问你选面包还是鸡蛋，说 Yes 我该给你端哪样呢？”再让孩子把“爸爸很少喝咖啡”说出来，检查有没有说对 Dad seldom drinks coffee（注意 drinks 的 -s）。',
      worked_example: {
        problem:
          '按要求完成填空与选择：① Peter ______ (often / play) badminton after school, and he ______ (always / be) full of energy. ② — ______ ______ does your grandma go to the morning market? — Twice a week. ③ — Would you like warm milk↗ or soy milk↘ for breakfast? — ______ (Yes, I\'d like warm milk. / Soy milk, please.)',
        walkthrough: [
          '按“be 后实义前 + 三单检查”解第①题：第一空 play 是实义动词，often 放在前面，主语 Peter 是第三人称单数，play 加 -s 写成 often plays；第二空谓语是 be 动词，主语 he 配 is，always 放在 is 后面写成 is always。',
          '看答语识别频率解第②题：答语 Twice a week（每周两次）属于“次数 + 时间周期”的频率短语，对动作发生的频率提问固定用 How often。',
          '按选择疑问句应答规则解第③题：问句用 or 连接 warm milk 与 soy milk 供对方二选一，不能用 Yes 回答，应直接说出所选饮品 Soy milk, please.。',
          '通读复核：① often plays；is always ② How often ③ Soy milk, please.，词序、三单与交际应答全部准确。',
        ],
        answer: '① often plays；is always　② How often　③ Soy milk, please.',
      },
      mistake_contrast: {
        wrong:
          '— Does your brother usually walk↗ or ride a bike↘ to school? — Yes, he rides a bike. He doesn\'t never take a taxi.',
        correct:
          '— Does your brother usually walk↗ or ride a bike↘ to school? — He usually rides a bike. He never takes a taxi.',
        analysis:
          '原对话连续出现两处典型错误：第一，问句含有 walk or ride a bike，是用 or 连接的选择疑问句而非普通一般疑问句，回答时必须删去句首的 Yes，直接说明选哪一种方式；第二，后一句中 never（从不）本身已表达完全否定，前面不能再叠加 doesn\'t，删去 doesn\'t 后主语 He 是第三人称单数，动词 take 必须变回三单形式 takes。',
      },
      quick_checks: [
        {
          question:
            '同样含有次数，为什么对“twice a month（每月两次）”提问用 How often，而对“twice（两次）”提问却用 How many times？',
          answer:
            '因为 twice a month 带有时间周期“a month”，表达的是动作重复的密度（频率“多久一次”），所以用 How often；而单独一个 twice 只表示累计发生了多少回，不涉及周期，所以用 How many times（多少次）。',
        },
        {
          question:
            '回答选择疑问句“Do you want the blue notebook or the green one?”时，如果想表达“两个随便哪个都行”或者“两个都不要”，分别可以用哪个词简答？',
          answer:
            '表示“两者中任意一个都可以”可以说 Either. / Either is OK.；表示“两个都不要”可以说 Neither.；如果“两个都想要”可以说 Both.——无论哪一种，前面都不能加 Yes 或 No。',
        },
      ],
    },
    verify: V,
  },
  {
    id: 'eng.it-that-subject-clauses',
    subject: 'english',
    name: '形式主语 It 引导的 that 主语从句',
    grade: 9,
    stage: '初中',
    module: 'eng_clauses',
    standard:
      '掌握九年级 It is/was + adj./n./过去分词 + that 从句（形式主语 It 后置主语从句）的核心结构，准确辨析并转换同单元 It is/was + adj. + (of/for sb.) to do sth. 句型，掌握 that 与 whether 的选择及从句陈述语序',
    curriculum_ref:
      '英语课标（2022）三级语法；人教版（2024）九年级上册 Unit 2《Inspiring People》Grammar Focus：It is / was … (of / for sb.) to do … 与 It is / was … that …（p.15）；另将被动报道句型 It is said / reported / believed that … 与表存疑的 whether 主语从句（It is uncertain whether …）作为九上 Unit 2 形式主语句型的拓展一并纳入',
    mastery:
      '能用形式主语 It（不用 This/That）将长主语从句后置构成 It is/was + amazing/clear/true/a pity/no wonder/said/reported + that 从句；能根据后半句是完整主谓分句还是动词原形准确区分 that 从句与 (for/of sb.) to do；在存疑表语（uncertain/doubtful/a question）后改用 whether 并保持从句陈述语序',
    study_guide: {
      concept_plain:
        '当我们要评价“某一件具体的事情（一个完整的句子）”很令人惊叹、很明显、很遗憾或者据报道如何时，如果把整个长句子直接放在句首当主语（比如 That tall trees can grow from tiny seeds is amazing），句子就会显得头重脚轻。英语的做法和“It is + adj. + to do”一脉相承：在句首放一个没有实际意思的替身词 It 作形式主语，把真正的主语——由 that 引导的完整陈述句挪到后面，变成 It is amazing that tall trees can grow from tiny seeds.。只要记住“句首占位只能用 It，后面跟完整句子用 that（表存疑‘是否’用 whether），后面跟动词原形才用 to do”，就能把九年级上册这两套双生句型分辨得清清楚楚。',
      core_rules: [
        '形式主语从句核心模型：It is / was + 形容词（amazing / inspiring / wonderful / clear / true / natural / strange / obvious）+ that + 完整陈述句。句首形式主语必须用 It，严禁用指示代词 This 或 That 替代！',
        '两大同源高频句式：① 名词表语型 It is a pity / a shame / a fact / an honour / no wonder + that 从句（真遗憾/难怪……）；② 被动报道型 It is said / believed / reported / known / expected + that 从句（据说/人们相信/据报道……，可与 Sb. is said to do... 对照理解）。',
        '同单元双句型分水岭（that 从句 vs to do 不定式）：看形容词后面紧跟的是什么结构——若后面自带“主语 + 谓语动词”完整句子，必用 that 引导主语从句；若后面是“动词原形”，必用 (of / for sb.) to do 不定式。',
        '引导词与从句内部语序准则：表达确定事实且不缺成分时用 that（形式主语句型中 that 一般保留不省略）；当表语是 uncertain / doubtful / a question 等表示“不确定是否”时改用 whether（不用 that）；从句内部一律用“主语 + 谓语”陈述语序，且当主句为 It was... 时注意主从时态呼应（客观真理仍保持一般现在时）。',
      ],
      steps: [
        '第一步查句首替身代词：凡是后半句带着 that / whether 主语从句的评价句或报道句，先确认句首主语是不是唯一合法的形式主语 It，见到 This is clear that... 或 That is a pity that... 立即判错改成 It。',
        '第二步看后半句骨架选 that 还是 to：扫描空格后面——有独立主语和限定谓语动词（如 tall trees can grow...）就填从属连词 that；只有动词原形（如 grow / finish...）就填 (for / of sb.) to。',
        '第三步看表语确定性分清 that 与 whether：表语是 amazing / clear / true / a fact / reported / no wonder 等确定语气时填 that；表语是 uncertain / doubtful / a question 等存疑语气（意为“是否”）时填 whether。',
        '第四步核对从句陈述语序与时态：确认 that / whether 后面的从句没有把 will / is / does 倒装到主语前；若主句是过去时 It was...，从句一般相应退为过去类时态（科学事实与客观真理除外）。',
      ],
      pitfall:
        '① 受汉语“那真是太神奇了 / 这很明显”影响，把句首形式主语 It 误写成 That 或 This；② 把“It is amazing that + 句子”和“It is amazing for sb. to do”杂糅成 *It is amazing for him that won the prize；③ 在 uncertain / doubtful 后面仍惯性填 that，或把 whether 从句写成疑问倒装语序。',
      parent_tip:
        '拿课本原句模型考孩子两句话的差别：“It is amazing ___ a tiny seed can grow into a tall tree.”和“It is amazing ___ us to see the tall tree.”分别填什么？孩子能说出“第一句后面是个完整句子填 that，第二句后面是 to see 不定式填 for”，再追问一句“能把开头的 It 换成 That 吗？（不能，形式主语只用 It）”，就完全掌握了。',
      worked_example: {
        problem:
          '按要求完成句子改写与对比填空：① Tall trees can grow from tiny seeds.（用形容词 amazing 改写为形式主语 It 句型）→ ______ ______ ______ ______ tall trees can grow from tiny seeds. ② 对比填空（填 that 或 for）：It is inspiring ______ the blind runner finished the marathon. / It is inspiring ______ us to watch the blind runner finish the marathon. ③ It remains uncertain ______ (that / whether) the outdoor concert will be held tomorrow.',
        walkthrough: [
          '套教材核心句式解第①题：原句是一句一般现在时的完整陈述句，把形容词 amazing 放入“It is + adj. + that + 完整陈述句”框架中，句首用形式主语 It 占位，改写为 It is amazing that tall trees can grow from tiny seeds.。',
          '拆后半句结构解第②题：第一句空格后“the blind runner finished the marathon”拥有完整的主谓宾结构，必须用连词 that 引导主语从句；第二句空格后接“us + 不定式 to watch...”，属于“It is + adj. + for sb. to do”结构，填介词 for。',
          '抓表语存疑含义解第③题：主句表语 uncertain 表示“不确定的”，后置主语从句表达“明天户外音乐会是否举行”的疑问意义，因此不能用陈述事实的 that，应填 whether。',
          '检查语序与拼写：三处从句内部均为“主语 + 谓语”陈述语序，句首形式主语均为 It，无误。',
        ],
        answer: '① It is amazing that　② that；for　③ whether',
      },
      mistake_contrast: {
        wrong:
          'That is a pity that our captain hurt his ankle, and it is uncertain that will he play in Friday\'s final.',
        correct:
          'It is a pity that our captain hurt his ankle, and it is uncertain whether he will play in Friday\'s final.',
        analysis:
          '原句包含三处典型语法错误：第一，前半句“It is a pity + that 从句”中句首需要形式主语 It 占位，不能按中文“那真遗憾”写成指示代词 That；第二，后半句表语 uncertain（不确定）带有存疑意味，引导主语从句表示“是否”必须用 whether 而不能用 that；第三，whether 引导的主语从句内部必须使用陈述语序 he will play，不能用一般疑问句倒装语序 will he play。',
      },
      quick_checks: [
        {
          question:
            '“It is said that the 80-year-old craftsman still makes bamboo flutes by hand.”这句话里真正的主语是谁？句首的 It 有实际意思吗？',
          answer:
            '句首的 It 没有实际词汇意义，只是占位的“形式主语”；真正的主语是后面整句 that the 80-year-old craftsman still makes bamboo flutes by hand（“八十岁老手艺人仍手工制作竹笛”这件事）。',
        },
        {
          question:
            '主句是过去时“It was obvious last night that...”，后面的从句一定都要用过去时吗？什么时候例外？',
          answer:
            '绝大多数过去具体事件要随之用过去类时态（如 It was obvious that she was tired）；但当 that 从句陈述的是不受时间限制的客观真理或自然规律时（如 light travels faster than sound），从句仍然保持一般现在时。',
        },
      ],
    },
    verify: V,
  },
  {
    id: 'eng.sentence-types-synthesis',
    subject: 'english',
    name: '简单句、并列句与复合句辨析',
    grade: 9,
    stage: '初中',
    module: 'eng_clauses',
    standard:
      '系统掌握按句法结构划分的简单句（Simple）、并列句（Compound）与主从复合句（Complex）三大句子类型判据，能识别隐省引导词的复合句与含并列成分/非谓语的简单句，并在写作中杜绝双连词叠用与无连词逗号粘连病句',
    curriculum_ref:
      '英语课标（2022）三级语法；人教版（2024）九年级下册 Unit 1《Let\'s Celebrate!》Grammar Focus：Simple, compound, and complex sentences（p.5）及书末 Grammar 附录四《句子类型》（p.84）',
    mastery:
      '能按“独立主谓分句套数 + 连接词性质”准确区分简单句（含并列主语/并列谓语/非谓语短语仍为简单句）、and/but/or/so 连接的并列句与含宾语/状语/定语/主语从句（含省略 that 或关系代词）的复合句；熟练互换“祈使句 + and/or + will”与 If 复合句，彻底消除 although...but、because...so 与逗号粘连（含 however 误当连词）错误',
    study_guide: {
      concept_plain:
        '到了九年级下册，我们把整个初中阶段学过的句子组装方式汇总成三大家族：①“简单句”只有一套主谓框架——哪怕主语是两个人（Tom and I），或者一个人连做两个动作（walk or ride bicycles to school），又或者带了 called Houyi 这样的非谓语修饰语，只要没拆成两个各自带主谓的独立分句，它依然是简单句；②“并列句”像两节平起平坐的火车车厢，用并列连词 and、but、or、so 把两个独立简单句钩在一起；③“复合句”则是“主句带着从句”，其中一方充当另一方的宾语、主语、定语或状语（有时引导词 that 或关系代词还会隐身省略）。搞清这三类结构，既能读懂长难句，也能一眼揪出英语作文里最常见的“双连词打架”和“只用逗号不加连词”两类结构病句。',
      core_rules: [
        '三大句型结构判据：① 简单句 = 仅含一套主谓框架（含并列主语 A and B、并列谓语 walk or ride 或分词/不定式短语 a hero called Houyi 仍是简单句！）；② 并列句 = 简单句 + and（顺承）/ but（转折）/ or（选择或“否则”）/ so（结果）+ 简单句；③ 复合句 = 主句 + 一个或多个从句（宾语从句、状语从句、定语从句、主语从句）。',
        '语篇“隐形复合句”识别法：口语和阅读中常省略宾语从句的 that（如 I believe (that) it\'s hot）以及定语从句中作宾语的关系代词（如 friends (that/whom) they love and miss）；只要拆出两套具有修饰或主宾依附关系的主谓结构，依然属于主从复合句！',
        '英文写译两大结构禁令：① 严禁中式双连词叠用——从属连词 although / though 绝不与并列连词 but 共存，because 绝不与 so 共存；② 严禁无连词逗号粘连（Comma splice）——两个独立主谓分句不能只靠一个逗号直接相连（注意副词 however / luckily / therefore 不是连词，前面必须用句号或分号，不能只用逗号连接两句！）。',
        '并列句与条件复合句同义互换公式：“祈使句, and + 主语 + will...” ⇄ “If you ..., 主语 + will...”（顺承好结果）；“祈使句, or + 主语 + will...” ⇄ “If you don\'t ... / Unless you ..., 主语 + will...”（警告坏结果，or 译为“否则”）。',
      ],
      steps: [
        '第一步圈出所有“限定谓语动词”数主谓套数：不看 to do / V-ing / 过去分词短语，只看带时态的谓语动词并找它对应的主语——如果全句共用同一套主语（哪怕是并列谓语 danced and sang），直接判定为“简单句”。',
        '第二步查两套主谓之间的“连接词身份”：有两套及以上主谓时，若连接词是平等的 and / but / or / so，判定为“并列句”；若连接词是 when / if / unless / because / although / so...that / who / which / that / whether（或紧贴在动词/名词后隐去了引导词），判定为“复合句”。',
        '第三步给长句做“连词数量体检”：记住“N 套主谓分句，恰好需要 N - 1 个连词”——2 套主谓如果出现了 2 个连词（如 Although...but / Because...so），必删其一；2 套主谓如果出现了 0 个连词（中间只有逗号，或只有副词 however），必须补连词或改句号/分号。',
        '第四步精准转换“祈使句 + and/or”：见到祈使句后跟“, and + will”改写为肯定条件句“If you + 动词原形...”；见到“, or + will（否则就会……）”改写为否定条件句“If you don\'t + 动词原形...”。',
      ],
      pitfall:
        '① 只要看见句子里有 and 或 or 就盲目判成并列句（忽略了 walk or ride bicycles 只连接两个动词，没有第二个独立主语，仍是简单句）；② 漏看省略了 that 或关系代词的从句（误把 people they miss 当成简单句）；③ 误以为 however 和 but 词性一样，写出 *It rained heavily, however, we arrived on time. 的逗号粘连病句。',
      parent_tip:
        '给孩子看课本里的对比：“Some students walk or ride bicycles to school.”和“Some students walk to school, and others ride bicycles.”让孩子数数每句话有几套“谁+做什么”：第一句只有一个主语 Some students，是简单句；第二句有 Some students walk 和 others ride 两套主谓，才是并列句。',
      worked_example: {
        problem:
          '判断下列 ①~③ 句的句子类型（填“简单句”“并列句”或“复合句”），并修改第 ④ 句的结构错误：① Some students walk or ride bicycles to school every morning. ② Lanterns lit up the street, and children guessed lantern riddles happily. ③ Many families gather to remember relatives they love and miss. ④ 病句修改：Although the traditional dragon dance looked difficult, but our team mastered it, we performed it at the lantern fair.',
        walkthrough: [
          '数主谓套数判第①句：句中虽然有并列连词 or 连接两个动词 walk 和 ride，但全句只有一个主语 Some students，仅构成一套“主语 + 并列谓语”结构，属于简单句。',
          '看并列连词判第②句：前半句 Lanterns lit up... 与后半句 children guessed... 各自拥有独立的主谓宾结构，地位平等且由并列连词 and 连接，属于并列句。',
          '挖隐省从句判第③句：主句是 Many families gather to remember relatives，名词 relatives 后面紧跟着一套主谓“they love and miss”，这是省略了关系代词 that/whom 的定语从句，因此全句属于主从复合句。',
          '按“连词体检公式”改第④句：全句有 3 套主谓，第一处 Although 与 but 双连词叠用冲突，须删去 but；第二处 our team mastered it 与 we performed it at the lantern fair 两个独立分句之间只用了逗号粘连，须在逗号后补上并列连词 and 或 so。',
        ],
        answer:
          '① 简单句　② 并列句　③ 复合句　④ Although the traditional dragon dance looked difficult, our team mastered it, and (或 so) we performed it at the lantern fair.',
      },
      mistake_contrast: {
        wrong:
          'Because the handmade zongzi tasted delicious, so everyone wanted another one, however, the bamboo basket was already empty.',
        correct:
          'Because the handmade zongzi tasted delicious, everyone wanted another one; however, the bamboo basket was already empty.（或把 ; however, 改为 , but）',
        analysis:
          '这句作文高频病句同时犯了九年级句法综合的两大错误：第一，前半部分同时使用了从属连词 Because 和并列连词 so（双连词叠用），必须删去 so；第二，后半部分把连接副词 however 当成了并列连词，仅用逗号连接两个独立分句造成逗号粘连（Comma splice），必须把 however 前面的逗号改为分号（或句号大写），或者直接把 however 换成真正的并列连词 but。',
      },
      quick_checks: [
        {
          question:
            '“There is a famous folk story about a brave hero called Houyi.”这句话里有 There is 和 called 两个动词形式，它是复合句吗？',
          answer:
            '不是复合句，它是简单句！全句真正的限定谓语动词只有 There is；后面的 called Houyi 是过去分词短语作后置定语（没有 who was 引导词和从句助动词），不构成独立从句，因此全句只有一套主谓结构。',
        },
        {
          question:
            '为什么“Practice every day, or you won\'t pass the piano test.”是并列句，而“If you don\'t practice every day, you won\'t pass the piano test.”却是复合句？',
          answer:
            '看连接词的句法身份：第一句用的是并列连词 or（否则），连接前面的祈使句与后面的陈述句，两句语法地位平等，是并列句；第二句用的是从属连词 If（如果），引导条件状语从句依附于主句，因此是主从复合句。',
        },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  {
    from: 'eng.present-simple-3sg',
    to: 'eng.adverbs-freq-alt-questions',
    strength: 'hard',
    reason:
      '频度副词（always/usually/often/seldom/never）最常与一般现在时搭配，插入实义动词前时若主语是第三人称单数，动词仍须保持三单 -s/-es 变形（如 He often plays / She never eats）',
    verify: V,
  },
  {
    from: 'eng.be-vs-aux-do',
    to: 'eng.adverbs-freq-alt-questions',
    strength: 'hard',
    reason:
      '频度副词“be 动词之后、实义动词之前”的位置规则以及选择疑问句句首选用 Is/Are 还是 Do/Does，均直接依赖 be 动词与助动词 do/does 的分工',
    verify: V,
  },
  {
    from: 'eng.wh-family-questions',
    to: 'eng.adverbs-freq-alt-questions',
    strength: 'soft',
    reason:
      '针对频度副词和次数短语（twice a week）准确选用 How often 提问，并区分 How many times / How long / How soon，是特殊疑问词家族辨析的直接深化',
    verify: V,
  },
  {
    from: 'eng.formal-it-structures',
    to: 'eng.it-that-subject-clauses',
    strength: 'hard',
    reason:
      '九年级上册 Unit 2 将 It is adj. (of/for sb.) to do 与 It is/was adj. that 从句并列讲授，两者共享形式主语 It 后置真正主语的句法机制，且常需根据空格后是不定式还是完整分句互相辨析转换',
    verify: V,
  },
  {
    from: 'eng.object-clause',
    to: 'eng.it-that-subject-clauses',
    strength: 'soft',
    reason:
      '形式主语 It 引导的主语从句（It is clear/said that... vs It is uncertain whether...）在引导词 that/whether 选择、陈述语序和主从时态呼应上与宾语从句规则相通',
    verify: V,
  },
  {
    from: 'eng.passive-voice',
    to: 'eng.it-that-subject-clauses',
    strength: 'soft',
    reason:
      '高频报道类主语从句 It is said / believed / reported / known that... 的主句谓语本身采用一般现在时被动语态结构',
    verify: V,
  },
  {
    from: 'eng.it-that-subject-clauses',
    to: 'eng.sentence-types-synthesis',
    strength: 'soft',
    reason:
      '在九年级下册语篇句子类型统计中，识别含 It is said/amazing that... 主语从句的句子属于主从复合句而非简单句，需要先掌握形式主语 that 从句结构',
    verify: V,
  },
  {
    from: 'eng.sentence-skeleton',
    to: 'eng.sentence-types-synthesis',
    strength: 'hard',
    reason:
      '判断一个句子是简单句（含并列主语或并列谓语但只有一套主谓框架）还是并列句/复合句（两套及以上主谓结构），核心基本功是拆解简单句的主谓宾/主系表骨架',
    verify: V,
  },
  {
    from: 'eng.exclamative-and-conjunctions',
    to: 'eng.sentence-types-synthesis',
    strength: 'hard',
    reason:
      '准确识别 and/but/or/so 连接的并列句，并在复合句中排查 although...but 与 because...so 双连词共现错误，直接建立在并列连词与让步连词辨析之上',
    verify: V,
  },
  {
    from: 'eng.adverbial-clause',
    to: 'eng.sentence-types-synthesis',
    strength: 'hard',
    reason:
      '区分由 when/if/unless/because/although 引导状语从句的主从复合句，并完成“祈使句 + and/or + will 并列句”与“If 条件复合句”互换，以状语从句为必会基础',
    verify: V,
  },
  {
    from: 'eng.object-clause',
    to: 'eng.sentence-types-synthesis',
    strength: 'hard',
    reason:
      '在真实语篇中识别含 that（常省略）、if/whether、whom 等宾语从句的复合句（如 I wonder if... / I believe (that)...），必须先掌握宾语从句结构',
    verify: V,
  },
  {
    from: 'eng.relative-clause',
    to: 'eng.sentence-types-synthesis',
    strength: 'hard',
    reason:
      '识别含 who/which/that/whose 定语从句（含省略关系代词如 friends they love and miss）的主从复合句，并以非谓语后置定语简单句作对比，依赖定语从句基础',
    verify: V,
  },
];

const QUESTIONS: Question[] = [
  // ===========================================================================
  // Topic 1: eng.adverbs-freq-alt-questions (q.1 .. q.9)
  // Types used (7 distinct): choice (2), fill_blank (2), multi_choice (1),
  // true_false (1), step_order (1), match_pairs (1), error_spot (1)
  // ===========================================================================
  {
    id: 'q.eng.adverbs-freq-alt-questions.1',
    topic_id: 'eng.adverbs-freq-alt-questions',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '选择语序和动词形式都正确的一项补全句子：Lin Tao ______ late for morning exercises, and he ______ table tennis with his classmates after school.',
    options: [
      {
        key: 'A',
        label: 'never is; plays usually',
        misconception:
          '把频度副词与两类动词的位置完全颠倒了：频度副词应放在 be 动词 is 之后（is never）、实义动词 plays 之前（usually plays）。',
      },
      {
        key: 'B',
        label: 'is never; usually plays',
      },
      {
        key: 'C',
        label: 'is never; usually play',
        misconception:
          '前半句 be 动词后的位置正确，但后半句主语 he 是第三人称单数，频度副词 usually 插入后实义动词仍须加 -s 变为 plays。',
      },
      {
        key: 'D',
        label: "doesn't never be; usually plays",
        misconception:
          "一方面 be 动词一般现在时不借助助动词 doesn't 构成否定，另一方面 never 本身已含否定意义，不能与 doesn't 重复叠加。",
      },
    ],
    correct_option: 'B',
    solving_tip:
      '分清前后两空里的动词身份：前半句是 be 动词 is（频度副词站其后），后半句是实义动词 play（频度副词站其前，且不忘三单加 -s）！',
    explanation:
      '① 读懂句意：“林涛早操从不迟到，放学后他通常和同学们一起打乒乓球。”两句均描述日常校园习惯，使用一般现在时。\n② 突破第一空（be late）：短语 be late for 中的谓语是系动词 be，主语 Lin Tao 是第三人称单数，be 动词用 is；按照“频度副词放在 be 动词之后”的规则，应为 is never（排除 A、D）。\n③ 突破第二空（play table tennis）：谓语 play 是实义动词，按照“频度副词放在实义动词之前”的规则，usually 应排在 play 前面；同时主语 he 为第三人称单数，频度副词不能抵消三单词尾，play 必须变为 plays，即 usually plays（排除 C）。\n④ 综合验证：is never 与 usually plays 语序和主谓一致全部准确，故选 B。',
    pitfall_summary:
      '不少同学在实义动词前加上频度副词 usually / often / never 后，误以为频度副词已经替动词承担了语法变化，随手把 plays 写回原形 play（误选 C）。',
    core_understanding:
      '频度副词位置与词形八字口诀：“be 情助后，实义之前；副词插队，三单不变”——频度副词只是修饰语，绝不改变主语对谓语动词的三单要求。',
    extension_tip:
      '家长追问：如果把后半句加上情态动词 can，表达“他总能把乒乓球打得很好”，always 该放在 can 前面还是后面？（答：放在情态动词 can 后面、实义动词 play 前面，即 He can always play table tennis well.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'frequency adverb placement: after be verb (is never) and before notional verb while preserving 3sg inflection (he usually plays)',
    },
    verify: V,
  },
  {
    id: 'q.eng.adverbs-freq-alt-questions.2',
    topic_id: 'eng.adverbs-freq-alt-questions',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '对括号内表示频率的短语提问，补全特殊疑问词组（填入两个英文单词）：My cousin goes swimming at the sports center (three times a week). → ______ ______ does your cousin go swimming at the sports center?',
    accepted_answers: ['How often', 'how often'],
    case_sensitive: false,
    placeholder: '输入两个英文单词，如 How long',
    misconception_hint:
      '看清括号内被提问的部分是“three times a week（一周三次）”而非单独的“three times（三次）”：带周期的频率要用哪个 How 短语提问？',
    solving_tip:
      '抓住被提问短语中的“次数 + 时间周期（three times + a week）”，这代表动作发生的密度（频率），锁定专问“多久一次”的疑问词组！',
    explanation:
      '① 分析被提问成分：three times a week 意为“每周三次”，由“次数（three times）”与“单位周期（a week）”共同组成，回答的是“多久去游一次泳”这一动作频率。\n② 辨析高频 How 疑问词组：How often 专门提问动作发生的频率（对应 always/seldom 或 once/twice/three times a week）；若只对 three times（去掉 a week）提问才用 How many times；对持续时长（如 for an hour）提问才用 How long。\n③ 核对句首大小写与结构：疑问词组位于句首，首字母大写写作 How often，后接助动词 does + 主语 your cousin + 动词原形 go，句子结构严密完整。\n④ 代入验证：“——你表哥多久去一次体育中心游泳？——一周三次。”问答契合，故填 How often。',
    pitfall_summary:
      '最容易犯的错是只盯着 three times 里的单词 times，没注意后面的 a week，结果误填成了问总次数的 How many times。',
    core_understanding:
      '区分 How often 与 How many times 的分界线就在“有没有时间周期尾巴”：带 a day / a week / a month / a year 或 every day 问密度用 How often；只有纯次数问累计回数才用 How many times。',
    extension_tip:
      '家长追问：如果原句括号画线只画在“three times”上，把“a week”留在问句末尾（___ ___ does your cousin go swimming a week?），这时该填什么？（答：因为周期 a week 已经留在问句里了，只问“一周游几次”，这时就要填 How many times！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'questioning frequency phrase "three times a week" (count + period) uniquely requires "How often" (not How many times / How long)',
    },
    verify: V,
  },
  {
    id: 'q.eng.adverbs-freq-alt-questions.3',
    topic_id: 'eng.adverbs-freq-alt-questions',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '选择符合英语交际规范的答语完成对话（问句按选择疑问句“前升后降”的语调朗读）：— Do you usually have rice↗ or noodles↘ for lunch at school? — ______ They taste great with tomato and egg soup.',
    options: [
      {
        key: 'A',
        label: 'Yes, I usually have noodles.',
        misconception:
          '问句中含并列连词 or 提供 rice 与 noodles 供对方二选一，属于选择疑问句，回答时不能用 Yes 开头。',
      },
      {
        key: 'B',
        label: "No, I don't eat rice.",
        misconception:
          '看到句首是 Do you... 就误当成普通一般疑问句并用 No 回答，违背了选择疑问句严禁用 Yes 或 No 作答的规则。',
      },
      {
        key: 'C',
        label: 'I usually have noodles.',
      },
      {
        key: 'D',
        label: 'Yes, either is fine.',
        misconception:
          '虽然用 either 表达“哪一种都可以”本身合理，但句首多余加了 Yes，而且与后一句复数代词 They（指代 noodles）不匹配。',
      },
    ],
    correct_option: 'C',
    solving_tip:
      '先圈出问句中间的选择标志词“or（rice or noodles）”，第一时间划掉所有以 Yes 或 No 开头的选项！',
    explanation:
      '① 判定问句类型：问句虽然以助动词 Do 开头，但句中用并列连词 or 连接了两个备选食物“rice or noodles（米饭还是面条）”，属于典型的“一般疑问句 + or 备选项”结构的选择疑问句。\n② 应用核心应答准则：选择疑问句要求对方在备选项中做出具体选择，绝不能用 Yes 或 No 回答，由此直接排除以 Yes 开头的 A、D 项和以 No 开头的 B 项。\n③ 结合下文代词复核：答语后一句说“They taste great with tomato and egg soup.（它们配西红柿鸡蛋汤味道棒极了）”，其中复数代词 They 恰好指代复数名词 noodles（rice 是不可数名词，用 it 指代）。\n④ 结论核验：C 项“I usually have noodles.”既遵守了不用 Yes/No 的语法准则，又与后文复数指代丝丝入扣，故选 C。',
    pitfall_summary:
      '很多同学做听力或情景交际题时只看问句开头的第一个词 Do / Does / Is / Are，没读完后半句的 or 就条件反射去选带 Yes / No 的选项（误选 A 或 B）。',
    core_understanding:
      '读疑问句一定要“读到问号再落笔”：没有 or 才是问“是不是”的一般疑问句（用 Yes/No 答）；一旦出现“A or B”就是问“选哪一个”的选择疑问句（直接报答案，拒用 Yes/No）。',
    extension_tip:
      '家长追问：如果问句变成特殊选择疑问句“Which drink would you like, apple juice, milk, or hot tea?”，想选热茶该怎么简答？（答：直接说 Hot tea, please. 或 I\'d like hot tea.，同样不能加 Yes！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'alternative question with "or" (rice or noodles) cannot be answered with Yes/No (eliminates A, B, D); plural pronoun "They" matches plural "noodles" in C',
    },
    verify: V,
  },
  {
    id: 'q.eng.adverbs-freq-alt-questions.4',
    topic_id: 'eng.adverbs-freq-alt-questions',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '下列关于频度副词与选择疑问句的句子或对话中，语法和交际应答**完全正确**的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label:
          '— What would you like to drink, green tea, orange juice, or warm water? — Orange juice, please.',
      },
      {
        key: 'B',
        label: "My younger brother doesn't hardly ever eat sweet snacks before going to bed.",
        misconception:
          "频度副词短语 hardly ever（几乎从不）本身已经表达否定意义，同一分句中不能再与否定助动词 doesn't 连用，应改为 hardly ever eats。",
      },
      {
        key: 'C',
        label: '— Is your new music teacher tall↗ or of medium height↘? — Yes, she is tall.',
        misconception:
          '问句用 or 连接 tall 与 of medium height 构成选择疑问句，回答时不能加 Yes，应直接答 She is tall.。',
      },
      {
        key: 'D',
        label: 'Grandpa seldom watches TV at night; he usually takes a walk in the neighborhood.',
      },
    ],
    correct_options: ['A', 'D'],
    misconception_hint:
      '逐项排查三个关键点：① 特殊选择疑问句“A, B, or C?”的逗号与直接作答；② hardly ever / seldom 能否配 doesn\'t，后面的三单动词加没加 -es；③ 一般选择疑问句能否答 Yes。',
    solving_tip:
      'A、C 两项查“选择疑问句的结构与非 Yes/No 答语”；B、D 两项查“否定频度副词 hardly ever / seldom 是否误加 not 以及三单词尾”！',
    explanation:
      '① 诊断 A 项（正确）：采用“特殊疑问句 + 逗号 + A, B, or C?”标准三选一结构，答语直接择一礼貌回答“Orange juice, please.”而未用 Yes/No，完全规范。\n② 诊断 B 项（错误）：hardly ever（几乎从不）自带否定含义，前面又加了否定助动词 doesn\'t，造成双重否定病句；正确写法是删去 doesn\'t 并把动词变为三单：My younger brother hardly ever eats sweet snacks...。\n③ 诊断 C 项（错误）：问句含 tall or of medium height，属于选择疑问句，答语开头误用了 Yes，应删去 Yes 直接回答 She is tall.。\n④ 诊断 D 项（正确）：频度副词 seldom（很少）与 usually（通常）均位于实义动词之前，未叠加多余否定词，且三单主语 Grandpa / he 后面的动词 watches 与 takes 均准确变为了三单形式。综上，正确选项为 A、D。',
    pitfall_summary:
      'B 项是书面表达与改错题的高频失分点：学生知道“不吃甜食”要用 doesn\'t eat，想换成高级词 hardly ever 时却忘了把前面的 doesn\'t 删掉并恢复动词三单 eats。',
    core_understanding:
      '三个自带“否定光环”的频度词：never（0%，从不）、hardly ever（约 5%，几乎从不）、seldom（约 10%，很少）——它们一出场，句中就不再需要 not / don\'t / doesn\'t，但三单动词词尾 -s/-es 必须保留！',
    extension_tip:
      '家长追问：D 项前半句“Grandpa seldom watches TV at night”如果对频度副词 seldom 提问，问句该怎么写？（答：How often does Grandpa watch TV at night? 注意借用助动词 does 后，watches 要还原成原形 watch！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'A valid (Wh- + A, B, or C? answered directly); B invalid (*doesn\'t hardly ever double negation); C invalid (Yes used for alternative question); D valid (seldom watches / usually takes)',
    },
    verify: V,
  },
  {
    id: 'q.eng.adverbs-freq-alt-questions.5',
    topic_id: 'eng.adverbs-freq-alt-questions',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '根据括号内的频度副词和动词，用正确的语序和一般现在时词形填空（填入两个英文单词）：Aunt Mei cares about healthy eating, so she ______ ______ (seldom / drink) sugary soft drinks.',
    accepted_answers: ['seldom drinks'],
    case_sensitive: false,
    placeholder: '输入两个英文单词，如 often plays',
    misconception_hint:
      '先确定频度副词 seldom 放在实义动词 drink 的前面还是后面；再看主语 she 是第几人称单复数，动词 drink 需要加什么词尾？',
    solving_tip:
      '按“实义动词之前”排好 seldom 与 drink 的先后顺序，再针对第三人称单数主语 she 给实义动词补上一般现在时三单词尾！',
    explanation:
      '① 确定时态与主语人称：前半句动词 cares 是一般现在时第三人称单数，说明句子陈述梅姨日常的健康饮食习惯；后半句主语 she 同样是第三人称单数。\n② 确定频度副词位置：drink（喝）是实义动词，按照“频度副词置于实义动词之前”的规则，seldom 必须排在 drink 前面。\n③ 核对否定属性与三单词形：seldom 本身已表示“很少”的准否定含义，绝不能额外添加 doesn\'t；在肯定形式结构中，主语 she 后面的实义动词 drink 必须加上三单词尾 -s 变为 drinks。\n④ 组合检验：she seldom drinks sugary soft drinks 语序自然、主谓一致，故填 seldom drinks。',
    pitfall_summary:
      '常见错写有三种：① 漏掉三单 -s 写成 seldom drink；② 词序颠倒写成 drinks seldom；③ 画蛇添足加否定助动词写成 doesn\'t seldom drink。',
    core_understanding:
      '遇到“三单主语 + 否定频度副词（seldom / hardly ever / never）+ 实义动词”，虽然意思是否定的，但句子外壳没有助动词 does，因此实义动词照样要加 -s/-es！',
    extension_tip:
      '家长追问：如果把括号里的词换成“(always / be) careful with cooking oil”，在 she 后面又该填哪两个单词？（答：填 is always！因为 be 动词遇到 she 变成 is，而频度副词 always 要放在 be 动词之后。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'present simple 3sg subject "she" + frequency adverb before main verb -> "seldom drinks" (no auxiliary doesn\'t, 3sg -s required)',
    },
    verify: V,
  },
  {
    id: 'q.eng.adverbs-freq-alt-questions.6',
    topic_id: 'eng.adverbs-freq-alt-questions',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【病句辨析】判断下面这句话的语法是否正确：“Sam doesn\'t never eat fast food because he wants to keep fit.”',
    correct_boolean: false,
    misconception_hint:
      '仔细观察主句谓语部分“doesn\'t never eat”：否定助动词 doesn\'t 和否定频度副词 never 能不能出现在同一个分句里？',
    solving_tip:
      '盯住句中紧挨着的“doesn\'t”和“never”，回想英语单个分句里能否同时放两个否定词来表达“从不”！',
    explanation:
      '① 定位病句症结：主句中同时出现了否定助动词 doesn\'t（does not）和零频度否定副词 never（从不）。\n② 剖析语法冲突：在标准英语中，never 本身就等于 not...ever（0% 频率，“从不”），一词即构成完整否定；如果同一分句再加 doesn\'t，就构成了语法错误（双重否定在标准英语中不表示强调否定，而是病句或意思反转）。\n③ 给出正确改法：有两种地道改法——要么删掉 doesn\'t 并把动词恢复为三单形式：Sam never eats fast food...；要么保留否定助动词并把 never 换成 ever（意思不变）：Sam doesn\'t ever eat fast food...。\n④ 结论判定：原句犯了否定频度副词与 not 重复叠加的语法错误，故判断为“错误（false）”。',
    pitfall_summary:
      '初学者常先把“山姆不吃快餐”译成 Sam doesn\'t eat fast food，接着看到“从不”又直接把 never 往中间一塞，结果造出 *doesn\'t never eat 的典型错句。',
    core_understanding:
      '英语单句“一山不容二否定”：一旦选用了 never、seldom 或 hardly ever，就必须把原本用来否定的 don\'t / doesn\'t / didn\'t 请出句子，并把时态人称变化还给实义动词本身。',
    extension_tip:
      '家长追问：如果把原句改成过去时“去年山姆从不吃快餐”，去掉 didn\'t 之后，动词 eat 该写成什么形式？（答：写成过去式 ate，即 Sam never ate fast food last year.！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'ungrammatical double negation "*doesn\'t never eat": negative frequency adverb "never" cannot co-occur with negative auxiliary "doesn\'t" (should be "never eats") -> false',
    },
    verify: V,
  },
  {
    id: 'q.eng.adverbs-freq-alt-questions.7',
    topic_id: 'eng.adverbs-freq-alt-questions',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '连词成句：将下列打乱的词块按正确的语序排成一句含频度副词的选择疑问句，表达“你在周末通常踢足球还是打羽毛球？”：',
    items: [
      { id: 'c1', label: 'football or badminton' },
      { id: 'c2', label: 'on weekends?' },
      { id: 'c3', label: 'Do you' },
      { id: 'c4', label: 'usually play' },
    ],
    correct_order: ['c3', 'c4', 'c1', 'c2'],
    misconception_hint:
      '按“助动词 + 主语（Do you）→ 频度副词 + 实义动词原形（usually play）→ A or B 备选宾语 → 时间状语?”的顺序拼装！',
    solving_tip:
      '先找大写首字母开头的疑问句首“Do you”，紧接“频度副词 + 动词原形”，再接由 or 连接的两项球类运动，最后用带问号的时间状语收尾！',
    explanation:
      '① 确定疑问句开头：c3（Do you）以大写首字母开头，构成一般现在时疑问句的“助动词 + 主语”框架，排第 1 位。\n② 放置频度副词与谓语：疑问句中频度副词依然紧贴在实义动词原形之前，故 c4（usually play）紧跟主语 you 之后，排第 2 位。\n③ 衔接 or 并列备选宾语：动词 play 后面需要球类运动作宾语（球类名词前零冠词），用 or 连接两个选择项，故 c1（football or badminton）排第 3 位。\n④ 时间状语收尾：c2（on weekends?）表示时间并带有句末问号，排第 4 位。完整问句为：Do you usually play football or badminton on weekends?',
    pitfall_summary:
      '容易排错的地方是把“usually play”词块放到“Do you”前面，造出 *Usually play do you... 的错误语序；记住在疑问句里，频度副词同样紧跟在“助动词 + 主语”之后、实义动词之前。',
    core_understanding:
      '含频度副词的一般选择疑问句标准句式：“Do / Does + 主语 + 频度副词 + 动词原形 + 选项 A + or + 选项 B (+ 时间/地点)?”',
    extension_tip:
      '家长追问：如果别人用这句“Do you usually play football or badminton on weekends?”问你，而你周末这两项运动都经常打，怎么用一句话地道作答？（答：可以说 Both! I play football on Saturday and badminton on Sunday. 切记开头不要加 Yes！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'unique valid alternative-question word order: Do you (c3) + usually play (c4) + football or badminton (c1) + on weekends? (c2)',
    },
    verify: V,
  },
  {
    id: 'q.eng.adverbs-freq-alt-questions.8',
    topic_id: 'eng.adverbs-freq-alt-questions',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '频率提问词组与选择疑问句应答配对：请根据答语线索或问句结构，为左侧 4 组对话匹配唯一恰当的填空项（右侧含 1 个典型干扰项）：',
    left_items: [
      {
        id: 'l1',
        label: '— ______ do you tidy up your study desk? — Twice a week.',
      },
      {
        id: 'l2',
        label: '— ______ have you been to the City Science Museum this term? — Three times.',
      },
      {
        id: 'l3',
        label: '— ______ do you jump rope every afternoon? — For twenty minutes.',
      },
      {
        id: 'l4',
        label:
          '— Would you like cola↗ or sweet iced tea↘ with your meal? — ______, thanks. Warm water is fine for me.',
      },
    ],
    right_options: [
      { id: 'r1', label: 'How long' },
      { id: 'r2', label: 'No, I would not' },
      { id: 'r3', label: 'How often' },
      { id: 'r4', label: 'Neither' },
      { id: 'r5', label: 'How many times' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r5' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint:
      '先根据答语区分“Twice a week（频率）”“Three times（纯次数）”和“For twenty minutes（时长）”；第 4 题面对 cola or sweet iced tea 的二选一提问且两样都不喝，要避开带 No 的一般疑问句答法！',
    solving_tip:
      '前三题紧盯答语特征锁疑问词（带周期 a week → 频率；纯次数 → 多少次；For + 时间段 → 多久）；第四题抓“cola or sweet iced tea”和“只喝温水”锁“两者都不”！',
    explanation:
      '① 配对第 1 题（l1 → r3）：答语 Twice a week（一周两次）表示规律性的动作频率，提问“多久整理一次书桌”用 How often。\n② 配对第 2 题（l2 → r5）：答语 Three times（三次）仅回答本学期去过科学馆的累计次数，不带时间周期，提问“去过多少次”用 How many times。\n③ 配对第 3 题（l3 → r1）：答语 For twenty minutes（持续二十分钟）表示每天下午跳绳的时长，提问持续多长时间用 How long。\n④ 配对第 4 题（l4 → r4）：问句用 or 提供可乐与甜冰茶两种饮料供选择，答话人说“喝温水就好”，说明两种含糖饮料都不要；选择疑问句不能选带 No 的 r2（No, I would not），而应用表示“两者都不”的代词 Neither 礼貌婉拒。',
    pitfall_summary:
      '最容易出错的是第 4 题误配干扰项 r2（No, I would not）——中文说“不了，谢谢”，但在英语选择疑问句“A or B?”中不能答 No，拒选两项要用 Neither, thanks.。',
    core_understanding:
      '把这组配对记成两张对照卡：① 疑问词卡——How often（问频率）vs How many times（问纯次数）vs How long（问时长）；② 二选一应答卡——全要答 Both，随便哪一个答 Either，两个都不要答 Neither！',
    extension_tip:
      '家长追问：如果再加一道对话“— ___ will dad come back from the gym? — In fifteen minutes.（爸爸还要多久从健身房回来？十五分钟后。）”，应该用哪个 How 词组提问？（答：对“in + 时间段”表示将来还要等多久提问，要用 How soon！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'l1 (Twice a week = frequency) -> r3 How often; l2 (Three times = count) -> r5 How many times; l3 (For twenty minutes = duration) -> r1 How long; l4 (rejecting both options in A-or-B question) -> r4 Neither (r2 No... is distractor)',
    },
    verify: V,
  },
  {
    id: 'q.eng.adverbs-freq-alt-questions.9',
    topic_id: 'eng.adverbs-freq-alt-questions',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】小宇在编写七年级下册饮食与频度对话（表达“——你妹妹早餐通常吃面包还是饺子？——她从不吃面包，她总是吃饺子。”）时写下了以下 4 步推导，请找出他**最早出错**的一步并选出正确的修改方案：',
    steps: [
      {
        id: 's1',
        label:
          '第 1 步（确定问句助动词）：主语 your sister 是第三人称单数，句中有实义动词 eat，句首借用助动词 Does，后面动词用原形 eat。',
      },
      {
        id: 's2',
        label:
          '第 2 步（组成选择疑问句）：把频度副词 usually 放在实义动词 eat 前，并用 or 连接两种食物，写出 Does your sister usually eat bread↗ or dumplings↘ for breakfast?（按“前升后降”选择疑问句语调朗读）',
      },
      {
        id: 's3',
        label:
          '第 3 步（编写否定前项的答语）：先用 No 否定第一个选项 bread，再加频度副词 never，写出 No, she never eat bread; she always eats dumplings.',
      },
      {
        id: 's4',
        label:
          '第 4 步（检查后半分句）：后半句 always 放在实义动词 eats 之前，且三单主语 she 后面的动词加上了 -s。',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label:
          '把第 3 步改为：保留句首的 No，只把动词改成三单形式，写成 No, she never eats bread; she always eats dumplings.',
        misconception:
          '虽然修正了三单动词 eats，但问句是含 bread or dumplings 的选择疑问句，回答时绝不能用 Yes 或 No 开头，句首的 No 必须删去。',
      },
      {
        key: 'B',
        label:
          "把第 3 步改为：删掉句首的 No，借用否定助动词 doesn't 写成 She doesn't never eat bread; she always eats dumplings.",
        misconception:
          "虽然删去了违规的 No，但频度副词 never 本身已含否定意义，不能与 doesn't 在同一分句中叠加造成双重否定错误。",
      },
      {
        key: 'C',
        label:
          '把第 3 步改为：删掉句首的 No，在 never 后把实义动词变为三单形式，写成 She never eats bread; she always eats dumplings.',
      },
      {
        key: 'D',
        label:
          '把第 3 步改为：删掉句首的 No，并把频度副词移到实义动词后面，写成 She eats never bread; she always eats dumplings.',
        misconception:
          '频度副词 never 必须位于实义动词 eats 之前，写成 eats never 违背了“频度副词放在实义动词之前”的位置规则。',
      },
    ],
    correct_option: 'C',
    misconception_hint:
      '第 1、2 步的选择疑问句构造完全正确；请重点检查第 3 步答语里的两个隐患：① 选择疑问句能用 No 开头回答吗？② 主语 she + never 后面的实义动词 eat 变三单了吗？',
    solving_tip:
      '顺着步骤逐一核查：第 1、2 步完美写出“Does + 三单主语 + usually eat A or B?”；一读到第 3 步开头的“No”和后面的“she never eat”，两处语法错误立刻浮现！',
    explanation:
      '① 核查前两步（均正确）：第 1 步针对三单主语 your sister 和实义动词 eat 选用助动词 Does 正确；第 2 步将 usually 置于 eat 前并用 or 连接 bread or dumplings，构成标准的一般选择疑问句。\n② 定位最早出错步骤（s3）：第 3 步同时犯了两处本节核心语法错误——第一，面对含 or 的选择疑问句误用了 No 开头作答；第二，主语 she 是第三人称单数，频度副词 never 插入后，一般现在时实义动词 eat 漏加了三单词尾 -s。\n③ 逐项比对修改方案：A 项未删去违规的 No；B 项误加 doesn\'t 与 never 形成双重否定；D 项将 never 错放到实义动词 eats 之后；唯有 C 项既删去了 No，又写对了 She never eats bread，两处错误全部修正。\n④ 结论确认：最早出错步骤为 s3，正确修改方案为 C。',
    pitfall_summary:
      '不少学生在改错时“顾头不顾尾”：要么只看到选择疑问句不能答 No 而忘了把 never eat 改成 never eats，要么只改了三单动词 eats 却把开头的 No 留在了句中（误选 A）。',
    core_understanding:
      '这道题把七下 Unit 3 和 Unit 4 两个单元的核心考点串成了一条线：问句有 or 就不答 Yes/No；句中有 never 就不加 doesn\'t，且三单主语后实义动词照常加 -s！',
    extension_tip:
      '家长追问：如果只想用最简短的一句话回答第 2 步的问句“她通常吃饺子”，该怎么说？（答：直接答 She usually eats dumplings. 或简答 Dumplings. 即可！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        's1-s2 valid; s3 is first faulty step (1. using "No" to answer an alternative question; 2. missing 3sg -s in "*she never eat"); C fixes both -> "She never eats bread..."',
    },
    verify: V,
  },

  // ===========================================================================
  // Topic 2: eng.it-that-subject-clauses (q.1 .. q.9)
  // Types used (7 distinct): choice (2), fill_blank (2), multi_choice (1),
  // true_false (1), step_order (1), match_pairs (1), error_spot (1)
  // ===========================================================================
  {
    id: 'q.eng.it-that-subject-clauses.1',
    topic_id: 'eng.it-that-subject-clauses',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '对比九年级上册 Unit 2 的两组同源句型，选择完全正确的一项填空：① ______ is wonderful ______ our school choir won first prize in the city competition. ② It is wonderful ______ us to sing together on the big stage.',
    options: [
      {
        key: 'A',
        label: 'It, that; for',
      },
      {
        key: 'B',
        label: 'That, that; for',
        misconception:
          '在主语从句后置结构中，句首作形式主语占位的词只能用人称代词 It，不能受汉语“那太棒了”干扰误用指示代词 That。',
      },
      {
        key: 'C',
        label: 'It, to; of',
        misconception:
          '第①句第二空后面是完整的主谓宾句子 our school choir won...，必须用连词 that 引导主语从句而不能填 to；第②句 wonderful 评价事情性质应用 for。',
      },
      {
        key: 'D',
        label: 'It, whether; for',
        misconception:
          '第①句形容词 wonderful（太棒了）表明“校合唱团夺得一等奖”是确定的既成事实，必须用 that 引导，不能用表存疑“是否”的 whether。',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '先锁死形式主语开头唯一代词 It；再看形容词 wonderful 后面跟的是“完整主谓句子（配 that）”还是“人 + to do 不定式（配 for/of）”！',
    explanation:
      '① 锁定第①句句首形式主语：后半句“our school choir won first prize...”是真正的主语从句，后置时句首必须用唯一合法的形式主语 It 占位，严禁用指示代词 That 或 This（排除 B）。\n② 判定第①句从句引导词：空格后是一句主谓宾俱全的完整陈述句，且表语 wonderful（棒极了）表达对确定事实的赞叹，不含任何疑问“是否”之意，因此必须用从属连词 that 引导（排除 C、D）。\n③ 判定第②句不定式逻辑主语介词：第②句后面是不定式短语 to sing together...，属于“It is + adj. + for/of sb. to do sth.”句型；wonderful 评价的是“同台合唱这件事”很美妙，而非评价人的道德品格，故用介词 for。\n④ 双句对照核验：It is wonderful that + 句子 vs It is wonderful for us to do，故选 A。',
    pitfall_summary:
      '学生最容易在第一空选 B（That），因为中文习惯说“校合唱团拿了一等奖，【那】真是太棒了”；一定要牢记英语形式主语只有 It 一个词，That 只能单独指代上文提过的事（如 That is wonderful! 句末不再跟主语从句）。',
    core_understanding:
      '九年级上册 Unit 2 双句型分流口诀：“句首替身唯用 It；后接完整句子用 that，后接动词原形找 (for/of) to！”',
    extension_tip:
      '家长追问：能把第②句“It is wonderful for us to sing together on the big stage.”也改写成第①句那样的 that 主语从句吗？（答：可以！把不定式变成完整主谓句即可：It is wonderful that we can sing together on the big stage.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'formal subject must be "It" (never *That); followed by complete factual clause "our school choir won..." -> "that"; followed by sb + to-infinitive with task-evaluating adj "wonderful" -> "for"',
    },
    verify: V,
  },
  {
    id: 'q.eng.it-that-subject-clauses.2',
    topic_id: 'eng.it-that-subject-clauses',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '参照教材“It is + adj. + that...”形式主语句型，结合括号内的形容词改写句子（填入四个英文单词）：The young engineer solved the difficult problem in three days. (inspiring) → ______ ______ ______ ______ the young engineer solved the difficult problem in three days.',
    accepted_answers: ['It is inspiring that'],
    case_sensitive: false,
    placeholder: '输入四个英文单词，如 It is clear that',
    misconception_hint:
      '严格按“形式主语 It + 系动词 is + 评价事物的形容词 inspiring + 从属连词 that”四个词依次填写，注意句首不要写成 That/This，形容词不要写成修饰人的 inspired！',
    solving_tip:
      '后半句原封不动保留了完整陈述句“the young engineer solved...”，前面只需搭好“形式主语 + is + 形容词 + 引导词”四词桥头堡！',
    explanation:
      '① 识别句型转换目标：原句是一句完整的陈述句（年轻工程师在三天内攻克了难题），括号给出评价该事件的形容词 inspiring（鼓舞人心的），要求改写为九上 Unit 2 核心的“形式主语 It + that 主语从句”结构。\n② 逐词搭建主句框架：第 1 词用形式主语 It 置于句首避免头重脚轻；第 2 词表达当下的客观评价用一般现在时系动词 is；第 3 词填表语形容词 inspiring（修饰后面那件事令人振奋，不能用修饰人心理的 inspired）。\n③ 补齐从句连接词：因为后面紧跟不缺任何成分的确定陈述句，第 4 词必须填入主语从句引导词 that（在形式主语结构中一般保留不省略）。\n④ 通读检验：It is inspiring that the young engineer solved the difficult problem in three days. 语法地道完整，故填 It is inspiring that。',
    pitfall_summary:
      '做这类四空改写题常见三类失误：① 第 1 词错填 That；② 第 3 词把 inspiring 误改成 inspired；③ 第 4 词受定语从句影响错填 which 或受不定式影响错填 to。',
    core_understanding:
      '“It is + -ing 形容词（amazing / inspiring / surprising / exciting）+ that 从句”是最地道的常用句式：因为形式主语 It 代表的是后面“整件事”，事使人振奋/惊讶，所以在 -ing / -ed 成对的情感类形容词中，表语要选 -ing 形式（inspiring 而非 inspired）；clear / true / important 等普通形容词则直接用原形。',
    extension_tip:
      '家长追问：如果强调“在当时（过去某个时刻）大家觉得这件事真鼓舞人心”，主句系动词可以改成什么？（答：把 is 改为过去式 was，即 It was inspiring that the young engineer solved...，两个过去动作时态完全协调！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'PEP 9A U2 p.15 sentence transformation: statement + (inspiring) -> "It is inspiring that" + full declarative clause',
    },
    verify: V,
  },
  {
    id: 'q.eng.it-that-subject-clauses.3',
    topic_id: 'eng.it-that-subject-clauses',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '选择引导词、语序和时态都正确的一项补全句子：It is still uncertain ______ to Shanghai by high-speed train next Monday.',
    options: [
      {
        key: 'A',
        label: 'that the robotics team will travel',
        misconception:
          '主句表语 uncertain（不确定的）表明事情尚未敲定，从句含有“是否”的存疑意义，不能用引导确定事实的连词 that。',
      },
      {
        key: 'B',
        label: 'whether will the robotics team travel',
        misconception:
          '虽然选对了表“是否”的引导词 whether，但主语从句内部必须使用“主语 + 谓语”的陈述语序，不能把助动词 will 倒装到主语前面。',
      },
      {
        key: 'C',
        label: 'whether the robotics team traveled',
        misconception:
          '引导词和陈述语序虽然正确，但时态错误：句末 next Monday 指将来，从句不能用表示过去的一般过去时 traveled，应使用一般将来时 will travel。',
      },
      {
        key: 'D',
        label: 'whether the robotics team will travel',
      },
    ],
    correct_option: 'D',
    solving_tip:
      '先抓主句表语关键词“uncertain（不确定）”锁定表“是否”的引导词 whether；再按“主语从句用陈述语序 + 将来时间正常用 will”两把尺子筛出唯一正确项！',
    explanation:
      '① 根据表语语义选引导词：主句 It is still uncertain... 意为“目前还不确定……”，说明后置的主语从句不是既定事实，而是存在“去还是不去（是否）”的疑问，因此引导词必须用 whether，排除用 that 的 A 项。\n② 检查从句内部语序：与宾语从句规则完全一致，主语从句作为整个句子的一个名词性成分，内部必须采用“连接词 + 主语 + 谓语”的陈述语序（whether the robotics team will travel），绝不能写成疑问倒装语序 will the robotics team travel，排除 B 项。\n③ 核对主语从句时态：句末有明确的将来时间状语 next Monday，从句谓语应使用一般将来时 will travel；C 项用一般过去时 traveled，与将来时间 next Monday 矛盾，排除 C 项。\n④ 综合复查：D 项引导词、陈述语序与将来时态全部准确，故选 D。',
    pitfall_summary:
      'C 项的陷阱在时态：不少同学只顾着选对引导词 whether 和陈述语序，没看句末的 next Monday 表示将来，误选了一般过去时 traveled；whether 引导的主语从句不是条件状语从句，不受“主将从现”约束，表示将来就用 will！',
    core_understanding:
      '主语从句引导词分流法：“确定事实（clear / true / amazing / reported / a fact）配 that；悬而未决（uncertain / doubtful / a question）配 whether；无论选谁，从句一律陈述语序！”',
    extension_tip:
      '家长追问：如果第二天行程确定了，想说“很明确机器人队下周一将乘高铁去上海（It is clear...）”，这时该选 A 还是 D？（答：这时表语 clear 表示确定无疑，就要选 A 项 that the robotics team will travel 了！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'uncertain predicative requires "whether" (not that); noun subject clause requires declarative order (the robotics team will travel, not *will the... travel) and future tense with "next Monday" (not past simple "traveled")',
    },
    verify: V,
  },
  {
    id: 'q.eng.it-that-subject-clauses.4',
    topic_id: 'eng.it-that-subject-clauses',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '下列含有形式主语 It 引导主语从句的句子中，语法结构与时态用法**完全正确**的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label:
          'This is a great pity that Leo missed the final basketball game because of a heavy cold.',
        misconception:
          '后置 that 主语从句时，句首充当形式主语的唯一代词是 It（应为 It is a great pity that...），不能误用指示代词 This。',
      },
      {
        key: 'B',
        label:
          'It is reported that three new community libraries will open in our district this autumn.',
      },
      {
        key: 'C',
        label:
          'You practiced aloud every morning, so it is no wonder that your spoken English has improved so much.',
      },
      {
        key: 'D',
        label:
          'Even 300 years ago, it was clear to astronomers that the earth moves around the sun.',
      },
    ],
    correct_options: ['B', 'C', 'D'],
    misconception_hint:
      '逐句核查四大要点：① 句首形式主语是不是 It（排除 This/That）；② 被动报道型 It is reported that...；③ 固定名词型 It is no wonder that...；④ 主句过去时 It was clear... 后接客观科学真理时从句用什么时态。',
    solving_tip:
      '先查每句的主句桥头堡（It is/was + 表语/过去分词 + that），揪出偷换形式主语代词的错项，再核验被动报道句、no wonder 句及客观真理时态！',
    explanation:
      '① 诊断 A 项（错误）：句末有完整的主语从句 that Leo missed...，句首必须用形式主语 It 构成固定句式“It is a great pity that...（真遗憾……）”，原句误用了指示代词 This。\n② 诊断 B 项（正确）：“It is reported + that 从句（据报道……）”是标准的被动报道类形式主语句型，从句陈述语序与将来时态 will open 准确无误。\n③ 诊断 C 项（正确）：“it is no wonder + that 从句（难怪……）”是高频名词表语类形式主语句型，因果衔接与现在完成时 has improved 完全地道。\n④ 诊断 D 项（正确）：主句虽然是一般过去时 it was clear...，但 that 主语从句陈述的是“地球绕着太阳转”这一永恒客观科学真理，不受主句过去时限制，谓语保持一般现在时三单 moves 完全正确。综上，正确选项为 B、C、D。',
    pitfall_summary:
      '不少同学在 D 项犹豫不敢选，看到前面有 300 years ago 和 it was clear，就以为后面必须改成 moved，忽略了“客观真理在名词性从句中永远保持一般现在时”这一重要规则。',
    core_understanding:
      '形式主语 that 从句的三大家族一次记牢：① 形容词家族（It is clear / amazing / strange that...）；② 名词短语家族（It is a pity / a fact / an honour / no wonder that...）；③ 被动报道家族（It is said / reported / believed / known that...）。',
    extension_tip:
      '家长追问：C 项里的“it is no wonder that...”在日常口语里常常省略前面的三个词，直接怎么说？（答：口语中常省略 It is 和 that，直接说 No wonder your spoken English has improved so much! 但在正式书面句法分析中它的完整原型就是形式主语句型。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'A invalid (*This instead of formal subject It); B valid (It is reported that...); C valid (it is no wonder that...); D valid (past main clause It was clear + eternal scientific truth in present simple moves)',
    },
    verify: V,
  },
  {
    id: 'q.eng.it-that-subject-clauses.5',
    topic_id: 'eng.it-that-subject-clauses',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '运用“It is + 过去分词 + that 从句”被动报道结构完成同义句转换（填入四个英文单词）：People say that tea was first discovered by Shen Nong thousands of years ago. = ______ ______ ______ ______ tea was first discovered by Shen Nong thousands of years ago.',
    accepted_answers: ['It is said that'],
    case_sensitive: false,
    placeholder: '输入四个英文单词，如 It is known that',
    misconception_hint:
      '原句主句是一般现在时“People say that...（人们说/据说……）”，转换成形式主语被动报道句时，say 的过去分词怎么拼写？别漏掉后面的连词 that！',
    solving_tip:
      '把主动报道“People say that...”转换成客观被动报道“据说……”：句首放形式主语 It，谓语变为一般现在时被动语态 is + 过去分词，再接连词 that！',
    explanation:
      '① 对比主动与被动报道结构：原句“People say + that 宾语从句”中泛指主语 People 表达“人们说”；将其变为被动语态时，原宾语从句晋升为主语从句并后置，句首用形式主语 It 占位。\n② 核对主句时态与过去分词：原句谓语 say 为一般现在时，形式主语 It 为第三人称单数，因此被动谓语用 is + say 的过去分词 said（注意拼写是 s-a-i-d，不是 *sayed）。\n③ 衔接主语从句引导词：过去分词 said 之后必须保留连词 that 来引导后面的完整陈述句 tea was first discovered...。\n④ 代入通读：It is said that tea was first discovered by Shen Nong thousands of years ago.（据说茶是几千年前由神农首次发现的。）句意与原句完全等价，故填 It is said that。',
    pitfall_summary:
      '常见失误有两种：一是受原句从句里过去时 was discovered 的干扰，把主句“据说（现在人们普遍这么说）”也误写成了过去时 It was said that；二是漏写了第四个词 that。',
    core_understanding:
      '四组高频客观报道句型转换完全同构：People say that... = It is said that...（据说）；People believe that... = It is believed that...（人们相信）；People report that... = It is reported that...（据报道）；We all know that... = It is well known that...（众所周知）。',
    extension_tip:
      '家长追问：如果原句是“People say that the old man loves green tea.”，除了改成 It is said that the old man loves green tea. 之外，还能把 the old man 提到句首怎么改写？（答：The old man is said to love green tea.，即 Sb. is said to do sth. 句型。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'active reporting "People say that..." transforms into passive formal-subject reporting "It is said that..." (present simple passive + conjunction that)',
    },
    verify: V,
  },
  {
    id: 'q.eng.it-that-subject-clauses.6',
    topic_id: 'eng.it-that-subject-clauses',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】判断下面这句话的语法是否正确：“It is a well-known fact that giant pandas mainly live on fresh bamboo.”',
    correct_boolean: true,
    misconception_hint:
      '逐层检查：① 句首是否用了形式主语 It？② 名词短语 a well-known fact 能否作表语引出后置的 that 主语从句？③ 从句内部的主谓一致与客观习性时态是否准确？',
    solving_tip:
      '按“形式主语 It → 名词表语 a well-known fact → 引导词 that → 完整陈述句主谓结构”四步逐一核验，看有无任何代词、连词或词形破绽！',
    explanation:
      '① 检查形式主语与表语结构：句首使用唯一合法的形式主语 It，系动词 is 后接名词短语 a well-known fact（一个众所周知的事实）作表语，属于标准的“It is + a fact / a pity / an honour / no wonder + that 从句”模型。\n② 检查引导词选用：“大熊猫主要以新鲜竹子为食”是确定的客观事实，且从句主语（giant pandas）、谓语（live on）、宾语（fresh bamboo）成分齐全，使用从属连词 that 引导完全准确。\n③ 检查从句内部语序与时态：从句采用陈述语序，描述动物普遍生活习性使用一般现在时，复数主语 giant pandas 搭配动词原形 live，主谓完全一致。\n④ 结论判定：全句结构规范、语义地道，故判断为“正确（true）”。',
    pitfall_summary:
      '有些同学只见过“It is + 形容词 + that...”，看到中间变成了带冠词的名词短语“a well-known fact”就误判为错句或误以为是定语从句而想改成 which，其实“It is a fact that...”是极其地道的形式主语从句（若把 that 换成 which 则后面缺成分不通）。',
    core_understanding:
      '分辨“It is a fact that + 完整句（形式主语从句）”与定语从句的窍门：看 that 后面缺不缺主语或宾语——“giant pandas mainly live on fresh bamboo”自己就能独立成句、什么都不缺，说明 that 不充当成分，引导的是真正的主语从句！',
    extension_tip:
      '家长追问：如果把“a well-known fact”换成被动报道分词 well known（去掉冠词 a 和名词 fact），这句话该怎么说？（答：It is well known that giant pandas mainly live on fresh bamboo. 两种写法在九年级书面表达中都是非常亮眼的句式！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'grammatical noun-predicative formal-subject clause: It (formal subject) + is a well-known fact + that + complete present-simple factual clause -> true',
    },
    verify: V,
  },
  {
    id: 'q.eng.it-that-subject-clauses.7',
    topic_id: 'eng.it-that-subject-clauses',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '连词成句：将下列打乱的词块按“形式主语 It + 名词表语 + that 主语从句”的正确语序排列，表达“真遗憾昨天因为大雨我们没能去参观植物园”：',
    items: [
      { id: 'c1', label: "we couldn't visit the botanical garden" },
      { id: 'c2', label: 'because of the heavy rain yesterday.' },
      { id: 'c3', label: 'that' },
      { id: 'c4', label: 'It was a pity' },
    ],
    correct_order: ['c4', 'c3', 'c1', 'c2'],
    misconception_hint:
      '先立好句首形式主语主干“It was a pity”，紧接从句引导词“that”，再放从句的“主谓宾核心”，最后放带句号的“原因与时间状语”！',
    solving_tip:
      '认准大写开头的“It was a pity”排第一，句末带句号的“because of... yesterday.”排最后，中间用引导词 that 引出主语从句的主谓宾！',
    explanation:
      '① 确定形式主语开头：c4（It was a pity）以大写首字母开头，搭建好“形式主语 It + 系动词过去式 was + 名词表语 a pity”的主句框架，排第 1 位。\n② 放置主语从句引导词：在表语 a pity 之后必须先用从属连词 that 引出真正的主语从句，故 c3（that）排第 2 位。\n③ 衔接从句主谓宾核心：that 后面紧跟陈述语序的从句主干“我们没能参观植物园”，故 c1（we couldn\'t visit the botanical garden）排第 3 位。\n④ 原因与时间状语收尾：c2（because of the heavy rain yesterday.）作原因及时间状语修饰 couldn\'t visit 且带有句末句号，排第 4 位。完整句子为：It was a pity that we couldn\'t visit the botanical garden because of the heavy rain yesterday.',
    pitfall_summary:
      '排序时切忌漏掉或放错 c3（that）的位置——不能把 that 塞到 because of 前面，因为 that 的职责是站在主句表语 a pity 和从句主语 we 之间当连接桥梁。',
    core_understanding:
      '牢记形式主语从句的四段式拼装顺序：“It is/was + 表语（adj. / a pity / reported） → 引导词 that / whether → 从句主语 + 谓语 + 宾语 → 从句状语。”',
    extension_tip:
      '家长追问：在这个句子里，为什么最后用的是介词短语 because of the heavy rain 而不是连词 because？（答：因为 the heavy rain 只是名词短语，不是含谓语动词的句子；如果改成句子就要说 because it rained heavily yesterday！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'unique valid formal-subject clause order: It was a pity (c4) + that (c3) + we couldn\'t visit the botanical garden (c1) + because of the heavy rain yesterday. (c2)',
    },
    verify: V,
  },
  {
    id: 'q.eng.it-that-subject-clauses.8',
    topic_id: 'eng.it-that-subject-clauses',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '九年级 It 形式主语句型全景辨析配对：请根据每句的表语含义与后半句语法结构，为左侧 4 个句子匹配唯一正确的填空项（右侧含 1 个典型干扰项）：',
    left_items: [
      {
        id: 'l1',
        label: 'It is obvious ______ regular sleep helps teenagers stay focused in class.',
      },
      {
        id: 'l2',
        label: 'It is important for every citizen ______ wild animals and wetland forests.',
      },
      {
        id: 'l3',
        label: 'It is still a question ______ the outdoor sports meeting will be held on Friday.',
      },
      {
        id: 'l4',
        label:
          'It is widely ______ that the ancient stone bridge was built over six hundred years ago.',
      },
    ],
    right_options: [
      { id: 'r1', label: 'whether' },
      { id: 'r2', label: 'what' },
      { id: 'r3', label: 'that' },
      { id: 'r4', label: 'believed' },
      { id: 'r5', label: 'to protect' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r5' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint:
      '避开干扰项 what（当后置从句主谓宾成分完整时绝不能填 what）！再分别识别“确定事实从句（that）”“存疑从句（whether）”“for sb. 后的不定式（to do）”以及“被动报道过去分词”！',
    solving_tip:
      'l1 与 l3 后面都是完整句子，靠表语 obvious（明显确定）与 a question（存疑未知）分清 that 和 whether；l2 有 for every citizen 找不定式；l4 有 is widely... that 找过去分词！',
    explanation:
      '① 配对第 1 句（l1 → r3）：表语 obvious（显而易见的）表达确定判断，空格后“regular sleep helps teenagers...”主谓宾成分完整，填无词义的从属连词 that（不能选必须在从句中充当主/宾/表成分的干扰项 r2 what）。\n② 配对第 2 句（l2 → r5）：句中出现了介词结构 for every citizen，后面没有从句谓语，属于“It is + adj. + for sb. + to do sth.”不定式形式主语句型，填不定式 to protect。\n③ 配对第 3 句（l3 → r1）：表语 still a question（仍是个疑问/未知数）表明事情悬而未决，后置主语从句需表达“运动会周五是否举行”，填连词 whether。\n④ 配对第 4 句（l4 → r4）：主句框架为“It is widely + ___ + that 从句”，属于被动报道类形式主语句型（人们普遍认为/相信……），系动词 is 后填过去分词 believed。',
    pitfall_summary:
      '最经典的干扰陷阱就是把 r2（what）填进 l1 或 l3：很多同学按中文把 what 当成“……的事情”，却忘了在英语名词性从句里，只要从句不缺主语、宾语或表语，就绝不能用 what，只能用 that 或 whether！',
    core_understanding:
      '四句话把九上 Unit 2 的所有分支聚齐了：完整确定分句配 that、完整存疑分句配 whether、for/of sb. 后配 to do、It is + 过去分词 + that 表客观报道。',
    extension_tip:
      '家长追问：什么情况下形式主语句子里才能用到干扰项 what 呢？如果说“令人惊叹的是他自己造了一台小机器人”，不想用 that，用 What 开头该怎么说？（答：不用形式主语 It，直接把主语从句放句首：What amazes us is that he built a small robot by himself! 这里 What 在从句里充当了 amazes 的主语。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'l1 (obvious + complete clause) -> r3 that; l2 (important for sb + infinitive) -> r5 to protect; l3 (still a question + uncertainty clause) -> r1 whether; l4 (It is widely ___ that...) -> r4 believed (r2 what is distractor)',
    },
    verify: V,
  },
  {
    id: 'q.eng.it-that-subject-clauses.9',
    topic_id: 'eng.it-that-subject-clauses',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】小陈在用九年级形式主语主语从句翻译“真令人惊叹，这位十岁的小女孩竟然自己修好了那台坏收音机”时写下了以下 4 步推导，请找出他**最早出错**的一步并选出正确的修改方案：',
    steps: [
      {
        id: 's1',
        label:
          '第 1 步（选定全句时态）：修好收音机是已经发生的过去具体事件，主句与从句均围绕过去语境使用一般过去时。',
      },
      {
        id: 's2',
        label:
          '第 2 步（搭建形式主语主句）：将“真令人惊叹”放在句首，用指示代词充当形式主语占位，写出 That was amazing...。',
      },
      {
        id: 's3',
        label:
          '第 3 步（选定从句引导词）：因为“小女孩修好收音机”是确定发生的事实且从句成分齐全，选用连词 that 引导后置的主语从句。',
      },
      {
        id: 's4',
        label:
          '第 4 步（写出陈述语序从句）：按“主语 + 谓语 + 宾语”陈述语序写出 the ten-year-old girl repaired the broken radio by herself.。',
      },
    ],
    error_step_id: 's2',
    correction_options: [
      {
        key: 'A',
        label: '把第 2 步改为：换用近指代词 This 充当形式主语，写成 This was amazing...。',
        misconception:
          '指示代词 This 与 That 都不能在主语从句后置结构中充当形式主语，英语中唯一合法的形式主语占位词是 It。',
      },
      {
        key: 'B',
        label: '把第 2 步改为：必须使用唯一合法的形式主语代词 It 占位，写成 It was amazing...。',
      },
      {
        key: 'C',
        label:
          '把第 2 步改为：换用 It 作主语，但把形容词改成 -ed 形式，写成 It was amazed...。',
        misconception:
          '形式主语 It 指代后面“小女孩自己修好收音机这件事”，评价事物令人惊叹必须用 -ing 形容词 amazing，不能用描述人心理感受的 amazed。',
      },
      {
        key: 'D',
        label:
          '把第 2、3 步合并改为：It was amazing for the ten-year-old girl that repaired the broken radio by herself.',
        misconception:
          '把“It was adj. for sb. to do”与“It was adj. that 从句”两种结构错误拼凑在一起，导致连词 that 后面缺少从句主语。',
      },
    ],
    correct_option: 'B',
    misconception_hint:
      '仔细检查第 2 步句首用来占位的代词“That”：当句子后面拖着一个完整的 that 主语从句时，句首的形式主语能不能用 That 或 This？',
    solving_tip:
      '逐一对照形式主语四步法：第 1 步定过去时合理；一读到第 2 步“用指示代词充当形式主语写出 That was amazing...”，立刻抓出最典型的中式代词偷换错误！',
    explanation:
      '① 核查第 1 步（正确）：描述过去某次具体事件及其在当时引起的惊叹，主句与从句统一采用一般过去时合理自然。\n② 定位最早出错步骤（s2）：第 2 步将句首形式主语写成了指示代词 That（*That was amazing that...）。在英语语法中，无论后置的真正主语是不定式还是主语从句，句首充当形式主语的占位词只能是人称代词 It，绝不能用指示代词 This 或 That。\n③ 核查第 3、4 步与备选改法：第 3 步选连词 that、第 4 步用陈述语序写出完整从句均正确；修改方案中，A 项错换 This，C 项错用形容人感受的 amazed，D 项杂糅了 for sb. 与 that 从句，唯有 B 项准确改为 It was amazing...，合起来即 It was amazing that the ten-year-old girl repaired the broken radio by herself.。\n④ 结论确认：最早出错步骤为 s2，正确修改方案为 B。',
    pitfall_summary:
      '如果把这句话拆成两句独立的话，先说“The ten-year-old girl repaired the broken radio.”，第二句单独感叹“That was amazing!（那真令人惊叹！）”是完全正确的；但只要合并成带主语从句的一句话，句首就必须把 That 换成形式主语 It！',
    core_understanding:
      '透彻区分指示代词 That 与形式主语 It：That 回指“前面上一句已经说完的事”，后面不再跟主语从句；It 预告“同一句话后面紧跟着的 to do 或 that 从句”。',
    extension_tip:
      '家长追问：如果不用 that 主语从句，改用同单元另一个句型“It was amazing of / for sb. to do”来表达这句话，介词该选 of 还是 for？（答：选 of！这里 amazing 是在称赞小女孩本人了不起，属于评价人的用法，可说 It was amazing of the ten-year-old girl to repair the broken radio by herself.；但教材最标准地道的表达仍是 It was amazing that... 主语从句！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        's1 valid; s2 is first error (using demonstrative "*That" instead of formal subject "It" before a postposed that-clause); B correctly replaces it with "It was amazing..."',
    },
    verify: V,
  },

  // ===========================================================================
  // Topic 3: eng.sentence-types-synthesis (q.1 .. q.9)
  // Types used (7 distinct): choice (2), fill_blank (2), multi_choice (1),
  // true_false (1), step_order (1), match_pairs (1), error_spot (1)
  // ===========================================================================
  {
    id: 'q.eng.sentence-types-synthesis.1',
    topic_id: 'eng.sentence-types-synthesis',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '按照英语句法结构（简单句、并列句、复合句）对下列三句话依次分类，完全正确的一项是：① My parents and I swept the floor and hung red lanterns before the Spring Festival. ② Hurry up, or we will miss the opening show of the lantern fair. ③ There is a famous folk story about a brave hero called Houyi.',
    options: [
      {
        key: 'A',
        label: '并列句；并列句；复合句',
        misconception:
          '第①句虽然有两个 and，但只是连接并列主语和并列谓语，并未形成两套独立主谓分句，仍是简单句；第③句 called Houyi 是过去分词短语而非定语从句，也是简单句。',
      },
      {
        key: 'B',
        label: '简单句；复合句；简单句',
        misconception:
          '误把第②句“祈使句, or + 将来时陈述句”判成了复合句；or（否则）是并列连词而非从属连词，它连接两个独立分句构成的是并列句。',
      },
      {
        key: 'C',
        label: '简单句；并列句；简单句',
      },
      {
        key: 'D',
        label: '并列句；复合句；复合句',
        misconception:
          '把含并列成分和过去分词后置定语的简单句误判为并列句与复合句，同时混淆了并列连词 or 与从属连词 if/unless 的句法分类。',
      },
    ],
    correct_option: 'C',
    solving_tip:
      '不要被连词和长修饰语迷惑，逐句数“独立的主谓分句有几套”：① 看第二个动词前有没有独立新主语；② 看 or 的词性；③ 看 called 是从句谓语还是非谓语分词！',
    explanation:
      '① 判定第①句（简单句）：句中虽然出现了两个并列连词 and，但第一个连接并列主语“My parents and I”，第二个连接并列谓语“swept... and hung...”，全句共用同一套“主语群 + 谓语群”框架，没有拆分成两个各自带主谓的分句，按照九下教材语法附录定义属于简单句（排除 A、D）。\n② 判定第②句（并列句）：前半句 Hurry up 是省略了主语 you 的祈使分句，后半句 we will miss... 是完整陈述分句，中间由并列连词 or（表“否则”）平等连接，属于典型的并列句（排除 B）。\n③ 判定第③句（简单句）：全句唯一的限定谓语结构是 There is a famous folk story...；句末的 called Houyi 是过去分词短语作后置定语修饰 hero（不是 who was called Houyi 定语从句），全句只有一套主谓结构，仍为简单句。\n④ 核对三句分类：依次为“简单句；并列句；简单句”，故选 C。',
    pitfall_summary:
      '九年级下册语篇句子分类最常见的两处误判就在第①句和第③句：一看到 and 就以为是并列句，一看到“……被称为后羿的英雄”就以为是定语从句复合句，忘了先检查“有没有第二套独立的主语 + 限定谓语动词”。',
    core_understanding:
      '判定简单句的核心标尺：“不管主语并列几个、谓语动作并列几个、分词不定式拖得多长，只要全句只有一套‘主语—限定谓语’骨架，它就是纯粹的简单句！”',
    extension_tip:
      '家长追问：怎样在尽量少改词的前提下，把第③句里的“a brave hero called Houyi”变成一个真正的复合句？（答：在 called 前面补上关系代词和系动词，改成 a brave hero who was called Houyi，有了从句主语 who 和限定谓语 was called，整句就变成含定语从句的主从复合句了！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '1: compound subject + compound predicate = 1 clause framework (simple); 2: imperative + coordinating conjunction "or" + independent clause (compound); 3: There is... + past participle phrase "called Houyi" (simple)',
    },
    verify: V,
  },
  {
    id: 'q.eng.sentence-types-synthesis.2',
    topic_id: 'eng.sentence-types-synthesis',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '将下面的“祈使句 + or + 将来时”并列句改写为同义的 If 条件状语复合句（填入三个英文单词，否定助动词用缩写形式）：Wear a warm coat, or you will catch a cold in the night wind. = ______ ______ ______ wear a warm coat, you will catch a cold in the night wind.',
    accepted_answers: ["If you don't", 'If you do not'],
    case_sensitive: false,
    placeholder: "输入三个英文单词，如 If you don't",
    misconception_hint:
      '原句“穿上暖和外套，否则（or）你会感冒”中，or 相当于“如果不……就会……”，改写为 If 条件从句时必须用肯定还是口吻相反的否定条件？注意条件状语从句主将从现！',
    solving_tip:
      '认准并列连词“or（否则，要不然）”背后的反面假设逻辑：“做某事，否则会……”等价于“如果你不做某事，就会……”，再套“主将从现”写出一般现在时否定！',
    explanation:
      '① 理清句式转换逻辑：原句是由并列连词 or 连接的并列句——“穿上暖和的外套，否则你在夜风里会感冒。”其中“or（否则）”引出的是不听从祈使句建议所产生的不良后果。\n② 转换为 If 条件状语从句：“穿上外套，否则会感冒”在语义上完全等价于“如果你不穿暖和的外套，你就会感冒”；祈使句隐含的听话对象是第二人称 you。\n③ 核对“主将从现”时态与词形：主句为一般将来时 you will catch...，由从属连词 If 引导的条件状语从句必须使用一般现在时表将来；主语 you 后接实义动词原形 wear，否定形式借助助动词缩写为 don\'t，合起来即 If you don\'t。\n④ 代入复核：If you don\'t wear a warm coat, you will catch a cold in the night wind. 句意与原并列句严丝合缝，且成功由并列句转换为复合句。',
    pitfall_summary:
      '两大高频失误：① 没注意原句连接词是表反面警告的 or 而不是表正面顺承的 and，漏掉否定词误填成 If you wear...（变成“如果你穿暖外套就会感冒”，逻辑全反了）；② 忘了主将从现误写成 *If you won\'t wear。',
    core_understanding:
      '并列句转条件复合句正反口诀：“祈使句配 and（那么），转成肯定 If you do...；祈使句配 or（否则），转成否定 If you don\'t do...（或肯定形式的 Unless you do...）！”',
    extension_tip:
      '家长追问：如果只给两个空格“______ ______ wear a warm coat, you will catch a cold...”，要求用一个“除非/如果不”连词改写，该填哪两个词？（答：填 Unless you！因为 Unless 本身就等于 If...not，后面跟肯定谓语 wear 即可。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'compound "Imperative, or + you will..." transforms to negative conditional complex sentence "If you don\'t + base verb, you will..." (present simple in if-clause)',
    },
    verify: V,
  },
  {
    id: 'q.eng.sentence-types-synthesis.3',
    topic_id: 'eng.sentence-types-synthesis',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '在英语书面表达中，分句之间的连接必须严格遵守连词与标点规则。下列四个句子中，句法结构**完全正确**的一项是：',
    options: [
      {
        key: 'A',
        label:
          'The sweet zongzi smelled really good, so every guest at the table asked for a second one.',
      },
      {
        key: 'B',
        label:
          'Although the Mid-Autumn moon hid behind thin clouds, but we still enjoyed sharing mooncakes in the yard.',
        misconception:
          '犯了中式“虽然……但是……”双连词叠用错误：从属连词 Although 与并列连词 but 不能在同一对主从分句中同时出现。',
      },
      {
        key: 'C',
        label:
          "The folk museum closed at five o'clock, we had to visit the paper-cutting show the next morning.",
        misconception:
          '犯了“无连词逗号粘连（Comma splice）”病句：两个各自独立完整的主谓分句不能只靠一个逗号相连，必须在逗号后加 so 或在句首加 Because。',
      },
      {
        key: 'D',
        label:
          'Chinese clay art requires great patience, however, many students in our club have fallen in love with it.',
        misconception:
          'however（然而）是连接副词而非并列连词，不能仅用逗号连接两个独立主谓分句；其前须改用句号或分号，或把 however 换成并列连词 but。',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '用“N 套主谓配 N - 1 个真连词”标尺逐项扫描：2 套主谓配 2 个连词（双连词）错！配 0 个真连词（光有逗号或副词 however）也错！配 1 个真连词才对！',
    explanation:
      '① 检验 A 项（正确）：前半句 The sweet zongzi smelled really good 与后半句 every guest... asked for a second one 是两套独立完整的主谓分句，中间用逗号加 1 个并列连词 so（表示因果顺承）连接，构成规范地道的并列句。\n② 检验 B 项（错误）：两套主谓分句却同时出现了从属连词 Although 和并列连词 but，违反了“2 套分句只能有 1 个连接词”的句法原则，须删去 but 或删去 Although。\n③ 检验 C 项（错误）：两套独立主谓分句（The folk museum closed... 与 we had to visit...）中间只有一个逗号而没有任何连词，构成典型的英语逗号粘连病句（Comma splice）。\n④ 检验 D 项（错误）：很多学生误以为 however 等同于 but，实际上 however 是副词而非连词，没有连接两个分句的语法功能；正确标点应为“...patience; however, many students...”或改为“, but many students...”。综上，故选 A。',
    pitfall_summary:
      'C 项和 D 项是初中生英语作文扣分最多却最难自查的“隐形病句”：汉语里两个短句中间打个逗号非常自然，加个“然而”也能直接用逗号连下去，但在英语里只要两边都是独立句子，逗号后面没有 and / but / or / so（或前面没有从属连词），语法上就立刻判错！',
    core_understanding:
      '记住英语分句衔接的“桥梁公式”：两座独立主谓岛屿之间，要么架一座连词桥（and/but/or/so 或 although/because/when...），要么直接用句号“.”或分号“;”断开；单靠一枚小逗号（哪怕加上副词 however / luckily）撑不起两套主谓！',
    extension_tip:
      '家长追问：如果保留 C 项里原来的两个分句不动，你能想到哪三种不同的加词或改标点方法把它救活？（答：① 变并列句：在逗号后加 so；② 变复合句：在句首加 Because 或 Since；③ 变两个简单句：把中间的逗号直接改成句号并把 we 大写为 We！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'A valid compound sentence joined by ", so"; B invalid (*Although...but double conjunction); C invalid (comma splice with 0 conjunctions); D invalid (conjunctive adverb "however" used as comma splice)',
    },
    verify: V,
  },
  {
    id: 'q.eng.sentence-types-synthesis.4',
    topic_id: 'eng.sentence-types-synthesis',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '真实英语语篇中常有省略了引导词或后置了从句的句子。下列四个句子中，属于**主从复合句（Complex sentence）**的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label:
          'During the Double Ninth Festival, people often climb hills and visit elders they respect and love.',
      },
      {
        key: 'B',
        label:
          'Both the local hosts and the foreign guests made dumplings and sang folk songs on New Year\'s Eve.',
        misconception:
          '句中虽然含有并列主语（Both...and...）和并列谓语（made...and sang...），但全句只共用一套主谓结构、不含任何从句，属于简单句。',
      },
      {
        key: 'C',
        label:
          'I believe the dragon boat race on the river tomorrow will attract thousands of cheering visitors.',
      },
      {
        key: 'D',
        label:
          'It is widely believed that pasting red couplets on doors brings good fortune to the family.',
      },
    ],
    correct_options: ['A', 'C', 'D'],
    misconception_hint:
      '别只找显眼的 when / because / who！仔细拆解每句话有几套“主语 + 限定谓语”：① 名词 elders 后面跟着的“they respect and love”是什么从句？② 动词 believe 后面省略了哪个词？③ It is widely believed that... 含什么从句？',
    solving_tip:
      '圈出每句里所有的“主语 + 带时态谓语”组合：只要一套主谓充当了另一套主谓的定语、宾语或真正主语（哪怕省略了 that/whom），就是不折不扣的复合句！',
    explanation:
      '① 诊断 A 项（复合句）：主句具有一套主语与并列谓语“people often climb hills and visit elders”；而在宾语名词 elders 后面紧跟着第二套主谓“they respect and love”，这是省略了宾格关系代词 that / whom 的限制性定语从句，修饰 elders，故全句为主从复合句。\n② 诊断 B 项（简单句，不选）：Both...and... 连接并列主语，made...and sang... 连接并列谓语，全句没有任何依附从句，仅有一套主谓宾框架，属于简单句。\n③ 诊断 C 项（复合句）：第一套主谓是主句“I believe”，紧跟在及物动词 believe 后面的“the dragon boat race... will attract...”是第二套完整主谓，属于省略了连词 that 的宾语从句，故全句为主从复合句。\n④ 诊断 D 项（复合句）：句首 It 为形式主语，主句谓语是 is widely believed，后面 that 引导的“pasting red couplets... brings...”是真正的主语从句（动名词短语 pasting red couplets 作从句主语，brings 作从句谓语），故全句同样为主从复合句。综上，正确选项为 A、C、D。',
    pitfall_summary:
      '在九年级下册课本《Let\'s Celebrate!》统计语篇句子类型的练习中，A 项和 C 项是学生最容易漏数的“隐形复合句”——因为没看见印出来的 that 或 who，就误把它们算进了简单句里。',
    core_understanding:
      '揪出“隐形复合句”的两大雷达信号：①“人/物名词 + 代词/名词 + 及物动词（缺宾语）”（如 elders [that] they respect → 隐形定语从句）；②“think / believe / hope / say + 完整新主谓”（如 I believe [that] the race will... → 隐形宾语从句）。',
    extension_tip:
      '家长追问：A 项里的“people often climb hills and visit elders”如果去掉末尾的“they respect and love”，剩下的句子是什么句型？（答：去掉定语从句后，只剩主语 people 和并列谓语 climb... and visit...，就变回纯粹的简单句了！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'A complex (omitted relative pronoun "[that/whom] they respect and love"); B simple (compound subject + compound predicate); C complex (omitted "[that]" object clause after believe); D complex (formal subject It + that subject clause)',
    },
    verify: V,
  },
  {
    id: 'q.eng.sentence-types-synthesis.5',
    topic_id: 'eng.sentence-types-synthesis',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '根据前后分句的顺承条件与结果关系，在逗号后填入唯一恰当的并列连词（从 and / but / or / so 中选一词填入）：Follow the recipe step by step, ______ you will make delicious sweet dumplings on your first try.',
    accepted_answers: ['and'],
    case_sensitive: false,
    placeholder: '输入一个并列连词',
    misconception_hint:
      '前半句是祈使句“按食谱一步一步做”，后半句是理想的好结果“你第一次尝试就能做出美味的汤圆”——在“祈使句, ___ + 主语 + will...”固定并列句型中，顺承好结果用哪个词，反面警告“否则”才用 or？',
    solving_tip:
      '识别经典并列句结构“祈使句, ___ + you will...”：看看后半句“做出美味汤圆”是听话照做后的【正面奖励】还是不听话的【反面后果】！',
    explanation:
      '① 识别句型框架：前半句 Follow the recipe step by step 是动词原形开头的祈使句，后半句 you will make... 是一般将来时陈述句，属于高频“祈使句 + 并列连词 + 陈述句（will）”并列句模型。\n② 判断前后逻辑方向：按照食谱一步一步操作，自然会带来“第一次尝试就成功做出美味汤圆”的积极正面结果（相当于 If you follow the recipe step by step, you will make...）。\n③ 筛选唯一并列连词：在此结构中，表示“那么（顺承产生好结果）”固定使用并列连词 and；or 表示“否则（引出坏结果）”，but 表转折，而英语中“祈使句 + 将来时”固定搭配不用 so。\n④ 代入验证：Follow the recipe step by step, and you will make delicious sweet dumplings on your first try. 结构与语意准确地道，故填 and。',
    pitfall_summary:
      '不少同学受中文“按食谱一步步做，【所以】你就能做好”影响而误填 so；要特别记住在英语“祈使句, ___ + sb. will...”这一固定句式里，正面结果一律用 and（译为“那么就会……”），反面结果一律用 or（译为“否则就会……”）。',
    core_understanding:
      '一对孪生并列句对比记牢：① Work hard, and you will succeed.（努力，那么你就会成功 = If you work hard...）；② Work hard, or you will fail.（努力，否则你就会失败 = If you don\'t work hard...）。',
    extension_tip:
      '家长追问：如果把后半句改成反面结果“you may burn the sweet dumplings（你可能会把汤圆煮糊）”，前面祈使句是“Keep watching the pot（一直看着锅）”，这时逗号后面该换成哪个连词？（答：引出不照做的坏结果“否则”，就要换成并列连词 or！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'fixed compound pattern "Imperative, and + subject + will..." for positive consequent outcome (contrasted with "or" for negative warning)',
    },
    verify: V,
  },
  {
    id: 'q.eng.sentence-types-synthesis.6',
    topic_id: 'eng.sentence-types-synthesis',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】判断下面这项语法结构分析是否正确：“句子‘The performers wore colorful costumes and danced happily in the parade.’中含有两个过去式谓语动词 wore 和 danced 以及连词 and，因此它是一个并列句（Compound sentence）。”',
    correct_boolean: false,
    misconception_hint:
      '仔细查看连词 and 后面：danced happily 前面有没有出现第二个独立的主语？“主语 + 谓语 1 + and + 谓语 2”算并列句还是含并列谓语的简单句？',
    solving_tip:
      '回想人教版九年级下册语法附录关于简单句的特别提醒：抓连词 and 两边连接的是“两个完整独立的句子”还是“同一个主语发出的两个并列动作”！',
    explanation:
      '① 拆解原句成分：句首 The performers 是全句唯一的主语；后面 wore colorful costumes（穿着鲜艳服装）与 danced happily in the parade（在巡游队伍中欢快起舞）是由 and 连接的两个并列谓语短语，共同归属于同一个主语 The performers。\n② 对照并列句与简单句定义：并列句（Compound sentence）必须由并列连词把**两个或两个以上各自具备独立主谓结构的简单句**连接起来（例如 The performers wore colorful costumes, and they danced happily...）；而只有一套“主语 + 并列谓语”结构的句子，在句法分类上依然属于**简单句（Simple sentence）**。\n③ 结论判定：题干分析误将“含并列谓语的简单句”当成了“并列句”，故判断为“错误（false）”。',
    pitfall_summary:
      '这是整个句子类型辨析专题里出错率最高的概念点：很多同学只要数出两个动词加一个 and/or 就直接贴上“并列句”标签，忘了看第二个动词前面有没有它自己的独立主语。',
    core_understanding:
      '一字之差改变句子类型：① The performers wore costumes and danced.（无第二个主语 → 含并列谓语的简单句）；② The performers wore costumes, and they danced.（补出第二个主语 they，形成两套独立主谓 → 并列句）！',
    extension_tip:
      '家长追问：那如果一句话有两个主语、一个谓语，比如“Tom and Jerry ran across the room.”，它是简单句还是并列句？（答：同样是简单句！这是“并列主语 + 单一谓语”，依然只有一套主谓骨架。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'one shared subject ("The performers") with a compound predicate ("wore... and danced...") forms only one clause framework -> Simple sentence, NOT a Compound sentence -> false',
    },
    verify: V,
  },
  {
    id: 'q.eng.sentence-types-synthesis.7',
    topic_id: 'eng.sentence-types-synthesis',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '连词成句：将下列打乱的词块排成一句结构规范的主从复合句（注意避免双连词错误），表达“尽管制作花灯花费了不少时间，全家人还是非常享受一起动手制作的过程”：',
    items: [
      { id: 'c1', label: 'the whole family' },
      { id: 'c2', label: 'making lanterns together.' },
      { id: 'c3', label: 'Although it took a lot of time,' },
      { id: 'c4', label: 'really enjoyed' },
    ],
    correct_order: ['c3', 'c1', 'c4', 'c2'],
    misconception_hint:
      '先放带大写首字母与逗号的“Although 让步状语从句”，主句开头绝不加 but，直接按“主句主语 → 副词+谓语动词（enjoyed）→ 动名词宾语（making...）”排列！',
    solving_tip:
      '抓住首尾两个路标：大写带逗号的“Although it took a lot of time,”必排第 1，带句号的动名词短语“making lanterns together.”因作 enjoyed 的宾语必排第 4，中间排好主句的主语和谓语！',
    explanation:
      '① 安放句首让步状语从句：c3（Although it took a lot of time,）以大写首字母开头并以逗号收束，构成复合句的从属部分，排第 1 位。\n② 衔接无 but 的独立主句主语：前面用了从属连词 Although，主句前不能加 but，直接放主句主语 c1（the whole family），排第 2 位。\n③ 衔接主句谓语动词：主语之后紧跟“程度副词 + 及物动词过去式”c4（really enjoyed），且 enjoy 后固定接 V-ing 动名词作宾语，排第 3 位。\n④ 动名词宾语收尾：c2（making lanterns together.）充当 enjoyed 的宾语并带有句末句号，排第 4 位。完整复合句为：Although it took a lot of time, the whole family really enjoyed making lanterns together.',
    pitfall_summary:
      '如果平时习惯了中式“虽然……但是……”，在自己写这句话时很容易在 the whole family 前面多塞一个 but；通过词块拼装可以清晰看到：从句带了连词 Although，主句就必须干干净净直接由主语开头。',
    core_understanding:
      '主从复合句的黄金比例：“一个从属连词管从句 + 一个不带并列连词的独立主句”——若从句在前，中间用逗号隔开（Although..., 主句.）；若主句在前，中间连逗号都不必加（主句 although...）。',
    extension_tip:
      '家长追问：如果你想不用 Although，把这句话改写成由 but 连接的“并列句”，该怎么改？（答：去掉句首的 Although，在两个分句中间加上逗号和 but 即可：It took a lot of time, but the whole family really enjoyed making lanterns together.！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'unique valid complex sentence order: Although it took a lot of time, (c3) + the whole family (c1) + really enjoyed (c4) + making lanterns together. (c2)',
    },
    verify: V,
  },
  {
    id: 'q.eng.sentence-types-synthesis.8',
    topic_id: 'eng.sentence-types-synthesis',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '语篇句子结构与病句全面诊断配对：请拆解左侧 4 个句子的主谓套数与连接方式，为每句匹配唯一准确的语法判定结论（右侧含 1 个概念错误干扰项）：',
    left_items: [
      {
        id: 'l1',
        label: 'Villagers hang mugwort leaves on doors and wear scented bags made by hand.',
      },
      {
        id: 'l2',
        label:
          'The dragon boat drum beat faster, and the rowers pulled their paddles with all their strength.',
      },
      {
        id: 'l3',
        label: 'Grandma hopes the dishes she cooked today will remind everyone of sweet memories.',
      },
      {
        id: 'l4',
        label:
          'Because the paper lantern was thin, so Leo held it carefully, however, the wind blew it out.',
      },
    ],
    right_options: [
      {
        id: 'r1',
        label: '主从复合句（同时嵌套省略 that 的宾语从句与省略关系代词的定语从句）',
      },
      {
        id: 'r2',
        label: '主从复合句（由并列连词 and 或连接副词 however 引导从属状语从句）',
      },
      {
        id: 'r3',
        label: '简单句（共用唯一主语，含并列谓语动词与过去分词短语后置定语）',
      },
      {
        id: 'r4',
        label: '结构病句（同时存在 because...so 双连词叠用与 however 逗号粘连）',
      },
      {
        id: 'r5',
        label: '并列句（由并列连词连接两个各自具备独立主谓结构的平等分句）',
      },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r5' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint:
      '先排除概念自相矛盾的干扰项 r2（并列连词和副词绝不可能引导从属状语从句）！再逐句数独立主谓套数，辨别简单句、并列句、双层隐省复合句与连词病句。',
    solving_tip:
      'l1 与 l2 都有 and，看 and 后面有没有独立新主语就能快速区分简单句与并列句；l3 无显性连词却有三套主谓；l4 一眼抓出 Because...so 和 , however, 双重病灶！',
    explanation:
      '① 配对第 1 句（l1 → r3）：主语只有 Villagers 一个，hang... and wear... 是并列谓语，句末 made by hand 是过去分词短语作后置定语修饰 bags，全句仅有一套主谓框架，属于简单句。\n② 配对第 2 句（l2 → r5）：and 前面有“The dragon boat drum（主语 1）+ beat（谓语 1）”，后面有“the rowers（主语 2）+ pulled（谓语 2）”，两套平等独立的简单句由并列连词连接，属于标准并列句。\n③ 配对第 3 句（l3 → r1）：主句是 Grandma hopes...，动词 hopes 后省略了引导宾语从句的 that（the dishes... will remind...），而在名词 the dishes 后又嵌套了省略关系代词 that/which 的定语从句 she cooked today，属于典型的多从句复合句。\n④ 配对第 4 句（l4 → r4）：前半部分同时用了 Because 与 so（双连词错误），后半部分仅用逗号加副词 however 连接新主谓分句（逗号粘连错误），属于典型结构病句（r2 混淆了并列连词/副词与从属连词的概念，为干扰项）。',
    pitfall_summary:
      '学生做阅读长难句分析时最怕遇到 l3 这种“一个连词都没印出来，却藏了三套主谓”的句子——只要把每套“谁 + 做了什么”圈出来（Grandma hopes / she cooked / the dishes will remind），主句、定语从句和宾语从句的层次就一目了然。',
    core_understanding:
      '这四句话就是初中英语句法总复习的四块基石：识破伪装成复合句的简单句（l1）、认清真并列句（l2）、拆解隐省引导词的复合句（l3）、在写作中清零双连词与逗号粘连（l4）。',
    extension_tip:
      '家长追问：请把 l3 里省略掉的两个引导词全部补回句子原位，应该补在哪里？（答：Grandma hopes [that] the dishes [that / which] she cooked today will remind everyone of sweet memories. 第一个 that 引导宾语从句，第二个 that/which 引导定语从句！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'l1 (1 subject + compound predicate + participle modifier) -> r3 simple; l2 (clause 1 + ", and" + clause 2) -> r5 compound; l3 (omitted-that object clause + omitted-that relative clause) -> r1 complex; l4 (*Because...so + *, however, comma splice) -> r4 ungrammatical (r2 is distractor)',
    },
    verify: V,
  },
  {
    id: 'q.eng.sentence-types-synthesis.9',
    topic_id: 'eng.sentence-types-synthesis',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】小航在写九年级英语传统节日习俗短文时，分 4 步将“因为灯会上的灯谜既有趣又有教育意义，所以许多游客停下来猜谜；然而有些谜语很难解开”组合成英文长句，请找出他**最早出现句法结构错误**的一步并选出正确的修改方案：',
    steps: [
      {
        id: 's1',
        label:
          '第 1 步（构建原因状语从句）：选用从属连词 Because 引导原因分句，写出 Because the lantern riddles at the fair were both fun and educational,。',
      },
      {
        id: 's2',
        label:
          '第 2 步（衔接主句结果分句）：顺着中文“因为……所以……”的习惯，在主句开头加上并列连词 so，写出 so many visitors stopped to guess them。',
      },
      {
        id: 's3',
        label:
          '第 3 步（规范连接副词转折）：在第二个独立意思前改用分号加连接副词 however 和逗号，写出 ; however, some of the riddles were quite hard to solve.。',
      },
      {
        id: 's4',
        label:
          '第 4 步（统合全文过去时态）：全文记叙去年元宵节逛灯会的经历，各分句谓语动词 were、stopped、were 统一采用一般过去时。',
      },
    ],
    error_step_id: 's2',
    correction_options: [
      {
        key: 'A',
        label:
          '把第 2 步改为：只删去第 1 步末尾的逗号，直接连写 so many visitors stopped to guess them 就不会冲突。',
        misconception:
          'Because 与 so 的语法冲突与中间有没有逗号无关：从属连词与并列连词在任何标点下都不能同时连接同一对因果分句。',
      },
      {
        key: 'B',
        label:
          '把第 2 步改为：把并列连词 so 换成副词 therefore，写成 Because..., therefore many visitors stopped to guess them。',
        misconception:
          '前面已经有了从属连词 Because 引导原因状语从句，主句前不需要再加表示“所以/因此”的冗余连接词。',
      },
      {
        key: 'C',
        label:
          '保留第 2 步的 so 不变，在它前面再加一个 and 写成 and so many visitors stopped to guess them。',
        misconception:
          '在 Because 引导的从句后面叠用 and so 依然破坏了“主从复合句必须拥有一个不带并列连词的独立主句”这一基本结构。',
      },
      {
        key: 'D',
        label:
          '把第 2 步改为：直接删去多余的并列连词 so，保留独立主句 many visitors stopped to guess them（或删去第 1 步的 Because 只保留第 2 步的 so 改写为并列句）。',
      },
    ],
    correct_option: 'D',
    misconception_hint:
      '注意看第 3 步的“; however,”使用了分号而不是逗号，这一步标点完全规范！请重点检查第 1 步的 Because 和第 2 步的 so 能不能同时留在句子里！',
    solving_tip:
      '逐一排查分句接口：第 1 步立下了从属连词 Because；第 2 步紧接着又上了并列连词 so（双连词冲突立即报警！）；第 3 步用分号配 however 恰恰是标准范例！',
    explanation:
      '① 核查第 1 步（正确）：用从属连词 Because 引导原因状语从句，内部“主系表（both...and...）”结构与过去时态完全规范。\n② 定位最早出错步骤（s2）：第 1 步已经使用了从属连词 Because，把第一个分句降格为依附性的状语从句，此时第 2 步必须直接写出独立主句；小航顺着中文母语习惯加上并列连词 so，造成了经典的“Because...so...”双连词叠用病句（两个分句都有了连词，全句反而失去了独立主句）。\n③ 核查第 3、4 步与修改方案：第 3 步在连接副词 however 前使用了分号“;”而非逗号，完全避开了逗号粘连错误，非常地道；第 4 步时态统一正确。四个修改选项中，A、B、C 均未能消除主从结构冲突，唯有 D 项“删去 so 保留复合句（或删去 Because 保留 so 并列句）”符合英语连词规范。\n④ 结论确认：最早出错步骤为 s2，正确修改方案为 D。',
    pitfall_summary:
      '有些同学看到第 3 步出现了 however 就条件反射以为第 3 步错了，没仔细看前面用的是分号“; however,”而不是逗号“, however,”——记住：逗号配 however 是粘连病句，分号（或句号）配 however 则是完全规范的标点用法！',
    core_understanding:
      '英语因果表达二选一法则：“选 Because 走主从复合句路线（Because A, B.）；选 so 走平等并列句路线（A, so B.）——两条路线绝不混搭！”',
    extension_tip:
      '家长追问：第 3 步里的“; however, some of the riddles were quite hard”如果不想用分号、只想用普通逗号连接，需要把 however 换成哪个三字母单词？（答：换成并列连词 but，写成 , but some of the riddles were quite hard to solve.！）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        's1 valid; s2 is first error (double conjunction "*Because..., so..."); s3 valid (semicolon "; however," properly joins independent clause); D fixes s2 by removing redundant "so"',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'english-mid79-freq-sent-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
