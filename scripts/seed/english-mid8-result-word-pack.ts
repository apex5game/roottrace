import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'confirmed',
  reviewer: 'RootTrace 课程扩充教研组（逐题确认）',
  date: '2026-12-08',
};

const TOPICS: Topic[] = [
  {
    id: 'eng.result-purpose-clauses',
    subject: 'english',
    name: '结果与目的状语从句（so…that / such…that / too…to）',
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
        "“太晚了，结果没赶上车”和“早点出门，为了赶上车”有什么不同？前一句说发生了什么结果，后一句说为什么这样做。英语常用 so...that 或 such...that 说结果，用 so that 或 in order to 说目的。改写句子时，要看清谁做动作，别把意思改反了。",
      core_rules: [
        'so 后常接形容词或副词，如 so cold。such 后常接名词短语，如 such a cold day。也可以说 so cold a day。',
        'many、much、few、little 表示数量多少时用 so，如 so little time。little 表示“小的”时，可以说 such little sheep。',
        'too...to 表示“太……而不能……”，not...enough to 表示“不够……去做”。比如 too young 可以换成 not old enough。',
        '说目的时，so that 后面接句子，如 so that I can see。in order to 后接动词原形，如 in order to see，否定用 in order not to。',
      ],
      steps: [
        '第一步：读前后两部分，想想后面说的是结果，还是做事的目的。',
        '第二步：看空后面是形容词、名词短语还是表示多少的词。名词还要分清能不能数，是单数还是复数。',
        '第三步：改成 too...to 或 not...enough to 时，想想谁做动作。需要说清是谁时，用 for 加人。',
        '第四步：检查 enough 是不是在形容词后面。再看看句首说的东西是不是动作的对象，如果是，就不再重复 it。',
      ],
      pitfall:
        '把“太小”改成“不够大”要换形容词，还要说 old enough，不说 enough old。改写时别把介词和 it 一起删掉，如椅子太小不能坐，仍要用 sit on。',
      parent_tip:
        "试着用两种说法形容同一个箱子。太重提不动是 too heavy for me to lift，不够轻是 not light enough for me to lift。问“lift 提的是什么？”前面已说的是箱子，末尾就不用再加 it。",
      worked_example: {
        problem:
          '按要求完成填空与同义句转换：① There was ______ (so / such) much noise outside that Leo couldn’t fall asleep. ② Ms. Wang gave us ______ (such / such a) helpful advice that we solved the conflict quickly. ③ The puzzle was so difficult that little Tim couldn’t work it out. → The puzzle was ______ difficult ______ little Tim ______ work out.',
        walkthrough: [
          '第一步：much noise 说噪声多，much 表示数量，前面用 so。',
          '第二步：advice 是不可数名词，前面不能加 a。说 such helpful advice，填 such。',
          '第三步：题太难，蒂姆做不出来。用 too difficult 表示太难，用 for little Tim 说明谁做题。',
          '第四步：最后接 to work out。要解的题就是句首的 The puzzle，不用再加 it。',
        ],
        answer: '① so　② such　③ too; for; to（句末不再加 it）',
      },
      mistake_contrast: {
        wrong: 'The suitcase is too heavy for my grandma to lift it, because she isn’t enough strong.',
        correct: 'The suitcase is too heavy for my grandma to lift, because she isn’t strong enough.',
        analysis:
          '提的是句首的 suitcase，lift 后再加 it 就重复了。enough 修饰 strong，要放在后面，写成 strong enough。',
      },
      quick_checks: [
        {
          question: '为什么 such fine weather 没有 a，而 so fine a day 里有 a？',
          answer:
            'weather 不可数，day 是可数名词单数。用 so 时，形容词 fine 要放在 a 前面。',
        },
        {
          question: 'He got up early so that he could catch the train. 是说结果还是目的？还能怎么说？',
          answer:
            '早点起床是为了赶火车，说的是目的。也可以说 He got up early in order to catch the train.',
        },
      ],
    },
    verify: V,
  },
  {
    id: 'eng.participle-adj-word-form',
    subject: 'english',
    name: '-ing / -ed 形容词与构词法',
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
        "一场演出让你兴奋，可以说 The show is exciting. 你自己觉得兴奋，则说 I’m excited. 两个词都从 excite 变来，意思却不同。做词形填空时，先看这句话想说什么，再看空里需要名词、形容词还是副词。",
      core_rules: [
        '表示感受时，-ing 常表示“令人……”，-ed 常表示“感到……”。声音和表情也能流露人的感受，如 an excited voice。',
        '形容词可以修饰名词，如 friendly volunteers。副词可以修饰动作或形容词，如 smile happily 和 truly proud。',
        '变副词时，polite 直接加 -ly，true 去掉 e 再加 -ly。happy 要把 y 换成 i 再加 -ly，possible 则把 e 换成 y，写成 possibly。',
        '词尾能让词性改变，如 achieve 加 -ment 变成名词 achievement。词头能让意思改变，如 honest 加 dis- 变成 dishonest（不诚实的）。',
      ],
      steps: [
        '第一步：读完整句，先想空里要说的是哪种意思，有没有表示否定的词。',
        '第二步：看看空前和空后的词，判断是说的是事物的名称、形容人或物，还是说动作怎样做。',
        '第三步：遇到感受，分清是谁感到怎样，又是什么让人有这种感受。',
        '第四步：写出新词，检查词头和词尾。再读一遍，看看意思和用法都合不合适。',
      ],
      pitfall:
        '不要按“人还是物”来选 -ed 和 -ing，一个人也能让人觉得无聊，如 a boring speaker。也别把所有以 -ly 结尾的词都当成副词，friendly 和 lively 都能作形容词。',
      parent_tip:
        "看完电影，先说电影怎么样 “The film is interesting.” 再说自己的感受 “I’m interested in the film.” 问“哪一个词说电影吸引人？哪一个词说我感兴趣？”",
      worked_example: {
        problem:
          '用括号内所给单词的适当形式填空：① When Emma heard the ______ (surprise) news, she shouted in an ______ (excite) voice. ② It is ______ (honest) to copy others’ homework, and only hard work can ______ (true) bring progress.',
        walkthrough: [
          '第一步：消息让人吃惊，用 surprising 修饰 news。',
          '第二步：埃玛自己激动，声音里能听出来，所以说 in an excited voice。',
          '第三步：抄别人的作业是不诚实的。honest 前加 dis-，填 dishonest。',
          '第四步：最后一空说明努力确实能带来进步，用副词修饰 bring。true 去掉 e 再加 -ly，填 truly。',
        ],
        answer: '① surprising; excited　② dishonest; truly',
      },
      mistake_contrast: {
        wrong: 'Our new neighbor greeted us friendly, and we were truely moving by her kindness.',
        correct: 'Our new neighbor greeted us in a friendly way, and we were truly moved by her kindness.',
        analysis:
          'friendly 是形容词，要说 in a friendly way。true 变副词要去掉 e，写 truly。邻居的善意让我们感动，我们是有感受的人，用 moved。',
      },
      quick_checks: [
        {
          question: 'Mr. Brown is a boring speaker. 和 Mr. Brown feels bored. 有什么不同？',
          answer:
            '第一句说布朗先生讲话让听众无聊，第二句说布朗先生自己觉得无聊。',
        },
        {
          question: 'terrible、possible、polite、wide 变副词时，哪些要去掉 e？',
          answer:
            '前两个以辅音字母加 le 结尾，把 e 换成 y，写 terribly、possibly。后两个保留 e，写 politely、widely。',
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
        misconception: '想到了 such a fine day，没注意 weather 不像 day 那样能数。',
      },
      {
        key: 'B',
        label: 'such; so',
      },
      {
        key: 'C',
        label: 'so; such',
        misconception: '只看到 fine 就选 so，又只看到 time 就选 such，漏看了 weather 和 little。',
      },
      {
        key: 'D',
        label: 'such; such',
        misconception: '以为只要后面有名词就用 such，没注意 little 表示时间少。',
      },
    ],
    correct_option: 'B',
    solving_tip:
      '先看 weather 能不能按个数，再看 little 说的是大小还是多少。',
    explanation:
      '①fine weather 是“好天气”。weather 不可数，不能像 A 那样加 a。这里形容天气好，用 such fine weather，不用 C 的 so。\n②little free time 是“很少的空闲时间”。little 说的是数量少，用 so，不用 D 的 such。\n③天气这么好，空闲时间却少得没法去露营。两空填 such 和 so，选 B。',
    pitfall_summary:
      '看到两个空后都有名词，容易都填 such。第二空要注意 little 表示少。',
    core_understanding:
      'such 常放在名词短语前。many、much、few、little 表示数量多少时，前面用 so。',
    extension_tip:
      '改成 fine a day，前面用什么？（答：用 so，说 so fine a day，意思和 such a fine day 一样。）',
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
    misconception_hint: '如果真要说“这么少的羊”，应该说 so few sheep 还是 so little sheep？',
    solving_tip:
      '先看 They are，再试着把 little 译成“少”和“小”。',
    explanation:
      '①sheep 的单复数写法一样。They are 说明这里说的是好几只羊。\n②要说羊的数量少，用 few sheep。这里用的是 little，所以说的是羊个头小。\n③little 在这里和 small 一样形容大小。说“这么小的羊”用 such little sheep，填 such。',
    pitfall_summary:
      '看到 little 就写 so，容易把“小羊”读成“很少的羊”。先看后面的名词能不能数。',
    core_understanding:
      'little 表示数量少时用 so little。little 表示小，后接复数名词时可以用 such little。',
    extension_tip:
      '瓶子里只剩很少的牛奶，写 ___ little milk，填什么？（答：填 so。milk 不可数，little 表示少。）',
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
        misconception: '按 such a lively talk 的顺序写 so，把 a 放在了 lively 前。',
      },
      {
        key: 'B',
        label: 'such lively talk; in order to',
        misconception: '忘了“一场报告”要有 a，也没注意 to 后已经有 they。',
      },
      {
        key: 'C',
        label: 'so lively a talk; in order to',
        misconception: '第一空对，但把 in order to 和 so that 当成了能直接互换的词。',
      },
      {
        key: 'D',
        label: 'so lively a talk; so that',
      },
    ],
    correct_option: 'D',
    solving_tip:
      '第一空看 a 的位置，第二空看后面有没有自己的主语。',
    explanation:
      '①“一场生动的报告”里的 talk 是单数。可以说 such a lively talk 或 so lively a talk。A 把 a 放错了，B 漏了 a。\n②学生做笔记是为了回家分享想法。they could share... 是个完整的句子，前面用 so that。\n③B、C 的 in order to 后要直接接 share，不能接 they could share。两空都对的是 D。',
    pitfall_summary:
      '中文都能说“为了”，但 in order to 后接动词原形，so that 后接一句话。',
    core_understanding:
      'so 后先接形容词再接 a 和单数名词。such 后则先接 a，如 so lively a talk 和 such a lively talk。',
    extension_tip:
      '把 so that they could share the ideas 改成 in order to 开头呢？（答：in order to share the ideas。做笔记和分享想法的都是学生。）',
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
    misconception_hint: '想想“不够大”和“不够小”哪一个才是年纪太小。',
    solving_tip:
      '先把“太小了”换个说法，注意题里已经有 isn’t。',
    explanation:
      '①原句说表弟年纪太小，不能骑电动车上学。\n②换成“不够……”来表达，就是年纪还不够大。young 要换成 old。\n③enough 修饰 old，放在它后面，写 old enough。\n④说的都是表弟，不必再加 for him。两空填 old enough。',
    pitfall_summary:
      '保留 young 就成了“不够年轻”，意思反了。先把整句译一遍再填。',
    core_understanding:
      '把“太小而不能做”换成“不够大去做”，可以用 not old enough to do。',
    extension_tip:
      '改用 too...to 怎么说？（答：My cousin is too young to ride an electric bike to school.）',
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
    misconception_hint: '读 The box is too heavy to carry. 想想 carry 的是什么。',
    solving_tip:
      '先问自己，Leo 搬的是什么？再看改写后还需不需要 it。',
    explanation:
      '①原句的 that 后是完整的一句话。Leo couldn’t move it alone 中的 it 指木书柜。\n②改成 The wooden bookcase was too heavy for Leo to move...，句首已经说出了 Leo 搬的东西。\n③move 后再加 it 就重复了，所以改写不对。应写 The wooden bookcase was too heavy for Leo to move alone.',
    pitfall_summary:
      '别把原句里的 it 原样搬过来。改完要看句首的东西是不是动作的对象。',
    core_understanding:
      '在 too...for someone to do 里，如果动作的对象就是句子的主语，不再用 it 重复指它。',
    extension_tip:
      '椅子太小，爷爷坐不下，改成 too...to 时 sit on it 怎么变？（答：写 too small for Grandpa to sit on。去掉 it，但要保留 on。）',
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
        misconception: '只想到 in order to 也表示“为了”，没注意后面有 she could。',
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
    misconception_hint: '看看 B 里的 to 后面能不能直接读成 to catch。',
    solving_tip:
      '看每句说的是结果还是目的，再检查连接词后面跟的是句子还是动词。',
    explanation:
      '①A 说参观的人太多，结果得排队。many 表示数量多，用 so many visitors that...，正确。\n②B 的 she could catch... 是完整的句子，前面要用 so that。用 in order to 就要接 catch。\n③C 说湖水太冷，孩子们不能在里面游泳。swim in 要保留 in，湖水已在句首说过，不用再加 it。\n④D 用 so that he wouldn’t slip 说明爷爷走得慢是为了不滑倒。选 A、C、D。',
    pitfall_summary:
      '看到 swim in 结尾可能觉得缺了 it。把句首的 lake water 放回 in 后面，就知道指的是什么了。',
    core_understanding:
      '表示目的时，so that 后接句子，in order to 后接动词原形。',
    extension_tip:
      '把 D 的目的改用 in order to 表达呢？（答：in order not to slip on the wet floor。not 放在 to 前。）',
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
    misconception_hint: '先把 warm 和 enough 摆好，再问“谁穿这件外套”。',
    solving_tip:
      '把中文分成“这件外套”“不够暖和”“给谁穿”“什么时候穿”。',
    explanation:
      '①s2 的 This thin coat isn’t 说这件薄外套不够怎样，放在开头。\n②“不够暖和”是 isn’t warm enough。先接 s4 的 warm，再接 s1 的 enough。\n③穿衣服的是小男孩，接 s3 的 for the little boy。最后放 s5 的 “to wear in winter.”，不再加 it。\n④顺序是 s2 → s4 → s1 → s3 → s5。整句是 This thin coat isn’t warm enough for the little boy to wear in winter.',
    pitfall_summary:
      '按中文的“够暖和”排成 enough warm 就反了。英语先说 warm。',
    core_understanding:
      'enough 修饰形容词时放在形容词后面。for 可以引出做动作的人。',
    extension_tip:
      '用 so...that 和 thin 怎么说？（答：This coat is so thin that the little boy can’t wear it in winter. 这次从句里要写 it。）',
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
    misconception_hint: '先比较 music 和 song。哪个能直接在前面加 a？',
    solving_tip:
      '先看前两句的名词，再找后两句里谁在做动作。',
    explanation:
      '①L1 的 music 不可数，不能用 R3 的 such a。说 such wonderful music，配 R4。\n②L2 的 few 说明错误少，用 so few mistakes，配 R1。\n③L3 说为了看清楚，前后说的是同一个人。see 前可用 in order to，配 R5。\n④L4 说汤太烫，我喝不了。用 for me 说明谁喝，drink 后不重复 it，配 R2 的 too hot for me to drink。',
    pitfall_summary:
      'a wonderful song 指一首好听的歌，但 music 前不加 a，别把两种说法混了。',
    core_understanding:
      '改写句子时，既要看名词能不能数，也要看动作是谁做的、对象是什么。',
    extension_tip:
      'a wonderful song 和 wonderful a song 前各用哪个词？（答：前者用 such，后者用 so。）',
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
        misconception: '记住了 enough 的位置，却没发现“不够难”和“太难”意思相反。',
      },
      {
        key: 'B',
        label: '第三步应改为：The math riddle wasn’t easy enough for half of the class to solve it.',
        misconception: '觉得 solve 后缺东西，就多加了 it。要解的题已经在句首。',
      },
      {
        key: 'C',
        label: '第三步应改为：The math riddle wasn’t easy enough for half of the class to solve.',
      },
      {
        key: 'D',
        label: '第三步应改为：The math riddle wasn’t enough easy that half of the class could solve.',
        misconception: '照中文顺序写 enough easy，又沿用了原句的 that。',
      },
    ],
    correct_option: 'C',
    misconception_hint: '比较 old enough 和 enough old，想想 easy 放在哪一边。',
    solving_tip:
      '先把“太难”换成“不够容易”，再检查 enough 和 it 的位置。',
    explanation:
      '①题目难，解题的是半个班的同学。前两步用 for half of the class 说明谁解题，去掉 solve 后的 it，都对。\n②第三步把 hard 换成 easy 是对的，但 enough 应放在 easy 后面。\n③A 说“不够难”，意思反了。B 又加了 it，D 仍把 enough 放在前面，还把 to solve 换成了 that 从句。\n④第四步说不用重复 it 没错。最早错在第三步，选 C：The math riddle wasn’t easy enough for half of the class to solve.',
    pitfall_summary:
      '中文说“够容易”，英语的顺序正好相反，要说 easy enough。',
    core_understanding:
      '用 not...enough to 改写“太……而不能……”时，常要换成意思相反的形容词，并把 enough 放在它后面。',
    extension_tip:
      '原句说题目很容易，大家都能解，怎么改？（答：The riddle was easy enough for everyone to solve. 不用加 not，也不用换反义词。）',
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
      '精准辨析 -ing 与 -ed 分词形容词：Nobody thinks Mr. Clark is a ______ speaker; instead, the students cheered in ______ voices after his experiment.',
    options: [
      {
        key: 'A',
        label: 'bored; exciting',
        misconception: '只按 speaker 是人、voices 是声音来选，没看感受是谁的。',
      },
      {
        key: 'B',
        label: 'boring; exciting',
        misconception: '以为声音就得用 exciting，没看出欢呼声表达的是学生自己的激动。',
      },
      {
        key: 'C',
        label: 'boring; excited',
      },
      {
        key: 'D',
        label: 'bored; excited',
        misconception: '以为形容人就用 bored，但这里说的是演讲让听众觉得怎样。',
      },
    ],
    correct_option: 'C',
    solving_tip:
      '每一空都问一句：是让别人有这种感受，还是自己有这种感受？',
    explanation:
      '①没有人觉得克拉克先生讲课让人无聊。这里说听众的感受是演讲者带来的，用 boring。A、D 的 bored 会变成演讲者自己觉得无聊。\n②学生看完实验很激动，欢呼声流露出这种感受，要用 excited。B 的 exciting 说的是声音让别人激动。\n③两处是 a boring speaker 和 in excited voices，选 C。',
    pitfall_summary:
      '看到人就用 -ed、看到物就用 -ing，正好会把这两空填反。要看是谁产生了感受。',
    core_understanding:
      '-ing 形容词常说“令人……”，-ed 形容词常说“感到……”，也能形容流露这种感受的声音或表情。',
    extension_tip:
      '妈妈打开礼物时露出惊讶的表情，a ___ look 填什么？（答：surprised。表情流露出妈妈的惊讶。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'a boring speaker (-ing trait affecting others) vs in excited voices (-ed human emotion reflected in voice)',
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
    misconception_hint: 'proud 已经是形容词。试着把 very 放进空里，看这个词起什么作用。',
    solving_tip:
      '先把空遮住，读一遍 We are proud，看看还缺什么。',
    explanation:
      '①We are proud 已经是“我们很自豪”。空里要表达“由衷地”，用副词修饰 proud。\n②true 变副词时，要先去掉末尾的 e，再加 -ly。\n③不是 truely，填 truly。',
    pitfall_summary:
      '想到 polite 变 politely，就直接在 true 后加 -ly。true 是例外，要去掉 e。',
    core_understanding:
      '要说明形容词表达的程度，可以用副词，如 truly proud（由衷地自豪）。',
    extension_tip:
      'Tell me the ___ about what happened. 用 true 的什么形式？（答：名词 truth，意思是“真相”。）',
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
        misconception: '觉得 polite 和 safe 意思合适就填了，没看前者要修饰动作，后者要表示“安全”这件事。',
      },
      {
        key: 'C',
        label: 'friend; politey; safety',
        misconception: '把“友好的”写成“朋友”，又把 politely 漏写了一个 l。',
      },
      {
        key: 'D',
        label: 'friendly; friendly; safely',
        misconception: '看到 friendly、safely 都以 -ly 结尾，就以为它们可以放在后两空。',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '先看每个空和哪个词连在一起：volunteers、greeted 还是 road。',
    explanation:
      '①第一空说志愿者很友好，用形容词 friendly。C 的 friend 是名词，表示朋友。\n②第二空说怎样打招呼，用副词 politely。B 的 polite 和 D 的 friendly 是形容词，C 的 politey 拼错了。\n③第三空是“道路安全”，用名词 safety。B 的 safe 是形容词，D 的 safely 是副词。\n④三个词是 friendly、politely、safety，选 A。',
    pitfall_summary:
      'friendly 虽然以 -ly 结尾，却形容人友好，不能直接当副词修饰 greeted。',
    core_understanding:
      '先看句子需要什么：形容人用形容词，说动作怎样做常用副词，给事物起名用名词。',
    extension_tip:
      'cross the road ___ 要表达“安全地过马路”，填什么？（答：safely，说明怎样过马路。）',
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
    misconception_hint: '把 Without 换成 With，想一想整句话的意思会怎么变。',
    solving_tip:
      '先读 Without 后面少了哪些条件，再判断穿越沙漠可不可行。',
    explanation:
      '①在 it was...for the explorers to cross... 中，空里用形容词说明这件事是否可能。\n②没有干净的饮用水，也没有团队合作，徒步穿过沙漠是不可能的。\n③possible 前加表示否定的 im-，填 impossible。',
    pitfall_summary:
      '只看 was 就照抄 possible，句意会反过来。别漏掉开头的 Without。',
    core_understanding:
      '变词形时既要看词性，也要看意思。possible 和 impossible 都是形容词，意思相反。',
    extension_tip:
      'Could you ___ lend me your compass? 用 possible 的什么形式来委婉请求？（答：possibly。）',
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
    misconception_hint: '想想 friendly 和 lovely 能不能直接形容人，再看看 lively 和 lonely。',
    solving_tip:
      '分开检查三个地方：以 -le 结尾的词、wide 和两个已有 -ly 的词。',
    explanation:
      '①comfortable 和 gentle 变副词时，把末尾的 e 换成 y，得到 comfortably 和 gently，正确。\n②wide 变成表示“广泛地”的副词时保留 e，写 widely，也对。\n③lively 形容活泼，lonely 形容孤独，如 a lively class 和 feel lonely。两个都是形容词，所以题目的说法正确。',
    pitfall_summary:
      '别看到 -ly 就认作副词。试着读 a lively class，lively 说的是这个班怎么样。',
    core_understanding:
      '词尾能帮我们猜词性，但还要看这个词在句子里做什么。',
    extension_tip:
      'lonely 和 alone 有什么不同？（答：lonely 常说心里孤独，alone 说独自一人。一个人待着不一定觉得孤独。）',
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
        misconception: '知道要用副词，直接给 heavy 加了 -ly，没把 y 改成 i。',
      },
      {
        key: 'B',
        label: 'Making a calm decision (decide) in an emergency can protect everyone around you.',
      },
      {
        key: 'C',
        label: 'Customers will never return to a unhonest (honest) shop that sells fake goods.',
        misconception: '见过 unhappy，就以为 honest 也加 un-。',
      },
      {
        key: 'D',
        label: 'Shadow puppetry is a traditional (tradition) Chinese art, and it is incorrect (correct) to call it outdated.',
      },
    ],
    correct_options: ['B', 'D'],
    misconception_hint: '先把 heavy 和 happy 的词尾比一比，再回想“不诚实的”怎么说。',
    solving_tip:
      '先看空里的词用来做什么，再逐个检查拼写。',
    explanation:
      '①A 用副词说明雪下得大，heavy 要先把 y 变成 i 再加 -ly，写 heavily，不是 heavyly。\n②B 的 a calm decision 表示“一个冷静的决定”。decide 变名词 decision，正确。\n③C 说卖假货的店不诚实，honest 的反义词是 dishonest，不是 unhonest。\n④D 的 traditional 表示“传统的”，incorrect 表示“不正确的”，都对。选 B、D。',
    pitfall_summary:
      '知道要表达否定也不能一律加 un-。把 honest 和 dishonest 成对记。',
    core_understanding:
      '给词加前缀可以改变意思，换词尾常能改变词性，如 correct 变 incorrect，tradition 变 traditional。',
    extension_tip:
      '“感谢她的善良”中 thank her for her ___ 填 kind 的什么形式？（答：填名词 kindness。）',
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
    misconception_hint: '先问“老师对什么感到惊讶”，再问“发明是谁做的”。',
    solving_tip:
      '先找谁感到惊讶，再找让老师惊讶的是什么。',
    explanation:
      '①s2 的 Our science teacher 是感到惊讶的人，放在开头。\n②接 s1 的 was truly surprised，truly 说明老师确实感到惊讶。\n③对什么感到惊讶用 be surprised at，接 s3 的 at the creative invention。\n④发明是学生做的，先放 s4 的 made by，再放 s5 的 “the lively eighth-graders.”。lively 形容学生活泼。\n⑤顺序是 s2 → s1 → s3 → s4 → s5。整句是 Our science teacher was truly surprised at the creative invention made by the lively eighth-graders.',
    pitfall_summary:
      '别把 made by 直接接在老师后面。学生做出来的是发明，所以 made by 放在 invention 后。',
    core_understanding:
      'be surprised at 后接让人惊讶的事情。made by 后面说明是谁做的。',
    extension_tip:
      '改成这项发明作主语，surprised 怎么变？（答：用 surprising，如 The creative invention was truly surprising to our science teacher.）',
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
    misconception_hint: '把 L1 的空暂时换成 very，再想想 terrible 的副词怎样拼。',
    solving_tip:
      '先看空前空后的词，再判断要换词性还是换成相反的意思。',
    explanation:
      '①L1 的 sorry 前要用副词表示“非常”。terrible 末尾的 e 换成 y，写 terribly，配 R4，不是 R2 的 terriblely。\n②L2 的 the team’s great 后缺名词。achieve 保留 e，加 -ment 变成 achievement（成就），配 R1。\n③L3 说用筷子指人不礼貌，polite 加 im- 变成 impolite，配 R5。\n④L4 说让人保持健康，要用形容词 healthy，配 R3。',
    pitfall_summary:
      '别把所有词尾的 e 都去掉。terrible 变 terribly 要换掉 e，achieve 变 achievement 却保留 e。',
    core_understanding:
      '有时要换词性，如 health 变 healthy。有时词性不变，只把意思变成相反的，如 polite 变 impolite。',
    extension_tip:
      'Fresh vegetables are good for our ___ 里用 health 还是 healthy？（答：用名词 health，表示“我们的健康”。）',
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
        misconception: '看见 an 就填名词，没注意后面已经有名词 voice。',
      },
      {
        key: 'B',
        label: '第三步应改为：修饰人的 voice / look / expression 等外露声音表情时，流露的是人内心“感到激动的”感受，应填 excited。',
      },
      {
        key: 'C',
        label: '第三步应改为：因为前面有动词 spoke，此处应填副词 excitedly（in an excitedly voice）。',
        misconception: '以为修饰 spoke 要用副词，没看出空就在 voice 前面。',
      },
      {
        key: 'D',
        label: '第三步填 exciting 没错，只需把原题前面的冠词 an 改成 a 即可。',
        misconception: '以为只要改冠词就行。exciting 也以元音开头，前面不能用 a。',
      },
    ],
    correct_option: 'B',
    misconception_hint: '把“导游很激动”和“导游的声音让别人激动”分别读一遍，哪句更符合这里的意思？',
    solving_tip:
      '依次看四个空，特别想想第三空是谁感到激动。',
    explanation:
      '①爬山让人累，用 tiring。说登山者笑得开心，用副词 happily。前两步都对。\n②第三空说导游的声音流露出激动，用 excited。exciting 说的是让听的人激动，意思不同。\n③A 只看见 an 就填名词 excitement，C 看到 spoke 就填副词 excitedly。这里要用形容词修饰 voice，D 换成 a 也不对，因为 exciting 和 excited 都以元音开头。\n④大家都安全，说明合作时很细心，第四步用 careful 合适。最先错在第三步，选 B。',
    pitfall_summary:
      'voice 不是人，但声音能流露出人的心情。不要只看它是人还是物。',
    core_understanding:
      '形容声音、表情或眼神时，如果说的是这个人的感受，常用 -ed 形容词。',
    extension_tip:
      '“粗心的错误差点造成事故”里，___ mistakes 填 care 的什么形式？（答：填 careless，表示“粗心的”。）',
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
