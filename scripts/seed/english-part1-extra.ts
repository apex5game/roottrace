import type {
  Question,
  QuestionDeepExplanation,
  VerifyMetadata,
} from '../../src/schema/index.ts';
import type { SeedSliceExpansion } from './validate-slice.ts';

const V_EXTRA: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 英语教研扩充组（双人核验）',
  date: '2026-12-07',
};

const ENRICHMENTS: Record<string, QuestionDeepExplanation> = {
  // =========================================================================
  // 1. eng.pronouns-cases (人称代词与物主代词)
  // =========================================================================
  'q.eng.pronouns-cases.1': {
    solving_tip:
      '先看李老师教谁，再看谁喜欢李老师的课。',
    explanation:
      '①李老师教我们英语，我们都很喜欢她的课。\n' +
      '②teach sb. sth. 是“教某人某事”。“我们”是 teaches 的宾语，用 us，不用 A 的 we。\n' +
      '③B 的 our English 是“我们的英语”，没说教谁。后半句是“我们喜欢”，主语要用 we，不用 C 的 us。\n' +
      '④把这两句分开读：Miss Li teaches us English. We all like her classes. 所以选 D。',
    pitfall_summary:
      '中文两处都说“我们”，容易填成同一个词。先问“教谁”，再问“谁喜欢”。',
    core_understanding:
      '人称代词作主语用主格 we，作动词或介词的宾语用宾格 us。',
    extension_tip:
      '把“我们”换成“他们”呢？（答：Miss Li teaches them English, and they all like her classes.）',
  },
  'q.eng.pronouns-cases.2': {
    solving_tip:
      '答句里还写了 umbrella 吗？',
    explanation:
      '①对方问红伞是不是你的。你说不是，你的伞是蓝色的。\n' +
      '②空格后就是 is，空格要表示“我的雨伞”。\n' +
      '③写出伞是 my umbrella，省去 umbrella 就用 mine。\n' +
      '④把它换回 My umbrella is blue. 意思一样。句首要大写，填 Mine。',
    pitfall_summary:
      '中文能单说“我的”，英语却不能只写 My is blue. my 后还要有名词。',
    core_understanding:
      'mine 是名词性物主代词，一个词就能代替 my 和前面说过的名词。',
    extension_tip:
      '如果保留 umbrella，怎么说？（答：My umbrella is blue.）',
  },
  'q.eng.pronouns-cases.3': {
    solving_tip:
      '看 you and I 前面有没有介词。',
    explanation:
      '①这句话想说：“咱俩私下说说，这个计划还需要更多时间。”\n' +
      '②between 是介词，后面的人称代词要用宾格。\n' +
      '③you 的主格和宾格一样。I 是主格，要换成 me。\n' +
      '④应该说 Just between you and me，所以原句不对。',
    pitfall_summary:
      'You and I are good friends. 里两个人是主语。这儿两个人却都是 between 的宾语。',
    core_understanding:
      'and 连接的两个人称代词一起作宾语时，都用宾格，如 for him and her。',
    extension_tip:
      '“给姐姐和我”用 for my sister and I 还是 me？（答：me。遮住 my sister and，就剩 for me。）',
  },
  'q.eng.pronouns-cases.4': {
    solving_tip:
      '两处都说“她的”，看看哪一处后面还写了名词。',
    explanation:
      '①对方问书包是不是露西的。回答是，还说上面有她的名字。\n' +
      '②第一空后面就是句号。“她的书包”用 hers，A 的 her 少了名词，D 的 she 只表示“她”。\n' +
      '③第二空后面有 name，要说 her name。C 的 hers 已经代替了整个名词短语，不能再接 name。\n' +
      '④把第一空换成 her schoolbag 也说得通。两空填 hers 和 her，选 B。',
    pitfall_summary:
      '别一看到“她的”就写 her。说 her schoolbag 没错，省去 schoolbag 要改用 hers。',
    core_understanding:
      'her 可以放在名词前表示“她的”，也可以作宾语表示“她”。hers 则代替她的某样东西。',
    extension_tip:
      'Our classroom is bigger than ______. 填 their 还是 theirs？（答：theirs，指 their classroom。）',
  },
  'q.eng.pronouns-cases.5': {
    solving_tip:
      '先遮住 Tom and，看看 asked 后面该用哪个词。',
    explanation:
      '①老师让汤姆和我擦黑板。\n' +
      '②ask sb. to do sth. 是“让某人做某事”。Tom and me 是 asked 的宾语。\n' +
      '③只说“老师让我擦黑板”就是 The teacher asked me to clean the blackboard.\n' +
      '④加回 Tom and，me 也不用变。原句正确。',
    pitfall_summary:
      '常说 Tom and I，是因为两个人一起作主语。这里两个人都是老师叫去擦黑板的。',
    core_understanding:
      '判断并列的代词用哪种形式，可以先只留一个人读一遍。',
    extension_tip:
      '如果改成“汤姆和我擦了黑板”呢？（答：Tom and I cleaned the blackboard. 两个人作主语。）',
  },

  // =========================================================================
  // 2. eng.nouns-count-plural (可数与不可数名词及复数变化)
  // =========================================================================
  'q.eng.nouns-count-plural.1': {
    solving_tip:
      '画画用的 paper 能直接按个数吗？',
    explanation:
      '①孩子想向妈妈要些白纸画画。\n' +
      '②paper 表示纸这种材料时不可数。即使中间有 white，A 也不能用 a，B 也不能写 papers。\n' +
      '③D 的 many 要接可数名词复数。some 既可以接可数名词复数，也可以接不可数名词。\n' +
      '④“一些白纸”是 some white paper，选 C。',
    pitfall_summary:
      '中文说“一张纸”，容易把“一张”直接译成 a。英语要用 piece 来数。',
    core_understanding:
      'paper 表示纸时不可数。说几张纸，变的是 piece，如 two pieces of paper。',
    extension_tip:
      '一张白纸怎么说？（答：a piece of white paper。）',
  },
  'q.eng.nouns-count-plural.2': {
    solving_tip:
      '看 Three 后面的名词该用单数还是复数。',
    explanation:
      '①图书馆里有三个孩子在阅读。\n' +
      '②Three 表示三个，后面的 child 要变复数。\n' +
      '③child 的复数不按通常的加 -s 规则变化。\n' +
      '④填 children。连起来是 Three children are reading in the library.',
    pitfall_summary:
      '给 child 加 -s 会写成 childs。记住 one child 和 two children 这一对。',
    core_understanding:
      '有些可数名词的复数要单独记，如 child 变 children，man 变 men。',
    extension_tip:
      '一个孩子在读书怎么说？（答：One child is reading. 注意 are 也要改成 is。）',
  },
  'q.eng.nouns-count-plural.3': {
    solving_tip:
      '先找出哪些名词能一个一个数，再检查复数怎么写。',
    explanation:
      '①A 的 an apple 对，但 bread 不可数，不能照着 apple 写 a bread。可以说 a piece of bread。\n' +
      '②B 的 milk 不可数，作主语时用 is，正确。\n' +
      '③C 的 two 表示两个，child 的复数是 children，正确。\n' +
      '④D 虽然有 five，sheep 的复数还是 sheep，不能写 sheeps。选 B、C。',
    pitfall_summary:
      '看到数字就加 -s，容易把 children 和 sheep 写错。先想想复数有没有特殊写法。',
    core_understanding:
      '可数名词有单复数之分，复数不一定以 -s 结尾。不可数名词可以用量词来数。',
    extension_tip:
      '五个苹果和五只羊怎么说？（答：five apples 和 five sheep。）',
  },
  'q.eng.nouns-count-plural.4': {
    solving_tip:
      '先看每句说的是蔬菜、饮料、动物还是早餐。',
    explanation:
      '①第 1 句说奶奶摘菜做汤。三个西红柿是 three tomatoes，tomato 变复数加 -es，配 r4。\n' +
      '②第 2 句说体育课后想喝东西。两杯牛奶是 two glasses of milk，配 r5。数的是杯，r3 的 milks 不对。\n' +
      '③第 3 句说山坡上有动物吃草。很多只羊是 many sheep，sheep 单复数相同，配 r2。\n' +
      '④第 4 句说早餐盘里的食物。some fresh bread 和前面的 There is、后面的 it 都合得上，配 r1。',
    pitfall_summary:
      '两杯里装的是牛奶，别给 glass 和 milk 都加复数词尾。',
    core_understanding:
      '数饮料时可以数杯子，如 one glass of milk 和 two glasses of milk。',
    extension_tip:
      '换成两杯水怎么说？（答：two glasses of water。）',
  },
  'q.eng.nouns-count-plural.5': {
    solving_tip:
      '说“两片面包”时，想想 two 数的是片还是面包。',
    explanation:
      '①孩子饿了，想请妈妈给两片面包。\n' +
      '②bread 不可数，不能直接说 B 的 two breads。\n' +
      '③一片是 a piece of bread，两片要把 piece 变成 pieces。C 忘了变，D 又把 bread 也变了。\n' +
      '④两片是 two pieces of bread，选 A。',
    pitfall_summary:
      '中文的“片”看不出单复数。英语里两片要说 two pieces。',
    core_understanding:
      '数词放在量词前面，量词随数量变化，of 后的不可数名词不变。',
    extension_tip:
      '三张纸怎么说？（答：three pieces of paper。）',
  },

  // =========================================================================
  // 3. eng.be-vs-aux-do (be 动词与实义动词/助动词分工)
  // =========================================================================
  'q.eng.be-vs-aux-do.1': {
    solving_tip:
      '先找“骑车”这个动作，再看主语是谁。',
    explanation:
      '①问的是你每天是不是骑车上学。every day 说明这是平时的习惯。\n' +
      '②ride 是实义动词，主语是 you，一般现在时用 Do 提问。B 用 Are 接 ride 不对。\n' +
      '③C 在 Do you 后多了 are。D 不但用了 Are，还把 you 后的 ride 写成了 rides。\n' +
      '④应当问 Do you ride a bike to school every day? 选 A。',
    pitfall_summary:
      'Are you 后可以接形容词，如 Are you ready? 不能照样接动词原形 ride。',
    core_understanding:
      '一般现在时里，主语是 you，用 Do you 加动词原形来问平时做不做某事。',
    extension_tip:
      '如果问“你每天步行上学吗”，怎么说？（答：Do you walk to school every day?）',
  },
  'q.eng.be-vs-aux-do.2': {
    solving_tip:
      '看 like 在这里是“喜欢”还是“像”。',
    explanation:
      '①这句话想说“我哥哥不喜欢打篮球”。\n' +
      '②like 在这里表示“喜欢”，是实义动词，不能在前面加 isn’t 来否定。\n' +
      '③My brother 是第三人称单数，否定用 doesn’t，后面跟原形 like。\n' +
      '④应该说 My brother doesn’t like playing basketball. 原句不对。',
    pitfall_summary:
      'He isn’t like me. 说的是“不像我”。表示“不喜欢”要用 doesn’t like。',
    core_understanding:
      '一般现在时里，第三人称单数作主语，否定实义动词用 doesn’t 加动词原形。',
    extension_tip:
      '换成“我的兄弟们不喜欢打篮球”呢？（答：My brothers don’t like playing basketball.）',
  },
  'q.eng.be-vs-aux-do.3': {
    solving_tip:
      '两句都有 tired，哪一句还多了动词 feel？',
    explanation:
      '①问的是旅途过后你姐姐累不累，回答是一点也不累。\n' +
      '②问句里的 tired 是形容词。your sister 是一个人，用 Is 提问，A、C 的 Does 后面缺少动词原形。\n' +
      '③答句里 feel 是动词。说“没有感到累”要用 doesn’t feel tired，不能像 A、B 那样用 isn’t 接 feel。\n' +
      '④两空填 Is 和 doesn’t，选 D。',
    pitfall_summary:
      '两句汉语都说“累”，容易都用 be。英语里别漏看第二句的 feel。',
    core_understanding:
      'be tired 和 feel tired 都能表示“累”。否定时分别说 isn’t tired 和 doesn’t feel tired。',
    extension_tip:
      '去掉 feel，怎么说“一点也不累”？（答：She isn’t tired at all.）',
  },
  'q.eng.be-vs-aux-do.4': {
    solving_tip:
      '找一找每句话里有没有 have、like 这样的实义动词。',
    explanation:
      '①A 问妈妈是不是医生。a doctor 表示身份，用 Is 提问，正确。\n' +
      '②B 的 hungry 是形容词，把 are 放在句首就能问，不要再加 Do。应说 Are you hungry?\n' +
      '③C 的 have 表示“养”，否定用 don’t have，不用 am not have。\n' +
      '④D 的主语 My sister 是一个人，doesn’t 后跟原形 like，正确。\n' +
      '⑤E 用 at home 说地点，We 和 are 搭配正确。选 A、D、E。',
    pitfall_summary:
      '中文都说“不”，英语却要看后面接什么。“不饿”是 not hungry，“没有”可以说 don’t have。',
    core_understanding:
      '一般现在时里，句子用 be 说明身份、状态或位置时，直接用 be 提问或加 not 否定。实义动词则常要用 do 或 does 帮忙。',
    extension_tip:
      '“我今天不忙”和“我今天没空”怎么说？（答：I’m not busy today. 和 I don’t have free time today.）',
  },
  'q.eng.be-vs-aux-do.5': {
    solving_tip:
      '读完整个主语，再看看答句里的 they 指谁。',
    explanation:
      '①问的是莉莉和她弟弟喜不喜欢游泳。\n' +
      '②句中有动词 like，答句又说 Yes, they do. 所以问句不用 Are。\n' +
      '③Lily and her brother 是两个人，相当于 they，要用 Do，不用 Does。\n' +
      '④读成 Do they like swimming? 就容易看出来了。句首填 Do。',
    pitfall_summary:
      '只看到 Lily 容易填 Does。别漏掉 and her brother。',
    core_understanding:
      '两个人用 and 连在一起作主语时，按复数处理。',
    extension_tip:
      '只问莉莉一个人呢？（答：Does Lily like swimming? — Yes, she does.）',
  },

  // =========================================================================
  // 4. eng.sentence-skeleton (简单句基本骨架与词性对位)
  // =========================================================================
  'q.eng.sentence-skeleton.1': {
    solving_tip:
      '第一空说汤怎么样，第二空说孩子们怎么喝。',
    explanation:
      '①汤闻起来很香，孩子们喝得很开心。\n' +
      '②smelled 是“闻起来”，是系动词。说汤香用形容词 delicious，A、D 的 deliciously 是副词。\n' +
      '③drank 是“喝”这个动作。说喝得开心用副词 happily，C、D 的 happy 是形容词。\n' +
      '④两空填 delicious 和 happily，选 B。',
    pitfall_summary:
      '看到空格都在动词后面，容易都填副词。先分清是在说汤的味道，还是喝汤的方式。',
    core_understanding:
      '系动词后常用形容词说明主语怎么样。说一个动作怎样完成，常用副词。',
    extension_tip:
      '要说“孩子们很开心”呢？（答：The children were happy.）',
  },
  'q.eng.sentence-skeleton.2': {
    solving_tip:
      '问自己：空格说的是老师怎样，还是要怎样听？',
    explanation:
      '①这句话是请大家上课认真听老师讲课。\n' +
      '②listen to the teacher 是“听老师讲”，空格说明怎么听。\n' +
      '③careful 是形容词，变成副词要加 -ly。\n' +
      '④填 carefully。整句是 Please listen to the teacher carefully in class.',
    pitfall_summary:
      '空格紧挨着 teacher，容易以为是形容老师。这里说的是听得认真。',
    core_understanding:
      'Be careful! 说的是人要小心。Listen carefully! 说的是听这个动作要认真。',
    extension_tip:
      '“一个认真的男孩”怎么说？（答：a careful boy。修饰名词 boy 用形容词。）',
  },
  'q.eng.sentence-skeleton.3': {
    solving_tip:
      '先拼出孩子们做了什么，再找地点和时间。',
    explanation:
      '①The children 是主语，后面接 flew kites happily，意思是孩子们开心地放风筝。先排 w1、w2。\n' +
      '②in the park 说在哪儿，yesterday 说什么时候。\n' +
      '③这两个短语都放句末时，通常先说地点，再说时间，所以 w3 在 w4 前。\n' +
      '④按 w1 → w2 → w3 → w4 读：The children flew kites happily in the park yesterday.',
    pitfall_summary:
      '中文常把“昨天在公园”放在动作前。英语里这两个短语放在句末时，通常先说公园。',
    core_understanding:
      '方式、地点和时间都放在动词和宾语后面时，常按“怎么做、在哪儿、什么时候”排列。',
    extension_tip:
      '把时间改成上周日呢？（答：The children flew kites happily in the park last Sunday.）',
  },
  'q.eng.sentence-skeleton.4': {
    solving_tip:
      '看 looked 后面有没有 at。',
    explanation:
      '①这句话说她生气地看着我。\n' +
      '②looked at me 是“看着我”，说的是一个动作，不是“看起来”。\n' +
      '③angrily 是副词，说明她怎样看着我。\n' +
      '④She looked at me angrily. 用得对。',
    pitfall_summary:
      '记住 look 后能接形容词，却漏看 at，就容易把 angrily 改成 angry。',
    core_understanding:
      'look angry 表示“看起来生气”，look at someone angrily 表示“生气地看着某人”。',
    extension_tip:
      '“她看起来很生气”怎么说？（答：She looked very angry.）',
  },
  'q.eng.sentence-skeleton.5': {
    solving_tip:
      '看看哪句话是在说明主语怎么样，而不是在说做什么。',
    explanation:
      '①A 里男孩踢球，kicked 是动作，the ball 是宾语。\n' +
      '②B 里的 tastes 是“尝起来”，是系动词。a little sour 说明牛奶有点酸，作表语。\n' +
      '③C 虽然有 is，但 is sleeping 合起来表示“正在睡觉”，不是说宝宝怎么样。\n' +
      '④D 里爸爸读报，reads 后接宾语 newspapers。只有 B 是主语加系动词加表语，选 B。',
    pitfall_summary:
      '看到 is 容易选 C。要把 is sleeping 一起看，它说的是正在做的事。',
    core_understanding:
      '表语用来说明主语的身份或状态，如 The milk tastes sour. 中的 sour。',
    extension_tip:
      '把味道换成甜的呢？（答：The milk tastes sweet.）',
  },

  // =========================================================================
  // 5. eng.present-simple-3sg (一般现在时与第三人称单数变化)
  // =========================================================================
  'q.eng.present-simple-3sg.1': {
    solving_tip:
      '圈出 every day，看看两处动作分别是谁做的。',
    explanation:
      '①汤姆每天晚饭后马上做作业，所以不用熬夜。\n' +
      '②every day 表示习惯。Tom 是第三人称单数，do homework 里的 do 要变成 does，A、D 没有变。\n' +
      '③后半句主语 he 也是第三人称单数。否定要用 doesn’t，A、B 的 don’t 不合适。\n' +
      '④前面是 does his homework，后面是 doesn’t stay up late，选 C。',
    pitfall_summary:
      '两个 do 的作用不同。前一个表示“做”，后一个用来构成否定句。',
    core_understanding:
      '一般现在时里，主语是 he 时，说“做”用 does，说“不做”用 doesn’t do。',
    extension_tip:
      '把 he 换成 they，后半句怎么说？（答：They don’t stay up late.）',
  },
  'q.eng.present-simple-3sg.2': {
    solving_tip:
      '看 every weekend 表示什么时间，再看 cousin 是几个人。',
    explanation:
      '①我的表亲每个周末都学一个小时数学。\n' +
      '②每个周末都做的事用一般现在时。My cousin 是一个人，动词要用第三人称单数形式。\n' +
      '③study 末尾的 y 前是辅音字母 d，把 y 改成 i，再加 -es。\n' +
      '④填 studies。读作 My cousin studies math for an hour every weekend.',
    pitfall_summary:
      '别直接写 studys。先看 y 前面的字母，study 和 play 的变法不一样。',
    core_understanding:
      '辅音字母加 y 结尾的动词变第三人称单数时，通常把 y 换成 i 再加 -es。',
    extension_tip:
      'play 的第三人称单数怎么写？（答：plays。y 前是元音字母 a。）',
  },
  'q.eng.present-simple-3sg.3': {
    solving_tip:
      '句首有 Does，看看后面的 go 还要不要变。',
    explanation:
      '①这句话想问你爸爸是不是坐地铁上班。\n' +
      '②your father 是第三人称单数，句首用 Does 没错。\n' +
      '③Does 已经表示第三人称单数了，后面的动词要用原形 go。\n' +
      '④应问 Does your father go to work by subway? 所以原句不对。',
    pitfall_summary:
      '肯定句里说 Father goes，不能把 goes 原样搬到 Does 后面。',
    core_understanding:
      '把 He goes 改成问句是 Does he go? 不能让两个动词同时变。',
    extension_tip:
      '改成否定句呢？（答：Your father doesn’t go to work by subway.）',
  },
  'q.eng.present-simple-3sg.4': {
    solving_tip:
      '找出提问用的助动词和带问号的时间短语。',
    explanation:
      '①问的是你哥哥是不是星期天弹钢琴，先放助动词 Does（s1）。\n' +
      '②主语 your brother（s2）放在 Does 后面。\n' +
      '③Does 后用原形 play（s3）。弹钢琴是 play the piano，接上 the piano（s4）。\n' +
      '④把 on Sundays?（s5）放最后。按 s1 → s2 → s3 → s4 → s5 读：Does your brother play the piano on Sundays?',
    pitfall_summary:
      '中文习惯先说星期天，别把带问号的 on Sundays? 提到句首。也不要在 Does 后写 plays。',
    core_understanding:
      '一般现在时用 Does 提问时，顺序是 Does、主语、动词原形，再接其余部分。',
    extension_tip:
      '换成 your brothers 呢？（答：Do your brothers play the piano on Sundays?）',
  },
  'q.eng.present-simple-3sg.5': {
    solving_tip:
      '主语里一共有几个人？every day 说明什么？',
    explanation:
      '①汤姆和吉姆每天骑车上学。\n' +
      '②every day 表示习惯，用一般现在时。Tom and Jim 相当于 they，动词用 go，不用 B 的 goes。\n' +
      '③C 的 is going 表示正在进行，而且两个人作主语不能配 is。D 的 going 不能单独在这里作谓语。\n' +
      '④说 Tom and Jim go to school by bike every day. 选 A。',
    pitfall_summary:
      '只看离空格最近的 Jim，容易填 goes。要把 Tom and Jim 一起看。',
    core_understanding:
      '两个人一起作主语，一般现在时肯定句里的实义动词用原形。',
    extension_tip:
      '只有 Tom 呢？（答：Tom goes to school by bike every day.）',
  },

  // =========================================================================
  // 6. eng.past-simple-irregular (一般过去时与不规则动词过去式)
  // =========================================================================
  'q.eng.past-simple-irregular.1': {
    solving_tip:
      '先圈出 last Sunday，再看看哪一句有助动词。',
    explanation:
      '①问的是上周日去了哪里，答的是和爸爸去了科学博物馆。\n' +
      '②last Sunday 表示过去。问句里有 go，用 did 提问，不用 A 的 do 或 C 的 were。\n' +
      '③答句是肯定句，没有 did，要把 go 变成过去式 went。B 仍用 go，不对。\n' +
      '④问 Where did you go last Sunday? 答 I went to the Science Museum with my dad. 选 D。',
    pitfall_summary:
      '问句和答句说的都是过去，但只有问句里有 did。不要两处都写 go。',
    core_understanding:
      'Did you go? 里 did 表示过去。I went. 里 went 表示过去。',
    extension_tip:
      '改成“我没去”呢？（答：I didn’t go.）',
  },
  'q.eng.past-simple-irregular.2': {
    solving_tip:
      '看 two days ago，说的是哪一天的事？',
    explanation:
      '①妈妈两天前给我买了一双新跑鞋。\n' +
      '②two days ago 表示过去，肯定句里的 buy 要用过去式。\n' +
      '③buy 的过去式不加 -ed，写成 bought。\n' +
      '④填 bought。整句是 Mum bought a new pair of running shoes for me two days ago.',
    pitfall_summary:
      'bought 和 brought 只差一个 r。前者是买了，后者是带来了。',
    core_understanding:
      '有些动词的过去式不能直接加 -ed，如 buy 变 bought，bring 变 brought。',
    extension_tip:
      '“妈妈昨天带来一本书”怎么说？（答：Mum brought a book yesterday.）',
  },
  'q.eng.past-simple-irregular.3': {
    solving_tip:
      '看看 just now 和 walked out 都提示了什么。',
    explanation:
      '①刚才有人把书放在桌上，然后走了出去。\n' +
      '②just now 和 walked 都说明事情发生在过去。B 的 puts 用于一般现在时。\n' +
      '③put 的过去式仍是 put，不是 C 的 putted。D 的 putting 不能单独表示过去的动作。\n' +
      '④读成 He put the book on the desk just now and walked out. 选 A。',
    pitfall_summary:
      '看到 walked 加了 -ed，容易也给 put 加 -ed。两个动作发生在过去，写法却不一定相同。',
    core_understanding:
      'put、cut、hurt 的过去式都和原形一样，要靠时间和上下文分辨。',
    extension_tip:
      '改成否定句开头呢？（答：He didn’t put the book on the desk.）',
  },
  'q.eng.past-simple-irregular.4': {
    solving_tip:
      '前半句和后半句各说的是什么时候的事？',
    explanation:
      '①王老师去年教我们英语，现在在另一所学校工作。\n' +
      '②last year 说的是去年，所以第一空用过去式。后面的 now 只管现在的工作。\n' +
      '③teach 的过去式是 taught，不是 teached。\n' +
      '④填 taught。前半句是 Mr. Wang taught us English last year.',
    pitfall_summary:
      '看到后面的 works 容易跟着写 teaches。先把去年和现在分开。',
    core_understanding:
      'and 连接的两部分可以说不同时间的事，动词要分别看。',
    extension_tip:
      '如果说王老师现在教我们英语呢？（答：Mr. Wang teaches us English now.）',
  },
  'q.eng.past-simple-irregular.5': {
    solving_tip:
      '把 but 前后的两个动作分开来看一看。',
    explanation:
      '①昨天弟弟从自行车上摔了下来，但没有哭。\n' +
      '②Yesterday 表示过去。fall 的过去式是 fell，所以 fell off 没错。\n' +
      '③后半句有 didn’t 表示过去，后面就用原形 cry。\n' +
      '④fell 和 didn’t cry 都对，原句正确。',
    pitfall_summary:
      '想到“昨天”容易把 cry 也改成 cried。别忘了前面已有 didn’t。',
    core_understanding:
      '一般过去时的肯定句用过去式，否定实义动词用 didn’t 加动词原形。',
    extension_tip:
      '如果弟弟哭了呢？（答：He cried. 没有 didn’t，要用过去式。）',
  },

  // =========================================================================
  // 7. eng.future-and-modals (一般将来时与情态动词)
  // =========================================================================
  'q.eng.future-and-modals.1': {
    solving_tip:
      '“学校将有一场运动会”说的是哪里会有什么，先想 There be。',
    explanation:
      '①next Friday 是下周五，运动会还没开。\n' +
      '②表示某处将有某事，可以说 There will be。A 用 have 替换了 be，D 在 will 后用了 is，都不对。\n' +
      '③B 想用 be going to，却漏了 going 前的 is。应该说 There is going to be。\n' +
      '④There will be a sports meeting in our school next Friday. 选 C。',
    pitfall_summary:
      '中文都说“有”，容易把 There be 和 have 拼成 There will have。',
    core_understanding:
      '说某处有某物用 There be。说某人拥有某物可以用 have，如 I have a bike.',
    extension_tip:
      '如果下周有两场比赛呢？（答：There will be two matches next week.）',
  },
  'q.eng.future-and-modals.2': {
    solving_tip:
      '看看答句说的是“不许交”还是“不必今天交”。',
    explanation:
      '①问的是“今天必须交报告吗？”对方说明天交也行。\n' +
      '②既然明天也行，意思就是今天不必交。A 的 mustn’t 表示禁止，B 的 can’t 表示不能。\n' +
      '③C 的 shouldn’t 表示不应该，像是在劝对方别交，并没有说可以自己选择。\n' +
      '④说“不必”用 No, you needn’t. 选 D。',
    pitfall_summary:
      '看到 Must 开头容易直接加 not。mustn’t 是不许做，而不是可以不做。',
    core_understanding:
      'Must I...? 问的是有没有必要。否定回答常用 No, you needn’t. 或 No, you don’t have to.',
    extension_tip:
      '“你不许在这儿停车”怎么说？（答：You mustn’t park here.）',
  },
  'q.eng.future-and-modals.3': {
    solving_tip:
      '先看乌云说明什么，再看 rain 前面有什么。',
    explanation:
      '①天上有乌云，看样子快下雨了。\n' +
      '②is going to 表示有迹象说明某件事快要发生。\n' +
      '③这个结构后面接动词原形。主语 It 已经和 is 搭配，rain 不用再加 -s。\n' +
      '④填 rain。整句是 It is going to rain soon.',
    pitfall_summary:
      '看到 Look! 容易填 raining。这里让人看的是乌云，不是已经落下的雨。',
    core_understanding:
      'be going to 不只表示打算，还可以根据眼前的情况说接下来会发生什么。',
    extension_tip:
      '要说“已经在下雨了”呢？（答：It is raining now.）',
  },
  'q.eng.future-and-modals.4': {
    solving_tip:
      '先看主语 They，再看空格后面的 have。',
    explanation:
      '①他们打算这个星期天去公园野餐。\n' +
      '②用 be going to 表示打算。They 是复数，要用 are，A 的 is 不对，B 少了 are。\n' +
      '③D 把 will 和 going to 拼在一起了。用 will 的话，后面直接接 have。\n' +
      '④They are going to have a picnic in the park this Sunday. 选 C。',
    pitfall_summary:
      '记住了 going to，容易把前面的 be 漏掉。先试着说出 They are，再接 going to。',
    core_understanding:
      '用 be going to 时，be 跟着主语变，to 后的动词用原形。',
    extension_tip:
      '主语换成 She 呢？（答：She is going to have a picnic in the park this Sunday.）',
  },
  'q.eng.future-and-modals.5': {
    solving_tip:
      '找出每句里 can、should、must、going to 或 will 后的动词。',
    explanation:
      '①A 的 can 后用 speak，不能因为主语是 She 就写 speaks。\n' +
      '②B 的 should 后直接接 protect，不加 to。\n' +
      '③C 说骑电动自行车必须戴头盔，must 后的 wear 是原形，用得对。\n' +
      '④D 已经有 is going to，后面用 rain，不用 rains。\n' +
      '⑤E 用 Will you come...? 发出邀请，come 是原形，用得对。选 C、E。',
    pitfall_summary:
      '平时说 She speaks 和 It rains，前面加了 can 或 is going to，就不能照搬原来的词尾。',
    core_understanding:
      'can、should、must、will 后面直接跟动词原形。be going to 里的 to 后面也接原形。',
    extension_tip:
      '“她应该多读书”怎么说？（答：She should read more books.）',
  },
};

