import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'confirmed',
  reviewer: 'RootTrace 课程扩充教研组（逐题确认）',
  date: '2026-12-08',
};

const TOPICS: Topic[] = [
  {
    id: 'eng.indefinite-pronouns',
    subject: 'english',
    name: "不定代词",
    grade: 8,
    stage: '初中',
    module: 'eng_foundation',
    standard:
      '掌握 something/anything/nothing/everything 等复合不定代词的语境选择、定语后置与单数谓语规则，精准辨析两者与三者及以上范围代词（both/neither/either/all/none）、数量不定代词（few/a few/little/a little）及 other 家族四象限用法',
    curriculum_ref:
      "人教版初中英语（2024）八年级上册 Unit 1 语法：Indefinite pronouns（含复合不定代词与 few/a few/little/a little 辨析）；英语课标（2022）三级词法与句法",
    mastery:
      '自觉把修饰复合不定代词的形容词与不定式后置（something important to do）并配单数谓语；遇范围代词先划“2 还是 ≥3”与“肯/否/任一”二维坐标，分清 few/a few（接可数复数）与 little/a little（接不可数）的肯否定语气、none（可接 of、答 How many/much）与 no one（只指人、不接 of、答 Who），以及有 the 特指剩余全部（the other / the others）与无 the 泛指（another / others）',
    study_guide: {
      concept_plain:
        "不知道某个人是谁，可以说 someone。想说“有趣的东西”，可以说 something interesting。这些不点出具体人或事物的词叫不定代词。要选哪一个，先想说的是几个，再看是全都、都不，还是任意一个。",
      core_rules: [
        '肯定句常用 something，否定句和普通问句常用 anything。请人吃点东西时，常说 Would you like something to eat?',
        '修饰复合不定代词的形容词放在后面，如 nothing new。它们作主语时按单数看，如 Everyone is here.',
        '说两个“都”用 both，“任选一个”用 either，“两个都不”用 neither。三个或更多时，相应地用 all、any、none。',
        '两件中的另一件是 the other。没指定哪件，想再要一件用 another。另一些叫 others，剩下的全部叫 the others。',
      ],
      steps: [
        '先圈出表示数量的词，如 two、five，看看说的是几个。',
        '再看是肯定还是否定，问话时还要分清是在打听还是在邀请。',
        '找出 of 后面说的范围。问其中有几个可以答 None，问谁可以答 No one。',
        '再看表示多少的词。a few books 是有几本书，few books 是几乎没书。水不可数，a little water 是有点水，little water 是几乎没水。最后检查形容词放在哪里。若主语是 everyone 这类词，再看谓语有没有用单数。',
      ],
      pitfall:
        '别按中文词序写 interesting something。先说 something，再说它有趣，写 something interesting。',
      parent_tip:
        "请孩子翻译两句：“没什么有趣的事”（nothing interesting）和“我的两只手都不脏”（Neither of my hands is dirty.）。能把 interesting 放在 nothing 后面，并说出“一共两只手，所以用 neither 表示两只都不脏”，这节的难点就掌握了。",
      worked_example: {
        problem:
          '用括号内恰当的词或词组填空：①（热情招待客人，希望对方接受）—Would you like ______ (something / anything) warm to drink? —Yes, hot milk, please. ② Listen! Everyone in the hall ______ (is / are) cheering for the winners. ③ Lin Tao held two tickets: ______ (one / another) was for himself, and ______ (the other / others) was for his grandpa.',
        walkthrough: [
          '第一步：对方在请人喝点热饮，期待对方接受，用 something。warm 放在它后面。',
          '第二步：Everyone 指每个人。即使大厅里人很多，动词也按单数用，填 is。',
          '第三步：一共两张票，一张给自己，另一张给爷爷。先填 one，再填 the other。',
        ],
        answer: '① something　② is　③ one; the other',
      },
      mistake_contrast: {
        wrong: 'Everyone in our group have special something to share, and no one of us wants to give up.',
        correct: 'Everyone in our group has something special to share, and none of us wants to give up.',
        analysis:
          'Everyone 作主语时用 has。要分享的是“特别的东西”，写 something special。说“我们当中一个也没有”用 none of us，不能把 no one 直接接到 of us 前。',
      },
      quick_checks: [
        {
          question: '怎么用 something 和 new 说“我有新消息要告诉你”？',
          answer:
            '先说 something，再用 new 说明是新的。可以说 I have something new to tell you.',
        },
        {
          question: '同样回答“没有”，什么时候用 None，什么时候用 No one？',
          answer:
            '问 How many，回答数量是零，常用 None。问 Who，回答没有人，常用 No one。',
        },
      ],
    },
    verify: V,
  },
  {
    id: 'eng.reflexive-pronouns',
    subject: 'english',
    name: "反身代词",
    grade: 8,
    stage: '初中',
    module: 'eng_foundation',
    standard:
      '熟练掌握八大反身代词的构词拼写规律（一二人称用形容词性物主代词、第三人称用宾格加 -self/-selves），准确判断主宾同人触发条件及 by/enjoy/teach/help/dress/lose oneself 等核心句法搭配',
    curriculum_ref:
      "人教版初中英语（2024）八年级下册 Unit 2 语法：Reflexive pronouns；英语课标（2022）三级词法",
    mastery:
      '准确拼写八个反身代词（杜绝 *hisself 与 *theirselves），能依据呼语单复数精准切换 yourself 与 yourselves；分清“主宾同人用反身代词、主宾异人用宾格”，严守反身代词不单独作主语的语法边界，并灵活运用六大高频固定短语',
    study_guide: {
      concept_plain:
        "“妈妈给孩子穿衣服”和“孩子自己穿衣服”有什么不同？前一句是两个人，后一句做动作和接受动作的是同一个人。英语用 myself、yourself 这类反身代词表示“自己”。反身代词还可以强调是谁亲自做了某件事。",
      core_rules: [
        '一个人通常用 -self，如 myself、yourself、himself、herself、itself。多个人用 -selves，如 ourselves、yourselves、themselves。',
        '自己给自己做事，宾语用反身代词。She dressed herself. 是说女孩自己穿了衣服。',
        '强调亲自做，可以把反身代词放在主语后，如 Tom himself made it. 不能只用 himself 代替 Tom 作主语。',
        '看整个短语的意思。by oneself 是独自，teach oneself 是自学，enjoy oneself 是玩得开心，help oneself to 是随便吃点或喝点。lose oneself in 则是做某事入了迷。',
      ],
      steps: [
        '先找谁做了这个动作，再问动作落在谁身上。',
        '分清是同一个人还是不同的人。自己照顾自己用 look after oneself，照顾别人就用普通宾格代词。',
        '数一数说的是几个人。特别看清 you 是“你”还是“你们”。',
        '最后检查拼写。him 加 self，them 加 selves，不从 his 或 their 开始拼。',
      ],
      pitfall:
        '说“他自己”别从 his 开始拼，要写 himself。对全班说“你们自己”，不能只写单数 yourself，要写 yourselves。',
      parent_tip:
        "和孩子玩个角色扮演：对一个人说“请随便吃水果”怎么说？（Help yourself to some fruit.）对好几个人说呢？（Help yourselves to some fruit.）再问“他自学游泳”里的“他自己”怎么拼（himself，不是 hisself）。都说对就过关了。",
      worked_example: {
        problem:
          '用括号内代词的恰当形式填空：①（爷爷自学）Grandpa taught ______ (he) how to edit short videos on the phone. ② "Kids, please help ______ (you) to some fresh strawberries!" Aunt Mei said warmly. ③ My baby sister is too young to dress ______ (she), so Mom dresses ______ (she) every morning.',
        walkthrough: [
          '第一步：爷爷自己学剪视频，teach oneself 表示自学。he 对应 himself。',
          '第二步：Kids 是在招呼好几个孩子。请大家吃草莓，help 后用 yourselves。',
          '第三步：妹妹还不能自己穿衣，先填 herself。妈妈给妹妹穿衣，是两个人，第二空填 her。',
        ],
        answer: '① himself　② yourselves　③ herself; her',
      },
      mistake_contrast: {
        wrong: 'Tom repaired the broken radio by hisself, and his friends enjoyed theirselves at his home.',
        correct: 'Tom repaired the broken radio by himself, and his friends enjoyed themselves at his home.',
        analysis:
          'Tom 独自修收音机，用 by himself，不是 by hisself。朋友们玩得高兴，说 enjoyed themselves，开头用 them 而不是 their。',
      },
      quick_checks: [
        {
          question: 'by oneself 和 for oneself 都有“自己”，意思有什么不同？',
          answer:
            'by oneself 强调没人陪或帮忙。see for oneself 是亲眼看看，强调自己去确认。',
        },
        {
          question: '“My deskmate and myself made this poster.”这句话错在哪？如果想保留反身代词加强语气该怎么改？',
          answer:
            '说谁做了海报，要用 My deskmate and I。想强调是我们亲手做的，可以说 My deskmate and I made this poster ourselves.',
        },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  { from: 'eng.pronouns-cases', to: 'eng.indefinite-pronouns', strength: 'hard', reason: '理解代词在句中替代名词作主语或宾语的功能是掌握复合不定代词与范围不定代词（both of them / neither of us 接宾格）的基础', verify: V },
  { from: 'eng.there-be-quantifiers', to: 'eng.indefinite-pronouns', strength: 'hard', reason: 'some/any 在肯否疑与礼貌邀请句中的语境分工以及 many/much 的可数/不可数双赛道基础，直接延伸至 something/anything 复合不定代词与 few/a few/little/a little 肯否定语气辨析', verify: V },
  { from: 'eng.present-simple-3sg', to: 'eng.indefinite-pronouns', strength: 'hard', reason: 'everyone / everybody / everything / nobody / neither of... 作主语时谓语动词一律用第三人称单数形式', verify: V },
  { from: 'eng.pronouns-cases', to: 'eng.reflexive-pronouns', strength: 'hard', reason: '反身代词第一二人称由形容词性物主代词加 -self/-selves（myself/ourselves/yourselves），第三人称由宾格加 -self/-selves（himself/themselves，严防 *hisself/*theirselves）', verify: V },
];

const QUESTIONS: Question[] = [
  // =========================================================================
  // Topic 1: eng.indefinite-pronouns (9 questions: .1 ~ .9)
  // =========================================================================
  {
    id: 'q.eng.indefinite-pronouns.1',
    topic_id: 'eng.indefinite-pronouns',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '单项选择：—Did you notice ______ in the laboratory data table just now?\n—No. Everything in the chart ______ quite normal.',
    options: [
      {
        key: 'A',
        label: 'unusual anything; looks',
        misconception: '照中文“异常的事”把 unusual 放在前面了。修饰 anything 时要放在后面。',
      },
      {
        key: 'B',
        label: 'anything unusual; looks',
      },
      {
        key: 'C',
        label: 'something unusual; look',
        misconception: '怀疑有异常时可以问 something unusual，但 Everything 后要用 looks。',
      },
      {
        key: 'D',
        label: 'anything unusual; look',
        misconception: '觉得“一切”包含很多项，就用了 look。Everything 作主语时用 looks。',
      },
    ],
    correct_option: 'B',
    solving_tip: '先看对方在打听什么，再找答句的主语。',
    explanation:
      '①问的是“刚才有没有注意到异常”，不是邀请，通常用 anything。unusual 要放在后面，A 的顺序反了。\n②答句说“一切看起来都正常”。Everything 作主语时按单数看，C 和 D 的 look 都少了 s。\n③两空分别是 anything unusual 和 looks，选 B。',
    pitfall_summary:
      '中文说“异常的事”，英语却先说 anything，再补上 unusual。',
    core_understanding:
      '形容词放在 anything 这类复合不定代词后。everything 作主语时，动词用单数形式。',
    extension_tip:
      '用 nothing 说“表格里没有异常之处”怎么说？（答：There is nothing unusual in the chart.）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '普通一般疑问句用 anything + 形容词 unusual 后置；Everything 作主语配三单谓语 looks',
    },
    verify: V,
  },
  {
    id: 'q.eng.indefinite-pronouns.2',
    topic_id: 'eng.indefinite-pronouns',
    role: 'confirm',
    question_type: 'choice',
    prompt:
      '单项选择：I tried on two winter coats in the shop, but ______ of them fitted me well—one was too tight and ______ was too long.',
    options: [
      {
        key: 'A',
        label: 'none; another',
        misconception: '只注意到全都不合身，没数衣服。只有两件，用 neither，另一件是 the other。',
      },
      {
        key: 'B',
        label: 'both; the other',
        misconception: '看到 two 就选 both，没注意一件紧、一件长，两件都不合身。',
      },
      {
        key: 'C',
        label: 'neither; the other',
      },
      {
        key: 'D',
        label: 'either; others',
        misconception: '知道 either 用于两件，却没注意它表示任选其一。说另一件也不用复数 others。',
      },
    ],
    correct_option: 'C',
    solving_tip: '数一数试了几件衣服，看看有没有一件合身。',
    explanation:
      '①一件太紧，一件太长，两件都不合身。“两个都不”通常用 neither，A 的 none 更常用于三个或更多。\n②B 的 both 说两件都合身，D 的 either 说哪件都行，意思都反了。\n③两件中说完 one，剩下的那件就是 the other，不是随便再拿一件。选 C。',
    pitfall_summary:
      '不要只看到 two 就选 both。读到 too tight 和 too long，就知道两件都不合适。',
    core_understanding:
      '“两个都”用 both，“两个都不”用 neither。两件东西可以分别叫 one 和 the other。',
    extension_tip:
      '换成五件外套都不合身，用哪个词？（答：none。neither 通常说两件都不。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'two winter coats 限定范围为两者：转折否定“两者都不”用 neither，“一个……另一个……”用 one... the other...',
    },
    verify: V,
  },
  {
    id: 'q.eng.indefinite-pronouns.3',
    topic_id: 'eng.indefinite-pronouns',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '礼貌语境填空：妈妈端来刚烤好的点心温柔地问你：“Would you like ______ (something / anything) sweet to eat before dinner?” 请从括号中选出最地道的复合不定代词填入横线。',
    accepted_answers: ['something'],
    placeholder: '请填写 something 或 anything',
    misconception_hint:
      '别只看问号。妈妈已经把点心端来了，是不确定有没有吃的，还是希望你尝尝？',
    solving_tip: '想想妈妈是在打听情况，还是请你吃点心。',
    explanation:
      '①妈妈端着刚烤好的点心问 Would you like ...?，是在热情地邀请你尝一尝。\n②普通问句常用 anything，但这里妈妈希望你接受邀请，用 something 更自然。\n③sweet 和 to eat 都放在它后面。something sweet to eat 就是“一点甜食”，填 something。',
    pitfall_summary:
      '别看到问号就把 some 换成 any。要先听听说话人是不是在邀请你。',
    core_understanding:
      '用 Would you like ...? 主动给别人吃的或喝的时，常用 something。',
    extension_tip:
      '在餐厅想要点喝的，Could I have ___ to drink? 怎么填？（答：something。这里是在礼貌地请求。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'Would you like...? 属于希望得到肯定回答的礼貌邀请句，复合不定代词用 something',
    },
    verify: V,
  },
  {
    id: 'q.eng.indefinite-pronouns.4',
    topic_id: 'eng.indefinite-pronouns',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '问答辨析填空：请根据问句类型，从 None 与 No one 中选出唯一恰当的一项填入答句横线：\n—How many students in Group 2 forgot to wear their safety goggles today?\n—______. Every student in Group 2 wore them properly.',
    accepted_answers: ['None', 'none'],
    placeholder: '请填写 None 或 No one',
    misconception_hint:
      '问题是第二组有几个人忘了戴护目镜，不是在问具体是谁。哪种回答表示人数为零？',
    solving_tip: '看看问句开头是 How many 还是 Who。',
    explanation:
      '①How many students in Group 2 问的是第二组有几个人忘了戴护目镜。\n②答“一个也没有”，强调人数是零，用 None。No one 是“没有人”，更常用来回答“谁”。\n③这里问人数，填 None。',
    pitfall_summary:
      '两个词都能译成“没人”。别只看中文，还要看问的是谁还是几个人。',
    core_understanding:
      'None 可以说一群人或一些东西中一个也没有，No one 只指人。',
    extension_tip:
      '如果问 Who broke the window in the corridor?，怎么回答“没人”？（答：No one 或 Nobody。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '回答 How many... 询问特定范围内数量为零的问句，必须用 None 而不能用 No one',
    },
    verify: V,
  },
  {
    id: 'q.eng.indefinite-pronouns.5',
    topic_id: 'eng.indefinite-pronouns',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】判断下面这句英文中 other 家族代词的用法是否**完全正确**（篮子里的苹果只有红色和绿色两种）：\n"There are twenty-four apples in the basket; six of them are red, and others are green."',
    correct_boolean: false,
    misconception_hint:
      '24 个里去掉 6 个，还剩几个？要说其余全部是绿的，others 前面还要加什么？',
    solving_tip: '算算去掉红苹果后还剩几个，想想后半句是不是要把它们全说完。',
    explanation:
      '①篮子里有 24 个苹果，其中 6 个是红的，还剩 18 个。\n②要说剩下的 18 个全是绿的，得用 the others，也就是 the other eighteen apples。\n③题目说了苹果只有红、绿两种，剩下的 18 个就全是绿的。原句的 others 只表示“另一些”，没说出“剩下的全部”，判断为错误。',
    pitfall_summary:
      '别以为知道总数，others 就自动表示剩下的全部。要把“其余全都”说清楚，还得加 the。',
    core_understanding:
      'others 是另一些，the others 是指定范围里剩下的全部。',
    extension_tip:
      '一些人在踢球，另一些人在跳绳，还有人在跑步。“另一些”用什么？（答：others。跳绳的并不是剩下的所有人。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '明确给出总数 24 个苹果且指代剩余全部苹果时，必须加 the 用特指复数 the others，原句用 others 错误',
    },
    verify: V,
  },
  {
    id: 'q.eng.indefinite-pronouns.6',
    topic_id: 'eng.indefinite-pronouns',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '【多选题】下列四个英文句子中，不定代词用法与主谓一致**完全正确**的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label: 'There are tall ginkgo trees on either side of the quiet street.',
      },
      {
        key: 'B',
        label: 'No one of my classmates has been to that island before.',
        misconception: '知道 no one 是“没人”，就直接接了 of my classmates。这里应说 None of my classmates。',
      },
      {
        key: 'C',
        label: 'We need another ten minutes to check all the test tubes.',
      },
      {
        key: 'D',
        label: 'Listen! Someone is knocking softly at the back door.',
      },
    ],
    correct_options: ['A', 'C', 'D'],
    misconception_hint:
      '看看 B 的 no one 能不能接 of。再想一想，C 里的 ten minutes 能不能当成一整段时间？',
    solving_tip: '先看代词后面接了单数名词、复数名词，还是 of。',
    explanation:
      '①A 中街道有两边，either side 指任意一边。either 接单数 side，意思相当于这里的 both sides。\n②B 想说“我的同学里一个也没有”。no one 不能这样接 of，要改成 None of my classmates。\n③C 的 another ten minutes 把十分钟看成一段时间，意思是“再来十分钟”，写得对。\n④D 中 Someone 是“有人”，后面用 is knocking。选 A、C、D。',
    pitfall_summary:
      'another 后面常接单数，但 another ten minutes 并不是说十个不同的东西，而是再要一段时间。',
    core_understanding:
      'either 后接单数名词。说某一群人中一个也没有，可以用 none of。',
    extension_tip:
      'A 中把 side 换成 sides，either 要换成什么？（答：both，表示两边，用 both sides。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'A(either+单数side)、C(another+数词+复数)、D(Someone+单数is)均正确；B中no one不可接of短语',
    },
    verify: V,
  },
  {
    id: 'q.eng.indefinite-pronouns.7',
    topic_id: 'eng.indefinite-pronouns',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '连词成句排序：请将下列 5 个英文词块按正确的语法语序排列，表达“这本旧杂志里没有任何值得一读的有趣内容。”',
    items: [
      { id: 's1', label: 'interesting' },
      { id: 's2', label: "There isn't" },
      { id: 's3', label: 'to read' },
      { id: 's4', label: 'anything' },
      { id: 's5', label: 'in this old magazine.' },
    ],
    correct_order: ['s2', 's4', 's1', 's3', 's5'],
    misconception_hint:
      '先说 anything，再说它怎么样，最后接 to read。注意否定已经放在 There isn\'t 里了。',
    solving_tip: '先找“没有任何东西”的说法，再补上“有趣的”和“可读的”。',
    explanation:
      '①There isn\'t 放在开头，in this old magazine. 交代地点，放在末尾。\n②否定句里用 anything。先用 interesting 说内容有趣，再加 to read 说明是供人阅读的。\n③整句是 There isn\'t anything interesting to read in this old magazine. 顺序是 s2、s4、s1、s3、s5。',
    pitfall_summary:
      '别按中文顺序把 interesting 放在 anything 前。先说有什么，再说它怎么样。',
    core_understanding:
      'There isn\'t anything 和 There is nothing 都表示“什么也没有”。',
    extension_tip:
      '用 nothing 改写这句话怎么说？（答：There is nothing interesting to read in this old magazine.）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '复合不定代词双重后置定语严格语序：There isn\'t + anything + interesting + to read + 地点状语',
    },
    verify: V,
  },
  {
    id: 'q.eng.indefinite-pronouns.8',
    topic_id: 'eng.indefinite-pronouns',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '语境精准配对：请根据左侧 4 个句子的数量范围、肯否语义及问答特征，从右侧选出唯一匹配的不定代词（右侧含 1 个干扰项）。',
    left_items: [
      { id: 'L1', label: 'All five runners tried hard, and ______ of them gave up halfway.' },
      { id: 'L2', label: 'This T-shirt is too small. Could you show me ______ one in Size L?' },
      { id: 'L3', label: 'My twin sisters love music, and ______ of them play the violin well.' },
      { id: 'L4', label: '—Who unlocked the classroom door so early? —______; it was already open.' },
    ],
    right_options: [
      { id: 'R1', label: 'both（两者都，作主语配复数谓语）' },
      { id: 'R2', label: 'No one（只指人、不接 of，专答 Who 问句）' },
      { id: 'R3', label: 'none（三者及以上都不，可接 of 短语）' },
      { id: 'R4', label: 'the other（特指封闭范围内剩下的那一个）' },
      { id: 'R5', label: 'another（三者及以上泛指“再一个、另一个”）' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R3' },
      { left_id: 'L2', right_id: 'R5' },
      { left_id: 'L3', right_id: 'R1' },
      { left_id: 'L4', right_id: 'R2' },
    ],
    misconception_hint:
      '五名选手一个也没放弃，双胞胎两人都会拉琴。买衣服时想再试一件，是不是只剩一件可选？',
    solving_tip: '先圈出 five、twin 和 Who，看看每句说的是几个人。',
    explanation:
      '①L1 的五名选手中没有一个人放弃，none of them 配 R3。\n②L2 想再试一件大号的，another 配 R5。R4 的 the other 指剩下的那一件，店里没说只剩一件。\n③L3 的双胞胎姐妹两人都会拉小提琴，both 配 R1，后面的动词用 play。\n④L4 问谁开的门，回答“没有人”用 No one，配 R2。',
    pitfall_summary:
      '别把“另一件”都译成 the other。没指定哪一件，只想再要一件，用 another。',
    core_understanding:
      '选不定代词时，既要看有几个，还要看说的是任意一个还是指定的那一个。',
    extension_tip:
      '什么时候用 R4 的 the other？（答：只有两件衬衫时可以说 One is on the bed, and the other is in the washing machine.）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'L1(5人都不+of)->R3(none)，L2(商店泛指再一件)->R5(another)，L3(双胞胎2人都)->R1(both)，L4(答Who)->R2(No one)',
    },
    verify: V,
  },
  {
    id: 'q.eng.indefinite-pronouns.9',
    topic_id: 'eng.indefinite-pronouns',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】某同学要将“昨天每个人都带来了一些美味的食物，但两瓶果汁都没有剩下。”译成英文，他的四步造句推导如下。请找出**最早出错**的一步，并选出正确的订正方案：',
    steps: [
      {
        id: 'step1',
        label: '第一步（定前半句主语与时态）：主语“每个人”用 Everyone，时间“昨天”定为一般过去时，谓语用过去式 brought。',
      },
      {
        id: 'step2',
        label: '第二步（译前半句宾语“一些美味的食物”）：肯定句用 something，把形容词 delicious 放在代词前修饰，写作 delicious something。',
      },
      {
        id: 'step3',
        label: '第三步（定转折分句范围代词）：后半句明确限定“两瓶果汁（the two bottles of juice）”，表达“两者都不”选用 neither of the two bottles of juice。',
      },
      {
        id: 'step4',
        label: '第四步（配后半句谓语与时间状语）：neither of... 作主语搭配单数过去式谓语 was left，句末放时间状语 yesterday。',
      },
    ],
    error_step_id: 'step2',
    correction_options: [
      {
        key: 'A',
        label: '把第二步改为 anything delicious，因为后半句出现了否定词 neither',
        misconception: '以后面有 neither 为由，把前面的 something 换成了 anything。前半句仍是肯定句。',
      },
      {
        key: 'B',
        label: '把第二步中的 delicious something 改为 something delicious，形容词修饰复合不定代词必须后置',
      },
      {
        key: 'C',
        label: '把第二步改为 delicious anything，含转折连词的句子都要用 anything 且形容词前置',
        misconception: '以为 but 会让前半句也变成否定句，还把 delicious 放在了代词前面。',
      },
      {
        key: 'D',
        label: '第二步无需修改，应把第三步的 neither 改为 none',
        misconception: '只记住 none 表示“都不”，没注意只有两瓶。前面的 delicious something 才是更早的错误。',
      },
    ],
    correct_option: 'B',
    misconception_hint:
      '别让 but 后面的否定影响前半句。想一想说“好吃的东西”时 delicious 应放在 something 哪一边。',
    solving_tip: '分开看 but 前后的意思，先检查“美味的东西”的词序。',
    explanation:
      '①第 1 步说昨天的事，bring 用过去式 brought，没错。\n②第 2 步的 something 选对了，但 delicious 应该放在后面。A、C 都改成了 anything，后面的否定并不影响前半句。\n③第 3、4 步说两瓶都没剩下，neither of the two bottles of juice 后接 was left 没错。D 不必换成 none。\n④最早错在第 2 步，改成 something delicious，选 B。',
    pitfall_summary:
      'delicious food 里形容词在前，换成 something 时顺序却要反过来。',
    core_understanding:
      '修饰 something 的形容词放在后面，如 something delicious。',
    extension_tip:
      '如果每次野餐大家都带吃的，Everyone 后的 bring 怎么变？（答：用一般现在时，Everyone 按单数看，写 brings。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'step2最早出错：形容词delicious修饰复合不定代词something必须后置为something delicious；step3/step4两瓶果汁用neither...was left正确',
    },
    verify: V,
  },

  // =========================================================================
  // Topic 2: eng.reflexive-pronouns (9 questions: .1 ~ .9)
  // =========================================================================
  {
    id: 'q.eng.reflexive-pronouns.1',
    topic_id: 'eng.reflexive-pronouns',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '单项选择：No one helped Leo and Sam build the model rocket—the two boys designed and made it all by ______.',
    options: [
      {
        key: 'A',
        label: 'themselves',
      },
      {
        key: 'B',
        label: 'theirselves',
        misconception: '照着 myself 里的 my，用了 their。这里要用 them 加 selves。',
      },
      {
        key: 'C',
        label: 'himself',
        misconception: '只想到其中一个男孩，漏看了 two boys，不能用单数 himself。',
      },
      {
        key: 'D',
        label: 'them',
        misconception: '只把“他们”译成 them，没说出没有人帮忙、全靠自己的意思。',
      },
    ],
    correct_option: 'A',
    solving_tip: '看到 No one helped，想想怎么说“全靠自己”。',
    explanation:
      '①没有人帮 Leo 和 Sam。“靠自己”用 by oneself，D 的 them 只表示“他们”，没有“自己”的意思。\n②the two boys 指两个人，C 的 himself 只指一个男孩。\n③them 加上复数词尾 -selves，拼成 themselves。B 把开头写成了 their，选 A。',
    pitfall_summary:
      '别照着 myself 把“他们自己”写成 theirselves。这里要从 them 开始拼。',
    core_understanding:
      'by oneself 表示独自做某事。说的是谁，就用谁对应的反身代词。',
    extension_tip:
      '如果模型是 Leo 一个人做的，all by 后填什么？（答：himself。把 him 和 self 连起来。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'the two boys为第三人称复数，all by oneself表“全靠自己”，第三人称复数反身代词由宾格them+selves构成themselves',
    },
    verify: V,
  },
  {
    id: 'q.eng.reflexive-pronouns.2',
    topic_id: 'eng.reflexive-pronouns',
    role: 'confirm',
    question_type: 'choice',
    prompt:
      '单项选择：—"Boys and girls, please help ______ to the fruit salad on the table!" Miss Wang smiled.\n—"Thanks, Miss Wang! Did you make it by ______?"',
    options: [
      {
        key: 'A',
        label: 'yourself; yourself',
        misconception: '把 Boys and girls 当成一个人了。老师招呼的是大家，要用 yourselves。',
      },
      {
        key: 'B',
        label: 'yourselves; herself',
        misconception: '想到王老师是女性就用了 herself，没注意同学们在当面问“您自己”。',
      },
      {
        key: 'C',
        label: 'you; yourself',
        misconception: '以为 help you 是招呼别人吃东西。请大家随便吃，要说 help yourselves。',
      },
      {
        key: 'D',
        label: 'yourselves; yourself',
      },
    ],
    correct_option: 'D',
    solving_tip: '两次说 you，分别是在和几个人说话？',
    explanation:
      '①老师叫的是 Boys and girls，请大家随便吃，要说 help yourselves。A 的 yourself 只对一个人说，C 的 you 少了“自己”的意思。\n②同学们问王老师一个人“是您自己做的吗”，要用 by yourself。B 的 herself 是说“她自己”，不是当面说“您自己”。\n③先对多人说，再对一人说，填 yourselves 和 yourself，选 D。',
    pitfall_summary:
      '别因为王老师是女性就填 herself。当面问王老师，主语是 you。',
    core_understanding:
      'you 既能指你也能指你们。说“自己”时，一个人用 yourself，多人用 yourselves。',
    extension_tip:
      '如果转述成 They asked if Miss Wang made it by ___，填什么？（答：herself。现在说的是“王老师自己”。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '第一空呼语Boys and girls为复数用yourselves；第二空直接引语主语you指Miss Wang一人用单数yourself',
    },
    verify: V,
  },
  {
    id: 'q.eng.reflexive-pronouns.3',
    topic_id: 'eng.reflexive-pronouns',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '词形转换填空：请根据括号内给出的人称代词，填入正确的反身代词形式：\nBe careful with that sharp fruit knife! My male cousin cut ______ (he) while peeling an apple yesterday.',
    accepted_answers: ['himself'],
    placeholder: '请填写正确的反身代词',
    misconception_hint:
      '受伤的是堂兄自己，不是另一个人。想想“他自己”从 him 还是 his 开始拼。',
    solving_tip: '先找出谁在削苹果，再看看被划伤的是谁。',
    explanation:
      '①堂兄削苹果时划伤的是自己。动手的人和受伤的是同一个人，要用反身代词。\n②he 对应的宾格是 him，在 him 后加 self。\n③cut him 会让人想到划伤了另一个人。这里填 himself。',
    pitfall_summary:
      '别从 his 开始拼。把 him 和 self 连起来才是 himself。',
    core_understanding:
      '同一个人既做了动作，又承受了这个动作，宾语常用反身代词。',
    extension_tip:
      '几个厨师都划伤了自己，The cooks cut ___ 怎么填？（答：themselves。做动作的是好几个人。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '主语My male cousin削苹果割伤自己（主宾同人），第三人称单数男性反身代词拼写为himself',
    },
    verify: V,
  },
  {
    id: 'q.eng.reflexive-pronouns.4',
    topic_id: 'eng.reflexive-pronouns',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '同义句转换填空：保持句意不变，在横线上填入恰当的反身代词（一空一词）：\nWe had a wonderful time at the school science fair last Friday.\n= We enjoyed ______ at the school science fair last Friday.',
    accepted_answers: ['ourselves'],
    placeholder: '请填写与主语 We 对应的反身代词',
    misconception_hint:
      'enjoy oneself 也表示“玩得开心”。主语是 We，词尾是 -self 还是 -selves？',
    solving_tip: '把 had a wonderful time 换成含 enjoy 的说法。',
    explanation:
      '①“玩得很开心”可以说 enjoy oneself。题目已经给了过去式 enjoyed。\n②主语 We 是“我们”，不止一个人，要用 our 加 -selves。\n③拼成 enjoyed ourselves，空里填 ourselves。',
    pitfall_summary:
      'ourself 的结尾只适合单数。“我们自己”的词尾是 -selves。',
    core_understanding:
      'We enjoyed ourselves 和 We had a wonderful time 都表示“我们玩得很开心”。',
    extension_tip:
      'Everyone had fun at the camp. 用 enjoy 怎么说？（答：Everyone enjoyed themselves at the camp. 不分男女时常用 themselves。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'have a wonderful time = enjoy oneself，主语We对应第一人称复数反身代词ourselves',
    },
    verify: V,
  },
  {
    id: 'q.eng.reflexive-pronouns.5',
    topic_id: 'eng.reflexive-pronouns',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】判断下面这句英文中两处代词（us 与 ourselves）的选用是否**完全正确**：\n"Mr. Wu teaches us physics at school, and after class my twin brother and I also teach ourselves coding at home."',
    correct_boolean: true,
    misconception_hint:
      '吴老师教我们，和我们自己学编程，两次都是自己教自己吗？',
    solving_tip: '把两句话分开读，每次都问一句：谁教谁？',
    explanation:
      '①前半句吴老师教我们物理，教的人和学的人不一样。“我们”作宾语用 us。\n②后半句我和双胞胎兄弟自己学编程。教和学的都是“我们”，用 teach ourselves。\n③一个是老师教我们，一个是我们自学。两处都对，判断为正确。',
    pitfall_summary:
      '别看到中文都有“我们”就都写 us。先看是谁在教。',
    core_understanding:
      'teach us 是“教我们”，teach ourselves 是“我们自学”。',
    extension_tip:
      'teach ourselves coding 换成含 learn 的说法是什么？（答：learn coding by ourselves。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '前半句主语Mr. Wu与宾语us不同人用宾格；后半句主语my twin brother and I(=we)自学用teach ourselves，全句完全正确',
    },
    verify: V,
  },
  {
    id: 'q.eng.reflexive-pronouns.6',
    topic_id: 'eng.reflexive-pronouns',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '【多选题】下列四个英文句子中，反身代词拼写与句法功能**完全正确**的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label: 'Lily and myself will clean the chemistry lab after school.',
        misconception: '以为用 myself 更能强调自己，却拿它代替了主语 I。要说 Lily and I。',
      },
      {
        key: 'B',
        label: 'The smart cat pushed the screen door open all by itself.',
      },
      {
        key: 'C',
        label: 'My four-year-old brother can already dress hisself every morning.',
        misconception: '照着 his 拼出了 hisself。这里从 him 开始拼，写 himself。',
      },
      {
        key: 'D',
        label: 'Emma lost herself in the fascinating space documentary last night.',
      },
    ],
    correct_options: ['B', 'D'],
    misconception_hint:
      '先把 A 里的 Lily and 遮住，看剩下的代词能不能当主语。再检查 C 里“他自己”的拼写。',
    solving_tip: '先看代词在句中做什么，再核对反身代词的拼写。',
    explanation:
      '①A 的 Lily and myself 在说谁打扫实验室，要用主语 Lily and I，不能用 myself 代替 I。\n②B 说猫全靠自己推开门，all by itself 写得对，it 后不用撇号。\n③C 的 dress 表示给人穿衣服，意思没错，但“他自己”要拼成 himself，不是 hisself。\n④D 的 lost herself in 是说 Emma 看纪录片看入了迷。选 B、D。',
    pitfall_summary:
      '不确定 Lily and myself 对不对，就先去掉 Lily and。单独说“我要打扫”会说 I will clean。',
    core_understanding:
      '反身代词可以说动作回到自己身上，但不能因为想强调自己就把主语 I 换成 myself。',
    extension_tip:
      'itself 和 it\'s 有什么区别？（答：itself 是“它自己”。it\'s 是 it is 或 it has 的缩写，“它的”写 its。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'B(all by itself)与D(lost herself in)完全正确；A中myself违规作并列主语，C中*hisself为错误拼写',
    },
    verify: V,
  },
  {
    id: 'q.eng.reflexive-pronouns.7',
    topic_id: 'eng.reflexive-pronouns',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '连词成句排序：请将下列 5 个英文词块按正确的语法语序排列，表达“这个五岁的小女孩已经足够大，每天早上能自己穿衣服了。”',
    items: [
      { id: 's1', label: 'to dress' },
      { id: 's2', label: 'herself' },
      { id: 's3', label: 'The five-year-old girl' },
      { id: 's4', label: 'every morning.' },
      { id: 's5', label: 'is old enough' },
    ],
    correct_order: ['s3', 's5', 's1', 's2', 's4'],
    misconception_hint:
      'old 和 enough 哪个在前？排好 to dress 后，再想想是谁给谁穿衣服。',
    solving_tip: '先找到小女孩，再想“年龄够大，能做某事”怎么说。',
    explanation:
      '①The five-year-old girl 是主语，放在开头。every morning. 带句号，放在最后。\n②“年龄够大”是 is old enough。接着用 to dress 说明能做什么。\n③dress 后面接给谁穿衣服。女孩给自己穿，用 herself。\n④整句是 The five-year-old girl is old enough to dress herself every morning. 顺序是 s3、s5、s1、s2、s4。',
    pitfall_summary:
      '别照中文把 enough 放在 old 前。说“足够大”用 old enough。',
    core_understanding:
      'dress someone 是给某人穿衣，dress oneself 是自己穿衣。',
    extension_tip:
      '怎样用 too ... to 说“两岁男孩太小，还不能自己穿衣”？（答：The two-year-old boy is too young to dress himself.）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '正确语序：The five-year-old girl + is old enough + to dress + herself + every morning.',
    },
    verify: V,
  },
  {
    id: 'q.eng.reflexive-pronouns.8',
    topic_id: 'eng.reflexive-pronouns',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '短语语义精准配对：请将左侧 4 个含反身代词的高频英文短语与右侧对应的精准释义及同义表达配对（右侧含 1 个干扰项）。',
    left_items: [
      { id: 'L1', label: 'travel to Chengdu all by herself' },
      { id: 'L2', label: 'teach himself French in his spare time' },
      { id: 'L3', label: 'lose themselves in classic sci-fi novels' },
      { id: 'L4', label: 'taste the soup and judge for yourself' },
    ],
    right_options: [
      { id: 'R1', label: '沉迷于、全神贯注于经典科幻小说（be deeply absorbed in）' },
      { id: 'R2', label: '亲自尝汤并自己做判断，不光听别人说（personally）' },
      { id: 'R3', label: '独自一人去成都旅行，无人陪同（alone / on her own）' },
      { id: 'R4', label: '请随便吃桌上的甜点不必客气（help oneself to desserts）' },
      { id: 'R5', label: '利用业余时间自学法语（learn French by himself）' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R3' },
      { left_id: 'L2', right_id: 'R5' },
      { left_id: 'L3', right_id: 'R1' },
      { left_id: 'L4', right_id: 'R2' },
    ],
    misconception_hint:
      '独自旅行和亲自尝汤都说到“自己”。哪一个强调没人陪，哪一个强调要亲自试？',
    solving_tip: '先找反身代词旁边的动词或介词，再看整个短语的意思。',
    explanation:
      '①L1 的 all by herself 是独自一人，相当于 alone。独自去成都旅行，配 R3。\n②L2 的 teach oneself 是自己教自己，也就是自学。业余时间自学法语，配 R5。\n③L3 的 lose oneself in 是专心到入了迷。读科幻小说读入迷，配 R1。\n④L4 的 for oneself 强调亲自尝试。自己尝汤再判断，配 R2。R4 的“随便吃”对应 help oneself to，这里用不上。',
    pitfall_summary:
      'by oneself 说没人陪或帮忙，for oneself 在这里说要亲自试一试。',
    core_understanding:
      '同样是 oneself，换一个动词或介词，整个短语的意思就可能不同。',
    extension_tip:
      '只请 Jack 一位客人随便吃甜点，怎么说？（答：Jack, help yourself to some desserts!）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'L1(by herself)->R3(独自alone)，L2(teach himself)->R5(自学)，L3(lose themselves in)->R1(沉迷于)，L4(for yourself)->R2(亲自)',
    },
    verify: V,
  },
  {
    id: 'q.eng.reflexive-pronouns.9',
    topic_id: 'eng.reflexive-pronouns',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】某同学要将“昨天陈老师嘱咐孩子们照顾好自己，还亲自给他们拍了一张合影。”译成英文，他的四步造句推导如下。请找出**最早出错**的一步，并选出正确的订正方案：',
    steps: [
      {
        id: 'step1',
        label: '第一步（搭前半句主干）：时间“昨天”用一般过去时，套用 tell sb. to do sth. 写作 Yesterday Mr. Chen told the children to look after...',
      },
      {
        id: 'step2',
        label: '第二步（选“照顾好自己”的宾语）：看到整句开头的主语 Mr. Chen 是单数男性，于是在 look after 后填入反身代词 himself。',
      },
      {
        id: 'step3',
        label: '第三步（译后半句“还亲自拍了张合影”）：用反身代词 himself 作主语 he 的同位语加强语气表“亲自”，写作 and he himself took a group photo...',
      },
      {
        id: 'step4',
        label: '第四步（选“给他们”的介词宾语）：拍照动作由陈老师发出、对象是孩子们（主宾不同人），在介词 of 后用普通宾格 them，写作 ...of them.',
      },
    ],
    error_step_id: 'step2',
    correction_options: [
      {
        key: 'A',
        label: '把第二步填入的代词改为 theirselves，因为逻辑主语 the children 是复数',
        misconception: '知道孩子们不止一个，却从 their 开始拼。应该用 them 加 selves。',
      },
      {
        key: 'B',
        label: '把第二步填入的代词改为 them，因为陈老师和孩子们不是同一个人',
        misconception: '只看见陈老师和孩子们不是同一批人，没注意是孩子们照顾自己。',
      },
      {
        key: 'C',
        label: '把第二步填入的代词改为 themselves，因为不定式 to look after 的逻辑主语是复数名词 the children',
      },
      {
        key: 'D',
        label: '第二步无需修改，应把第四步的 of them 改为 of themselves',
        misconception: '把拍照也理解成孩子们给自己拍。照片是老师拍的，照片里是孩子们，所以用 of them。',
      },
    ],
    correct_option: 'C',
    misconception_hint:
      '先别急着看句首的老师。问问自己，真正要做 look after 这个动作的是谁？',
    solving_tip: '看清陈老师让谁去照顾谁，又是谁拍的照片。',
    explanation:
      '①第 1 步的 told the children to look after 表示“嘱咐孩子们照顾……”，用过去式 told 没错。\n②第 2 步是孩子们照顾自己，不是照顾陈老师。孩子们不止一个，要用 themselves。A 的 theirselves 拼错了，B 的 them 没说出“自己”。\n③第 3 步 he himself 强调老师亲自拍照。第 4 步拍的是孩子们，用 of them，D 不用改成 of themselves。\n④最早错在第 2 步，选 C。',
    pitfall_summary:
      '别只看句首的 Mr. Chen。真正做 look after 这个动作的是 the children。',
    core_understanding:
      '在 tell someone to do 里，去做事的是 someone。要说“自己”，就看这个人是谁。',
    extension_tip:
      '陈老师生病了，想请孩子们照顾陈老师。Mr. Chen asked the children to look after ___ 怎么填？（答：him。照顾人的和被照顾的不是同一批人。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'step2最早出错：tell the children to look after...中不定式逻辑主语为复数the children，照顾孩子们自己必须用themselves而非himself',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'english-mid8-pronouns-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
