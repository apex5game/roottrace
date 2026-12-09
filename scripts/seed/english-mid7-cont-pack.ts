import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 课程扩充教研组（双人核验）',
  date: '2026-12-08',
};

const TOPICS: Topic[] = [
  {
    id: 'eng.present-continuous',
    subject: 'english',
    name: '现在进行时（am/is/are + V-ing 四类拼写变形）与一般现在时对比',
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
        "现在进行时表示说话时正在进行的动作，结构是 am / is / are + V-ing，两部分都不能少（不能说 Tom playing football，也不能说 Tom is play football）。经常、习惯性的动作（usually、every evening、on Sundays）用一般现在时；此刻正在进行的动作（Look! Listen! right now）用现在进行时。know、like、want、belong 等表示心理状态或归属的动词，一般不用进行时。",
      core_rules: [
        '双核谓语规则：主语 + am / is / are + V-ing（两者缺一不可；变否定直接在 be 后加 not，变疑问直接把 be 提到主语前，绝不混入助动词 do / does）。',
        'V-ing 四类变形口诀：一般直加 -ing；词尾哑巴 e 去 e 再加（make→making, write→writing, have→having，注意 see→seeing 双 e 发音不去）；重读闭音节“辅元辅”双写尾字母（run→running, swim→swimming, shop→shopping, sit→sitting, put→putting, cut→cutting, begin→beginning，注意 listen / open 重音在首音节不双写！）；ie 结尾变 y 加（lie→lying, tie→tying, die→dying）。',
        '双时态切换信号灯：看到 Look! / Listen! / right now / 具体时刻（It’s 8:00 a.m.）切换现在进行时；看到 every evening / usually / on Sundays 切回一般现在时（三单主语记得加 -s / -es）。',
        '静态动词禁区：know（知道）、like（喜欢）、want（想要）、belong（属于）等感官心理与归属状态动词，即使句中有 now 也一般不用进行时。',
      ],
      steps: [
        '第一步（抓信号词与动词性质）：先圈出句中的时间信号词（Look! / Listen! / right now 还是 usually / every day），同时确认动词是不是 know / like / want / belong 等不用进行时的状态动词。',
        '第二步（看主语锁死 be 动词）：确定用现在进行时后，先按主语人称和单复数选准 am（配 I）、is（配第三人称单数或不可数主语）、are（配 you 或复数主语），先把双核谓语的前半截立稳。',
        '第三步（四步排查拼准 V-ing）：按“一查 ie 变 y（lie/tie/die）→ 二查词尾不发音 e（make/write/have，排除 see）→ 三查末音节重读辅元辅双写（run/swim/shop/sit/put/cut/begin，排除重音在前的 listen/open）→ 其余直加 -ing”拼出分词。',
        '第四步（复查句式防混搭）：检查否定句是否为 am not / isn’t / aren’t + V-ing，一般疑问句是否直接将 Am / Is / Are 提前，确保句中既没漏写 be 也没混入 do / does 或动词原形。',
      ],
      pitfall:
        '三大最高频丢分错误：① 受中文“汤姆正在踢足球”直译影响漏写 be 动词，写成“Look! Tom playing football.”；② 把重音在首音节的 listen、open 误双写成 listenning、openning，或把 have 忘了去 e 写成 haveing；③ 看见 now 就机械套用进行时，把“我现在想要一杯水”误写成“I am wanting a glass of water now.”。',
      parent_tip:
        "问孩子：为什么 swim 变成 swimming 要双写 m，而 listen 变成 listening 不双写 n？再问：are swimming 前面的 are 能不能省？能说出“词尾是重读闭音节才双写；be 动词不能漏掉”，说明现在进行时的构成和拼写都掌握了。",
      worked_example: {
        problem:
          '用括号内动词的适当形式填空：① Look! Little Leo ______ (tie) his shoelaces by himself right now. ② Listen! Who ______ (begin) to play the violin in the music room? ③ Emma usually ______ (walk) to school, but it’s 7:40 a.m. now and she ______ (run) to catch the bus.',
        walkthrough: [
          '先抓信号词定时态：① 有 Look! 和 right now → 现在进行时；② 有 Listen! → 现在进行时（疑问词 Who 作主语默认视为单数）；③ 前半句 usually 表日常习惯 → 一般现在时，后半句 it’s 7:40 a.m. now 表此刻正在进行 → 现在进行时。',
          '配准主谓一致：① 主语 Little Leo 是第三人称单数 → is + V-ing；② Who 视为单数 → is + V-ing；③ Emma 是三单，前半句用三单 walks，后半句 she 配 is + V-ing。',
          '核验 V-ing 四类拼写：tie 以 ie 结尾，变 ie 为 y 加 -ing → tying；begin 重音在第二音节 -gin（末音节重读“辅元辅”），双写 n 加 -ing → beginning；run 为单音节“辅元辅”，双写 n 加 -ing → running。',
          '整句复查双核完整性：is tying、is beginning、is running 均完整包含“be + V-ing”两个核心部件，且与常态动作 walks 形成鲜明对比。',
        ],
        answer: '① is tying　② is beginning　③ walks; is running',
      },
      mistake_contrast: {
        wrong: 'Look! My mother shoping in the supermarket and my father is openning a carton of milk.',
        correct: 'Look! My mother is shopping in the supermarket and my father is opening a carton of milk.',
        analysis:
          '前半句连犯两处错误：既漏掉了谓语必配的 be 动词 is，又漏掉了重读闭音节动词 shop 的尾字母双写（应为 is shopping）；后半句 open 的重音在第一个音节，末尾音节非重读，绝不能双写 n（应为 is opening）。',
      },
      quick_checks: [
        {
          question: '为什么“Look! Tom playing football.”和“Look! Tom is play football.”都是典型的错句？',
          answer:
            '现在进行时的谓语必须由“am / is / are + V-ing”双核共同构成：第一句漏掉了 be 动词 is（分词不能单独作谓语），第二句在 is 后误用了动词原形 play，唯一正确写法是“Look! Tom is playing football.”。',
        },
        {
          question: '“Right now I am knowing the answer to this riddle.”错在哪里？应该怎么改正？',
          answer:
            'know（知道）属于表示心理认知状态的静态动词，一般不用于进行时态；即使句首有 Right now，也必须改用一般现在时：“Right now I know the answer to this riddle.”。',
        },
      ],
    },
    verify: V,
  },
  {
    id: 'eng.verb-patterns-starter',
    subject: 'english',
    name: '高频基础动词与花费句型搭配（would like to do / be good at doing / spend·take·cost·pay）',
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
        "一些常用结构后面的动词形式是固定的：be good at、do well in、What/How about 的末尾是介词，后面的动词用 V-ing；would like（想要）后面接 to do；Let's、Why not、had better (not) 后面直接接动词原形。表示“花费”的四个词：spend 的主语是人（spend time/money on sth. 或 doing sth.）；pay 的主语是人（pay money for sth.）；cost 的主语是物（sth. costs sb. money）；take 常用 It takes sb. time to do sth.。先看主语是人、物还是 It，就能选对。",
      core_rules: [
        '礼貌意愿与擅长口诀：would like (sb) to do sth（招待询问“Would you like some tea?”保留 some 不用 any；肯定答语“Yes, I’d love to.”绝不能漏掉末尾的 to！）；be good at / do well in + V-ing。',
        '提建议句型两分法：What / How about + V-ing（about 是介词）；而 Why not + 动词原形（= Why don’t you + 动词原形）、Let’s + 动词原形、had better (not) + 动词原形（否定直接写 had better not do，不加 to 也不借 don’t）。',
        '四大“花费”主语骨架规则：人作主语 → sb spend(s) + 时间/金钱 + on sth / (in) doing sth（严禁接 to do！）或 sb pay(s) + 金钱 + for sth；物作主语 → sth cost(s) (sb) + 金钱（过去式仍为 cost，无 costed！）；形式主语 It → It takes / took sb + 时间 + to do sth。',
      ],
      steps: [
        '第一步（遇到动词搭配先看“尾巴”）：盯紧空格前最后一个词——若是介词 at / in / about / on / for，后面动词果断变 V-ing；若是 would like (sb)，后面锁死 to do；若是 Why not / Why don’t you / Let’s / had better (not)，直接填动词原形。',
        '第二步（遇到“花费”先圈主语性质）：圈出句首主语是“人”、“物”还是“It”——主语是人只能在 spend 和 pay 中二选一；主语是某件物品直接锁死 cost；主语是形式主语 It 且后面带 to do，直接锁死 take / took。',
        '第三步（人作主语再辨后置介词与动词形态）：看到“金钱 + for sth”选 pay / paid；看到“on sth”或后面直接跟做某事的动作，选 spend / spent，并确保后面的动词写成 (in) doing 而非 to do。',
        '第四步（复查时态与不规则变化）：核对三单词尾（spends / pays / costs / takes）及过去式（spent / paid / cost / took），尤其警惕物作主语的过去式 cost 绝不能画蛇添足写成 costed。',
      ],
      pitfall:
        '四大高频失分陷阱：① 把“花时间做某事”混搭成“I spent an hour to finish the poster.”（spend 后只能接 (in) doing，只有 It takes/took sb... 才接 to do！）；② 回答“Would you like to go...?”时漏掉末尾的 to 写成“Yes, I’d love.”；③ 把 had better 的否定写成“had better not to do”或“hadn’t better do”；④ 把 cost 的过去式误写为 costed。',
      parent_tip:
        '让孩子把“做这顿晚餐花了妈妈四十分钟”分别用 Mum 开头和 It 开头各说一句英语：如果他能流利说出“Mum spent forty minutes cooking dinner.”和“It took Mum forty minutes to cook dinner.”，说明动词形态与花费句型骨架已经掌握。',
      worked_example: {
        problem:
          '用括号内动词的适当形式或恰当的花费动词填空：① — Would you like ______ (go) cycling by the lake? — Yes, I’d love ______. ② How about ______ (ask) Clara for advice? She does well in ______ (design) class newspapers. ③ Yesterday that canvas backpack ______ Leo eighty yuan, and it took him ten minutes ______ (walk) back home.',
        walkthrough: [
          '析①礼貌邀请与简略答语：would like 后接动词不定式 → to go；肯定答语“Yes, I’d love to.”必须保留不定式符号 to 以承接前文动作 → 填 to。',
          '析②介词后接动名词：How about 中的 about 和 does well in 中的 in 都是介词，后面跟动词必须变 V-ing → asking；designing。',
          '析③花费句型看主语与时态：前半句时间是 Yesterday（过去时），主语 that canvas backpack 是“物品”，花钱用 cost，且 cost 过去式与原形同形 → 填 cost；后半句套用“It took sb + 时间 + to do sth”骨架 → 填 to walk。',
        ],
        answer: '① to go; to　② asking; designing　③ cost; to walk',
      },
      mistake_contrast: {
        wrong: 'Why not going to bed early? You had better not to spend too much time to play video games.',
        correct: 'Why not go to bed early? You had better not spend too much time playing video games.',
        analysis:
          '短短两句连犯三个核心搭配错误：① Why not（= Why don’t you）后必须直接接动词原形 go（What/How about 后才接 going）；② had better 的否定式是 had better not + 动词原形 spend，绝不能加 to；③ spend + 时间 + (in) doing sth 后面只能用 V-ing（playing），严禁接不定式 to play。',
      },
      quick_checks: [
        {
          question:
            '礼貌询问“Would you like ___ (some / any) warm tea?”该填哪个？回答“Would you like to join our club?”为什么不能说“Yes, I’d love.”？',
          answer:
            '第一空填 some，因为“Would you like...?”表礼貌招待并期待对方肯定回答，不用 any；第二问必须回答“Yes, I’d love to.”，末尾的不定式符号 to 代表“to join your club”，语法上绝不能省略。',
        },
        {
          question: '想表达“买这本画册花了我 35 元”，分别用 I 和 The picture book 作主语，该怎样用 pay、spend、cost 表达？',
          answer:
            '人（I）作主语有两种标准写法：“I paid 35 yuan for the picture book.”或“I spent 35 yuan on the picture book.”；物（The picture book）作主语只能用 cost：“The picture book cost me 35 yuan.”（过去式仍为 cost）。',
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
        misconception: '只写了现在分词 making 却漏掉了 be 动词 are，现在分词不能单独充当句子谓语',
      },
      {
        key: 'B',
        label: 'is making',
        misconception: '注意到了 be + V-ing 结构，但主语 Danny and his cousin 是两个人（复数），不能配单数 is',
      },
      {
        key: 'C',
        label: 'are making',
      },
      {
        key: 'D',
        label: 'are make',
        misconception: '写了 be 动词 are 却忘了把后面的实义动词 make 去掉词尾不发音 e 变成现在分词 making',
      },
    ],
    correct_option: 'C',
    solving_tip: '第一眼先抓句首现场信号词“Look!”，确定现在进行时双核公式“am / is / are + V-ing”，再数清并列主语的人数。',
    explanation:
      '① 抓信号词定时态：句首“Look!”（看！）提示说话人正指着眼前正在发生的动作，谓语必须使用现在进行时“am / is / are + V-ing”，两者缺一不可，直接排除漏掉 be 动词的 A 和没变 V-ing 的 D；② 看主语定 be 动词：主语“Danny and his cousin”由 and 连接两个人，属于复数主语，be 动词必须用 are（排除单数 is 的 B）；③ 查 V-ing 拼写：make 以不发音的字母 e 结尾，去 e 加 -ing 得 making，故正确答案为 C（are making）。',
    pitfall_summary:
      '最常见错误是受中文“正在做灯笼”影响直译成“Danny and his cousin making...”，漏掉了不可或缺的谓语核心 are，或误把 cousin 单数就近配成 is。',
    core_understanding:
      '英语简单句的现在进行时谓语是“助动词 be（承担人称、数与时态）+ 现在分词 V-ing（承担进行体意义）”的组合结构，缺少任何一半都会导致谓语残缺或动词冲突。',
    extension_tip:
      '变式追问：把这句话改成一般疑问句该怎么说？（答案：Are Danny and his cousin making paper lanterns in the classroom? 直接把 are 提到句首，绝不加 Do！）',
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
      '看到具体时刻点与 right now 要用现在进行时“be + V-ing”：既不能漏掉与单数主语 he 搭配的 is，也不能忘记 swim 是重读闭音节“辅元辅”结构，必须双写尾字母 m 再加 -ing（is swimming）。',
    solving_tip: '先圈出“It’s 4:30 p.m. right now”确定现在进行时，再按“一配 be 动词、二查辅元辅双写”两步写出双核谓语。',
    explanation:
      '① 定时态：句中给出具体时刻点“It’s 4:30 p.m. right now”（现在是下午四点半）且前句交代“爷爷不在客厅里”，说明他此刻正在泳池游泳，必须用现在进行时；② 配 be 动词：主语 he 是第三人称单数，对应的 be 动词为 is；③ 变现在分词：动词 swim 末尾三个字母 w-i-m 构成“辅音字母 + 短元音字母 + 单个辅音字母”的重读闭音节，必须双写尾字母 m 再加 -ing，即 swimming；④ 组合验算：完整谓语为 is swimming。',
    pitfall_summary:
      '极易只填一个分词 swimming（漏掉 be 动词 is），或者忘记双写 m 拼错成 is swiming。',
    core_understanding:
      '重读闭音节双写尾辅音字母（swim → swimming, run → running, shop → shopping）的语音本质，是为了堵住开音节通道，保持前面元音字母仍读短元音 /ɪ/、/ʌ/、/ɒ/。',
    extension_tip:
      '变式追问：若把括号里的动词换成 listen（听广播），完整谓语该填什么？（答案：is listening；因为 listen 重音在首音节 /ˈlɪsn/，末尾不双写 n！）',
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
        misconception: '忽略了后半句信号词 listen! 和 right now，没有把此刻正在发生的动作切换为现在进行时 is singing',
      },
      {
        key: 'B',
        label: 'is singing; is singing',
        misconception: '忽略了前半句频度信号词 usually 和 every evening，日常习惯性动作必须用一般现在时三单 sings',
      },
      {
        key: 'C',
        label: 'sing; is singing',
        misconception: '后半句进行时切换正确，但前半句一般现在时漏掉了第三人称单数主语 My sister 对应的词尾 -s',
      },
      {
        key: 'D',
        label: 'sings; is singing',
      },
    ],
    correct_option: 'D',
    solving_tip: '用转折连词 but 把句子切成前后两半：前半句抓“usually / every evening”，后半句抓“listen! / right now”，按各自信号词分别定时态。',
    explanation:
      '① 分析前半句：时间标志词“usually”（通常）和“every evening”（每天晚上）表示经常性、习惯性的日常动作，必须用一般现在时；主语“My sister”是第三人称单数，谓语动词 sing 要加 -s 变为 sings（排除 B、C）；② 分析后半句：转折词 but 后出现感官提示词“listen!”（听！）和“right now”（此刻），说明此刻正处于唱歌的过程中，必须切换为现在进行时；主语 She 配单数 be 动词 is，sing 直接加 -ing 变为 is singing（排除 A）；③ 综合两空，唯一正确选项为 D。',
    pitfall_summary:
      '同一道题做“双时态动态切换”时，学生常顾此失彼：要么全句惯性套用进行时，要么切回一般现在时后忘了给三单主语加 -s。',
    core_understanding:
      '一般现在时刻画的是跨越时间轴的“常态规律与习惯”，而现在进行时聚焦的是时间轴上某一点的“动态切片”，but 常用来连接“平日习惯 vs 此刻例外”的经典对比语境。',
    extension_tip:
      '变式追问：如果前半句主语改成 My parents，两空分别填什么？（答案：前半句填原形 sing，后半句主语对应 They 填 are singing。）',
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
        misconception: 'listen 和 open 的重音都在第一个音节而非末尾音节，不满足末音节重读闭音节条件，不能双写 n（应为 listening 和 opening）',
      },
      {
        key: 'D',
        label: 'lie → lieing, tie → tying, put → puting',
        misconception: 'lie 以 ie 结尾必须把 ie 变成 y 再加 -ing（lying），且 put 是重读闭音节“辅元辅”必须双写 t（putting）',
      },
    ],
    correct_options: ['A', 'B'],
    misconception_hint:
      '牢记两条拼写规则：① 双写尾辅音必须同时满足“辅元辅闭音节 + 重音在最后一个音节”（begin 双写，但 listen / open 重音在首音节绝不双写！）；② see 双 e 发音不去 e，lie / tie / die 必须变 ie 为 y 再加 -ing。',
    solving_tip: '逐组用“四类 V-ing 变形筛子”排查，重点找出假双写（listen / open）、漏双写（put / cut）和漏变 ie（lie）。',
    explanation:
      '① 核查 A 组：make 和 write 均以不发音的单个 e 结尾，去 e 加 -ing 得 making、writing；see 末尾是发音字母组合 ee（非哑巴 e），直接加 -ing 得 seeing，全对！② 核查 B 组：run、shop 是单音节“辅元辅”重读闭音节，begin 是双音节且重音在第二音节 /bɪˈɡɪn/ 的“辅元辅”闭音节，三者都必须双写尾辅音得 running、shopping、beginning，全对！③ 核查 C 组：sit → sitting 正确，但 listen /ˈlɪsn/ 和 open /ˈəʊpən/ 重音都在第一音节，末尾不双写，应为 listening、opening，排除 C；④ 核查 D 组：tie → tying 正确，但 lie 应把 ie 变 y 加 -ing 得 lying，put 应双写 t 得 putting，排除 D。因此选 A、B。',
    pitfall_summary:
      '双音节动词双写与否最易混淆：begin（重音在后 → beginning）要双写，而 listen、open、visit（重音在前 → listening, opening, visiting）一律不双写！',
    core_understanding:
      '现在分词四类拼写规则（直加、去哑巴 e、重读闭音节双写、ie 变 y）不仅用于现在进行时，后续学过去进行时、动名词和非谓语分词时也 100% 原样复用。',
    extension_tip:
      '变式追问：die（枯萎/死亡）和 have（有/吃）变成现在分词分别怎么拼写？（答案：die → dying，把 ie 变 y 加 -ing；have → having，去掉不发音 e 加 -ing。）',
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
      'belong（属于）与 know、like、want 一样，属于表示归属或心理认知状态的静态动词，一般不用进行时态；即使句中有 Look 或 right now，一般疑问句也必须用一般现在时“Does it belong to your cousin right now?”。',
    solving_tip: '不要一看见“Look”和“right now”就条件反射打勾，务必先检查核心动词 belong 是动作动词还是静态归属动词！',
    explanation:
      '① 识别句中核心动词：句子的实义动词短语是 belong to（属于）；② 排查静态动词禁区：英语中表示归属关系（belong）、心理认知（know, understand）、情感喜好与意愿（like, love, want）的状态动词，描述的是稳定持续的状态而非可现场中断的外部动作，一般不能使用进行时态（不存在 *is belonging 的标准用法）；③ 正确订正：即使句中有 Look 和 right now，也应使用一般现在时，借助助动词 Does 提问：“Does it belong to your cousin right now?”。因此原句错误，选 false。',
    pitfall_summary:
      '最容易掉进“唯信号词论”陷阱——只盯住句首的 Look 和句末的 right now，忽略了 know / like / want / belong 这批静态动词对进行时的天然排斥。',
    core_understanding:
      '时态由“时间线索”与“动词体貌属性（动态动作 vs 静态状态）”共同决定：只有具备“起点—持续过程—终点”的动态动词才能进入 be + V-ing 结构。',
    extension_tip:
      '变式追问：把“我现在很想喝点热汤”翻译成英语，能说“I am wanting some hot soup now.”吗？（答案：不能！want 是心理意愿状态动词，正确说法是“I want some hot soup now.”或“I would like some hot soup now.”。）',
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
      '一查双核谓语：单数主语 A lazy orange cat 必须先配 be 动词 is；二查词尾变形：lie（躺）以 ie 结尾，变现在分词必须把 ie 改为 y 再加 -ing（lying），切勿误拼成 lieing 或漏写 is。',
    solving_tip: '抓准“Look!”和“right now”定时态，再套用“单数主语配 is + ie 结尾变 y 加 -ing”写出双核谓语。',
    explanation:
      '① 定时态：句首“Look!”与句末“right now”双重确定此刻正在发生的场景，谓语必须采用现在进行时“be + V-ing”；② 配 be 动词：主语“A lazy orange cat”（一只懒洋洋的橘猫）是第三人称单数可数名词，be 动词选 is；③ 拼写现在分词：动词 lie（躺）属于“以 ie 结尾”的特殊变形类（同类词还有 tie → tying、die → dying），必须先把 ie 变为 y 再加 -ing，得到 lying（避免三个元音字母 i-e-i 挤在一起）；④ 合并得出完整谓语 is lying。',
    pitfall_summary:
      '常见错填有两种：一是直接加 -ing 拼成“is lieing”，二是只写分词“lying”而漏掉了系助动词 is。',
    core_understanding:
      'lie / tie / die 三个词变 V-ing 时统一把 ie 浓缩为半元音字母 y（lying / tying / dying），是避免拼写中出现“iei”三元音连缀的英语正字法规则。',
    extension_tip:
      '变式追问：如果阳台上有两只橘猫（Two lazy orange cats）没有躺在那里，否定形式该怎么填？（答案：aren’t lying 或 are not lying。）',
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
      '现在进行时的特殊疑问句语序公式为“特殊疑问词（Why）+ be 动词（are）+ 主语（the children）+ V-ing（putting）+ 宾语及状语？”，不要把 are 放到主语后面写成陈述语序！',
    solving_tip: '套用特殊疑问句骨架“疑问词 + 一般疑问语序（be + 主语 + V-ing + 其他）”，首块找大写疑问词，末块找带问号的宾状短语。',
    explanation:
      '① 定句首疑问词：首字母大写的特殊疑问词“Why”（s3）排第一位；② 提 be 动词构疑问语序：现在进行时变疑问句直接把 be 动词提到主语前，不能保持陈述句语序，故紧跟复数 be 动词“are”（s5）；③ 放主语与现在分词：复数主语“the children”（s1）排第三位，后面紧接双写 t 的现在分词“putting”（s2，与前面的 are 共同构成被主语隔开的双核谓语 are ... putting）；④ 接宾语与地点状语收尾：带问号的“their wet coats on the chair?”（s4）排最后。连读检验：“Why are the children putting their wet coats on the chair?”语序地道、结构严密。',
    pitfall_summary:
      '学生极易受中文语序“为什么孩子们正在放……”影响，把 s1（the children）排在 s5（are）前面，写成错误的陈述语序“*Why the children are putting...?”。',
    core_understanding:
      '凡是疑问词不作主语的特殊疑问句，疑问词后面必须保持“助动词/be 动词前置”的倒装疑问语序，双核谓语 are putting 会像夹心饼干一样把主语 the children 夹在中间。',
    extension_tip:
      '变式追问：如果要表达“孩子们此刻没有把湿外套放在椅子上”，改写成现在进行时否定陈述句“The children ___ ___ their wet coats on the chair.”（每空一词，否定用缩写），两空填什么？（答案：aren’t putting；不缩写则为 are not putting，注意陈述句中 be 动词回到主语后且 put 双写 t 加 -ing。）',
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
      '特别注意 L4 中的 want（想要）属于心理意愿静态动词，哪怕前句有 right now 也绝不能选干扰项 is wanting，必须用一般现在时三单 wants！',
    solving_tip: '逐句执行“一看是否静态动词 → 二看主语单复数选 is/are → 三核对去 e / 双写 / 不双写拼写”三步定位法。',
    explanation:
      '① 匹配 L1：信号词“Quiet, please!”和“right now”确定现在进行时，单数主语 Mum 配 is，write 去掉不发音 e 加 -ing 得 is writing（配 R5）；② 匹配 L2：“Look!”确定现在进行时，单数主语 Chef Lin 配 is，cut 为单音节重读闭音节“辅元辅”，双写 t 加 -ing 得 is cutting（配 R3）；③ 匹配 L3：“Listen!”确定现在进行时，复数主语 The students 配 are，listen 重音在首音节不双写 n，直接加 -ing 得 are listening（配 R1）；④ 匹配 L4：虽然语境有 right now，但 want（想要）是表示心理状态的静态动词，不能用进行时（排除干扰项 R4 is wanting），主语 he 为第三人称单数，故用一般现在时三单 wants（配 R2）。',
    pitfall_summary:
      '最大的干扰项是 R4（is wanting）：很多同学一看到 L4 里的 right now 就盲目连线 is wanting，忽略了心理状态动词不用进行时的规则。',
    core_understanding:
      '通过把去 e（writing）、重读闭音节双写（cutting）、非重读闭音节不双写（listening）与静态动词例外（wants）放在同一组对比，能一次性加固现在进行时的全部边界条件。',
    extension_tip:
      '变式追问：如果在 L4 中不用 want，改用本包第 2 个知识点的礼貌短语 would like，句子“he ___ a glass of cold water”该填什么？（答案：would like；would 没有人称三单变化，后直接跟名词短语。）',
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
        misconception: '现在分词 V-ing 必须在动词原形 have 的基础上变形，绝不能在第三人称单数形式 has 后面加 -ing',
      },
      {
        key: 'C',
        label: '第三步应改为：去掉前面的 is，只保留分词写出“Tom having lunch at school right now.”。',
        misconception: '去掉 is 会导致句子缺少谓语核心 be 动词，单靠现在分词 having 无法独立充当谓语',
      },
      {
        key: 'D',
        label: '第三步应改为：have 永远属于静态动词不能用进行时，应保持“Tom has lunch at school right now.”。',
        misconception: 'have 表示“拥有”时是静态动词不用进行时，但 have lunch 意为“吃午餐”，属于具体动态动作，完全可以用现在进行时 is having lunch',
      },
    ],
    correct_option: 'A',
    misconception_hint:
      '小宇做对了“还原动词原形 have”和“配 be 动词 is”，但在第三步忘了 have 末尾的 e 不发音，必须先去 e 再加 -ing（having）；同时注意 have lunch（吃午饭）是动作而非“拥有”，可以用进行时！',
    solving_tip: '顺着“定时态 → 配 be → 拼分词 → 变疑问”逐行核查，重点检查第三步原形 have 变现在分词的词尾去 e 规则。',
    explanation:
      '① 核查第一步与第二步：时间状语换为 right now 后改用现在进行时，且单数主语 Tom 配单数 be 动词 is，前两步完全正确；② 定位最早错步（第三步）：小宇知道先把三单 has 还原成原形 have（避开了 *hasing 的错法），但忽略了 have 以不发音的字母 e 结尾，变现在分词时必须去掉 e 再加 -ing，写成 haveing 属于典型拼写错误；③ 辨析选项 A 与 D：have 表示“拥有（如 I have a bike）”时是状态动词不用进行时，但在短语 have lunch / have a class 中表示“吃午餐 / 上课”这一具体动作，必须用进行时 is having lunch，故正确订正为 A（第四步把 is 提前变疑问句的方法本身也是正确的）。',
    pitfall_summary:
      '一词多义的 have 是高频易错点：一要防拼写忘去 e 写成 *haveing，二要分清“拥有（have a sister，静态不用进行时）”与“吃/喝/上课/开会（have dinner / have a party，动态可用 is having）”。',
    core_understanding:
      '英语动词能否用进行时取决于它在该语境中的“词义类别（静态拥有 vs 动态行为）”，而所有不规则三单动词（has → have → having, does → do → doing）变分词都必须先退回动词原形再套四类拼写规则。',
    extension_tip:
      '变式追问：按照订正后的第三步，第四步最终写出的一般疑问句完整句子是什么？（答案：Is Tom having lunch at school right now? 肯定回答：Yes, he is.）',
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
      '单项选择：— Would you like ______ fresh orange juice? And would you like ______ table tennis with us later?\n— Yes, please. And I’d love ______!',
    options: [
      {
        key: 'A',
        label: 'any; to play; to',
        misconception: '把普通疑问句“some 变 any”规则生搬硬套到了礼貌招待句 Would you like...? 中，此处期待肯定回答必须保留 some',
      },
      {
        key: 'B',
        label: 'some; to play; to',
      },
      {
        key: 'C',
        label: 'some; playing; to',
        misconception: '混淆了 like doing 与 would like to do 的结构，would like 后接动词必须用不定式 to play 而非 playing',
      },
      {
        key: 'D',
        label: 'some; to play; /（不填）',
        misconception: '漏掉了简略肯定答语“I’d love to”末尾必须保留的不定式符号 to，只说“I’d love”属于语法结构残缺',
      },
    ],
    correct_option: 'B',
    solving_tip: '一道题集齐 would like 三大常考考点：逐空核对“礼貌招待用 some”、“would like 后接 to do”和“简略答语保留末尾 to”。',
    explanation:
      '① 破第一空：“Would you like...?”是礼貌招待与发出邀请的句式，说话人真诚希望得到对方的肯定回答，此时句中的 some 绝不能改成 any，排除 A；② 破第二空：固定搭配“would like to do sth”（想要/愿意做某事）相当于礼貌版的 want to do sth，后面必须接动词不定式 to play，绝不能套用 like doing 填 playing，排除 C；③ 破第三空：对“Would you like to do...?”作简略肯定回答时，常用“Yes, I’d love to.”或“Yes, I’d like to.”，句末的不定式符号 to 指代前文整个“play table tennis with you”短语，不能省略，排除 D。故正确选项为 B。',
    pitfall_summary:
      '第三空“Yes, I’d love to.”漏写末尾的 to 是初一听力与单选的头号隐形失分点——口语和书面语中都不能只停在 love 上！',
    core_understanding:
      '简略答语“I’d love to.”末尾保留的 to 在英语语法中叫“代不定式（pro-infinitive）”，用一个小词 to 代替刚提过的整串动词短语，既避免啰嗦又保持了不定式结构的完整性。',
    extension_tip:
      '变式追问：如果对方礼貌婉拒“Would you like some fresh orange juice?”和“Would you like to play table tennis?”，地道英语分别怎么回答？（答案：拒绝食物饮品说“No, thanks.”；婉拒活动邀请常说“I’d love to, but I have to... / Sorry, I’m afraid I can’t.”。）',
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
      '主语是人（he），谓语是 spends，必须套用“sb spend(s) + 时间 + (in) doing sth”固定骨架（介词 in 常省略），此处必须填 V-ing 形式 building，不能受 It takes sb...to do 干扰填成 to build！',
    solving_tip: '先圈出人称主语“he”和谓语动词“spends”，立刻调出“spend + 时间 + (in) doing sth”公式，确定动名词形式。',
    explanation:
      '① 审主语与核心动词：后半句主语是人（he），谓语动词是 spends（花费），宾语是时间“forty minutes”；② 套固定句型骨架：人作主语表示“花时间或金钱做某事”时，唯一合法结构是“sb spend(s) + 时间/金钱 + (in) doing sth”，其中介词 in 在现代英语中通常省略，但被省略的介词属性依然决定了后面的动词必须使用动名词 V-ing 形式；③ 写词形并排查：build 直接加 -ing 变为 building（或写完整未省略形式 in building 亦可），严禁混搭成不定式 *to build。',
    pitfall_summary:
      '受中文“花四十分钟去搭建模型”和“It takes him forty minutes to build...”句型的交叉干扰，超过半数易错生会误填成 to build。',
    core_understanding:
      '为什么 spend 后面跟 doing 而不跟 to do？因为历史上它是“spend time in doing sth”（把时间花在某件事里），即使介词 in 隐身了，介词后面跟动名词 V-ing 的语法基因依然保留着！',
    extension_tip:
      '变式追问：如果后半句不接动词 build，而是直接接名词短语“robot models”（在机器人模型上花很多钱），介词该用哪个？（答案：用 on，即“he spends much money on robot models”，记住 spend...on sth。）',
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
      '单项选择：It’s raining heavily outside. You’d better ______ out right now. Why not ______ at home and how about ______ chess with Grandpa?',
    options: [
      {
        key: 'A',
        label: 'not go; stay; playing',
      },
      {
        key: 'B',
        label: 'not to go; stay; playing',
        misconception: '在 had better not 后面误加了不定式符号 to，had better (not) 后必须直接跟动词原形 not go',
      },
      {
        key: 'C',
        label: 'not go; staying; play',
        misconception: '把 Why not 和 how about 后面的动词形式颠倒了：Why not 后接原形 stay，介词 about 后才接 V-ing 形式 playing',
      },
      {
        key: 'D',
        label: 'don’t go; to stay; playing',
        misconception: 'had better 变否定直接在 better 后加 not（绝不能加助动词 don’t），且 Why not 后接动词原形 stay 而非 to stay',
      },
    ],
    correct_option: 'A',
    solving_tip: '把三个建议句型的“尾巴”拆开对号入座：You’d better (= You had better) → 原形；Why not → 原形；how about（介词尾）→ V-ing。',
    explanation:
      '① 破第一空：“You’d better”是“You had better”（你最好……）的缩写，属于情态类习语，肯定式接动词原形，否定式直接在 better 后加 not + 动词原形，即“had better not go”，绝不能加 to（排除 B）也不能加 don’t（排除 D）；② 破第二空：“Why not...?”是“Why don’t you...?”的省略提建议句型，助动词 don’t 与主语 you 省略后，not 后面依然必须直接跟动词原形 stay（排除 C）；③ 破第三空：“how about...?”末尾的 about 是介词，介词后接动词必须变 V-ing 形式 playing。三空合验，正确选项为 A。',
    pitfall_summary:
      '缩写“You’d better”常被学生误看成“You would better”，或者受“tell sb not to do”影响在 had better not 后面画蛇添足多写一个 to。',
    core_understanding:
      '提建议五大句型其实只分两大阵营：“情态/助动词/使役阵营”（Let’s / Why not / Why don’t you / had better → 全接动词原形）与“介词阵营”（What about / How about → 接动名词 V-ing）。',
    extension_tip:
      '变式追问：把第二句“Why not stay at home?”改写成 Let’s 开头的祈使建议句该怎么说？（答案：“Let’s stay at home.” Let’s 后面同样直接跟动词原形 stay。）',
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
        misconception: '物作主语用 cost 是对的，但 cost 属于 AAA 型不规则动词，过去式仍为 cost，英语中不存在 costed 这个词形',
      },
      {
        key: 'C',
        label: 'My cousin paid forty-five yuan for two science museum tickets online.',
      },
      {
        key: 'D',
        label: 'The little girl spent half an hour to draw a thank-you card for her mum.',
        misconception: '人作主语用 spent 搭配时间做某事时，后面必须接动名词 (in) drawing，绝不能误接动词不定式 to draw',
      },
    ],
    correct_options: ['A', 'C'],
    misconception_hint:
      '检查四大“花费”句型的两条硬性规则：① 物作主语选 cost 时，过去式与原形一模一样（cost → cost，绝无 costed！）；② 人作主语选 spend 时后接 (in) doing，只有形式主语 It takes / took sb + 时间 后面才接 to do。',
    solving_tip: '按“一核对主语是人/物/It → 二核对过去式拼写（spent/paid/cost/took）→ 三核对后置介词或非谓语形式”三步逐项体检。',
    explanation:
      '① 核查 A 项：形式主语 It 开头，时间状语 last Sunday 对应过去式 took，套用“It took sb + 时间 + to do sth”标准骨架（It took the volunteers three hours to clean up...），完全正确！② 核查 B 项：主语 This new English-Chinese dictionary 是物品，选用 cost 正确，但昨天发生的事过去式仍应写 cost（cost-cost-cost 三态同形），写成 costed 错误，排除 B；③ 核查 C 项：主语 My cousin 是人，花钱买票用“sb paid + 金钱 + for sth”（pay 的过去式为 paid，后接介词 for），完全正确！④ 核查 D 项：主语 The little girl 是人，用过去式 spent 正确，但后面误接了 to draw，应改为 drawing，排除 D。故选 A、C。',
    pitfall_summary:
      '过去时态下的四大花费动词有两个拼写重灾区：一是把 cost 的过去式错加 -ed 写成 *costed，二是把 pay 的过去式错写成 *payed（正确拼写是 paid）。',
    core_understanding:
      '英语的四个“花费”动词本质上是从不同视角描述同一场交易或劳动：人主动付出用 spend / pay，物品标价索取用 cost，某项任务耗时用形式主语 It + take + 真正主语 to do。',
    extension_tip:
      '变式追问：如何把 B 项订正后的句子“This new English-Chinese dictionary cost me sixty-eight yuan yesterday.”改写为 I 作主语且使用 spend 的同义句？（答案：I spent sixty-eight yuan on this new English-Chinese dictionary yesterday.）',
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
      '这组同义改写完全正确！① be good at 与 do well in 互为同义短语（三单主语 Tina 配 does well in），且介词 at / in 后均接双写 m 的动名词 swimming；② Let’s + 原形 invite 与 Why don’t we + 原形 invite 都是规范地道的提建议结构。',
    solving_tip: '拆成前后两个分句逐一比对：前半句查“be good at ↔ do well in”的主谓一致与 V-ing，后半句查“let’s ↔ why don’t we”后的动词原形。',
    explanation:
      '① 核验前半句同义转换：“be good at”（擅长……）的同义短语是“do well in”（在……方面做得好）；原句是一般现在时且主语 Tina 为第三人称单数，因此 is good at 转换为三单助动词形式 does well in 完全准确；同时 at 和 in 均为介词，后面都接重读闭音节双写 m 的动名词 swimming，词形无误；② 核验后半句提建议转换：“let’s + 动词原形 invite”（让我们邀请……）与“why don’t we + 动词原形 invite?”（我们为什么不邀请……呢？注意整句变成以问号结尾的建议问句）句意等价、动词原形形态完全正确。因此该判断为 true。',
    pitfall_summary:
      '不少学生在把 is good at 改写为 do well in 时，会忘记把原形 do 变成第三人称单数 does，或者误把 well 写成形容词 good（*does good in）。',
    core_understanding:
      'be good at 中 good 是形容词，用来作系动词 be 的表语；而 do well in 中 do 是实义动词，必须用副词 well 来修饰动词 do——词性职责分明，但末尾落脚点都是介词 + V-ing。',
    extension_tip:
      '变式追问：如果把前半句改成否定句“Tina 不擅长游泳”，两种句型分别怎么变否定？（答案：“Tina isn’t good at swimming.”与“Tina doesn’t do well in swimming.”——不要漏了 doesn’t 后面的实义动词原形 do！）',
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
      '由“人 + spent + 时间 + V-ing”转换为形式主语 It 开头的句型时，必须套用“It took sb + 时间 + to do sth”骨架，因此原来跟在 spent 后面的 tidying 必须切换为动词不定式 to tidy！',
    solving_tip: '看清主语已经从人（Mia）换成了形式主语“It”、谓语换成了“took”，立刻把动名词 tidying 切换回 It takes/took 专属的不定式 to do。',
    explanation:
      '① 对比原句骨架：原句以人（Mia）作主语，套用的是“sb spent + 时间 + (in) doing sth”（Mia spent twenty minutes tidying...），所以用了动名词 tidying；② 识别目标句骨架：改写句以形式主语 It 开头，谓语换成了过去式 took，对应固定句型“It took sb + 时间 + to do sth”，其中句末的动词不定式才是全句真正的逻辑主语；③ 还原词形：将动名词 tidying 还原为动词原形 tidy 并在前面加上不定式符号 to，即填 to tidy。',
    pitfall_summary:
      '最常见的惯性失误是直接把原句里的 tidying 照抄下来，或者只写了原形 tidy 而漏掉了不定式标志词 to。',
    core_understanding:
      '在“It took Mia twenty minutes to tidy her bookshelf.”中，开头的 It 只是替身（形式主语），真正的“耗时事件”是后面的“to tidy her bookshelf”——因为英语不喜欢把长长的不定式放句首显得头重脚轻，才派 It 先占住主语位。',
    extension_tip:
      '变式追问：如果对句中的时间“twenty minutes”提问，特殊疑问句该怎么说？（答案：“How long did it take Mia to tidy her bookshelf yesterday?”注意前面借了助动词 did，took 要还原为原形 take！）',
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
      '牢记“想要某人做某事”的标准语序骨架为“主语（Miss Li）+ would like + 宾语某人（every student）+ 不定式宾补（to share）+ 后续宾语与状语.”，绝不能把 to share 放到 every student 前面！',
    solving_tip: '套用“主语 + would like + sb + to do sth”五步链条：先找专有名词主语，再接 would like，紧跟动作执行者 sb，最后接 to do 及句末宾状语。',
    explanation:
      '① 确定全句主语：专有名词“Miss Li”（s3，无句号）作句子主语排第一；② 接谓语意愿短语：“would like”（s5）紧跟主语后排第二；③ 放宾语“某人（sb）”：李老师希望谁去分享？宾语“every student”（s2）必须紧挨在 would like 后面排第三；④ 接不定式宾语补足语“to do”：“to share”（s1）排第四，补充说明希望每个学生去做的动作；⑤ 收尾宾语与地点状语：带句号的“a favourite book in class.”（s4）排最后。整句为：“Miss Li would like every student to share a favourite book in class.”结构清晰地道。',
    pitfall_summary:
      '不少同学会把 s1（to share）和 s2（every student）的位置摆反，写成中式错序“*Miss Li would like to share every student a favourite book...”。',
    core_understanding:
      '“would like sb to do sth”与“want sb to do sth / ask sb to do sth / tell sb to do sth”同属英语核心的“主 + 谓 + 宾 + 不定式宾补（SVOC）”句型骨架，掌握一个就能迁移一串。',
    extension_tip:
      '变式追问：英语里能说“hope sb to do sth”（比如 *Miss Li hopes every student to share...）吗？（答案：绝对不能！可以写 would like / want / wish sb to do sth，但 hope 只能接 to do 或 that 从句“Miss Li hopes (that) every student will share...”，这是初中高频易错边界！）',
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
      '做 L2 时不要掉进干扰项 R3（costed）的陷阱！虽然句末有过去时间 last week，但物作主语的 cost 过去式与原形完全相同，仍然只能选 R5（cost）！',
    solving_tip: '严格执行两步走：第一步按“人+doing / 物+钱 / 人+钱+for / It+时间+to do”定动词词根，第二步按时间状语定三单或过去式。',
    explanation:
      '① 匹配 L1：主语 My elder brother 是人（三单），后接“two hours practicing（V-ing）”和常态时间“every weekend”，确定一般现在时三单 spends（配 R4）；② 匹配 L2：主语 That pair of warm winter gloves 是物品，后接“Aunt May ninety yuan”和过去时间“last week”，物作主语花钱用 cost，且 cost 的过去式仍为 cost（排除伪造过去式干扰项 R3 costed），配 R5；③ 匹配 L3：主语 Uncle Bob 是人，后接“金钱 + for the... ticket”和过去时间“yesterday”，套用“sb paid + 钱 + for sth”，配 R1（paid）；④ 匹配 L4：形式主语 It 开头，含常态副词“usually”及后置“to ride...”，套用一般现在时三单“It takes sb + 时间 + to do sth”，配 R2（takes）。',
    pitfall_summary:
      'L2 是最经典的“时态+不规则变形”双重考验：主语里面 gloves 虽然是复数，但核心词 pair 是单数；更关键的是句末有 last week 是一般过去时，过去式 cost 既不加 -s 更绝不能加 -ed！',
    core_understanding:
      '只要养成“先看主语性质（人 vs 物 vs It），再看右翼接口（on/doing vs for vs 双宾金钱 vs to do）”的句型骨架思维，四个中文同义的“花费”动词在语法结构上其实完全互不重叠。',
    extension_tip:
      '变式追问：如果把 L2 的时间状语“last week”换成一般现在时的“nowadays”（如今这副手套售价 90 元），谓语 cost 要不要变？（答案：要变为三单形式 costs，因为核心主语 That pair 是第三人称单数！）',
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
        misconception: '虽然 Why not 后可以跟原形 meet 和 spend，但 spend + 时间 后面必须保持动名词 practicing，绝不能改成不定式 to practice',
      },
      {
        key: 'B',
        label: '第三步应改为：在介词 about 后改用动词不定式，写出“What about to meet at the gate at 9:00 a.m. and to spend an hour practicing together?”。',
        misconception: 'What about 末尾的 about 是介词，介词后面严禁接动词不定式 to do，必须接动名词 V-ing',
      },
      {
        key: 'C',
        label: '第三步应改为：介词 about 后的两个并列动词均改为 V-ing 形式，写出“What about meeting at the gate at 9:00 a.m. and spending an hour practicing together?”。',
      },
      {
        key: 'D',
        label: '第三步应改为：只把第一个动词改为 meeting，保留后面的原形 spend，即“What about meeting at the gate at 9:00 a.m. and spend an hour practicing together?”。',
        misconception: '并列连词 and 连接的两个动作共同作介词 about 的宾语，前后词形必须平行一致，spend 也必须同步变为 spending',
      },
    ],
    correct_option: 'C',
    misconception_hint:
      '第三步中 What about 的末尾词 about 是介词，不仅紧挨着它的第一个动词 meet 要变成 meeting，由 and 并列连接的第二个动作 spend 也同受 about 管辖，必须同步变成 spending（或把句首改为 Why not meet... and spend an hour practicing...）！',
    solving_tip: '逐句核对四个核心句型路牌：be good at → V-ing；Would you like → to do；What about → 并列 V-ing；had better → 原形。',
    explanation:
      '① 核查第一步与第二步：第一步“are good at playing”（介词 at + V-ing）正确；第二步“Would you like to go...”（would like + to do）正确；② 定位最早错步（第三步）：第三步使用了提建议句型“What about...?”，其中 about 是介词，后面跟的动词必须变为动名词 V-ing，小华直接写了两个动词原形 meet 和 spend 明显违法；③ 排查并列平行陷阱（对比 C 与 D）：句中由 and 连接了“在门口碰面”和“花一小时一起练习”两个并列动作，它们共同充当介词 about 的宾语，因此 meet 和 spend 必须同时变为动名词 meeting 和 spending（且 spending an hour 后面的 practicing 已经符合 spend + 时间 + doing 规则），故唯一完全正确的订正为 C（第四步 had better + 原形 bring 完全正确）。',
    pitfall_summary:
      'D 选项是书面表达与改错题里的“半截改错陷阱”：很多同学只记得把紧挨着 about 的第一个动词改成 meeting，一跨过几个词遇到 and 后面的第二个动词 spend 就忘光了平行原则，顺手写回原形。',
    core_understanding:
      '英语中的并列连词 and 就像一架天平，连接同级成分时左右两端的非谓语形态必须严格对称（What about doing A and doing B? / Why not do A and do B? / Would you like to do A and (to) do B?）。',
    extension_tip:
      '变式追问：如果不改 meet 和 spend 这两个原形（保留“meet at the gate... and spend an hour practicing together?”），只需要把句首的“What about”替换成哪两个词就能让整句话瞬间变正确？（答案：替换成“Why not”，因为 Why not 后接并列动词原形 meet ... and spend！）',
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