const EXTRA_QUESTIONS: Question[] = [
  // =========================================================================
  // 1. eng.pronouns-cases (.6, .7, .8, .9)
  // =========================================================================
  {
    id: 'q.eng.pronouns-cases.6',
    topic_id: 'eng.pronouns-cases',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '选择正确的代词填空：Our crayons are at home, so the twins kindly share ______ with Lily and ______.',
    options: [
      { key: 'A', label: 'theirs; me' },
      {
        key: 'B',
        label: 'their; me',
        misconception:
          '看到“他们的”就填 their，漏看了后面没有 crayons。这里要用一个词代替 their crayons。',
      },
      {
        key: 'C',
        label: 'theirs; I',
        misconception:
          'Lily and I 作主语没错，但这里跟在 with 后面。遮住 Lily and，就知道该说 with me。',
      },
      {
        key: 'D',
        label: 'their; I',
        misconception:
          'their 后少了名词，with 后又用了主格 I。试着把两处分别读成 their crayons 和 with me。',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '第一空后面有 crayons 吗？第二空先遮住 Lily and 读一遍。',
    explanation:
      '①我们的蜡笔落在家里，双胞胎就把自己的蜡笔分给莉莉和我用。\n' +
      '②第一空指 their crayons。后面没有 crayons，要用 theirs，B、D 的 their 不能单独用。\n' +
      '③with 是介词。遮住 Lily and 后是 with me，不是 with I，所以 C、D 的 I 不对。\n' +
      '④合起来是 share theirs with Lily and me，选 A。',
    pitfall_summary:
      '平时说 Lily and I 是把两个人当主语。这里两个人都在 with 后面作宾语。',
    core_understanding:
      'theirs 可以代替 their crayons。人称代词作介词的宾语时要用宾格，如 with me。',
    extension_tip:
      '如果我们把自己的蜡笔分给他们用呢？（答：share ours with them。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'nominal possessive theirs (= their crayons) without following noun; objective case me after preposition with (with Lily and me)',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.pronouns-cases.7',
    topic_id: 'eng.pronouns-cases',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '根据句意，用括号内代词的恰当形式填空（限填一词）：My skipping rope is green, and Amy’s rope is pink—so that pink one on the chair is ______ (she).',
    accepted_answers: ['hers'],
    case_sensitive: false,
    placeholder: '输入一个英文单词',
    misconception_hint:
      '这里要表示“她的跳绳”。如果填 her，后面还有名词 rope 吗？',
    solving_tip:
      '先看哪条跳绳是艾米的，再看空格后还有没有 rope。',
    explanation:
      '①我的跳绳是绿色的，艾米的是粉色的。\n' +
      '②椅子上那条是粉色的，所以是艾米的。\n' +
      '③如果写出跳绳，就说 her rope。空格后没有 rope，要用一个词表示“她的跳绳”。\n' +
      '④填 hers。句末是 that pink one on the chair is hers.',
    pitfall_summary:
      'she 只表示“她”。别把“是她的”说成“是她”。',
    core_understanding:
      'her 放在名词前面，hers 可以单独用，相当于 her 和前面提过的名词。',
    extension_tip:
      '如果粉色跳绳是我的呢？（答：That pink one is mine.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'standalone predicate possessive referring to Amy’s skipping rope without following noun → nominal possessive hers',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.pronouns-cases.8',
    topic_id: 'eng.pronouns-cases',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '下列句子中，人称代词（主格/宾格）与物主代词使用**完全正确**的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label: 'My brother and I often help Mum wash the dishes after dinner.',
      },
      {
        key: 'B',
        label: 'The little cat is drinking warm milk from it’s yellow bowl.',
        misconception:
          '看到“它的”容易想到加撇号。试把 it’s 换成 it is 就读不通了。“它的碗”要说 its bowl。',
      },
      {
        key: 'C',
        label: 'Aunt Mary bought some sweet grapes for my cousin and me.',
      },
      {
        key: 'D',
        label: 'This blue pencil box is your, and that green one is mine.',
        misconception:
          'your 后面还要有名词。逗号前没再写 pencil box，所以要用 yours。',
      },
    ],
    correct_options: ['A', 'C'],
    misconception_hint:
      '先看 I 或 me 在句子里作主语还是宾语。再看 it’s 能不能换成 it is，your 后面有没有名词。',
    solving_tip:
      '先找谁做动作，再找哪些词表示东西是谁的。',
    explanation:
      '①A 的 My brother and I 一起帮妈妈洗碗，作主语用 I，正确。\n' +
      '②B 说的是猫自己的碗，要用 its。it’s 是 it is 或 it has 的缩写，不表示“它的”。\n' +
      '③C 的 my cousin and me 一起作 for 的宾语。遮住 my cousin and 就是 for me，正确。\n' +
      '④D 的 your 后没有 pencil box，要用 yours。选 A、C。',
    pitfall_summary:
      '常见的 Amy’s 带撇号，容易让人以为“它的”也是 it’s。its 表示所属时没有撇号。',
    core_understanding:
      '先分清是“谁做事”还是“给谁”，再选 I 或 me。表示东西是谁的，还要看后面有没有名词。',
    extension_tip:
      '“这是它的碗”怎么说？（答：This is its bowl.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'A (compound subject My brother and I before help) and C (objective me after preposition for) are correct; B confuses it’s with its; D uses determiner your without following noun instead of yours',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.pronouns-cases.9',
    topic_id: 'eng.pronouns-cases',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '同一组“他们”代词在不同位置要穿不同的“语法制服”。请把左侧 4 个句子空白处与右侧唯一正确的代词配对（右侧有 1 个多余干扰项）：',
    left_items: [
      {
        id: 'l1',
        label: 'The twins love music, and ______ sing in the school choir.',
      },
      {
        id: 'l2',
        label: 'My cousins arrived at noon, and Mum cooked noodles for ______.',
      },
      {
        id: 'l3',
        label: 'Our team wore blue T-shirts, while ______ team wore yellow ones.',
      },
      {
        id: 'l4',
        label: 'Our classroom is on the first floor, and ______ is on the third floor.',
      },
    ],
    right_options: [
      { id: 'r1', label: 'theirs' },
      { id: 'r2', label: 'themselves' },
      { id: 'r3', label: 'they' },
      { id: 'r4', label: 'their' },
      { id: 'r5', label: 'them' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r5' },
      { left_id: 'l3', right_id: 'r4' },
      { left_id: 'l4', right_id: 'r1' },
    ],
    misconception_hint:
      '看空格是作主语、作宾语，还是表示“他们的”。第 4 句只说一间教室，哪个词能代替 their classroom？',
    solving_tip:
      '把每个空格前后的词连起来读，看看缺的是谁、给谁，还是谁的东西。',
    explanation:
      '①第 1 句里谁唱歌？空格作 sing 的主语，用主格 they，配 r3。\n' +
      '②第 2 句说妈妈给他们煮面。for 后用宾格 them，配 r5。煮面的是妈妈，不是他们自己，不用 themselves。\n' +
      '③第 3 句的 team 是名词。“他们的队”是 their team，配 r4。\n' +
      '④第 4 句省去了 classroom。theirs 指 their classroom，是一间教室，所以后面用 is，配 r1。',
    pitfall_summary:
      '看到“他们的”容易都选 their。第 4 句没有再写 classroom，不能只填 their。',
    core_understanding:
      'they 作主语，them 作宾语。名词前用 their，连同名词一起替代时用 theirs。',
    extension_tip:
      '“他们喜欢他们的教室”怎么说？（答：They like their classroom.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'l1 subject before sing → they (r3); l2 object of preposition for with distinct subject Mum → them (r5); l3 before noun team → their (r4); l4 standalone subject before singular verb is (= their classroom) → theirs (r1); themselves (r2) is unused distractor',
    },
    verify: V_EXTRA,
  },

  // =========================================================================
  // 2. eng.nouns-count-plural (.6, .7, .8, .9)
  // =========================================================================
  {
    id: 'q.eng.nouns-count-plural.6',
    topic_id: 'eng.nouns-count-plural',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '农场名词复数辨析：On Grandpa’s farm, we saw twelve white ______ on the grass and picked a basket of fresh red ______.',
    options: [
      {
        key: 'A',
        label: 'sheeps; tomatoes',
        misconception:
          'twelve 后要用复数没错，但 sheep 的复数和单数写法一样。',
      },
      { key: 'B', label: 'sheep; tomatoes' },
      {
        key: 'C',
        label: 'sheep; tomatos',
        misconception:
          '直接给 tomato 加 -s 少了一个 e。对比 one tomato 和 two tomatoes。',
      },
      {
        key: 'D',
        label: 'sheeps; tomatos',
        misconception:
          '两个名词都要用复数，但写法不同。sheep 不变，tomato 要加 -es。',
      },
    ],
    correct_option: 'B',
    solving_tip:
      '想想一只羊变成十二只、一个西红柿变成一篮子，名词怎么写。',
    explanation:
      '①在爷爷的农场，我们看到十二只白羊，还摘了一篮子红西红柿。\n' +
      '②twelve 后用复数，但 sheep 的复数还是 sheep，A、D 的 sheeps 多了 -s。\n' +
      '③一篮子里有多个西红柿。tomato 的复数要加 -es，不是 C、D 的 tomatos。\n' +
      '④填 sheep 和 tomatoes，选 B。',
    pitfall_summary:
      '两个名词都表示不止一个，但不能都加 -s。',
    core_understanding:
      'sheep 单复数相同。tomato 的复数是 tomatoes，和 potato 变 potatoes 一样。',
    extension_tip:
      '三只羊和两个土豆怎么说？（答：three sheep 和 two potatoes。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'zero-plural animal noun: twelve white sheep (no -s); -o vegetable plural: fresh red tomatoes (-es)',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.nouns-count-plural.7',
    topic_id: 'eng.nouns-count-plural',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【病句辨析】判断句子是否正确：“We don’t have many homeworks on weekends, so we can play football in the park.”',
    correct_boolean: false,
    misconception_hint:
      'homework 表示作业，可以直接按个数吗？想想 many 和 -s 用在这里合不合适。',
    solving_tip:
      '找出 many 修饰的名词。它能直接按个数吗？',
    explanation:
      '①这句话想说周末作业不多，所以可以去公园踢球。\n' +
      '②homework 表示家庭作业，是不可数名词，不能加 -s。\n' +
      '③many 后要接可数名词复数。这里要换成修饰不可数名词的 much。\n' +
      '④应说 We don’t have much homework on weekends. 原句不对。',
    pitfall_summary:
      '中文能说“好几项作业”，容易以为 homework 能直接变复数。这里 many 和 homeworks 都得改。',
    core_understanding:
      'many 修饰可数名词复数，much 修饰不可数名词。a lot of 两种都能修饰。',
    extension_tip:
      '“我今天有很多作业”怎么说？（答：I have a lot of homework today.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'homework is uncountable: cannot take plural -s or determiner many (use much / a lot of homework in negative sentence)',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.nouns-count-plural.8',
    topic_id: 'eng.nouns-count-plural',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '用括号内名词的正确复数形式填空：In autumn, many yellow ______ (leaf) fall from the tall trees in our schoolyard.',
    accepted_answers: ['leaves'],
    case_sensitive: false,
    placeholder: '输入复数形式',
    misconception_hint:
      'many 说明叶子不止一片。看看 leaf 末尾的 f，变成复数时要不要换一个字母？',
    solving_tip:
      '先看 many，再看 leaf 的最后一个字母。',
    explanation:
      '①秋天，校园里的大树落下很多黄叶。\n' +
      '②many 表示很多，后面要用名词复数。yellow 只是说明叶子的颜色。\n' +
      '③leaf 变复数时，把末尾的 f 换成 v，再加 -es。\n' +
      '④填 leaves，many yellow leaves 就是“很多黄叶”。',
    pitfall_summary:
      '不要看见复数就写 leafs。想一想一片叶子和两片叶子分别怎么说。',
    core_understanding:
      '有些以 f 或 fe 结尾的词，复数要改成 -ves，如 leaf 变 leaves，knife 变 knives。',
    extension_tip:
      '两把刀怎么说？（答：two knives。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'plural determiner many + plural verb fall requires plural of -f noun leaf → leaves (change f to v + es)',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.nouns-count-plural.9',
    topic_id: 'eng.nouns-count-plural',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '小宇在翻译“妈妈买回了两盒草莓、三瓶纯牛奶和一把新餐刀”时，写下了以下 4 步名词单复数推导。请找出他**最早出错**的那一步，并选出正确的修改方案：',
    steps: [
      {
        id: 's1',
        label:
          '第 1 步（译“两盒草莓”）：box 以 x 结尾加 -es，strawberry 是可数名词，以“辅音字母 + y”结尾改 y 为 i 加 -es，写作 two boxes of strawberries。',
      },
      {
        id: 's2',
        label:
          '第 2 步（译“三瓶纯牛奶”）：bottle 变复数 bottles；既然共有三瓶，仿照第 1 步把后面的牛奶也一起变复数，写作 three bottles of milks。',
      },
      {
        id: 's3',
        label:
          '第 3 步（译“一把新餐刀”）：knife 是单数可数名词，形容词 new 以辅音音素开头，前面加不定冠词 a，写作 a new knife。',
      },
      {
        id: 's4',
        label:
          '第 4 步（合成为完整句）：Mum bought two boxes of strawberries, three bottles of milks, and a new knife.',
      },
    ],
    error_step_id: 's2',
    correction_options: [
      {
        key: 'A',
        label: '把第 2 步改为 three bottle of milk（量词和不可数名词都不加 -s）',
        misconception:
          '牛奶不能按个数，瓶子却可以。three 后要用 bottles。',
      },
      {
        key: 'B',
        label: '把第 2 步改为 three bottles of milk（只把量词 bottle 变复数，不可数名词 milk 保持原形）',
      },
      {
        key: 'C',
        label: '把第 2 步改为 three milks（去掉量词 bottles of，直接用数词修饰 milks）',
        misconception:
          '中文说“三瓶牛奶”，不能省掉“瓶”直接数牛奶。要说 three bottles of milk。',
      },
      {
        key: 'D',
        label: '第 2 步没错，应把第 1 步改为 two boxes of strawberry（of 后面的名词一律不加 -s）',
        misconception:
          'of 后不一定用单数。两盒里有很多颗草莓，所以要说 strawberries。',
      },
    ],
    correct_option: 'B',
    misconception_hint:
      '两盒草莓和三瓶牛奶都能用 of。想想盒子里的草莓和瓶子里的牛奶，哪一样能直接按个数？',
    solving_tip:
      '比较盒子里的草莓和瓶子里的牛奶，哪一样能一个一个数？',
    explanation:
      '①第 1 步的 two boxes of strawberries 没错。盒子不止一个，草莓也不止一颗，所以两处都用复数。D 误以为 of 后只能用单数。\n' +
      '②第 2 步最先出错。三瓶要说 three bottles，A 的 bottle 少了 -s。牛奶不可数，不能写 milks，也不能像 C 那样直接用 three 数牛奶。\n' +
      '③第 3 步的 a new knife 没错。第 2 步改成 three bottles of milk，第 4 步跟着改，选 B。',
    pitfall_summary:
      '草莓和牛奶都在 of 后面，但草莓可以一颗颗数，牛奶要按瓶数。',
    core_understanding:
      '用容器表示数量时，要分别看有几个容器、里面装的东西可不可数。',
    extension_tip:
      '两盒苹果和两瓶水怎么说？（答：two boxes of apples 和 two bottles of water。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'Step s1 (two boxes of strawberries: countable plural after container) is correct; first error is step s2 pluralizing uncountable milk as milks → fix to three bottles of milk (option B)',
    },
    verify: V_EXTRA,
  },

  // =========================================================================
  // 3. eng.be-vs-aux-do (.6, .7, .8, .9)
  // =========================================================================
  {
    id: 'q.eng.be-vs-aux-do.6',
    topic_id: 'eng.be-vs-aux-do',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '小心“花费”的词性：This canvas bag ______ cost much, and it ______ very strong and light.',
    options: [
      {
        key: 'A',
        label: 'isn’t; is',
        misconception:
          '“不贵”能说 isn’t expensive，但 cost 是动词，否定要用 doesn’t cost。',
      },
      {
        key: 'B',
        label: 'doesn’t; does',
        misconception:
          'strong 和 light 都是形容词。这里说包怎么样，要用 is，不用 does。',
      },
      { key: 'C', label: 'doesn’t; is' },
      {
        key: 'D',
        label: 'don’t; is',
        misconception:
          '主语 This canvas bag 指一个包。说一个包不贵，用 doesn’t cost much。',
      },
    ],
    correct_option: 'C',
    solving_tip:
      '先看看 cost 是动词还是形容词，再看 strong 和 light。',
    explanation:
      '①这个帆布包不贵，而且结实轻便。\n' +
      '②cost 表示“花费”，是动词。否定不能像 A 那样用 isn’t。This canvas bag 是一个包，用 doesn’t，不用 D 的 don’t。\n' +
      '③strong 和 light 都是形容词，用 is 连接它们和主语 it。B 的 does 不能这样用。\n' +
      '④前面是 doesn’t cost much，后面是 is very strong and light，选 C。',
    pitfall_summary:
      '中文说“不贵”，容易想到 isn’t expensive。但题里已有动词 cost，要说 doesn’t cost much。',
    core_understanding:
      '说同一个意思，选的词不同，句子也要跟着变。比较 It isn’t expensive. 和 It doesn’t cost much.',
    extension_tip:
      '如果换成两个包呢？（答：They don’t cost much, and they are very strong and light.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'cost is a lexical verb → negated with 3sg auxiliary doesn’t; strong and light are adjectives → linking verb is',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.be-vs-aux-do.7',
    topic_id: 'eng.be-vs-aux-do',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【病句辨析】判断句子是否正确：“This quiet town isn’t famous, and it doesn’t have an airport.”',
    correct_boolean: true,
    misconception_hint:
      '前半句的 famous 是形容词，后半句的 have 是动词。否定时能用同一种说法吗？',
    solving_tip:
      '两处都表示否定，分别看看 famous 和 have 是什么词。',
    explanation:
      '①这座安静的小镇不出名，也没有机场。\n' +
      '②famous 是形容词。“不出名”说 isn’t famous，和单数主语 This quiet town 搭配正确。\n' +
      '③have 表示“有”，是动词。主语 it 是第三人称单数，否定用 doesn’t have。\n' +
      '④前后两处都对，原句正确。',
    pitfall_summary:
      '别因为前后说的是同一座小镇，就都用 isn’t。后面已有动词 have。',
    core_understanding:
      'be 后接形容词时，否定直接在 be 后加 not。一般现在时里，实义动词 have 的否定常用 don’t have 或 doesn’t have。',
    extension_tip:
      '“这些小镇没有机场”怎么说？（答：These towns don’t have airports.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'isn’t + adjective famous (linking verb negation) and doesn’t + base verb have (lexical verb negation) are both grammatically sound',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.be-vs-aux-do.8',
    topic_id: 'eng.be-vs-aux-do',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '连词成句：“这张音乐会门票要花多少钱？”请把下列词块排成语法正确的特殊疑问句：',
    items: [
      { id: 'c3', label: 'this concert ticket' },
      { id: 'c1', label: 'How much' },
      { id: 'c4', label: 'cost?' },
      { id: 'c2', label: 'does' },
    ],
    correct_order: ['c1', 'c2', 'c3', 'c4'],
    misconception_hint:
      '问价钱先说 How much。句里有 cost，接下来应该先放助动词还是主语？',
    solving_tip:
      '有了动词 cost，问价格时该用 is 还是 does？',
    explanation:
      '①问“多少钱”，先放 How much（c1）。\n' +
      '②句里有动词 cost，主语是一张票，提问用 does（c2），不用 is。\n' +
      '③把主语 this concert ticket（c3）放在 does 后面。\n' +
      '④最后接原形 cost 和问号（c4）。按 c1 → c2 → c3 → c4 读：How much does this concert ticket cost?',
    pitfall_summary:
      '记得 How much is this ticket? 又想用 cost，就容易把两种问法混在一起。',
    core_understanding:
      '问价钱可以说 How much is it? 也可以说 How much does it cost? 用了 cost 就不要再加 is。',
    extension_tip:
      '两张门票呢？（答：How much do these two tickets cost?）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'Wh-question with lexical verb cost: How much (Wh) + does (3sg aux) + this concert ticket (subject) + cost? (base verb)',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.be-vs-aux-do.9',
    topic_id: 'eng.be-vs-aux-do',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '一般疑问句句首到底该派 Is、Are 还是 Does、Do 出场？请先检查句中有无实义动词原形，再核对主语单复数，把左侧 4 个问句与右侧唯一正确的句首词配对（右侧有 1 个多余干扰项）：',
    left_items: [
      {
        id: 'l1',
        label: '______ your new maths teacher strict with the class?',
      },
      {
        id: 'l2',
        label: '______ your grandparents grow vegetables in the yard?',
      },
      {
        id: 'l3',
        label: '______ the new library have a quiet reading room?',
      },
      {
        id: 'l4',
        label: '______ the keys to the bike inside your coat pocket?',
      },
    ],
    right_options: [
      { id: 'r1', label: 'Does' },
      { id: 'r2', label: 'Are' },
      { id: 'r3', label: 'Has' },
      { id: 'r4', label: 'Is' },
      { id: 'r5', label: 'Do' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r4' },
      { left_id: 'l2', right_id: 'r5' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r2' },
    ],
    misconception_hint:
      'grow 和 have 是动词，strict 是形容词。第 4 句再看看问的是 keys 还是 bike。',
    solving_tip:
      '先找每句有没有 grow、have 这样的动词，再看主语是一个还是多个。',
    explanation:
      '①第 1 句的 strict 是形容词，问一位老师严不严格，用 Is，配 r4。\n' +
      '②第 2 句有动词 grow，主语 your grandparents 是复数，用 Do，配 r5。\n' +
      '③第 3 句已有动词原形 have，主语是一个图书馆，用 Does，配 r1。不能把 Has 放在前面再接 have。\n' +
      '④第 4 句问钥匙在哪里。to the bike 只是说是哪种钥匙，主语 keys 是复数，用 Are，配 r2。',
    pitfall_summary:
      '看到 bike 是单数就按单数选，容易出错。问的是几把钥匙，不是一辆车。',
    core_understanding:
      '问身份、状态或位置常用 Is 或 Are。一般现在时里，问某人做不做某事常用 Do 或 Does。',
    extension_tip:
      '换成一把钥匙怎么问？（答：Is the key to the bike inside your coat pocket?）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '2x2 be-vs-do agreement matrix: l1 (singular + adj strict) → Is (r4); l2 (plural + verb grow) → Do (r5); l3 (singular + verb have) → Does (r1); l4 (plural head noun keys + prep phrase inside...) → Are (r2); Has (r3) is ungrammatical distractor',
    },
    verify: V_EXTRA,
  },

  // =========================================================================
  // 4. eng.sentence-skeleton (.6, .7, .8, .9)
  // =========================================================================
  {
    id: 'q.eng.sentence-skeleton.6',
    topic_id: 'eng.sentence-skeleton',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '易混副词辨析：It rained ______ last night, so the drivers could ______ see the road ahead.',
    options: [
      {
        key: 'A',
        label: 'hardly; hard',
        misconception:
          '你可能以为 hard 要加 -ly 才能说雨下得大。其实 hard 本身就可以作副词，hardly 是“几乎不”。',
      },
      {
        key: 'B',
        label: 'hardly; hardly',
        misconception:
          '第一空用 hardly，就变成昨晚几乎没下雨。再想想司机为什么看不清路。',
      },
      {
        key: 'C',
        label: 'hard; hard',
        misconception:
          'hard 没有否定的意思。要说司机“几乎看不清”，要用 hardly see。',
      },
      { key: 'D', label: 'hard; hardly' },
    ],
    correct_option: 'D',
    solving_tip:
      '想想雨下得大，会让司机看路更容易还是更困难。',
    explanation:
      '①昨晚雨下得很大，所以司机几乎看不清前方的路。\n' +
      '②rain hard 是“雨下得大”。A、B 的 hardly 表示“几乎不”，放这里就变成几乎没下雨。\n' +
      '③could hardly see 才是“几乎看不见”。A、C 的 hard 没有否定的意思。\n' +
      '④前面填 hard，后面填 hardly，选 D。',
    pitfall_summary:
      '不少副词有 -ly，容易以为 hardly 是 hard 加上 -ly，意思不变。其实两个词意思不同。',
    core_understanding:
      'hard 本身就能作副词，如 work hard 是“努力工作”。hardly work 是“几乎不工作”。',
    extension_tip:
      '“我几乎听不见你说话”怎么说？（答：I can hardly hear you.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'rained hard (adverb hard = heavily); could hardly see (adverb hardly = almost not)',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.sentence-skeleton.7',
    topic_id: 'eng.sentence-skeleton',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '用括号内单词的适当形式填空：Tina plays the violin very ______ (good), and her music always sounds wonderful.',
    accepted_answers: ['well'],
    case_sensitive: false,
    placeholder: '输入一个英文单词',
    misconception_hint:
      '这里说的是拉小提琴拉得怎么样。good 对应的副词是什么？',
    solving_tip:
      '空格说的是小提琴好，还是蒂娜拉得好？',
    explanation:
      '①蒂娜小提琴拉得很好，她的音乐总是很动听。\n' +
      '②空格说明 plays the violin 这个动作做得怎么样，需要副词。\n' +
      '③good 是形容词。表示动作做得好，通常用副词 well。\n' +
      '④填 well。读成 Tina plays the violin very well.',
    pitfall_summary:
      '后面 sounds wonderful 用形容词，因为说的是音乐听起来怎样。前面说拉得怎样，不能也用形容词。',
    core_understanding:
      'a good player 说的是一位好演奏者，play well 说的是演奏得好。',
    extension_tip:
      '“这首曲子听起来很棒”怎么说？（答：The piece sounds good.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'irregular adverb well modifies action verb plays (plays the violin very well)',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.sentence-skeleton.8',
    topic_id: 'eng.sentence-skeleton',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '下列句子中，形容词与副词（搭配系动词或实义动词）用法完全正确的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label: 'Grandma looked happily at her grandson when he won the prize.',
      },
      {
        key: 'B',
        label: 'Your weekend camping plan sounds really well!',
        misconception:
          '说计划听起来好，要说 sounds good。well 作形容词时常指身体健康，不是说计划好。',
      },
      {
        key: 'C',
        label: 'Emma works hard every day and never arrives late for class.',
      },
      {
        key: 'D',
        label: 'The freshly baked cookies in the kitchen smell wonderfully.',
        misconception:
          '这里不是说谁在闻饼干，而是说饼干闻起来怎样。要用形容词 wonderful。',
      },
    ],
    correct_options: ['A', 'C'],
    misconception_hint:
      '比较一下 looked at、sounds 和 smell。哪些说的是动作，哪些说明主语怎么样？再想想 hard 和 late 能不能作副词。',
    solving_tip:
      '逐句看是说人或东西怎么样，还是说动作怎么做。',
    explanation:
      '①A 的 looked at 是“看”这个动作，happily 说明怎么看，用得对。\n' +
      '②B 说计划听起来不错，用形容词 good。well 作形容词时常表示身体好，不用来评价计划。\n' +
      '③C 的 hard 说工作努力，late 说到得晚。两个词都能作副词，用得对。\n' +
      '④D 说饼干闻起来很香，smell 后接形容词 wonderful，不用 wonderfully。选 A、C。',
    pitfall_summary:
      'look at 是看某人，sound 和 smell 在这里却是说东西听起来或闻起来怎样，后面的词不能都加 -ly。',
    core_understanding:
      '要看动词在句子里的意思。look happy 是“看起来高兴”，look happily at someone 是“高兴地看着某人”。',
    extension_tip:
      '“这些饼干尝起来不错”怎么说？（答：These cookies taste good.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'A (look at + obj modified by adverb happily) and C (same-form adverbs hard, late modifying works, arrives) are correct; B and D misuse adverbs after linking verbs sound/smell',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.sentence-skeleton.9',
    topic_id: 'eng.sentence-skeleton',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '小琳在把“昨天下午同学们在阅览室里保持安静，并且安静地读了杂志”译成英文时，写下了以下 4 步句型与词性推导。请找出她**最早出错**的那一步，并选出正确的修改方案：',
    steps: [
      {
        id: 's1',
        label:
          '第 1 步（定时态与主语）：时间是“昨天下午（yesterday afternoon）”，全句用一般过去时，主语写作 The students。',
      },
      {
        id: 's2',
        label:
          '第 2 步（搭前半句“保持安静”）：keep 在此是系动词（保持某种状态），过去式为 kept，后面接形容词作表语，写作 The students kept quiet。',
      },
      {
        id: 's3',
        label:
          '第 3 步（搭后半句“安静地读了杂志”）：read 的过去式仍是 read；既然前后两处都表示“安静”，直接沿用同一个词 quiet，写作 and read magazines quiet。',
      },
      {
        id: 's4',
        label:
          '第 4 步（排句尾状语语序）：把地点 in the reading room 和时间 yesterday afternoon 按英语“先地点、后时间”的顺序依次挂在句末。',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label: '第 3 步不用改，应把第 2 步的 kept quiet 改成 kept quietly',
        misconception:
          'keep 在这里不是说怎么做事，而是说保持什么状态，所以用形容词 quiet。',
      },
      {
        key: 'B',
        label: '把第 3 步中的过去式 read 改为 readed，末尾仍保留形容词 quiet',
        misconception:
          'read 的过去式和原形拼写相同，不加 -ed。要说怎样读，还得用 quietly。',
      },
      {
        key: 'C',
        label: '把第 3 步末尾修饰动作的形容词 quiet 改为方式副词 quietly（and read magazines quietly）',
      },
      {
        key: 'D',
        label: '把第 3 步改为 and quiet read magazines（把形容词移到实义动词前面修饰动作）',
        misconception:
          '只把 quiet 移到 read 前面，它还是形容词。要说读得安静，得换成副词 quietly。',
      },
    ],
    correct_option: 'C',
    misconception_hint:
      '一个“安静”说的是保持什么状态，另一个说的是怎样读杂志。两处都该用形容词吗？',
    solving_tip:
      '前半句说保持什么状态，后半句说怎样读杂志。',
    explanation:
      '①第 1、2 步没错。yesterday afternoon 表示过去。kept 在这里表示“保持”，接形容词 quiet。A 改成 quietly 反而不对。\n' +
      '②第 3 步最先出错。说怎样读要用副词 quietly。B 的 readed 不对，read 的过去式仍写 read。D 只挪动 quiet，还是没换成副词。\n' +
      '③第 4 步先地点后时间，没错。选 C，改成 The students kept quiet and read magazines quietly in the reading room yesterday afternoon.',
    pitfall_summary:
      '中文两处都说“安静”，容易都填 quiet。试问“保持什么状态”和“怎么读”，就能分清。',
    core_understanding:
      'keep quiet 用形容词说状态，read quietly 用副词说动作的方式。',
    extension_tip:
      '“请保持安静，轻声说话”怎么说？（答：Please keep quiet and speak softly.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'Steps s1 and s2 (linking verb kept + adjective quiet) are correct; first error is step s3 using adjective quiet instead of manner adverb quietly to modify action verb read → fix with option C',
    },
    verify: V_EXTRA,
  },

  // =========================================================================
  // 5. eng.present-simple-3sg (.6, .7, .8, .9)
  // =========================================================================
  {
    id: 'q.eng.present-simple-3sg.6',
    topic_id: 'eng.present-simple-3sg',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '自然规律与不可数主语：The sun ______ in the east, and fresh milk ______ good for growing children.',
    options: [
      {
        key: 'A',
        label: 'rise; is',
        misconception:
          '说自然规律用一般现在时没错，但 The sun 是单数，rise 还要加 -s。',
      },
      { key: 'B', label: 'rises; is' },
      {
        key: 'C',
        label: 'rises; are',
        misconception:
          '别看句末的 children 是复数，主语是 fresh milk。milk 不可数，要用 is。',
      },
      {
        key: 'D',
        label: 'is rising; are',
        misconception:
          '这里说的是每天都发生的事，不是太阳此刻正在升起。后半句说的是牛奶，要用 is。',
      },
    ],
    correct_option: 'B',
    solving_tip:
      '前半句说的是自然规律吗？后半句的 milk 能直接按个数吗？',
    explanation:
      '①太阳从东方升起，新鲜牛奶有益于孩子成长。\n' +
      '②说自然规律用一般现在时，不用 D 的 is rising。The sun 是第三人称单数，要用 rises，不能像 A 那样用 rise。\n' +
      '③fresh milk 是不可数名词，作主语时用 is。C、D 的 are 都不合适。\n' +
      '④两空填 rises 和 is，选 B。',
    pitfall_summary:
      '牛奶可以有很多，但 milk 这个词仍不可数。别被句末的复数 children 带着选了 are。',
    core_understanding:
      '一般现在时里，单个人或事物作主语时常用第三人称单数形式。不可数名词作主语时也一样。',
    extension_tip:
      '如果主语换成 Two glasses，be 用什么形式？（答：are。现在说的是两个杯子。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'general truth & natural law take present simple: unique singular subject The sun → rises; uncountable subject fresh milk → singular copula is',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.present-simple-3sg.7',
    topic_id: 'eng.present-simple-3sg',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【病句辨析】判断句子是否正确：“Everyone in our class enjoy reading science fiction stories.”',
    correct_boolean: false,
    misconception_hint:
      'Everyone 可以译成“大家”，也可以译成“每一个人”。英语里这个词作主语时按单数还是复数看？',
    solving_tip:
      '先遮住 in our class，看看主语是哪一个词。',
    explanation:
      '①这句话说班里的每个人都喜欢读科幻故事。\n' +
      '②in our class 只说明是哪里的每个人，主语是 Everyone。\n' +
      '③Everyone 虽然说到很多人，英语却把它当作一个个单独的人。一般现在时里，enjoy 要变成 enjoys。\n' +
      '④应该说 Everyone in our class enjoys reading science fiction stories. 原句不对。',
    pitfall_summary:
      '中文把 everyone 译成“大家”，容易当成复数。不妨换成“每一个人”来想。',
    core_understanding:
      'everyone、someone、nobody 这些代词作主语时，谓语通常用单数形式。',
    extension_tip:
      '如果改成 All the students 呢？（答：All the students enjoy reading science fiction stories.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'indefinite pronoun Everyone is grammatically 3rd-person singular → requires enjoys, not base form enjoy',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.present-simple-3sg.8',
    topic_id: 'eng.present-simple-3sg',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '用括号内动词的第三人称单数形式填空：My little sister always ______ (carry) a yellow water bottle to school every morning.',
    accepted_answers: ['carries'],
    case_sensitive: false,
    placeholder: '输入一个英文单词',
    misconception_hint:
      'My little sister 是一个人。再看 carry 末尾的 y 前是元音字母还是辅音字母。',
    solving_tip:
      '先找表示习惯的词，再看 carry 的 y 前面是什么字母。',
    explanation:
      '①妹妹每天早晨都带一个黄色水瓶去上学。\n' +
      '②always 和 every morning 都说明这是习惯，用一般现在时。My little sister 是第三人称单数。\n' +
      '③carry 结尾的 y 前是辅音字母 r，先改 y 为 i，再加 -es。\n' +
      '④填 carries。My little sister always carries a yellow water bottle to school every morning.',
    pitfall_summary:
      '不要直接写 carrys。比较 carry 和 play，看看 y 前面的字母。',
    core_understanding:
      '辅音字母加 y 结尾时，变第三人称单数常把 y 改成 i 再加 -es。元音字母加 y 时通常直接加 -s。',
    extension_tip:
      '“弟弟每天都玩球”怎么说？（答：My little brother plays ball every day.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '3sg subject My little sister + habitual always/every morning → present simple 3sg; consonant + y verb carry → carries',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.present-simple-3sg.9',
    topic_id: 'eng.present-simple-3sg',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '围绕动词 watch（观看），一般现在时的肯定、否定与疑问句有着截然不同的变形。请把左侧 4 个句子与右侧唯一正确的动词形式配对（右侧有 1 个错误形式干扰项）：',
    left_items: [
      {
        id: 'l1',
        label: 'Does your grandpa ______ sports news on TV after dinner?',
      },
      {
        id: 'l2',
        label: 'Leo loves basketball, so he always ______ games on Saturday mornings.',
      },
      {
        id: 'l3',
        label: 'Emma goes to bed early, so she ______ late-night shows at all.',
      },
      {
        id: 'l4',
        label: 'My parents are busy on weekdays, so they ______ any TV shows at night.',
      },
    ],
    right_options: [
      { id: 'r1', label: 'watches' },
      { id: 'r2', label: 'doesn’t watches' },
      { id: 'r3', label: 'don’t watch' },
      { id: 'r4', label: 'watch' },
      { id: 'r5', label: 'doesn’t watch' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r4' },
      { left_id: 'l2', right_id: 'r1' },
      { left_id: 'l3', right_id: 'r5' },
      { left_id: 'l4', right_id: 'r3' },
    ],
    misconception_hint:
      '句中有 Does 或 doesn’t 时，后面的动词要不要加 -es？再和主语是 he 的肯定句比一比。',
    solving_tip:
      '先找已有 Does 的句子，再看谁在看、谁不看。',
    explanation:
      '①第 1 句已有 Does，后面要用原形 watch，配 r4。\n' +
      '②第 2 句说里奥喜欢篮球。主语 he 是第三人称单数，肯定句里的 watch 加 -es 变成 watches，配 r1。\n' +
      '③第 3 句说早睡，所以根本不看深夜节目。she 后用 doesn’t watch，配 r5。r2 的 doesn’t watches 多加了 -es。\n' +
      '④第 4 句的 any 和句意提示这里是否定句。they 指父母两人，用 don’t watch，配 r3。',
    pitfall_summary:
      '看到 she 就给 watch 加 -es，容易忘记前面已有 doesn’t。',
    core_understanding:
      '比较 He watches. 和 He doesn’t watch. 用了 does 或 doesn’t，后面的动词就用原形。',
    extension_tip:
      '“她看电视吗”怎么问？（答：Does she watch TV?）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'l1 (Does + 3sg subject) → base watch (r4); l2 (3sg affirmative he always...) → watches (r1); l3 (3sg negative with NPI at all) → doesn’t watch (r5); l4 (plural negative they ... any) → don’t watch (r3); doesn’t watches (r2) is ungrammatical double-3sg distractor',
    },
    verify: V_EXTRA,
  },

  // =========================================================================
  // 6. eng.past-simple-irregular (.6, .7, .8, .9)
  // =========================================================================
  {
    id: 'q.eng.past-simple-irregular.6',
    topic_id: 'eng.past-simple-irregular',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '过去时 was/were 与 did 辨析：— ______ you busy with the school art show yesterday afternoon?  — Yes, so I ______ go to football practice.',
    options: [
      { key: 'A', label: 'Were; didn’t' },
      {
        key: 'B',
        label: 'Did; didn’t',
        misconception:
          'busy 是形容词，不能直接用 Did 来问。现在问 Are you busy?，换成昨天就用 Were。',
      },
      {
        key: 'C',
        label: 'Were; wasn’t',
        misconception:
          '说“没去”要否定的是动词 go。用 didn’t go，不能直接把 go 放在 wasn’t 后面。',
      },
      {
        key: 'D',
        label: 'Are; don’t',
        misconception:
          '别只看 busy 和 go，还要看 yesterday afternoon。问句和答句都在说昨天的事。',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '先圈出 yesterday afternoon，再看两个空后面的 busy 和 go。',
    explanation:
      '①问的是昨天下午是不是忙着准备学校艺术展。回答说是，所以没去参加足球训练。\n' +
      '②昨天下午是过去，D 用了现在时。busy 是形容词，主语是 you，用 Were 提问，不用 B 的 Did。\n' +
      '③答句有动词 go，表示“没去”要说 didn’t go。C 的 wasn’t 后不能直接接 go。\n' +
      '④前面是 Were you busy，后面是 I didn’t go，选 A。',
    pitfall_summary:
      '说“忙”要用 be busy，说“去”却直接用动词 go。别在两处都用 be。',
    core_understanding:
      '一般过去时里，be 的问句把 was 或 were 提到主语前。否定实义动词用 didn’t 加原形。',
    extension_tip:
      '“昨天下午我不忙”怎么说？（答：I wasn’t busy yesterday afternoon.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'past simple: Were + you + adjective phrase busy with... (no lexical verb); didn’t + base verb go',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.past-simple-irregular.7',
    topic_id: 'eng.past-simple-irregular',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【病句辨析】判断句子是否正确：“Yesterday afternoon, Mum cut a watermelon in the kitchen, and my sister read a story to me.”',
    correct_boolean: true,
    misconception_hint:
      '昨天发生的事要用过去式。cut 和 read 的过去式一定要加 -ed 吗？',
    solving_tip:
      '先看时间，再想 cut 和 read 的过去式怎么写。',
    explanation:
      '①昨天下午妈妈在厨房切了一个西瓜，姐姐给我读了一个故事。\n' +
      '②Yesterday afternoon 表示过去。cut 的过去式还是 cut，不能按现在的习惯写 cuts。\n' +
      '③read 的过去式也写成 read，只是读音变了，和 red 同音。\n' +
      '④两个动词虽然看起来都没变，其实都是过去式。原句正确。',
    pitfall_summary:
      '过去式不一定有 -ed。只看单词的样子，容易误以为这句没有用过去时。',
    core_understanding:
      'cut 的原形和过去式读写都一样。read 的原形和过去式拼写一样，读音不同。',
    extension_tip:
      '“昨天我读了一本书”里的 read 怎么读？（答：I read a book yesterday. 这里的 read 和 red 同音。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'irregular verbs cut (cut-cut-cut) and read (read-read-read, pronounced /red/) have past forms identical in spelling to base forms',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.past-simple-irregular.8',
    topic_id: 'eng.past-simple-irregular',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '连词成句：“上周末你们一家人在乡下做了什么？”请把下列词块排成语法正确的一般过去时特殊疑问句：',
    items: [
      { id: 'w4', label: 'do' },
      { id: 'w6', label: 'last weekend?' },
      { id: 'w2', label: 'did' },
      { id: 'w5', label: 'in the countryside' },
      { id: 'w1', label: 'What' },
      { id: 'w3', label: 'your family' },
    ],
    correct_order: ['w1', 'w2', 'w3', 'w4', 'w5', 'w6'],
    misconception_hint:
      'did 和 do 哪个用来提问，哪个表示“做”？再看看哪个词块带问号。',
    solving_tip:
      '句中有 did 和 do，哪个用来提问，哪个表示“做”？',
    explanation:
      '①问上周末做了什么，先放 What（w1）。事情发生在过去，接助动词 did（w2）。\n' +
      '②接着放主语 your family（w3）。有了 did，表示“做”的动词用原形 do（w4）。\n' +
      '③句末先说地点 in the countryside（w5），再说时间 last weekend?（w6）。\n' +
      '④按 w1 → w2 → w3 → w4 → w5 → w6 读：What did your family do in the countryside last weekend?',
    pitfall_summary:
      'did 和 do 放在同一句里并不多余。去掉 do，句子就少了表示“做”的动词。',
    core_understanding:
      '问过去做了什么，常用 What did 加主语，再接原形 do。',
    extension_tip:
      '“你昨天做了什么”怎么问？（答：What did you do yesterday?）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'past simple Wh-question word order: What (w1) + past auxiliary did (w2) + subject your family (w3) + lexical base verb do (w4) + place in the countryside (w5) + time last weekend? (w6)',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.past-simple-irregular.9',
    topic_id: 'eng.past-simple-irregular',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '小航在做过去时句型转换与续写题“把 Peter caught a big fish by the lake two hours ago. 改为一般疑问句并作否定回答，再续写一句‘他只在湖边拍了一些照片（take some photos）’”时，写下了以下 4 步。请找出他**最早出错**的那一步，并选出正确的修改方案：',
    steps: [
      {
        id: 's1',
        label:
          '第 1 步（确定时态）：原句末尾有明确的过去时间标志 two hours ago（两小时前），改写与续写都必须使用一般过去时。',
      },
      {
        id: 's2',
        label:
          '第 2 步（改一般疑问句）：caught 是实义动词 catch 的过去式，句首请出助动词 Did，并把 caught 还原为原形 catch：Did Peter catch a big fish by the lake two hours ago?',
      },
      {
        id: 's3',
        label:
          '第 3 步（作简略否定回答）：用人称代词 he 代替单数男性人名 Peter，搭配过去时否定助动词 didn’t，答句写作：No, he didn’t.',
      },
      {
        id: 's4',
        label:
          '第 4 步（续写肯定补充句）：本句是肯定陈述句，没有助动词 did，动词 take 要变过去式，直接按规则去 e 加 -ed 写作：He only taked some photos by the lake.',
      },
    ],
    error_step_id: 's4',
    correction_options: [
      {
        key: 'A',
        label: '把第 4 步中的错词 taked 改为不规则过去式 took（He only took some photos by the lake.）',
      },
      {
        key: 'B',
        label: '因为主语 He 是第三人称单数，把第 4 步中的 taked 改为 takes',
        misconception:
          '看到 He 就写 takes，忘了事情发生在两小时前。应该用过去式。',
      },
      {
        key: 'C',
        label: '像第 2 步一样把动词打回原形，把第 4 步中的 taked 改为原形 take',
        misconception:
          '前面的问句有 Did，所以用动词原形。第 4 步是另一个肯定句，没有 did，要用过去式。',
      },
      {
        key: 'D',
        label: '其实第 2 步就已经错了，应把 Did Peter catch 改为 Was Peter catch',
        misconception:
          'catch 是动词。问过去有没有钓到鱼，用 Did Peter catch，不能把 Was 和原形 catch 放在一起。',
      },
    ],
    correct_option: 'A',
    misconception_hint:
      '先看问句里 Did 后的动词，再看看第 4 步。take 的过去式是直接加 -ed 吗？',
    solving_tip:
      '先找哪几句有 did，再检查每个过去式的拼写。',
    explanation:
      '①前 3 步都对。two hours ago 表示过去。问句用 Did Peter catch，不能像 D 那样用 Was 接 catch。否定简答是 No, he didn’t.\n' +
      '②第 4 步最先出错。说的是两小时前拍了照，不能用 B 的现在时 takes。这个肯定句里没有 did，也不能像 C 那样用原形 take。\n' +
      '③take 的过去式是 took，不是 taked。改成 He only took some photos by the lake. 选 A。',
    pitfall_summary:
      '前一句用了 didn’t，不代表下一句也能用动词原形。每个句子要分开看。',
    core_understanding:
      '一般过去时里，有助动词 did 的问句用动词原形。肯定句中要看动词的过去式怎么变。',
    extension_tip:
      '“彼得拍照了吗”怎么问？（答：Did Peter take any photos?）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'Steps s1, s2 (Did Peter catch...), and s3 (No, he didn’t.) are completely grammatical; first error is step s4 regularizing irregular verb take as taked instead of took → option A',
    },
    verify: V_EXTRA,
  },

  // =========================================================================
  // 7. eng.future-and-modals (.6, .7, .8, .9)
  // =========================================================================
  {
    id: 'q.eng.future-and-modals.6',
    topic_id: 'eng.future-and-modals',
    role: 'practice',
    question_type: 'choice',
    prompt:
      'There be 将来时与单复数：Look at the school notice! There ______ an English singing competition next Tuesday.',
    options: [
      {
        key: 'A',
        label: 'is going to have',
        misconception:
          '中文说“有”，容易想到 have。这里说将有一场比赛，应该保留 There be 里的 be。',
      },
      {
        key: 'B',
        label: 'are going to be',
        misconception:
          '只看 going to be 还不够。后面说的是一场比赛，所以前面要用 is。',
      },
      {
        key: 'C',
        label: 'will have',
        misconception:
          'will 后接动词原形没错，但这里说将有活动，要说 There will be，不是 There will have。',
      },
      { key: 'D', label: 'is going to be' },
    ],
    correct_option: 'D',
    solving_tip:
      '先看通知说什么时候有比赛，再数一数有几场。',
    explanation:
      '①学校通知说下周二有一场英语歌唱比赛。\n' +
      '②说将要有活动，可以用 There is going to be 或 There will be。A、C 把 be 换成了 have，都不对。\n' +
      '③an English singing competition 是一场比赛，用 is，不能用 B 的 are。\n' +
      '④填 is going to be，选 D。',
    pitfall_summary:
      '中文说“有比赛”，容易想到 have。这里说的是将有一场比赛，There be 中的 be 要保留。',
    core_understanding:
      '用 There is going to be 表示将有一场活动。多场活动用 There are going to be。',
    extension_tip:
      '两场比赛呢？（答：There are going to be two competitions.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'future existential with be going to + singular noun phrase (an English singing competition) → There is going to be',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.future-and-modals.7',
    topic_id: 'eng.future-and-modals',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '用 will 的否定形式和括号内的词填空（可用缩写）：Don’t worry, Mum. I ______ (not / be) late for school tomorrow. I will go to bed early tonight.',
    accepted_answers: [
      "won't be",
      'won’t be',
      'will not be',
    ],
    case_sensitive: false,
    placeholder: '输入两到三个英文单词',
    misconception_hint:
      '先想 will not 怎么缩写。再想想 I am late 加上 will not 后，am 要换回什么形式？',
    solving_tip:
      '看 tomorrow，再想想“迟到”是 late 还是 be late。',
    explanation:
      '①孩子说：“妈妈别担心，我明天上学不会迟到。今晚我会早点睡。”明天的事可以用 will 来说。\n' +
      '②late 是形容词，不能单独接在 will 后面。“迟到”要说 be late。\n' +
      '③否定用 will not，也可以缩写成 won’t。后面都接原形 be。\n' +
      '④填 will not be 或 won’t be。例如 I won’t be late for school tomorrow.',
    pitfall_summary:
      '平时说 I am late，容易照搬成 I won’t am late。用了 won’t，就要把 am 换回 be。',
    core_understanding:
      'will 不随主语变化，后面接动词原形。will not 缩写成 won’t，不是 willn’t。',
    extension_tip:
      '“明天天气不会冷”怎么说？（答：It won’t be cold tomorrow.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'future negative with will: will not / won’t + base form be (be late is copula + adjective); never willn’t, won’t am, or won’t late',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.future-and-modals.8',
    topic_id: 'eng.future-and-modals',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '连词成句：“明天下午市图书馆将有一场科学讲座吗？”请把下列词块排成正确的一般疑问句：',
    items: [
      { id: 'f3', label: 'a science talk' },
      { id: 'f1', label: 'Is there' },
      { id: 'f5', label: 'tomorrow afternoon?' },
      { id: 'f2', label: 'going to be' },
      { id: 'f4', label: 'in the city library' },
    ],
    correct_order: ['f1', 'f2', 'f3', 'f4', 'f5'],
    misconception_hint:
      '从 There is going to be 开始，把 is 移到 there 前面。再找地点和带问号的时间短语。',
    solving_tip:
      '先说“将有一场讲座”，再把这句话改成问句。',
    explanation:
      '①从 There is going to be 开始，把 is 移到 there 前面提问。先放 Is there（f1），再放 going to be（f2）。\n' +
      '②将有什么？一场科学讲座，所以接 a science talk（f3）。\n' +
      '③再放地点 in the city library（f4），最后放时间 tomorrow afternoon?（f5）。\n' +
      '④按 f1 → f2 → f3 → f4 → f5 读：Is there going to be a science talk in the city library tomorrow afternoon?',
    pitfall_summary:
      '别把 a science talk 插进 Is there 和 going to be 之间。先读完“将会有”，再说有什么。',
    core_understanding:
      '把 There is going to be 改成一般疑问句，只要把 is 提到 there 前面，后面的 be 不变。',
    extension_tip:
      '用 will 怎么问明天有没有讲座？（答：Will there be a talk tomorrow?）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'future existential yes/no question order: Is there + going to be + subject (a science talk) + place (in the city library) + time (tomorrow afternoon?)',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.future-and-modals.9',
    topic_id: 'eng.future-and-modals',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '将左侧 4 个情态动词或一般将来时句子与右侧唯一正确的表达配对，注意区分“不必”与“严禁”，并避开中式英语陷阱（右侧有 1 个错误表达干扰项）：',
    left_items: [
      {
        id: 'l1',
        label:
          '— Must we wear school uniforms on Saturday’s field trip?  — No, you ______; sportswear is fine.',
      },
      {
        id: 'l2',
        label:
          'Danger! That machine is still running—he ______ put his hand inside it!',
      },
      {
        id: 'l3',
        label:
          'Good news! Experts say ______ two new subway lines in our city in three years.',
      },
      {
        id: 'l4',
        label:
          'My cousin and I have packed our tents, and we ______ camp by the lake this weekend.',
      },
    ],
    right_options: [
      { id: 'r1', label: 'there will be' },
      { id: 'r2', label: 'are going to' },
      { id: 'r3', label: 'needn’t' },
      { id: 'r4', label: 'there will have' },
      { id: 'r5', label: 'mustn’t' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r5' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r2' },
    ],
    misconception_hint:
      '穿运动服也行，是“不必穿校服”还是“不许穿校服”？再看看表示危险的那一句，语气一样吗？',
    solving_tip:
      '先分清“不必”和“不许”，再看后两句是说将有什么还是打算做什么。',
    explanation:
      '①第 1 句说穿运动服也行，所以不必穿校服。用 needn’t，配 r3。\n' +
      '②第 2 句有 Danger! 机器还在转，不许把手伸进去，用 mustn’t，配 r5。主语 he 也不能接 are going to。\n' +
      '③第 3 句说三年后将有两条新地铁线，用 there will be，配 r1。r4 的 there will have 把两种说法混在一起了。\n' +
      '④第 4 句说帐篷已经收好了，说明早已计划去露营。主语 we 后用 are going to，配 r2。',
    pitfall_summary:
      '回答 Must we...? 时，先想“不做行不行”。可以不做用 needn’t，禁止做才用 mustn’t。',
    core_understanding:
      '说某地将有什么用 there will be，说人打算做什么可以用 be going to 加动词原形。',
    extension_tip:
      '“你不必等我”和“你不许在这儿游泳”怎么说？（答：You needn’t wait for me. 和 You mustn’t swim here.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'l1 (negative reply to Must we...? meaning not necessary) → needn’t (r3); l2 (safety prohibition with singular he + base put) → mustn’t (r5); l3 (future existential with in three years + noun phrase) → there will be (r1); l4 (planned future action we + base camp) → are going to (r2); there will have (r4) is Chinglish distractor',
    },
    verify: V_EXTRA,
  },
];

export const SLICE_EXPANSION: SeedSliceExpansion = {
  sliceId: 'english-part1',
  topicIds: [
    'eng.pronouns-cases',
    'eng.nouns-count-plural',
    'eng.be-vs-aux-do',
    'eng.sentence-skeleton',
    'eng.present-simple-3sg',
    'eng.past-simple-irregular',
    'eng.future-and-modals',
  ],
  enrichments: ENRICHMENTS,
  extraQuestions: EXTRA_QUESTIONS,
};


