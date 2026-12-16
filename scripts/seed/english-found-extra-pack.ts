import type {
  Dependency,
  Question,
  Topic,
  VerifyMetadata,
} from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'confirmed',
  reviewer: 'RootTrace 英语教研扩充组（逐题确认）',
  date: '2026-12-08',
};

const TOPICS: Topic[] = [
  {
    id: 'eng.there-be-quantifiers',
    subject: 'english',
    name: 'There be 句型与数量词（some / any / many / much）',
    grade: 5,
    stage: '小学',
    module: 'eng_foundation',
    standard:
      '掌握 There is/are 存现句结构与并列主语“就近原则”，消除中式英语 There have/has，精准区分 some/any 及修饰可数复数与不可数名词的数量词（many/much/a lot of）',
    curriculum_ref:
      '英语课标（2022）二级语法与词法及人教PEP版（2024）四上 Unit 3 / 五上 Units 5–6（衔接初中七上 Unit 3）：There be 存现句结构及数量限定词（some/any/many/much/a lot of）用法',
    mastery:
      '熟练运用 There be“就近一致”（There is a pen and two books vs There are two books and a pen），避免 There have/has；掌握肯定句 some 与否定/疑问句 any 的切换，精准区分 many / How many（接可数名词复数）与 much / How much（接不可数名词）及 a lot of 的用法',
    study_guide: {
      concept_plain:
        "“我有一支笔”和“桌上有一支笔”都用了“有”，英语却不一样。说谁拥有东西用 have 或 has，说某处有什么用 There is 或 There are。要问有多少，还要分清东西能不能一个个数。",
      core_rules: [
        '说谁有东西，可以说 Tom has a pen. 说笔在哪里，可以说 There is a pen on the desk.',
        '列出几样东西时，看离 be 最近的一项，这叫就近原则。可数名词单数或不可数名词用 is，复数用 are。',
        '肯定句和礼貌邀请常用 some，普通问句和否定句常用 any。a lot of 和 lots of 可以接可数名词复数或不可数名词。',
        '能数出几个用 many，如 How many apples are there? 问不可数名词的量用 much，如 How much water is there?',
      ],
      steps: [
        '先分清是在说“谁有”还是“哪里有”。说某处有什么，用 There be。',
        '找到最先提到的东西或量词。一个或不可数用 is，多个用 are。',
        '看是不是问句或否定句。问句把 be 放在 there 前面，否定句在 be 后加 not，some 常换成 any。',
        '最后看名词能不能数。能数的复数用 many，不能数的用 much。',
      ],
      worked_example: {
        problem:
          '用括号内恰当的词填空：① There ______ (is / are / have) some orange juice and three apples on the tray. ② There isn’t ______ (some / any / many) milk left in the glass. ③ How ______ (many / much) crayons are there in your art bag?',
        walkthrough: [
          '第一步：托盘上有东西，不能用 There have。先提到的是不可数的 orange juice，所以填 is。',
          '第二步：milk 不可数，不用 many。这里说一点牛奶都没剩，isn’t 后填 any。',
          '第三步：crayons 是一支支蜡笔，能数。问有多少支，用 How many，所以填 many。',
          '第四步：再对照一遍。橙汁和牛奶要按杯或按盒数，蜡笔可以一支支数。',
        ],
        answer: '① is　② any　③ many',
      },
      mistake_contrast: {
        wrong:
          'There have two dictionaries and a ruler on my desk, and I don’t have many homework tonight.',
        correct:
          'There are two dictionaries and a ruler on my desk, and I don’t have much homework tonight.',
        analysis:
          '桌上有两本词典，用 There are，不能说 There have。homework 不可数，没多少作业要说 don’t have much homework。',
      },
      pitfall:
        '别数桌上一共有几样。先说 a pen 就用 There is，先说 two books 就用 There are。名词前要用 a lot of，别漏掉 of。',
      parent_tip:
        "拿餐桌上的水果问孩子两句：“盘子里有一个苹果和两根香蕉”“盘子里有两根香蕉和一个苹果”分别怎么说？看孩子能否说出 There is an apple and two bananas… 和 There are two bananas and an apple…——be 动词和离它最近的名词保持一致。",
      quick_checks: [
        {
          question:
            '为什么“There is a teacher and forty students in the hall.”大厅里明明有 41 个人，be 动词却用单数 is？',
          answer:
            '先说的是一位老师，所以用 is。把学生放前面，就要说 There are forty students and a teacher.',
        },
        {
          question:
            '“今天冰箱里没有多少牛奶，也没有多少鸡蛋”用 many 和 much 分别怎么填：There isn’t ___ milk, and there aren’t ___ eggs.？',
          answer:
            '第一空填 much，milk 不可数。第二空填 many，eggs 是可数名词复数。',
        },
      ],
    },
    verify: V,
  },
  {
    id: 'eng.adj-adv-comparative',
    subject: 'english',
    name: '形容词与副词的比较级、最高级及修饰语',
    grade: 8,
    stage: '初中',
    module: 'eng_foundation',
    standard:
      '先依句型骨架选定形容词或副词底板，再按比较范围准确变形比较级与最高级（含双写与不规则变化），掌握比较级程度修饰语及高频比较句式',
    curriculum_ref:
      "人教版初中英语（2024）八年级上册 Unit 3（比较级与 as … as）、Unit 4（最高级）；八年级下册 Unit 4 复习；英语课标（2022）二级至三级词法与句法",
    mastery:
      '做题先判用形容词还是副词底板，熟练掌握规则变化（重读闭音节双写 bigger/hotter/thinner、辅音+y 变 ier、多音节前加 more/most）与不规则变化（good/well→better→best，bad/badly→worse→worst）；杜绝 more better 双重比较与 very + 比较级（改用 much/even/far/a little），掌握 one of the + 最高级 + 复数名词',
    study_guide: {
      concept_plain:
        "说“小林跑得快”，用副词说明怎么跑。说“小林个子高”，用形容词说明人怎么样。跟同桌比谁更高时用比较级，问全班谁最高时用最高级。",
      core_rules: [
        '说两者一样用 as 加原级再加 as，如 as fast as Tom。比较谁更快用 faster than Tom，表示快得多用 much faster。',
        '短词常加 er 或 est，如 taller、tallest。末尾有不发音的 e 时只加 r 或 st，如 nicer、nicest。长词和多数以 ly 结尾的副词常在前面加 more 或 most，如 more carefully。',
        '说“最……的……之一”用 one of the 加最高级和可数名词复数，如 one of the best players。副词最高级前的 the 常可省。',
        '说越来越长用 longer and longer。说“越……就越……”用两次 the 加比较级，如 The more you read, the more you learn.',
      ],
      steps: [
        '先看说的是人或东西怎么样，还是动作做得怎么样。前者常用形容词，后者常用副词。',
        '再圈出比较的范围。看见 as ... as 用原级，看见 than 想比较级，在一群里选最突出的用最高级。',
        '写出正确的词形。hot 要双写 t 再加 er，busy 要把 y 换成 i 再加 er。不是每个词都这样变。good 和 well 变成 better、best，bad、badly 和 ill 变成 worse、worst。many 和 much 变成 more、most，表示“少”的 little 变成 less、least。far 的变化有两组：farther、farthest 或 further、furthest。',
        '最后检查比较级前的词。说“好得多”用 much better 或 far better，不用 very better 或 more better。说“好一点”用 a little better 或 a bit better。',
      ],
      worked_example: {
        problem:
          '用括号内单词的适当形式填空：① July in Chongqing is much ______ (hot) than that in Qingdao. ② Of the three boys, Eric jumped ______ (high) in P.E. class, while Sam did ______ (badly). ③ Suzhou is one of the most famous ______ (garden) cities—in fact, one of the prettiest ______ (place) I know.',
        walkthrough: [
          '第一步：比较两地七月的气温，看到 than 就知道要用比较级。hot 末尾双写 t，再加 er，填 hotter。',
          '第二步：三个男孩中跳得最高，用 high 的最高级 highest。',
          '第三步：表现最差用 badly 的最高级 worst。这两个词都说明动作做得怎么样，前面的 the 可以省。',
          '第四步：garden 修饰 cities，保留单数。one of 表示许多地方中的一个，所以 place 要用复数 places。',
        ],
        answer: '① hotter　② highest（或 the highest）；worst（或 the worst）　③ garden；places',
      },
      mistake_contrast: {
        wrong:
          'My sister writes very more carefully than me, and she is one of the best student in her grade.',
        correct:
          'My sister writes much more carefully than me, and she is one of the best students in her grade.',
        analysis:
          'more carefully 已经是比较级，“仔细得多”要用 much，不能用 very。姐姐是年级里最好的学生之一，one of 后面要用复数 students。',
      },
      pitfall:
        'cheaper 已经表示更便宜，不要再加 more。说“便宜得多”可以用 much cheaper。',
      parent_tip:
        "请孩子用英语说三个短语：“好得多”（much better，不能说 very better 或 more better）、“瘦一点”（a little thinner，要双写 n）、“最繁忙的机场之一”（one of the busiest airports，airport 要加 s）。",
      quick_checks: [
        {
          question:
            '为什么能说“very fast”和“much faster”，却不说“very faster”？',
          answer:
            'very 修饰原级 fast，表示很快。要说快得多，用 much 修饰比较级 faster。',
        },
        {
          question:
            '“The harder you practice, the ___ (fewer / less) mistakes you will make.”空格该填 fewer 还是 less？为什么？',
          answer:
            '填 fewer。mistakes 可以一个个数，比较时用 fewer。less 常用来修饰不可数名词。',
        },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  {
    from: 'eng.nouns-count-plural',
    to: 'eng.there-be-quantifiers',
    strength: 'hard',
    reason:
      'There be 句型按就近原则选 is 还是 are，以及在 many/How many 与 much/How much 之间选数量词，都必须先准确判断名词的可数性与单复数',
    verify: V,
  },
  {
    from: 'eng.be-vs-aux-do',
    to: 'eng.there-be-quantifiers',
    strength: 'hard',
    reason:
      'There be 存现句的核心谓语是系动词 be（变否定直接加 not、变疑问把 be 提前），改掉中式英语 There have/has 依赖 be 与实义动词的分工基础',
    verify: V,
  },
  {
    from: 'eng.there-be-quantifiers',
    to: 'eng.future-and-modals',
    strength: 'soft',
    reason:
      '掌握一般现在时 There is/are 存现本质与禁写 There have 的底层规则后，才能顺利迁移到将来时 There will be 与 There is/are going to be',
    verify: V,
  },
  {
    from: 'eng.sentence-skeleton',
    to: 'eng.adj-adv-comparative',
    strength: 'hard',
    reason:
      '进入比较级与最高级变形之前，必须先根据主系表或主谓宾骨架选准用形容词底板（如 taller）还是副词底板（如 faster / more carefully）',
    verify: V,
  },
  {
    from: 'eng.pronouns-cases',
    to: 'eng.adj-adv-comparative',
    strength: 'soft',
    reason:
      '比较句型常涉及人称代词作比较对象及名词性物主代词作同类替代（如 taller than me 或 brighter than theirs），需依托代词格与物主代词基础',
    verify: V,
  },
  {
    from: 'eng.nouns-count-plural',
    to: 'eng.adj-adv-comparative',
    strength: 'soft',
    reason:
      '“one of the + 最高级 + 可数名词复数”及 fewer/less 比较级辨析直接依赖名词可数性与复数规则',
    verify: {
      status: 'confirmed',
      reviewer: 'roottrace-curriculum-audit',
      date: '2026-12-08',
    },
  },
];

const QUESTIONS: Question[] = [
  // ===========================================================================
  // Topic 1: eng.there-be-quantifiers (9 questions, 7 distinct types)
  // ===========================================================================
  {
    id: 'q.eng.there-be-quantifiers.1',
    topic_id: 'eng.there-be-quantifiers',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '按就近原则选择正确的一项：Look! There ______ a dictionary and three storybooks on Miss Wang’s desk, and there ______ some hot tea in her cup.',
    options: [
      {
        key: 'A',
        label: 'are; is',
        misconception:
          '把词典和故事书的数量加起来选了 are。先提到的是一本词典，要用 is。',
      },
      { key: 'B', label: 'is; is' },
      {
        key: 'C',
        label: 'has; is',
        misconception:
          '想到中文的“有”就用 has。说桌上有什么，用 There is 或 There are。',
      },
      {
        key: 'D',
        label: 'is; are',
        misconception:
          '把 some 理解成好几个，忽略了 hot tea 不可数，要用 is。',
      },
    ],
    correct_option: 'B',
    solving_tip:
      '分别找出两处 there 后最先说到的东西。',
    explanation:
      '①桌上有书，杯里有茶。两处都说某处有什么，用 There be，不能像 C 那样用 has。\n' +
      '②第一样是一本词典，a dictionary 是单数，用 is。A 看见后面的三本故事书就用了 are。\n' +
      '③第二处 hot tea 是不可数名词，some 不等于复数，D 的 are 不对。\n' +
      '④两处都用 is，选 B。',
    pitfall_summary:
      '别把桌上的书加起来算总数。先说的是一本词典，按就近原则用 is。',
    core_understanding:
      'There be 后列出几样东西时，通常按离 be 最近的那一项选 is 或 are。',
    extension_tip:
      '先说三本故事书，再说一本词典，开头怎么变？（答：There are three storybooks and a dictionary. 先说复数就用 are。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'proximity agreement in existential sentence: singular first conjunct (a dictionary) → is; uncountable noun phrase (some hot tea) → is; never There has',
    },
    verify: V,
  },
  {
    id: 'q.eng.there-be-quantifiers.2',
    topic_id: 'eng.there-be-quantifiers',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '根据名词可数性与句意，从 many / much / a lot 中选出唯一恰当的一项填入空格：There isn’t ______ orange juice left in the bottle, so Mum is making more.',
    accepted_answers: ['much'],
    case_sensitive: false,
    placeholder: '输入 many / much / a lot 之一',
    misconception_hint:
      '能数的是橙子还是橙汁？再看看 a lot 后面没有 of，能不能直接接名词。',
    solving_tip:
      '先看空后说的是能数的橙子，还是榨出来的橙汁。',
    explanation:
      '①妈妈要再榨一些，说明瓶里没剩多少橙汁。\n' +
      '②orange juice 是不可数名词，不能像数橙子那样用 many。\n' +
      '③a lot 后面要加 of 才能接 orange juice，题里没有 of。\n' +
      '④“没剩多少橙汁”是 There isn\'t much orange juice left，填 much。',
    pitfall_summary:
      '看到 orange 别急着选 many。这里说的是 juice，不是一个个橙子。',
    core_understanding:
      'many 接可数名词复数，much 接不可数名词。a lot of 两种都能接。',
    extension_tip:
      '把橙汁换成橙子，There aren’t ___ oranges left. 怎么填？（答：many。橙子可以一个个数。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'uncountable noun phrase orange juice in negative existential sentence takes much; many requires countable plural and bare a lot cannot modify a noun without of',
    },
    verify: V,
  },
  {
    id: 'q.eng.there-be-quantifiers.3',
    topic_id: 'eng.there-be-quantifiers',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '选择正确的一项：— How ______ milk ______ there in the carton?  — There isn’t ______ left; let’s buy two more cartons at the supermarket.',
    options: [
      {
        key: 'A',
        label: 'many; is; any',
        misconception:
          '想到一盒盒牛奶就选了 many。问句说的是 milk 本身，不是盒数。',
      },
      {
        key: 'B',
        label: 'much; are; some',
        misconception:
          '知道牛奶用 much，却把后面买的两盒当成问句的主语，还在否定句里保留了 some。',
      },
      { key: 'C', label: 'much; is; any' },
      {
        key: 'D',
        label: 'much; is; some',
        misconception:
          '沿用了肯定句里的 some。这里说一点也没剩，要用 isn’t any。',
      },
    ],
    correct_option: 'C',
    solving_tip:
      '先看问的是牛奶的量还是牛奶的盒数，再看答句是不是否定句。',
    explanation:
      '①问的是纸盒里还有多少牛奶。milk 不可数，要说 How much milk，A 的 many 用来问有几个。\n' +
      '②milk 和 is 搭配。B 的 are 适合问有几盒，不适合问牛奶的量。\n' +
      '③答句说没剩了。isn\'t 后这里用 any，B、D 都把肯定句常见的 some 留了下来。\n' +
      '④三空依次填 much、is、any，选 C。',
    pitfall_summary:
      '不要被后面的“两盒”带偏。问句直接问 milk，不是问 cartons。',
    core_understanding:
      '问不可数名词的量常说 How much ... is there? 回答一点也没有可以说 There isn’t any left.',
    extension_tip:
      '要问有几盒牛奶，怎么说？（答：How many cartons of milk are there? 问的是盒数，cartons 是复数。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'uncountable milk takes How much + singular existential is there; negative existential reply There isn’t... takes any instead of some',
    },
    verify: V,
  },
  {
    id: 'q.eng.there-be-quantifiers.4',
    topic_id: 'eng.there-be-quantifiers',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【病句辨析】按就近原则判断句子是否正确：“Are there any bread and eggs on the kitchen table for breakfast?”',
    correct_boolean: false,
    misconception_hint:
      '把问句改回 There ... 的说法，看看先说到的食物是 bread 还是 eggs。',
    solving_tip:
      '先找出 there any 后面排第一的食物。',
    explanation:
      '①这句话问厨房餐桌上有没有面包和鸡蛋。普通问句里用 any 没错。\n' +
      '②变成问句后，仍要看最先提到的食物，不能把两种食物加起来算复数。\n' +
      '③bread 不可数，先说 bread 就要问 Is there any bread and eggs ...? 后面的 eggs 不改变这里的 Is。\n' +
      '④原句用了 Are there，判断为错误。',
    pitfall_summary:
      '别因为看见 eggs 就选 Are。若先说的是 bread，还是用 Is。',
    core_understanding:
      'There be 变成一般疑问句时，把 be 提到 there 前面，仍按就近原则选单复数。',
    extension_tip:
      '保留 Are there，怎样调整顺序？（答：先说鸡蛋，写 Are there any eggs and bread on the kitchen table for breakfast?）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'proximity agreement holds in existential yes/no questions: first noun phrase after there is uncountable bread → requires Is there any bread and eggs, not Are there',
    },
    verify: V,
  },
  {
    id: 'q.eng.there-be-quantifiers.5',
    topic_id: 'eng.there-be-quantifiers',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '下列句子中，There be 句型与数量词用法**完全正确**的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label: 'There are three armchairs and a round table in the living room.',
      },
      {
        key: 'B',
        label: 'There isn’t some water in the kettle, so Dad is boiling more.',
        misconception:
          '看见 water 不可数就觉得 some 合适，没看到 isn’t 表示一点也没有。',
      },
      {
        key: 'C',
        label: 'Don’t worry! I still have too much coins in my pocket for the bus.',
        misconception:
          '把硬币当成不可数的 money。coins 可以一枚枚数，要说 too many coins。',
      },
      {
        key: 'D',
        label: 'My uncle has a small farm, and there are many sheep on it.',
      },
    ],
    correct_options: ['A', 'D'],
    misconception_hint:
      '先看扶手椅有几把。再想想否定句里怎么说“一点水也没有”，硬币又能不能一枚枚数。',
    solving_tip:
      '逐句看谁拥有什么、哪里有什么，再看名词能不能数。',
    explanation:
      '①A 先说三把扶手椅，three armchairs 是复数，用 There are。后面的圆桌不影响它。\n' +
      '②B 要说壶里一点水都没有，isn\'t 后的 some 应换成 any。\n' +
      '③C 中 money 不可数，但硬币可以一枚枚数。要说 too many coins，不是 too much coins。\n' +
      '④D 中叔叔有农场用 has，农场里有许多羊用 there are。sheep 单复数同形，many sheep 是复数。选 A、D。',
    pitfall_summary:
      '中文里“钱”和“硬币”很接近，英语里却是 much money 和 many coins。',
    core_understanding:
      '说谁拥有什么用 have 或 has，说某处有什么用 There be。',
    extension_tip:
      '把 coins 换成 money，“钱太多”怎么说？（答：too much money。money 不可数。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'A (plural first conjunct three armchairs → There are) and D (person owns → has; farm exists + irregular plural sheep → there are many sheep) are correct; B misuses some in negative; C misuses too much with plural coins',
    },
    verify: V,
  },
  {
    id: 'q.eng.there-be-quantifiers.6',
    topic_id: 'eng.there-be-quantifiers',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '根据语境与“就近原则”，从 is / are / isn’t / aren’t 中选出唯一正确的一项填入空格：There ______ any strawberries or milk in the fridge now, so Mum is going to the supermarket.',
    accepted_answers: ['aren’t', "aren't", 'are not'],
    case_sensitive: false,
    placeholder: '输入 is / are / isn’t / aren’t 之一',
    misconception_hint:
      '妈妈要去超市，说明家里还有草莓吗？再看先提到的是草莓还是牛奶。',
    solving_tip:
      '先看妈妈为什么要去超市，再看草莓和牛奶哪样排在前面。',
    explanation:
      '①妈妈要去采购，句中还有 any，说明冰箱里草莓和牛奶都没了。is 和 are 都没说出“没有”。\n' +
      '②先说的是 strawberries，是复数。不能因为后面还有 milk 就选 isn\'t。\n' +
      '③要说 There aren\'t any strawberries or milk，填 aren\'t，完整形式是 are not。',
    pitfall_summary:
      '别只看最后的 milk。紧挨着 any 的 strawberries 才决定这里用哪种形式。',
    core_understanding:
      'There be 表示没有时，在 be 后加 not。先说的是复数名词，就用 aren’t。',
    extension_tip:
      '先说牛奶再说草莓，There ___ any milk or strawberries. 怎么填？（答：isn’t。milk 是不可数名词。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'negative polarity any + causal clause (going to supermarket) requires negative existential; proximity agreement with first conjunct plural strawberries → aren’t / are not',
    },
    verify: V,
  },
  {
    id: 'q.eng.there-be-quantifiers.7',
    topic_id: 'eng.there-be-quantifiers',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '连词成句：“今天冰箱里没有多少新鲜牛奶了。”请把下列词块排成正确的英语句子：',
    items: [
      { id: 't3', label: 'fresh milk' },
      { id: 't5', label: 'today.' },
      { id: 't1', label: 'There isn’t' },
      { id: 't4', label: 'in the fridge' },
      { id: 't2', label: 'much' },
    ],
    correct_order: ['t1', 't2', 't3', 't4', 't5'],
    misconception_hint:
      '句尾带句号的是 today。先排“没有多少新鲜牛奶”，然后再加上冰箱这个地点。',
    solving_tip:
      '先排出“没有多少新鲜牛奶”，再放地点和时间。',
    explanation:
      '①There isn\'t 开头大写，表示“没有”。\n' +
      '②milk 不可数，“没多少新鲜牛奶”要把 much 放在 fresh milk 前。\n' +
      '③先接地点 in the fridge，再接带句号的 today.\n' +
      '④整句是 There isn\'t much fresh milk in the fridge today. 顺序是 t1、t2、t3、t4、t5。',
    pitfall_summary:
      '中文常先说“今天”，但这里 today 后带句号，要放在最后。',
    core_understanding:
      'There isn’t much 后接不可数名词，表示“没多少……”。',
    extension_tip:
      '换成“今天篮子里没多少新鲜西红柿”，怎么说？（答：There aren’t many fresh tomatoes in the basket today.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'existential negative word order: There isn’t (t1) + quantifier much (t2) + noun phrase fresh milk (t3) + place in the fridge (t4) + time today. (t5)',
    },
    verify: V,
  },
  {
    id: 'q.eng.there-be-quantifiers.8',
    topic_id: 'eng.there-be-quantifiers',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '将左侧 4 个句子的空白处与右侧唯一恰当的词配对，同时核查 There be“就近原则”与 How many / How much 数量提问（右侧有 1 个中式英语语法错误干扰项）：',
    left_items: [
      {
        id: 'l1',
        label: 'There ______ a dictionary and two notebooks in my schoolbag.',
      },
      {
        id: 'l2',
        label: 'There ______ two tomatoes and an egg in the bowl.',
      },
      {
        id: 'l3',
        label: 'How ______ crayons are there in your art box?',
      },
      {
        id: 'l4',
        label: 'How ______ water is there in your sports bottle?',
      },
    ],
    right_options: [
      { id: 'r1', label: 'many' },
      { id: 'r2', label: 'is' },
      { id: 'r3', label: 'has' },
      { id: 'r4', label: 'much' },
      { id: 'r5', label: 'are' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r2' },
      { left_id: 'l2', right_id: 'r5' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint:
      '前两句先看排在最前面的东西有几个。后两句分别想想蜡笔和水能不能直接数。',
    solving_tip:
      '前两句找最先提到的东西，后两句看问的是个数还是水量。',
    explanation:
      '①第 1 句先说一本词典，用 is，配 r2。说书包里有什么不能用 r3 的 has。\n' +
      '②第 2 句先说两个西红柿，用 are，配 r5。后面的一个鸡蛋不影响选择。\n' +
      '③第 3 句的蜡笔可以一支支数，How many crayons 配 r1。\n' +
      '④第 4 句问水有多少，water 不可数，How much water 配 r4。',
    pitfall_summary:
      '别把“书包里有”直接翻成 There has。可以说 I have a dictionary，或 There is a dictionary in my bag.',
    core_understanding:
      '问有几个用 How many 加可数名词复数，问有多少水用 How much 加不可数名词。',
    extension_tip:
      '先说碗里有一个鸡蛋，再说两个西红柿，用 is 还是 are？（答：is。先说的是单数 an egg。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'proximity & quantity matrix: l1 (first conjunct singular a dictionary) → is (r2); l2 (first conjunct plural two tomatoes) → are (r5); l3 (plural crayons) → How many (r1); l4 (uncountable water) → How much (r4); *There has (r3) is ungrammatical distractor',
    },
    verify: V,
  },
  {
    id: 'q.eng.there-be-quantifiers.9',
    topic_id: 'eng.there-be-quantifiers',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '本题要求按就近原则选用 be 动词。小宇在把“餐桌上没有热牛奶，但有一片面包和三颗草莓”译成英文时，写下了以下 4 步推导。请找出他**最早出错**的那一步，并选出正确的修改方案：',
    steps: [
      {
        id: 's1',
        label:
          '第 1 步（确定句型框架）：整句话表达“餐桌上存在/不存在某物”，不属于“某人拥有”，前后两分句都确定 There be 存现句，不混用 have / has。',
      },
      {
        id: 's2',
        label:
          '第 2 步（搭前半句否定存现）：hot milk（热牛奶）是不可数名词，否定用单数 isn’t，并把肯定句的 some 换成 any，写作 There isn’t any hot milk on the table,',
      },
      {
        id: 's3',
        label:
          '第 3 步（搭后半句并列存现）：后半句既有“一片面包”又有“三颗草莓”，合起来一共四样食物，属于复数，因此写作 but there are a piece of bread and three strawberries.',
      },
      {
        id: 's4',
        label:
          '第 4 步（核查名词与量词拼写）：bread 不可数不加 -s，借用单数量词 a piece of；strawberry 以“辅音字母 r + y”结尾，三颗草莓变复数为 three strawberries。',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label:
          '第 3 步不用改，应把第 2 步的 There isn’t any hot milk 改成 There doesn’t have any hot milk',
        misconception:
          '以为“没有”总要说 doesn’t have。这里说桌上没有热牛奶，用 There isn’t。',
      },
      {
        key: 'B',
        label:
          '把第 3 步的 there are 改为 there is（按就近原则紧盯第一个主语单数量词短语 a piece of bread）',
      },
      {
        key: 'C',
        label:
          '把第 3 步的 there are 改为 there has（因为紧挨着的是单数“一片面包”，用三单形式 has 表示“有”）',
        misconception:
          '看到 a piece 是单数就选了 has。There 后说某处有什么，要用 is。',
      },
      {
        key: 'D',
        label:
          '保留第 3 步的 there are，同时给不可数名词 bread 加上 -s 写成 breads 以匹配复数谓语',
        misconception:
          '为了配合 are 就给 bread 加 s，没注意一片面包是 a piece of bread，单复数看 piece。',
      },
    ],
    correct_option: 'B',
    misconception_hint:
      '看清 a piece of bread 里的 piece 是单数还是复数。后面还有草莓，选 be 时要把数量加起来吗？',
    solving_tip:
      '先看热牛奶能不能数，再看 but 后先说了哪样东西。',
    explanation:
      '①第 1、2 步说桌上没有热牛奶，用 There isn\'t any hot milk 没错。A 改成 doesn\'t have，混用了两种说法。\n' +
      '②第 3 步先说一片面包，a piece 是单数。后面虽有三颗草莓，也要用 there is。\n' +
      '③C 的 has 不能代替 is。D 给 bread 加 s，既没看 a piece，也把这里的面包当成可数名词了。\n' +
      '④第 4 步的 strawberries 拼对了。最早错在第 3 步，改成 there is a piece of bread and three strawberries，选 B。',
    pitfall_summary:
      '别把一片面包和三颗草莓合起来算。先看离 be 最近的 a piece。',
    core_understanding:
      '有量词时先看量词的单复数。一片面包用 a piece of bread，两片用 two pieces of bread。',
    extension_tip:
      '如果先放两片面包，再放一颗草莓，开头用什么？（答：There are two pieces of bread and a strawberry. 先说的 pieces 是复数。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'Steps s1 and s2 are correct; first error is step s3 summing conjuncts instead of applying proximity agreement to singular unit phrase a piece of bread → fix there are to there is (option B)',
    },
    verify: V,
  },

  // ===========================================================================
  // Topic 2: eng.adj-adv-comparative (9 questions, 7 distinct types)
  // ===========================================================================
  {
    id: 'q.eng.adj-adv-comparative.1',
    topic_id: 'eng.adj-adv-comparative',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '选择正确的一项：After training with the coach for two months, Kevin plays table tennis ______ than before.',
    options: [
      { key: 'A', label: 'much better' },
      {
        key: 'B',
        label: 'very better',
        misconception:
          '照着 very well 写了 very better。表示好得多，better 前用 much。',
      },
      {
        key: 'C',
        label: 'more better',
        misconception:
          '知道要比较，又在 better 前加了 more。better 本身就是比较级。',
      },
      {
        key: 'D',
        label: 'much well',
        misconception:
          '知道打得好用 well，没注意 than before 表示要和以前比。',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '先看 than before，再想“打得好”里的 well 怎么变。',
    explanation:
      '①训练后比以前打得好。说的是打球这个动作，用副词 well，和以前比就用 better。\n' +
      '②D 的 well 没有表示比较。C 的 better 已经是比较级，前面不用再加 more。\n' +
      '③“好得多”可以说 much better，不能像 B 那样照着 very well 说 very better。\n' +
      '④连起来是 plays table tennis much better than before，选 A。',
    pitfall_summary:
      'very well 是“很好”，不是“好得多”。和以前比要用 much better。',
    core_understanding:
      'well 的比较级是 better。要说差别很大，可以在比较级前加 much 或 far。',
    extension_tip:
      '“凯文今天感觉比昨天糟糕得多”怎么说？（答：Kevin feels much worse today than yesterday.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'action verb plays → adverb well → irregular comparative better (with than before) + comparative intensifier much → much better (never very better or more better)',
    },
    verify: V,
  },
  {
    id: 'q.eng.adj-adv-comparative.2',
    topic_id: 'eng.adj-adv-comparative',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '用括号内形容词的适当形式填空（一个单词）：My older brother exercises every evening, so he looks much ______ (thin) and healthier than he did last year.',
    accepted_answers: ['thinner'],
    case_sensitive: false,
    placeholder: '输入一个英文单词',
    misconception_hint:
      '看看并列的 healthier 和后面的 than。thin 变比较级时，最后的 n 要写几次？',
    solving_tip:
      '先找 than 后面的时间，再看看和 healthier 并列的词该怎么变。',
    explanation:
      '①哥哥看起来比去年瘦多了，也健康多了。looks 后用形容词，thin 要和 healthier 一样变成比较级。\n' +
      '②thin 是重读闭音节，末尾只有一个辅音字母 n。先再写一个 n，再加 er。\n' +
      '③所以写 much thinner，空里填 thinner。',
    pitfall_summary:
      '只加 er 会写成 thiner。记得 thin 的 n 要写两次。',
    core_understanding:
      'thin、hot 这类词变比较级时，要先双写最后一个辅音字母，再加 er。',
    extension_tip:
      'cheap 和 wet 哪个变比较级要双写最后一个字母？（答：wet 变 wetter。cheap 中是 ea，直接加 er，写 cheaper。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'linking verb looks + much ... than → comparative adjective; CVC closed-syllable thin doubles final consonant n → thinner',
    },
    verify: V,
  },
  {
    id: 'q.eng.adj-adv-comparative.3',
    topic_id: 'eng.adj-adv-comparative',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '小航在把“在昨天的英语演讲比赛中，莉莉讲得比汤姆流利得多”译成英文时，写下了以下 4 步推导。请找出他**最早出错**的那一步，并选出正确的修改方案：',
    steps: [
      {
        id: 's1',
        label:
          '第 1 步（定主干与词性底板）：时间是昨天，谓语用过去式 spoke；因为要修饰实义动作“讲（spoke）”，不能用形容词 fluent，必须选副词 fluently 作底板。',
      },
      {
        id: 's2',
        label:
          '第 2 步（变比较级并连接比较对象）：句中有“比汤姆（than Tom）”表两者比较；fluently 是以 -ly 结尾的多音节副词，比较级在前面加 more，写作 more fluently than Tom。',
      },
      {
        id: 's3',
        label:
          '第 3 步（添加程度修饰语）：为了表达“流利得多”的强烈程度，在比较级短语前加上程度副词 very，拼成 very more fluently than Tom。',
      },
      {
        id: 's4',
        label:
          '第 4 步（安放句末场合/时间状语）：把“在昨天的英语演讲比赛中”译为 in yesterday’s English speech contest 挂在句末，合成完整句子。',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label:
          '第 3 步的 very 不用改，应把第 1、2 步的副词 fluently 改回形容词 fluent（very more fluent）',
        misconception:
          '以为比较两个人就该用形容词。这里说讲得怎么样，要用副词，very 也不能修饰比较级。',
      },
      {
        key: 'B',
        label:
          '删掉第 3 步的 very，并在 fluently 词尾再加 -er 写成 more fluentlier 来加深比较程度',
        misconception:
          '想用 er 加强比较，却没注意 more fluently 已经是比较级。',
      },
      {
        key: 'C',
        label:
          '把第 3 步中误修饰比较级的 very 换成 much（或 far / even），写作 much more fluently than Tom',
      },
      {
        key: 'D',
        label:
          '把第 3 步的 very 换成 too，写作 too more fluently than Tom',
        misconception:
          '想到 too 也表示程度就用来替换 very。这里说流利得多，要用 much。',
      },
    ],
    correct_option: 'C',
    misconception_hint:
      '先看 fluently 能不能说明讲得怎么样。已经写了 more fluently，前面还能用 very 吗？',
    solving_tip:
      '先看什么词说明“讲得流利”，再看怎样说“流利得多”。',
    explanation:
      '①第 1、2 步用副词 fluently 说明讲得怎么样，再加 more 表示比较，都对。A 换成形容词 fluent 不能修饰 spoke。\n' +
      '②第 3 步的 more fluently 已是比较级，前面不能用 very。B 又加了 er，D 换成 too，也不对。\n' +
      '③第 4 步把比赛场合放在末尾没错。最早错在第 3 步，改成 Lily spoke much more fluently than Tom in yesterday’s English speech contest. 选 C。',
    pitfall_summary:
      'very fluently 是“很流利”。有了 more，要说“流利得多”就把 very 换成 much。',
    core_understanding:
      '比较级前可以用 much、far 或 even 表示差别或程度，不能直接用 very。',
    extension_tip:
      '“莉莉比汤姆早到得多”怎么说？（答：Lily arrived much earlier than Tom. early 的比较级是 earlier。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'Steps s1 (adverb base fluently for spoke) and s2 (comparative more fluently than Tom) are correct; first error is step s3 using positive-only intensifier very before comparative → replace with much/far/even (option C)',
    },
    verify: V,
  },
  {
    id: 'q.eng.adj-adv-comparative.4',
    topic_id: 'eng.adj-adv-comparative',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '要表达“世界上最长的河流之一”，应选哪一项？The Yangtze River is one of ______ in the world, and millions of people live along it.',
    options: [
      {
        key: 'A',
        label: 'the longest river',
        misconception:
          '只看到 one 就写了 river。one of 表示许多河中的一条，后面要用 rivers。',
      },
      {
        key: 'B',
        label: 'the longer rivers',
        misconception:
          '把“最长”读成“更长”，用了比较级 longer。这里说的是世界上最长的河流之一。',
      },
      {
        key: 'C',
        label: 'longest rivers',
        misconception:
          '记住了 longest 和 rivers，却漏掉了形容词最高级前面的 the。',
      },
      { key: 'D', label: 'the longest rivers' },
    ],
    correct_option: 'D',
    solving_tip:
      '想想“最长的河流之一”是从一条河里选，还是从许多条里选。',
    explanation:
      '①这句话说长江是世界上最长的河流之一，后半句说数百万人沿江生活。\n' +
      '②在世界范围里说“最长”，用最高级 longest。B 的 longer 只表示“更长”，C 在最高级前少了 the。\n' +
      '③虽然说的是长江一条河，但 one of 后面要说从哪些河中选。A 的 river 应改成复数 rivers。\n' +
      '④完整说法是 one of the longest rivers，选 D。',
    pitfall_summary:
      '别只看 one 就把 river 写成单数。one of 是从多条河里说其中一条。',
    core_understanding:
      '说“最……的……之一”常用 one of the 加形容词最高级和可数名词复数。',
    extension_tip:
      '黄河是中国第二长河，怎么说？（答：The Yellow River is the second longest river in China. 排第二的只有一条，river 用单数。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'superlative formula with global scope in the world: one of + the + superlative (longest) + plural countable noun (rivers) → the longest rivers',
    },
    verify: V,
  },
  {
    id: 'q.eng.adj-adv-comparative.5',
    topic_id: 'eng.adj-adv-comparative',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【病句辨析】判断句子是否正确：“The more carefully you check your test paper, the fewer mistakes you will make.”',
    correct_boolean: true,
    misconception_hint:
      '看看两边有没有 the 加比较级。再想一想，检查得仔细用什么词，错误又能不能数。',
    solving_tip:
      '分别看看“检查得更仔细”和“错误更少”中的两个比较级。',
    explanation:
      '①这句话说检查越仔细，犯的错就越少。两边都用 the 加比较级，前面用 check，后面用 will make。\n' +
      '②carefully 说明检查得怎么样，修饰动词 check。比较级 more carefully 没错。\n' +
      '③mistakes 可以一个个数。说更少的错误用 fewer mistakes，不是 less mistakes。\n' +
      '④两边都写对了，判断为正确。',
    pitfall_summary:
      '别把“仔细的”直接译成 careful。这里说的是怎么检查，要用副词 carefully。',
    core_understanding:
      '英语说“越……就越……”时，前后两部分都用 the 加比较级。',
    extension_tip:
      '换成“浪费的时间就越少”，用 fewer 还是 less？（答：the less time you will waste。time 表示时间，不可数。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'correlative comparative structure The + comparative..., the + comparative...: adverb comparative more carefully modifies action verb check; countable comparative fewer modifies plural noun mistakes → sentence is 100% grammatical (true)',
    },
    verify: V,
  },
  {
    id: 'q.eng.adj-adv-comparative.6',
    topic_id: 'eng.adj-adv-comparative',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '下列句子中，形容词与副词比较等级用法**完全正确**的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label: 'Tina listens to the teacher as careful as her deskmate Emma.',
        misconception:
          '只记得 as ... as 中间用原级，没注意修饰 listens 要用副词 carefully。',
      },
      {
        key: 'B',
        label: 'His toothache got even worse last night, so his dad took him to the dentist.',
      },
      {
        key: 'C',
        label: 'As spring comes, the days are getting longer and longer.',
      },
      {
        key: 'D',
        label: 'This blue backpack is more cheaper than that black one.',
        misconception:
          '觉得 more 才表示更便宜，没注意 cheaper 已经有“更”的意思。',
      },
    ],
    correct_options: ['B', 'C'],
    misconception_hint:
      '想想什么词可以说明听得怎么样，再看看 cheaper 本身有没有表示比较。',
    solving_tip:
      '先看哪个词在说明动作，再检查有没有把一个词变了两次比较级。',
    explanation:
      '①A 中 as ... as 之间要用原级，但这里说听得怎么样，要用副词 carefully，不能用 careful。\n' +
      '②B 说牙痛变得更厉害，bad 的比较级是 worse。even worse 表示“甚至更糟”，用得对。\n' +
      '③C 的 longer and longer 表示白天越来越长，写得对。\n' +
      '④D 的 cheaper 已经表示“更便宜”，不用再加 more。选 B、C。',
    pitfall_summary:
      'as ... as 中间用原级，不代表一定用形容词。要看说的是人怎么样还是动作做得怎么样。',
    core_understanding:
      '比较级可以重复来表示变化，如 longer and longer。一个词不用同时加 more 和 er。',
    extension_tip:
      '“人工智能变得越来越重要”怎么说？（答：AI is becoming more and more important.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'B (linking verb got + comparative intensifier even + irregular comparative worse) and C (progressive comparative longer and longer) are correct; A misuses adjective careful instead of adverb carefully in as...as modifying listens; D has double comparative more cheaper',
    },
    verify: V,
  },
  {
    id: 'q.eng.adj-adv-comparative.7',
    topic_id: 'eng.adj-adv-comparative',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '用括号内副词的适当形式填空（限填一词）：Sam did badly in the first chess game, and because he was too nervous, he played even ______ (badly) in the second one.',
    accepted_answers: ['worse'],
    case_sensitive: false,
    placeholder: '输入一个英文单词',
    misconception_hint:
      '两盘棋在比较，even 后该用什么形式？想想 badly 的变化和 bad 有什么相同。',
    solving_tip:
      '看看 even 后面是在比较哪两盘棋。',
    explanation:
      '①Sam 第一盘下得不好，第二盘因为紧张下得更糟。\n' +
      '②两盘放在一起比，even 在这里表示“甚至更……”，后面要用比较级。\n' +
      '③说棋下得更糟，badly 的比较级是 worse。写成 played even worse，填 worse。',
    pitfall_summary:
      '别照着 carefully 变 more carefully 就给 badly 加 more。说比赛表现更差用 worse。',
    core_understanding:
      'bad 和 badly 都有不规则变化，比较级是 worse，最高级是 worst。',
    extension_tip:
      '一共三盘，Sam 第三盘下得最糟，怎么说？（答：Sam played worst in the third game. 这里也可以用 the worst。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'two-game comparison (first vs second) + comparative intensifier even + irregular adverb badly → comparative worse (badlier does not exist; more badly is rare and ruled out by the one-word limit)',
    },
    verify: V,
  },
  {
    id: 'q.eng.adj-adv-comparative.8',
    topic_id: 'eng.adj-adv-comparative',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '连词成句：“我们的新教室比他们的（教室）明亮得多。”请把下列词块排成正确的英语句子：',
    items: [
      { id: 'c4', label: 'brighter' },
      { id: 'c1', label: 'Our new classroom' },
      { id: 'c5', label: 'than theirs.' },
      { id: 'c3', label: 'much' },
      { id: 'c2', label: 'is' },
    ],
    correct_order: ['c1', 'c2', 'c3', 'c4', 'c5'],
    misconception_hint:
      '中文说“明亮得多”，英文 much 和 brighter 谁在前面？句末的 theirs 又指什么？',
    solving_tip:
      '先排“我们的新教室”，再想“明亮得多”里 much 放在哪儿。',
    explanation:
      '①Our new classroom 是主语，只有一间教室，接 is。\n' +
      '②明亮是 bright，更明亮是 brighter。表示“明亮得多”，把 much 放在前面，写成 much brighter。\n' +
      '③than theirs. 带句号，放最后。theirs 在这里指 their classroom。\n' +
      '④整句是 Our new classroom is much brighter than theirs. 顺序为 c1、c2、c3、c4、c5。',
    pitfall_summary:
      '中文把“得多”放后面，英文却要把 much 放在 brighter 前面。',
    core_understanding:
      '比较两个同类事物时，后一个名词能省就不用重复。这里用 theirs 代替 their classroom。',
    extension_tip:
      '把 theirs 换成两个词，怎么写？（答：their classroom。只写 their，后面就少了名词。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'comparative copular word order: subject Our new classroom (c1) + copula is (c2) + pre-modifier much (c3) + comparative adjective brighter (c4) + comparison phrase than theirs. (c5)',
    },
    verify: V,
  },
  {
    id: 'q.eng.adj-adv-comparative.9',
    topic_id: 'eng.adj-adv-comparative',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '将左侧 4 个比较等级语境句子与右侧唯一正确的表达配对，综合运用原级、比较级、最高级及不规则变化规则（右侧有 1 个语法错误干扰项）：',
    left_items: [
      {
        id: 'l1',
        label:
          'No one in our club plays chess better than Leo—he is ______ player of all twelve members.',
      },
      {
        id: 'l2',
        label:
          'This new electric car uses ______ energy than that old petrol car, so it saves money.',
      },
      {
        id: 'l3',
        label:
          'Although Mia is two years younger than her sister, she already dances as ______ as her sister does.',
      },
      {
        id: 'l4',
        label: 'Which subject do you think is ______, physics or chemistry?',
      },
    ],
    right_options: [
      { id: 'r1', label: 'gracefully' },
      { id: 'r2', label: 'more interesting' },
      { id: 'r3', label: 'the best' },
      { id: 'r4', label: 'very better' },
      { id: 'r5', label: 'much less' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r5' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r2' },
    ],
    misconception_hint:
      '先看有几个人或几门学科在比较。再看 energy 能不能数，as ... as 中间要用什么形式。',
    solving_tip:
      '先找比较范围，再看 as ... as 中间的词在说什么。',
    explanation:
      '①第 1 句从 12 名社员里选最好的棋手，good 用最高级 the best，配 r3。\n' +
      '②第 2 句说省钱，因为耗能少得多。energy 不可数，“少得多”用 much less，配 r5。\n' +
      '③第 3 句说跳得一样优美。as ... as 里要用副词原级 gracefully，配 r1。\n' +
      '④第 4 句比较物理和化学哪个更有趣，用 more interesting，配 r2。r4 的 very 不能直接修饰 better。',
    pitfall_summary:
      '看见 as ... as 别选比较级。两个 as 中间用原级，再看是不是要用副词修饰动作。',
    core_understanding:
      '说一样用 as ... as，比较两者用比较级，说一群里谁最怎么样用最高级。',
    extension_tip:
      '社团里没人下棋比 Leo 好，换成最高级怎么说？（答：Leo plays chess best in our club.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'l1 (superlative scope of all twelve members + noun player) → the best (r3); l2 (uncountable energy + than + saves money) → much less (r5); l3 (dances + as...as positive adverb) → gracefully (r1); l4 (two-item choice physics or chemistry + copula is) → more interesting (r2); very better (r4) is ungrammatical distractor',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'english-found-extra',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
