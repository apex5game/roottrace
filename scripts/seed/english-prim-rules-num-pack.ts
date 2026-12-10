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
        "祈使句用来提出请求、命令或建议，对象是“你”或“你们”，所以通常省略主语 you，以动词原形开头（如 Open the window, please.）；后面是形容词时要用 Be 开头（如 Be quiet!）。否定形式在前面加 Don't 或 Never（形容词前要保留 be：Don't be late!）。表示“我们一起做”用 Let's + 动词原形，否定是 Let's not + 动词原形。公共场所的禁止标语常用 No + V-ing 或名词（如 No swimming! No photos!）。",
      core_rules: [
        '肯定祈使两大句型：实义动词原形打头（Open the window, please. 严禁用 to do 或 V-ing 作谓语）；形容词前必加原形 Be（Be quiet! / Be careful!，不用 is / are）。',
        "否定祈使规则口诀：句首一律用 Don't（或 Never）+ 动词原形；遇到 late / noisy / afraid 等形容词时必带原形 be（Don't be late! 绝不能漏掉 be）。",
        "提议句与公共警示牌：Let's / Let me 后接动词原形，否定式为 Let's not + 动词原形；公共场所禁止标牌用 No + V-ing 动名词或名词（No swimming! / No photos!）。",
        '称呼语看逗号：人名后有逗号，是在当面叫这个人，后面是祈使句，动词用原形（Tom, clean your desk. / Tom, be quiet!）；人名后没有逗号，人名就是句子的主语，这就不是祈使句了（如 Tom is quiet. 汤姆很安静）。',
      ],
      steps: [
        '第一步看句首与逗号判句型：若句首没有主语，或句首人名后紧跟逗号（如 Tom, ___）及礼貌词 please，立即确定为祈使句。',
        '第二步辨核心词词性定原形：表具体动作直接填实义动词原形（不用 to do、不用 -ing）；表状态性质的形容词（quiet, careful, late）前必须补原形 Be（不用 is / are）。',
        "第三步套否定与提议公式：表达“不要/绝对别”用 Don't 或 Never + 动词原形（形容词前必写 Don't be）；Let's 变否定直接在 Let's 后加 not + 动词原形。",
        '第四步查公共标牌拼写：看到句首警示词 No，后面接名词复数/不可数名词（No photos / No food）或 V-ing 形式，同时检查双写尾辅音（swim → swimming，run → running）。',
      ],
      pitfall:
        "最容易丢分的三大陷阱：① 否定祈使句遇到形容词漏掉 be，错写成 *Don't late! 或 *Don't noisy!（正确必须是 Don't be late! / Don't be noisy!）；② 把带逗号的称呼语当成主语，错写成 *Tom, is quiet!（应为 Tom, be quiet!）；③ 误把 *Let's don't go 当正确否定（应为 Let's not go）。",
      parent_tip:
        "问孩子：“上课别迟到”是 Don't late 还是 Don't be late？能说出“late 是形容词，Don't 后面要接动词原形，所以要加 be”，就掌握了祈使句最容易错的地方。",
      worked_example: {
        problem:
          '用括号内所给词的适当形式填空：① Tina, ______ (not be) noisy in the school reading room! ② ______ (put) away your crayons after art class, please. ③ Look at the sign beside the lake: "No ______ (fish)!"',
        walkthrough: [
          "审句首信号：① Tina 后有逗号，是对 Tina 发出的否定祈使句；noisy 是形容词，Don't 后必须跟动词原形 be → don't be。",
          '判肯定祈使：② 句尾有 please 且全句无主语，属于肯定祈使句句首，用动词原形且首字母大写 → Put。',
          '套公共警示牌：③ 湖边标牌以 No 开头，表“禁止垂钓”用 No + V-ing 动名词 → fishing。',
          '复核防错：检查 ① 没有漏写 be 或误用 is/are，② 没有误写成 To put 或 Putting，完全符合祈使句规则。',
        ],
        answer: "① don't be　② Put　③ fishing",
      },
      mistake_contrast: {
        wrong: "Kevin, is careful with the glass, and don't noisy in the classroom!",
        correct: "Kevin, be careful with the glass, and don't be noisy in the classroom!",
        analysis:
          "第一处 Kevin 后面有逗号，说明 Kevin 只是被呼唤的对象（称呼语），整句是省略主语 you 的祈使句，形容词 careful 前要用原形 be，不能用 is；第二处 noisy（吵闹的）也是形容词，don't 后面必须接动词原形 be 构成 don't be noisy，漏掉 be 导致句子缺少谓语动词。",
      },
      quick_checks: [
        {
          question: '“Tom, be quiet!”和“Tom is quiet.”为什么一个用 be，一个用 is？',
          answer:
            '关键看人名后面的逗号：第一句有逗号，Tom 是被叫的人（称呼语），后面是对 Tom 说的祈使句（省略主语 you），所以用原形 be；第二句没有逗号，Tom 是句子的主语，这句话是在说 Tom 很安静，be 动词用 is。',
        },
        {
          question: "想表达“咱们别在这儿大声喧哗”和牌子上的“禁止游泳”，英语分别怎么说？",
          answer:
            "“咱们别在这儿大声喧哗”用 Let's 的否定式 Let's not talk loudly here.（不能说 Let's don't）；“禁止游泳”标牌用 No + V-ing，而且 swim 要双写 m，写作 No swimming!。",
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
        "这一节学三件事：① 基数词表示数量（four、forty），序数词表示顺序（fourth、fortieth）；序数词前一般加 the，但前面有 my、his、Tom's 等词时不加 the。② hundred、thousand 前有具体数字时用单数（three hundred trees）；表示“成百上千”时用复数加 of（hundreds of trees）。③ 名词所有格：不以 s 结尾的名词加 's，以 s 结尾的复数名词只加 '；两人共有的东西只在后一个名字后加 's（Lucy and Lily's room），各自拥有的则两个名字都加 's，后面的名词用复数（Lucy's and Lily's rooms）。",
      core_rules: [
        '基变序拼写规则口诀：“基变序有规律，一二三特殊记（first/second/third）；八去 t（eighth）、九去 e（ninth）；ve 要用 f 替（fifth/twelfth）；整十 y 变 ie 再加 th（twentieth/thirtieth）；几十几只变个位（twenty-first）”；牢记基数词 forty 无 u，而 four/fourteen/fourth 有 u！',
        "序数词限定词互斥律：序数词表“第几”前一般必加定冠词 the（on the third floor）；但前面已有物主代词（my/his/our）或名词所有格（Lily's）时，必须去掉 the（my twelfth birthday）。",
        '确数与概数“两无两有”规则：hundred / thousand / million 前有具体数字时，“不加 -s、不加 of”（three hundred trees）；泛指“数以百计/成千上万”时，“必加 -s、必加 of”（hundreds of trees）。',
        "名词所有格与共有各有规则：单数及不以 s 结尾的复数加 's（Children's Day / Women's Day），以 s 结尾的复数只加 '（Teachers' Day / twenty minutes' walk）；两人共有“只给后一人加 's + 单数名词”（Lucy and Lily's bedroom），各自拥有“分别加 's + 复数名词”（Lucy's and Lily's bedrooms）。",
      ],
      steps: [
        "第一步判基数还是序数并查限定词：表数量/年龄用基数词，表第几层/第几个生日/日期用序数词；用序数词时立刻看前面有无 my/her/名词's——无则加 the，有则必去 the。",
        '第二步过拼写易错筛子：凡遇到 5、8、9、12、20、40，下笔核对 fifth、eighth（单 t）、ninth（无 e）、twelfth（ve 变 f）、twentieth（y 变 ie）、forty（无 u）。',
        '第三步判 hundred / thousand 确概数：看前面有无具体数词（如 two, five）；有具体数词直接选单数原形（无 -s 无 of），无具体数词且表泛指选复数加 of（hundreds of）。',
        "第四步定所有格撇号位置与名词单复数：先看拥有者词尾是否自带复数 -s（自带 -s 只加 '，否则加 's）；遇到 A and B 结构，看后面被修饰名词是单数（共有 → A and B's）还是复数（各有 → A's and B's）。",
      ],
      pitfall:
        "四大高频失分重灾区：① 拼写错写成 *nineth（未去 e）、*twelveth（未把 ve 变 f）、*fourty（多写 u）；② 物主代词与 the 重复叠加写成 *his the ninth birthday；③ 确数概数混搭成 *three hundreds trees 或 *three hundred of trees；④ 节日所有格错写成 *Teacher's Day 或 *Childrens' Day。",
      parent_tip:
        "问孩子：“三百棵树”和“成百上千棵树”怎么说？（three hundred trees；hundreds of trees）“露西和莉莉共用的卧室”和“露西和莉莉各自的卧室”怎么写？（Lucy and Lily's bedroom；Lucy's and Lily's bedrooms）都说对，说明数词和所有格的规则清楚了。",
      worked_example: {
        problem:
          "用括号内所给词的适当形式填空：① Next Friday is my brother's ______ (nine) birthday. ② Every spring, local volunteers plant ______ (hundred) of pine trees along the river. ③ Look! ______ (Sam and Peter) model plane won first prize — the two boys built it together.",
        walkthrough: [
          "判序数词与去 the：① 表示“第九个生日”用序数词，nine 遵循“九去 e”变 ninth；前面已有所有格 my brother's，绝不再加 the → ninth。",
          '判确数与概数：② 空前没有具体数字且空后紧跟 of，表示泛指“数以百计的松树”，必加 -s → hundreds。',
          "判共有还是各有：③ 后接单数名词 model plane 且说明 built it together（两人合做同一架），属于两人共有，只在后一人 Peter 后加 's → Sam and Peter's。",
        ],
        answer: "① ninth　② hundreds　③ Sam and Peter's",
      },
      mistake_contrast: {
        wrong: "About five hundreds pupils celebrated Teacher's Day at their the twelfth school art show.",
        correct: "About five hundred pupils celebrated Teachers' Day at their twelfth school art show.",
        analysis:
          "这句话连续踩中三个经典错误：① five 是具体数字，hundred 表确数时不能加 -s（应为 five hundred pupils）；② 教师节是全体教师的节日，必须用复数名词 teachers 的所有格，以 s 结尾只加撇号（Teachers' Day）；③ 序数词 twelfth 前已有形容词性物主代词 their，必须去掉定冠词 the。",
      },
      quick_checks: [
        {
          question: '为什么“儿童节”是撇号在前（Children\'s Day），而“教师节”却是撇号在后（Teachers\' Day）？',
          answer:
            "因为 child 的复数是 children，词尾不以 s 结尾，变所有格要按普通规则加 's（Children's Day）；而 teacher 的复数是 teachers，本身以复数 -s 结尾，变所有格只需在 s 右上角加一个撇号 '（Teachers' Day）。",
        },
        {
          question: '从 4 到 40 这组数词（4、14、40、第 4、第 40）中，哪几个有字母 u，哪几个没有字母 u？',
          answer:
            'four（4）、fourteen（14）、fourth（第 4）都带有字母 u；唯独“四十”forty 和“第四十”fortieth 绝对没有字母 u（整十 y 变 ie 加 th）。',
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
        misconception: '误把陈述句复数谓语 Are 用在祈使句开头，且在形容词 late 前漏掉了原形动词 be',
      },
      {
        key: 'B',
        label: "Be; don't be",
      },
      {
        key: 'C',
        label: "Be; don't",
        misconception: "忽略了 late 是形容词而非实义动词，助动词 don't 后漏掉动词原形 be 构成病句",
      },
      {
        key: 'D',
        label: 'Do; not be',
        misconception: '误在形容词 quiet 前用助动词 Do，且否定祈使句不能直接用 not be 开头',
      },
    ],
    correct_option: 'B',
    solving_tip: '先看两空后面的核心词 quiet 和 late 都是形容词，祈使句遇形容词无论肯定否定都离不开原形 be。',
    explanation:
      "① 第一空后紧跟形容词 quiet（安静的），全句省略了主语 you，属于“Be + 形容词”型肯定祈使句，句首必须用动词原形 Be（不能用 Are 或 Do）。\n② 第二空表达“不要迟到”，late（迟到的）同样是形容词而非动词，否定祈使句一律在肯定式 Be late 前加助动词 don't，即 don't be late。\n③ 代入检验：\"Be quiet in the school library, and don't be late...\" 两分句均以原形结构引领，符合班规祈使句规范，故选 B。",
    pitfall_summary: "受中文“别迟到”逐字直译影响，学生极易漏掉 be 选出 *don't late，务必牢记 late 是形容词、不能直接跟在 don't 后面。",
    core_understanding:
      "祈使句的底层逻辑是“向当面听话人 you 发出指令且谓语用原形”：实义动词直接用原形，系表结构（you are + 形容词）省去主语后则还原为原形 Be + 形容词，变否定时统一在句首加 Don't。",
    extension_tip:
      "追问变式：把“过马路时要小心，别粗心！”译成英语怎么说？（答案：Be careful when crossing the road, and don't be careless!）",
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
        misconception: '第①句忽略了 Eric 后的逗号：有逗号是在叫 Eric、要他安静，这是祈使句，形容词前要用原形 be，不能用 is',
      },
      {
        key: 'B',
        label: 'be; be',
        misconception: '第②句 Eric 后没有逗号，Eric 是句子的主语，这句是在说 Eric 怎么样、不是叫他做事，be 动词要用 is',
      },
      {
        key: 'C',
        label: 'are; is',
        misconception: '想到祈使句省略的主语是 you，就套用 you are 写成了 are；祈使句里形容词前要用原形 be',
      },
      {
        key: 'D',
        label: 'be; is',
      },
    ],
    correct_option: 'D',
    solving_tip: '盯紧句首人名 Eric 后面“有没有逗号”，再看句末是感叹号还是句号：有逗号、感叹号，是在叫 Eric 做事。',
    explanation:
      '① 看第①句：人名 Eric 后面紧跟逗号，句末是感叹号，说明是在当面叫 Eric、要他安静。这是省略了主语 you 的祈使句，quiet 是形容词，前面要用动词原形 be。\n② 看第②句：Eric 后面没有逗号，Eric 就是句子的主语，这句话是在说“Eric 在阅览室里很安静”，be 动词要跟着主语 Eric 用 is。\n③ 两相对照：有逗号是在叫人做事，用原形 be；没有逗号是在说这个人怎么样，用 is，故选 D。',
    pitfall_summary: '一看到句首有人名，就把人名当成主语、跟着用 is，这是最常见的审题错误。人名后面有没有逗号，是分清“叫人做事”和“说这个人怎么样”的关键。',
    core_understanding:
      '被叫的人名（称呼语）用逗号和后面的句子隔开，它不是句子的主语，不影响后面动词的形式；人名后面没有逗号时，人名才是句子的主语。',
    extension_tip:
      '追问变式：若把第①句改成“别把书包忘在课桌里”，该怎么对 Eric 说？（答案：Eric, don\'t leave your schoolbag in the desk!）',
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
    misconception_hint: '公共警示牌“No + 动作”必须用 V-ing 动名词形式，且重读闭音节词 swim 变 -ing 时要先双写末尾辅音字母 m！',
    solving_tip: '抓住公共警示标志词“No + 动词”结构，同时检查单音节重读闭音节动词变 -ing 的双写规则。',
    explanation:
      '① 识别公共规则句型：在泳池、展馆、草坪等公共场所的警示牌上，用“No + V-ing（动名词）”或“No + 名词”表达“严禁做某事”。\n② 检查词形拼写：括号内给出动词原形 swim，属于以单个辅音字母结尾的重读闭音节（辅—元—辅：w-i-m），加 -ing 前必须先双写词尾字母 m，再加 -ing。\n③ 核对拼写得出标准答案 swimming（首字母大写 Swimming 在标牌中同样正确）。',
    pitfall_summary: '容易出现两类失误：一是把祈使句原形套进 No 后面错写成 *No swim；二是记得加 -ing 却漏双写 m 错拼成 *swiming。',
    core_understanding:
      '公共标牌中的 No 是限定词（相当于 not any），后面只能接名词性质的成分，因此动词必须转化为动名词 V-ing 才能被 No 修饰（如 No swimming / No running / No parking）。',
    extension_tip:
      '追问变式：如果把这张“禁止游泳”标牌改写成完整的否定祈使句，应该怎么说？（答案：Don\'t swim here! 或 Never swim here!）',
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
    misconception_hint: "Let's 祈使句变否定时，直接在 Let's 后面加 not + 动词原形（Let's not play...），不能把 Let's 和 don't 叠在一起写成 *Let's don't！",
    solving_tip: "重点检查以 Let's 开头的提议祈使句变否定句时的专属位置——究竟加 not 还是加 don't。",
    explanation:
      "① 拆解结构：Let's 是 Let us 的缩写，本身已经是动词原形 Let 开头的祈使句，后面接宾语 us 和不带 to 的不定式（动词原形 play）作宾语补足语。\n② 核对否定规则：表达“咱们别做某事”时，标准句法是在宾语 ’s（us）与后面的动词原形之间直接加否定词 not，即 \"Let's not play football on the playground.\"\n③ 诊断病因：原句把一般否定祈使句的 don't 硬塞到 Let's 后面写出 *Let's don't play，属于两种否定模板混搭的典型病句，故判断为错误（false）。",
    pitfall_summary: "很多同学背熟了“否定祈使句加 don't”，就机械迁移到 Let's 后面造出 *Let's don't... 或多加 to 造出 *Let's not to...。",
    core_understanding:
      "在 Let + 宾语 + 动词原形 结构中，若否定的是后面要做的动作（“提议不去踢球”），否定词 not 直接否定补语原形（Let's not + 动词原形）。",
    extension_tip:
      "追问变式：用正确句式翻译“天黑了，咱们别在森林里久留了”。（答案：It's dark. Let's not stay long in the forest.）",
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
    misconception_hint: "否定祈使句无论 please 在句首还是句尾，都必须用助动词 don't / do not + 动词原形 be，绝不能填 *not be 或 *aren't！",
    solving_tip: '看到句首礼貌词 Please 和括号里的 (not be) + 形容词 afraid，立刻套用否定祈使句公式。',
    explanation:
      "① 判定句型：句首 Please 是祈使句的标志性礼貌副词，主句“______ afraid of making mistakes”没有主语，是对全班同学发出的鼓励性否定祈使句。\n② 套用公式：afraid（害怕的）是形容词，肯定祈使句为 Please be afraid...；变否定祈使句时，必须在原形动词 be 前面请助动词 don't（或完整形式 do not）帮忙。\n③ 组合校验：Please 后动词小写，填 don't be（或 do not be），整句意为“在课堂上说英语时请不要害怕犯错”。",
    pitfall_summary: "看见括号里给的是 (not be)，不少学生会原封不动抄下 *Please not be afraid，或者按陈述句习惯错填 *aren't / *isn't。",
    core_understanding:
      "祈使句中的系动词 be 一律保持原形，而英语里只有变位后的 am / is / are / was / were 才能直接后接 not，原形 be 变否定必须借助助动词 do not (don't)。",
    extension_tip:
      "追问变式：如果想表达语气更强烈的“永远别对父母说谎 / 绝不气馁”，除了 Don't 还能换哪个词放句首？（答案：用 Never + 动词原形，如 Never be shy to ask questions!）",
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
        misconception: '误用 V-ing 形式 Walking 开头；句尾有 please、让别人做事的肯定祈使句应以动词原形 Walk 开头',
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
    misconception_hint: '逐项核对祈使句四大合法结构：Never + 原形、动词原形 + please（严禁用 V-ing 作谓语）、No + 名词/V-ing、Let + 宾格 + 原形。',
    solving_tip: '逐句扫描句首第一个词的形式：Never 后是否跟原形？please 句首是不是原形？No 后是不是名词/V-ing？Let 后是不是宾格+原形？',
    explanation:
      '① A 项正确：Never + 动词原形 run 是语气更强烈的否定祈使句（“课间绝不要在走廊奔跑”）。\n② B 项错误：句尾带 please 且表达指令“请走石板路”，肯定祈使句必须以动词原形 Walk 开头，Walking 不能独立充当祈使句谓语。\n③ C 项正确：No + 名词复数 photos 是博物馆最地道的公共禁止标语（“禁止拍照”）。\n④ D 项正确：Let + 人称代词宾格 me + 动词原形 help 符合提议/主动帮忙的祈使结构。综上选 A、C、D。',
    pitfall_summary: '最容易误选 B 或漏选 C：看到 No swimming 以为 No 后面只能加 V-ing 而漏选 No photos；其实 No + 名词（No photos / No food / No littering）同样是课标核心公共警示语。',
    core_understanding:
      '本讲学的句型里，V-ing 只出现在 No + V-ing 这类禁止标牌中（No running!）；要让别人做事，句子开头直接用动词原形（Walk on the path, please!）。',
    extension_tip:
      '追问变式：如果要做一块“禁止在草地上走”的标牌，英语怎么写？（答案：No walking on the grass! 标牌用 No + V-ing。）',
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
    misconception_hint: "带逗号的称呼语 Leo, 放句首；紧接否定祈使谓语 don't watch + 宾语 TV；程度副词短语 too late 在前，具体时间状语 on school nights. 放句末。",
    solving_tip: '先首尾定位：带逗号的人名称呼语放最前，带句号的时间短语放最后，中间按“否定助动词+动词原形+宾语+副词”拼接。',
    explanation:
      "① 确定首尾词块：s2（\"Leo,\"）首字母大写且带称呼逗号，排第 1 位；s3（\"on school nights.\"）带句末句号，排最后第 5 位。\n② 搭建祈使句主干：称呼语后紧跟否定祈使核心谓语 s4（\"don't watch\"），及物动词 watch 后紧接宾语 s5（\"TV\"），构成 \"Leo, don't watch TV\"。\n③ 安放状语修饰：副词短语 s1（\"too late\"，太晚）紧跟在 watch TV 后，再接较大范围的时间状语 s3。\n④ 连读通顺校验：\"Leo, don't watch TV too late on school nights.\" 语序地道、标点严丝合缝。",
    pitfall_summary: '部分学生受中文“上学日晚上别太晚看电视”语序干扰，容易把 too late 塞到 watch 前面，英语里副词短语 too late 必须放在动词宾语 watch TV 之后。',
    core_understanding:
      '英语祈使句连词成句顺序：（称呼语,）+（Don\'t / Never）+ 动词原形 + 宾语 + 方式/程度状语 + 地点/时间状语。',
    extension_tip:
      '追问变式：把这句家规改成肯定祈使句“利奥，上学日晚上早点上床睡觉”，英语怎么说？（答案：Leo, go to bed early on school nights.）',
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
    misconception_hint: "特别警惕干扰项 R2（*Don't noisy...）：noisy 是形容词，前面漏掉了原形动词 be，属于语法病句，绝不能配给 L1！",
    solving_tip: '先找出右侧隐藏的“漏 be 病句”排除掉，再按“温和指令 / 展馆标牌 / 否定提醒 / 集体提议”四类句式精准对号入座。',
    explanation:
      "① 先排查识破干扰项 R2：noisy 是形容词，*Don't noisy 漏掉了动词原形 be（正确应为 Don't be noisy），是典型病句，直接淘汰。\n② L1“提醒保持安静”对应“Be + 形容词 + please”礼貌祈使句 → R3（Be quiet, please!）。\n③ L2“展厅禁止拍照标牌”对应简洁公共标志“No + 名词复数” → R5（No photos!）。\n④ L3“上学别迟到”对应“Don't be + 形容词”否定祈使句 → R1（Don't be late for school!）。\n⑤ L4“咱们今天别去公园了”对应 Let's 的否定式“Let's not + 动词原形” → R4（Let's not go to the park today.）。",
    pitfall_summary: "如果不仔细审视词性，看到 reading room 在 R2 里出现就会掉进词汇联想陷阱，把 L1 错连到病句 *Don't noisy in the reading room! 上。",
    core_understanding:
      '不同场景对应不同语域的规则表达：口头礼貌指令常用 Please / Be...，亲友提醒常用 Don\'t (be)...，同伴商量用 Let\'s (not)...，而正式公共标牌则高度凝练为 No + 名词/V-ing。',
    extension_tip:
      '追问变式：若要把干扰项 R2 修好变成正确的阅览室规则，有哪两种地道改法？（答案：Don\'t be noisy in the reading room! 或 No noise in the reading room!）',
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
        misconception: 'to turn off 是带 to 的不定式，不能单独用来让别人做事，带称呼语的祈使句必须使用动词原形',
      },
      {
        key: 'B',
        label: '改为 "Jack, don\'t turning off all the computers after class!"',
        misconception: "既把“要关机”改成了“不要关机”，意思反了；而且 don't 后面也要用动词原形 turn，不能用 turning",
      },
      {
        key: 'C',
        label: '改为 "Jack, turn off all the computers after class!"',
      },
      {
        key: 'D',
        label: '改为 "Jack, be turn off all the computers after class!"',
        misconception: 'turn off 是实义动词短语而非形容词，前面加原形 be 会造成系动词与实义动词混用',
      },
    ],
    correct_option: 'C',
    misconception_hint: '逐条检查四类祈使结构：Jack 后面紧跟逗号，说明是在叫 Jack 做事，后面是祈使句，动词要用原形 turn off，不能用 V-ing 形式 turning off！',
    solving_tip: '按步骤排查每一句的开头结构：Please + 原形、人名逗号 + 原形、No + V-ing、Don\'t be + 形容词，看哪一步破坏了原形规则。',
    explanation:
      '① 核查第一步：Please + 动词原形 keep + 宾语 + 形容词宾补，语法完全正确。\n② 核查第二步（发现最早错误）：句首 Jack 后有逗号且句尾是感叹号，属于对着值日生 Jack 当面发指令的祈使句（省略主语 you），动词短语必须用原形 turn off；V-ing 形式 turning off 不能直接作祈使句谓语。\n③ 核查第三、四步：No + V-ing 并列结构（No eating or drinking）以及 Don\'t be + 形容词 careless 均完全正确。\n④ 比对订正项：A 误用 to turn off，B 句意弄反且 don\'t 后误用 turning，D 多加了 be，只有 C 项还原为动词原形 turn off，故错误步骤为 step2，正确订正选 C。',
    pitfall_summary: '不少同学看到第三步标牌 No eating 用了 -ing，就把当面叫人做事的祈使句也写成 turning off；或者在 D 项上连实义动词 turn off 前面也乱塞一个 be，切记“标牌 No 后接 V-ing，当面指令实义动词直接上原形，形容词才请 Be 帮忙”。',
    core_understanding:
      '这四步恰好串联起本节全部四大核心句式：① Please + Do；② 称呼语, + Do；③ No + V-ing；④ Don\'t be + 形容词。掌握这四块拼图就能应对所有规则类写作与语法题。',
    extension_tip:
      '追问变式：如果想让第二步的提醒更礼貌，可以怎么改？（答案：Jack, please turn off all the computers after class. 加上 please 后，动词仍然用原形 turn off。）',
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
        misconception: "序数词前已有所有格限定词 Leo's，忘记去掉定冠词 the，造成限定词重复冲突",
      },
      {
        key: 'B',
        label: 'twelveth; forty',
        misconception: 'twelve 变序数词拼写错误，违背“ve 要用 f 替”口诀，正确拼写应为 twelfth',
      },
      {
        key: 'C',
        label: 'twelfth; forty',
      },
      {
        key: 'D',
        label: 'twelfth; fourty',
        misconception: '基数词“四十”拼写错误，受 four 与 fourteen 影响多写了字母 u，应为 forty',
      },
    ],
    correct_option: 'C',
    solving_tip: "第一空同时查“12 变序数词拼写 + 空前已有 Leo's 要不要 the”；第二空查“40 岁”用基数词且有没有字母 u。",
    explanation:
      "① 分析第一空：“第十二个生日”必须用序数词；twelve 变序数词遵循“ve 要用 f 替再加 th”，拼作 twelfth（排除 B）。同时空前已有名词所有格 Leo's 作限定词，序数词前的定冠词 the 必须去掉（排除 A）。\n② 分析第二空：“……岁（基数词 + years old）”用基数词表达年龄数量；“四十”的标准拼写是 forty，不含字母 u（排除 D 的 *fourty）。\n③ 两空合一核验：Leo's twelfth birthday 与 forty years old 拼写和语法都没有错误，故选 C。",
    pitfall_summary: '这道题把考场三大高频错误浓缩在一起：① *Leo\'s the twelfth（多 the）；② *twelveth（没把 ve 变 f）；③ *fourty（多字母 u）。',
    core_understanding:
      '英语名词短语的“中心限定词槽位”只能放一个词：定冠词 the、形容词性物主代词（my/his）和名词所有格（Leo\'s）属于互斥的中心限定词，谁先占位，the 就必须让位。',
    extension_tip:
      '追问变式：如果把后半句改成“今天也是他爸爸的第四十个生日”，英语该怎么说？（答案：Today is also his father\'s fortieth birthday. 注意 fortieth 既无 u 也无 the！）',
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
        misconception: 'hundred 前有具体数字 three 时表示确切数量，词尾绝不能加复数 -s',
      },
      {
        key: 'C',
        label: 'three hundred of; hundred of',
        misconception: '确数 three hundred 直接修饰普通名词时不加 of，且泛指“成百上千”必须加 -s 写作 hundreds of',
      },
      {
        key: 'D',
        label: 'three hundreds of; hundred of',
        misconception: '把确数“无 s 无 of”与概数“有 s 有 of”两条规则完全颠倒混用',
      },
    ],
    correct_option: 'A',
    solving_tip: '紧扣确数与概数“两无两有”口诀：有具体数字 three 时“无 s 无 of”，无具体数字泛指时“有 s 有 of”。',
    explanation:
      '① 看第一空：选项开头都有具体基数词 three，表达确切人数“三百名学生”。hundred / thousand / million 前有具体数字修饰时，自身保持单数原形且不加 of（排除 B、C、D），即 three hundred students。\n② 看第二空：空前没有具体数字，表达泛指“成百上千棵小树”，必须同时加上复数词尾 -s 和介词 of，即 hundreds of young trees。\n③ 前确数（无 s 无 of）后概数（有 s 有 of），只有 A 项完全符合语法规则。',
    pitfall_summary: '受中文“三百个”及复数思维干扰，学生常觉得 3 比 1 大就给 hundred 加上 -s 写成 *three hundreds；记住具体数字后面的 hundred 像计量单位一样永不加 -s。',
    core_understanding:
      'hundred / thousand / million 兼具两套身份：前接数词时是“复合数词构件”（数词无复数变化，故 three hundred）；单独泛指大数量时则是“可数概数名词”（故 hundreds of + 名词复数）。',
    extension_tip:
      '追问变式：特例拓展——“这三百名学生中的两个”为什么可以说 two of the three hundred students？（答案：当后面名词前带有 the / these / our 等特指词表“其中一部分”时才用 of，但 hundred 依然绝不加 -s！）',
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
    misconception_hint: "注意空后是复数 schoolbags 且破折号后明确说明“艾玛的是粉色、格蕾丝的是蓝色”（两人各自拥有），必须在两个人名后分别加 's！",
    solving_tip: '先看被修饰名词 schoolbags 是单数还是复数，再看破折号后的语境是“两人合背一个包”还是“一人一个包”。',
    explanation:
      "① 提取单复数与语境信号：前句指出 those two schoolbags（那两个书包），空后核心名词 schoolbags 为复数，且破折号后明确交代“艾玛的是粉色的，格蕾丝的是蓝色的”。\n② 判定共有还是各有：两人各自拥有自己的书包，适用“各自拥有分别加 's”规则。\n③ 写出标准形式：在 Emma 和 Grace 后面各自加上 's，即 Emma's and Grace's（整句等同于 Emma's schoolbag and Grace's schoolbag）。",
    pitfall_summary: "很多同学一看到“A and B”不看后面名词单复数就直接只在 B 后面加 's，写成 *Emma and Grace's schoolbags，造成“两人共同拥有复数个书包”的语义错位。",
    core_understanding:
      "“共有 vs 各有”其实是省略现象：A's (bag) and B's bags 中前一个 bag 被省去，所以保留两个 's 且后接复数名词；而两人合用一物本身只有一个名词，A and B 整体打包作为一个拥有者，故只在末尾加一个 's。",
    extension_tip:
      "追问变式：如果把句子改成“那位女士是艾玛和格蕾丝两姐妹的妈妈”，括号里的 (Emma and Grace) 该怎么变？（答案：Emma and Grace's，因为亲姐妹俩共用同一位妈妈 woman/mother，是单数共有！）",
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
    misconception_hint: '表示“在第二十层楼”必须用序数词；整十数词变序数词口诀是“整十 y 变 ie 再加 th”，不要写成 *twentyth！',
    solving_tip: '看到“on the ___ floor（在第几层楼）”确定序数词，空前已有 the，只需专注整十数 twenty 变序数词的词尾变化。',
    explanation:
      '① 确定数词类别：短语“on the + 序数词 + floor”表示“在第……层楼”，且空前已经给出了定冠词 the，故空格只需填 twenty 对应的序数词单字。\n② 套用基变序口诀：twenty 是以“辅音字母 + y”结尾的整十基数词，遵循“整十 y 变 ie 再加 th”规则：先把词尾 y 改为 ie（twentie-），再加 th。\n③ 核对拼写无误：twentieth（共 9 个字母，中间是 tie 而不是 ty）。',
    pitfall_summary: '常见错误拼写有三种：① 忘了变 y 为 ie 直接写成 *twentyth；② 漏掉 e 写成 *twentith；③ 空前明明已经有 the 还多此一举填成 *the twentieth。',
    core_understanding:
      '所有以 -ty 结尾的整十基数词（twenty ~ ninety）变序数词完全遵循同一模板：-ty 一律变成 -tieth（twentieth, thirtieth, fortieth, fiftieth...），记住一个就打通八个！',
    extension_tip:
      '追问变式：如果是“在第二十一层楼（21 楼）”，twenty-one 变序数词是两个词都变还是只变个位？（答案：几十几只变个位，写作 twenty-first，不能写成 *twentieth-first！）',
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
    misconception_hint: "这句话三处所有格全部完全正确！复数以 s 结尾的 teachers 和 twenty minutes 只加撇号 '，不规则复数 children 不以 s 结尾则加 's。",
    solving_tip: '逐一检验三处撇号前后的字母：teachers、children、twenty minutes 各自是不是以复数 -s 结尾？',
    explanation:
      "① 检查第一处 Teachers' Day：教师节是全体老师的节日，复数 teachers 以 -s 结尾，变所有格只在词尾加撇号 '，写法正确。\n② 检查第二处 Children's Day：儿童节中 child 的不规则复数是 children，词尾不以 -s 结尾，变所有格必须加 's，写法正确。\n③ 检查第三处 twenty minutes' walk：“步行二十分钟的路程”中 twenty 大于 1，minute 先变复数 minutes（以 -s 结尾），再变时间所有格只加撇号 '，写法正确。\n④ 三处高频考点全部准确，因此判断为正确（true）。",
    pitfall_summary: "不少同学做判断题看到三个撇号位置忽前忽后就怀疑有错，尤其容易误以为时间不能用 's 所有格；其实“数词 + 时间复数' + walk/drive”是非常地道的时间距离所有格。",
    core_understanding:
      "英语撇号所有格只有一条极简底层判定标准——不管单数还是复数，只看这个词变完单复数后“末尾字母是不是复数词尾 s”：是复数 s 就只打 '，不是就加 's。",
    extension_tip:
      "追问变式：如果是“步行一分钟的路程”和“三八国际妇女节”，撇号该怎么打？（答案：one minute's walk——单数加 's；Women's Day——不规则复数 women 不以 s 结尾，加 's！）",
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
        misconception: 'nine 变序数词违背了“九去 e”规则，多保留了字母 e，正确拼写应为 ninth',
      },
      {
        key: 'B',
        label: "Lucy and Lily's bedroom is bright and has one big window.",
      },
      {
        key: 'C',
        label: 'More than five thousands visitors came to the flower show yesterday.',
        misconception: 'thousand 前有具体数字 five，表确数时词尾绝不能加 -s，应为 five thousand visitors',
      },
      {
        key: 'D',
        label: 'Thousands of birds fly south in autumn, and March 8th is Women\'s Day.',
      },
    ],
    correct_options: ['B', 'D'],
    misconception_hint: '重点排查 A 项“第九”有没有去 e、C 项具体数字 five 后面的 thousand 能不能加 -s！',
    solving_tip: '带着四大排查清单逐项过筛：① 九去 e 了吗？② 共有单数只加后一人吗？③ 具体数字后无 s 吗？④ 概数有 s 有 of 且不规则复数加 \'s 吗？',
    explanation:
      "① A 项错误：nine 变序数词必须去掉末尾不发音的 e 再加 th，写作 ninth 而非 *nineth（注意对比 nineteenth 有 e，唯独 ninth 无 e！）。\n② B 项正确：后接单数名词 bedroom is... 说明两姐妹合住同一间卧室，共有只在后一人 Lily 后加 's（Lucy and Lily's bedroom）。\n③ C 项错误：five 是具体数字（即使前面有 more than“超过五千”也依然修饰具体数词 five），thousand 绝不能加 -s，应为 five thousand visitors。\n④ D 项正确：Thousands of birds（概数有 s 有 of）与 Women's Day（不规则复数 women 加 's）全部正确。综上选 B、D。",
    pitfall_summary: '最隐蔽的两个软肋：① 学生记住 nineteen / nineteenth 有 e，就顺手把 ninth 也写成 *nineth；② 看见 C 项句首有 More than 以为变成概数了，其实只要紧挨着 five，thousand 就不加 -s。',
    core_understanding:
      '判断 hundred / thousand 加不加 -s，唯一标准是看它紧前面有没有具体数词（one, five, several 等），与更前面的 about / over / more than 等约数副词无关。',
    extension_tip:
      '追问变式：数字 8 变序数词“第八”该怎么拼？为什么不能写成 *eightth？（答案：eighth——“八去 t 再加 th”，因为 eight 本身以 t 结尾，直接补 h 即可，绝不双写 t。）',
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
    misconception_hint: "主语 This Sunday 居首，系动词 is 紧随其后；表语名词短语按“名词所有格 my cousin's + 序数词 twenty-first（省去 the）+ 核心名词 birthday party.”排列。",
    solving_tip: '先定主语（首字母大写 This Sunday）和句尾（带句号 birthday party.），再排中间“系动词 + 谁的 + 第几个”。',
    explanation:
      "① 首尾锚定：s2（\"This Sunday\"）首字母大写且无句号，作全句主语排第 1 位；s3（\"birthday party.\"）带句末句号，作核心表语名词排第 5 位。\n② 衔接系动词：主语 This Sunday 是单数，后接系动词 s4（\"is\"）排第 2 位。\n③ 排列限定词与序数词：名词所有格 s5（\"my cousin's\"）属于中心限定词，必须放在序数词 s1（\"twenty-first\"，几十几只变个位且因前有所有格而省去 the）之前，共同修饰 birthday party。\n④ 通读检验：\"This Sunday is my cousin's twenty-first birthday party.\" 结构严谨唯一。",
    pitfall_summary: "部分学生会把序数词 twenty-first 放到所有格 my cousin's 前面；记住英语限定词先后规则：“谁的（my / Tom's）”永远排在“第几个（序数词）”和“多少个（基数词）”前面。",
    core_understanding:
      '英语名词前多个修饰语的固定排队顺序为：中心限定词（冠词 the / 物主代词 my / 名词所有格 cousin\'s）→ 序数词（twenty-first）→ 基数词 → 形容词 → 核心名词。',
    extension_tip:
      '追问变式：怎么用英语表达“我的前三节英语课”？（答案：my first three English lessons——物主代词 my 省去 the，且“序数词 first 在前、基数词 three 在后”！）',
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
    misconception_hint: "注意去掉干扰项 R2（*Womens' 和 *eightth 两处全错：不规则复数 women 加 's，eight 变序数词八去 t 写作 eighth）！",
    solving_tip: '先通过单复数 study / studies 精准区分“合用一间”与“各自两间”，再检验复数时间所有格与不规则复数节日＋序数词拼写。',
    explanation:
      "① 先识破淘汰干扰项 R2：women 是不以 s 结尾的不规则复数，所有格绝不能写 *Womens'；且 eight 变序数词遵循“八去 t”，绝不能双写 t 拼成 *eightth。\n② L1“两姐妹合用的一间书房”：单数共有只在后一人 Lily 加 's，后接单数名词 study → R3（Lucy and Lily's study）。\n③ L2“各自拥有的两间书房”：各自拥有分别加 's，且 study（辅音字母 + y）变复数 studies → R5（Lucy's and Lily's studies）。\n④ L3“步行十五分钟的路程”：fifteen minutes 以复数 -s 结尾，所有格只加撇号 ' → R1（fifteen minutes' walk）。\n⑤ L4“三月八日国际妇女节”：Women's Day 与 March the eighth 拼写完全正确 → R4。",
    pitfall_summary: "配对 L1 与 L2 时若只扫一眼人名不看末尾 study 与 studies 的单复数，极易把共有和各有交叉配反；同时 R2 专门埋设了 *Womens' 和 *eightth 双重迷惑拼写。",
    core_understanding:
      "名词所有格与数词变形不是孤立死记的碎片，它们共同遵循“先定单复数/基序数，再按词尾形态做最小无冗余变形”（已以复数 s 结尾不重复加 s，已以 t 结尾的 eight 不重复加 t）。",
    extension_tip:
      '追问变式：除了 fifteen minutes\' walk，英语里还能用连字符复合形容词怎么表达“一次十五分钟的步行”？（答案：a fifteen-minute walk——注意加连字符作定语时 minute 必须用单数且无撇号！）',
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
        misconception: '虽然去掉了多余的 the，但受 four 误导把 fortieth 错拼成了带字母 u 的 *fourtieth',
      },
      {
        key: 'B',
        label: '改为 "This Sunday is my mother\'s fortieth birthday."',
      },
      {
        key: 'C',
        label: '改为 "This Sunday is the my mother\'s fortieth birthday."',
        misconception: "名词所有格 my mother's 与定冠词 the 属于互斥限定词，调换先后位置依然不能同时连用",
      },
      {
        key: 'D',
        label: '改为 "This Sunday is my mother\'s fortyth birthday."',
        misconception: '整十基数词 forty 变序数词必须遵守“整十 y 变 ie 再加 th”，不能直接保留 y 加 th',
      },
    ],
    correct_option: 'B',
    misconception_hint: "既要看出 step2 里名词所有格 my mother's 与定冠词 the 重复冲突，订正时还要守住 fortieth“既无 u、且 y 变 ie 加 th”的拼写规则！",
    solving_tip: '逐句核验本节四大规则：step1 查 eighth 与 the；step2 查所有格后有没有多写 the 及 40 的序数词拼写；step3 查概数；step4 查共有所有格。',
    explanation:
      "① 核查第一步：eight 遵循“八去 t 加 th”变为 eighth，前加定冠词 the 表示“在第八层楼（on the eighth floor）”，完全正确。\n② 核查第二步（定位最早错误）：fortieth 拼写本身正确（无 u 且 y 变 ie 加 th），但序数词前已经有名词所有格限定词 my mother's，绝不能再保留定冠词 the，写成 *my mother's the fortieth 属于限定词叠用错误。\n③ 核查第三、四步：hundreds of beautiful flowers（概数有 s 有 of）以及兄妹俩合送同一本相册单数共有 Tom and Amy's special gift 均完全正确。\n④ 比对订正选项：A 多写了 u（*fourtieth），C 仍保留了冲突的 the，D 未把 y 变 ie（*fortyth），唯独 B 项既去掉了 the 又拼对 fortieth，故选 B。",
    pitfall_summary: '很多同学能一眼看出 step2 里的 the 多余，却在选订正项时手滑选了带 u 的 A（*fourtieth），可见“去 the”与“forty/fortieth 无 u”常作为连环双陷阱同题考查。',
    core_understanding:
      '这道四步找错题完整复盘了本节四大支柱：① 基变序特殊拼写（eighth / fortieth）；② 序数词前 the 与物主代词/所有格互斥；③ hundreds of 概数；④ A and B\'s 共有所有格。',
    extension_tip:
      '追问变式：如果兄妹俩“各自亲手画了一幅画”送给妈妈，step4 里的句子该怎么改？（答案：These two paintings are Tom\'s and Amy\'s special gifts for Mum.——各自拥有分别加 \'s，且名词用复数！）',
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
