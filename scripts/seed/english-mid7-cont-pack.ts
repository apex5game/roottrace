import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'confirmed',
  reviewer: 'RootTrace 课程扩充教研组（逐题确认）',
  date: '2026-12-08',
};

const TOPICS: Topic[] = [
  {
    id: 'eng.present-continuous',
    subject: 'english',
    name: '现在进行时（am / is / are + 动词 -ing）',
    grade: 6,
    stage: '小学',
    module: 'eng_tense_voice',
    standard:
      '掌握现在进行时双核谓语结构 am/is/are + V-ing、现在分词四类拼写规则（直加/去不发音e/重读闭音节双写/ie变y），能根据时间信号词与一般现在时准确切换，识别一般不用进行时的状态动词',
    curriculum_ref:
      "人教PEP版五年级下册相关单元；人教版初中英语（2024）七年级下册 Unit 5、Unit 6 语法：Present continuous tense；英语课标（2022）二级语法",
    mastery:
      '写现在进行时绝不漏写 be 动词（*Tom playing）也绝不混写原形（*is play）；精准拼写 running/swimming/shopping/beginning/making/lying 并避开 listening/opening/seeing 陷阱；能对照 Look!/right now 与 usually/every evening 自如切换时态',
    study_guide: {
      concept_plain:
        "“我每天游泳”和“我正在游泳”说的是两件事。每天的习惯用一般现在时，说 I swim every day. 此刻正在做的事用现在进行时，说 I am swimming now. 注意 am 和 swimming 两部分都要有。",
      core_rules: [
        '现在进行时用 be 动词加动词的 -ing 形式。I 用 am，he、she、it 用 is，you、we、they 用 are。',
        '许多动词直接加 -ing，如 play 变 playing。make 去掉不发音的 e 变 making，lie 把 ie 换成 y 再加 -ing，变 lying。',
        '词尾是重读闭音节，最后是一个元音字母加一个辅音字母时，通常双写最后一个字母再加 -ing。比如 run 变 running，begin 变 beginning。',
        '提问时把 be 动词移到主语前，否定时在 be 动词后加 not。know、want、belong 等表示状态时一般不用进行时。',
      ],
      steps: [
        '第一步：圈出 usually、every day 或 right now 等时间词，分清平时的习惯和眼前的动作。',
        '第二步：看看动词说的是动作还是状态。是正在做的动作，再用现在进行时。',
        '第三步：找到主语，选 am、is 或 are。读一读动词，想好怎样加 -ing。',
        '第四步：检查两部分有没有漏写。问句再检查 be 动词是不是在主语前面。',
      ],
      pitfall:
        '只写 Tom playing 或 Tom is play 都不完整，要写 Tom is playing。也别看到 now 就用进行时，比如“我现在知道了”说“I know now.”',
      parent_tip:
        "请孩子说“他们正在游泳”，再一起写 “They are swimming.” 比一比 swimming 和 listening。swim 末尾的 m 要双写，listen 的重音在前，末尾的 n 只写一次。",
      worked_example: {
        problem:
          '用括号内动词的适当形式填空：① Look! Little Leo ______ (tie) his shoelaces by himself right now. ② Listen! Who ______ (begin) to play the violin in the music room? ③ Emma usually ______ (walk) to school, but it’s 7:40 a.m. now and she ______ (run) to catch the bus.',
        walkthrough: [
          '第一步：Look! 和 right now 说明利奥正在系鞋带。一个人用 is，tie 把 ie 换成 y 再加 -ing，填 is tying。',
          '第二步：Listen! 让我们听此刻的声音。begin 重音在后，双写 n 再加 -ing，填 is beginning。',
          '第三步：usually 说埃玛平时走路上学。Emma 是一个人，用 walks。',
          '第四步：but 后面说现在正跑去赶车。she 用 is，run 双写 n，填 is running。',
        ],
        answer: '① is tying　② is beginning　③ walks; is running',
      },
      mistake_contrast: {
        wrong: 'Look! My mother shoping in the supermarket and my father is openning a carton of milk.',
        correct: 'Look! My mother is shopping in the supermarket and my father is opening a carton of milk.',
        analysis:
          '第一处少了 is，shop 还要双写 p，写成 is shopping。open 的重音在第一个音节，末尾的 n 不双写，写成 is opening。',
      },
      quick_checks: [
        {
          question: 'Tom playing football. 和 Tom is play football. 各少了什么？',
          answer:
            '第一句少了 is，第二句的 play 少了 -ing。要说 Tom is playing football.',
        },
        {
          question: '为什么不说 “I am knowing the answer right now.”？',
          answer:
            'know 表示知道，是一种状态。通常说 I know the answer right now.',
        },
      ],
    },
    verify: V,
  },
  {
    id: 'eng.verb-patterns-starter',
    subject: 'english',
    name: '常用动词搭配与花费句型（spend / take / cost / pay）',
    grade: 7,
    stage: '初中',
    module: 'eng_tense_voice',
    standard:
      '掌握礼貌意愿与提建议五大句型（would like (sb) to do / Why not do / What·How about doing / Let’s do / had better (not) do）、be good at / do well in doing 及四大花费动词（spend / pay / cost / take）的主语约束与固定句型骨架',
    curriculum_ref:
      '英语课标（2022）二级至三级核心动词搭配与句式：人教PEP版五上至六上及人教版（2024）七年级上下册意愿建议与花费表达',
    mastery:
      '能根据空格前是介词（at / in / about）还是建议结构（Why not / Let’s / had better）快速判断填 V-ing、to do 或原形；熟记 Would you like some...? 与 Yes, I’d love to.；能按“人作主语 spend/pay、物作主语 cost、It 作形式主语 take”准确选准四大花费动词及词形',
    study_guide: {
      concept_plain:
        "想约人一起打球，可以说 “Why not play?”，也可以说 How about playing? 意思相近，动词的写法却不同。说一件事花了多少钱或时间时，也要先看谁作主语。比如“我花了十元”和“这本书值十元”就可以用不同的动词。",
      core_rules: [
        'be good at、do well in、What about 和 How about 都以介词结尾。后面接动作时用 -ing 形式，如 How about swimming?',
        'would like 后接 to do，也可以在 to 前加人，表示想让谁做。Let’s、Why not、had better (not) 后面都接动词原形。',
        '人花时间或钱可用 spend...doing 或 spend...on，付钱买东西用 pay...for。物品花了某人多少钱用 cost，做事花时间常用 It takes someone time to do something.',
      ],
      steps: [
        '第一步：找出空前的短语，看看最后一个词是不是 at、in、about 这样的介词。',
        '第二步：分清是在邀请还是提建议。比较“Would you like to go?”和“Why not go?”。',
        '第三步：说花费时先找主语，再看说的是时间还是钱，后面有没有 on、for 或 to。',
        '第四步：检查时态和拼写。昨天付款用 paid，昨天花时间用 spent 或 took，表示花费的 cost 过去式还是 cost。',
      ],
      pitfall:
        '别把 Why not go 和 How about going 混成 Why not going。说花时间练习时，人作主语用 spend time practicing，换成 It takes... 就用 to practice。',
      parent_tip:
        '出门散步前轮流提议 “Why not go for a walk?” 和 “How about going for a walk?” 问“为什么一个用 go，一个用 going？”Why not 后接动词原形，about 是介词，后面接动词时用 -ing 形式。',
      worked_example: {
        problem:
          '用括号内动词的适当形式或恰当的花费动词填空：① — Would you like ______ (go) cycling by the lake? — Yes, I’d love ______. ② How about ______ (ask) Clara for advice? She does well in ______ (design) class newspapers. ③ Yesterday that canvas backpack ______ Leo eighty yuan, and it took him ten minutes ______ (walk) back home.',
        walkthrough: [
          '第一步：邀请别人骑车，用 Would you like to go cycling? 答应时说“Yes, I’d love to.”，保留 to。',
          '第二步：about 和 in 都是介词。ask 和 design 都加 -ing，填 asking 和 designing。',
          '第三步：背包作主语，昨天花了八十元，用过去式 cost。后面 It took him ten minutes 接 to walk。',
        ],
        answer: '① to go; to　② asking; designing　③ cost; to walk',
      },
      mistake_contrast: {
        wrong: 'Why not going to bed early? You had better not to spend too much time to play video games.',
        correct: 'Why not go to bed early? You had better not spend too much time playing video games.',
        analysis:
          'Why not 和 had better not 后都直接接动词原形，分别用 go 和 spend。花时间玩游戏用 spend time playing，不是 to play。',
      },
      quick_checks: [
        {
          question:
            '请别人喝茶，Would you like ___ warm tea? 选 some 还是 any？答应加入俱乐部能说 I’d love 吗？',
          answer:
            '请人喝茶常用 some。答应邀请要保留 to，说 I’d love to.',
        },
        {
          question: '“这本画册花了我 35 元”怎么用 pay、spend、cost 分别来说？',
          answer:
            'I paid 35 yuan for the picture book. I spent 35 yuan on the picture book. The picture book cost me 35 yuan.',
        },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  { from: 'eng.be-vs-aux-do', to: 'eng.present-continuous', strength: 'hard', reason: '现在进行时的谓语核心是 be (am/is/are) + V-ing，变否定与一般疑问直接操作 be 动词，绝不混入助动词 do/does，也绝不漏写 be 动词', verify: V },
  { from: 'eng.present-simple-3sg', to: 'eng.present-continuous', strength: 'hard', reason: '根据时间信号词（Look! / Listen! / now vs usually / every day）准确切换现在进行时与一般现在时三单形式是小学高段至初一的核心时态大关', verify: V },
  { from: 'eng.phonics-vowels-combos', to: 'eng.present-continuous', strength: 'soft', reason: '现在分词重读闭音节双写尾辅音（run→running, swim→swimming, shop→shopping）依赖自然拼读开闭音节发音规律', verify: V },
  { from: 'eng.present-continuous', to: 'eng.past-continuous-when-while', strength: 'soft', reason: '过去进行时（was/were + V-ing）直接复用了现在进行时的 V-ing 四类拼写规则与“正在进行”的体貌概念', verify: V },
  { from: 'eng.sentence-skeleton', to: 'eng.verb-patterns-starter', strength: 'hard', reason: '辨析四大“花费”动词（人作主语 spend...on/(in) doing & pay...for vs 物/It作主语 cost & It takes sb...to do）必须先看清句子的主语性质与句型骨架', verify: V },
  { from: 'eng.verb-patterns-starter', to: 'eng.non-finite-verbs', strength: 'soft', reason: '小学至初一积累的 like/enjoy/be good at + doing、would like/want + to do 与 Why not + 原形是八年级系统建立非谓语动词体系的感性基石', verify: V },
];

const QUESTIONS: Question[] = [
  // ==================== Topic 1: eng.present-continuous (9 questions) ====================
  {
    id: 'q.eng.present-continuous.1',
    topic_id: 'eng.present-continuous',
    role: 'primary',
    question_type: 'choice',
    prompt: '单项选择：Look! Danny and his cousin ______ paper lanterns in the classroom. Let’s go and watch!',
    options: [
      {
        key: 'A',
        label: 'making',
        misconception: '知道动作正在发生，就只加了 -ing，漏了 are。',
      },
      {
        key: 'B',
        label: 'is making',
        misconception: '只看到 Danny 一个人，没把 and his cousin 算进去。',
      },
      {
        key: 'C',
        label: 'are making',
      },
      {
        key: 'D',
        label: 'are make',
        misconception: '选对了 are，却忘了把 make 变成 making。',
      },
    ],
    correct_option: 'C',
    solving_tip: '看到 Look!，想想现在是谁在做灯笼。',
    explanation:
      '①Look! 和 Let’s go and watch! 说明两个人这会儿正在做灯笼，要用现在进行时。\n②Danny and his cousin 是两个人，用 are。A 少了 are，B 的 is 只适合一个人。\n③make 末尾的 e 不发音，去掉 e 再加 -ing，变成 making。D 还用原形 make，所以选 C 的 are making。',
    pitfall_summary:
      '只写 making 说明了做什么，却漏了 are。读一遍 Danny and his cousin are making，检查两部分。',
    core_understanding:
      '现在进行时用 am、is 或 are 加动词的 -ing 形式，表示动作正在发生。',
    extension_tip:
      '改成一般疑问句怎么说？（答：Are Danny and his cousin making paper lanterns in the classroom?）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'Look! 触发现在进行时，复数并列主语配 are + 去不发音 e 的 making',
    },
    verify: V,
  },
  {
    id: 'q.eng.present-continuous.2',
    topic_id: 'eng.present-continuous',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '用括号内动词的适当形式填空（写出完整谓语）：It’s 4:30 p.m. right now. Grandpa isn’t in the living room — he ______ (swim) in the community pool.',
    accepted_answers: ['is swimming'],
    placeholder: '请填写完整谓语（两个英文单词）',
    misconception_hint:
      '先写 he 后面要用的 be 动词，再看看 swimming 里有几个 m。',
    solving_tip: '先找 right now，再看空前的 he。题目要填完整的谓语。',
    explanation:
      '①现在是下午四点半，爷爷不在客厅，正在泳池游泳。这里用现在进行时。\n②he 指爷爷一个人，先写 is。\n③swim 只有一个音节，短元音 /ɪ/ 后只有一个辅音字母 m。双写 m 再加 -ing，得到 swimming。\n④两部分合起来填 is swimming。',
    pitfall_summary:
      '写成 swiming 就少了一个 m。写完 swimming 还要往前看有没有 is。',
    core_understanding:
      '像 swim 这样以重读闭音节结尾，末尾是一个元音字母加一个辅音字母的词，通常双写最后的辅音字母再加 -ing。',
    extension_tip:
      '换成 listen，完整的谓语是什么？（答：is listening。listen 的重音在前面，不双写 n。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'right now 对应现在进行时，主语 he 配 is，重读闭音节 swim 双写 m 得 is swimming',
    },
    verify: V,
  },
  {
    id: 'q.eng.present-continuous.3',
    topic_id: 'eng.present-continuous',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '单项选择：My sister usually ______ English songs every evening, but listen! She ______ a Chinese folk song right now.',
    options: [
      {
        key: 'A',
        label: 'sings; sings',
        misconception: '只看到 every evening，没注意后面的 right now。',
      },
      {
        key: 'B',
        label: 'is singing; is singing',
        misconception: '只看到 listen，就把平时的习惯也写成了正在做。',
      },
      {
        key: 'C',
        label: 'sing; is singing',
        misconception: '知道前面说习惯，却忘了 My sister 后用 sings。',
      },
      {
        key: 'D',
        label: 'sings; is singing',
      },
    ],
    correct_option: 'D',
    solving_tip: '把 but 前后分开看，哪边说平时，哪边说此刻？',
    explanation:
      '①usually 和 every evening 说明姐姐平时每晚唱英文歌。My sister 是一个人，用 sings。\n②B 把习惯写成正在做，C 用 sing，漏了 s。\n③listen 和 right now 说明现在正在唱中国民歌，用 is singing。A 的第二空仍是 sings，不合适。\n④两空分别填 sings 和 is singing，选 D。',
    pitfall_summary:
      '两边都是唱歌，不代表时态一样。注意 but 后面说的是现在听到的歌。',
    core_understanding:
      '一般现在时可以说平时的习惯，现在进行时说此刻正在做的事。',
    extension_tip:
      '两句的主语换成 My parents 和 They 呢？（答：填 sing 和 are singing。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'usually + every evening 对应一般现在时三单 sings；listen! + right now 对应现在进行时 is singing',
    },
    verify: V,
  },
  {
    id: 'q.eng.present-continuous.4',
    topic_id: 'eng.present-continuous',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '【多选题】下列四组动词变成现在分词（V-ing）的拼写中，组内三个词**全部拼写正确**的有哪些组？',
    options: [
      {
        key: 'A',
        label: 'make → making, write → writing, see → seeing',
      },
      {
        key: 'B',
        label: 'run → running, shop → shopping, begin → beginning',
      },
      {
        key: 'C',
        label: 'listen → listenning, open → openning, sit → sitting',
        misconception: '把 sit 的写法用在了 listen、open 上，没注意后两个词的重音在前面。',
      },
      {
        key: 'D',
        label: 'lie → lieing, tie → tying, put → puting',
        misconception: '记住了 tie 变 tying，却没把 lie 同样改成 lying。put 还要双写 t。',
      },
    ],
    correct_options: ['A', 'B'],
    misconception_hint:
      '把 begin 和 open 读一遍，哪一个重音在最后？',
    solving_tip: '先看词尾是 e 还是 ie，再听重音落在哪里。每组三个都要检查。',
    explanation:
      '①A 的 make、write 去掉不发音的 e，变成 making、writing。see 的 ee 要保留，写 seeing，三个都对。\n②B 的 run、shop、begin 都要双写最后一个字母，写 running、shopping、beginning，都对。\n③C 的 sitting 对，但 listen 和 open 的重音不在最后，应写 listening 和 opening。\n④D 的 tying 对，lie 要写 lying，put 要写 putting。所以选 A、B。',
    pitfall_summary:
      '看到末尾只有一个辅音字母就双写，容易写成 openning。先听最后一个音节是不是重读。',
    core_understanding:
      '不发音的 e 通常去掉再加 -ing，ie 通常先变成 y。是否双写还要看重音和词尾拼写。',
    extension_tip:
      'die 和 have 加 -ing 怎么写？（答：dying 和 having。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'A组考查去哑巴e与双e保留；B组考查单双音节重读闭音节双写；C组含假双写错误；D组含lie与put拼写错误',
    },
    verify: V,
  },
  {
    id: 'q.eng.present-continuous.5',
    topic_id: 'eng.present-continuous',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】判断下列句子的时态形式是否正确：“Look at that cool skateboard! Is it belonging to your cousin right now?”',
    correct_boolean: false,
    misconception_hint:
      '比较“正在玩滑板”和“滑板属于谁”，哪个是在说动作？',
    solving_tip: '先想 belong to 是说正在做什么，还是说东西归谁。',
    explanation:
      '①belong to 表示“属于”。这里问滑板是不是你表亲的。\n②归谁所有是一种状态，不是正在做的动作。即使有 Look 和 right now，通常也不用 is belonging。\n③用一般现在时提问，说 Does it belong to your cousin right now? 所以原句不对。',
    pitfall_summary:
      '见到 right now 就加 -ing，容易忽略动词的意思。先问自己这是不是正在做的动作。',
    core_understanding:
      'belong、know、want 等词表示归属、知道或意愿时，通常不用进行时。',
    extension_tip:
      '“我现在想喝点热汤”怎么说？（答：I want some hot soup now. 一般不用 am wanting。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '静态归属动词 belong 不用于进行时态，正确疑问句为 Does it belong to...',
    },
    verify: V,
  },
  {
    id: 'q.eng.present-continuous.6',
    topic_id: 'eng.present-continuous',
    role: 'practice',
    question_type: 'fill_blank',
    prompt: '用括号内动词的适当形式填空（写出完整谓语）：Look! A lazy orange cat ______ (lie) on the sunny balcony right now.',
    accepted_answers: ['is lying'],
    placeholder: '请填写完整谓语（两个英文单词）',
    misconception_hint:
      '想想 tie 变成 tying 时，最后两个字母发生了什么变化。',
    solving_tip: '先数有几只猫，再看 lie 的最后两个字母。',
    explanation:
      '①Look! 和 right now 告诉我们，小猫此刻正躺在阳台上。\n②A lazy orange cat 只有一只猫，用 is。\n③lie 表示“躺”，结尾的 ie 先变成 y，再加 -ing，写成 lying。\n④完整答案是 is lying。',
    pitfall_summary:
      'lie 不能直接加 -ing 写成 lieing，也不能只去 e。要把 ie 一起换成 y。',
    core_understanding:
      'lie、tie、die 这几个词加 -ing 时，先把 ie 换成 y。',
    extension_tip:
      '两只橘猫没有躺在那里，怎么填？（答：aren’t lying 或 are not lying。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'Look! + right now 对应现在进行时，单数主语配 is，lie 变 ie 为 y 加 -ing 得 is lying',
    },
    verify: V,
  },
  {
    id: 'q.eng.present-continuous.7',
    topic_id: 'eng.present-continuous',
    role: 'practice',
    question_type: 'step_order',
    prompt: '【连词成句排序】请将下列打乱的词块按正确语序排列，组成一句语法规范的现在进行时特殊疑问句：',
    items: [
      { id: 's1', label: 'the children' },
      { id: 's2', label: 'putting' },
      { id: 's3', label: 'Why' },
      { id: 's4', label: 'their wet coats on the chair?' },
      { id: 's5', label: 'are' },
    ],
    correct_order: ['s3', 's5', 's1', 's2', 's4'],
    misconception_hint:
      '先说 The children are putting...，再把 are 移到 Why 后面。',
    solving_tip: '先找表示“为什么”的词，再想提问时 are 放在哪里。',
    explanation:
      '①s3 的 Why 问原因，放在句首。\n②这是问句，are 要放在主语前，第二张是 s5。\n③接着放 s1 的 the children，再放 s2 的 putting。put 加 -ing 要双写 t。\n④s4 的 their wet coats on the chair? 放在最后。连起来是 Why are the children putting their wet coats on the chair?',
    pitfall_summary:
      '按陈述句顺序写成 Why the children are... 就不对了。直接提问时把 are 移到主语前。',
    core_understanding:
      '用 Why 问正在发生的事，可以按 Why、be 动词、主语、动词的 -ing 形式来排。',
    extension_tip:
      '改成“孩子们没有把湿外套放在椅子上”呢？（答：The children aren’t putting their wet coats on the chair.）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '特殊疑问句唯一合法语序：Why + are + the children + putting + their wet coats on the chair?',
    },
    verify: V,
  },
  {
    id: 'q.eng.present-continuous.8',
    topic_id: 'eng.present-continuous',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '【语境与谓语词形配对】请根据左侧四个句子的时间线索、主语单复数与动词性质，匹配右侧唯一正确的谓语形式（右侧含 1 个干扰项）：',
    left_items: [
      { id: 'L1', label: 'Quiet, please! Mum ___ an email in the study right now. (write)' },
      { id: 'L2', label: 'Look! Chef Lin ___ carrots into small cubes for soup. (cut)' },
      { id: 'L3', label: 'Listen! The students ___ carefully to the science teacher. (listen)' },
      { id: 'L4', label: 'Jack feels thirsty right now, so he ___ a glass of cold water. (want)' },
    ],
    right_options: [
      { id: 'R1', label: 'are listening' },
      { id: 'R2', label: 'wants' },
      { id: 'R3', label: 'is cutting' },
      { id: 'R4', label: 'is wanting' },
      { id: 'R5', label: 'is writing' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R5' },
      { left_id: 'L2', right_id: 'R3' },
      { left_id: 'L3', right_id: 'R1' },
      { left_id: 'L4', right_id: 'R2' },
    ],
    misconception_hint:
      '比较“正在切东西”和“想要水”，哪一个表示愿望？',
    solving_tip: '每句先看是不是正在做的动作，再看是谁在做。',
    explanation:
      '①L1 请大家安静，妈妈正在写字。write 去掉 e，写 is writing，配 R5。\n②L2 让我们看林师傅正在切东西。cut 双写 t，写 is cutting，配 R3。\n③L3 有 Listen!，学生不止一个。listen 不双写 n，写 are listening，配 R1。\n④L4 的 want 说的是想要什么，通常不用 R4 的 is wanting。主语 he 后用 wants，配 R2。',
    pitfall_summary:
      '看到 right now 容易给 want 加 -ing。这里表达愿望，不是正在做的动作。',
    core_understanding:
      '先用动词的意思判断能不能用进行时，再按主语选 am、is 或 are。',
    extension_tip:
      '把 he wants a glass of cold water 换成更客气的说法呢？（答：He would like a glass of cold water.）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'L1->R5(去e), L2->R3(双写t), L3->R1(复数are+首音节重读不双写), L4->R2(静态动词wants); R4为干扰项且顺序已打乱',
    },
    verify: V,
  },
  {
    id: 'q.eng.present-continuous.9',
    topic_id: 'eng.present-continuous',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】小宇把一般现在时句子“Tom has lunch at school every day.”用时间状语“right now”改写为现在进行时的肯定句与一般疑问句。请审阅他的四步推导，找出**最早出错**的一步并选出正确订正：',
    steps: [
      {
        id: 'step1',
        label: '第一步（换信号定时态）：把句末的 every day 替换为此刻信号词 right now，确定谓语需由一般现在时 has 切换为现在进行时“be + V-ing”。',
      },
      {
        id: 'step2',
        label: '第二步（按主语选 be 动词）：主语 Tom 是第三人称单数，因此双核谓语的前半部分选用单数 be 动词 is。',
      },
      {
        id: 'step3',
        label: '第三步（变 V-ing 写肯定句）：先把 has 还原为原形 have，再直接在词尾加 -ing，写出肯定句“Tom is haveing lunch at school right now.”。',
      },
      {
        id: 'step4',
        label: '第四步（变一般疑问句）：把肯定句中的 be 动词 is 直接提到主语 Tom 前面，句末改问号。',
      },
    ],
    error_step_id: 'step3',
    correction_options: [
      {
        key: 'A',
        label: '第三步应改为：去掉动词原形 have 词尾不发音的字母 e 再加 -ing，写出肯定句“Tom is having lunch at school right now.”。',
      },
      {
        key: 'B',
        label: '第三步应改为：不用还原原形，直接在三单形式 has 后加 -ing，写出“Tom is hasing lunch at school right now.”。',
        misconception: '看到原句有 has，就直接加了 -ing。',
      },
      {
        key: 'C',
        label: '第三步应改为：去掉前面的 is，只保留分词写出“Tom having lunch at school right now.”。',
        misconception: '以为 having 已经表示正在吃，漏了 is。',
      },
      {
        key: 'D',
        label: '第三步应改为：have 永远属于静态动词不能用进行时，应保持“Tom has lunch at school right now.”。',
        misconception: '只记住 have 表示“拥有”，没注意这里是“吃午饭”。',
      },
    ],
    correct_option: 'A',
    misconception_hint:
      '想想 make 变成 making 时怎样处理 e，have 也一样。',
    solving_tip: '先看 have lunch 的意思，再从 have 的原形开始拼写。',
    explanation:
      '①right now 表示此刻，Tom 一个人用 is。前两步都对。\n②第三步把 has 还原成 have 没错，但要去掉不发音的 e 再加 -ing，写成 having。B 的 hasing 没有先还原。\n③C 漏了 is。D 把 have lunch 的 have 当成“拥有”，其实这里是“吃”，可以说正在吃。\n④第四步把 is 提到句首的方法对。最先错在第三步，改成 “Tom is having lunch at school right now.”，选 A。',
    pitfall_summary:
      '别在 has 后直接加 -ing。按 has → have → having 的顺序写。',
    core_understanding:
      'have 表示“拥有”时通常不用进行时。have lunch 表示吃午饭，可以用进行时。',
    extension_tip:
      '改好后的一般疑问句怎么说？（答：Is Tom having lunch at school right now?）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'step3 最早出错：have 变现在分词须去不发音 e 为 having，且 have lunch 表动态动作可用进行时',
    },
    verify: V,
  },

  // ==================== Topic 2: eng.verb-patterns-starter (9 questions) ====================
  {
    id: 'q.eng.verb-patterns-starter.1',
    topic_id: 'eng.verb-patterns-starter',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '主人热情地请客人喝果汁，希望对方接受。选出最合适的一项：— Would you like ______ fresh orange juice? And would you like ______ table tennis with us later?\n— Yes, please. And I’d love ______!',
    options: [
      {
        key: 'A',
        label: 'any; to play; to',
        misconception: '把疑问句中常用 any 的习惯用到了请人喝饮料的场合。',
      },
      {
        key: 'B',
        label: 'some; to play; to',
      },
      {
        key: 'C',
        label: 'some; playing; to',
        misconception: '想到 like playing，没注意前面有 would。',
      },
      {
        key: 'D',
        label: 'some; to play; /（不填）',
        misconception: '以为省略打球这件事时，to 也跟着省略。',
      },
    ],
    correct_option: 'B',
    solving_tip: '分清第一句是请人喝果汁，第二句是邀请人打球。',
    explanation:
      '①请人喝点果汁，希望对方接受，通常说 Would you like some fresh orange juice? A 的 any 不如 some 合适。\n②邀请对方打球用 would like to play，C 的 playing 不合适。\n③回答愿意去时说 I’d love to! 可以不重复 play table tennis，但不能像 D 那样连 to 也省掉。\n④三空是 some、to play、to，选 B。',
    pitfall_summary:
      '疑问句不一定用 any。请人吃喝时，常用 some 表示期待对方接受。',
    core_understanding:
      'would like 后面可接想要的东西，也可接 to 加动词原形，说明想做什么。',
    extension_tip:
      '婉拒果汁和打球邀请分别怎么说？（答：可以说 No, thanks. 和 I’d love to, but I have to go home.）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '礼貌邀请 Would you like some... + would like to do + 肯定简略回答 I’d love to',
    },
    verify: V,
  },
  {
    id: 'q.eng.verb-patterns-starter.2',
    topic_id: 'eng.verb-patterns-starter',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '用括号内动词的适当形式填空：Leo is very interested in robotics, and he spends forty minutes ______ (build) robot models every Friday afternoon.',
    accepted_answers: ['building', 'in building'],
    placeholder: '请填写正确的动词形式',
    misconception_hint:
      '看 spends 后接的是动作还是物品。动作要写成什么形式？',
    solving_tip: '先圈出 spends forty minutes，看看这四十分钟用来做什么。',
    explanation:
      '①Leo 每周五下午花四十分钟搭机器人模型。主语 he 指人，句中用 spends。\n②表示花时间做某事，用 spend 加时间，再接动词的 -ing 形式，前面的 in 常省略。\n③build 直接加 -ing，填 building。写全也可以说 in building。',
    pitfall_summary:
      '别把 It takes...to do 的 to do 搬到 spend 后面。这里用 building，不用 to build。',
    core_understanding:
      '人花时间做某事，可以说 spend time (in) doing something。',
    extension_tip:
      '说“他在机器人模型上花了很多钱”怎么说？（答：He spends a lot of money on robot models.）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'sb spends + 时间 + (in) doing sth 固定搭配，填 building（或 in building）',
    },
    verify: V,
  },
  {
    id: 'q.eng.verb-patterns-starter.3',
    topic_id: 'eng.verb-patterns-starter',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '单项选择：It’s raining heavily outside. You’d better ______ out right now. Why not ______ at home? How about ______ chess with Grandpa?',
    options: [
      {
        key: 'A',
        label: 'not go; stay; playing',
      },
      {
        key: 'B',
        label: 'not to go; stay; playing',
        misconception: '把 had better not go 和 not to go 两种说法混在了一起。',
      },
      {
        key: 'C',
        label: 'not go; staying; play',
        misconception: '把 Why not 和 How about 后面接的形式记反了。',
      },
      {
        key: 'D',
        label: 'don’t go; to stay; playing',
        misconception: '把“最好别去”当成命令 Don’t go，又在 Why not 后多加了 to。',
      },
    ],
    correct_option: 'A',
    solving_tip: '分别读出 You’d better、Why not 和 How about，别把三处都按同一种写法填。',
    explanation:
      '①雨很大，最好现在别出去。had better 后用 not go，不是 B 的 not to go，也不是 D 的 don’t go。\n②Why not 后接原形 stay，C 的 staying 和 D 的 to stay 都不合适。\n③How about 后面用 playing，不能像 C 那样用 play。三空是 not go、stay、playing，选 A。',
    pitfall_summary:
      '中文都是提建议，英语接法却不同。比较“Why not play?”和“How about playing?”。',
    core_understanding:
      'had better 和 Why not 后接动词原形。about 是介词，后面的动词要加 -ing。',
    extension_tip:
      '把 Why not stay at home? 改成 Let’s 开头呢？（答：Let’s stay at home.）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'had better not + 原形 not go；Why not + 原形 stay；how about + V-ing playing',
    },
    verify: V,
  },
  {
    id: 'q.eng.verb-patterns-starter.4',
    topic_id: 'eng.verb-patterns-starter',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '【多选题】下列四个表达“花费时间或金钱”的英语句子中，**主语搭配、动词过去式与后置结构全部正确**的有哪些？',
    options: [
      {
        key: 'A',
        label: 'It took the volunteers three hours to clean up the park last Sunday.',
      },
      {
        key: 'B',
        label: 'This new English-Chinese dictionary costed me sixty-eight yuan yesterday.',
        misconception: '知道要用过去式，就按一般动词的规则给 cost 加了 -ed。',
      },
      {
        key: 'C',
        label: 'My cousin paid forty-five yuan for two science museum tickets online.',
      },
      {
        key: 'D',
        label: 'The little girl spent half an hour to draw a thank-you card for her mum.',
        misconception: '想到 It took...to draw，就把 to draw 接到了 spent 后。',
      },
    ],
    correct_options: ['A', 'C'],
    misconception_hint:
      '先看 B 的过去式，再看 D 的 spent 后面能不能接 to draw。',
    solving_tip: '先看谁花钱或时间，再看动词的过去式和后面接的词。',
    explanation:
      '①A 用 It took the volunteers three hours to clean up...，说志愿者打扫用了三小时，正确。\n②B 的主语是词典，表示“花了多少钱”用 cost。它的过去式仍是 cost，不是 costed。\n③C 说表亲花钱买票，用 paid...for...，正确。\n④D 用 spent 表示花半小时画卡片，后面要用 drawing，不用 to draw。选 A、C。',
    pitfall_summary:
      '看到 yesterday 就给 cost 加 -ed。记住表示“花费”时，cost 的过去式不变。',
    core_understanding:
      '人花钱可用 pay...for 或 spend...on，东西值多少钱用 cost，做事花时间常用 It takes...to do。',
    extension_tip:
      '把 B 改成 I 开头并用 spend 呢？（答：I spent sixty-eight yuan on this new English-Chinese dictionary yesterday.）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'A符合It took sb time to do；C符合sb paid money for sth；B过去式costed错；D中spent后误接to draw',
    },
    verify: V,
  },
  {
    id: 'q.eng.verb-patterns-starter.5',
    topic_id: 'eng.verb-patterns-starter',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】判断下列同义改写是否语法完全正确：“‘Tina is good at swimming, so let’s invite her to our team.’可以同义改写为‘Tina does well in swimming, so why don’t we invite her to our team?’”',
    correct_boolean: true,
    misconception_hint:
      '把 Tina 换成 she，想想用 do 还是 does。再看两个介词后面的 swimming。',
    solving_tip: '分两段比较，先看是否都说蒂娜擅长游泳，再看是否都在建议邀请她。',
    explanation:
      '①is good at 和 does well in 都能表示擅长。Tina 是一个人，一般现在时用 does。\n②at 和 in 都是介词，后面都接 swimming，swim 要双写 m。\n③let’s invite 和 why don’t we invite 都是建议大家邀请蒂娜。invite 都用原形，后一句用问号，所以改写正确。',
    pitfall_summary:
      '把 is good at 换成 do well in，容易忘记主语是 Tina。这里要把 do 改成 does。',
    core_understanding:
      '同样表示擅长，可以说 be good at doing，也可以说 do well in doing。',
    extension_tip:
      '“蒂娜不擅长游泳”有哪两种说法？（答：Tina isn’t good at swimming. 或 Tina doesn’t do well in swimming.）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'is good at swimming = does well in swimming；let’s invite = why don’t we invite? 语法与标点均严密正确',
    },
    verify: V,
  },
  {
    id: 'q.eng.verb-patterns-starter.6',
    topic_id: 'eng.verb-patterns-starter',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '同义句转换填空（填写完整的动词不定式）：Mia spent twenty minutes tidying her bookshelf yesterday. → It took Mia twenty minutes ______ her bookshelf yesterday.',
    accepted_answers: ['to tidy'],
    placeholder: '请填写两个英文单词',
    misconception_hint:
      '先读 It took Mia twenty minutes...，想想接下来要不要 to。',
    solving_tip: '看主语从 Mia 换成了什么，动词又从 spent 换成了什么。',
    explanation:
      '①原句是 Mia spent twenty minutes tidying...，用 spent，所以接 tidying。\n②新句以 It took Mia 开头，后面要接时间和 to 加动词原形。\n③tidying 的原形是 tidy，加上 to，填 to tidy。',
    pitfall_summary:
      '句意没变，不等于词形也不变。换成 took 就不能照抄 tidying。',
    core_understanding:
      '同样说某人花时间做事，用 spent 时接 doing，用 It took 时接 to do。',
    extension_tip:
      '对 twenty minutes 提问怎么说？（答：How long did it take Mia to tidy her bookshelf yesterday? 有了 did，took 改回 take。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'sb spent time doing sth 转换为 It took sb time to do sth，tidying 对应切换为 to tidy',
    },
    verify: V,
  },
  {
    id: 'q.eng.verb-patterns-starter.7',
    topic_id: 'eng.verb-patterns-starter',
    role: 'practice',
    question_type: 'step_order',
    prompt: '【连词成句排序】请将下列打乱的词块按正确语序排列，组成一句符合“想要某人做某事”结构的规范英语句子：',
    items: [
      { id: 's1', label: 'to share' },
      { id: 's2', label: 'every student' },
      { id: 's3', label: 'Miss Li' },
      { id: 's4', label: 'a favourite book in class.' },
      { id: 's5', label: 'would like' },
    ],
    correct_order: ['s3', 's5', 's2', 's1', 's4'],
    misconception_hint:
      '回答“谁来分享”，把这个人放在 would like 后面。',
    solving_tip: '先找出是谁提出了愿望，再看想让谁做什么。',
    explanation:
      '①s3 的 Miss Li 是提出愿望的人，放在开头。\n②s5 的 would like 表示“想要”，接在 Miss Li 后面。\n③李老师想让每个学生分享，先放 s2 的 every student。\n④再说做什么，接 s1 的 to share。\n⑤s4 说分享什么、在哪里分享，放在最后。整句是 Miss Li would like every student to share a favourite book in class.',
    pitfall_summary:
      '把 to share 直接放在 would like 后面，就变成李老师自己想分享了。',
    core_understanding:
      'would like someone to do something 表示“想让某人做某事”。做这件事的人放在 to 前面。',
    extension_tip:
      '换用 hope，能说 hope every student to share 吗？（答：不能。可以说 Miss Li hopes every student will share a favourite book in class.）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'would like sb to do sth 唯一合法语序：Miss Li + would like + every student + to share + a favourite book in class.',
    },
    verify: V,
  },
  {
    id: 'q.eng.verb-patterns-starter.8',
    topic_id: 'eng.verb-patterns-starter',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '【四大“花费”动词句型与时态配对】请根据左侧四个句子的主语性质、后置搭配及时间标志词，匹配右侧唯一正确的谓语动词（右侧含 1 个干扰项）：',
    left_items: [
      { id: 'L1', label: 'My elder brother ___ two hours practicing the guitar every weekend.' },
      { id: 'L2', label: 'That pair of warm winter gloves ___ Aunt May ninety yuan last week.' },
      { id: 'L3', label: 'Uncle Bob ___ three hundred yuan for the high-speed train ticket yesterday.' },
      { id: 'L4', label: 'It usually ___ me fifteen minutes to ride my bike to the city library.' },
    ],
    right_options: [
      { id: 'R1', label: 'paid' },
      { id: 'R2', label: 'takes' },
      { id: 'R3', label: 'costed' },
      { id: 'R4', label: 'spends' },
      { id: 'R5', label: 'cost' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R4' },
      { left_id: 'L2', right_id: 'R5' },
      { left_id: 'L3', right_id: 'R1' },
      { left_id: 'L4', right_id: 'R2' },
    ],
    misconception_hint:
      '先找出后面有 for 的一句和以 It 开头的一句。',
    solving_tip: '先圈出每句的主语，再找 every weekend、last week 这样的时间词。',
    explanation:
      '①L1 说哥哥每周末花两小时练习。后面有 practicing，主语是一个人，用 spends，配 R4。\n②L2 说这双手套上周花了九十元。cost 的过去式还是 cost，配 R5，不是 R3 的 costed。\n③L3 说鲍勃叔叔昨天花钱买票，后面有 for，用 paid，配 R1。\n④L4 用 It 开头，usually 表示通常，后面有 to ride，用 takes，配 R2。',
    pitfall_summary:
      '看到 last week 要想到过去式，但不是所有过去式都加 -ed。这里 cost 不变，pay 变 paid。',
    core_understanding:
      '判断用哪个“花费”动词时，看主语是人、物还是 It，再看后面接 for、doing 还是 to do。',
    extension_tip:
      '把 L2 改成说这双手套现在的价格呢？（答：用 costs。That pair 指一双，按单数看。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'L1->R4(人+spends+doing), L2->R5(物+过去式cost), L3->R1(人+paid+for), L4->R2(It+takes+to do); R3 costed为伪过去式干扰项',
    },
    verify: V,
  },
  {
    id: 'q.eng.verb-patterns-starter.9',
    topic_id: 'eng.verb-patterns-starter',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】小华给交换生笔友 Peter 写周末打球邀请便条，他的四步造句草稿如下。请审阅每一步的动词搭配，找出**最早出现语法错误**的一步并选出正确订正：',
    steps: [
      {
        id: 'step1',
        label: '第一步（夸赞对方擅长运动）：写出“I know you are really good at playing badminton.”。',
      },
      {
        id: 'step2',
        label: '第二步（发出礼貌邀请）：写出“Would you like to go to the sports center with me this Saturday?”。',
      },
      {
        id: 'step3',
        label: '第三步（提议碰面与训练安排）：写出“What about meet at the gate at 9:00 a.m. and spend an hour practicing together?”。',
      },
      {
        id: 'step4',
        label: '第四步（补充贴心提醒）：写出“You had better bring a bottle of water and a towel with you.”。',
      },
    ],
    error_step_id: 'step3',
    correction_options: [
      {
        key: 'A',
        label: '第三步应改为：把 What about 换为 Why not，并把 practicing 改为 to practice，即“Why not meet... and spend an hour to practice together?”。',
        misconception: '只顾把问句换成 Why not，没注意 spend 后仍要用 practicing。',
      },
      {
        key: 'B',
        label: '第三步应改为：在介词 about 后改用动词不定式，写出“What about to meet at the gate at 9:00 a.m. and to spend an hour practicing together?”。',
        misconception: '把 would like to do 的接法用在了 What about 后。',
      },
      {
        key: 'C',
        label: '第三步应改为：介词 about 后的两个并列动词均改为 V-ing 形式，写出“What about meeting at the gate at 9:00 a.m. and spending an hour practicing together?”。',
      },
      {
        key: 'D',
        label: '第三步应改为：只把第一个动词改为 meeting，保留后面的原形 spend，即“What about meeting at the gate at 9:00 a.m. and spend an hour practicing together?”。',
        misconception: '只把紧挨着 about 的 meet 改了，漏掉了 and 后的 spend。',
      },
    ],
    correct_option: 'C',
    misconception_hint:
      '把时间和地点先遮住，读 What about meet and spend...? 看两个动词要怎样一起改。',
    solving_tip: '看到 and，找出它连着的两个动作。看看它们是不是都跟在 about 后面。',
    explanation:
      '①第一步的 are good at playing 和第二步的 Would you like to go 都对。\n②第三步用 What about 提建议，about 后的 meet 和 spend 都要加 -ing，写成 meeting 和 spending。\n③D 只改了第一个动作。B 把两个动作都改成了 to 加原形，不能接在 about 后。\n④A 换成 Why not 后可以接原形，却把 spending an hour practicing 里的 practicing 改成了 to practice。花时间练习要用 practicing。\n⑤第四步的 had better bring 没错。最先错的是第三步，选 C。',
    pitfall_summary:
      '容易只改离 about 最近的 meet。读到 and 时，往后再找一个并列的动作。',
    core_understanding:
      'What about 后面有两个并列动作时，两个动词都要用 -ing 形式。',
    extension_tip:
      '想保留 meet 和 spend 两个原形，开头换成什么？（答：换成 Why not，后面仍说 spend an hour practicing together。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'step3 最早出错：介词 about 后的并列动词须同步用动名词 meeting ... and spending，且 spend an hour 后保持 practicing',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'english-mid7-cont-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
