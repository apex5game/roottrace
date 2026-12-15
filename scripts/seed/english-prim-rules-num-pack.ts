import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 课程扩充教研组（双人核验）',
  date: '2026-12-08',
};

// 2026-12-10 核查时重写的内容（还没有经过老师双人复核）
const V_AUDIT: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'roottrace-curriculum-audit',
  date: '2026-12-10',
};

const TOPICS: Topic[] = [
  {
    id: 'eng.imperatives-and-rules',
    subject: 'english',
    name: '祈使句与规则表达',
    grade: 4,
    stage: '小学',
    module: 'eng_foundation',
    standard: "掌握肯定与否定祈使句（动词原形 / Be + 形容词 / Don't + 动词原形 / Let's / No + V-ing 或名词）结构，能区分句首动词原形（clean / be）与 to do、V-ing、is/are 的用法及含称呼语逗号陷阱",
    curriculum_ref: '英语课标（2022）一级至二级句法：人教PEP版（2024）四下 Units 1–2《Class rules / Family rules》及初中（2024）七下 Unit 2',
    mastery: "熟练使用动词原形与 Be + 形容词表达指令规则，否定句严守 Don't be + 形容词不漏 be，能看人名后有没有逗号，分清祈使句（Tom, be quiet!）和人名作主语的句子（Tom is quiet.），会写 No + V-ing/名词 的公共标志",
    study_guide: {
      concept_plain:
        "上课时，老师说“请打开书”，这就是祈使句。祈使句可以用来请求、提醒或提建议。听话的人知道是在对自己说，所以通常省去 you，直接用动词原形开头。比如 Open your books, please.",
      core_rules: [
        '请别人做事，直接用动词原形，如 Open the window, please. 要说“安静点”，quiet 是形容词，前面加 Be。',
        "请别人别做某事，在动词前加 Don't。语气更强可以用 Never，如 Never be late!",
        "提议一起做用 Let's 加动词原形，如 Let's go. 提议别去就说 Let's not go. 标牌上常用 No 加名词或动词的 -ing 形式，如 No photos!",
        '看看是在叫人还是在介绍人。Tom, be quiet! 是请汤姆安静，Tom is quiet. 是说汤姆很安静。',
      ],
      steps: [
        '先看说话人是在请人做事，还是在描述一件事。人名后有逗号时，留意是不是在叫人。',
        '再找要做的动作，用动词原形。若说的是 quiet、careful 这样的状态，前面加 be。',
        "看有没有“别”的意思。提醒别人用 Don't，提议大家别做用 Let's not。",
        '最后看是不是标牌。No 后若接动作，要写成 -ing 形式，如 No swimming!',
      ],
      pitfall:
        "别把 Don't be late! 写成 Don't late!late 是形容词，少了 be 就没有动词了。说“咱们别去”用 Let's not go，不用 Let's don't go。",
      parent_tip:
        "问孩子：“上课别迟到”是 Don't late 还是 Don't be late？能说出“late 是形容词，Don't 后面要接动词原形，所以要加 be”，就掌握了祈使句最容易错的地方。",
      worked_example: {
        problem:
          '用括号内所给词的适当形式填空：① Tina, ______ (not be) noisy in the school reading room! ② ______ (put) away your crayons after art class, please. ③ Look at the sign beside the lake: "No ______ (fish)!"',
        walkthrough: [
          "第一步：Tina 后有逗号，是在叫 Tina。noisy 是形容词，“别吵”要说 don't be noisy，所以填 don't be。",
          '第二步：第二句请人收好蜡笔，动词用原形。句首大写，填 Put。',
          '第三步：湖边的牌子说“禁止垂钓”。No 后用 fish 的 -ing 形式，填 fishing。',
          '第四步：再读前两句。第一句要保留 be，第二句直接用 Put，不加 to 或 ing。',
        ],
        answer: "① don't be　② Put　③ fishing",
      },
      mistake_contrast: {
        wrong: "Kevin, is careful with the glass, and don't noisy in the classroom!",
        correct: "Kevin, be careful with the glass, and don't be noisy in the classroom!",
        analysis:
          "Kevin 后有逗号，是在提醒 Kevin 小心，不是在说 Kevin 很小心，所以要用 be。noisy 也是形容词，don't 后不能直接接 noisy，要加 be。",
      },
      quick_checks: [
        {
          question: '“Tom, be quiet!”和“Tom is quiet.”为什么一个用 be，一个用 is？',
          answer:
            '第一句在叫汤姆，要求汤姆安静，用原形 be。第二句的主语是 Tom，描述汤姆很安静，用 is。',
        },
        {
          question: "想表达“咱们别在这儿大声喧哗”和牌子上的“禁止游泳”，英语分别怎么说？",
          answer:
            "可以说 Let's not talk loudly here. 标牌写 No swimming!，swim 的 m 要写两次。",
        },
      ],
    },
    verify: V_AUDIT,
  },
  {
    id: 'eng.numbers-ordinals-possessive',
    subject: 'english',
    name: '基数词、序数词与名词所有格',
    grade: 5,
    stage: '小学',
    module: 'eng_foundation',
    standard: "掌握基数词变序数词拼写规律与限定词搭配、hundred/thousand 确数概数用法及名词所有格（'s / s'、两人共有与各有）",
    curriculum_ref: '英语课标（2022）二级词法：人教PEP版四下至五下 Unit 4 与初中（2024）七上 Units 2 & 7、八下 Unit 4',
    mastery:
      "准确拼写 fifth/eighth/ninth/twelfth/twentieth/forty 等易错数词，遇物主代词自觉去掉序数词前的 the，严守“具体数字无 s 无 of、概数有 s 有 of”及“共有只加后、各有分别加”",
    study_guide: {
      concept_plain:
        "说有几个人和排在第几，用的数词不一样。比如 three 表示三个，third 表示第三。说是谁的东西，还要学会用撇号，如 Tom's bag。看见撇号放在哪里，有时还可以知道两个人是不是共用一样东西。",
      core_rules: [
        '表示数量用基数词，表示顺序用序数词。记住 first、second、third、fifth、eighth、ninth 和 twelfth，整十的 twenty 变成 twentieth，二十一只变个位，写 twenty-first。',
        "序数词前常用 the，如 on the third floor。前面已经有 my、his 或 Lily's 时不再加 the，如 my twelfth birthday。",
        '说具体几百、几千、几百万时，hundred、thousand、million 不加 s 或 of，如 three hundred trees。只说数百棵就用 hundreds of trees。',
        "单数名词和不以 s 结尾的复数通常加 's，如 Children's Day。复数末尾已有 s，只加撇号，如 Teachers' Day。",
      ],
      steps: [
        "先看问的是数量还是顺序。表示第几时，看看前面有没有 my 或表示“谁的”的词。",
        '再查拼写。four 和 fourth 有 u，forty 和 fortieth 没有。',
        '看 hundred 或 thousand 前面有没有写明几百、几千。比较 two thousand 和 thousands of。',
        "最后看两个人是不是共用。合住一间写 Lucy and Lily's room，各有一间写 Lucy's and Lily's rooms。",
      ],
      pitfall:
        "别把 forty 写成 fourty。也别一看见“第几”就加 the，my first day 里已经有 my 了。",
      parent_tip:
        "问孩子：“三百棵树”和“成百上千棵树”怎么说？（three hundred trees；hundreds of trees）“露西和莉莉共用的卧室”和“露西和莉莉各自的卧室”怎么写？（Lucy and Lily's bedroom；Lucy's and Lily's bedrooms）都说对，说明数词和所有格的规则清楚了。",
      worked_example: {
        problem:
          "用括号内所给词的适当形式填空：① Next Friday is my brother's ______ (nine) birthday. ② Every spring, local volunteers plant ______ (hundred) of pine trees along the river. ③ Look! ______ (Sam and Peter) model plane won first prize — the two boys built it together.",
        walkthrough: [
          "第一步：这里说的是第九个生日。nine 去掉 e 再加 th，写 ninth，前面有 my brother's 就不加 the。",
          '第二步：没说具体几百棵，后面已有 of，所以空里填 hundreds。',
          "第三步：两人一起做了同一架模型飞机。只在后一个名字后加 's，填 Sam and Peter's。",
        ],
        answer: "① ninth　② hundreds　③ Sam and Peter's",
      },
      mistake_contrast: {
        wrong: "About five hundreds pupils celebrated Teacher's Day at their the twelfth school art show.",
        correct: "About five hundred pupils celebrated Teachers' Day at their twelfth school art show.",
        analysis:
          "five 后面用 hundred，不加 s。教师节是全体老师的节日，先写 teachers，再加撇号。their 已经说明是谁的，所以去掉 twelfth 前的 the。",
      },
      quick_checks: [
        {
          question: '为什么“儿童节”是撇号在前（Children\'s Day），而“教师节”却是撇号在后（Teachers\' Day）？',
          answer:
            "children 是复数，但末尾没有 s，要加 's。teachers 的复数词尾已经有 s，只加撇号。",
        },
        {
          question: '从 4 到 40 这组数词（4、14、40、第 4、第 40）中，哪几个有字母 u，哪几个没有字母 u？',
          answer:
            'four、fourteen、fourth 有 u。forty、fortieth 没有 u。',
        },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  { from: 'eng.imperatives-and-rules', to: 'eng.be-vs-aux-do', strength: 'soft', reason: '祈使句肯定用动词原形或 Be+形容词、否定一律在句首加 Don\'t（如 Don\'t be late!），与陈述句中 be 和助动词 do 的分工紧密呼应', verify: V },
  { from: 'eng.nouns-count-plural', to: 'eng.numbers-ordinals-possessive', strength: 'hard', reason: '以 -s 结尾的复数名词所有格（the students\' books）与不以 -s 结尾的不规则复数所有格（Children\'s Day）以及共有/各有单复数搭配直接依赖名词单复数规则', verify: V },
  { from: 'eng.articles-demonstratives', to: 'eng.numbers-ordinals-possessive', strength: 'hard', reason: '序数词表“第几”前通常必须加定冠词 the（the third floor），而当序数词前已有形容词性物主代词时则必须去掉 the（my twelfth birthday）', verify: V },
];

const QUESTIONS: Question[] = [
  // =========================================================================
  // Topic 1: eng.imperatives-and-rules (9 questions, 7 distinct types)
  // =========================================================================
  {
    id: 'q.eng.imperatives-and-rules.1',
    topic_id: 'eng.imperatives-and-rules',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '班主任在班规海报上写下两条提醒：\n"______ quiet in the school library, and ______ late for the morning reading class!"',
    options: [
      {
        key: 'A',
        label: "Are; don't",
        misconception: '想到 You are quiet 就用了 Are，忘了这里是请人安静。后面的 late 前也少了 be。',
      },
      {
        key: 'B',
        label: "Be; don't be",
      },
      {
        key: 'C',
        label: "Be; don't",
        misconception: "把“迟到”当成动作，直接写了 don't late。late 是形容词，前面还要有 be。",
      },
      {
        key: 'D',
        label: 'Do; not be',
        misconception: '以为发指令都能用 Do 开头。quiet 前要用 Be，后面说“别迟到”也不能只用 not be。',
      },
    ],
    correct_option: 'B',
    solving_tip: '先看 quiet 和 late。它们说的是人怎么样，都是形容词。',
    explanation:
      "①老师在提醒大家保持安静，要说 Be quiet。A 的 Are 是从 You are quiet 照搬来的，D 的 Do 也不能代替 Be。\n②“迟到”听起来像个动作，英语里的 late 却是形容词。A 和 C 都少了 be，要说 don't be late。\n③D 只在 be 前加 not，也不对。两条班规连起来是 Be quiet ... and don't be late ...，选 B。",
    pitfall_summary: "别把“别迟到”逐字译成 don't late。先说 be late，再在前面加 don't。",
    core_understanding:
      "请别人做事，通常省去 you，用动词原形开头。要说“保持安静”就用 Be quiet!",
    extension_tip:
      "“过马路时要小心，别粗心”怎么说？（答：Be careful when crossing the road, and don't be careless!）",
    math_check: {
      kind: 'rule_verified',
      rule_note: "Be + adj. 肯定祈使句与 Don't + be + adj. 否定祈使句核心句法规则核验",
    },
    verify: V,
  },
  {
    id: 'q.eng.imperatives-and-rules.2',
    topic_id: 'eng.imperatives-and-rules',
    role: 'confirm',
    question_type: 'choice',
    prompt:
      '对比下列两个句子，选出形式完全正确的一项：\n① "Eric, ______ quiet in the reading room!"\n② "Eric ______ quiet in the reading room."',
    options: [
      {
        key: 'A',
        label: 'is; is',
        misconception: '看见 Eric 就想到 is，没注意第一句有逗号，是在叫 Eric 安静下来。',
      },
      {
        key: 'B',
        label: 'be; be',
        misconception: '以为两句都是在叫 Eric。第二句没有逗号，是说 Eric 很安静，要用 is。',
      },
      {
        key: 'C',
        label: 'are; is',
        misconception: '想到说话对象是 you 就用了 are。第一句是请求，省去 you 后要用原形 be。',
      },
      {
        key: 'D',
        label: 'be; is',
      },
    ],
    correct_option: 'D',
    solving_tip: '看看哪一句里 Eric 后面有逗号。',
    explanation:
      '①第一句在叫 Eric，让 Eric 安静点。要用原形 be，不能像 A、C 那样用 is 或 are。\n②第二句在说 Eric 很安静。Eric 是一个人，应该说 Eric is quiet，不能像 B 那样也用 be。\n③两句分别填 be 和 is，选 D。',
    pitfall_summary: '别一看见人名就填 is。先分清是在叫人，还是在介绍这个人。',
    core_understanding:
      'Eric, be quiet! 是请求，Eric is quiet. 是在说一个事实。',
    extension_tip:
      '怎么提醒 Eric 别把书包忘在课桌里？（答：Eric, don\'t leave your schoolbag in the desk!）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '含逗号称呼语的祈使句（Be + 形容词）与人名作主语的陈述句（is + 形容词）对比核验',
    },
    verify: V_AUDIT,
  },
  {
    id: 'q.eng.imperatives-and-rules.3',
    topic_id: 'eng.imperatives-and-rules',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '根据括号内单词提示，补全深水池边的安全警示牌标语（只填一词）：\nLook at the red warning sign beside the deep pool: "No ______ (swim) here!"',
    accepted_answers: ['swimming', 'Swimming'],
    placeholder: '请填写 swim 的正确形式...',
    misconception_hint: '标牌上的 No 后面要把 swim 变成什么形式？加 ing 前还要再写一个什么字母？',
    solving_tip: '看标牌上的 No，再想 swim 该怎么变。',
    explanation:
      '①牌子要说“禁止游泳”。No 后面可以接名词，也可以接动词的 -ing 形式。\n②swim 是重读闭音节，末尾只有一个辅音字母 m。先再写一个 m，再加 ing。\n③所以填 swimming。标牌上写 Swimming 也可以。',
    pitfall_summary: '只加 ing 就会少一个 m。把 swim 和 swimming 放在一起比一比。',
    core_understanding:
      '标牌上 No swimming! 相当于 Don\'t swim here!',
    extension_tip:
      '不用标牌，当面提醒别人别在这里游泳，怎么说？（答：Don\'t swim here! 或 Never swim here!）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '公共场所禁止警示语 No + V-ing 结构及重读闭音节 swim → swimming 双写拼写核验',
    },
    verify: V,
  },
  {
    id: 'q.eng.imperatives-and-rules.4',
    topic_id: 'eng.imperatives-and-rules',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】外面下大雨了，小明想提议“咱们别在操场上踢足球了”，他写下：\n"It\'s raining heavily outside. Let\'s don\'t play football on the playground."\n请判断小明写的后半句祈使句是否符合英语语法规范。',
    correct_boolean: false,
    misconception_hint: "平时说“别踢球”用 Don't play。前面已经有 Let's 时，要在 play 前加哪个词？",
    solving_tip: "先找 Let's，再看它后面用什么词表示“别”。",
    explanation:
      "①Let's 是 Let us 的缩写。提议一起踢球，可以说 Let's play football.\n②要说“咱们别踢了”，在 play 前加 not：Let's not play football on the playground.\n③原句把 Don't play 和 Let's not play 混在了一起。按课本的写法，这句话不对。",
    pitfall_summary: "别一见“别”就写 don't。开头已经有 Let's，接着写 not 就行。",
    core_understanding:
      "提议大家一起做某事用 Let's 加动词原形，提议别做就用 Let's not 加动词原形。",
    extension_tip:
      "“天黑了，咱们别在森林里久留了”怎么说？（答：It's dark. Let's not stay long in the forest.）",
    math_check: {
      kind: 'rule_verified',
      rule_note: "Let's 祈使句标准否定式 Let's not + 动词原形（排斥 *Let's don't）语法核验",
    },
    verify: V,
  },
  {
    id: 'q.eng.imperatives-and-rules.5',
    topic_id: 'eng.imperatives-and-rules',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '根据括号内提示完成英语课堂鼓励标语（首字母小写，可使用缩写）：\nPlease ______ (not be) afraid of making mistakes when you speak English in class.',
    accepted_answers: ["don't be", 'do not be'],
    placeholder: '请填写两个或三个英文单词...',
    misconception_hint: "afraid 和 late 一样是形容词。即使有 Please，形容词前也不能少了动词 be。",
    solving_tip: '想想“害怕犯错”里的 afraid 是不是动词。',
    explanation:
      "①Please 表示“请”。这句话在鼓励大家说英语时别怕犯错。\n②afraid 是形容词，“害怕”要说 be afraid。要说“别害怕”，就在 be 前加 don't。\n③空格在 Please 后面，用小写，填 don't be 或 do not be。",
    pitfall_summary: "只写 don't 就少了动词。和 don't be late 一样，形容词前的 be 要留下。",
    core_understanding:
      "Please 可以让请求更客气，但不会改变后面动词的形式。",
    extension_tip:
      "“绝不要对父母说谎”可以用什么词开头？（答：Never，如 Never lie to your parents!）",
    math_check: {
      kind: 'rule_verified',
      rule_note: "含句首 Please 的否定祈使句 Please don't be / do not be + 形容词句法核验",
    },
    verify: V,
  },
  {
    id: 'q.eng.imperatives-and-rules.6',
    topic_id: 'eng.imperatives-and-rules',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '【多选题】校园文明公约征集英文标语，下列四条标语中**语法完全正确**的有哪几项？',
    options: [
      {
        key: 'A',
        label: 'Never run in the hallways between classes.',
      },
      {
        key: 'B',
        label: 'Walking on the stone path, please!',
        misconception: '看到 please 就觉得是在请人做事，没注意 Walking 要改成原形 Walk。',
      },
      {
        key: 'C',
        label: 'No photos in the school history museum!',
      },
      {
        key: 'D',
        label: 'Let me help you carry those science books.',
      },
    ],
    correct_options: ['A', 'C', 'D'],
    misconception_hint: '对比一下：Never 后接 run，Let me 后接 help。句末有 please，请人走路时开头该用 Walk 还是 Walking？',
    solving_tip: '先分清哪句在提建议，哪句在说禁止做什么。',
    explanation:
      '①A 的 Never run 是“绝不要跑”。Never 后用原形 run，写得对。\n②B 看上去像标牌，但这里是请人走石板路。要用 Walk 开头，不能用 Walking。\n③C 的 No photos 是“禁止拍照”。No 后可以接名词复数。\n④D 是主动提出帮忙，Let me 后接原形 help。选 A、C、D。',
    pitfall_summary: '标牌可以写 No walking，但当面请人走某条路要说 Walk ...，不能只用 Walking 开头。',
    core_understanding:
      'No 可以接名词或动词的 -ing 形式。Never 和 Let me 后面都用动词原形。',
    extension_tip:
      '“禁止在草地上走”的牌子怎么写？（答：No walking on the grass!）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'Never+原形、No+名词复数、Let+宾格+原形正确性与 *V-ing+please 病句辨析核验',
    },
    verify: V,
  },
  {
    id: 'q.eng.imperatives-and-rules.7',
    topic_id: 'eng.imperatives-and-rules',
    role: 'practice',
    question_type: 'step_order',
    prompt: '请将下列打乱的词块按正确的英语语序排列，组成一条完整的家庭作息规则（“利奥，上学日的晚上别看电视太晚。”）：',
    items: [
      { id: 's1', label: 'too late' },
      { id: 's2', label: 'Leo,' },
      { id: 's3', label: 'on school nights.' },
      { id: 's4', label: "don't watch" },
      { id: 's5', label: 'TV' },
    ],
    correct_order: ['s2', 's4', 's5', 's1', 's3'],
    misconception_hint: "先叫一声 Leo，再说别做什么。把 watch TV 放在一起，后面再接“太晚”和时间。",
    solving_tip: '先找带逗号的称呼，再找带句号的时间短语。',
    explanation:
      "①“Leo,”是在叫人，放在开头。on school nights. 带句号，放在最后。\n②“别看电视”先说 don't watch，再说看的是什么，接 TV。\n③too late 说的是看电视别看到太晚，放在 watch TV 后面。\n④连起来就是 Leo, don't watch TV too late on school nights.",
    pitfall_summary: '别把 too late 塞在 watch 和 TV 中间。先把“看电视”说完整。',
    core_understanding:
      '说“别做某事”时，don\'t 后接动词原形。时间可以放在句末。',
    extension_tip:
      '怎么请 Leo 上学日晚上早点睡？（答：Leo, go to bed early on school nights.）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '含称呼语否定祈使句词块语序（称呼语 + don\'t + 原形 + 宾语 + 程度状语 + 时间状语）唯一性核验',
    },
    verify: V,
  },
  {
    id: 'q.eng.imperatives-and-rules.8',
    topic_id: 'eng.imperatives-and-rules',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将左侧的 4 个生活情境与右侧语法地道、完全匹配的英语规则或提议一一配对（右侧含 1 个语法病句干扰项）：',
    left_items: [
      { id: 'L1', label: '阅览室管理员温和提醒大家保持安静' },
      { id: 'L2', label: '美术馆展厅墙壁上的“禁止拍照”警示牌' },
      { id: 'L3', label: '妈妈提醒背书包出门的女儿“上学别迟到”' },
      { id: 'L4', label: '班长看天色已晚，提议“今天咱们别去公园了”' },
    ],
    right_options: [
      { id: 'R1', label: "Don't be late for school!" },
      { id: 'R2', label: "Don't noisy in the reading room!" },
      { id: 'R3', label: 'Be quiet, please!' },
      { id: 'R4', label: "Let's not go to the park today." },
      { id: 'R5', label: 'No photos!' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R3' },
      { left_id: 'L2', right_id: 'R5' },
      { left_id: 'L3', right_id: 'R1' },
      { left_id: 'L4', right_id: 'R4' },
    ],
    misconception_hint: "R2 的 noisy 是形容词。想想 Don't 和 noisy 之间是不是少了一个动词。",
    solving_tip: '先把“请”“禁止”“别”和“咱们别”分开看。',
    explanation:
      "①R2 的 noisy 是形容词。Don't noisy 少了 be，要说 Don't be noisy。\n②L1 请人安静，Be quiet, please! 正合适，配 R3。\n③L2 是展厅的禁拍标牌，No photos! 就是“禁止拍照”，配 R5。\n④L3 提醒上学别迟到，Don't be late for school! 里有 be，配 R1。\n⑤L4 是提议今天别去公园，Let's not go to the park today. 表达了这个意思，配 R4。",
    pitfall_summary: "“别吵”不能照中文直接写 Don't noisy。说“别怎么样”时，形容词前要有 be。",
    core_understanding:
      '提醒别人别做用 Don\'t，提议大家别做用 Let\'s not，标牌上常用 No。',
    extension_tip:
      'R2 的“阅览室里别吵”可以怎么改？（答：Don\'t be noisy in the reading room! 或 No noise in the reading room!）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '四类祈使句与公共标志语境一对一单射匹配及 *Don\'t+adj. 病句干扰项排除核验',
    },
    verify: V,
  },
  {
    id: 'q.eng.imperatives-and-rules.9',
    topic_id: 'eng.imperatives-and-rules',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '小华在制作班级《微机室文明守则（Computer Room Rules）》英文海报时，分四步写下了四条句子。请找出**最早出现语法错误**的那一步，并选出正确的订正方案：',
    steps: [
      {
        id: 'step1',
        label: '第一步（桌面整洁守则）："Please keep your computer desk clean and tidy."',
      },
      {
        id: 'step2',
        label: '第二步（点名提醒值日生关机）："Jack, turning off all the computers after class!"',
      },
      {
        id: 'step3',
        label: '第三步（键盘旁禁食标牌）："No eating or drinking near the keyboards!"',
      },
      {
        id: 'step4',
        label: '第四步（电源安全警示）："Don\'t be careless with the power plugs!"',
      },
    ],
    error_step_id: 'step2',
    correction_options: [
      {
        key: 'A',
        label: '改为 "Jack, to turn off all the computers after class!"',
        misconception: '想起 to turn off 表示“去关”，就保留了 to。直接请人做事时只用 turn off。',
      },
      {
        key: 'B',
        label: '改为 "Jack, don\'t turning off all the computers after class!"',
        misconception: "把“关掉”读成了“别关”。即使表示别关，don't 后也要用 turn，不能用 turning。",
      },
      {
        key: 'C',
        label: '改为 "Jack, turn off all the computers after class!"',
      },
      {
        key: 'D',
        label: '改为 "Jack, be turn off all the computers after class!"',
        misconception: '记得 Be quiet，就以为动词前也要加 be。turn off 本身就是动作，不用加 be。',
      },
    ],
    correct_option: 'C',
    misconception_hint: 'Jack 后有逗号，是在请 Jack 关电脑。看看 turn off 该用原形还是 -ing 形式。',
    solving_tip: '按顺序读四条规则，看看叫到 Jack 时该用什么动词。',
    explanation:
      '①第 1 步用 Please keep ... 请大家让某处保持某种状态，keep 用原形，没错。\n②第 2 步在叫 Jack 关电脑。要说 turn off，不能用 turning off 开头，这是最早的错误。\n③第 3 步 No eating or drinking 是禁止吃喝。第 4 步 Don\'t be careless 也没漏掉 be。\n④A 多了 to，D 多了 be。B 说成了“别关”，而且 don\'t 后不能接 turning。第 2 步选 C。',
    pitfall_summary: '看见 Jack 后面的逗号，就知道是在叫人做事。别把标牌里 No 后面的 -ing 形式搬过来。',
    core_understanding:
      '称呼后面如果是指令，动词仍用原形，如 Jack, turn off the computers!',
    extension_tip:
      '想让第 2 步的提醒更客气，怎么说？（答：Jack, please turn off all the computers after class.）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '四步微机室规则全句型排查：定位 step2 称呼语逗号后的祈使句误用 V-ing（turning off），还原为动词原形 turn off',
    },
    verify: V_AUDIT,
  },

  // =========================================================================
  // Topic 2: eng.numbers-ordinals-possessive (9 questions, 7 distinct types)
  // =========================================================================
  {
    id: 'q.eng.numbers-ordinals-possessive.1',
    topic_id: 'eng.numbers-ordinals-possessive',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '根据句意选出数词拼写与冠词搭配完全正确的一项：\n"This Sunday is Leo\'s ______ birthday, and his father is ______ years old this year."',
    options: [
      {
        key: 'A',
        label: 'the twelfth; forty',
        misconception: "记得序数词前常加 the，却忘了 Leo's 已经说明是谁的生日。",
      },
      {
        key: 'B',
        label: 'twelveth; forty',
        misconception: '以为直接给 twelve 加 th 就行。要先把 ve 换成 f，才是 twelfth。',
      },
      {
        key: 'C',
        label: 'twelfth; forty',
      },
      {
        key: 'D',
        label: 'twelfth; fourty',
        misconception: '照着 four 和 fourteen 写了 fourty，没注意 forty 中没有 u。',
      },
    ],
    correct_option: 'C',
    solving_tip: "先分清谁过第几个生日，谁今年多少岁。",
    explanation:
      "①“第十二”是 twelfth。把 twelve 末尾的 ve 换成 f，再加 th，不能像 B 那样直接加 th。\n②Leo's 已经说明是谁的生日，A 又加了 the。爸爸的年龄用基数词 forty，D 照着 four 多写了 u。\n③连起来是 Leo's twelfth birthday 和 forty years old，选 C。",
    pitfall_summary: 'four 有 u，forty 没有。别把四十写成 fourty。',
    core_understanding:
      '说第几个生日用序数词，说年龄用基数词加 years old。',
    extension_tip:
      '“今天也是他爸爸的第四十个生日”怎么说？（答：Today is also his father\'s fortieth birthday.）',
    math_check: {
      kind: 'rule_verified',
      rule_note: "序数词 twelfth 拼写、所有格 Leo's 后省去 the 及基数词 forty 无 u 拼写三重规则核验",
    },
    verify: V,
  },
  {
    id: 'q.eng.numbers-ordinals-possessive.2',
    topic_id: 'eng.numbers-ordinals-possessive',
    role: 'confirm',
    question_type: 'choice',
    prompt:
      '校园植树节新闻播报：\n"There are ______ students in Grade Five, and they planted ______ young trees on the hill."',
    options: [
      {
        key: 'A',
        label: 'three hundred; hundreds of',
      },
      {
        key: 'B',
        label: 'three hundreds; hundreds of',
        misconception: '想到三百不止一百，就给 hundred 加了 s。有具体数字 three 时不用加。',
      },
      {
        key: 'C',
        label: 'three hundred of; hundred of',
        misconception: '把 hundreds of 里的 of 留在了 three hundred 后。说三百名学生直接接 students。',
      },
      {
        key: 'D',
        label: 'three hundreds of; hundred of',
        misconception: '把 three hundred 和 hundreds of 混在了一起。前一空不加 s 或 of，后一空两个都要。',
      },
    ],
    correct_option: 'A',
    solving_tip: '看两个空里，哪一个说出了具体有几百。',
    explanation:
      '①三百名学生是 three hundred students。B 多了 s，C 多了 of，D 两个都多了。\n②后面只说有好几百棵小树，不知道具体数目。要写 hundreds of young trees，s 和 of 都要有。\n③前面填 three hundred，后面填 hundreds of，选 A。',
    pitfall_summary: '别把“三百”和“数百”混写成 three hundreds of。先看前面有没有具体数字。',
    core_understanding:
      '说几百棵树用数字加 hundred trees，笼统说几百棵用 hundreds of trees。',
    extension_tip:
      'two of the three hundred students 里的 of 是什么意思？（答：是说这三百名学生中的两名。three hundred 还是不加 s。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'hundred 确数（three hundred + 复数名词，无 s 无 of）与概数（hundreds of + 复数名词，有 s 有 of）核验',
    },
    verify: V,
  },
  {
    id: 'q.eng.numbers-ordinals-possessive.3',
    topic_id: 'eng.numbers-ordinals-possessive',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '根据括号内两个人名及句意线索，填写正确的名词所有格形式：\nLook at those two schoolbags on the bench! They are ______ (Emma and Grace) schoolbags — Emma\'s is pink and Grace\'s is blue.',
    accepted_answers: ["Emma's and Grace's"],
    placeholder: "请填写带 's 的并列所有格...",
    misconception_hint: "两个书包颜色不同，一人一个。只在最后一个名字后加 's，能看出是各自拥有吗？",
    solving_tip: '看破折号后面，两个书包各是什么颜色？',
    explanation:
      "①Emma 的书包是粉色的，Grace 的是蓝色的。这里说的是两个不同的书包。\n②两人各有一个，就要在两个人的名字后分别加 's。\n③后面已有复数 schoolbags，空里填 Emma's and Grace's。",
    pitfall_summary: "只在 Grace 后加 's 会让人以为书包是两人共用的。颜色说明这里是一人一个。",
    core_understanding:
      "说两人各自的东西时，两个名字都要写成所有格。",
    extension_tip:
      "说艾玛和格蕾丝两姐妹的妈妈，名字后怎么加撇号？（答：Emma and Grace's mother。两人说的是同一位妈妈。）",
    math_check: {
      kind: 'rule_verified',
      rule_note: "两人各自拥有并列名词所有格 A's and B's + 复数名词（schoolbags）规则核验",
    },
    verify: V,
  },
  {
    id: 'q.eng.numbers-ordinals-possessive.4',
    topic_id: 'eng.numbers-ordinals-possessive',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '用括号内基数词的适当形式填空（只填一词）：\nThe city library\'s reading hall is on the ______ (twenty) floor, so we usually take the lift up.',
    accepted_answers: ['twentieth'],
    placeholder: '请填写 twenty 对应的序数词...',
    misconception_hint: '想想 twenty 末尾的 y 要先换成哪两个字母，才能再加 th。',
    solving_tip: '看到 on the ... floor，想一想这里问的是几层还是第几层。',
    explanation:
      '①阅览室在第二十层，要把 twenty 变成表示顺序的序数词。\n②twenty 是整十的数。先把末尾的 y 换成 ie，再加 th。\n③the 已经给出，只填 twentieth。',
    pitfall_summary: '不要在 twenty 后直接加 th。写完看看结尾是不是 ieth。',
    core_understanding:
      'twenty、thirty 这样的整十数变序数词时，末尾的 y 要换成 ieth。',
    extension_tip:
      '“第二十一层”中的“第二十一”怎么拼？（答：twenty-first。只把个位的 one 改成 first。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '整十基数词 twenty 变序数词 twentieth（y 变 ie 加 th）拼写及 on the + 序数词 + floor 搭配核验',
    },
    verify: V,
  },
  {
    id: 'q.eng.numbers-ordinals-possessive.5',
    topic_id: 'eng.numbers-ordinals-possessive',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】请仔细检查下面这句话中的**三处名词所有格**写法是否**全部正确**：\n"On Teachers\' Day and Children\'s Day, it is only twenty minutes\' walk from our school to the science museum."',
    correct_boolean: true,
    misconception_hint: "三个词都是复数。看一看，teachers、children 和 minutes 中哪个不以 s 结尾？",
    solving_tip: '先找出三个复数名词，看看它们的最后一个字母。',
    explanation:
      "①teachers 是复数，末尾已有 s，只加撇号，写 Teachers' Day。\n②children 也是复数，但不以 s 结尾。要加 's，写 Children's Day。\n③二十分钟是 twenty minutes，末尾有 s，只加撇号，写 twenty minutes' walk。\n④三处都写对了，判断为正确。",
    pitfall_summary: "别以为所有复数都只加撇号。children 没有 s，要写 children's。",
    core_understanding:
      "写复数名词的所有格，先写好复数，再看末尾有没有 s。",
    extension_tip:
      "“步行一分钟的路程”和“妇女节”怎么写？（答：one minute's walk 和 Women's Day。minute 是单数，women 的末尾没有 s。）",
    math_check: {
      kind: 'rule_verified',
      rule_note: "规则复数所有格 Teachers' / twenty minutes' 与不规则复数所有格 Children's 三处正误综合核验",
    },
    verify: V,
  },
  {
    id: 'q.eng.numbers-ordinals-possessive.6',
    topic_id: 'eng.numbers-ordinals-possessive',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '【多选题】下列四个句子中，数词拼写、确数概数用法与名词所有格**完全正确**的有哪几项？',
    options: [
      {
        key: 'A',
        label: 'My grandparents live on the nineth floor of that apartment building.',
        misconception: '以为 nine 直接加 th 就是“第九”，没去掉末尾的 e。',
      },
      {
        key: 'B',
        label: "Lucy and Lily's bedroom is bright and has one big window.",
      },
      {
        key: 'C',
        label: 'More than five thousands visitors came to the flower show yesterday.',
        misconception: '把 more than 当成“好几千”，忽略了后面的具体数字 five。thousand 不加 s。',
      },
      {
        key: 'D',
        label: 'Thousands of birds fly south in autumn, and March 8th is Women\'s Day.',
      },
    ],
    correct_options: ['B', 'D'],
    misconception_hint: 'A 的 nine 变成“第九”时还要保留 e 吗？C 的 five 后面要不要给 thousand 加 s？',
    solving_tip: '先查楼层的拼写，再看卧室有几间、人数有没有写出具体数字。',
    explanation:
      "①A 把 nine 直接加了 th。“第九”要先去掉 e，写 ninth。\n②B 说两姐妹合住一间卧室，只在 Lily 后加 's，写得对。\n③C 虽然说“超过”，但 five 仍是具体数字。要写 five thousand visitors，不加 s。\n④D 的 Thousands of 是“成千上万的”。women 不以 s 结尾，Women's Day 也对。选 B、D。",
    pitfall_summary: '别看见 more than 就写 thousands of。只要这里还说的是 five thousand，就不用 s。',
    core_understanding:
      '说“超过五千”用 more than five thousand。只说“成千上万”才用 thousands of。',
    extension_tip:
      '“第八”为什么不写成 eightth？（答：eight 已有 t，直接补 h 就是 eighth。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'ninth 去 e、five thousand 确数无 s、Lucy and Lily\'s 单数共有及 Thousands of / Women\'s Day 综合辨析核验',
    },
    verify: V,
  },
  {
    id: 'q.eng.numbers-ordinals-possessive.7',
    topic_id: 'eng.numbers-ordinals-possessive',
    role: 'practice',
    question_type: 'step_order',
    prompt: '请将下列打乱的词块按正确语序排列，连成一句语法地道的英语句子（“本周日是我表哥的二十一岁生日派对。”）：',
    items: [
      { id: 's1', label: 'twenty-first' },
      { id: 's2', label: 'This Sunday' },
      { id: 's3', label: 'birthday party.' },
      { id: 's4', label: 'is' },
      { id: 's5', label: "my cousin's" },
    ],
    correct_order: ['s2', 's4', 's5', 's1', 's3'],
    misconception_hint: "先放 This Sunday is，再说是谁的派对。my cousin's 和 twenty-first 哪个应在前？",
    solving_tip: '先把“本周日是”排好，再说是谁的第几个生日派对。',
    explanation:
      "①This Sunday 首字母大写，放在开头。birthday party. 带句号，放在最后。\n②This Sunday 指一天，后面接 is。\n③先说是谁的，用 my cousin's，再说第二十一，用 twenty-first。这里不加 the。\n④整句是 This Sunday is my cousin's twenty-first birthday party.",
    pitfall_summary: "别把 twenty 和 one 都变成序数词。“第二十一”只把 one 换成 first。",
    core_understanding:
      '“谁的第几个生日”先说是谁的，再放序数词，如 my cousin\'s twenty-first birthday。',
    extension_tip:
      '“我的前三节英语课”怎么说？（答：my first three English lessons。first 在 three 前，不再加 the。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: "名词短语修饰语语序（主语 + is + 名词所有格 my cousin's + 复合序数词 twenty-first + 核心名词）唯一性核验",
    },
    verify: V,
  },
  {
    id: 'q.eng.numbers-ordinals-possessive.8',
    topic_id: 'eng.numbers-ordinals-possessive',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将左侧 4 个中文短语与右侧拼写及所有格完全正确的英文表达一一配对（右侧含 1 个双重拼写错误干扰项）：',
    left_items: [
      { id: 'L1', label: '露西和莉莉两姐妹合用的那一间书房' },
      { id: 'L2', label: '露西和莉莉各自拥有的两间书房' },
      { id: 'L3', label: '步行十五分钟的路程' },
      { id: 'L4', label: '三月八日国际妇女节' },
    ],
    right_options: [
      { id: 'R1', label: "fifteen minutes' walk" },
      { id: 'R2', label: "Womens' Day on March the eightth" },
      { id: 'R3', label: "Lucy and Lily's study" },
      { id: 'R4', label: "Women's Day on March the eighth" },
      { id: 'R5', label: "Lucy's and Lily's studies" },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R3' },
      { left_id: 'L2', right_id: 'R5' },
      { left_id: 'L3', right_id: 'R1' },
      { left_id: 'L4', right_id: 'R4' },
    ],
    misconception_hint: "看看 R2 的两个词。women 末尾没有 s，eight 末尾却已经有 t 了。",
    solving_tip: '先看两姐妹是合用一间书房，还是一人一间。',
    explanation:
      "①R2 的 Womens' 和 eightth 都不对。women 后要加 's，eight 后只加 h。\n②L1 合用一间，只在 Lily 后加 's，Lucy and Lily's study 配 R3。\n③L2 各有一间，两个名字都加 's，study 用复数 studies，配 R5。\n④L3 的 minutes 已有 s，只加撇号，fifteen minutes' walk 配 R1。\n⑤L4 的妇女节是 Women's Day，三月八日是 March the eighth，配 R4。",
    pitfall_summary: "women 虽然是复数，末尾却没有 s。别照着 Teachers' Day 写成 Womens' Day。",
    core_understanding:
      "写所有格时，先看东西归谁，再看表示拥有者的名词以什么字母结尾。",
    extension_tip:
      '用连字符怎么写“一次十五分钟的步行”？（答：a fifteen-minute walk。minute 用单数，不加撇号。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: "共有/各有所有格（study vs studies）、时间复数所有格 fifteen minutes' 及 Women's Day / eighth 配对核验",
    },
    verify: V,
  },
  {
    id: 'q.eng.numbers-ordinals-possessive.9',
    topic_id: 'eng.numbers-ordinals-possessive',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '小宇在写母亲节英语日记时分四步写下四句话。请诊断出**最早出现语法或拼写错误**的一步，并选出正确的订正写法：',
    steps: [
      {
        id: 'step1',
        label: '第一步（介绍自家楼层）："Our family lives on the eighth floor of Building 6."',
      },
      {
        id: 'step2',
        label: '第二步（记录妈妈的生日）："This Sunday is my mother\'s the fortieth birthday."',
      },
      {
        id: 'step3',
        label: '第三步（描写公园里的鲜花）："There are hundreds of beautiful flowers in the park near our home."',
      },
      {
        id: 'step4',
        label: '第四步（介绍兄妹合送的一本相册）："This handmade photo album is Tom and Amy\'s special gift for Mum."',
      },
    ],
    error_step_id: 'step2',
    correction_options: [
      {
        key: 'A',
        label: '改为 "This Sunday is my mother\'s fourtieth birthday."',
        misconception: '去掉了 the，却照着 four 多写了 u。fortieth 和 forty 一样没有 u。',
      },
      {
        key: 'B',
        label: '改为 "This Sunday is my mother\'s fortieth birthday."',
      },
      {
        key: 'C',
        label: '改为 "This Sunday is the my mother\'s fortieth birthday."',
        misconception: "以为把 the 移到 my mother's 前就行。这里已经说明是谁的生日，不用 the。",
      },
      {
        key: 'D',
        label: '改为 "This Sunday is my mother\'s fortyth birthday."',
        misconception: '记得 forty 没有 u，却忘了加 th 前要把 y 换成 ie。',
      },
    ],
    correct_option: 'B',
    misconception_hint: "先看 my mother's 后面还用不用 the，再看看 fortieth 里有没有多写 u。",
    solving_tip: '逐句看序数词的拼法和前面有没有表示“谁的”的词。',
    explanation:
      "①第 1 步说“在第八层”，on the eighth floor 中的 eighth 只有一个 t，写得对。\n②第 2 步的 fortieth 拼对了。但 my mother's 已说明是谁的生日，后面多了 the。\n③第 3 步的 hundreds of 表示数百。第 4 步两人合送一份礼物，Tom and Amy's 也对。\n④A 多了 u，C 还留着 the，D 没把 y 换成 ie。最早错在第 2 步，应写 my mother's fortieth birthday，选 B。",
    pitfall_summary: '不要见到序数词就加 the。先看看前面是否已有 my mother\'s 这样的所有格。',
    core_understanding:
      'forty 变成 fortieth，表示“第四十”。说“妈妈的第四十个生日”不用再加 the。',
    extension_tip:
      '兄妹各画了一幅画送给妈妈，第 4 步怎么说？（答：These two paintings are Tom\'s and Amy\'s special gifts for Mum.）',
    math_check: {
      kind: 'rule_verified',
      rule_note: "四步母亲节日记排查：定位 step2 所有格 my mother's 后冗余定冠词 the 并核验 fortieth 标准拼写",
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'english-prim-rules-num-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
