import type {
  Dependency,
  Question,
  Topic,
  VerifyMetadata,
} from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 英语教研扩充组（双人核验）',
  date: '2026-12-08',
};

const TOPICS: Topic[] = [
  {
    id: 'eng.there-be-quantifiers',
    subject: 'english',
    name: 'There be 句型“就近原则”与数量词（many/much/few/little）',
    grade: 5,
    stage: '小学',
    module: 'eng_foundation',
    standard:
      '掌握 There is/are 存现句结构与并列主语“就近原则”，消除中式英语 There have/has，精准区分修饰可数复数与不可数名词的数量词',
    curriculum_ref:
      '英语课标（2022）二级语法与词法：There be 存现句结构及数量限定词（many/much/a few/few/a little/little）用法',
    mastery:
      '熟练运用 There be“就近一致”（There is a pen and two books vs There are two books and a pen），避免 There have/has；精准区分 many / a few / few（接可数名词复数）与 much / a little / little（接不可数名词）',
    study_guide: {
      concept_plain:
        "英语里表示“某人有”用 have/has（Tom has a pen.），表示“某地有”用 There is/are（There is a pen on the desk.），两者不能混用，不能说 There have/has。There be 后面有几个并列的名词时，be 动词和离它最近的那个名词保持一致（就近原则）。数量词：可数名词复数用 many、a few、few，不可数名词用 much、a little、little；带 a 的（a few、a little）表示“有一些”，不带 a 的（few、little）表示“几乎没有”。",
      core_rules: [
        '存现与拥有楚河汉界：“某处/某时有某物”用 There is / are（绝无 There have / has）；“某人/某物拥有”用 主语 + have / has。',
        'There be“近视眼”就近原则：后接并列主语时，选 is 还是 are 只看紧挨着空格的第一个名词（单数可数或不可数名词用 is，复数名词用 are）；变否定加 not，变疑问把 Is / Are 提到 there 前（句中 some 常改 any）。',
        '数量词“双赛道×双态度”口诀：可数复数用 many（许多）/ a few（有几个，肯定）/ few（几乎没有，否定）；不可数用 much（许多）/ a little（有一点，肯定）/ little（几乎没有，否定）——记住“有 a 就有，无 a 几乎无”。',
        '提问数量对号入座：How many + 可数名词复数 + are there…?；How much + 不可数名词 + is there…?（a lot of / lots of / some / any 两条赛道通吃，但 a lot 缺了 of 不能直接接名词）。',
      ],
      steps: [
        '第一步先辨“存在”还是“拥有”：句首是 There 表示某处存在某物，先把所有带 have / has 的选项全部划掉。',
        '第二步用“近视眼”定 is / are：只圈出紧贴在 There be 后面的第一个名词（或量词短语如 a piece of…）——单数或不可数填 is，复数填 are，忽略 and 后面的其他名词。',
        '第三步过“可数筛子”选数量词家族：圈出被修饰的名词，可数名词复数只在 many / a few / few 里选；不可数名词只在 much / a little / little 里选。',
        '第四步看上下文语气分“有 a / 无 a”：语境说“还够用、别担心、正好能做”表肯定 → 选带 a 的 a few / a little；语境说“快迟到了、得去买、感到孤单”表否定 → 选不带 a 的 few / little。',
      ],
      worked_example: {
        problem:
          '用括号内恰当的词填空：① There ______ (is / are / have) some orange juice and three apples on the tray. ② Relax! We still have ______ (a little / little / a few) time before the concert begins. ③ How ______ (many / much) crayons are there in your art bag?',
        walkthrough: [
          '第 ① 空：句首是 There 表存现，先排除 have；按“近视眼就近原则”只看紧挨着的第一个名词 orange juice（橙汁，不可数名词）→ 填单数 is（不受后面 three apples 影响）。',
          '第 ② 空：被修饰的名词 time（时间）不可数，先排除修饰可数复数的 a few；句首“Relax!（放轻松）”说明“还有一点时间”，表肯定意义 → 选带 a 的 a little。',
          '第 ③ 空：紧跟在疑问词后面的名词 crayons（蜡笔）是可数名词复数，提问可数复数的数量固定用 How many → 填 many。',
          '通读自检：There is some orange juice… / a little time / How many crayons are there…，主谓一致与可数性全部吻合。',
        ],
        answer: '① is　② a little　③ many',
      },
      mistake_contrast: {
        wrong:
          'There have two dictionaries and a ruler on my desk, and I have few homework tonight.',
        correct:
          'There are two dictionaries and a ruler on my desk, and I have little homework tonight.',
        analysis:
          '第一处把中文“书桌上有”直译成了中式英语 There have，应改用 There be，且紧挨着的第一个主语 two dictionaries 是复数，按就近原则用 There are；第二处 homework（家庭作业）是不可数名词，表达“几乎没有作业”不能用修饰可数复数的 few，必须换成修饰不可数名词的 little。',
      },
      pitfall:
        '① 看见“a pen and two books”觉得一共三样东西就误填 There are（忘了就近原则只认第一个词 a pen，应用 There is）；② 把 a few / a little 与 few / little 的肯否定记反，或把副词短语 a lot 当成 a lot of 直接放在名词前。',
      parent_tip:
        "拿餐桌上的水果问孩子两句：“盘子里有一个苹果和两根香蕉”“盘子里有两根香蕉和一个苹果”分别怎么说？看孩子能否说出 There is an apple and two bananas… 和 There are two bananas and an apple…——be 动词和离它最近的名词保持一致。",
      quick_checks: [
        {
          question:
            '为什么“There is a teacher and forty students in the hall.”大厅里明明有 41 个人，be 动词却用单数 is？',
          answer:
            '因为 There be 句型遵循“就近原则”而不是“求和原则”：紧挨着 be 动词的第一个名词是单数 a teacher，所以用 is；如果把 forty students 调到前面，就要改成 There are forty students and a teacher。',
        },
        {
          question:
            '“Jack just transferred here, so he has ___ friends yet, but he made ___ friends in the chess club today.”两空分别填 few 还是 a few？',
          answer:
            '第一空填 few（刚转学来，几乎还没有朋友，表否定）；第二空填 a few（今天在象棋社交到了几个朋友，表肯定）。',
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
        "做比较级、最高级的题，先确定用形容词还是副词：系动词后、名词前用形容词，修饰动词用副词。再看比较的范围：两者比较（常有 than）用比较级（-er / more），三者或以上比较（常有 in / of 引出的范围）用最高级（-est / most，形容词最高级前一般加 the）。very、so、quite、too 只能修饰原级；修饰比较级要用 much、even、far、a little（如 much taller）。不能说 more better 这样的双重比较级。",
      core_rules: [
        '词性先行与等级定位：先看谓语是系动词（选形容词底板）还是实义动词（选副词底板）；as + 原级 + as 中间永远放原级，两者比较（than / A or B / 比较级 + and + 比较级 / The + 比较级…, the + 比较级…）用比较级，三者及以上范围（in / of…）用最高级。',
        '规则变形四口诀：一般加 -er / -est；哑音 e 结尾只加 -r / -st；“辅音字母 + y”改 y 为 i 加 -er / -est（heavy→heavier, early→earlier）；重读闭音节“辅元辅”双写尾字母（big→bigger, hot→hotter, thin→thinner, wet→wetter）；多音节及多数 -ly 副词前加 more / most（严禁 more + -er 双重比较）。',
        '五大必背不规则表：good / well → better → best；bad / badly / ill → worse → worst；many / much → more → most；little（少）→ less → least；far → farther / further → farthest / furthest。',
        '专属修饰语与常用结构：much / even / far / a little / a bit + 比较级（绝对禁用 very / too + 比较级）；one of the + 形容词最高级 + 可数名词复数（“最……的……之一”，末尾名词必变复数！）。',
      ],
      steps: [
        '第一步抓谓语定词性底板：归系动词（be / look / get / feel）管或修饰名词选形容词；修饰实义动作（run / speak / check）选副词。',
        '第二步找信号词定等级：看到 as…as 或 very / quite / so / too 填原级；看到 than、much / even / a little 或两者二选一填比较级；看到三者以上范围（in the world / of the three）填最高级。',
        '第三步过拼写与不规则安检：检查重读闭音节（big / hot / thin）双写了没？不规则词（good / well / bad / little）变对了没？有没有误叠出 more better 或 more cheaper？',
        '第四步查冠词 the 与名词复数：形容词最高级前一般加 the（已有 my / Tom’s 等限定词时不再加 the）；遇到 one of the + 最高级，务必核对后面的可数名词是否已变复数。',
      ],
      worked_example: {
        problem:
          '用括号内单词的适当形式填空：① July in Chongqing is much ______ (hot) than that in Qingdao. ② Of the three boys, Eric jumped ______ (high) in P.E. class, while Sam did ______ (badly). ③ Suzhou is one of the most famous ______ (garden) cities—in fact, one of the prettiest ______ (place) I know.',
        walkthrough: [
          '第 ① 空：句中有比较标志 than 和比较级修饰语 much → 用形容词比较级；hot 是“辅+元+辅”重读闭音节，先双写 t 再加 -er → hotter。',
          '第 ② 空：范围“Of the three boys”是三者比较 → 都用副词最高级修饰动作 jumped / did：high 形副同形 → (the) highest；badly 不规则变形 → (the) worst。',
          '第 ③ 空：第一处 garden 作定语修饰 cities 用单数 garden；第二处套用“one of the + 最高级 + 可数名词复数”（我所知最美的地方之一），place 必须变复数 → places。',
          '检查：没有误写 very hotter 或 badliest，重读闭音节双写与复数词尾均准确无误。',
        ],
        answer: '① hotter　② highest（或 the highest）；worst（或 the worst）　③ garden；places',
      },
      mistake_contrast: {
        wrong:
          'My sister writes very more carefully than me, and she is one of the best student in her grade.',
        correct:
          'My sister writes much more carefully than me, and she is one of the best students in her grade.',
        analysis:
          '第一处修饰实义动词 writes 选用多音节副词比较级 more carefully 方向正确，但 very 只能修饰原级，修饰比较级“认真得多”必须换用 much / far / even；第二处“one of the + 最高级”表示众多最优秀学生当中的一员，后面的可数名词 student 必须变为复数 students。',
      },
      pitfall:
        '① 中文说“非常高”是 very tall，一说“更高”就顺嘴写出 very taller 或叠出 more better；② 在 as…as 中间只记得放原级，却忘了看动词词性，把修饰动作的句子错写成 He listens as careful as Lucy（应为 as carefully as）。',
      parent_tip:
        "请孩子用英语说三个短语：“好得多”（much better，不能说 very better 或 more better）、“瘦一点”（a little thinner，要双写 n）、“最繁忙的机场之一”（one of the busiest airports，airport 要加 s）。",
      quick_checks: [
        {
          question:
            '为什么能说“very fast”和“much faster”，却绝对不能说“very faster”？',
          answer:
            '因为原级和比较级各有专属修饰词：very / so / quite / too 只修饰原级；修饰比较级表示程度差距（“快得多 / 快一点”），必须换用 much / even / far / a little / a bit。',
        },
        {
          question:
            '“The harder you practice, the ___ (few / less) mistakes you will make.”空格该填 fewer 还是 less？为什么？',
          answer:
            '填 fewer。“The + 比较级…, the + 比较级…”表示“越……就越……”；后面被修饰的 mistakes（错误）是可数名词复数，所以要用 few 的比较级 fewer，不能用修饰不可数名词的 less。',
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
      'There be 句型按就近原则选 is 还是 are，以及在 many/few 与 much/little 之间选数量词，都必须先准确判断名词的可数性与单复数',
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
      status: 'blind_solved',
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
      '选择正确的一项：Look! There ______ a dictionary and three storybooks on Miss Wang’s desk, and there ______ some hot tea in her cup.',
    options: [
      {
        key: 'A',
        label: 'are; is',
        misconception:
          '误把“一本词典 + 三本故事书”加总按复数选了 are；There be 遵循“就近原则”，第一空紧挨着单数 a dictionary，必须用 is。',
      },
      { key: 'B', label: 'is; is' },
      {
        key: 'C',
        label: 'has; is',
        misconception:
          '典型的中式英语错误：There be 存现句在任何情况下都不能把系动词 be 换成实义动词 have / has，英语中没有 There has 的说法。',
      },
      {
        key: 'D',
        label: 'is; are',
        misconception:
          '第二空后面的 tea（茶水）是不可数名词，不可数名词在 There be 句型中一律搭配单数系动词 is，不能看到 some 就误填 are。',
      },
    ],
    correct_option: 'B',
    solving_tip:
      '先做一步排查——看到句首的 There 先划掉带 has 的选项；再戴上“近视眼镜”，每一空只盯紧空格后面紧挨着的第一个名词定单复数！',
    explanation:
      '① 先理解句意：“看！王老师的书桌上有一本词典和三本故事书，她的杯子里还有一些热茶。”两半句都表示某处存在某物，使用 There be 句型（先排除混入 has 的 C 项）。\n' +
      '② 分析第一空（并列主语就近原则）：空格后并列了“a dictionary”和“three storybooks”，There be 的谓语动词只与紧挨着它的第一个主语保持一致；a dictionary 是单数可数名词，因此第一空填 is（排除 A 项）。\n' +
      '③ 分析第二空（不可数名词存现）：虽然前面有 some（一些），但核心主语 hot tea（热茶）是不可数名词，不可数名词作主语时系动词一律用单数 is（排除 D 项）。\n' +
      '④ 连读核对：“There is a dictionary and three storybooks..., and there is some hot tea...”，故选 B。',
    pitfall_summary:
      '两大高频失分陷阱：一是把数学加法带进英语，觉得“1 本词典 + 3 本故事书 = 4 本书”而错选 are；二是看到第二空有 some（一些）就条件反射以为是复数选了 are，忽略了 some 后面跟的是不可数的 tea。',
    core_understanding:
      '吃透 There be 主谓一致的两条规则：① 并列主语看“第一顺位”（近视眼原则），谁离 be 动词最近就听谁的；② some / a lot of 本身不决定单复数，真正拍板的是它们后面的核心名词（some books 配 are，some tea 配 is）。',
    extension_tip:
      '家长追问：“如果把第一句桌上的物品顺序反过来，说成‘有三本故事书和一本词典’，There 后面该填 is 还是 are？”——答案：填 are（There are three storybooks and a dictionary，此时紧挨着的第一个词变成了复数 three storybooks）。',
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
      '根据语境，从 a few / few / a little / little 中选出最恰当的一项填入空格：Hurry up! There is ______ time left before the school bus leaves, or we will miss it.',
    accepted_answers: ['little'],
    case_sensitive: false,
    placeholder: '输入 few / a few / little / a little 之一',
    misconception_hint:
      '分两步筛查：① time（时间）可不可数？先确定 little 家族还是 few 家族；② 句首催促“Hurry up!（快点！）”说明时间“还有一点”还是“几乎没剩多少了”？',
    solving_tip:
      '用“两刀切法”精准确定：第一刀看空格后的名词 time 可不可数，砍掉另一半赛道；第二刀读“Hurry up!... or we will miss it”是宽慰还是催命，定要不要带 a！',
    explanation:
      '① 先理解句意：“快点儿！校车出发前几乎没剩多少时间了，否则我们就要错过了。”\n' +
      '② 第一步过“可数筛子”：空格修饰的名词 time 作“时间”讲时是不可数名词（前面的系动词 is 也给出了单数提示），因此只能在修饰不可数名词的 a little 与 little 中选择，排除修饰可数复数的 a few 和 few。\n' +
      '③ 第二步判“肯否定语气”：句首感叹“Hurry up!（快点！）”加上句尾警告“or we will miss it（否则会错过校车）”，说明剩下的时间极少、“几乎没有”，属于否定语气；按口诀“有 a 就有，无 a 几乎无”，必须选用不带 a 的 little。\n' +
      '④ 代入验算：“There is little time left...”，语义紧迫自然，故填 little。',
    pitfall_summary:
      '孩子最容易只看中文感觉“只剩一点点时间了”，顺手填了带 a 的 a little；殊不知英语里单纯写 a little time 偏向积极肯定的“好在还有点时间”，一旦遇到 Hurry up! 催促赶车且前面没有 only，必须用表否定的 little！',
    core_understanding:
      '攻克 few / a few / little / a little 四胞胎的坐标轴：① 横轴看名词——可数复数归 few 组，不可数归 little 组；② 纵轴看态度——多了一个字母 a，态度就从“几乎为零（愁）”变成“总算有一些（喜）”（特例：前面若紧跟 only，则固定搭配带 a 的 only a little / only a few）。',
    extension_tip:
      '家长追问：“如果妈妈笑着说‘别急，校车出发前我们还有一点时间吃块饼干’，把 Hurry up 换成 Take your time，这空该改填什么？”——答案：改填 a little（语境变成肯定宽慰“还有一点时间”，有 a 就有）。',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'uncountable noun time + urgent negative context (Hurry up!... or we will miss it) → negative uncountable quantifier little',
    },
    verify: V,
  },
  {
    id: 'q.eng.there-be-quantifiers.3',
    topic_id: 'eng.there-be-quantifiers',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '选择正确的一项：— How ______ milk ______ there in the carton?  — Only ______; let’s buy two more cartons at the supermarket.',
    options: [
      {
        key: 'A',
        label: 'many; is; a little',
        misconception:
          'milk（牛奶）是不可数名词，对不可数名词的数量提问必须用 How much，不能用修饰可数名词复数的 How many。',
      },
      {
        key: 'B',
        label: 'much; are; little',
        misconception:
          'milk 是不可数名词，There be 一般疑问句中的系动词必须用单数 is（is there），不能用 are；且 only 后面必须接带 a 的 only a little。',
      },
      { key: 'C', label: 'much; is; a little' },
      {
        key: 'D',
        label: 'much; is; a few',
        misconception:
          '答句省略了上文的不可数名词 milk（完整表达为 Only a little milk），a few 只能指代可数名词复数，不能指代牛奶。',
      },
    ],
    correct_option: 'C',
    solving_tip:
      '三空全部围绕主角名词 milk（牛奶，不可数）转：① 不可数用 How much 问；② 不可数配单数 is there；③ 答句注意句首的关键词 Only 只能和“带 a”的词做朋友！',
    explanation:
      '① 先梳理对话句意：“——纸盒里有多少牛奶？——只有一点儿了；咱们去超市再买两盒吧。”\n' +
      '② 破译前两空：被提问的核心名词是 milk（牛奶，液体不可数名词），提问不可数名词的量固定用“How much + 不可数名词 + is there…?”，因此第一空填 much（排除 A），第二空填单数系动词 is（排除 B）。\n' +
      '③ 破译第三空：答句指代的是上文不可数的 milk，先排除修饰可数复数的 a few（排除 D）；同时注意句首有副词 Only（仅仅、只有），英语固定搭配“only a little（只有一点儿）”和“only a few（只有几个）”——only 后面不能直接接光杆的 little/few。\n' +
      '④ 综合三空得出“much; is; a little”，故选 C。',
    pitfall_summary:
      '两个易错细节：一是看到句末提到了复数“two more cartons（再买两盒）”就受干扰把第三空选成了 a few（其实问句问的是 milk 而不是 cartons）；二是看到要去买牛奶觉得不够喝，忽略了前面的 Only 而想选不带 a 的 little。',
    core_understanding:
      '记住两条实用搭配规则：① 问答一致性——问句问 How much milk，简略答句省略的就仍是不可数名词 milk，必须用不可数代词/数量词 a little 承接；② 修饰词绑定——only / just 后面永远接带 a 的“only a little / only a few”，而 very 后面若接否定数量词则说“very little / very few”。',
    extension_tip:
      '家长追问：“如果把问句改成问可数复数‘纸盒：How ______ cartons of milk ______ there in the fridge?’，前两空分别怎么变？”——答案：变成 How many cartons of milk are there…?（核心词换成了复数量词 cartons，立刻切换为 How many + are there）。',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'uncountable milk takes How much + singular existential is there; elliptical reply with Only requires uncountable positive quantifier a little (only a little)',
    },
    verify: V,
  },
  {
    id: 'q.eng.there-be-quantifiers.4',
    topic_id: 'eng.there-be-quantifiers',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【病句辨析】判断句子是否正确：“Are there any bread and eggs on the kitchen table for breakfast?”',
    correct_boolean: false,
    misconception_hint:
      '在 There be 的一般疑问句里，“就近原则”依然生效！看看紧挨着 there（和 any）后面的第一个食物名词是 bread 还是 eggs？',
    solving_tip:
      '遇到“Is/Are there...”一般疑问句，先把句首的 be 动词放回 there 后面还原成陈述句，再看紧贴着它的第一个名词到底可不可数！',
    explanation:
      '① 先理解句意：“厨房餐桌上有早餐吃的面包和鸡蛋吗？”一般疑问句把 some 换成 any 的用法本身是对的。\n' +
      '② 还原核查“就近原则”：There be 句型哪怕变成一般疑问句（Is/Are there...），be 动词的单复数依然严格由紧跟在 there 后面的第一个主语决定。\n' +
      '③ 定位第一顺位名词：紧挨着 there any 的第一个名词是 bread（面包），bread 在英语中是不可数名词！尽管后面还有 and eggs（复数），按就近原则句首必须用单数 Is there，正确句子应为“Is there any bread and eggs on the kitchen table for breakfast?”。\n' +
      '④ 原句误用了复数 Are there，故判断为错误（false）。',
    pitfall_summary:
      '陈述句里孩子还能记得就近原则，一旦变成一般疑问句“Are there any...?”，be 动词跑到了句首，再加上眼睛同时扫到了末尾带 -s 的 eggs，就极易被蒙骗过去判成正确！',
    core_understanding:
      'There be“就近原则”贯穿所有句式与时态：陈述句（There is some bread and eggs）、否定句（There isn’t any bread and eggs）、一般疑问句（Is there any bread and eggs?）以及过去时（Was there any bread and eggs?），永远只认排第一位的名词当“队长”！',
    extension_tip:
      '家长追问：“如果不改句首的 Are there，只调整食物顺序把这句话改对，该怎么调？”——答案：把复数 eggs 调到前面当“第一队长”：Are there any eggs and bread on the kitchen table for breakfast?',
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
          'There isn’t 是明确的否定句，否定句中表示“没有任何水”必须把肯定句里的 some 改为 any（There isn’t any water 或 There is no water）。',
      },
      {
        key: 'C',
        label: 'Don’t worry! I still have a little coins in my pocket for the bus.',
        misconception:
          'coins（硬币）带了复数词尾 -s，是可数名词复数；表达“还有几枚硬币”必须用 a few coins，不能用修饰不可数名词的 a little。',
      },
      {
        key: 'D',
        label: 'My uncle has a small farm, and there are a few sheep on it.',
      },
    ],
    correct_options: ['A', 'D'],
    misconception_hint:
      '逐项过四道关：① 并列主语第一个词是复数还是单数？② 否定句里能留 some 吗？③ coins 可不可数？④ sheep 单复数同形吗，“人拥有”和“某处存在”分清了吗？',
    solving_tip:
      '每句抓一个核心检查点：A 查“就近原则第一词”，B 查“否定句的 some/any”，C 查“a little 后面的名词词尾”，D 查“has 与 there are 的分工 + sheep 的单复数”！',
    explanation:
      '① 检查 A 项：紧挨着 There be 的第一个名词是复数 three armchairs（三把扶手椅），按就近原则用复数 There are，后面跟 and a round table 完全正确！\n' +
      '② 检查 B 项：句中 isn’t 表示否定，普通否定句中应将 some 变为 any（There isn’t any water in the kettle），故 B 错。\n' +
      '③ 检查 C 项：money（钱）虽不可数，但 coins（硬币）是可以一枚一枚数的可数名词复数，前面不能用 a little，应改为 a few coins，故 C 错。\n' +
      '④ 检查 D 项：前半句“我叔叔拥有一个小农场”是人拥有某物，用三单 has；后半句“农场上有几只绵羊”是某处存在某物，用 there are，且 sheep 单复数同形，a few sheep + are 严丝合缝！综上正确选项为 A、D。',
    pitfall_summary:
      'C 项和 D 项是极其经典的双向迷惑陷阱：C 项里孩子脑子里想着“钱（money）不可数”就放过了 a little coins；D 项里孩子看见 sheep 末尾没有 -s，误以为是单数或不可数名词而漏选了 D！',
    core_understanding:
      '跨知识点联防记忆：① 区分“上位不可数概念 vs 下位可数个体”——money 不可数（a little money），但 coin / dollar / yuan(张/枚) 中 coin 是标准可数复数（a few coins）；homework 不可数（much homework），但 exercise(练习题) 可数（many exercises）；② sheep / deer 单复数同形，配 a few 时谓语照样用复数 are！',
    extension_tip:
      '家长追问：“把 C 项里的 coins 换成 money，‘口袋里还有一点坐公交的钱’怎么说就对了？”——答案：I still have a little money in my pocket for the bus.（money 不可数，正好配 a little！）。',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'A (plural first conjunct three armchairs → There are) and D (person owns → has; farm exists + irregular plural sheep → there are a few sheep) are correct; B misuses some in negative; C misuses a little with plural coins',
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
      '分两步确定：① 句中有 any 且后半句说“妈妈要去超市买”，说明冰箱里是“有”还是“没有”？② 紧挨着空格后面排第一位的食物是复数 strawberries 还是不可数的 milk？',
    solving_tip:
      '先看信号词 any 和后半句“去超市”确定否定形式（淘汰 is / are）；再用 There be“近视眼就近原则”只盯紧挨空格后的第一个名词定单复数！',
    explanation:
      '① 先理解句意：“现在冰箱里没有任何草莓或牛奶了，所以妈妈准备去超市采购。”\n' +
      '② 第一步判肯定还是否定：空格后出现了用于否定句/疑问句的限定词 any，且后半句“so Mum is going to the supermarket”说明冰箱里已经没有存货，必须选用否定形式（排除肯定的 is 和 are）。\n' +
      '③ 第二步用“就近原则”定单复数：虽然 or 后面跟着不可数名词 milk（牛奶），但紧挨着 There be 的第一个名词是复数可数名词 strawberries（草莓）！按就近原则，系动词只与排在第一位的 strawberries 保持一致，故填复数否定 aren’t（写完整形式 are not 亦正确）。\n' +
      '④ 代入通读：“There aren’t any strawberries or milk in the fridge now...”，否定信号与就近主谓一致严丝合缝。',
    pitfall_summary:
      '两大典型失分陷阱：一是漏看句中的 any 和后半句去超市的因果提示，顺手填了肯定形式 are；二是眼睛扫到后面的不可数名词 milk，误以为“草莓或牛奶”按最后一个词算单数而错填成 isn’t。',
    core_understanding:
      '把 There be 的“否定结构”与“就近原则”合体攻克：① 普通否定句中“There isn’t / aren’t + any + 名词”等价于“There is / are + no + 名词”；② 无论并列连词是 and 还是否定句里的 or（在否定句中表示“既没有……也没有……”），There be 永远只看离它最近的第一个名词拍板单复数！',
    extension_tip:
      '家长追问：“如果把冰箱里两样食物的顺序调换一下，说成‘There ______ any milk or strawberries in the fridge now’，空格该改填什么？”——答案：改填单数否定 isn’t！因为此时紧贴着空格的第一队长变成了不可数名词 milk。',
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
      '按“存现否定开头 → 数量词 + 不可数名词 → 先地点、后时间”的顺序拼装；不要像中文那样把“今天”或“在冰箱里”塞到 There isn’t 和牛奶中间！',
    solving_tip:
      '三步拼火车：车头是首字母大写的否定存现结构 There isn’t；车厢是“多少（much）+ 什么东西（fresh milk）”；车尾按英语习惯“先地点（冰箱里）、后时间（今天）”收尾！',
    explanation:
      '① 第一步安放存现车头：表达“某处没有……”，大写开头的否定存现结构 t1“There isn’t”排在最前面。\n' +
      '② 第二步组合核心主语（数量词 + 名词）：milk（牛奶）是不可数名词，否定句中“没有多少新鲜牛奶”用数量词 t2“much”修饰名词短语 t3“fresh milk”，紧跟在 isn’t 后面构成“There isn’t much fresh milk”（t1 → t2 → t3）。\n' +
      '③ 第三步排句末地点与时间状语：中文习惯先说“今天冰箱里”，而英语句尾同时出现地点 t4“in the fridge”和时间 t5“today.”时，遵循“先地点、后时间”规则（且 t5 自带句末句号），故 t4 → t5。\n' +
      '④ 通读验算：“There isn’t much fresh milk in the fridge today.”（t1 → t2 → t3 → t4 → t5），自然地道。',
    pitfall_summary:
      '最常见的语序错误是受中文“今天冰箱里没有……”影响，把地点 in the fridge 塞到 There isn’t 后面（排成 There isn’t in the fridge much fresh milk），或者把数量词 much 放到了 fresh milk 后面。',
    core_understanding:
      '牢记 There be 句型的标准语序骨架：“There + be（/ isn’t / aren’t）+ 数量限定词 + 核心名词 + 地点状语 + 时间状语”。不管是肯定句、否定句还是疑问句，“数量词 + 核心名词”这组搭档永远紧贴在 There be 后面，绝不让地点短语插队！',
    extension_tip:
      '家长追问：“如果把这句改成‘今天篮子里没有多少新鲜西红柿了（fresh tomatoes）’，There isn’t much 要改成哪三个词？”——答案：改成 There aren’t many（tomatoes 是可数名词复数，isn’t 变 aren’t，much 同步变 many）。',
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
      '将左侧 4 个语境句子与右侧唯一恰当的数量词配对，注意同时核查“名词可数性”与“肯定/否定语气”（右侧有 1 个语法错误干扰项）：',
    left_items: [
      {
        id: 'l1',
        label:
          'Leo just moved to this new town last week, so he knows ______ people here and often feels lonely.',
      },
      {
        id: 'l2',
        label:
          'Good! There are still ______ eggs in the kitchen—just enough to cook egg noodles for lunch.',
      },
      {
        id: 'l3',
        label:
          'Could you add ______ honey to my warm lemon water? Not too much, just one small spoon.',
      },
      {
        id: 'l4',
        label:
          'There was ______ rain all spring, so the river nearly dried up and the farmers were worried.',
      },
    ],
    right_options: [
      { id: 'r1', label: 'a little' },
      { id: 'r2', label: 'little' },
      { id: 'r3', label: 'a lot' },
      { id: 'r4', label: 'few' },
      { id: 'r5', label: 'a few' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r4' },
      { left_id: 'l2', right_id: 'r5' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r2' },
    ],
    misconception_hint:
      '先给每句空格后的名词（people / eggs / honey / rain）贴上“可数复数”或“不可数”标签，再按句意是“有几个/有一点（喜）”还是“几乎没有（忧）”精准对位；注意不带 of 的 a lot 绝不能直接修饰名词！',
    solving_tip:
      '画个“2×2 田字格”秒解：先找可数复数句（l1 的 people、l2 的 eggs）分给 few / a few；再找不可数句（l3 的 honey、l4 的 rain）分给 a little / little；干扰项 a lot 缺了 of 直接淘汰！',
    explanation:
      '① l1 配 few（r4）：people（人们）是集体复数可数名词；句中“上周刚搬来”且“经常感到孤单（often feels lonely）”说明他在此地“几乎不认识什么人”，表否定意义，故配不带 a 的 few。\n' +
      '② l2 配 a few（r5）：eggs（鸡蛋）是可数名词复数；句首“Good!”加上“刚好够做午饭的鸡蛋面（just enough）”表积极肯定“还有几个鸡蛋”，故配带 a 的 a few。\n' +
      '③ l3 配 a little（r1）：honey（蜂蜜）是液体/物质类不可数名词；请求“往温柠檬水里加一点儿蜂蜜，就一小勺”表肯定数量，故配带 a 的 a little。\n' +
      '④ l4 配 little（r2）：rain 作名词“雨水”讲不可数（前面也是单数 was）；“河水差点干涸、农民很发愁”说明整个春天“几乎没下雨”，表否定意义，故配不带 a 的 little。（干扰项 r3 a lot 是副词短语，缺少介词 of 绝不能直接放在名词前。）',
    pitfall_summary:
      '两处常见失误：一是第 1 句看到 people 末尾没有字母 -s，误当成不可数名词去连 little（其实 people 本身就是复数可数名词，“一个人”说 a person，“几个人”说 a few people）；二是误以为干扰项 a lot 可以直接修饰名词。',
    core_understanding:
      '这张配对题完整覆盖了“数量四象限”与两大高频陷阱：① people / police / cattle 天生是复数可数名词（不加 -s 也是复数，配 many / few / a few）；② a lot of + 名词（许多……，形容词性限定词组）vs 动词 + a lot（非常/很多，副词短语，如 Thanks a lot / learned a lot），少一个 of 词性全变！',
    extension_tip:
      '家长追问：“‘我从这本书中学到了很多知识’：如果句末有不可数名词 knowledge，说 learned a lot knowledge 对吗？该怎么改？”——答案：不对！后面有名词必须带 of，说 learned a lot of knowledge（如果去掉末尾的 knowledge，直接说 I learned a lot from this book 就对了）。',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '2x2 quantifier matrix: l1 (plural people + lonely negative) → few (r4); l2 (plural eggs + Good/enough positive) → a few (r5); l3 (uncountable honey + one spoon positive) → a little (r1); l4 (uncountable rain + dried up negative) → little (r2); bare a lot (r3) cannot precede nouns without of',
    },
    verify: V,
  },
  {
    id: 'q.eng.there-be-quantifiers.9',
    topic_id: 'eng.there-be-quantifiers',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '小宇在把“餐桌上没有热牛奶，但有一片面包和三颗草莓”译成英文时，写下了以下 4 步推导。请找出他**最早出错**的那一步，并选出正确的修改方案：',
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
          'There be 句型的核心谓语是系动词 be，变否定直接在 is 后加 not（isn’t），绝不能混入助动词 doesn’t 和实义动词 have。',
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
          '表示“某处存在某物”永远用 There be，不能受中文“有”字影响把系动词 is 偷换成实义动词 has 拼出中式英语 there has。',
      },
      {
        key: 'D',
        label:
          '保留第 3 步的 there are，同时给不可数名词 bread 加上 -s 写成 breads 以匹配复数谓语',
        misconception:
          'bread 是不可数名词，词尾永远不能加 -s；且前面明确是单数量词 a piece of（一片），系动词必须顺应它改为单数 is。',
      },
    ],
    correct_option: 'B',
    misconception_hint:
      'There be 后面连接并列主语时，到底是把所有物品“加起来求和”选 are，还是只看紧挨着的第一个短语（a piece of bread vs two pieces of bread）？',
    solving_tip:
      '逐检每步语法规则：第 1 步禁 have 正确，第 2 步否定用 isn’t any + 不可数名词正确；重点盯第 3 步里“合起来一共四样食物所以用 are”这条理由违背了哪条规则！',
    explanation:
      '① 核查第 1、2 步（均正确）：某地存现用 There be 不用 have/has；不可数名词 hot milk 的否定存现用单数“There isn’t any hot milk on the table,”完全规范。\n' +
      '② 定位最早错步——第 3 步（s3）：There be 连接并列主语“a piece of bread and three strawberries”时，严禁把两项数量相加！按“就近原则”只看紧贴着 be 动词的第一项“a piece of bread”；其中量词 piece 是单数（a piece），因此系动词必须用单数 there is，不能用 there are。\n' +
      '③ 核查第 4 步与整句修正：第 4 步量词与辅音 + y 变 ies 拼写无误；按 B 项修正第 3 步后，完整正确句为“There isn’t any hot milk on the table, but there is a piece of bread and three strawberries.”。',
    pitfall_summary:
      '当 There be 后面遇到“量词 + of + 不可数名词”（如 a piece of bread / two glasses of juice）时，孩子容易糊涂该看谁定单复数——记住：带量词时就看**量词**本身是单数（a piece → is）还是复数（two pieces → are）！',
    core_understanding:
      '打通“量词短语 + There be 就近原则”的进阶组合拳：① 不带量词的不可数名词直接配单数（There is some bread...）；② 带量词的不可数名词听量词指挥——单数量词配 is（There is a cup of tea and two cakes），复数量词配 are（There are two cups of tea and a cake）！',
    extension_tip:
      '家长追问：“如果餐桌上放的是‘两片面包和一颗草莓（two pieces of bread and a strawberry）’，but there ______ 后面该填 is 还是 are？”——答案：填 are！因为紧挨着的第一项变成了复数量词短语 two pieces of bread。',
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
          'very 只能修饰形容词或副词原级（如 very well），绝对不能用来修饰比较级 better；表达“好得多”必须换用 much / far / even。',
      },
      {
        key: 'C',
        label: 'more better',
        misconception:
          '双重比较级错误：better 本身就已经是 good / well 的不规则比较级，前面绝不能再重复添加 more。',
      },
      {
        key: 'D',
        label: 'much well',
        misconception:
          '句末有明确的两者比较标志 than before（比以前），且前面有比较级专属修饰语 much，不能保留副词原级 well，必须变为比较级 better。',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '三步确定：① 看动作 plays table tennis 选副词 well 作底板；② 看标志词 than before 变不规则比较级 better；③ 检查比较级前面的修饰语严禁用 very 或 more！',
    explanation:
      '① 先理解句意：“跟着教练训练两个月后，凯文乒乓球打得比以前好多了。”\n' +
      '② 第一步定底板与比较等级：空格修饰实义动作“打乒乓球（plays table tennis）”，底板是副词 well；句末“than before（比以前）”是明确的两者比较信号，well 的不规则比较级是 better（瞬间排除保留原级的 D 项和叠床架屋造出双重比较 more better 的 C 项）。\n' +
      '③ 第二步筛比较级修饰语：要表达“好得多”，英语规定原级修饰词 very 不能修饰比较级（排除 B 项 very better），必须选用比较级程度修饰语 much（或 far / even / a lot）。\n' +
      '④ 连读核对：“plays table tennis much better than before”，结构地道严谨，故选 A。',
    pitfall_summary:
      '初中比较级单选里阵亡率最高的两大“顺嘴错”全在这道题里：一是中文说“非常好 = very good/well”，一遇到“非常好得多/更好”就顺手选 very better；二是忘了 better 自带比较级身份，又在前面套一层 more 写成 more better！',
    core_understanding:
      '记牢比较级“两禁一准”口诀：① 禁用双重比较（不写 more better / more worse / more taller）；② 禁用原级副词修饰比较级（不写 very / so / quite / too + 比较级）；③ 准用五大比较级程度助手——much / even / far / a lot（……得多）和 a little / a bit（……一点儿）。',
    extension_tip:
      '家长追问：“如果想表达‘凯文今天身体感觉比昨天糟糕得多’，feel ______ than yesterday 该怎么说？”——答案：feels much worse than yesterday（bad / ill / badly 的比较级都是不规则的 worse，前面同样配 much，绝不说 very worse 或 more worse）。',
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
      '句中有比较级修饰词 much、并列比较级 healthier 和标志词 than，确定比较级后要检查 thin 的末尾三个字母属不属于“辅+元+辅”重读闭音节！',
    solving_tip:
      '先看系动词 looks + much ... and healthier than 确定形容词比较级；再默念重读闭音节“大热天瘦湿胖红悲（big/hot/thin/wet/fat/red/sad）”双写名单！',
    explanation:
      '① 先理解句意：“我哥哥每天傍晚锻炼，所以他看起来比去年瘦多了、也健康多了。”\n' +
      '② 确定词性与等级：looks（看起来）是感官系动词，后接形容词作表语；句中既有比较级修饰语 much、并列形容词比较级 healthier，又有明确比较标志 than he did last year，因此括号内的 thin 必须变为比较级。\n' +
      '③ 检查重读闭音节双写规则：thin 是单音节词，末尾三个字母 h-i-n 构成“辅音字母 + 单个短元音字母 + 单个辅音字母”的重读闭音节，变比较级必须先双写尾辅音字母 n，再加 -er，拼写为 thinner。\n' +
      '④ 自检拼写：t-h-i-n-n-e-r（不是 thiner，也不是双音节词不用的 more thin），代入句中与 healthier 并列完全协调。',
    pitfall_summary:
      '填空题与书面表达里最冤枉的扣分就是“知道要用比较级，却漏双写 n 写成 thiner”！与它同病相怜的高频漏双写词还有 hotter（热）、bigger（大）、wetter（湿）、fatter（胖）、sadder（伤心）。',
    core_understanding:
      '一口气背熟初中七大必双写形容词比较级/最高级口诀——“大（bigger/biggest）热（hotter/hottest）天，瘦（thinner/thinnest）胖（fatter/fattest）湿（wetter/wettest）红（redder/reddest）悲（sadder/saddest）”。注意 new / slow / cheap 末尾虽然看着像辅音，但 ew / ow 是字母组合、ea 是双元音字母，都不双写（newer / slower / cheaper）！',
    extension_tip:
      '家长追问：“那 cheap（便宜的）和 wet（潮湿的）变比较级，哪个要双写尾字母，哪个直接加 -er？”——答案：wet 是单个元音字母 e 的重读闭音节，必须双写 t 变 wetter；cheap 中间是 ea 两个元音字母，不双写，直接加 -er 变 cheaper！',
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
          'spoke 是实义动作动词，必须由副词 fluently 修饰而不能用形容词 fluent；而且比较级前无论如何都不能用 very 修饰。',
      },
      {
        key: 'B',
        label:
          '删掉第 3 步的 very，并在 fluently 词尾再加 -er 写成 more fluentlier 来加深比较程度',
        misconception:
          '以 -ly 结尾的派生副词比较级只能前加 more，英语中不存在 fluentlier，更不能既加 more 又加 -er 造成双重比较级错误。',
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
          'too（太……）与 very、so 一样都只能修饰形容词或副词原级（如 too fluently），不能修饰比较级 more fluently。',
      },
    ],
    correct_option: 'C',
    misconception_hint:
      '逐一核查：① 修饰 spoke 用副词 fluently 对不对？② 多音节副词变比较级加 more 对不对？③ 比较级 more fluently 前面能站 very 吗？',
    solving_tip:
      '沿着“选词性底板 → 变比较级 → 加修饰语 → 排状语”四步流水线排查：前两步“实义动词配副词 + 多音节加 more”都非常扎实，重点盯紧第 3 步加进来的程度词 very！',
    explanation:
      '① 核查第 1、2 步（均正确）：spoke 是实义动作，选方式副词 fluently 作底板完全正确；以 -ly 结尾的多音节副词（注意区分双音节形容词转来的 early → earlier 特例）变比较级一律在前面加 more，写作 more fluently than Tom 无误。\n' +
      '② 定位最早错步——第 3 步（s3）：more fluently 已经是比较级结构，英语严禁用原级程度副词 very / so / too 去修饰比较级！表达“流利得多”必须将 very 替换为比较级专属修饰语 much、far 或 even。\n' +
      '③ 核查第 4 步与整句验算：句末场合时间状语位置恰当；按 C 项修正第 3 步后，整句为“Lily spoke much more fluently than Tom in yesterday’s English speech contest.”。',
    pitfall_summary:
      '在单音节比较级（如 very taller）里孩子还比较警觉能看出错误，可一旦换成“more + 多音节副词（more fluently / more carefully）”，很多孩子把 very more 连读觉得挺顺口，就漏判了第 3 步的错误！',
    core_understanding:
      '多音节形容词和“-ly 方式副词”的比较级与修饰公式完全统一：“（much / even / far / a little）+ more + 原词 + than…”。尤其留意一个高频例外：early（早）本身就是原词而非“形容词 + ly”，它的比较级要改 y 为 i 加 -er 写成 earlier（much earlier），不写 more early！',
    extension_tip:
      '家长追问：“如果把句子改成‘莉莉到赛场比汤姆早得多’，arrived ______ than Tom 怎么说？能说 more early 吗？”——答案：不能说 more early！early 要变 y 为 i 加 -er，说 arrived much earlier than Tom。',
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
      '选择正确的一项：The Yangtze River is one of ______ in the world, and millions of people live along it.',
    options: [
      {
        key: 'A',
        label: 'the longest river',
        misconception:
          '“one of the + 最高级”表示“最……的群体当中的一个”，必须从多条长河里选其中一条，末尾的可数名词 river 漏加了复数 -s。',
      },
      {
        key: 'B',
        label: 'the longer rivers',
        misconception:
          '句中有三者以上的全球范围 in the world 且用于 one of the… 结构中，必须使用最高级 longest，不能用比较级 longer。',
      },
      {
        key: 'C',
        label: 'longest rivers',
        misconception:
          '形容词最高级 longest 前面没有物主代词或名词所有格占位，必须加上定冠词 the，不能省掉 the。',
      },
      { key: 'D', label: 'the longest rivers' },
    ],
    correct_option: 'D',
    solving_tip:
      '看到“one of...”立刻掏出三把尺子逐项卡位：第一把尺查有没有定冠词 the；第二把尺查是不是最高级 -est；第三把尺查末尾名词有没有加复数 -s！',
    explanation:
      '① 先理解句意：“长江是世界上最长的河流之一，数以百万计的人们沿江生活。”\n' +
      '② 确定常用句式公式：表达“最……的……之一”，英语固定结构为“one of + the + 形容词最高级 + 可数名词复数”，三要素缺一不可。\n' +
      '③ 逐项用三要素筛查：句末范围“in the world（在世界上）”对应最高级 longest（排除用比较级 longer 的 B 项）；形容词最高级前需带定冠词 the（排除漏了 the 的 C 项）；既然是“其中之一”，母集合必须是多条河流，名词 river 必须变为复数 rivers（排除用了单数 river 的 A 项）。\n' +
      '④ 三关全过的只有 D 项“the longest rivers”，故选 D。',
    pitfall_summary:
      '主语“The Yangtze River（长江）”是单数一条河，很多孩子眼睛受主语单数暗示，选到 A 项“one of the longest river”就停笔了——想一想：“一条最长的河里的其中一条”逻辑根本讲不通，必须是“几条最长的河（rivers）当中的一条（one）”！',
    core_understanding:
      '把“one of the + 最高级 + 复数名词”再往前推一步连接九年级主谓一致与序数词：① 若此结构整体作句子主语（One of the longest rivers in the world is...），谓语动词看开头的 One 用单数 is；② 若想精准说长江是“世界第三长河”（唯一一条，不再是其中之一），则说“the third longest river”（序数词 + 最高级 + 单数名词）！',
    extension_tip:
      '家长追问：“黄河是中国的‘第二长河’，该说 one of the second longest rivers 还是 the second longest river in China？”——答案：说 the second longest river in China（加上序数词 second 指明确的“第二名那一条”，前面不用 one of，末尾 river 用单数！）。',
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
      '分三处仔细体检：① “The + 比较级…, the + 比较级…”结构搭对了吗？② 前半句修饰动作 check 该用 more careful 还是 more carefully？③ 后半句 mistakes 可不可数，该配 fewer 还是 less？',
    solving_tip:
      '遇到“The + 比较级…, the + 比较级…”句型，把被提到句首的比较级暂时放回各自动词或名词旁边，检查词性（副词 vs 形容词）和可数性（fewer vs less）是否严丝合缝！',
    explanation:
      '① 先理解句意：“你检查试卷越仔细，你犯的错误就会越少。”全句采用经典的双比较级句式“The + 比较级 + 主语 + 谓语, the + 比较级 + 主语 + 谓语”（越……，就越……），且前半句用一般现在时 check、后半句用将来时 will make 也符合“主将从现”规律。\n' +
      '② 核查前半句词性：把比较级还原到谓语后面即“you check your test paper more carefully”——修饰实义动作 check（检查）必须用多音节副词比较级 more carefully（不能用形容词 more careful），前半句完全正确！\n' +
      '③ 核查后半句可数性：后半句紧跟的名词 mistakes（错误）是可数名词复数，表示“更少的错误”必须使用 few 的比较级 fewer（不能误用修饰不可数名词的 less），后半句“the fewer mistakes you will make”同样完全正确！\n' +
      '④ 三处细节零瑕疵，故判断为正确（true）。',
    pitfall_summary:
      '这是一道专门检验孩子基本功够不够硬的“真对题”：平时做惯了找错题的孩子，一看到长句就总想挑毛病，很容易误以为该用 The more careful（混淆形副）或 the less mistakes（混淆可数不可数比较级）而误判为 false！',
    core_understanding:
      '攻克“The + 比较级…, the + 比较级…”的两大内核：① 还原定位法——前半句若是系动词就配形容词比较级（The busier he is...），若是实义动词就配副词比较级（The harder he works... / The more carefully you check...）；② 区分“更少”双胞胎——fewer + 可数名词复数（fewer mistakes / fewer cars）vs less + 不可数名词（less time / less pollution）！',
    extension_tip:
      '家长追问：“如果后半句改成‘浪费的时间就越少（waste time）’，the ______ time you will waste 该填 fewer 还是 less？”——答案：填 less！因为 time（时间）是不可数名词，little 的比较级是 less。',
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
          'as…as 中间虽然必须放原级，但此处修饰的是实义动词短语 listens to（听讲），必须用副词原级 carefully（as carefully as），不能用形容词 careful。',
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
          '双重比较级错误：cheap 是单音节形容词，比较级直接加 -er 变为 cheaper，前面绝对不能再叠加 more。',
      },
    ],
    correct_options: ['B', 'C'],
    misconception_hint:
      '逐项过筛：① as…as 中间修饰动作 listens 用形容词还是副词？② bad 的不规则比较级和修饰词 even 配对了吗？③ “越来越长”单音节怎么叠？④ cheap 变比较级能既加 more 又加 -er 吗？',
    solving_tip:
      '按四大高频句式逐一验明正身：A 验“as + 原级 + as 的词性底板”，B 验“even + 不规则比较级”，C 验“比较级 + and + 比较级”，D 验“有没有双重比较”！',
    explanation:
      '① 检查 A 项：as…as 结构要求中间使用原级没错，但句子主干是“Tina listens to the teacher（蒂娜听老师讲课）”，修饰动作 listens 必须用副词原级 carefully，写成形容词 careful 错误，故排除 A。\n' +
      '② 检查 B 项：got（变得）在此是变化系动词，后接形容词作表语；牙痛“变得甚至更严重了”，bad 的不规则比较级是 worse，且前面用比较级修饰语 even（甚至更……）修饰完全地道，故 B 正确！\n' +
      '③ 检查 C 项：表达“越来越……”，单音节词使用“比较级 + and + 比较级”，long 变为 longer and longer（白天变得越来越长），故 C 正确！\n' +
      '④ 检查 D 项：cheap 是单音节词，比较级直接写 cheaper，前面多加了 more 构成双重比较级病句，故排除 D。综上选 B、C。',
    pitfall_summary:
      'A 项是“as…as”题型里最隐蔽的丢分点：很多孩子背熟了“as 和 as 中间用原级”，看到 careful 没有加 -er 或 more 就开心地勾上了 A，却忘了第一步要先看谓语动词决定用形容词原级还是副词原级！',
    core_understanding:
      '顺带把 C 项“越来越……”的两种拼装方式对比记死：① 单音节和少数双音节词用“比较级 + and + 比较级”（longer and longer / hotter and hotter / better and better）；② 多音节词为了避免太啰嗦，只把前面的 more 重复两遍——“more and more + 原级”（如 more and more beautiful / more and more important，绝不说 more beautiful and more beautiful）！',
    extension_tip:
      '家长追问：“‘人工智能（AI）变得越来越重要了’用英语该说 important and important 还是什么？”——答案：AI is becoming more and more important.（important 是多音节词，用 more and more + 原级）。',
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
      '第一局与第二局是两者对比，且空格前有比较级修饰语 even；仔细回想 badly 变比较级是走“more + -ly”常规通道，还是和 bad 共享不规则变形？',
    solving_tip:
      '先抓比较范围（the first... vs the second one 两者对比）和修饰语 even 确定比较级；再调出五大不规则比较级口诀，警惕 badly 不能加 more 或改 y 为 ier！',
    explanation:
      '① 先理解句意：“萨姆在第一盘国际象棋比赛中表现糟糕，因为太紧张，他在第二盘下得甚至更糟了。”\n' +
      '② 确定比较等级：句中把“第一盘（in the first chess game）”与“第二盘（in the second one）”进行两者对比，且空格前有典型的比较级程度修饰语 even（甚至更……），因此必须填副词比较级。\n' +
      '③ 调用不规则变形规则：虽然绝大多数以 -ly 结尾的方式副词（如 carefully → more carefully）在前面加 more 变比较级，但 badly（糟糕地）属于高频不规则副词——它与形容词 bad / ill 共享同一组不规则变形：bad / badly → worse → worst（英语中既没有 badlier，也不用 more badly）。\n' +
      '④ 代入验算：“he played even worse in the second one”，不规则词形与比较级修饰语搭配精准，故填 worse。',
    pitfall_summary:
      '八年级学生最容易在以 -ly 结尾的副词上栽两个跟头：一是仿照 early → earlier 凭空自造出错词 badlier；二是套用多音节副词公式写出 more badly，忘了 badly 和 well 一样必须走不规则变形通道！',
    core_understanding:
      '把以 -ly 结尾的词分清“四条专属赛道”就永不混淆：① badly / well 走不规则赛道（比较级直接变 worse / better，最高级 worst / best）；② early 是天生原词，走“辅音 + y 改 i”赛道（earlier / earliest）；③ friendly / lovely 是“名词 + ly”形容词；④ 其余常规“形容词 + ly”副词（carefully / fluently / quietly）一律走 more / most 赛道！',
    extension_tip:
      '家长追问：“如果一共下了三盘棋，想说‘萨姆在第三盘下得最糟糕’，played (the) ______ in the third one 该填什么？”——答案：填最高级 worst（三盘棋属于三者范围比较，badly 的最高级是 worst）。',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'two-game comparison (first vs second) + comparative intensifier even + irregular adverb badly → comparative worse (never badlier or more badly)',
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
      '注意两点语序：① 程度修饰语 much 必须站在比较级 brighter 的**前面**（与中文“明亮得多”顺序相反）；② 比较对象用名词性物主代词 theirs（= their classroom）放在 than 后面收尾！',
    solving_tip:
      '按主系表比较句公式拼装：“主语（我们的新教室）+ 系动词（is）+ 程度修饰语（much）+ 形容词比较级（brighter）+ than + 比较对象（theirs）”！',
    explanation:
      '① 第一步排主系车头：首字母大写的主语短语 c1“Our new classroom”（我们的新教室）排第一，单数主语后紧跟系动词 c2“is”（c1 → c2）。\n' +
      '② 第二步排“程度修饰词 + 比较级”核心表语：中文说“明亮得多”把“得多”放在后面，英语里修饰比较级的程度副词 c3“much”必须放在形容词比较级 c4“brighter”的**前面**，拼成“much brighter”（c3 → c4）。\n' +
      '③ 第三步连接比较对象收尾：带句号的比较短语 c5“than theirs.”（比他们的教室，其中 theirs = their classroom，避免同类名词重复）放在句末压轴。\n' +
      '④ 通读验算：“Our new classroom is much brighter than theirs.”（c1 → c2 → c3 → c4 → c5），语序与指代丝毫不差。',
    pitfall_summary:
      '最典型的中式语序错误是照着中文“明亮（brighter）得多（much）”把 much 排到 brighter 后面（拼成 is brighter much than theirs）；另外在写作中孩子常错写成 than them（把“教室”和“他们人”拿来比较了，违反同类比较原则！）。',
    core_understanding:
      '一句话串起“修饰语前置”与“比较对象同类对等”两大初中考点：① much / a little / even 修饰比较级永远前置（much brighter / a little taller）；② 比较天平两端必须同类——“我们的教室”只能和“他们的教室（theirs = their classroom）”比，不能和“他们（them）”比（同理：The weather in Beijing is colder than that in Shanghai.）！',
    extension_tip:
      '家长追问：“如果把句尾的 theirs 拆成两个词写出来，than ______ ______ 该填什么？能只写 than their 吗？”——答案：拆开写是 than their classroom；绝不能只写 than their，因为形容词性物主代词 their 后面不能没有名词单独站立！',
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
          'Although Mia is two years younger than her sister, she already dances as ______ as her.',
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
      '逐句抓标志词：① “of all twelve members”是几个人比？② energy（能量）可不可数，配 than 用什么比较级？③ “dances as ___ as”中间要放什么词性的原级？④ “physics or chemistry”是几门课二选一？',
    solving_tip:
      '先踢走右侧一眼假的语法病句干扰项 very better；再按每句的“范围信号 + 词性/可数性”（12 人范围 → 最高级；不可数 energy + than → less；dances as…as → 副词原级；二选一 → 比较级）精准连线！',
    explanation:
      '① l1 配 the best（r3）：句末“of all twelve members（在全部 12 名社员中）”是明确的三者以上范围，且修饰名词 player（棋手），需用 good 的最高级并带定冠词 the，即 the best。\n' +
      '② l2 配 much less（r5）：energy（能源、能量）是不可数名词，后面有比较标志 than 和结果“省钱（saves money）”，表示“消耗少得多的能源”，用 little 的比较级 less 加程度词 much，即 much less。\n' +
      '③ l3 配 gracefully（r1）：空格夹在“as ______ as”中间，必须使用原级；且前面修饰的是实义动作 dances（跳舞），需填方式副词原级 gracefully（优美地）。\n' +
      '④ l4 配 more interesting（r2）：句尾“physics or chemistry（物理还是化学）”是明确的两者二选一（注意 do you think 是插入语），系动词 is 后用多音节形容词比较级 more interesting。（干扰项 r4 very better 犯了 very 修饰比较级的语法错误。）',
    pitfall_summary:
      '第 1 句和第 4 句最值得对比防错：第 1 句前半句出现了“No one... plays chess better than Leo”（用比较级表达最高级含义！），后半句换成了“of all twelve members”就必须切回真正的最高级 the best；第 4 句很多孩子一看到 Which 开头就盲目找最高级，没看清句尾“physics or chemistry”只有两门学科！',
    core_understanding:
      '打通初中比较等级的两大高阶转换与陷阱：① “否定词（No one / Nothing）+ 比较级 + than A”在含义上就等于“A 是最……的（最高级）”，阅读与同义句改写常考；② 选择疑问句“Which / Who..., A or B?”只比两者必用比较级，而“Which / Who..., A, B or C?”比三者才用最高级！',
    extension_tip:
      '家长追问：“把第 1 句前半句‘No one in our club plays chess better than Leo’改成同义句‘Leo plays chess ______ in our club’，空格填什么？”——答案：填 (the) best！“没人比利奥下得更好”就等于“利奥在社团里下得最好”。',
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
