import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 课程扩充教研组（双人核验）',
  date: '2026-12-08',
};

const TOPICS: Topic[] = [
  {
    id: 'eng.result-purpose-clauses',
    subject: 'english',
    name: '结果与目的状语从句（so...that vs such...that 含数量词特例）与 too...to / enough 转换',
    grade: 8,
    stage: '初中',
    module: 'eng_clauses',
    standard:
      '精准区分 so...that 与 such...that（含 many/much/few/little 数量特例与 little 表“小”的例外），熟练掌握否定结果从句与 too...to / not...enough to 三向同义转换及 so that 目的从句',
    curriculum_ref:
      "人教版初中英语（2024）八年级下册 Unit 3（so that）、Unit 6（so … that）；too … to / enough to 为拓展转换；英语课标（2022）三级复合句语法",
    mastery:
      '能剥离 that 从句按中心词直接选出 so / such（严防不可数名词前多加 a，遇数量四词强制改用 so），准确完成 too...to（不重复尾宾 it）与 adj. + enough to do（enough 必后置）及 in order to 转换',
    study_guide: {
      concept_plain:
        "so…that 和 such…that 都表示“如此……以至于……”：so 后面接形容词或副词；such 后面接名词（可数名词单数前加 a/an，不可数名词和复数名词前不加）。但名词前有 many、much、few、little（表示数量）时，要用 so（如 so little time）；little 表示“小的”时仍用 such（such little sheep）。“太……而不能……”可以改写成 too…to do 或 not + 形容词 + enough to do。so that 表示目的（“为了”），相当于 in order to do。",
      core_rules: [
        '中心词判据公式：so + adj./adv. + that（或 so + adj. + a/an + 单数名词）；such + a/an + adj. + 单数名词 + that，such + adj. + 不可数/复数名词 + that（严禁加 a！）。',
        '“两多两少”特例规则：名词前有 many / much / few / little 表“数量多少”时一律用 so 绝不用 such；仅当 little 表“小的/年幼的”（如 such little sheep）时仍用 such。',
        '否定结果三向转换：so + adj. + that + 主语 + can’t/couldn’t + do ⇄ too + adj. + (for sb) + to do（不加 not，逻辑宾语同主语时删去尾宾 it）⇄ not + 反义形容词 + enough + (for sb) + to do（enough 必放形容词后！）。',
        '分家表结果、连写表目的：so ... that ... 中间夹词表“如此……以至于……”（结果）；so that 连写表“为了、以便”（目的，从句常含 can/could/will，等价于 in order to do）。',
      ],
      steps: [
        '第一步遮住 that 从句找中心词：看 that 前面被修饰部分的终点——落在形容词或副词上填 so（注意“so + adj. + a/an + 单数名词”语序）；落在名词上准备填 such，并核查不可数名词（weather, advice, music）前绝不能有 a/an。',
        '第二步扫描“两多两少”拦截器：一旦名词前出现 many / much / few / little，立即判断词义——表“多少”强制填 so（so much homework, so little time）；表“体型小或年纪小”才填 such（such little children）。',
        '第三步三向转换核查三件事：① 原形容词变 not...enough 时必须换成反义词，且 enough 放在形容词后面（old enough）；② 主从句主语不一致时必须补 for sb；③ 不定式的逻辑宾语若就是句子主语，句末绝不能再写 it。',
        '第四步辨认目的状语从句：见到连写的 so that 且从句含 can / could / will / may / wouldn’t 时，按“为了”理解；主从句主语一致时可同义替换为 in order (not) to + 动词原形。',
      ],
      pitfall:
        '四大高频丢分错误：① 在不可数名词前画蛇添足写成 such a fine weather；② 忘记数量词特例写成 such much homework 或 such little time；③ 把 enough 放到形容词前面写成 enough old；④ 简单句转换句末多留代词写成 The box is too heavy for me to carry it。',
      parent_tip:
        "问孩子：“这么少的时间”和“这么小的羊”分别用 so 还是 such？（so little time，这里 little 表示数量少；such little sheep，这里 little 表示个头小）能说出理由，说明最容易错的特殊情况掌握了。",
      worked_example: {
        problem:
          '按要求完成填空与同义句转换：① There was ______ (so / such) much noise outside that Leo couldn’t fall asleep. ② Ms. Wang gave us ______ (such / such a) helpful advice that we solved the conflict quickly. ③ 同义句改写：The puzzle was so difficult that little Tim couldn’t work it out. → The puzzle was ______ difficult ______ little Tim ______ work out.',
        walkthrough: [
          '审第 ① 题：that 前中心词虽是不可数名词 noise，但前面有表示“数量多”的 much，触发“两多两少归 so”规则 → 填 so。',
          '审第 ② 题：that 前中心词是 advice（建议），属于高频不可数名词，前面没有数量词，不能加不定冠词 a → 填 such。',
          '审第 ③ 题：so + adj. + that...couldn’t 转换为简单句 too...to 结构；原句主语是 The puzzle，从句主语是 little Tim，主语不同需用 for 引出逻辑主语（for little Tim），后接 to work out。',
          '尾宾复查：第 ③ 题不定式 to work out 的逻辑宾语就是主语 The puzzle，简单句末尾绝不能再抄原从句的 it，验证无误。',
        ],
        answer: '① so　② such　③ too; for; to（句末严禁保留 it）',
      },
      mistake_contrast: {
        wrong: 'The suitcase is too heavy for my grandma to lift it, because she isn’t enough strong.',
        correct: 'The suitcase is too heavy for my grandma to lift, because she isn’t strong enough.',
        analysis:
          '一句踩中两大核心易错点：① too...to 简单句中，不定式 to lift 的逻辑宾语已经是主语 The suitcase，句末再写 it 造成宾语重复，必须删去；② enough 修饰形容词或副词时必须后置，应说 strong enough 而绝不能说 enough strong。',
      },
      quick_checks: [
        {
          question: '为什么说“such fine weather”不能加 a，而改成“so fine a day”又必须有 a 且放在 fine 后面？',
          answer:
            '因为 weather 是不可数名词，用 such 修饰时绝不能加 a；而 day 是可数名词单数，必须带冠词 a，且用 so 时只能套用“so + 形容词 + a/an + 单数名词”结构（等价于 such a fine day）。',
        },
        {
          question: '“He got up early so that he could catch the train.”里的 so that 是结果还是目的？能换成什么简单句结构？',
          answer:
            '连在一起的 so that 搭配 could 表示“为了赶上火车”，引导目的状语从句；因主从句主语都是 He，可同义替换为 He got up early in order to catch the train。',
        },
      ],
    },
    verify: V,
  },
  {
    id: 'eng.participle-adj-word-form',
    subject: 'english',
    name: '-ing/-ed 分词形容词（令人… vs 感到…）与高频构词法词缀转换',
    grade: 8,
    stage: '初中',
    module: 'eng_foundation',
    standard:
      '精准辨析 -ing（令人……的）与 -ed（感到……的，含修饰人的 look/voice 等特例）分词形容词，掌握高频名/形/副词后缀转换、-ly 拼写特例（truly/terribly/politely）及否定反义前缀',
    curriculum_ref:
      '人教版初中英语（2024）八年级上册至九年级下册 Vocabulary 构词专栏 & 九年级下册附录五《构词法》；英语课标（2022）三级词法与派生构词',
    mastery:
      '破除“物用 -ing、人用 -ed”死板规则（能准确区分 a boring speaker 与 an excited voice），语法填空先析句子成分定词性、再判正反逻辑选前缀，零拼写失误写出 truly / terribly / happily / safety / decision 并识破 friendly 等 -ly 形容词',
    study_guide: {
      concept_plain:
        "由表示情感的动词变来的形容词有两种：-ing 形式表示“令人……的”，可以修饰事物或人（a boring speech、a boring speaker）；-ed 形式表示“（人）感到……的”，修饰人或人的表情、声音等（an excited look、an excited voice）。构词法方面：后缀常常改变词性，如 -ment、-tion、-ness、-ty 构成名词，-ful、-less、-y、-al、-ous 构成形容词，-ly 构成副词；前缀 un-、im-、in-、dis- 等通常只改变词义（变成相反意思），不改变词性。",
      core_rules: [
        '-ing / -ed 判据：表示“令人……的”用 -ing（amazing news，a tiring trip，a boring speaker）；表示“（人）感到……的”用 -ed（feel relaxed，且修饰人的 look / voice / smile / expression 一律用 -ed！）。',
        '名形派生高频后缀：动/形变名词认准 -ment（achievement）、-tion/-sion（invention, decision）、-ness（kindness）、-ty（safety）；名变形认准 -ful/-less（careful/careless）、-y（lucky, healthy）、-al（traditional）、-ous（dangerous）。',
        '形容词变 -ly 副词拼写规则：一般直加 -ly（politely, widely 保留 e！）；辅音 + y 改 ily（happily, heavily）；辅音字母 + le 结尾（如 -ble/-ple/-tle）去 e 改 y（terribly, possibly, comfortably, simply, gently）；初中最常考的去 e 特例是 true → truly（另有 whole → wholly、due → duly）！',
        '“假副词”与反义前缀警报：friendly / lovely / lonely / lively / daily 虽以 -ly 结尾却是纯正形容词（绝不能直接修饰实义动词）；高频否定前缀牢记 unhappy、impolite / impossible、dishonest、incorrect。',
      ],
      steps: [
        '第一步剥句子骨架定词性：看空格担当的成分——冠词/物主代词/介词后缺主语或宾语填名词；系动词（be/feel/look/seem）后或名词前作定表填形容词；修饰实义动词、形容词或放句首修饰全句填副词。',
        '第二步遇情感词追问“散发还是感受”：切忌一见人就填 -ed、一见物就填 -ing！问自己它是“令别人产生这种感觉”（填 -ing）还是“人内心的感受或流露在 voice / look 上的情绪”（填 -ed）。',
        '第三步通读上下文查正负逻辑与单复数：词性确定后，必须找 without / fail / never / but 等线索核对是否要加 un-/im-/in-/dis- 或换 -less 反义词；若填可数名词还要核对单复数。',
        '第四步落笔前过“-ly 拼写安检”：写副词时逐一排查“是不是 true → truly（去 e）？是不是辅音 + le（-ble/-ple/-tle）结尾 → 去 e 改 y？是不是辅音 + y → 改 ily？是不是 polite / wide → 保 e 直加 ly？”',
      ],
      pitfall:
        '四大高频失分陷阱：① 把“激动的声音”错写成 an exciting voice（声音流露人的感受应用 excited）；② 拼写错写成 truely、terriblely、heavyly 或 politey；③ 把 friendly / lonely 当副词直接修饰动词（如 treated us friendly）；④ 语法填空中只变了词性却漏加否定前缀（如该填 impossible 却填了 possible）。',
      parent_tip:
        "问孩子：“激动的表情”是 exciting look 还是 excited look？（excited look，表情反映的是人的感受）true、terrible、polite 变成副词怎么拼？（truly、terribly、politely）都答对，说明这一节掌握了。",
      worked_example: {
        problem:
          '用括号内所给单词的适当形式填空：① When Emma heard the ______ (surprise) news, she shouted in an ______ (excite) voice. ② It is ______ (honest) to copy others’ homework, and only hard work can ______ (true) bring progress.',
        walkthrough: [
          '审第 ① 题两空情感词：第一空修饰 news，指消息本身“令人惊讶的”，填 surprising；第二空修饰人的 voice（嗓音），流露的是 Emma 内心“感到激动的”情绪，不能按“物用 -ing”死套，填 excited。',
          '审第 ② 题第一空：It is + adj. + to do 句型需要形容词，结合“抄别人作业”的负面语境，需给 honest 加反义前缀 dis- → 填 dishonest。',
          '审第 ② 题第二空：空格位于情态动词 can 与实义动词 bring 之间，修饰动词 bring 需用副词。',
          '拼写复查：true 变副词属于必去 e 的特例，写作 truly（绝不可写 truely）。',
        ],
        answer: '① surprising; excited　② dishonest; truly',
      },
      mistake_contrast: {
        wrong: 'Our new neighbor greeted us friendly, and we were truely moving by her kindness.',
        correct: 'Our new neighbor greeted us in a friendly way, and we were truly moved by her kindness.',
        analysis:
          '一句浓缩三处常考错点：① friendly 虽以 -ly 结尾却是形容词而非副词，不能直接修饰动词 greeted，应改为 in a friendly way（或 warmly）；② true 变副词必须去 e 拼作 truly；③ 主语 we 是“感到感动”，应用 -ed 形容词 moved 而非“令人感动的” moving。',
      },
      quick_checks: [
        {
          question: '同样修饰人，“Mr. Brown is a boring speaker.”和“Mr. Brown feels bored.”意思有什么本质区别？',
          answer:
            'a boring speaker 用 -ing 表示“布朗先生讲课枯燥、令听众感到无聊”（描述他带给别人的感受）；feels bored 用 -ed 表示“布朗先生自己内心感到无聊”。',
        },
        {
          question: '为什么 terrible 和 possible 变副词要去 e 改 y（terribly, possibly），而 polite 和 wide 变副词却保留 e（politely, widely）？',
          answer:
            '以辅音字母加 -le（如 -ble / -ple / -tle）结尾的形容词变副词时统一去 e 改 y；而一般以“元音 + 辅音 + 不发音 e”结尾的形容词（除 true → truly 等极个别特例外）直接保留 e 加 -ly。',
        },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  { from: 'eng.sentence-skeleton', to: 'eng.result-purpose-clauses', strength: 'hard', reason: '精准区分 so + adj./adv. + that 与 such + (a/an) + adj. + n. + that，核心是先剥离 that 从句识别中心词是形容词/副词还是名词短语', verify: V },
  { from: 'eng.nouns-count-plural', to: 'eng.result-purpose-clauses', strength: 'hard', reason: 'such a/an 搭配可数单数、such 零冠词搭配不可数/复数（such fine weather），且遇 many/much/few/little 表数量多少时强制改用 so（so little time）', verify: V },
  { from: 'eng.non-finite-verbs', to: 'eng.result-purpose-clauses', strength: 'hard', reason: '结果状语从句 so...that...can\'t... 与简单句 too + adj. + (for sb) to do / not + 反义adj. + enough to do 的同义转换直接调用不定式结构', verify: V },
  { from: 'eng.sentence-skeleton', to: 'eng.participle-adj-word-form', strength: 'hard', reason: '语法填空词形转换第一步必须根据句子骨架判定空格处需要名词（作主宾）、形容词（作定表）、副词（修饰动词/形容词/整句）还是反义前缀', verify: V },
  { from: 'eng.adj-adv-comparative', to: 'eng.participle-adj-word-form', strength: 'soft', reason: '双音节与多音节 -ing/-ed 分词形容词（more exciting / the most interested）及形容词变 -ly 副词拼写规律与比较等级词法一脉相承', verify: V },
];

const QUESTIONS: Question[] = [
  // ==================== Topic 1: eng.result-purpose-clauses (9 questions) ====================
  {
    id: 'q.eng.result-purpose-clauses.1',
    topic_id: 'eng.result-purpose-clauses',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '对比填空：It is ______ fine weather today, but we have ______ little free time that we can’t go camping by the lake.',
    options: [
      {
        key: 'A',
        label: 'such a; so',
        misconception: 'weather（天气）是不可数名词，前面严禁加不定冠词 a，应直接用零冠词的 such fine weather。',
      },
      {
        key: 'B',
        label: 'such; so',
      },
      {
        key: 'C',
        label: 'so; such',
        misconception: '两空恰好颠倒：第一空中心词是名词 weather 应用 such；第二空含表示数量少的 little 必须用 so。',
      },
      {
        key: 'D',
        label: 'such; such',
        misconception: '忽略了数量词特例：当名词前有 many / much / few / little 表示“多少”时，一律用 so 绝不用 such。',
      },
    ],
    correct_option: 'B',
    solving_tip:
      '先分别找两空后面的中心词 weather 与 time，再重点检查不可数名词冠词禁忌和 little 表示“数量少”的特例。',
    explanation:
      '① 看第一空：被修饰部分的中心词是名词 weather（天气），属于不可数名词，前面既无数量词也绝不能加不定冠词 a，套用“such + adj. + 不可数名词”结构，填 such（排除 A、C）。② 看第二空：虽然中心词也是不可数名词 time，但前面出现了表示“数量少”的 little（空闲时间太少），触发中考规则“many / much / few / little 表数量多少时一律用 so 不用 such”，填 so（排除 D）。③ 代入复查：such fine weather 与 so little free time that... 语法严丝合缝，故选 B。',
    pitfall_summary:
      '最易顺口误选 such a fine weather（不可数名词加了 a）或看到名词 time 就惯性填 such（漏看前面的数量词 little）。',
    core_understanding:
      'such 管名词短语（不可数/复数零冠词），但一旦名词前有 many / much / few / little 表数量多少，控制权立刻移交给 so。',
    extension_tip:
      '变式追问：若把第一空改为“______ fine a day”，该填 such 还是 so？答案：填 so（套用“so + 形容词 + a/an + 可数单数”结构，等价于 such a fine day）。',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'such + adj. + uncountable noun (weather, no article a); so + little (quantity) + uncountable noun (time)',
    },
    verify: V,
  },
  {
    id: 'q.eng.result-purpose-clauses.2',
    topic_id: 'eng.result-purpose-clauses',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '请填入一个最恰当的词（so 或 such）：Look at the grassland! They are ______ little sheep that all the children want to take photos with them.',
    accepted_answers: ['such'],
    case_sensitive: false,
    placeholder: '请填入 so 或 such',
    misconception_hint: '仔细看主谓 They are 和复数 sheep：这里的 little 表示“数量少”还是“小小的/年幼的”？',
    solving_tip:
      '看到 little + 名词不要盲目填 so！先看名词 sheep 的单复数和句意，辨别 little 到底表“数量少”还是“体型小”。',
    explanation:
      '① 审主谓与单复数：句首是 They are，说明后面单复同形的 sheep 在此处是可数名词复数（“它们是……”）。② 辨析 little 词义：修饰可数名词复数若想表达“数量少”只能用 few，绝不可能用 little；因此这里的 little 是普通描绘性形容词，意为“小小的、年幼可爱的”（如此小的小绵羊）。③ 套用核心规则：只有当 little 表“数量少”（修饰不可数名词，如 so little water）时才用 so；当 little 表“小的/年幼的”修饰复数名词时，完全遵循“such + adj. + 复数名词 + that”常规结构，故必须填 such。',
    pitfall_summary:
      '机械死记“看见 little 就填 so”，没有区分 little 表“数量少”（加不可数名词用 so）与表“小的”（加名词用 such）。',
    core_understanding:
      '语法特例看本质语义：只有“数量多少词”（many/much/few/表少量的 little）才归 so，表性状大小的普通形容词修饰名词一律归 such。',
    extension_tip:
      '对比追问：“There is ___ little milk left in the bottle that...”填什么？答案：填 so（milk 不可数，此处 little 表“数量极少”）。',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'little meaning small/young before plural countable noun sheep takes such (such little sheep)',
    },
    verify: V,
  },
  {
    id: 'q.eng.result-purpose-clauses.3',
    topic_id: 'eng.result-purpose-clauses',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '选择语法完全正确的一项：Dr. Chen gave ______ that every student took notes carefully ______ they could share the ideas at home.',
    options: [
      {
        key: 'A',
        label: 'so a lively talk; so that',
        misconception: 'so 搭配单数可数名词时语序必须为“so + 形容词 + a/an + 单数名词”（so lively a talk），a 不能紧跟 so。',
      },
      {
        key: 'B',
        label: 'such lively talk; in order to',
        misconception: 'give a talk 中的 talk（讲座）为可数单数不能漏掉冠词 a，且 in order to 后不能接完整主谓从句。',
      },
      {
        key: 'C',
        label: 'so lively a talk; in order to',
        misconception: 'in order to 后面只能接动词原形，不能引导含主语 they 和情态动词 could 的目的状语从句。',
      },
      {
        key: 'D',
        label: 'so lively a talk; so that',
      },
    ],
    correct_option: 'D',
    solving_tip:
      '第一空核对单数可数名词 talk 在 so 与 such 下的冠词位置，第二空看横线后是“动词原形”还是“主谓完整的从句”。',
    explanation:
      '① 审第一空：give a talk（做一场报告）中 talk 是可数名词单数，用 such 应写为 such a lively talk，用 so 则必须把形容词提到冠词前写为 so lively a talk（排除语序错误的 A 和漏掉冠词 a 的 B）。② 审第二空：横线后 they could share the ideas at home 是含主语 they 和情态动词 could 的完整从句，表达“以便他们回家分享观点”的目的；in order to 后只能接动词原形，引导目的状语从句必须用连写的 so that（排除 C）。③ 综合两空，唯一完全正确的是 D。',
    pitfall_summary:
      '一怕把“so + adj. + a/an + n.”记串成“so a + adj. + n.”；二怕只看中文“为了”就不看后面是从句还是动词原形乱选 in order to。',
    core_understanding:
      'so lively a talk ≡ such a lively talk；连词 so that + 目的从句（主语 + can/could + do）与短语 in order to + 动词原形分工明确。',
    extension_tip:
      '变式追问：如何把后半句“so that they could share the ideas”改写为含 in order to 的简单句？答案：in order to share the ideas（主从句主语都是学生时可省主语直接接原形）。',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'so + adj. + a + singular noun (so lively a talk) + that result clause; so that + clause with could for purpose',
    },
    verify: V,
  },
  {
    id: 'q.eng.result-purpose-clauses.4',
    topic_id: 'eng.result-purpose-clauses',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '同义句转换（在横线上填入两个英文单词，中间空一格）：My cousin is so young that he can’t ride an electric bike to school. → My cousin isn’t ______ ______ to ride an electric bike to school.',
    accepted_answers: ['old enough'],
    case_sensitive: false,
    placeholder: '请填入两个英文单词（如 tall enough）',
    misconception_hint: 'so + adj. + that...can’t 变 isn’t...to do 时：形容词要不要变反义词？enough 放在形容词前还是后？',
    solving_tip:
      '看到原句 so young that...can’t 变否定简单句 isn’t...to do，牢记两步动作：“原形容词翻反义 + enough 站后面”。',
    explanation:
      '① 分析原句语义：“表弟太小了，以至于不能骑电动车上学”（so young that he can’t...）。② 转换为 not...enough to do 结构：既然前面已经有了否定词 isn’t（“不够……”），原句的形容词 young（年幼的）就必须转换为反义词 old（年长的），表示“还不够大”。③ 确定 enough 语序：enough 修饰形容词或副词时必须放在被修饰词的后面，绝不能写成 enough old，只能写成 old enough。④ 核对主语：主从句主语均为 My cousin / he，无需额外添加 for sb，故填 old enough。',
    pitfall_summary:
      '常见两种错填：一是忘记把 young 换成反义词写成 young enough（句意变成“不够小”，完全反了）；二是按中文语序错写成 enough old。',
    core_understanding:
      '三种等价转换：so young that he can’t do ≡ too young to do ≡ not old enough to do，三句表达同一事实。',
    extension_tip:
      '变式追问：若把这句改成 too...to 结构该怎么说？答案：My cousin is too young to ride an electric bike to school.（注意 too 后保留原词 young，且 to 前不加 not）。',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'so young that he can’t do = not old enough to do (antonym adjective old + post-positioned enough)',
    },
    verify: V,
  },
  {
    id: 'q.eng.result-purpose-clauses.5',
    topic_id: 'eng.result-purpose-clauses',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【病句辨析】判断下列同义句改写是否正确：原句“The wooden bookcase was so heavy that Leo couldn’t move it alone.” 改写为简单句：“The wooden bookcase was too heavy for Leo to move it alone.”',
    correct_boolean: false,
    misconception_hint: '在简单句里，不定式 to move 的逻辑宾语是谁？句末的代词 it 该留还是该删？',
    solving_tip:
      '检查 so...that 改写成的 too...to 简单句时，必须盯紧句末有没有和句子主语指代同一个事物的多余宾语代词 it / them。',
    explanation:
      '① 对比复合句与简单句骨架：原句是主从复合句，that 引导的是一个独立完整的从句（Leo couldn’t move it alone），从句里的及物动词 move 必须带宾语 it 指代书柜。② 检查改写后的简单句：改写句“The wooden bookcase was too heavy for Leo to move...”只有一套主谓，不定式 to move 的逻辑宾语直接回指整句主语 The wooden bookcase。③ 找出冗余病灶：句末若再保留 it，就相当于对同一个主语重复充当了两次宾语，在英语语法中属于典型的尾宾冗余错误；正确改写必须删去 it，写作“The wooden bookcase was too heavy for Leo to move alone.”，故原改写错误（false）。',
    pitfall_summary:
      '从复合句改简单句时最容易原封不动照抄从句后半截，把指代主语的 it / them 一并抄下来而浑然不觉。',
    core_understanding:
      '复合句中 that 从句结构独立必须补齐宾语 it；简单句 too...to / enough to 中主语已兼任不定式的逻辑宾语，绝不重复写代词。',
    extension_tip:
      '进阶追问：若原句是“The chair was so small that Grandpa couldn’t sit on it.”，改成 too...to 时介词 on 要删吗？答案：删 it 但必须保留介词 on（too small for Grandpa to sit on），因为 sit 是不及物动词！',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'in S + be + too + adj. + for sb + to do, trailing object pronoun it coreferential with S must be omitted',
    },
    verify: V,
  },
  {
    id: 'q.eng.result-purpose-clauses.6',
    topic_id: 'eng.result-purpose-clauses',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '下列四个句子中，状语从句或同义不定式结构完全正确的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label: 'There were so many visitors in the science hall that we had to wait in line.',
      },
      {
        key: 'B',
        label: 'Clara set out early this morning in order to she could catch the first ferry.',
        misconception: 'in order to 中的 to 是不定式符号（构成 in order to do 表目的的不定式短语），后面只能接动词原形 catch；要接完整从句，必须改用连词 so that 或 in order that。',
      },
      {
        key: 'C',
        label: 'The lake water in April was too cold for the children to swim in.',
      },
      {
        key: 'D',
        label: 'Grandpa walked slowly with a stick so that he wouldn’t slip on the wet floor.',
      },
    ],
    correct_options: ['A', 'C', 'D'],
    misconception_hint: '逐句核查：数量词 many 用了 so 吗？in order to 后能接句子吗？不及物动词 swim 保留介词并删去 it 了吗？',
    solving_tip:
      '按“数量词配 so、连词 vs 不定式短语、too...to 尾宾与介词取舍、so that 否定目的”四把标尺逐项过筛。',
    explanation:
      '① 核查 A 项：visitors 前有表示“数量多”的 many，遵循“两多两少一律用 so”规则，so many visitors...that... 完全正确。② 核查 B 项：横线后 she could catch the first ferry 是主谓齐全的从句，而 in order to 后只能接动词原形（in order to catch），引导从句应改为 so that，故 B 错误。③ 核查 C 项：too cold for the children to swim in 中，swim 是不及物动词，“在湖水里游泳”必须保留介词 in，且介词 in 的逻辑宾语就是主语 The lake water，句末删去了多余的 it，非常地道正确。④ 核查 D 项：so that 引导目的状语从句，搭配 wouldn’t slip 表示“为了不在湿地上滑倒”，语法与逻辑均正确。综上选 A、C、D。',
    pitfall_summary:
      '很多同学看到 C 句末以介词 in 结尾觉得“缺了词”不敢选，殊不知 swim in the water 提主语后“留介词、删 it”才是正确写法！',
    core_understanding:
      'too...to 尾宾处理口诀：“及物动词直接删 it（to move），不及物动词留介词删 it（to swim in / to live in）”。',
    extension_tip:
      '变式追问：如何把 D 项的后半句“so that he wouldn’t slip...”改写为 in order to 的否定形式？答案：in order not to slip on the wet floor（not 必须放在 to 前面！）。',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'A (so many), C (too...to swim in, keeping prep and dropping it), D (so that + wouldn’t purpose) are valid; B misuses in order to + clause',
    },
    verify: V,
  },
  {
    id: 'q.eng.result-purpose-clauses.7',
    topic_id: 'eng.result-purpose-clauses',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '请将下列打乱的 5 个词块按正确英语语序排列，组成“这件薄外套对小男孩来说不够暖和，冬天没法穿”的完整句子：',
    items: [
      { id: 's1', label: 'enough' },
      { id: 's2', label: 'This thin coat isn’t' },
      { id: 's3', label: 'for the little boy' },
      { id: 's4', label: 'warm' },
      { id: 's5', label: 'to wear in winter.' },
    ],
    correct_order: ['s2', 's4', 's1', 's3', 's5'],
    misconception_hint: '重点确定 enough 和形容词 warm 的先后顺序，以及 for sb 与 to do 的标准站位！',
    solving_tip:
      '套用否定足够句标准骨架：“主语 + isn’t + 形容词 + enough + for sb + to do”，严防把 enough 放到 warm 前面。',
    explanation:
      '① 确定句首主系骨架：首字母大写的 s2（This thin coat isn’t）作为主语和否定系动词放第一位。② 排列“形容词 + enough”核心结构：enough 修饰形容词 warm 时必须后置，因此先接 s4（warm），紧接着放 s1（enough），组成 isn’t warm enough。③ 衔接不定式逻辑主语与动作：衣服“对小男孩来说”不够暖，用 s3（for the little boy）引出不定式的逻辑主语，最后接带句号的 s5（to wear in winter.），且 wear 的逻辑宾语就是主语 This thin coat，句末不加 it。④ 连贯通读：This thin coat isn’t warm enough for the little boy to wear in winter. 正确顺序为 s2 → s4 → s1 → s3 → s5。',
    pitfall_summary:
      '受汉语“不够暖和”语序干扰，极易把 s1（enough）排在 s4（warm）前面拼成 isn’t enough warm 的典型中式英语。',
    core_understanding:
      '记住口诀“形副前、名词后”：形容词和副词必须在 enough 前面（warm enough, fast enough），名词通常在 enough 后面（enough time）。',
    extension_tip:
      '同义转换追问：把排好的这句还原成 so...that 复合句怎么说？答案：This coat is so thin that the little boy can’t wear it in winter.（把“薄外套不够暖和”转化为“外套太薄 so thin”，且还原成复合句后从句末尾须补回宾语代词 it。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'unique valid word order: S + isn’t + adj. (warm) + enough + for sb + to do (s2-s4-s1-s3-s5)',
    },
    verify: V,
  },
  {
    id: 'q.eng.result-purpose-clauses.8',
    topic_id: 'eng.result-purpose-clauses',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '请将左侧 4 道句型填空或改写任务，与右侧完全匹配的正确词块进行一对一配对（右侧含 1 项高频干扰项）：',
    left_items: [
      {
        id: 'L1',
        label: '① 中心词为不可数名词 music：It was ______ wonderful music that everyone clapped.',
      },
      {
        id: 'L2',
        label: '② 名词前含数量词 few：He made ______ few mistakes that he won first prize.',
      },
      {
        id: 'L3',
        label: '③ 目的从句缩简单句：She sits in the front row so that she can see clearly. → ... ______ see clearly.',
      },
      {
        id: 'L4',
        label: '④ 否定结果缩简单句：The soup is so hot that I can’t drink it. → The soup is ______.',
      },
    ],
    right_options: [
      { id: 'R1', label: 'so' },
      { id: 'R2', label: 'too hot for me to drink' },
      { id: 'R3', label: 'such a' },
      { id: 'R4', label: 'such' },
      { id: 'R5', label: 'in order to' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R4' },
      { left_id: 'L2', right_id: 'R1' },
      { left_id: 'L3', right_id: 'R5' },
      { left_id: 'L4', right_id: 'R2' },
    ],
    misconception_hint: '警惕不可数名词 music 前能不能加 a（排除 R3），以及数量词 few 前必须用哪个词！',
    solving_tip:
      '先按“不可数零冠词”和“数量词归 so”确定 L1、L2，再按“目的接原形”和“结果去尾宾”配齐 L3、L4，顺手排除带冠词陷阱项。',
    explanation:
      '① L1 配 R4（such）：中心词 music（音乐）是不可数名词，修饰不可数名词不能加不定冠词 a，故淘汰干扰项 R3（such a），选 R4（such）。② L2 配 R1（so）：mistakes 前有表示“数量少”的 few，触发“many / much / few / little 表多少一律用 so”特例，选 R1（so）。③ L3 配 R5（in order to）：原句 so that she can see clearly 是目的状语从句，主从句主语都是 She，浓缩为接动词原形 see 的简单句短语用 R5（in order to）。④ L4 配 R2（too hot for me to drink）：主语 The soup 与从句主语 I 不同需补出 for me，且不定式 to drink 逻辑宾语与主语一致必须删去尾宾 it，选 R2。',
    pitfall_summary:
      'R3（such a）是专为忘记 music 不可数的同学设下的诱饵；L2 若不看数量词 few 也会误配 R4（such）。',
    core_understanding:
      '一张配对表串起本节四大支柱：不可数名词用 such 零冠词、数量四词强制改用 so、目的从句转 in order to、否定结果转 too...for sb to do（删 it）。',
    extension_tip:
      '变式追问：如果把 L1 的 wonderful music 换成 a wonderful song（或去掉冠词换成 wonderful a song），分别填什么？答案：a wonderful song 前填 such；wonderful a song 前填 so！',
    math_check: {
      kind: 'rule_verified',
      rule_note: '1-to-1 scrambled match: L1->R4 (such + uncountable), L2->R1 (so + few), L3->R5 (in order to), L4->R2 (too...for me to drink); R3 distractor',
    },
    verify: V,
  },
  {
    id: 'q.eng.result-purpose-clauses.9',
    topic_id: 'eng.result-purpose-clauses',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】小航把复合句“The math riddle was so hard that half of the class couldn’t solve it.”依次进行三向同义转换，共写了四步推导。请找出他最早出错的一步，并选出正确的订正方案：',
    steps: [
      {
        id: 'step1',
        label:
          '第一步（拆解主从主语）：主句主语为 The math riddle（形容词 hard），that 否定结果从句主语为 half of the class，主从句主语不一致。',
      },
      {
        id: 'step2',
        label:
          '第二步（转为 too...to 句型）：补出逻辑主语 for half of the class 并删去与主语重复的尾宾 it，写成：The math riddle was too hard for half of the class to solve.',
      },
      {
        id: 'step3',
        label:
          '第三步（转为 not...enough 句型）：将形容词 hard 换成反义词 easy 并搭配 enough，写成：The math riddle wasn’t enough easy for half of the class to solve.',
      },
      {
        id: 'step4',
        label:
          '第四步（复查不定式尾宾）：确认两种简单句中 to solve 的逻辑宾语都是主语 The math riddle，句末均不保留代词 it。',
      },
    ],
    error_step_id: 'step3',
    correction_options: [
      {
        key: 'A',
        label: '第三步应改为：The math riddle wasn’t hard enough for half of the class to solve.',
        misconception: '转换为 not...enough 时必须使用原词 hard 的反义词 easy，保留 hard 会变成“不够难”，与原意完全相反。',
      },
      {
        key: 'B',
        label: '第三步应改为：The math riddle wasn’t easy enough for half of the class to solve it.',
        misconception: '虽然纠正了 easy enough 的语序，但句末多加了与主语重复的代词 it，违背了简单句去尾宾原则。',
      },
      {
        key: 'C',
        label: '第三步应改为：The math riddle wasn’t easy enough for half of the class to solve.',
      },
      {
        key: 'D',
        label: '第三步应改为：The math riddle wasn’t enough easy that half of the class could solve.',
        misconception: '既未纠正 enough 修饰形容词必须后置（easy enough）的语序错误，又把简单句不定式混成了 that 从句。',
      },
    ],
    correct_option: 'C',
    misconception_hint: '仔细检查第二步和第三步：too...to 删 it 对不对？第三步里 enough 和形容词 easy 的位置摆对了吗？',
    solving_tip:
      '按步骤逐一核验三向转换三大规则：“主语不同补 for sb”、“尾宾同主语删 it”、“反义形容词站 enough 前面”。',
    explanation:
      '① 核验第一步与第二步：原句主语 The math riddle 与从句主语 half of the class 不同，转 too...to 时用 for half of the class 引出逻辑主语，且删去了指代主语的尾宾 it，前两步完全正确。② 定位最早错步（step3）：第三步把 hard 换成反义词 easy 的思路是对的，但在排列语序时写成了 enough easy——违反了“enough 修饰形容词或副词时必须后置”的规则！③ 核对订正选项：A 误保留了 hard 导致句意反转；B 在句末画蛇添足恢复了冗余宾语 it；D 语序和句式双错；唯有 C（The math riddle wasn’t easy enough for half of the class to solve.）既用对了反义词 easy、把 enough 放在其后，又保持了去尾宾的规范。',
    pitfall_summary:
      '做三向转换时往往顾头不顾尾：记住了“换反义词 easy”和“删句末 it”，却在最后关头把 easy enough 写反成 enough easy。',
    core_understanding:
      '否定结果转 not...enough 的三要素缺一不可：① not + 反义形容词；② enough 紧跟反义形容词之后；③ (for sb) + to do（同主语尾宾必删）。',
    extension_tip:
      '变式追问：如果原句是肯定结果“The riddle was so easy that everyone could solve it.”，转成 enough 句型要加 not 或换反义词吗？答案：都不用！直接写 The riddle was easy enough for everyone to solve.',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'step1 & step2 valid; step3 puts enough before adjective easy (enough easy -> easy enough, option C)',
    },
    verify: V,
  },

  // ==================== Topic 2: eng.participle-adj-word-form (9 questions) ====================
  {
    id: 'q.eng.participle-adj-word-form.1',
    topic_id: 'eng.participle-adj-word-form',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '精准辨析 -ing 与 -ed 分词形容词：Nobody thinks Mr. Clark is a ______ speaker; instead, the students cheered in an ______ voice after his experiment.',
    options: [
      {
        key: 'A',
        label: 'bored; exciting',
        misconception: '机械死套“人用 -ed、物用 -ing”导致两空全错：令别人无聊的演讲者用 boring，流露人激动情绪的嗓音用 excited。',
      },
      {
        key: 'B',
        label: 'boring; exciting',
        misconception: '第二空修饰人的嗓音（voice），反映的是学生内心“感到激动的”情绪而非“令人激动的”，应填 excited。',
      },
      {
        key: 'C',
        label: 'boring; excited',
      },
      {
        key: 'D',
        label: 'bored; excited',
        misconception: 'a bored speaker 意为“自己感到无聊的演讲者”，与后文“做实验受学生欢呼”语境不符，描述人令他人无聊的特质用 boring。',
      },
    ],
    correct_option: 'C',
    solving_tip:
      '跳出“人 -ed、物 -ing”的粗糙口诀！回归本质追问：第一空是“令听众无聊”还是“自己无聊”？第二空 voice 流露的是谁的情绪？',
    explanation:
      '① 剖析第一空：虽然被修饰词 speaker（演讲者）是人，但句意是“没人觉得克拉克先生是个讲课枯燥乏味（令听众感到无聊）的演讲者”，描述一个人具有“令他人产生某种感觉”的特质时必须用 -ing 分词形容词 boring（排除 A、D）。② 剖析第二空：虽然被修饰词 voice（嗓音）表面上看是名词“物”，但人的 voice / look / expression / smile / tears 流露的是人内心的主观情绪——学生们自己“感到激动”从而发出激动的欢呼声，因此必须用 -ed 分词形容词 excited（排除 B）。③ 两空合验：a boring speaker 与 in an excited voice 均为经典高频搭配，故选 C。',
    pitfall_summary:
      '只会背“修饰人用 -ed，修饰物用 -ing”的半截口诀，一遇到“修饰人的特质（a boring person）”和“修饰人的表情声音（an excited look/voice）”就全军覆没。',
    core_understanding:
      '唯一不败判据看“情绪流向”：向外散发感觉（令人……的）一律用 -ing；内心接收或外露情绪（感到……的）一律用 -ed。',
    extension_tip:
      '变式追问：“There was a ___ (surprise) look on Mom’s face when she opened the gift.”填什么？答案：填 surprised（修饰妈妈脸上流露惊讶感受的表情 look，用 -ed）。',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'a boring speaker (-ing trait affecting others) vs in an excited voice (-ed human emotion reflected in voice)',
    },
    verify: V,
  },
  {
    id: 'q.eng.participle-adj-word-form.2',
    topic_id: 'eng.participle-adj-word-form',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '语法填空（用括号内单词的适当形式填空，仅填一词）：We are ______ (true) proud of our hometown’s rapid green development.',
    accepted_answers: ['truly'],
    case_sensitive: false,
    placeholder: '请填入 true 的正确派生词形',
    misconception_hint: '空格修饰形容词 proud 需要什么词性？true 变副词时词尾的不发音字母 e 要保留还是去掉？',
    solving_tip:
      '先看句子骨架 are ___ proud（修饰形容词必用副词），再启动“-ly 拼写特例警报”检查词尾字母 e！',
    explanation:
      '① 判句子成分定词性：主系表骨架 We are proud... 已完整，空格位于系动词 are 与表语形容词 proud 之间，用来修饰形容词 proud（“真正地自豪”），必须将形容词 true 转换为副词。② 查拼写特例规则：绝大多数以不发音 e 结尾的形容词变副词时保留 e 直接加 -ly（如 polite → politely, wide → widely），但 true 是初中最常考的去 e 特例，必须去掉末尾的 e 再加 -ly，写作 truly。③ 核对拼写：严禁写成 truely，唯一正确答案为 truly。',
    pitfall_summary:
      '十个写错九个写成 truely！务必把“true → truly（去 e 变副词）”和“true → truth（去 e 加 th 变名词）”打包背死。',
    core_understanding:
      '副词不仅修饰动词，也修饰形容词（truly proud）和其他副词；去 e 变副词重点确定 true → truly（以及 whole → wholly）。',
    extension_tip:
      '拓展追问：若句型改为“Tell me the ______ (true) about what happened.”，该填什么？答案：填名词 truth（定冠词 the 后作宾语用名词）。',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'adverb modifying adjective proud: true drops silent e before -ly -> truly',
    },
    verify: V,
  },
  {
    id: 'q.eng.participle-adj-word-form.3',
    topic_id: 'eng.participle-adj-word-form',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '选择词性与词形完全正确的一项：The ______ traffic volunteers greeted the pupils ______ and taught them rules about road ______.',
    options: [
      {
        key: 'A',
        label: 'friendly; politely; safety',
      },
      {
        key: 'B',
        label: 'friendly; polite; safe',
        misconception: '第二空修饰实义动词 greeted 必须用副词 politely；第三空作介词 about 的宾语需用名词 safety 而非形容词 safe。',
      },
      {
        key: 'C',
        label: 'friend; politey; safety',
        misconception: '第一空修饰名词词组需用形容词 friendly；第二空 polite 变副词保留 e 直接加 -ly（politely），不能去 e。',
      },
      {
        key: 'D',
        label: 'friendly; friendly; safely',
        misconception: '第二空把形容词 friendly 误作副词直接修饰动词 greeted；第三空介词 about 后缺名词 safety 而非副词 safely。',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '按句子骨架逐空定词性：第一空修饰名词 volunteers（需形容词），第二空修饰动词 greeted（需副词），第三空在介词后作宾语（需名词）。',
    explanation:
      '① 第一空定语位：位于冠词 The 与名词词组 traffic volunteers 之间作定语，需用形容词；friendly（友好的）虽以 -ly 结尾却是地道形容词（排除填名词 friend 的 C）。② 第二空状语位：修饰实义动词 greeted（问候），需用副词；friendly 是形容词绝不能直接修饰动词（排除 D），且 polite 变副词必须保留词尾 e 直接加 -ly 写作 politely（排除 B、C）。③ 第三空介词宾语位：介词 about 后需要名词核心词，road safety 意为“道路安全”，形容词 safe 变名词直接加 -ty 为 safety（印证排除 B、D）。综上选 A。',
    pitfall_summary:
      '最易犯下两个连环错误：一是看到 friendly 以 -ly 结尾就误当成副词修饰 greeted；二是把 safe 的名词 safety 与副词 safely 混用。',
    core_understanding:
      '“名词 + ly → 形容词”（friend→friendly, love→lovely, day→daily）；“形容词 + ly → 副词”（polite→politely, safe→safely）。',
    extension_tip:
      '变式追问：如果第三空所在句改为“The volunteers helped the pupils cross the road ______ (safe).”，该填什么？答案：填副词 safely（此时句中宾语 the road 已完整，空格修饰动词 cross）。',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'friendly (adj before noun), politely (adv keeping e modifying verb greeted), safety (noun after preposition about)',
    },
    verify: V,
  },
  {
    id: 'q.eng.participle-adj-word-form.4',
    topic_id: 'eng.participle-adj-word-form',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '语法填空（结合上下文逻辑，用括号内单词的恰当派生词填空，仅填一词）：Without clean drinking water and teamwork, it was ______ (possible) for the explorers to cross the desert on foot.',
    accepted_answers: ['impossible'],
    case_sensitive: false,
    placeholder: '请同时核对词性与正反词义前缀',
    misconception_hint: '看句首 Without clean drinking water（没有干净饮用水）：徒步穿越沙漠是“可能的”还是“不可能的”？p 开头加什么否定前缀？',
    solving_tip:
      '语法填空给形容词原形却还要变形时，如果空格本身就是形容词表语位，90% 考的是比较等级或“结合语境加否定反义前缀”！',
    explanation:
      '① 判句子成分定词性：主句为“it was + 形容词 + for sb + to do”经典结构，空格位于系动词 was 后作表语，词性依然是形容词（不能盲目变成副词 possibly）。② 抓上下文逻辑信号：句首介词短语 Without clean drinking water and teamwork（没有干净的饮用水和团队合作）给出了强烈的否定前提——在这种条件下徒步穿越沙漠是“不可能的”。③ 匹配正确否定前缀：以字母 m 或 p 开头的常见形容词（如 polite, possible, patient）加否定前缀时，通常用 im- 而非 un- 或 in-，故 possible 变为反义形容词 impossible。',
    pitfall_summary:
      '很多同学一见括号给 possible 就条件反射填副词 possibly，既没看 was 后需要形容词作表语，又漏读了句首 Without 的反向语境！',
    core_understanding:
      '语法填空“括号给形容词，空格仍需形容词”时，立即启动反义前缀雷达（unhappy / impolite / impossible / dishonest / incorrect）。',
    extension_tip:
      '变式追问：如果把题干改为“Could you ______ (possible) lend me your compass for an hour?”，该填什么？答案：填副词 possibly（情态动词后修饰动词 lend 表委婉请求“能不能烦请……”）。',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'predicate adjective in "it was + adj. + for sb to do" under negative condition "Without..." requires antonym prefix im- -> impossible',
    },
    verify: V,
  },
  {
    id: 'q.eng.participle-adj-word-form.5',
    topic_id: 'eng.participle-adj-word-form',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】判断下列构词规律总结是否完全正确：“comfortable 和 gentle 变副词时都要去掉词尾 e 改 y（写作 comfortably、gently），而 wide 变副词保留 e（写作 widely）；lively 和 lonely 虽然以 -ly 结尾，但它们都是形容词而不是副词。”',
    correct_boolean: true,
    misconception_hint: '逐条核对：-ble/-tle 结尾变副词怎么变？wide 变 widely 去不去 e？lively 和 lonely 是什么词性？',
    solving_tip:
      '把题干拆成三小段逐一用构词法规则过筛：① -ble/-tle 变副词；② wide 变副词；③ lively / lonely 的真实词性。',
    explanation:
      '① 核验第一段（辅音 + le 结尾变副词）：comfortable、terrible、possible、gentle、simple 等以“辅音字母 + le”结尾的形容词变副词时，统一去掉词尾不发音的 e 并改为 y（comfortably, gently），完全正确。② 核验第二段（一般不发音 e 结尾变副词）：wide 与 polite 一样，不属于去 e 特例，直接保留 e 加 -ly 写作 widely（意为“广泛地”），完全正确。③ 核验第三段（-ly 结尾的形容词）：lively（充满活力的、生机勃勃的）和 lonely（孤独的、寂寞的）与 friendly、lovely 一样，词尾虽是 -ly，词性却是纯正的形容词（如 a lively class, feel lonely），绝不是副词，完全正确。三段全对，故判断为 true。',
    pitfall_summary:
      '容易误以为 gentle 变副词是 gentlely，或者把 lively（生机勃勃的）误当成副词而错判为 false。',
    core_understanding:
      '-ly 拼写与词性双保险：辅音+le 去 e 改 y（comfortably / gently），true 去 e（truly），其余常保 e（widely / politely）；五大“-ly 形容词”（friendly/lovely/lonely/lively/daily）牢记在心。',
    extension_tip:
      '辨析追问：alone 和 lonely 怎么分工？答案：lonely 是表主观心理“感到孤独的”形容词（也可作定语 a lonely village）；alone 强调客观“独自一人”（可作表语形容词 live alone 用作副词）。',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'comfortably & gently (-le -> -ly), widely (keeps e), and lively & lonely (-ly adjectives, not adverbs) are all 100% accurate',
    },
    verify: V,
  },
  {
    id: 'q.eng.participle-adj-word-form.6',
    topic_id: 'eng.participle-adj-word-form',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '下列各句中，画线派生词（括号内为原词）词性与拼写都完全正确的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label: 'It snowed heavyly (heavy) all night, so the mountain path was closed.',
        misconception: 'heavy 以“辅音字母 v + y”结尾，变副词时必须先把 y 改为 i 再加 -ly，正确拼写应为 heavily。',
      },
      {
        key: 'B',
        label: 'Making a calm decision (decide) in an emergency can protect everyone around you.',
      },
      {
        key: 'C',
        label: 'Customers will never return to a unhonest (honest) shop that sells fake goods.',
        misconception: 'honest 的否定反义前缀是 dis- 而非 un-（应写为 dishonest，且前面冠词为 a dishonest shop）。',
      },
      {
        key: 'D',
        label: 'Shadow puppetry is a traditional (tradition) Chinese art, and it is incorrect (correct) to call it outdated.',
      },
    ],
    correct_options: ['B', 'D'],
    misconception_hint: '重点复查辅音字母+y变副词拼写（heavy）、动变名特殊拼写（decide）以及反义前缀搭配（honest vs correct）！',
    solving_tip:
      '一查词性是否匹配句中成分，二查特殊拼写变形（辅音+y、-de 变 -sion）和专属反义前缀（dis- / in- / un- / im-）有没有张冠李戴。',
    explanation:
      '① 排查 A 项：修饰实义动词 snowed 用副词思路正确，但 heavy 以“辅音字母 v + y”结尾，必须改 y 为 i 再加 -ly（heavily），写成 heavyly 拼写错误。② 核验 B 项：a calm ___ 作动名词 Making 的宾语需填单数可数名词，动词 decide 变名词需去掉 -de 改为 -sion，拼作 decision，完全正确。③ 排查 C 项：修饰名词 shop 需反义形容词“不诚实的”，但 honest 的否定前缀固定为 dis-（dishonest），英语中没有 unhonest 这个词，故 C 错误。④ 核验 D 项：第一处修饰名词词组 Chinese art 用名词 tradition 加 -al 变形容词 traditional；第二处“认为它过时是不正确的”给 correct 加前缀 in- 变反义形容词 incorrect，两处皆完全正确。故选 B、D。',
    pitfall_summary:
      '最易错把 decide 的名词拼成 decition（应为 decision），或把所有否定前缀一股脑全加 un- 而写出 unhonest、uncorrect、unpolite。',
    core_understanding:
      '高频专属词缀成组记：decide → decision，invent → invention；unhappy，impolite / impossible，dishonest / dislike，incorrect / inexpensive。',
    extension_tip:
      '变式追问：如果 B 项括号给的是形容词 kind（“感谢她的善良” thank her for her ___），该填什么？答案：填不可数抽象名词 kindness（形 + -ness → 名词）。',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'B (decide -> decision) and D (tradition -> traditional, correct -> incorrect) are valid; A misspells heavily, C misuses unhonest for dishonest',
    },
    verify: V,
  },
  {
    id: 'q.eng.participle-adj-word-form.7',
    topic_id: 'eng.participle-adj-word-form',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '请将下列打乱的 5 个词块按正确英语语序排列，组成“我们的科学老师对这群活泼的八年级学生做出的创意发明感到由衷惊讶”的完整句子：',
    items: [
      { id: 's1', label: 'was truly surprised' },
      { id: 's2', label: 'Our science teacher' },
      { id: 's3', label: 'at the creative invention' },
      { id: 's4', label: 'made by' },
      { id: 's5', label: 'the lively eighth-graders.' },
    ],
    correct_order: ['s2', 's1', 's3', 's4', 's5'],
    misconception_hint: '先找大写开头的主语，再接“系动词 + 副词 truly + -ed 形容词 surprised”，然后搭配固定介词 at + 名词 invention！',
    solving_tip:
      '利用词性与搭配锁链推进：主语名词短语 → be + 副词 + -ed 表语形容词 → 固定搭配 at + 名词 → 过去分词后置定语 made by + 动作执行者。',
    explanation:
      '① 确定句首主语：唯一首字母大写的 s2（Our science teacher）放在第 1 位作主语。② 衔接系表谓语：老师内心“真正感到惊讶”，用副词 truly 修饰 -ed 分词形容词 surprised，因此第 2 位接 s1（was truly surprised）。③ 搭配固定介词宾语：“对某项创意发明感到惊讶”用固定搭配 be surprised at + 名词（invent → invention），故第 3 位接 s3（at the creative invention）。④ 接后置分词定语与句尾：发明“由……制作”，第 4 位接 s4（made by），介词 by 后紧接带句号的动作发出者 s5（the lively eighth-graders.，注意 lively 是形容词修饰名词 eighth-graders）。⑤ 完整句子：Our science teacher was truly surprised at the creative invention made by the lively eighth-graders.（s2 → s1 → s3 → s4 → s5）。',
    pitfall_summary:
      '一怕不认识 be surprised at 固定搭配而乱排介词短语位置；二怕看到 lively 以 -ly 结尾误以为是副词不敢跟在冠词 the 后面修饰名词。',
    core_understanding:
      '一句融汇四大构词精髓：truly（去 e 副词修形容词）、surprised（-ed 表人的感受）、invention（动变名作介宾）、lively（-ly 形容词作定语）。',
    extension_tip:
      '句式转换追问：如果改用 the creative invention 作主语开头，surprised 要改成什么？答案：The creative invention... was truly surprising to our science teacher.（物令人惊讶改用 -ing！）。',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'unique valid word order: S (s2) + was truly surprised (s1) + at the creative invention (s3) + made by (s4) + agent. (s5)',
    },
    verify: V,
  },
  {
    id: 'q.eng.participle-adj-word-form.8',
    topic_id: 'eng.participle-adj-word-form',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '请将左侧 4 道语法填空语境，与右侧词性及拼写完全正确的派生词进行一对一配对（右侧含 1 项拼写陷阱干扰项）：',
    left_items: [
      {
        id: 'L1',
        label: '① 副词修饰形容词 sorry：Leo felt ______ (terrible) sorry for missing the rehearsal.',
      },
      {
        id: 'L2',
        label: '② 物主代词与形容词后填名词：We cheered for the team’s great ______ (achieve).',
      },
      {
        id: 'L3',
        label: '③ 负面语境填反义形容词：It is ______ (polite) to point at others with chopsticks.',
      },
      {
        id: 'L4',
        label: '④ 系动词后填表语形容词：Eating fresh vegetables every day keeps us ______ (health).',
      },
    ],
    right_options: [
      { id: 'R1', label: 'achievement' },
      { id: 'R2', label: 'terriblely' },
      { id: 'R3', label: 'healthy' },
      { id: 'R4', label: 'terribly' },
      { id: 'R5', label: 'impolite' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R4' },
      { left_id: 'L2', right_id: 'R1' },
      { left_id: 'L3', right_id: 'R5' },
      { left_id: 'L4', right_id: 'R3' },
    ],
    misconception_hint: '注意 -ble 结尾的 terrible 变副词时绝对不能保留 e（排除 R2），且 keep sb + 形容词作宾补！',
    solving_tip:
      '先判每句空格所需词性（① 副词、② 名词、③ 反义形容词、④ 形容词），再严格过一遍“-ble 去 e 改 y”拼写筛子剔除错误拼写项。',
    explanation:
      '① L1 配 R4（terribly）：felt 为系动词，表语已经是形容词 sorry，空格修饰形容词 sorry（“非常抱歉”）需填副词；terrible 以 -ble 结尾，必须去 e 改 y 拼为 terribly，排除保留了 e 的错误拼写干扰项 R2（terriblely）。② L2 配 R1（achievement）：名词所有格 the team’s 和形容词 great 后缺名词作介词 for 的宾语，动词 achieve 直接加后缀 -ment 变名词 achievement（注意 achieve 本身的不发音 e 在 -ment 前保留！）。③ L3 配 R5（impolite）：“用筷子指人”是不礼貌行为，p 开头的 polite 加否定前缀 im- 变反义形容词 impolite。④ L4 配 R3（healthy）：“keep + 宾语 + 形容词”结构中用形容词作宾语补足语，名词 health 加 -y 变形容词 healthy。',
    pitfall_summary:
      '对比记忆防混：terrible 变副词去 e（terribly），但动词 achieve 加辅音开头的 -ment 变名词却保留 e（achievement）！',
    core_understanding:
      '把四大高频派生模型装进工具箱：-ble → -bly（副词）、v. + -ment（名词）、im- + p/m（反义前缀）、n. + -y（形容词）。',
    extension_tip:
      '变式追问：如果 L4 改为“Fresh vegetables are good for our ______ (health).”，该填 healthy 还是 health？答案：填原形名词 health（形容词性物主代词 our 后必须接名词！）。',
    math_check: {
      kind: 'rule_verified',
      rule_note: '1-to-1 scrambled match: L1->R4 (terribly), L2->R1 (achievement), L3->R5 (impolite), L4->R3 (healthy); R2 (terriblely) distractor',
    },
    verify: V,
  },
  {
    id: 'q.eng.participle-adj-word-form.9',
    topic_id: 'eng.participle-adj-word-form',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】小琳解答一篇四空微短文语法填空：“After the ① ______ (tire) climb, the hikers smiled ② ______ (happy). Their guide spoke in an ③ ______ (excite) voice about how ④ ______ (care) teamwork kept everyone safe.” 她的四步推导如下，请找出最早出错的一步并选出正确订正：',
    steps: [
      {
        id: 'step1',
        label:
          '第一步（解第 ① 空 tire）：修饰名词 climb（登山过程），描述旅程本身“令人疲惫的”性质，填 -ing 分词形容词 tiring。',
      },
      {
        id: 'step2',
        label:
          '第二步（解第 ② 空 happy）：修饰实义动词 smiled 需用副词，happy 以“辅音字母 p + y”结尾，变 y 为 i 加 -ly，填 happily。',
      },
      {
        id: 'step3',
        label:
          '第三步（解第 ③ 空 excite）：看到被修饰词 voice（嗓音）是“物”不是“人”，直接按“物用 -ing”填 exciting。',
      },
      {
        id: 'step4',
        label:
          '第四步（解第 ④ 空 care）：修饰名词 teamwork 作定语需用形容词，结合后文 kept everyone safe（确保人人安全）的正向结果，填 careful。',
      },
    ],
    error_step_id: 'step3',
    correction_options: [
      {
        key: 'A',
        label: '第三步应改为：冠词 an 后应填名词 excitement（in an excitement voice）。',
        misconception: 'excitement 是抽象名词，此处后面已有中心名词 voice，需要分词形容词作定语，且 excitement 不可数不能配 an。',
      },
      {
        key: 'B',
        label: '第三步应改为：修饰人的 voice / look / expression 等外露声音表情时，流露的是人内心“感到激动的”感受，应填 excited。',
      },
      {
        key: 'C',
        label: '第三步应改为：因为前面有动词 spoke，此处应填副词 excitedly（in an excitedly voice）。',
        misconception: '空格位于冠词 an 与名词 voice 之间作定语修饰名词 voice，必须用形容词 excited；副词 excitedly 只能直接修饰动词（spoke excitedly）。',
      },
      {
        key: 'D',
        label: '第三步填 exciting 没错，只需把原题前面的冠词 an 改成 a 即可。',
        misconception: '既未识别出修饰人的声音表情必须用 -ed（excited），又无视了 exciting / excited 均以元音音素开头必须用 an。',
      },
    ],
    correct_option: 'B',
    misconception_hint: '导游的嗓音（voice）流露的是导游自己内心的什么感受？修饰人的表情和声音该用 -ing 还是 -ed？',
    solving_tip:
      '逐空核验：① 旅程累人用 -ing；② 辅音+y 变 ily 副词修饰动词；③ 重点警惕 voice / look / smile 的 -ed 特例；④ 结合 safe 选正向 careful。',
    explanation:
      '① 核验第一步与第二步：climb（登山）作为事物具有“令人疲惫的”特征，填 tiring 正确；smiled 是实义动词，happy 变副词改 y 为 i 加 -ly 得 happily 也完全正确。② 定位最早错步（step3）：第三空被修饰词虽是 voice（嗓音），但人的嗓音、眼神（look）、面部表情（expression）、微笑（smile）本质上都是人内心情绪的外在投射——导游内心“感到激动”才发出激动的声音，绝不能机械套用“物用 -ing”，必须填 excited！③ 核验第四步与订正项：第四步结合 kept everyone safe 选正向形容词 careful 而非反义词 careless 完全正确；订正项中 A 误用名词、C 误用副词修饰名词、D 双重错误，唯有 B 准确指出了规律并订正为 excited。',
    pitfall_summary:
      '考场上十有八九栽在 in an ___ voice / with a ___ look 上！请把 an excited voice、a surprised look、a worried expression 当作固定铁三角背熟。',
    core_understanding:
      '语法填空四步检查法：一看成分定词性（名/形/副），二看情感判流向（-ing/-ed），三看语境辨正反（careful vs careless），四看词尾查拼写（happily）。',
    extension_tip:
      '变式追问：如果第 ④ 空后半句改为“...how ___ (care) mistakes nearly caused an accident”，该填什么？答案：填反义形容词 careless（“粗心的失误险些酿成事故”，名词 + -less 变负面形容词）。',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'step1 (tiring), step2 (happily), step4 (careful) valid; step3 misapplies thing->-ing to human voice (must be excited, option B)',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'english-mid8-result-word-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
