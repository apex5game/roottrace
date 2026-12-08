import type { SeedSliceExpansion } from './validate-slice.ts';

const V_EXTRA = {
  status: 'blind_solved' as const,
  reviewer: 'RootTrace 英语教研扩充组（双人核验）',
  date: '2026-12-07',
};

export const SLICE_EXPANSION: SeedSliceExpansion = {
  sliceId: 'english-part2',
  topicIds: [
    'eng.present-perfect',
    'eng.passive-voice',
    'eng.non-finite-verbs',
    'eng.wh-question-order',
    'eng.object-clause',
    'eng.adverbial-clause',
    'eng.relative-clause',
  ],
  enrichments: {
    // =========================================================================
    // 1. eng.present-perfect (q.eng.present-perfect.1 .. 5)
    // =========================================================================
    'q.eng.present-perfect.1': {
      solving_tip:
        '先圈出前后两句的时间标志词：前半句是表示次数经历的 three times，后半句是具体过去时间 last month，两句时态不一样！',
      explanation:
        '① 读懂句意：“格林先生去过北京三次，上个月他又去了一次。”\n② 判前半句：three times（三次）强调到目前为止的人生经历，且人已经回来了，要用现在完成时 has been（to）；A 项 has gone 表示“去了还没回来”，无法说“去了三次还没回”，D 项 went 不能体现截至目前的累计经历。\n③ 判后半句：last month（上个月）是明确的过去时间状语，与现在完成时互斥，必须用一般过去时 went，排除 C 项。\n④ 代入验算：Mr. Green has been to Beijing three times, and he went there again last month，语境与时态完全吻合，故选 B。',
      pitfall_summary:
        '最容易踩两个错误：① 分不清 has been to（去过已回）与 has gone to（去了未回）；② 看到前半句用现在完成时，后半句忽略了 last month 也跟着误选完成时。',
      core_understanding:
        '记牢两句口诀：“去过已回 been，去了未回 gone”；一旦出现 last month / yesterday / ago 等具体过去时间，一律回归一般过去时。',
      extension_tip:
        '家长追问：如果把后半句的 last month 去掉，改成“他去北京出差了，现在人还在北京没回来”，应该怎么说？（答：He has gone to Beijing. 表示去了某地尚未返回。）',
    },
    'q.eng.present-perfect.2': {
      solving_tip:
        '先圈出时间段 for three years 和后半句的 still helps me（现在仍在使用），立刻确定“现在完成时 + 延续性动词”。',
      explanation:
        '① 读懂句意：“这本词典我已经拥有三年了，现在它仍然对我帮助很大。”\n② 定准时态：for three years（长达三年）加上 still helps me，说明状态从三年前一直持续到现在，必须用现在完成时，先排除一般过去时的 B（bought）和 D（had）。\n③ 检查动词延续性：C 项中的 buy（买）是付钱那一秒就结束的瞬间动词，不能持续三年；要把“买”转化为“拥有（have）”，其现在完成时结构是助动词 have + 过去分词 had，即 have had。\n④ 自检核对：前一个 have 是完成时助动词，后一个 had 是“拥有”的过去分词，接 for three years 完全合乎语法，故选 A。',
      pitfall_summary:
        '最高频错误是按中文“我买了三年了”直译成 have bought for three years；另一个误区是看到 have had 觉得两个词重复而不敢选。',
      core_understanding:
        '“买（buy）”是一瞬间的动作，“拥有（have）”才是能持续三年的状态；遇到 for + 时间段，瞬间动词必须“变身”为延续状态。',
      extension_tip:
        '家长追问：把主语 I 换成 My sister，“我姐姐买这辆自行车两年了”怎么说？（答：My sister has had this bike for two years. 注意三单用 has had！）',
    },
    'q.eng.present-perfect.3': {
      solving_tip:
        '看空格后面的 2015：它是日历上的一个“起始年份点”，而不是“多少年”的长度，由此直接区分 since 和 for。',
      explanation:
        '① 读懂句意：“我叔叔自从 2015 年起就一直当数学老师。”\n② 区分介词分工：在现在完成时中，since 意为“自从……以来”，后面接过去的某个“时间起点”（如 2015、last week、he was twenty）；for 意为“长达……”，后面接“一段时间长度”（如 ten years、three months）。\n③ 对号入座：2015 是一个具体的起始年份（时间点），因此空格处应填 since。\n④ 反向验算：如果题目写的是 ten years（十年），才填 for；此处 2015 前填 since 读作 has worked ... since 2015，语法与句意均正确。',
      pitfall_summary:
        '学生常不看空格后是“点”还是“段”就凭感觉乱填，或者把“2015”误当成一段时间而填成 for 2015。',
      core_understanding:
        '数轴记忆法：since 钉住数轴左端的“起点”（自从某时起），for 量出数轴中间的“长度”（持续了多久）。',
      extension_tip:
        '家长追问：如果空格后面改成 ten years ago（十年前），该填 since 还是 for？（答：填 since！“十年前”是过去的时间点，since ten years ago = for ten years。）',
    },
    'q.eng.present-perfect.4': {
      solving_tip:
        '抓住对话里的两条线索：can’t find him anywhere（现在不在眼前）和 back in an hour（一小时后才回），判断他人回来了没有。',
      explanation:
        '① 读懂对话：“——汤姆在哪儿？我到处都找不到他。——他去图书馆了，一小时后回来。”\n② 分析状态：找不到他、一小时后才回来，说明他“已经去了图书馆，目前人在图书馆或在路上，还没回来”，对现在造成的结果就是“人不在这儿”，应用现在完成时。\n③ 辨析选项：A 项 has been (to) 表示“去过且已回来”，与“找不到他”矛盾；B 项 has gone (to) 表示“去了还没回”，完全契合语境；C 项一般现在时 goes 和 D 项将来时 will go 都解释不了他此刻为什么不在场。\n④ 代入核验：He has gone to the library 与前后句逻辑严密，故选 B。',
      pitfall_summary:
        '很多同学一看到 to the library 就顺手选平时背得最熟的 has been to，忽略了上下文“人此刻不在场”的关键语境。',
      core_understanding:
        '看人现在在哪儿：人在现场聊经历用 have/has been to（去过已回）；人不在现场去某地了用 have/has gone to（去了未回）。',
      extension_tip:
        '家长追问：为什么一般不说“I have gone to the library”？（答：说话人“我”正在现场开口说话，不可能“去了还没回来”，第一人称通常只用 I have been to…。）',
    },
    'q.eng.present-perfect.5': {
      solving_tip:
        '先对比原句和改写句的时间词：原句是 a week ago（过去点），改写句变成了 for a week（持续段），赶紧检查瞬间动词 borrow 能不能直接保留！',
      explanation:
        '① 读懂原句：“我一周前从图书馆借了这本书。”同义转换为：“这本书我已经借来保存一周了。”\n② 识别瞬间陷阱：原句动词 borrow（借入）是从管理员手里接过书那一刻就完成的瞬间动作，绝不能与表示持续一周的 for a week 连用（不能填 borrowed）。\n③ 转换延续动词：把“借进来”转化为“借来保存着、留着”，对应延续性动词 keep；空格前已有完成时助动词 have，因此把 keep 变成过去分词 kept（填 had 表“拥有了一周”在语法上也可接受，图书馆借书语境下首选 kept）。\n④ 复查拼写：keep 的过去分词是不规则变化 kept（不是 keeped），整句 I have kept this book for a week 准确无误。',
      pitfall_summary:
        '两大高频失分点：① 直接把原句的 borrowed 照抄进空格，犯了“瞬间动词 + for 时间段”的语法错误；② 想到了 keep，却把过去分词错拼成 keeped。',
      core_understanding:
        '八年级必背四大“瞬间变延续”：buy → have（买变有），borrow → keep（借变留），leave → be away（离变不在），begin → be on（开始变上映）。',
      extension_tip:
        '家长追问：“电影五分钟前开始了（The movie began five minutes ago）”如果改用持续时间段 for five minutes 该怎么表达？（答：The movie has been on for five minutes. 瞬间动词开始要换成上映延续状态！）',
    },

    // =========================================================================
    // 2. eng.passive-voice (q.eng.passive-voice.1 .. 5)
    // =========================================================================
    'q.eng.passive-voice.1': {
      solving_tip:
        '先看两空的主语（library 图书馆、books 书）能不能自己发出动作，再分别圈出时间词 last year 和 every week 定准时态。',
      explanation:
        '① 读懂句意：“市里的新图书馆是去年建成的，每周都有成千上万本书被借阅。”\n② 第一空三步判：主语 library 是“被建造”的承受者 → 用被动 be + built；时间是 last year（去年）→ 用一般过去时；主语单数 → was built（排除 A、B、C）。\n③ 第二空三步判：主语 thousands of books 是“被借走”的承受者 → 用被动 be + borrowed；时间是 every week（每周常规）→ 用一般现在时；books 是复数 → are borrowed。\n④ 核对形式：build 的过去分词是 built（C 项 was build 错用原形），borrow 的过去分词是 borrowed，两空合起来选 D。',
      pitfall_summary:
        '最容易错在：① 只看时间词直接选主动语态；② 记住了用 be 动词，后面却忘了把 build 变成过去分词 built（误选 was build）。',
      core_understanding:
        '被动语态铁三角口诀：“一判主被动（锁住 be + done），二看时间词（定准时态），三查主语单复数（选准 was/were 或 is/are）”。',
      extension_tip:
        '家长追问：如果把第一句的 last year 改成 next year（明年），第一空该填什么？（答：will be built，一般将来时的被动语态。）',
    },
    'q.eng.passive-voice.2': {
      solving_tip:
        '看到句中的动词 happen（发生），立刻敲响警钟：回想一下“发生、举行、出现”这类不及物动词到底有没有被动语态？',
      explanation:
        '① 诊断原句：小明想表达“昨天这里发生了一起小事故”，写成了 was happened。\n② 剖析词性：happen 是不及物动词（后面不能接宾语），在英语中“某事发生了”就是主语自己发生，不存在“某事被别人发生”的语法结构，因此 happen 永远没有被动语态！\n③ 给出正解：结合过去时间词 yesterday，直接用主动语态的一般过去时即可，正确句子为：A small accident happened here yesterday.\n④ 结论核对：原句多加了 was 构成错误被动，因此判断为“错误（false）”。',
      pitfall_summary:
        '学生受中文“事故发生了”或看到主语是物（accident）的惯性影响，以为凡是“物作主语”都要用 be + done，结果误造出 was happened。',
      core_understanding:
        '不是所有“物作主语”的句子都用被动！记住“四不被动”高频词：happen（发生）、take place（举行）、appear/disappear（出现/消失）、belong to（属于）。',
      extension_tip:
        '家长追问：“这个精彩的故事发生在十年前”用英语怎么说？能不能写成被动形式 was happened 呢？（答：绝对不能！happen 没有被动语态，应直接说 This great story happened ten years ago.）',
    },
    'q.eng.passive-voice.3': {
      solving_tip:
        '先圈主语 A new bridge（新桥）判断主动还是被动，再圈句末的将来时间词 next year（明年）确定一般将来时结构。',
      explanation:
        '① 读懂句意：“明年这条河上将修建一座新桥。”\n② 判主被动：主语 A new bridge（桥）不会自己建自己，是“被修建”的承受者，必须用被动语态（be + built），先排除主动语态的 A 项（will build）。\n③ 定时态结构：句末有 next year（明年），属于一般将来时，要用“will + 动词原形”；把被动公式 be + done 放进 will 后面，be 保持原形，拼装出 will + be + built（排除一般现在时的 B 项）。\n④ 排查漏词：D 项 will built 漏掉了中间必不可少的原形 be，语法不成立；故正确答案为 C。',
      pitfall_summary:
        '做一般将来时被动语态时，十个错题里有八个是漏写了中间的 be，直接把 will 和过去分词拼成 will built！',
      core_understanding:
        'will 是助动词/情态动词，后面永远只能跟动词原形；所以在被动语态里必须请原形 be 来搭桥：will + be + 过去分词。',
      extension_tip:
        '家长追问：把 will 换成情态动词 can，“这座桥今年能建成”该怎么说？（答：The bridge can be built this year. 情态动词被动也是“情态动词 + be + done”。）',
    },
    'q.eng.passive-voice.4': {
      solving_tip:
        '先找出谁是“被修建”的主语放在句首，再按“be 动词 + 过去分词 + by + 动作执行者”的标准顺序一块块拼装。',
      explanation:
        '① 确定主语：“长城”是句子的核心主语和动作承受者，因此大写开头的 The Great Wall 排第 1 位。\n② 拼装谓语：被动语态必须是“be 动词在前、过去分词在后”，长城是单数且修建于过去，所以 was 排第 2 位，built 排第 3 位，构成 was built。\n③ 引出执行者：在被动句中，“由某人……”用介词 by 引出，所以 by 排第 4 位，后面紧跟执行者 ancient Chinese people 排第 5 位。\n④ 通读验算：The Great Wall was built by ancient Chinese people.（长城是由古代中国人修建的），语序地道、结构完整。',
      pitfall_summary:
        '最容易把过去分词 built 和助动词 was 的先后顺序排反（错排成 built was），或者把介词 by 放错到执行者后面（错排成 ancient Chinese people by）。',
      core_understanding:
        '被动句标准骨架：“承受者（主语）+ be + 过去分词 + by + 执行者”。记住 be 永远站在过去分词前面当“排头兵”，by 永远领着执行者。',
      extension_tip:
        '家长追问：如果把这句被动句还原成主动语态“古代中国人修建了长城”，英语应该怎么说？（答：Ancient Chinese people built the Great Wall. 执行者回到句首作主语！）',
    },
    'q.eng.passive-voice.5': {
      solving_tip:
        '别被主语 sports meeting（运动会）迷惑！先看选项里的核心短语 take place（举行），想一想它能不能变成被动语态。',
      explanation:
        '① 读懂句意：“学校运动会将于下周五举行。”\n② 识别特殊短语：take place（举行、发生）和 happen 一样，是不及物动词短语，在英语里绝对没有被动语态！因此凡是带 be taken place 的 B、C、D 三项全部可以直接排除。\n③ 核对时态：句末时间状语 next Friday（下周五）表示将来，主动形式的一般将来时就是 will take place。\n④ 对比验证：如果题目给的是及物动词 hold（举办），才需要用被动 will be held；用 take place 时只能主动表“举行”，故选 A。',
      pitfall_summary:
        '这是九年级最高频的“伪被动”陷阱：学生心想“运动会肯定是被举办的呀”，于是毫不犹豫误选了 B 项 will be taken place。',
      core_understanding:
        '同义词不同命：take place（举行）是不及物短语，只能主动（will take place）；hold（举办）是及物动词，运动会作主语必须被动（will be held）。',
      extension_tip:
        '家长追问：如果把选项里的不及物短语 take place 换成及物动词 hold（举办），这句话的空格应该填什么形式？（答：填被动语态 will be held，因为运动会是“被举办”的对象！）',
    },

    // =========================================================================
    // 3. eng.non-finite-verbs (q.eng.non-finite-verbs.1 .. 5)
    // =========================================================================
    'q.eng.non-finite-verbs.1': {
      solving_tip:
        '第一空紧盯前面的谓语动词 finished 找固定搭配；第二空紧盯 went out 思考“他出去是为了干什么”。',
      explanation:
        '① 读懂句意：“他做完家庭作业后，就出去和朋友们打篮球了。”\n② 遵循一句一谓语：从句已有谓语 finished，主句已有谓语 went，所以后面再出现的动词不能直接用原形作宾语或状语（先排除 C 项）。\n③ 突破第一空：动词 finish（完成）属于只接动名词的高频动词，固定搭配为 finish doing sth.，所以第一空填 doing（排除 B 项）。\n④ 突破第二空：“出去”的目的是“为了打篮球”，表示目的状语要用动词不定式 to play（排除 D 项），合起来选 A。',
      pitfall_summary:
        '学生常把 finish 后面的动词受 want to do 影响误写成 finish to do，或者把第二空的目的状语也顺手选成 playing。',
      core_understanding:
        '分工明确：finish / enjoy / practice / mind 后接 doing 表“做某事本身”；句中补充说明“为了……”的目的状语一律用 to do。',
      extension_tip:
        '家长追问：“我每天练习说英语，为了提高口语”前半句 practice 后面接 to speak 还是 speaking？（答：接 speaking，practice doing sth.；后半句“为了提高”用 to improve。）',
    },
    'q.eng.non-finite-verbs.2': {
      solving_tip:
        '不要一看见 to 就填原形！先圈出完整短语 looking forward to，检验这里的 to 到底是“不定式符号”还是“介词”。',
      explanation:
        '① 读懂句意：“我们都非常期待在夏令营见到你！”\n② 辨明 to 的身份：在短语 look forward to（盼望、期待）中，to 不是不定式符号，而是一个真正的介词——因为我们平时也可以直接接名词说 look forward to the holiday（期待假期）。\n③ 应用介词规则：英语中所有介词（in / on / for / without / 介词 to）后面如果接动词，必须变成动名词 -ing 形式。\n④ 检查拼写：see 直接加 -ing 变成 seeing（双 e 不去 e），填入句中 looking forward to seeing you 完全正确。',
      pitfall_summary:
        '90% 的错因都是见到 to 条件反射填动词原形 see，把介词 to 误当成了 want to do 里面的不定式符号 to。',
      core_understanding:
        '如何快速检验 to 是不是介词？看它后面能不能直接放一个名词（如 look forward to the trip 能说通），能放名词就是介词，接动词必用 doing！',
      extension_tip:
        '家长追问：同样含有介词 to 的高频短语“注意听老师讲课（pay attention to ___ to the teacher）”，横线上该填原形 listen 还是动名词 listening？（答：填动名词 listening！这里的 to 也是介词。）',
    },
    'q.eng.non-finite-verbs.3': {
      solving_tip:
        '圈出主句的谓语动词 made（make 的过去式），回忆使役动词“让某人做某事（make sb. ___）”后面带不带 to。',
      explanation:
        '① 读懂句意：“这部搞笑的电影让大厅里的每个人都开心地笑了起来。”\n② 分析句子结构：句中 made 已经是整个句子的过去时谓语动词，everyone 是宾语，空格处需要填“宾语补足语”来补充说明大家被逗得怎么样，因此不能再填过去式 laughed 或三单 laughs（排除 C、D）。\n③ 套用使役规则：使役动词 make / let / have 在主动语态中表示“让某人做某事”时，后面的不定式必须省去 to，即 make sb. do sth.，排除带 to 的 A 项。\n④ 代入验证：made everyone in the hall laugh happily 符合主动省 to 规则，故选 B。',
      pitfall_summary:
        '最容易受 ask sb. to do / tell sb. to do 的惯性干扰而误选 A 项 to laugh；或者看前面是过去式 made 就误选过去式 laughed。',
      core_understanding:
        '记住“三让使役（make / let / have）”主动句口诀：“主动省 to 用原形（make sb. do），一旦变被动要把 to 请回（be made to do）”。',
      extension_tip:
        '家长追问：如果把这句改成被动句“大家都被逗笑了：Everyone was made ___ happily”，横线上填 laugh 还是 to laugh？（答：填 to laugh，变被动要还原 to！）',
    },
    'q.eng.non-finite-verbs.4': {
      solving_tip:
        '逐句圈出第一个动词或介词（decided、enjoy、for、practices、want），按各自的固定接法逐一“过筛子”。',
      explanation:
        '① 查 A 项：动词 decide 意为“决定（尚未发生）”，固定搭配必须是 decide to do sth.，句中写成动名词 learning 错误，应改为不定式 to learn。\n② 查 B 项：动词 enjoy 属于只接动名词作宾语的高频动词，enjoy reading（喜欢看漫画书）用法完全正确。\n③ 查 C 项：Thank you for… 中的 for 是介词，英语介词后面的动词一律要用动名词 -ing 形式，for helping 完全正确。\n④ 查 D 项：动词 practice（练习）后面必须接动名词 doing，句中写不定式 practices to play 错误，应改为 practices playing。\n⑤ 查 E 项：固定句型 want sb. to do sth.（想要某人做某事）用带 to 的不定式作宾语补足语，want me to be 完全正确。综合核对选 B、C、E。',
      pitfall_summary:
        '最容易混淆 decide 和 practice 的站队：把表示未来计划的 decide 误接了 doing，却把必须接 doing 的 practice 误接了 to do。',
      core_understanding:
        '分类记忆不乱套：表示“想、决定、计划、希望”（尚未发生）多接 to do；牢记“喜欢完成多练习（enjoy/finish/practice）+ 介词后”必接 doing。',
      extension_tip:
        '家长追问：如果把 C 项的 for 换成介词 without，“他没说再见就走了（He left without ___ goodbye）”填 say 还是 saying？（答：填 saying，介词后一律用 doing。）',
    },
    'q.eng.non-finite-verbs.5': {
      solving_tip:
        '碰到 stop 后接动词，先结合前半句 He was tired（他累了）判断：他是“停下手头的活去休息”，还是“停止休息”？',
      explanation:
        '① 读懂语境：前半句说“他累了（He was tired）”，按照常理，累了自然应该“停下正在干的事，去休息一会儿”。\n② 辨析两组搭配：stop to do sth. 中的 to do 是目的状语，意思是“停下来（手头的事），目的是去做另一件事”；而 stop doing sth. 的意思是“停止正在做的那件事”。\n③ 代入检验：stopped to have a rest 正好表达“停下来去休息”；如果改成 stopped having a rest，意思就变成了“他累了，所以不再休息了”，逻辑完全颠倒！\n④ 得出结论：原句用 stopped to have a rest 完全贴合句意与语法，判断为“正确（true）”。',
      pitfall_summary:
        '不少同学死记“stop 后面接 doing”，一看到 stop to do 就以为是病句，却忘了 stop 接 to do 和 doing 都是正确语法，只是意思截然不同！',
      core_understanding:
        '一字之差意思相反：stop doing = 把正在做的事掐断不做（如课堂上 stop talking 别说话了）；stop to do = 停下当前的事，转去做新事。',
      extension_tip:
        '家长追问：上课铃响了，老师走进教室对大家说“别说话了”，应该说 Stop to talk 还是 Stop talking？（答：Stop talking！停止正在说话的动作。）',
    },

    // =========================================================================
    // 4. eng.wh-question-order (q.eng.wh-question-order.1 .. 5)
    // =========================================================================
    'q.eng.wh-question-order.1': {
      solving_tip:
        '观察原问句里的助动词 does：转成陈述语序时不仅要把 does 请走，要盯紧主语 Mr. Wang 是第三人称单数！',
      explanation:
        '① 明确目标：把特殊疑问句 “Where does Mr. Wang live?” 嵌入 “Please tell me ______.” 后，必须由“疑问语序”改回“引导词 + 主语 + 谓语”的陈述语序。\n② 保留引导词：疑问词 where 必须留在从句最开头，先排除把 where 放到句末的 C 项。\n③ 去助动词并还原三单：原问句借用了助动词 does 来提问，变回陈述语序时必须去掉 does（排除仍保留 does 的 A 项）；同时，does 身上携带的“第三人称单数”标记必须归还给实义动词 live，变成 lives（排除漏加 -s 的 B 项）。\n④ 验算结果：where（引导词）+ Mr. Wang（主语）+ lives（三单谓语），结构完整准确，故选 D。',
      pitfall_summary:
        '最典型的“半途而废”错误就是选 B 项 where Mr. Wang live——记得把助动词 does 删掉，却忘了给动词 live 补回三单 -s！',
      core_understanding:
        '助动词 do / does / did 就像“临时借来的提问工具”：变陈述语序归还工具时，删 do 动词不变，删 does 动词补 -s/-es，删 did 动词变过去式。',
      extension_tip:
        '家长追问：请把特殊疑问句 “What does your brother like?” 放进主句 “I know ___.” 里面，完整句子应该怎么说？（答：I know what your brother likes. 记得删掉助动词 does 并给动词补回三单尾巴！）',
    },
    'q.eng.wh-question-order.2': {
      solving_tip:
        '原句里没有 do/does/did，而是助动词 will：不需要删掉 will，只要把主语和 will 交换一下位置就搞定了！',
      explanation:
        '① 读懂目标：把 “When will the train arrive?” 放进 “Do you know ______?” 里，虽然整句末尾有问号（那是主句 Do you know…? 的问号），后面的从句依然必须用陈述语序。\n② 排定引导词：疑问词 when 排在从句第 1 位。\n③ 交换主语与 will：在疑问句里 will 跑到了主语 the train 前面；转回陈述语序“主语 + 谓语”时，把主语 the train 移回第 2 位，will 退到主语后排第 3 位，实义动词原形 arrive 紧跟在 will 后排第 4 位。\n④ 连读检查：Do you know when the train will arrive?（你知道火车什么时候到吗？），符合“疑问词 + 主语 + will + 动词原形”，词块顺序为 when → the train → will → arrive。',
      pitfall_summary:
        '两个常见误区：① 看到句末有问号就以为还要保持 will the train 的疑问语序；② 把 will 挪到了句末变成 when the train arrive will。',
      core_understanding:
        '遇到 be 动词（is/was）或情态助动词（will/can/must），不能删！只需让主语跨到它前面，保持“主语 + will/can + 动词原形”。',
      extension_tip:
        '家长追问：把含情态动词的问句 “Where can I buy stamps?” 放进 “Could you tell me ___?” 里面应该怎么调整语序？（答：Could you tell me where I can buy stamps? 不用删情态动词，直接把主语移到情态动词前面即可。）',
    },
    'q.eng.wh-question-order.3': {
      solving_tip:
        '先慢下来找一找：在 “What is wrong with the bike?” 这句话里，到底哪个词才是主语？想明白这一点就不会瞎改语序！',
      explanation:
        '① 拆解原句成分：“What is wrong with the bike?” 意思是“这辆自行车什么地方出毛病了？”。其中 What（什么）本身就是句子的主语，is 是系动词，wrong（有毛病的）是形容词作表语，with the bike 是介词短语。\n② 判断当前语序：既然 What 本身就是主语，那么 What（主语）+ is（系动词）+ wrong（表语）天生就已经是“主语 + 谓语”的陈述语序了！\n③ 排除干扰项：A、B、D 三项机械地把 is 往后挪，反而把原本正确的“主系表”结构拆得支离破碎。\n④ 核对答案：直接原样嵌入得到 Do you know what is wrong with the bike?，完全正确，故选 C。',
      pitfall_summary:
        '学生学完“把 is 移到句末”后容易形成机械套公式的习惯，一看到 what is wrong 就硬改成 what wrong is 或 what wrong with the bike is。',
      core_understanding:
        '并非所有特殊疑问句都要搬动动词！当疑问词 What / Who 本身就在句中充当主语时（如 What’s wrong / What’s the matter / What happened），语序天生就是陈述语序，原地不动！',
      extension_tip:
        '家长追问：如果把问句 “What’s the matter with Tom?” 放进 “Please tell me ___.” 里面作宾语从句，原来的语序需要变动吗？（答：完全不需要变动！因为疑问词本身就是主语，直接说 Please tell me what’s the matter with Tom.）',
    },
    'q.eng.wh-question-order.4': {
      solving_tip:
        '圈出原问句里的过去时助动词 did 和动词原形 buy：删掉 did 之后，一定记得把“过去时”接力棒传给动词 buy！',
      explanation:
        '① 明确转换规则：把特殊疑问句 “What did your sister buy?” 放入 “I don’t know ______.” 中，需要改为“疑问词 + 主语 + 谓语”的陈述语序。\n② 第一步放引导词与主语：疑问词 what 放在最前面，紧接着放主语 your sister。\n③ 第二步去 did 变过去式：原问句借用了助动词 did 来体现过去时，转回陈述句去掉 did 后，“发生在过去”这一时态信息不能丢，必须把实义动词 buy 变成不规则过去式 bought。\n④ 拼写与语序自检：buy 的过去式是 bought（注意拼写 b-o-u-g-h-t，不是 buyed），连起来即 what your sister bought。',
      pitfall_summary:
        '最常见的错误有两种：① 删了 did 却把动词留在原形，写成 what your sister buy；② 知道变过去式，却把不规则动词 buy 错写成 buyed。',
      core_understanding:
        '能量守恒记忆法：did 等于“do + 过去时标记”；删掉 did 时，“过去时标记”必须转移到后面的实义动词身上（did + buy → bought）。',
      extension_tip:
        '家长追问：请把过去时特殊疑问句 “Where did they go yesterday?” 放进 “Do you know ___?” 里面，完整句子怎么说？（答：Do you know where they went yesterday? 删去过去助动词 did，同时把实义动词 go 变成过去式 went！）',
    },
    'q.eng.wh-question-order.5': {
      solving_tip:
        '注意开头不是单个词 How，而是“How + 形容词 old”组成的疑问词组！搬家时它们俩必须手拉手一起待在最前面。',
      explanation:
        '① 识别整体疑问词组：在 “How old is your grandma?”（你奶奶多大年纪了？）中，old 受 how 修饰询问年龄，how old 是一个不可拆分的整体疑问词组，必须整体放在从句开头（排除把 old 拆到句末的 B 项）。\n② 调整主谓顺序：原句是含 be 动词 is 的疑问句（绝对不能像 D 项那样凭空加 does！），只需把主语 your grandma 移到系动词 is 前面（排除没调语序的 A 项）。\n③ 拼装核对：how old（整体引导词组）+ your grandma（主语）+ is（系动词），构成 how old your grandma is，故选 C。',
      pitfall_summary:
        '学生常犯的错是只把 how 留作引导词，把 old 留在后面写成 how your grandma is old，拆散了“How + 形容词/副词”组合。',
      core_understanding:
        '“连体婴”原则：how old / how far / how long / how many books / what color / whose bike 这类疑问词组，转陈述语序时必须整组打包放在最前头，后面再接“主语 + 谓语”。',
      extension_tip:
        '家长追问：把询问距离的句子 “How far is the station?” 放进 “Can you tell me ___?” 里面作宾语从句该怎么说？（答：Can you tell me how far the station is? 疑问词组 how far 必须整体排在最前面，系动词移到主语后面。）',
    },

    // =========================================================================
    // 5. eng.object-clause (q.eng.object-clause.1 .. 5)
    // =========================================================================
    'q.eng.object-clause.1': {
      solving_tip:
        '做宾语从句题先扫一眼四个选项的语序，一秒划掉疑问语序选项；再读答句里的指路信息选准疑问引导词！',
      explanation:
        '① 第一关查语序：宾语从句必须用“引导词 + 主语 + 谓语”的陈述语序。A 项 is 在主语 the nearest post office 前，C 项 can 在主语 I 前，都是疑问语序，立刻淘汰 A 和 C！\n② 第二关看答语选引导词：剩下的 B（how 怎样去）和 D（when 何时开门）语序都对；看答语“直走并在第一个十字路口左转（Walk straight and turn left…）”，这是在指路，问的必然是“我怎么去最近的邮局”，排除问时间的 D 项。\n③ 第三关查时态：主句 Could you please… 表示委婉礼貌的请求，不是过去时，从句用一般现在时 can get 完全正确，故选 B。',
      pitfall_summary:
        '两大高频错误：① 不看答语就乱选引导词，或者被 how can I 的口语顺口度带偏误选 C；② 误以为 Could 是过去时而想把从句 can 改成 could。',
      core_understanding:
        '宾语从句“三步通关法”：第一步先斩疑问语序（通常能直接排除两个选项），第二步核对主从句时态，第三步结合上下文确定引导词。',
      extension_tip:
        '家长追问：如果把这道题的答语改成时间 “At 8:30 every morning.”（每天早上八点半开门），那问句空格应该选哪一项呢？（答：应该改选 D 项 when the post office opens，询问开门营业的时间！）',
    },
    'q.eng.object-clause.2': {
      solving_tip:
        '看到主句 told 是过去时别急着选过去式！先读一读 that 后面的从句说的是不是“永远不变的自然科学规律”。',
      explanation:
        '① 读懂句意：“我小时候，地理老师告诉我们地球围绕太阳转。”\n② 识别特殊考点：通常情况下，主句谓语是过去时（told），宾语从句要“主过从过”；但本句从句内容“the earth ___ around the sun（地球绕着太阳转）”是永恒不变的客观科学真理！\n③ 套用真理规则：宾语从句表达客观真理、自然规律时，不受主句过去时态限制，一律使用一般现在时（排除过去时 B 项和将来时 D 项）。\n④ 检查主谓一致：主语 the earth（地球）是单数名词，一般现在时动词必须加三单 -s，即 moves（排除原形 C 项），故选 A。',
      pitfall_summary:
        '一类同学死套“主过从过”误选了 B 项 moved；另一类同学好不容易想起了客观真理用一般现在时，却漏了三单 -s 误选 C 项 move！',
      core_understanding:
        '“客观真理大过天，不管主句啥时间，一律都用一般现（别忘三单加 -s）！”常考真理：地球绕日转、太阳东升西落、光比声快。',
      extension_tip:
        '家长追问：“昨天奶奶告诉我太阳从西方落下（Grandma told me that the sun ___ in the west）”横线填 sets 还是 set？（答：填 sets！客观自然规律用一般现在时三单。）',
    },
    'q.eng.object-clause.3': {
      solving_tip:
        '先看主句 I’m not sure（我不确定）确定“是否”，再一眼圈出空格后面紧挨着的 or not——这可是排除 if 的确凿证据！',
      explanation:
        '① 读懂句意：“我不确定我们班主任今晚是否会来参加聚会。”\n② 排除意思不符项：主句是 I’m not sure（不确定），说明后面是有疑问的“是否”，而 that 只用于引导确定的陈述事实，排除 A；从句主谓宾完整，不缺“什么”，排除 C 项 what。\n③ 辨析 whether 与 if：两者都能表示“是否”，但空格后紧跟着 or not！在英语语法中，绝对不能说 if or not，只有 whether 可以直接紧跟 or not（whether or not）。\n④ 代入验证：I’m not sure whether or not our head teacher will come… 搭配地道准确，故选 D。',
      pitfall_summary:
        '学生平时习惯用 if 表示“是否”，没看清空格后面紧挨着的 or not 就匆忙选了 B 项 if，正好掉进出题人的标志性陷阱。',
      core_understanding:
        '“只用 whether 不用 if”的三大规则：① 紧挨 or not（whether or not）；② 放在介词后面（depend on whether…）；③ 后面直接接不定式（whether to go）。',
      extension_tip:
        '家长追问：“我不知道该去还是留（I don’t know ___ to go or stay）”横线上能填 if 吗？（答：不能！后面紧接不定式 to go，只能填 whether。）',
    },
    'q.eng.object-clause.4': {
      solving_tip:
        '把直接引语一般疑问句合并成宾语从句，按“一补 if/whether、二删助动词改陈述语序、三按主过从过变时态、四跟主句定句号”逐条扫描！',
      explanation:
        '① 核验第 1 步（s1 正确）：原问句 “Did Leo finish the science report?” 是没有特殊疑问词的一般疑问句，合入 Miss Zhao asked 后表询问“是否”，必须补入引导词 if 或 whether（绝不能用陈述连词 that）。\n② 定位最早错步（s2 出错）：宾语从句规则是使用“引导词 + 主语 + 谓语”的陈述语序！原问句里的 did 只是临时借来提问的过去时助动词，转回陈述语序时必须删掉 did，同时把过去时标记还给实义动词 finish 变成过去式 finished；小泽保留 did Leo finish 仍为疑问语序。\n③ 核验第 3、4 步与修正结果：主句 asked 为过去时，从句保持过去时态呼应，且整句以陈述句主句开头，句末改用句号；按 B 项将第 2 步修正为 if Leo finished the science report 后，整句 “Miss Zhao asked if Leo finished the science report.” 三要素全部达标。',
      pitfall_summary:
        '一般疑问句合并为宾语从句的两大重灾区：一是光记得在开头加 if / whether，后面却把原问句的 did Leo finish 原封不动抄下来；二是删了助动词 did 后忘了把 finish 变成过去式 finished（误选 C）或叠出 did finished（误选 D）。',
      core_understanding:
        '记住一般疑问句转宾语从句的“一加一减一还原”公式：① 加引导词 if 或 whether（表“是否”）；② 减掉借来提问的助动词 do / does / did；③ 还原陈述语序与对应时态（主句 asked 是过去时，从句实义动词稳稳落回过去式）！',
      extension_tip:
        '家长追问：如果原句里的助动词不是 Did，而是情态动词 “Can Leo finish the science report?” Miss Zhao asked.，合并时能把 can 删掉吗？（答：情态动词不能删！要移到主语 Leo 后面并随主句 asked 变为过去式 could：Miss Zhao asked if Leo could finish the science report.）',
    },
    'q.eng.object-clause.5': {
      solving_tip:
        '分别检查句首的 Could you… 是不是过去时，以及 where 后面的 the nearest bookshop is 是不是陈述语序！',
      explanation:
        '① 检查从句语序：引导词 where + 主语 the nearest bookshop + 系动词 is，主语在系动词前面，是完全规范的陈述语序。\n② 检查主从句时态：很多同学看到句首 Could，以为是 can 的过去式，怀疑后面的 is 要改成 was；实际上，“Could you tell me…?” 在问路、求助时表示委婉礼貌的现在请求，并不是过去时！\n③ 核对现实含义：“最近的书店在哪儿”本身也是客观存在的当前位置，从句使用一般现在时 is 准确无误。\n④ 综合判断：引导词、语序、时态三要素全部正确，故本题判断为“正确（true）”。',
      pitfall_summary:
        '最大的误判原因就是把礼貌请求句型 Could you… / Would you… 当成了一般过去时，误以为从句的 is 没变成 was 是错句。',
      core_understanding:
        '请求帮忙要有礼，Could / Would 开头表客气！它们在问句开头等价于现在的礼貌语气，宾语从句该用现在时就用现在时，不要套“主过从过”。',
      extension_tip:
        '家长追问：如果把原句里的 where the nearest bookshop is 改成 where is the nearest bookshop，这句话还对吗？（答：就不对了！is 跑到主语前面变成了疑问语序。）',
    },

    // =========================================================================
    // 6. eng.adverbial-clause (q.eng.adverbial-clause.1 .. 5)
    // =========================================================================
    'q.eng.adverbial-clause.1': {
      solving_tip:
        '先圈连词 if（如果）和句末的 tomorrow，认准“主将从现”；最后一定要盯紧从句主语 it 是第三人称单数！',
      explanation:
        '① 读懂句意：“如果明天不下雨，我们就去山里远足。”\n② 判定从句类型与时态：if 在这里意为“如果”，引导条件状语从句；主句 We will go hiking 用了一般将来时，条件从句必须遵循“主将从现”，用一般现在时代替将来时（直接排除用了 won’t 的 A 项）。\n③ 核对词性与三单否定：rain 在此作实义动词“下雨”，否定必须借用助动词 do/does，不能用 isn’t + 动词原形（排除 D 项）；从句主语 it 是第三人称单数，否定助动词必须用 doesn’t + 原形 rain（排除用 don’t 的 B 项）。\n④ 代入复核：if it doesn’t rain tomorrow 语法严密，故选 C。',
      pitfall_summary:
        '两层连环错误：第一层是看到 tomorrow 就顺手选 won’t rain；第二层是躲过了 won’t，却忘了 it 是三单而误选 don’t rain，或把实义动词 rain 当形容词误选 isn’t rain。',
      core_understanding:
        '“主将从现”收尾必查三单：条件/时间从句虽然说的是明天的事，但穿的是“一般现在时”的衣服，主语是 he / she / it 时，肯定加 -s、否定用 doesn’t！',
      extension_tip:
        '家长追问：如果把实义动词 rain 换成形容词 rainy（多雨的），“如果明天不下雨”if it ___ rainy tomorrow 横线该填什么？（答：填 isn’t！形容词前用系动词 is 的否定 isn’t。）',
    },
    'q.eng.adverbial-clause.2': {
      solving_tip:
        '先找时间连词 When 把句子切分成“从句”和“主句”两半：结合将来时间词 this afternoon 套用“主将从现”，最后一定检查从句主语 Miss Lin 是不是三单！',
      explanation:
        '① 读懂句意：“今天下午林老师一回到办公室（当林老师回到办公室时），我就立刻把你的口信带给她。”由 this afternoon 与 right away 可知两个动作都尚未发生，指向将来。\n② 切分主从句定“主将”：紧跟在时间连词 When 后面的“Miss Lin ___ back to the office this afternoon”是时间状语从句，逗号后面的“I ___ her your message right away”是主句；主句表达将来的动作必须用一般将来时 will give（排除漏掉 will 的 D 项）。\n③ 落实“从现”与三单：时间状语从句遵循“主将从现”，用一般现在时代替一般将来时（排除多加了 will 的 B 项）；从句主语 Miss Lin 是第三人称单数，动词 come 必须加 -s 变成 comes（排除用原形的 C 项）。\n④ 对照核验：When Miss Lin comes back..., I will give... 时态与主谓一致严丝合缝，故选 A。',
      pitfall_summary:
        '八年级双空时态题最容易栽在两处：一是看到 this afternoon 指下午还没到，把从句也顺手选成 will come（B 项）；二是好不容易记住了“从现”，却忽略主语 Miss Lin 是单数人名而错选原形 come（C 项）。',
      core_understanding:
        '“主将从现”做题三步：① 圈连词（when / as soon as / until / if / unless），认准谁是从句、谁是主句；② 主句放 will + 原形，从句把 will 请出去改用一般现在时；③ 收笔前盯一眼从句主语，若是三单（he / she / it / 单数人名）必补 -s/-es！',
      extension_tip:
        '家长追问：如果把句首的连词 When 换成短语 As soon as（一……就……），“林老师今天下午一回来我就转告她”，两空的动词形式需要改变吗？（答：完全不需要改变！as soon as 引导时间状语从句同样遵守“主将从现”，依然填 comes 和 will give。）',
    },
    'q.eng.adverbial-clause.3': {
      solving_tip:
        '先把主句“你会错过早班校车”和从句“你现在马上起床”连起来体会逻辑关系：到底满足什么条件才会错过校车？',
      explanation:
        '① 厘清句间逻辑：主句说“你会错过早班校车（You will miss the early school bus）”，从句说“你现在马上起床（you get up right now）”。按照常理，“如果不马上起床”才会错过校车。\n② 逐个代入排查：A 项 if 代入变成“如果你现在起床，就会错过校车”，逻辑完全相反；B 项 because（因为现在起床所以错过）和 C 项 until（直到现在起床才错过）也都讲不通。\n③ 确定正确连词：D 项 unless 意为“除非；如果不”（等价于 if…not），代入后意为“除非你现在马上起床，否则你会错过早班校车”，逻辑通顺且符合“主将从现”，故选 D。',
      pitfall_summary:
        '不少同学一看到“主句 will + 从句一般现在时”的句型结构，不读句意就盲目选最眼熟的 if，结果把整句话的意思弄反了！',
      core_understanding:
        '做 if 与 unless 辨析题，一定先做“逻辑代入法”：记住公式 unless = if…not（如果不……），把“如果不”代进句子读通顺了就选 unless。',
      extension_tip:
        '家长追问：请把本题里的条件从句 unless you get up right now 改写成用连词 if 引导的同义从句，应该怎么写？（答：应改写为否定条件从句 if you don’t get up right now，因为 unless 就等于“如果不”！）',
    },
    'q.eng.adverbial-clause.4': {
      solving_tip:
        '圈出时间连词短语 as soon as（一……就……）和主句的 will call，确认“主将从现”后，别忘了看一眼从句主语 he！',
      explanation:
        '① 读懂句意：“爸爸一到达上海就会给我打电话。”\n② 找准主从句与时态规则：as soon as（一……就……）引导时间状语从句，紧跟在它后面的 he ___ in Shanghai 是从句；主句 My dad will call me 用了一般将来时，说明“到达上海”也是尚未发生的将来动作，必须遵循“主将从现”，从句用一般现在时表将来。\n③ 检查主语人称单复数：从句主语是第三人称单数代词 he，一般现在时下动词 arrive 必须加 -s 变为 arrives。\n④ 拼写核验：arrive 以不发音的 e 结尾，直接加 -s 写作 arrives，填入句中完全正确。',
      pitfall_summary:
        '两个高频失分点：① 觉得爸爸还没到上海，误填成 will arrive；② 记得用一般现在时，却忽略了主语 he 是三单，直接把括号里的原形 arrive 抄了上去。',
      core_understanding:
        '“主将从现”大家族有五位核心成员：条件连词 if、unless，加上时间连词 when、as soon as、until——只要主句指将来，这五兄弟引导的从句统统用一般现在时！',
      extension_tip:
        '家长追问：如果把整句话改成讲过去的事：“昨天爸爸一到上海就给我打了电话（My dad called me as soon as he ___ in Shanghai）”，横线填什么？（答：填 arrived！主句是过去的事情，从句也用一般过去时。）',
    },
    'q.eng.adverbial-clause.5': {
      solving_tip:
        '每句先用括号把连词（if / until / when / unless）后面的从句括起来，一查从句有没有混进 will，二查三单主语对不对！',
      explanation:
        '① 查 A 项：If 引导条件从句用一般现在时三单 rains，主句用将来时 will stay，标准“主将从现”，正确。\n② 查 B 项：主句 Please wait here 是祈使句（要求对方接下来等在这儿，指向将来），until 引导的时间从句用一般现在时 come back（主语 I 用原形），属于“主祈从现”，正确。\n③ 查 C 项：when 引导时间状语从句“当他回来时”，主句是 will tell，从句多写了 will，应改为 when he comes back，错误。\n④ 查 D 项：Unless 引导条件从句用一般现在时 hurry up，主句用将来时 won’t catch，正确。\n⑤ 查 E 项：从句主语 Tom 是第三人称单数，一般现在时否定不能用 don’t，应改为 If Tom doesn’t hurry up，错误。故正确选项为 A、B、D。',
      pitfall_summary:
        '容易漏选 B 项（不知道主句是祈使句时，时间从句同样用一般现在时表将来），或者没看出 E 项里 Tom don’t 的三单错误而多选 E。',
      core_understanding:
        '“主将从现”升级版口诀：“主将、主祈（祈使句）、主情（情态动词 can/must），从句统统一般现；填完最后瞄主语，三单 -s / doesn’t 别漏掉！”',
      extension_tip:
        '家长追问：“别下车，直到公交车停稳为止（Don’t get off until the bus ___）”横线上填 stops 还是 will stop？（答：填 stops！主祈从现，且 the bus 是三单。）',
    },

    // =========================================================================
    // 7. eng.relative-clause (q.eng.relative-clause.1 .. 5)
    // =========================================================================
    'q.eng.relative-clause.1': {
      solving_tip:
        '第一步先圈出空格前面被修饰的名词 The girl（人），第二步看空格后面紧跟的是动词 won，判断从句缺什么句子成分。',
      explanation:
        '① 读懂句意：“在科学竞赛中赢得一等奖的那个女孩是我的同桌。”\n② 看先行词筛第一轮：空格前的先行词是 The girl（那个女孩），指“人”；A 项 which 只能指“物”，直接排除 A。\n③ 看从句所缺成分筛第二轮：空格后面紧跟谓语动词 won（赢得了），说明从句 “___ won the first prize” 缺少动作的发出者（即主语）！B 项 whose 表“某人的”，后面必须紧跟名词，排除 B；D 项 whom 是宾格关系代词，只能在从句中作宾语，不能作主语，排除 D。\n④ 确定正解：指人且在定语从句中作主语，应选用主格关系代词 who（或 that），故选 C。',
      pitfall_summary:
        '容易混淆 who、whom 和 whose 的分工：没看清空格后紧跟的是动词 won 而不是名词就乱选 whose，或者分不清主语位不能用宾格 whom。',
      core_understanding:
        '指人三代词各司其职：空格后紧跟动词（缺主语）用 who；从句已有主谓、缺动作对象（作宾语）可用 who/whom；空格后紧跟名词表“谁的……”用 whose。',
      extension_tip:
        '家长追问：如果把句中的 won the first prize 改成 eyes are big and bright（眼睛又大又亮），空格处该换哪个关系代词？（答：换 whose！the girl whose eyes… 女孩的眼睛。）',
    },
    'q.eng.relative-clause.2': {
      solving_tip:
        '先圈出空格前的先行词 The history museum（判断是人还是物），再看空格后紧跟着谓语动词 shows（判断从句缺主语还是缺状语）！',
      explanation:
        '① 读懂句意：“展出古代青铜工具的那座历史博物馆每逢周末对学生免费开放。”\n② 第一步看先行词定范围：空格前被修饰的核心名词是 The history museum（历史博物馆），属于“物”（不是人，因此不能填 who 或 whom）。\n③ 第二步看从句所缺成分：把定语从句 “___ shows ancient bronze tools” 括起来看，空格后面直接是第三人称单数谓语动词 shows（展出），说明从句缺少动作的发出者——主语！同时先行词前没有最高级、序数词或 the only 等特殊限定词。\n④ 确定核心关系代词：先行词指物且在定语从句中充当主语，填关系代词 which 或 that 均完全规范（注意不能看到 museum 表地点就误填关系副词 where，因为 where 不能作主语）。',
      pitfall_summary:
        '这道课标基准题专治两大常见误区：一是看到先行词 museum（博物馆）是个地点名词，不分析从句成分就条件反射错填 where；二是误以为指物只能填 which 而不知道 that 同样通用。',
      core_understanding:
        '九年级定语从句最核心的基本功就是“成分决定词类”：哪怕先行词是 museum / school / city 这类地点名词，只要定语从句内部缺主语或宾语（如 ___ shows... / ___ we visited），就必须老老实实用关系代词 which 或 that！',
      extension_tip:
        '家长追问：如果把这句话改成“我昨天借的那本英汉词典很有帮助（The English-Chinese dictionary ___ I borrowed yesterday is very helpful）”，横线上填什么？（答：同样填 which 或 that！且因为此处在从句中作 borrowed 的宾语，口语中甚至还可以省略。）',
    },
    'q.eng.relative-clause.3': {
      solving_tip:
        '遇到 “one of + 复数名词 + that…” 经典结构，先问自己：后面被拍出来的到底是“那一部”，还是“那些最好的电影”？',
      explanation:
        '① 读懂句意：“这是有史以来拍得最好的电影之一。”\n② 找准真正的先行词：在 “one of the best movies that ___ ever been made” 中，定语从句 that ___ ever been made 紧挨着修饰的是前面的复数名词 movies（“有史以来拍出的最好电影”当中的一部），而不是句首的 one！因为最高级 the best 修饰 movies，所以关系代词用了 that。\n③ 核对时态与单复数：句中有 ever 和过去分词短语 been made，需填现在完成时助动词 have/has（排除 C 项 is 和 D 项 was）；既然 that 代替的先行词 movies 是复数，从句谓语助动词必须用复数形式 have（排除三单 has）。\n④ 代入验证：the best movies that have ever been made 主谓一致严密，故选 B。',
      pitfall_summary:
        '九成做错的同学都是被前面的单数词 This is one… 吸引走了目光，误以为先行词是单数 one 而错选了 A 项 has！',
      core_understanding:
        '记住对比规则：“one of + 复数名词 + that/who…”先行词是复数名词，从句谓语用复数；只有前面出现 the only one of…（唯一的一个）时，谓语才用单数！',
      extension_tip:
        '家长追问：“露西是我们班经常帮我的女孩之一（Lucy is one of the girls who often ___ me）”横线填 help 还是 helps？（答：填复数原形 help，先行词是复数 girls！）',
    },
    'q.eng.relative-clause.4': {
      solving_tip:
        '用小括号把修饰 books 的定语从句括起来！第一空看先行词 books 是人还是物，第二空把括号拿掉直接看整句的主语单复数。',
      explanation:
        '① 读懂句意：“我叔叔上周送给我的那些书非常有趣。”\n② 突破第一空（选关系代词）：先行词 The books 是“物”（排除指人的 A 项 who）；从句 “my uncle gave me ___ last week” 中 gave 接双宾语，缺直接宾语“书”，而不是所属关系（排除后接名词的 D 项 whose），因此用关系代词 which。\n③ 突破第二空（查主句谓语）：用括号把定语从句括起来——The books (which my uncle gave me last week) ___ very interesting。去掉括号里的修饰语后，整句主干是 The books ___ very interesting！主语 books 是复数，系动词必须用 are（排除被 my uncle 干扰的 C 项 is）。\n④ 综合核对：第一空 which，第二空 are，故选 B。',
      pitfall_summary:
        '第二空最容易犯“就近错配”：因为空格前面紧挨着单数名词 my uncle 或 last week，没拆句子主干的同学很容易顺手错选 is！',
      core_understanding:
        '长难句“括号剥离法”：从关系代词开始，到第二个谓语动词之前打上右括号；括号里面归从句管，括号外面归主句主语管，主谓一致一目了然！',
      extension_tip:
        '家长追问：第一空的 which 在这里作从句动词 gave 的宾语，除了换用 that，还可以直接省略不填吗？（答：可以！关系代词在定语从句中作宾语时可以省略。）',
    },
    'q.eng.relative-clause.5': {
      solving_tip:
        '先对照中文找准主句主干“那位男士是一名医生”，再把修饰语“住在隔壁的”变成 who 引导的定语从句，紧贴在“那位男士”身后！',
      explanation:
        '① 抽出主干与修饰语：中文“住在隔壁的那位男士是一名医生”，核心主干是“那位男士是一名医生（The man is a doctor）”，修饰“那位男士”的定语是“住在隔壁的（who lives next door）”。\n② 确定先行词与定语从句位置：英语定语从句必须紧跟在被修饰的先行词后面！因此先行词 The man 排第 1 位，紧接着放关系代词 who 排第 2 位，从句谓语部分 lives next door 排第 3 位。\n③ 接回主句剩余主干：定语从句结束后，接上主句系动词 is 排第 4 位，表语 a doctor 排第 5 位。\n④ 对比排错验证：连起来是 The man who lives next door is a doctor；若排成 The man who is a doctor lives next door，意思就变成了“那位当医生的男士住在隔壁”，焦点颠倒，故正确顺序为 The man → who → lives next door → is → a doctor。',
      pitfall_summary:
        '最容易犯两类语序错：① 按中文习惯把定语放在名词前；② 把从句放到整句末尾排成 The man is a doctor who lives next door（变成修饰 a doctor），或颠倒主从句内容。',
      core_understanding:
        '中英定语位置大翻转：中文说“（住在隔壁的）男士”，定语在名词前；英语说“男士（who 住在隔壁）”，定语从句像小尾巴一样紧贴在先行词后面！',
      extension_tip:
        '家长追问：如果把先行词 The man 改成复数 The men（住在隔壁的那几位男士），从句里的 lives 要怎么变？（答：要变成复数原形 live，即 The men who live next door…！）',
    },
  },
  extraQuestions: [
    // =========================================================================
    // 1. eng.present-perfect (.6, .7, .8, .9)
    // =========================================================================
    {
      id: 'q.eng.present-perfect.6',
      topic_id: 'eng.present-perfect',
      role: 'practice',
      question_type: 'error_spot',
      prompt:
        '【分步找错】题目要求把一般过去时句子 “My sister bought this guitar three years ago.” 同义改写为句末含 for three years 的现在完成时句子。请检查小铭的 4 步改写过程，找出最早出错的一步并选出正确改法：',
      steps: [
        {
          id: 's1',
          label:
            '第 1 步（转换时间状语与时态）：把表示过去时间点的 three years ago 替换为表示持续时间段的 for three years，并将全句时态切换为现在完成时。',
        },
        {
          id: 's2',
          label:
            '第 2 步（匹配主语三单助动词）：改写句主语 My sister 是第三人称单数，现在完成时的助动词不用原形 have，选定三单助动词 has。',
        },
        {
          id: 's3',
          label:
            '第 3 步（拼装过去分词谓语）：把原句动词 buy 的过去分词 bought 直接放在助动词 has 后面，拼成谓语 has bought。',
        },
        {
          id: 's4',
          label:
            '第 4 步（合成完整同义句）：接上宾语与时间段状语，写出 “My sister has bought this guitar for three years.”',
        },
      ],
      error_step_id: 's3',
      correction_options: [
        {
          key: 'A',
          label:
            '把第 3 步的瞬间动词 buy 转换为延续性动词 have（拥有）的过去分词 had，与三单助动词组合为 has had',
        },
        {
          key: 'B',
          label:
            '把瞬间动词转换为延续状态，同时把助动词也改成 have，写成 My sister have had this guitar',
          misconception:
            '虽然把瞬间动词换成了过去分词 had，但主语 My sister 是第三人称单数，现在完成时助动词必须保留三单 has（has had），不能误用 have。',
        },
        {
          key: 'C',
          label:
            '保留第 3 步的瞬间动词 bought 不变，改为删去第 2 步的助动词 has，直接用 bought 配 for three years',
          misconception:
            'buy（买）是一瞬间完成的非延续性动作，无论是一般过去时 bought 还是现在完成时 has bought，都不能与持续时间段 for three years 连用。',
        },
        {
          key: 'D',
          label:
            '在第 3 步中间加上 been 变成被动延续结构，写成 has been bought',
          misconception:
            'has been bought 是被动语态（“被买了”），不仅让主语“我姐姐”变成被买的对象导致语义荒谬，而且被动后的 buy 依然是瞬间动作。',
        },
      ],
      correct_option: 'A',
      misconception_hint:
        '付款“买（buy）”吉他的动作一秒钟就结束了，能不能持续长达三年（for three years）？应该把“买”转化成什么能持续三年的状态？',
      solving_tip:
        '顺着“ago 变 for 切完成时 → 三单主语配 has → 瞬间动词转延续过去分词”三关逐一核验，重点盯紧第 3 步里 buy 能不能和 for three years 共存！',
      explanation:
        '① 核验第 1、2 步（s1、s2 均正确）：“三年前买了这把吉他（目前仍拥有）”改写为含 for three years 的持续句需用现在完成时；主语 My sister 是第三人称单数，完成时助动词必须用 has（不能误用 have），前两步完全正确。\n② 定位最早错步（s3 出错）：动词 buy（购买）是付钱那一刻即告结束的瞬间（非延续性）动词，绝不能与表示持续三年之久的 for three years 连用！必须把“买下”转换为表示持续拥有状态的延续性动词 have，其过去分词为 had，与前面的三单助动词 has 拼成 has had（第 4 步只是沿用了第 3 步的错误谓语）。\n③ 复核修正结果：按 A 项修正后，完整同义句为 “My sister has had this guitar for three years.”，语法与句意严丝合缝。',
      pitfall_summary:
        '同义句改写有两道高频连环错误：第一道错误是受中文“我姐姐买这把吉他三年了”影响直译成 has bought for three years；第二道错误是背过 I have had... 的固定印象，遇到三单主语 My sister 时忘了把第一个助动词换成 has，错写成 My sister have had（B 项）！',
      core_understanding:
        '吃透 `has had` 与 `have had` 里两个词的不同分工：第一个词 `has / have` 是“无词义的现在完成时助动词”（随主语单复数变 has 或 have）；第二个词 `had` 是实义动词“拥有（have）”的过去分词（永远固定为 had），专替瞬间动词 `bought` 搭配 `for / since / how long`！',
      extension_tip:
        '家长追问：如果不改用 for three years，而是用 since 改写 “My sister bought this guitar three years ago.”，用延续状态该怎么接？（答：My sister has had this guitar since three years ago. 注意 since 后接“三年前”这个过去时间起点！）',
      math_check: {
        kind: 'rule_verified',
        rule_note:
          's1 (ago->for + present perfect) and s2 (3sg auxiliary has) are valid; first error is s3 keeping momentary participle bought with for three years instead of durative has had (option A)',
      },
      verify: V_EXTRA,
    },
    {
      id: 'q.eng.present-perfect.7',
      topic_id: 'eng.present-perfect',
      role: 'practice',
      question_type: 'true_false',
      prompt:
        '【病句辨析】妈妈问作业写完了没有，小明想回答“我已经写完作业了”，于是写：“I have finished my homework yet.” 这句话写对了吗？',
      correct_boolean: false,
      misconception_hint: 'already 和 yet 都常被译成“已经”，但它们分别用在肯定句、否定句还是疑问句里？',
      solving_tip:
        '先看句子是肯定句、否定句还是疑问句，再看句末的 yet：yet 能不能出现在一个普通的肯定陈述句里？',
      explanation:
        '① 肯定正确部分：“已经写完作业，现在不用再写了”强调过去动作对现在的影响，用现在完成时 have finished，这一点是对的。\n② 找出病灶：yet 只用于否定句（意为“还”：I haven’t finished it yet.）和疑问句（意为“已经”：Have you finished it yet?），不能用在肯定陈述句里。\n③ 给出改法：肯定句表示“已经”要用 already，通常放在 have 与过去分词之间，也可以放在句末：I have already finished my homework. / I have finished my homework already.\n④ 结论核验：原句把只能用于否定句、疑问句的 yet 用进了肯定句，故判断为“错误（false）”。',
      pitfall_summary:
        '最常见的错因是按中文“已经”去套：因为 “Have you finished it yet?” 译作“你已经做完了吗？”，就以为 yet 等于“已经”，在肯定句里也照用。',
      core_understanding:
        'already 和 yet 按句型分工：肯定句用 already（已经），常放在 have/has 与过去分词之间；否定句、疑问句用 yet，放在句末（否定句里译作“还”，疑问句里译作“已经”）。',
      extension_tip:
        '家长追问：“我还没看过这部电影”怎么说？（答：I haven’t seen this film yet. 否定句用 yet，放在句末。）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 'yet is used only in negatives/questions; affirmative present perfect needs already: I have already finished my homework',
      },
      verify: V_EXTRA,
    },
    {
      id: 'q.eng.present-perfect.8',
      topic_id: 'eng.present-perfect',
      role: 'practice',
      question_type: 'multi_choice',
      prompt: '下列句子中，现在完成时与一般过去时使用完全正确的有哪些？（多选）',
      options: [
        {
          key: 'A',
          label: 'My cousin has been to Xi’an twice, and she hopes to visit it again.',
        },
        {
          key: 'B',
          label: 'Mr. Smith isn’t in his office now. He has been to Shanghai on business.',
          misconception: '人此刻不在办公室，说明“去了上海还没回来”，应用 has gone to Shanghai，不能用表“去过已回”的 has been to。',
        },
        {
          key: 'C',
          label: 'How long have you kept this science magazine?',
        },
        {
          key: 'D',
          label: 'They moved here in 2021, so they have lived in this community for several years.',
        },
        {
          key: 'E',
          label: 'I have finished reading that detective novel two days ago.',
          misconception: '句末有明确过去时间状语 two days ago（两天前），不能用现在完成时，应改为一般过去时 finished。',
        },
      ],
      correct_options: ['A', 'C', 'D'],
      misconception_hint: '逐句核查三个核心易错点：① been to 与 gone to；② how long 后接延续动词；③ ago/in 2021 与完成时互斥。',
      solving_tip:
        '拿出现在完成时“三把放大镜”逐句排查：一查人在不在现场（been/gone），二查持续提问词（how long + 延续动词），三查过去时间词（ago/in 2021）。',
      explanation:
        '① 查 A 项：twice 表示到目前为止去过两次的经历，且人已回来还想再去，用 has been to 完全正确。\n② 查 B 项：前句明确说 Mr. Smith 现在不在办公室，说明他去上海出差还没回来，必须用 has gone to，写 has been to 错误。\n③ 查 C 项：How long（多久）对时间段提问，句中用的是延续性动词 keep（保存）的过去分词 kept，而不是 borrow / buy 这类瞬间动词，完全正确。\n④ 查 D 项：前半句有具体过去年份 in 2021 用一般过去时 moved，后半句有 for several years 用现在完成时 have lived，时态分工精准，正确。\n⑤ 查 E 项：two days ago 是具体过去时间点，与现在完成时水火不容，应删去 have 改为 finished，错误。综上选 A、C、D。',
      pitfall_summary:
        '最容易误选 B（没留意前句 isn’t in his office 的语境提示）或误选 E（受中文“我两天前就已经读完了”影响把“已经”和“两天前”混进现在完成时）。',
      core_understanding:
        '现在完成时三大规则：① 去过已回 been to，去了未回 gone to；② How long / for / since 必配延续状态；③ 见到 ago / yesterday / in + 过去年份，立刻切换一般过去时。',
      extension_tip:
        '家长追问：如果把 B 项后半句加上 for a week 表示“他已经在上海待了一周了”，应该用 has gone to 还是 has been in？（答：用 has been in Shanghai for a week！待在某地一段时间用 be in。）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 'A (has been to experience), C (how long + durative kept), D (in 2021 past + for several years perfect) are correct',
      },
      verify: V_EXTRA,
    },
    {
      id: 'q.eng.present-perfect.9',
      topic_id: 'eng.present-perfect',
      role: 'practice',
      question_type: 'match_pairs',
      prompt:
        '瞬间动词变延续状态配对：把下列含“过去时间 + ago”的句子同义改写为含“for + 时间段”的现在完成时句子，请为左侧每句匹配唯一正确的谓语部分（右侧含 1 个语法错误的干扰项）：',
      left_items: [
        {
          id: 'l1',
          label: 'Grandpa’s old dog died three years ago. → The old dog ______ for three years.',
        },
        {
          id: 'l2',
          label: 'Uncle Li left his hometown ten years ago. → Uncle Li ______ from his hometown for ten years.',
        },
        {
          id: 'l3',
          label: 'Mia joined the school choir six months ago. → Mia ______ the school choir for six months.',
        },
        {
          id: 'l4',
          label: 'The guests arrived here half an hour ago. → The guests ______ for half an hour.',
        },
      ],
      right_options: [
        { id: 'r1', label: 'has been away' },
        { id: 'r2', label: 'have been here' },
        { id: 'r3', label: 'has died' },
        { id: 'r4', label: 'has been dead' },
        { id: 'r5', label: 'has been in' },
      ],
      correct_pairs: [
        { left_id: 'l1', right_id: 'r4' },
        { left_id: 'l2', right_id: 'r1' },
        { left_id: 'l3', right_id: 'r5' },
        { left_id: 'l4', right_id: 'r2' },
      ],
      misconception_hint:
        'die / leave / join / arrive 都是瞬间动作，一旦句末接了 for + 时间段，必须转换为对应的“be + 形容词 / 副词 / 介词”延续性状态！',
      solving_tip:
        '先圈出每句末尾的 for + 时间段，把原句里的瞬间动词逐个按“死变亡态、离变不在、入变在其中、到变在此处”转换成延续结构，并核对主语单复数！',
      explanation:
        '① 配对第 1 句（l1 → r4）：die（死亡）是瞬间动词，不能持续三年（排除干扰项 r3 has died），必须转换为系表状态 be dead，单数主语 The old dog 配 has been dead。\n② 配对第 2 句（l2 → r1）：leave（离开）是瞬间动作，结合空格后的介词短语 from his hometown，应转换为 be away (from)，单数主语 Uncle Li 配 has been away。\n③ 配对第 3 句（l3 → r5）：join（加入）只有一瞬间，持续“在合唱团里”半年要用状态 be in（或 be a member of），单数主语 Mia 配 has been in。\n④ 配对第 4 句（l4 → r2）：arrive（到达）是瞬间动作，“到这儿已有半小时”即“一直待在这儿”，用 be here，且主语 The guests 是复数，配 have been here。',
      pitfall_summary:
        '最容易把第 1 句误配成干扰项 has died（忘了 die 是瞬间动词，绝不能接 for three years），或忽略第 4 句复数主语 The guests 需要配助动词 have。',
      core_understanding:
        '瞬间转延续“be 字家族”四大金刚：die → be dead（去世多久），leave → be away from（离开多久），join → be in / a member of（加入多久），arrive → be here / there（到达多久）。',
      extension_tip:
        '家长追问：“张叔叔和阿姨十年前结婚了（got married ten years ago）”如果接 for ten years 该怎么说？（答：They have been married for ten years. 把瞬间动作 get married 变成延续状态 be married！）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 'durative conversions with for + duration: died->has been dead, left->has been away, joined->has been in, plural arrived->have been here',
      },
      verify: V_EXTRA,
    },

    // =========================================================================
    // 2. eng.passive-voice (.6, .7, .8, .9)
    // =========================================================================
    {
      id: 'q.eng.passive-voice.6',
      topic_id: 'eng.passive-voice',
      role: 'practice',
      question_type: 'choice',
      prompt:
        '情态动词的被动语态：To keep our classroom clean and tidy, the blackboard and desks ______ after class every day.',
      options: [
        {
          key: 'A',
          label: 'should be cleaned',
        },
        {
          key: 'B',
          label: 'should clean',
          misconception: '主语 the blackboard and desks（黑板和课桌）不会自己打扫自己，是动作的承受者，必须用被动语态。',
        },
        {
          key: 'C',
          label: 'should cleaned',
          misconception: '情态动词 should 后面漏掉了必不可少的动词原形 be，不能直接跟过去分词 cleaned。',
        },
        {
          key: 'D',
          label: 'should are cleaned',
          misconception: '情态动词 should 后面永远接动词原形 be，不能随复数主语变成 are。',
        },
      ],
      correct_option: 'A',
      solving_tip:
        '先看主语“黑板和课桌”是打扫别人还是“被打扫”，再回忆情态动词 should 后面接动词的规则：情态动词 + 原形 be + 过去分词！',
      explanation:
        '① 读懂句意：“为了保持教室干净整洁，每天课后黑板和课桌都应该被打扫干净。”\n② 判断主动与被动：主语 the blackboard and desks 是“被打扫”的对象（承受者），必须使用被动语态，先排除主动形式的 B 项（should clean）。\n③ 拼装情态动词被动结构：情态动词（should / must / can / may）后面必须紧跟动词原形，把被动公式 be + done 接在 should 后面，be 必须保持原形，绝不能漏掉（排除 C 项 should cleaned），也不能变成 are（排除 D 项 should are cleaned）。\n④ 核对结果：should + be + cleaned 结构完整无误，故选 A。',
      pitfall_summary:
        '最常见错误有两个：① 漏写中间的 be 选了 C 项 should cleaned；② 看到主语 desks 是复数，多此一举把 be 改成了 are（选了 D 项）。',
      core_understanding:
        '情态动词被动语态其实最省心——不管主语是单数还是复数，中间永远是雷打不动的原形 be：“can / must / should + be + 过去分词”！',
      extension_tip:
        '家长追问：“交通规则必须被每一个人遵守（Traffic rules must ___ by everyone）”用动词 obey 的适当形式怎么填空？（答：应填原形 be 加过去分词，即 be obeyed，与前面情态动词合成 must be obeyed！）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 'modal passive formula: modal (should) + bare be + past participle (cleaned)',
      },
      verify: V_EXTRA,
    },
    {
      id: 'q.eng.passive-voice.7',
      topic_id: 'eng.passive-voice',
      role: 'practice',
      question_type: 'fill_blank',
      prompt:
        '用括号内动词的适当形式填空：All these graduation photos ______ (take) by our art teacher last Friday.',
      accepted_answers: ['were taken'],
      case_sensitive: false,
      placeholder: '输入动词的正确形式',
      misconception_hint:
        '按“一判主被动（by our art teacher）、二看时间词（last Friday）、三查主语单复数（photos）”逐步拼装，并注意 take 的过去分词写法！',
      solving_tip:
        '先圈出主语 graduation photos、执行者标志 by our art teacher 和时间词 last Friday，按“被动 + 过去时 + 复数”三步确定答案！',
      explanation:
        '① 读懂句意：“所有这些毕业照都是上周五由我们的美术老师拍摄的。”\n② 第一步判主动/被动：主语 graduation photos（毕业照）是“被拍摄”的承受者，且后面有介词短语 by our art teacher 引出动作执行者，必须用被动语态“be + 过去分词”。\n③ 第二步定时态与单复数：句末有明确的过去时间状语 last Friday（上周五），确定用一般过去时；主语 photos 是复数名词，因此过去时 be 动词必须用复数形式 were（不能用单数 was 或现在时 are）。\n④ 第三步变过去分词：take 是不规则动词（take → took → taken），过去分词为 taken（注意不要误写成过去式 took），合起来填 were taken。',
      pitfall_summary:
        '四大高频失误：① 漏掉 be 动词只填过去式 took 或过去分词 taken；② 忽略 last Friday 误填现在时 are taken；③ 没看清复数主语 photos 误填单数 was taken；④ 把不规则过去分词错写成 were took。',
      core_understanding:
        '被动语态填空题四步检查：① 有被动关系或 by sb. 锁住 be + done；② 找时间词定 be 的时态；③ 看主语单复数选 was 还是 were；④ 不规则动词分清过去式（took）与过去分词（taken）。',
      extension_tip:
        '家长追问：如果把主语改成单数“这张毕业照（This graduation photo）”，其他不变，横线上应该改填什么？（答：改填 was taken！单数主语在一般过去时被动语态中配 was。）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 'plural subject graduation photos + past time last Friday + passive agent by our art teacher -> were taken',
      },
      verify: V_EXTRA,
    },
    {
      id: 'q.eng.passive-voice.8',
      topic_id: 'eng.passive-voice',
      role: 'practice',
      question_type: 'multi_choice',
      prompt: '下列句子中，主动语态与被动语态使用完全正确的有哪些？（多选）',
      options: [
        {
          key: 'A',
          label: 'This blue dictionary is belonged to my deskmate.',
          misconception: 'belong to（属于）表示状态，永远没有被动语态，正确写法应为主动形式 belongs to。',
        },
        {
          key: 'B',
          label: 'These handmade bamboo baskets sell well at the weekend market.',
        },
        {
          key: 'C',
          label: 'The winter chorus competition will be taken place next Wednesday.',
          misconception: 'take place（举行）是不及物动词短语，没有被动语态，应改为 will take place（或换用 will be held）。',
        },
        {
          key: 'D',
          label: 'Teenagers should be encouraged to develop healthy reading habits.',
        },
        {
          key: 'E',
          label: 'The workers were made work overtime in that old workshop.',
          misconception: '使役动词 make 变成被动语态 were made 后，后面必须补回不定式符号 to，应改为 were made to work。',
        },
      ],
      correct_options: ['B', 'D'],
      misconception_hint: '重点排查三类经典高频考点：① 无被动短语（belong to / take place）；② 主动表被动的畅销词（sell well）；③ 被动还原 to。',
      solving_tip:
        '别看到“物作主语”就一律算被动对！逐句排查 belong to、sell well、take place 三大特殊短语，以及情态被动和 were made 后面的 to。',
      explanation:
        '① 查 A 项：belong to（属于）绝无被动语态，不能写 is belonged to，应改为主动一般现在时 belongs to，错误。\n② 查 B 项：sell / write / wash 等词与 well / easily 连用描述物品自身品质特性（“这些手工竹篮卖得很好/很畅销”）时，英语固定用主动形式表被动含义，sell well 完全正确。\n③ 查 C 项：take place（举行）是不及物短语，没有被动语态，写 will be taken place 错误。\n④ 查 D 项：青少年“应该被鼓励”，情态动词被动结构 should + be + encouraged 接 to develop 完全正确。\n⑤ 查 E 项：were made 后漏掉了还原的不定式符号 to（应为 were made to work），错误。故正确选项为 B、D。',
      pitfall_summary:
        '最容易误判的两句是 A 和 B：把绝不能被动的 belong to 误当成正确被动选上，却把主动表品质的 sell well 误认为漏了 are sold 而漏选！',
      core_understanding:
        '牢记九年级被动语态“三不被动”清单：① 不及物发生类（happen / take place / appear）；② 归属拥有类（belong to / have）；③ 物品自身好卖好写类（sell well / write smoothly）。',
      extension_tip:
        '家长追问：“这支钢笔写起来很顺滑”应该说 This pen writes smoothly 还是 This pen is written smoothly？（答：This pen writes smoothly！描述笔自身的性能用主动表被动。）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 'B (sell well active-for-quality) and D (should be encouraged to do) are correct; A/C/E violate passive rules',
      },
      verify: V_EXTRA,
    },
    {
      id: 'q.eng.passive-voice.9',
      topic_id: 'eng.passive-voice',
      role: 'practice',
      question_type: 'error_spot',
      prompt:
        '【分步找错】题目要求把主动句 “Our science teacher made us wear safety glasses in the lab yesterday.” 改写为以 We 开头的被动语态句子。请检查小哲的 4 步改写过程，找出第一步出错的步骤并选出正确改法：',
      steps: [
        {
          id: 's1',
          label: '第 1 步（宾语提作主语）：把原句动作承受者 us 提到句首作新主语，将宾格改为第一人称复数主格 We。',
        },
        {
          id: 's2',
          label: '第 2 步（定准被动谓语）：原句有 yesterday 且 made 为一般过去时，配合复数主语 We，将谓语定为 were made。',
        },
        {
          id: 's3',
          label: '第 3 步（接回宾语补足语）：原句 made us 后接动词原形 wear，直接照抄接在后面，拼成 We were made wear safety glasses in the lab。',
        },
        {
          id: 's4',
          label: '第 4 步（补执行者与时间）：用 by 引出执行者并保留时间词，得出 “We were made wear safety glasses in the lab by our science teacher yesterday.”',
        },
      ],
      error_step_id: 's3',
      correction_options: [
        {
          key: 'A',
          label: '把第 3 步中的 were made 改为单数 was made，后面仍保留原形 wear',
          misconception: '新主语 We 是第一人称复数，过去时 be 动词必须用 were；而且使役动词变被动后 wear 前仍漏了 to。',
        },
        {
          key: 'B',
          label: '在第 3 步的 wear 前补回不定式符号 to，写成 We were made to wear safety glasses in the lab',
        },
        {
          key: 'C',
          label: '把第 3 步中的原形 wear 改为现在分词 wearing，拼成 We were made wearing safety glasses in the lab',
          misconception: '使役动词 make 变被动后必须还原不定式符号构成 be made to do sth.，没有 be made doing 的搭配。',
        },
        {
          key: 'D',
          label: '把第 3 步中的 were made 改为过去进行时 were making，后面加 to wear',
          misconception: '“我们被要求戴护目镜”主语是承受者，必须用被动结构 were made，不能改成主动进行时 were making。',
        },
      ],
      correct_option: 'B',
      misconception_hint: '回忆使役动词 make 的口诀：主动句 make sb. do sth. 省去了哪个小词？一旦变成被动语态，这个词要怎么处理？',
      solving_tip:
        '顺着“找新主语 → 定 be + done 时态单复数 → 查特殊动词补足语 → 补 by 短语”四步逐一核验，重点盯紧使役动词 made 变被动后的补足语形式！',
      explanation:
        '① 核验第 1 步（s1 正确）：主动句宾语 us 变被动句主语时必须改为主格 We，完全正确。\n② 核验第 2 步（s2 正确）：yesterday 确定一般过去时，复数主语 We 对应过去时被动谓语 were made，时态与主谓一致无误。\n③ 定位首错步骤（s3 出错）：使役动词 make 在主动句中省去了不定式符号 to（make sb. do sth.）；但一旦改为被动语态，省略的 to 必须请回来，变成 be made to do sth.！小哲直接照抄原形 wear 导致语法错误（第 4 步只是沿用了第 3 步的错误结果）。\n④ 确定修正方案：应将第 3 步修正为 We were made to wear safety glasses in the lab，故选 B。',
      pitfall_summary:
        '主动变被动时最容易在“省 to 动词”上栽跟头：看到原句写的是 made us wear，改写时顺手就把 wear 原封不动搬了过去，忘了补回不定式符号 to。',
      core_understanding:
        '主动省 to、被动还 to 口诀：“一感（feel）二听（hear/listen to）三让（make/let/have）四看（see/watch/notice/look at），主动原形省掉 to，一变被动 to 必归！”',
      extension_tip:
        '家长追问：把主动句 “Someone saw the boy enter the shop.”（see sb. do sth.）改成以 The boy 开头的被动句，enter 前面要加什么？（答：要加回 to！写成 The boy was seen to enter the shop.）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 's1 (us->We) and s2 (past plural were made) are valid; first error is s3 omitting restored to in passive be made to wear',
      },
      verify: V_EXTRA,
    },

    // =========================================================================
    // 3. eng.non-finite-verbs (.6, .7, .8, .9)
    // =========================================================================
    {
      id: 'q.eng.non-finite-verbs.6',
      topic_id: 'eng.non-finite-verbs',
      role: 'practice',
      question_type: 'choice',
      prompt:
        '高频易混短语对比：My grandfather used to ______ up late, but now he is used to ______ Tai Chi in the park at 6:30 every morning.',
      options: [
        {
          key: 'A',
          label: 'getting; practice',
          misconception: '把两个短语彻底记反了：used to 后接原形表“过去常常”，be used to 后接 doing 才表“习惯于”。',
        },
        {
          key: 'B',
          label: 'get; practicing',
        },
        {
          key: 'C',
          label: 'get; practice',
          misconception: '第二空前有系动词 is 和时间词 now，构成 be used to doing（现在习惯于做某事），to 是介词，必须接 practicing。',
        },
        {
          key: 'D',
          label: 'getting; practicing',
          misconception: '第一空前面没有 be 动词，used to do sth. 表示“过去常常做某事”，其中的 to 是不定式符号，应接原形 get。',
        },
      ],
      correct_option: 'B',
      solving_tip:
        '借助句中的转折词 but now 切分前后两段时光：前半句没 be 动词讲“过去常常”，后半句带 is 讲“现在习惯于”！',
      explanation:
        '① 读懂句意：“我爷爷过去常常晚起，但现在他已经习惯了每天早上六点半在公园练太极拳。”\n② 突破第一空：used to（前面没有 am/is/are/get）表示“过去常常做某事（暗含现在不这样了）”，这里的 to 是不定式符号，后面必须接动词原形 get（排除 A、D）。\n③ 突破第二空：but now 后面出现了系动词 is，构成 be used to… 表示“习惯于……”，这里的 to 是介词（比如可以说 is used to city life 习惯城市生活），后面接动词必须变成动名词 practicing（去 e 加 -ing，排除 C）。\n④ 对照核验：used to get 与 is used to practicing 前后呼应，故选 B。',
      pitfall_summary:
        '很多同学看到两处都有 used to，就以为后面接法一样（全选原形或全选 -ing），没注意第二空前面多了一个系动词 is！',
      core_understanding:
        '三胞胎短语一眼分清：① used to do（过去常常做）；② be/get used to doing（人习惯于做）；③ be used to do（物被用来做，如 Knives are used to cut things）。',
      extension_tip:
        '家长追问：主语换成物“竹子被用来造纸（Bamboo is used ___ paper）”，用 make 怎么填？（答：填 to make！物作主语时 be used to do 是被动语态“被用来做某事”。）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 'used to + bare infinitive get (past habit) vs be used to + gerund practicing (accustomed to)',
      },
      verify: V_EXTRA,
    },
    {
      id: 'q.eng.non-finite-verbs.7',
      topic_id: 'eng.non-finite-verbs',
      role: 'practice',
      question_type: 'fill_blank',
      prompt:
        '根据括号内提示词，用动词不定式的否定形式填空：Our head teacher warned us ______ (not / skate) on the thin ice of the lake in winter.',
      accepted_answers: ['not to skate'],
      case_sensitive: false,
      placeholder: '输入三个英文单词（不定式否定式）',
      misconception_hint:
        '“警告某人不要做某事”是 warn sb. not to do sth.：注意否定词 not 应该站在不定式符号 to 的前面还是后面，绝不能加助动词 don’t！',
      solving_tip:
        '先认准谓语动词 warned 和宾语 us 构成“warn sb. (not) to do sth.”宾补结构；再记死不定式否定规则——not 永远站在 to 的最前头！',
      explanation:
        '① 读懂句意：“班主任警告我们冬天不要在湖面的薄冰上滑冰。”\n② 识别宾语补足语结构：全句已有过去时谓语动词 warned（警告），us 是宾语，空格处需用动词不定式作宾语补足语（warn sb. to do sth.），符合“一句一谓语”原则。\n③ 套用不定式否定公式：非谓语动词（不定式 to do）变否定时，绝对不能借用助动词 don’t / didn’t（不能写 don’t skate 或 don’t to skate），也不能把 not 塞进 to 和动词中间（不能写 to not skate），必须把否定词 not 直接放在 to 前面，即 not to skate。\n④ 代入核验：warned us not to skate on the thin ice 符合八年级核心句式规范，故填 not to skate。',
      pitfall_summary:
        '八年级学生写这道题有三类高频病句：① 受祈使句 “Don’t skate!” 影响直接填成 warned us don’t skate；② 把 not 放错位置写成 to not skate；③ 漏掉不定式符号 to 只写了 not skate。',
      core_understanding:
        '把八年级下册常考的“嘱咐/请求/警告某人（不要）做某事”家族一次打包：tell / ask / warn / advise / allow / encourage + sb. + (not) to do sth.！记住祈使句 `"Don’t + 原形!"` 转间接宾补结构时，一律把 `Don’t` 变身为 `not to`！',
      extension_tip:
        '家长追问：把校医的话 “Don’t eat cold food, Leo.” 改写为间接句 “The school doctor told Leo ______ cold food.”，横线上该填哪三个词？（答：填 not to eat！祈使句的 Don’t eat 转为宾补不定式否定式 not to eat。）',
      math_check: {
        kind: 'rule_verified',
        rule_note:
          'negative infinitive object complement after warn sb.: not precedes infinitive marker to → not to skate',
      },
      verify: V_EXTRA,
    },
    {
      id: 'q.eng.non-finite-verbs.8',
      topic_id: 'eng.non-finite-verbs',
      role: 'practice',
      question_type: 'step_order',
      prompt: '连词成句：“林涛停止玩游戏，去为数学测验做准备。”请把下列词块排成正确的英语句子：',
      items: [
        { id: 'n4', label: 'to prepare for' },
        { id: 'n2', label: 'stopped' },
        { id: 'n5', label: 'the math test' },
        { id: 'n1', label: 'Lin Tao' },
        { id: 'n3', label: 'playing games' },
      ],
      correct_order: ['n1', 'n2', 'n3', 'n4', 'n5'],
      misconception_hint: '先排主语和谓语动词 stopped，再想“停止正在玩的动作”接哪个词块，“为了准备考试”的目的状语放在哪里。',
      solving_tip:
        '先找出人名主语和唯一的过去时谓语动词搭起骨架，再把“停止正在做的事（doing）”紧跟谓语后，最后接上“为了……”的目的不定式（to do）！',
      explanation:
        '① 确立主谓骨架：人名主语 Lin Tao 排第 1 位，整句唯一的谓语动词过去式 stopped 排第 2 位。\n② 接宾语（停止何事）：“停止玩游戏”表示掐断正在做的动作，固定结构为 stop doing sth.，因此动名词短语 playing games 紧跟在 stopped 后面排第 3 位。\n③ 接目的状语（为了何事）：“去为数学测验做准备”说明停止玩游戏的目的，在英语中目的状语用动词不定式 to do 放在后面，因此 to prepare for 排第 4 位，介词 for 的宾语 the math test 排第 5 位。\n④ 通读验算：Lin Tao stopped playing games to prepare for the math test，一句一谓语、动名词与目的不定式分工清晰，词块顺序为 Lin Tao → stopped → playing games → to prepare for → the math test。',
      pitfall_summary:
        '最容易误把目的状语 to prepare for 直接塞到谓语动词 stopped 后面，那样剩下的动名词词块 playing games 就悬在句末无处安放、语法不通了。',
      core_understanding:
        '一句话看懂 doing 与 to do 同台合作：主语 + stop doing（宾语：掐断旧动作）+ to do（目的状语：为了开启新目标）！',
      extension_tip:
        '家长追问：如果只说 “Lin Tao stopped to play games”，意思变成什么了？（答：意思完全反了！变成“林涛停下手头的学习，去玩游戏了”。）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 'subject Lin Tao + stopped + gerund object playing games + purpose infinitive to prepare for + the math test',
      },
      verify: V_EXTRA,
    },
    {
      id: 'q.eng.non-finite-verbs.9',
      topic_id: 'eng.non-finite-verbs',
      role: 'practice',
      question_type: 'match_pairs',
      prompt:
        '非谓语动词高频语境配对：请根据上下文语义和语法规则，为左侧每个句子匹配唯一正确的非谓语动词形式（右侧含 1 个语序错误的干扰项）：',
      left_items: [
        {
          id: 'l1',
          label: 'It looks like rain. Please remember ______ the windows before you leave home.',
        },
        {
          id: 'l2',
          label: 'I clearly remember ______ the windows five minutes ago, so why are they open now?',
        },
        {
          id: 'l3',
          label: 'Our P.E. teacher strictly warns us ______ in wild rivers during summer vacation.',
        },
        {
          id: 'l4',
          label: 'Tom overslept this morning and rushed to school without ______ breakfast.',
        },
      ],
      right_options: [
        { id: 'r1', label: 'closing' },
        { id: 'r2', label: 'not to swim' },
        { id: 'r3', label: 'having' },
        { id: 'r4', label: 'to not swim' },
        { id: 'r5', label: 'to close' },
      ],
      correct_pairs: [
        { left_id: 'l1', right_id: 'r5' },
        { left_id: 'l2', right_id: 'r1' },
        { left_id: 'l3', right_id: 'r2' },
        { left_id: 'l4', right_id: 'r3' },
      ],
      misconception_hint:
        '一辨 remember 后接 to do（未做）与 doing（已做过）；二查不定式的否定词 not 放在 to 的前面还是后面；三记介词 without 后必接动名词。',
      solving_tip:
        '前两句先看“关窗”这个动作到底做了没有来区分 to close 与 closing；第 3 句抓不定式否定语序；第 4 句圈出介词 without 直接选出动名词！',
      explanation:
        '① 配对第 1 句（l1 → r5）：before you leave home（出门前）说明窗户此刻还没关，叮嘱“记得要去关窗（未做）”用 remember to do，配 to close。\n② 配对第 2 句（l2 → r1）：five minutes ago 结合“为什么现在却开着”说明五分钟前已经关过窗了，“记得做过某事（已做）”用 remember doing，配 closing。\n③ 配对第 3 句（l3 → r2）：“警告某人不要做某事”固定句型为 warn sb. not to do sth.，否定词 not 必须站在不定式符号 to 的前面，配 not to swim（排除错误语序干扰项 r4 to not swim）。\n④ 配对第 4 句（l4 → r3）：without（没有）是介词，介词后面接动词一律用动名词 -ing 形式，配 having。',
      pitfall_summary:
        '两大高频失分点：① 不读时间线索就把两句 remember 的选项配反；② 给动词不定式加否定时，误把 not 塞进 to 和动词中间选了干扰项 to not swim。',
      core_understanding:
        '非谓语三条规则：① remember / forget + to do（还没做）vs + doing（已做过）；② 不定式变否定永远是 not to do（not 站在 to 前面）；③ 介词（without / for / of）后必跟 doing。',
      extension_tip:
        '家长追问：“妈妈告诉我不要熬夜（Mom told me ___ stay up late）”横线上应该填什么？（答：填 not to！tell / ask / warn sb. not to do sth. 中 not 永远放在 to 前面。）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 'remember to close (undone) vs remember closing (done); warn sb. not to swim (not precedes to); preposition without + having',
      },
      verify: V_EXTRA,
    },

    // =========================================================================
    // 4. eng.wh-question-order (.6, .7, .8, .9)
    // =========================================================================
    {
      id: 'q.eng.wh-question-order.6',
      topic_id: 'eng.wh-question-order',
      role: 'practice',
      question_type: 'choice',
      prompt:
        '进行时语序还原：把问句 “What is Anna drawing in the art room?” 放进 “Let’s go and see ______.” 中，正确的是？',
      options: [
        {
          key: 'A',
          label: 'what is Anna drawing in the art room',
          misconception: '助动词 is 仍站在主语 Anna 前面，保留了疑问语序，没有转成陈述语序。',
        },
        {
          key: 'B',
          label: 'what Anna is drawing in the art room',
        },
        {
          key: 'C',
          label: 'what Anna drawing is in the art room',
          misconception: '机械套用“把 is 往后挪”，错误拆散了现在进行时谓语 is drawing；只需把主语移到 is 前面即可。',
        },
        {
          key: 'D',
          label: 'what Anna draws in the art room',
          misconception: '转换语序时擅自把原句的现在进行时（is drawing，正在画）改成了一般现在时（draws）。',
        },
      ],
      correct_option: 'B',
      solving_tip:
        '先认准原问句的完整谓语是现在进行时 is drawing（不能拆反，也不能删 is），只需把主语 Anna 挪到助动词 is 前面即可！',
      explanation:
        '① 识别原句时态与结构：“What is Anna drawing in the art room?”（安娜正在美术室画什么？）是现在进行时的特殊疑问句，完整谓语由“助动词 is + 现在分词 drawing”共同构成。\n② 调整为陈述语序：放进 “Let’s go and see ______.” 后，引导词 what 留在最前面，把主语 Anna 移回助动词 is 前面，后面的 drawing in the art room 紧跟 is 保持不动，排除未调语序的 A 项。\n③ 避开错位与变时态陷阱：C 项机械地把 is 挪到 drawing 后面变成 drawing is，把进行时谓语拆坏了；D 项把现在进行时擅自改成了一般现在时 draws，均错误。\n④ 连读核验：Let’s go and see what Anna is drawing in the art room，引导词 + 主语（Anna）+ 完整谓语（is drawing）结构严谨，故选 B。',
      pitfall_summary:
        '做惯了 “How old is she? → how old she is”（is 刚好落在句末）的同学，遇到现在进行时也很容易把 is 硬塞到分词后面，错写成 what Anna drawing is！',
      core_understanding:
        '遇到含 be + doing（现在进行时）或 have/has + done（现在完成时）的疑问句转陈述语序，记住口诀：“主语只跨第一步，插到助动词（is/has）前就停住，助动词和分词手拉手不分离！”',
      extension_tip:
        '家长追问：请把现在进行时问句 “Where are the boys playing football?” 放进 “Do you know ___?” 中，应该怎么说？（答：Do you know where the boys are playing football? 主语 the boys 移到 are 前面，are playing 紧挨着不拆开！）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 'present progressive wh-question to statement order: what + subject Anna + is drawing + place adverbial',
      },
      verify: V_EXTRA,
    },
    {
      id: 'q.eng.wh-question-order.7',
      topic_id: 'eng.wh-question-order',
      role: 'practice',
      question_type: 'true_false',
      prompt:
        '【病句辨析】把问句 “What happened to Lily yesterday?” 放进句子里，小华写：“Nobody knows what happened to Lily yesterday.” 这句话的语序对吗？',
      correct_boolean: true,
      misconception_hint: '分析一下 What happened to Lily yesterday 里面，主语是 Lily 还是 What？',
      solving_tip:
        '先看 happened 后面的介词 to：Lily 跟在介词 to 后面作介词宾语，那这句话真正的主语是谁呢？想通就秒出答案！',
      explanation:
        '① 拆解句子结构：在 “What happened to Lily yesterday?”（昨天莉莉发生什么事了？）中，to Lily 是介词短语，yesterday 是时间状语，真正的主语正是开头的疑问词 What（“什么事情”发生在了莉莉身上），happened 是不及物谓语动词。\n② 检验陈述语序：宾语从句要求“引导词 + 主语 + 谓语”；在这里 What 一人兼任“引导词 + 主语”两职，紧接谓语 happened，天生就是标准的陈述语序，完全不需要、也不能把 Lily 移到 happened 前面！\n③ 核对时态：主句 knows 是一般现在时，从句有过去时间词 yesterday，用一般过去时 happened 恰到好处。\n④ 结论核验：小华写的 Nobody knows what happened to Lily yesterday 语序与时态完全正确，判断为“正确（true）”。',
      pitfall_summary:
        '很多同学误以为 Lily 是主语，错改成 what Lily happened yesterday——记住英语里“某人发生了某事”只能说 sth. happened to sb.，人不能直接作 happen 的主语（除非 happen to do 碰巧做）。',
      core_understanding:
        '把初中英语三大“疑问词自带主语身份、放入宾语从句后语序永远保持不变”的金句打包记牢：① what happened（发生了什么）；② what is wrong（出了什么毛病）；③ what is the matter（怎么回事）。',
      extension_tip:
        '家长追问：“你能告诉我刚才发生了什么吗？”用 Can you tell me 开头怎么说？（答：Can you tell me what happened just now? 语序同样保持不变！）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 'what functions as both wh-connector and subject in what happened to Lily yesterday; order stays unchanged',
      },
      verify: V_EXTRA,
    },
    {
      id: 'q.eng.wh-question-order.8',
      topic_id: 'eng.wh-question-order',
      role: 'practice',
      question_type: 'fill_blank',
      prompt:
        '把问句 “How long does it take?” 放进句子 Could you tell me ______ to walk to the museum? 中，写出空格处的完整内容：',
      accepted_answers: ['how long it takes'],
      case_sensitive: false,
      placeholder: '输入空格处的英文词组',
      misconception_hint: 'how long 要整体放在最前面；去掉助动词 does 后，动词 take 要发生什么变化？',
      solving_tip:
        '分两步走：① 把双词疑问词组 How long 手拉手整体放最前；② 删掉助动词 does，不要忘了把三单尾巴 -s 归还给动词 take！',
      explanation:
        '① 确定整体引导词：How long（多长时间）是由 How 修饰副词 long 构成的整体疑问词组，转成陈述语序时必须整体放在从句最开头，不能拆开。\n② 调整主谓并还原三单：原问句 “How long does it take?” 借用了三单助动词 does；转回陈述语序时，先放主语 it，再去掉助动词 does，同时把三单标记 -s 还给实义动词 take，使其变为 takes。\n③ 检查主句时态影响：主句 Could you tell me…? 是礼貌的现在请求，不是过去时，因此 takes 不需要变成过去式 took。\n④ 连句复查：Could you tell me how long it takes to walk to the museum? 语序地道、单复数准确，故填 how long it takes。',
      pitfall_summary:
        '三大常见失误：① 删了 does 却忘了给 take 加 -s（写成 how long it take）；② 把 long 拆到后面；③ 误把礼貌用语 Could 当过去时而填成了 how long it took。',
      core_understanding:
        '疑问词组转陈述语序三步到位公式：第一步放完整的疑问词组（how long 不可拆散），第二步紧跟从句主语（it），第三步去掉助动词并补回三单变化（takes）！',
      extension_tip:
        '家长追问：如果原问句是询问距离的 “How far is it from here?”，放进礼貌问句 “Could you tell me ___?” 里面应该怎么说？（答：Could you tell me how far it is from here? 疑问词组整体在前，把系动词移到主语后面。）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 'wh-phrase how long + subject it + 3sg present verb takes (does removed, polite Could needs no backshift)',
      },
      verify: V_EXTRA,
    },
    {
      id: 'q.eng.wh-question-order.9',
      topic_id: 'eng.wh-question-order',
      role: 'practice',
      question_type: 'error_spot',
      prompt:
        '【分步找错】把特殊疑问句 “How many postcards did Leo send last month?” 放进礼貌问句 “Could you tell me ______?” 中。请检查小雅的 4 步转换过程，找出第一步出错的步骤并选出正确改法：',
      steps: [
        {
          id: 's1',
          label: '第 1 步（打包开头疑问词组）：识别出 How many postcards 是不可拆分的整体疑问词组，整组保留在从句最开头。',
        },
        {
          id: 's2',
          label: '第 2 步（处理助动词与谓语）：删掉原问句借用的助动词 did，后面的实义动词继续保持原形 send 不变。',
        },
        {
          id: 's3',
          label: '第 3 步（排列陈述语序）：按“疑问词组 + 主语 + 谓语 + 时间”排出 how many postcards Leo send last month。',
        },
        {
          id: 's4',
          label: '第 4 步（嵌入主句定标点）：放入主句并跟随主句句型加问号，写成 “Could you tell me how many postcards Leo send last month?”',
        },
      ],
      error_step_id: 's2',
      correction_options: [
        {
          key: 'A',
          label: '在第 2 步删掉过去时助动词 did 的同时，把过去时标记还给实义动词，将 send 变为不规则过去式 sent',
        },
        {
          key: 'B',
          label: '在第 2 步删掉助动词 did 后，看主语 Leo 是三单，把谓语变为一般现在时三单形式 sends',
          misconception: '原问句用的是过去助动词 did 且有过去时间词 last month，动作发生在过去，不能改成一般现在时三单 sends。',
        },
        {
          key: 'C',
          label: '在第 2 步删掉助动词 did 后，按规则动词变化加 -ed，把谓语写为 sended',
          misconception: 'send 是高频不规则动词（send → sent → sent），过去式是把 d 变为 t，英语中没有 sended 的错误拼写。',
        },
        {
          key: 'D',
          label: '第 2 步不能删掉助动词 did，应保留 did send 并放在主语 Leo 前面',
          misconception: '把 did 留在主语 Leo 前面依然是疑问语序，放入主句作宾语从句时必须去掉助动词 did 并改为陈述语序。',
        },
      ],
      correct_option: 'A',
      misconception_hint: '原问句里的过去时信息是由助动词 did 承担的；把 did 删掉以后，“上个月发生”的过去时态去哪儿了？',
      solving_tip:
        '按“疑问词组打不打包 → 助动词删掉后时态有没有归还 → 主谓位置对不对 → 句末标点跟谁走”逐条扫描，盯紧助动词 did 退场那一刻！',
      explanation:
        '① 核验第 1 步（s1 正确）：“How many + 复数名词（how many postcards）”构成整体疑问词组，转陈述语序时必须整组放在从句最前头，绝不能把 postcards 拆到后面。\n② 定位首错步骤（s2 出错）：原问句借用助动词 did 来提问并承载“一般过去时”；转回陈述语序删掉 did 时，“过去时”不能凭空消失，必须把实义动词 send 还原为不规则过去式 sent！小雅在第 2 步保留原形 send 是整道题的源头错误（第 3、4 步的语序与标点规则本身正确，只是沿用了第 2 步的错误动词）。\n③ 排查修正项：主句 Could you… 表礼貌现在请求，原句有 last month 用过去式 sent（不是 sends，更不是错拼 sended），故选 A。',
      pitfall_summary:
        '最容易犯两个错：①“只删助动词、不还过去式”，写出 Leo send；② 知道要变过去式，却把不规则动词 send 误加 -ed 写成 sended。',
      core_understanding:
        '“时态接力棒”原则：助动词 does 退场，实义动词接过三单尾巴（-s/-es）；助动词 did 退场，实义动词接过过去式（did + send → sent）！',
      extension_tip:
        '家长追问：把问句 “How much money did she spend?” 放进 “Do you know ___?” 里面应该怎么说？（答：Do you know how much money she spent? 疑问词组 how much money 整体居首，删 did 后把 spend 变为过去式 spent！）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 's1 keeps wh-noun phrase how many postcards intact; first error is s2 failing to convert send to irregular past sent upon removing did',
      },
      verify: V_EXTRA,
    },

    // =========================================================================
    // 5. eng.object-clause (.6, .7, .8, .9)
    // =========================================================================
    {
      id: 'q.eng.object-clause.6',
      topic_id: 'eng.object-clause',
      role: 'practice',
      question_type: 'step_order',
      prompt:
        '连词成句：“爸爸问我旅游大巴会在哪里停靠。”请把下列词块排成符合宾语从句陈述语序的英语句子：',
      items: [
        { id: 'o4', label: 'would' },
        { id: 'o2', label: 'where' },
        { id: 'o5', label: 'stop' },
        { id: 'o1', label: 'Dad asked me' },
        { id: 'o3', label: 'the tour bus' },
      ],
      correct_order: ['o1', 'o2', 'o3', 'o4', 'o5'],
      misconception_hint:
        '主句 Dad asked me 后面先接疑问引导词 where，再按“主语 + 助动词 would + 动词原形”的陈述语序排列从句！',
      solving_tip:
        '先找出首字母大写的主句“爸爸问我”放在开头，接着放疑问引导词 where，最后在从句里严格遵守“主语在助动词 would 前面”的陈述语序！',
      explanation:
        '① 排定主句开头：5 个词块中只有 Dad asked me（爸爸问我）首字母大写，作为主句主谓宾骨架排在第 1 位。\n② 放准从句引导词：表示询问地点“在哪里”，宾语从句必须由疑问副词 where 开头引出，因此 where 紧接在 asked me 后面排第 2 位。\n③ 按陈述语序排从句主谓：这是最关键的一步！宾语从句不能排成疑问语序 where would the tour bus stop，必须先放从句主语 the tour bus 排第 3 位，再放呼应主句过去时（主过从过）的过去将来时助动词 would 排第 4 位，最后紧跟动词原形 stop 排第 5 位。\n④ 通读验算：Dad asked me where the tour bus would stop，引导词、陈述语序、主过从过时态三要素全部达标，词块顺序为 Dad asked me → where → the tour bus → would → stop。',
      pitfall_summary:
        '最高频的排序错误是受独立问句 “Where would the tour bus stop?” 的语感干扰，把助动词 would 排到了主语 the tour bus 前面！',
      core_understanding:
        '含助动词/情态动词（will / would / can / could）的宾语从句排序规则：“主句先行 → 引导词搭桥 → 从句主语站前头 → 助动词 + 动词原形跟后头”。',
      extension_tip:
        '家长追问：如果把主句改成现在时 “Dad wants to know…（爸爸想知道旅游大巴会在哪里停靠）”，从句里的助动词 would 要怎么改？（答：改成一般将来时的 will，即 Dad wants to know where the tour bus will stop，因为主句是现在时不需要往过去推！）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 'main clause Dad asked me + wh-connector where + subject the tour bus + backshifted auxiliary would + base verb stop',
      },
      verify: V_EXTRA,
    },
    {
      id: 'q.eng.object-clause.7',
      topic_id: 'eng.object-clause',
      role: 'practice',
      question_type: 'fill_blank',
      prompt:
        '填入恰当的宾语从句引导词（限填一词）：Our spring outing plan depends on ______ the weather will be sunny or not this Sunday.',
      accepted_answers: ['whether'],
      case_sensitive: false,
      placeholder: '输入一个引导词',
      misconception_hint: '观察空格前面的介词 on 和句末的 or not：表示“是否”时，这里能填别的词吗？',
      solving_tip:
        '同时圈出空格前面的介词 on 和句末的 or not！这两把锁凑在一起，表示“是否”的引导词就只剩下唯一的选择了。',
      explanation:
        '① 读懂句意：“我们的春游计划取决于这周日天气是否晴朗。”\n② 确定引导词含义：动词短语 depend on 意为“取决于……”，后面搭配句末的 or not，说明从句表达的是不确定的两种可能——“天气是否晴朗”，需要填表示“是否”的连词。\n③ 排除易混词：英语中表示“是否”虽有 whether 和 if 两个词，但此句有双重限制——第一，空格紧跟在介词 on 后面，介词后的宾语从句绝对不能用 if；第二，句末有 or not 与之呼应（whether … or not）。\n④ 确定唯一答案：同时满足“介词后”与“搭配 or not”的引导词只有 whether，填入后整句语法严密地道。',
      pitfall_summary:
        '平时写顺手了 I don’t know if… 的同学，一看到“是否”就不假思索填了 if，忽略了空格前清清楚楚写着介词 on！',
      core_understanding:
        '凡是遇到介词（如 depend on / worry about / think about / be interested in）后面紧接表示“是否”的宾语从句，连词 if 一律禁止入内，只能请出唯一合法的引导词 whether！',
      extension_tip:
        '家长追问：“妈妈正在担心弟弟能否适应新学校（Mom is worrying about ___ my brother can fit into the new school）”横线填什么？（答：只能填 whether，因为前面有介词 about！）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 'object clause after preposition on + paired with or not requires whether (if is ungrammatical after prepositions)',
      },
      verify: V_EXTRA,
    },
    {
      id: 'q.eng.object-clause.8',
      topic_id: 'eng.object-clause',
      role: 'practice',
      question_type: 'multi_choice',
      prompt: '下列含有宾语从句的句子中，引导词、语序和时态三要素全部正确的有哪些？（多选）',
      options: [
        {
          key: 'A',
          label: 'He asked me whether I would join the robotics club or not.',
        },
        {
          key: 'B',
          label: 'Do you know where did Mom put the spare keys?',
          misconception: '宾语从句误用了疑问语序 did Mom put，应去掉助动词 did 并还原过去式：where Mom put the spare keys。',
        },
        {
          key: 'C',
          label: 'My grandpa told me that the sun rose in the east every morning.',
          misconception: '“太阳每天早上从东方升起”是永恒的自然规律，不受主句过去式 told 影响，应保持一般现在时 rises。',
        },
        {
          key: 'D',
          label: 'I wonder who will give a speech at tomorrow’s morning assembly.',
        },
        {
          key: 'E',
          label: 'Sarah is worried about if she can pass the piano grade exam.',
          misconception: '介词 about 后面接宾语从句表示“是否”时，不能用 if，必须改用 whether。',
        },
      ],
      correct_options: ['A', 'D'],
      misconception_hint: '按“一查陈述语序、二查主从时态（留意客观真理）、三查引导词（留意介词后与 or not）”逐项过关。',
      solving_tip:
        '把五句话依次过一遍“宾语从句三道安检门”：第 1 门查助动词有没有越位，第 2 门查时态与客观真理，第 3 门查 whether 与 if 的禁区！',
      explanation:
        '① 查 A 项：asked 表询问，whether … or not 表“是否”，I would join 是陈述语序，且主句过去时 asked 对应从句过去将来时 would join（主过从过），三要素全对！\n② 查 B 项：从句 where did Mom put 保留了助动词提前的疑问语序，应改为 where Mom put（put 的过去式仍为 put），错误。\n③ 查 C 项：“太阳每天从东方升起”是客观自然真理，即使主句是 told，从句也必须用一般现在时三单 rises，写过去式 rose 错误。\n④ 查 D 项：wonder（想知道）是一般现在时，从句中 who 本身作主语，针对明天晨会用将来时 will give，语序、引导词与时态全对！\n⑤ 查 E 项：介词 about 后面不能用 if 引导宾语从句，应改为 whether，错误。综上选 A、D。',
      pitfall_summary:
        '最容易在 B 项和 E 项踩错误：B 项因为 put 的原形和过去式同形，有些同学没意识到 did 必须删掉；E 项则是忽略了介词 about 后禁用 if。',
      core_understanding:
        '九年级宾语从句检查清单：① 语序永远“主语在前谓语在后”（疑问词本身作主语除外）；② 主过从过，唯独客观真理永葆一般现在时；③ 介词后、or not 旁、to do 前，只认 whether 不认 if。',
      extension_tip:
        '家长追问：把 B 项改正确后为什么是 “Do you know where Mom put the spare keys?” 而不是 puts？（答：原问句用的是过去助动词 did，说明“放钥匙”发生在过去，put 的过去式还是 put，所以不加 -s！）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 'A (asked + whether...or not + would join) and D (wonder + subject who + will give) satisfy all 3 object-clause rules',
      },
      verify: V_EXTRA,
    },
    {
      id: 'q.eng.object-clause.9',
      topic_id: 'eng.object-clause',
      role: 'practice',
      question_type: 'match_pairs',
      prompt:
        '宾语从句“三要素”情境配对：请结合引导词分工、陈述语序和主从句时态呼应规则，为左侧每个情境主句匹配唯一正确的后半句（右侧含 1 个语法错误的干扰项）：',
      left_items: [
        {
          id: 'l1',
          label: '[At the bus stop] Excuse me, could you tell me ______',
        },
        {
          id: 'l2',
          label: '[In science class] Yesterday our teacher told us ______',
        },
        {
          id: 'l3',
          label: '[After music class] Miss Gao asked Leo just now ______',
        },
        {
          id: 'l4',
          label: '[Weekend plan] My twin sister hasn’t decided ______',
        },
      ],
      right_options: [
        { id: 'r1', label: 'that water freezes into ice at 0°C.' },
        { id: 'r2', label: 'if to go skating or watch a play.' },
        { id: 'r3', label: 'when the next airport bus will leave?' },
        { id: 'r5', label: 'why he forgot to bring his violin.' },
        { id: 'r4', label: 'whether to go skating or watch a play.' },
      ],
      correct_pairs: [
        { left_id: 'l1', right_id: 'r3' },
        { left_id: 'l2', right_id: 'r1' },
        { left_id: 'l3', right_id: 'r5' },
        { left_id: 'l4', right_id: 'r4' },
      ],
      misconception_hint:
        '重点核查三处易错点：① 礼貌请求 Could you… 不算过去时；② 客观科学规律永用一般现在时；③ 动词不定式 to do 前面能不能用 if？',
      solving_tip:
        '先看每句左侧的场景提示与主句谓语（礼貌提问、讲述科学事实、过去时询问、尚未决定），再核对右侧的时态和“whether + to do”专属规则！',
      explanation:
        '① 配对第 1 句（l1 → r3）：在公交站用 Could you tell me…? 礼貌问询（非过去时，句末用问号），“下一班机场大巴何时发车”按实际将来时间用陈述语序 when the next airport bus will leave?。\n② 配对第 2 句（l2 → r1）：科学课上主句虽是过去时 told us，但“水在 0°C 结成冰”属于永恒自然规律，从句不受主句过去时限制，用 that + 一般现在时三单 freezes。\n③ 配对第 3 句（l3 → r5）：音乐课后主句 asked 是过去时且表询问，遵循“主过从过”与陈述语序，配 why he forgot to bring his violin.。\n④ 配对第 4 句（l4 → r4）：“还没决定去滑冰还是看话剧”用“引导词 + 不定式 to do”结构；在英语中不定式前只能用 whether to do，绝不能用 if to do（排除错误干扰项 r2）。',
      pitfall_summary:
        '最容易踩两个陷阱：① 第 4 句没留意后面直接跟的是不定式 to go，误配了语法不成立的干扰项 if to go…；② 第 1 句看到 Could 就怀疑不能接 will leave。',
      core_understanding:
        '一张配对表串起九年级宾语从句四大核心考点：① 委婉 Could 算现在；② 客观真理一般现；③ 过去询问主过从过；④ 不定式前只认 whether to do！',
      extension_tip:
        '家长追问：“我还不知道接下来该做什么”用“疑问词 + to do”结构怎么说？（答：I don’t know what to do next. 疑问代词 what / which / who / how / whether 都可以接 to do，唯独 if 不行！）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 'polite Could + future will leave (l1->r3); scientific truth freezes (l2->r1); past asked + why he forgot (l3->r5); whether + infinitive (l4->r4, *if to do invalid)',
      },
      verify: V_EXTRA,
    },

    // =========================================================================
    // 6. eng.adverbial-clause (.6, .7, .8, .9)
    // =========================================================================
    {
      id: 'q.eng.adverbial-clause.6',
      topic_id: 'eng.adverbial-clause',
      role: 'practice',
      question_type: 'choice',
      prompt:
        '结果状语从句辨析：It was ______ fine weather yesterday, and the lake water was ______ clear that we took dozens of photos by the bank.',
      options: [
        {
          key: 'A',
          label: 'so; so',
          misconception:
            '第一空落脚的核心词是不可数名词 weather（fine 只是修饰 weather 的形容词），修饰名词短语必须用 such，不能用副词 so。',
        },
        {
          key: 'B',
          label: 'such; so',
        },
        {
          key: 'C',
          label: 'such a; so',
          misconception:
            'weather（天气）是不可数名词，前面绝对不能加不定冠词 a，应直接用 such fine weather。',
        },
        {
          key: 'D',
          label: 'such; such',
          misconception:
            '第二空 that 前面只有形容词 clear（清澈的），没有任何名词跟随，修饰单纯的形容词或副词必须用 so，不能用 such。',
        },
      ],
      correct_option: 'B',
      solving_tip:
        '选 so 还是 such，不要看紧挨空格的第一个词（两处第一个词都是形容词）！往后看到底“落脚点”有没有名词：落脚是名词用 such（再查可不可数定要不要 a），落脚只剩形容词/副词用 so！',
      explanation:
        '① 读懂句意：“昨天天气如此晴好，而且湖水如此清澈，以至于我们在岸边拍了好几十张照片。”前后两处都表达“如此……以至于……”的结果状语从句。\n② 突破第一空（such + 形容词 + 不可数名词）：空格后面是名词短语 fine weather，中心词是名词 weather，修饰名词词组必须用形容词 such（排除 A 项 so）；同时 weather 是高频不可数名词，绝不能加不定冠词 a（排除 C 项 such a），故第一空填 such。\n③ 突破第二空（so + 形容词 + that）：第二空与连词 that 之间只有一个纯形容词 clear（清澈的），后面没有带任何名词，修饰形容词或副词必须用副词 so（排除 D 项 such）。\n④ 对照核验：such fine weather 与 so clear that… 搭配严密地道，故选 B。',
      pitfall_summary:
        '八年级下册结果状语从句最容易踩两颗雷：一是看到空格后紧挨着形容词 fine 就条件反射选了 so（没往后看中心词 weather）；二是记住了选 such，却顺嘴背出“such a…”选了 C 项 such a fine weather，掉进了不可数名词加冠词的错误！',
      core_understanding:
        '四句口诀彻底通关 `so ... that` 与 `such ... that`：① 名词核心归 such——可数单数 `such + a/an + adj. + 单数名词`（such a nice day），复数或不可数去掉冠词 `such + adj. + 复数/不可数名词`（such fine weather）；② 形副核心归 so——`so + adj./adv. + that`（so clear that）；③ 唯一特例“多多少少还用 so”——名词前若出现表示数量的 `many / much / few / little`，一律改用 `so`（如 so many photos that…）！',
      extension_tip:
        '家长追问：如果把第一句里的不可数名词 weather 换成可数单数 day，“昨天是如此晴好的一天（It was ___ fine day yesterday）”，横线上该填 such 还是 such a？（答：要填 such a！因为 day 是单数可数名词，必须带冠词 a：such a fine day。）',
      math_check: {
        kind: 'rule_verified',
        rule_note:
          'result adverbial clauses: such + adj. + uncountable noun (such fine weather, no article a); so + standalone adjective + that (so clear that)',
      },
      verify: V_EXTRA,
    },
    {
      id: 'q.eng.adverbial-clause.7',
      topic_id: 'eng.adverbial-clause',
      role: 'practice',
      question_type: 'true_false',
      prompt:
        '【病句辨析】想表达“如果你不认真复习，这次测验就拿不到好成绩”，小宇写成：“You won’t get a good grade in the test unless you don’t review carefully.” 这句话写对了吗？',
      correct_boolean: false,
      misconception_hint: '把 unless 拆成它的等价词 if … not 代进去读一读，看看从句里发生了什么？',
      solving_tip:
        '看到 unless 和否定词 don’t 同时出现在同一个从句里，马上把 unless 换成“如果不”代回中文翻译一遍，检查是不是负负得正把意思说反了！',
      explanation:
        '① 拆解 unless 的底层含义：连词 unless 本身就已经包含了否定词 not，意思是“除非；如果不”（unless = if … not）。\n② 找出双重否定逻辑错误：小宇在 unless 引导的从句里又多加了一个否定词 don’t，整句 “unless you don’t review carefully” 翻译过来就变成了“除非你不认真复习（= 如果你认真复习），否则你拿不到好成绩”，这和原本想表达的意思完全相反！\n③ 给出两种正确改法：改法一（保留 unless，删去多余的 don’t）：You won’t get a good grade in the test unless you review carefully. 改法二（把 unless 换成 if，保留 don’t）：… if you don’t review carefully.\n④ 结论核验：原句误在 unless 从句中叠加否定导致句意颠倒，判断为“错误（false）”。',
      pitfall_summary:
        '这是中国学生写英语作文和做同义句转换时极其隐蔽的高频错误：脑子里想着中文“如果不……”，写了 unless 还觉得不够，又顺手补了一个 don’t！',
      core_understanding:
        '记住等式 unless = if + not！“一个否定顶两个词”——用了 unless 就把从句里的 don’t / doesn’t 收起来，不要搞双重否定把道理说反。',
      extension_tip:
        '家长追问：请把条件句 “If she doesn’t call me, I won’t go” 改写成用连词 unless 引导的同义句，该怎么写？（答：Unless she calls me, I won’t go. 特别注意去掉否定助动词 doesn’t 后，动词 call 必须补回三单尾巴变成 calls！）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 'unless already means if...not; adding don’t inside unless-clause inverts the intended conditional logic',
      },
      verify: V_EXTRA,
    },
    {
      id: 'q.eng.adverbial-clause.8',
      topic_id: 'eng.adverbial-clause',
      role: 'practice',
      question_type: 'step_order',
      prompt: '连词成句：“除非你每天练习，否则你通不过这次口语测试。”请把下列词块排成正确的英语句子：',
      items: [
        { id: 'a3', label: 'unless' },
        { id: 'a5', label: 'practice every day' },
        { id: 'a1', label: 'You won’t pass' },
        { id: 'a4', label: 'you' },
        { id: 'a2', label: 'the speaking test' },
      ],
      correct_order: ['a1', 'a2', 'a3', 'a4', 'a5'],
      misconception_hint: '先排大写开头的主句（“主将”），再接连词 unless 引导的条件状语从句（“从现”）。',
      solving_tip:
        '先找首字母大写的词块作主句开头，把“通不过口语测试”拼完整；再用连词 unless 引出条件从句“主语 + 一般现在时谓语”！',
      explanation:
        '① 拼装主句（主将）：5 个词块中只有 You won’t pass 首字母大写，排在第 1 位作主句开头；及物动词 pass（通过）后面必须紧跟宾语“这次口语测试” the speaking test，排在第 2 位，构成完整主句 You won’t pass the speaking test。\n② 引出条件从句（从现）：主句之后用条件连词 unless（“除非/如果不”）连接从句，排第 3 位。\n③ 排定从句主谓：连词后紧跟从句主语小写代词 you 排第 4 位，再接遵循“主将从现”的一般现在时谓语短语 practice every day 排第 5 位。\n④ 通读核验：You won’t pass the speaking test unless you practice every day，主将从现严密、句意自然，词块顺序为 You won’t pass → the speaking test → unless → you → practice every day。',
      pitfall_summary:
        '很多同学容易把宾语词块 the speaking test 误放到从句末尾 practice every day 的后面，那样主句及物动词 pass 缺少宾语，且从句末尾语序也不通顺。',
      core_understanding:
        '主从复合句拼装口诀：“主句主谓宾先站稳（You won’t pass + 宾语），连词居中当桥梁（unless），从句主谓紧相随（you + 一般现在时）”。',
      extension_tip:
        '家长追问：如果把从句主语 you 换成 he，“除非他每天练习”unless 后面那半句该怎么变？（答：变成 unless he practices every day，三单加 -s！）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 'main clause You won’t pass + object the speaking test + conjunction unless + subject you + present predicate practice every day',
      },
      verify: V_EXTRA,
    },
    {
      id: 'q.eng.adverbial-clause.9',
      topic_id: 'eng.adverbial-clause',
      role: 'practice',
      question_type: 'error_spot',
      prompt:
        '【分步找错】题目要求把条件句 “If Leo doesn’t catch the 7:30 subway tomorrow, he will miss the opening ceremony.” 用连词 unless 改写为同义句。请检查小航的 4 步改写过程，找出第一步出错的步骤并选出正确改法：',
      steps: [
        {
          id: 's1',
          label: '第 1 步（替换条件连词）：根据等式 unless = if ... not（除非；如果不），把句首的条件连词 If 替换为 Unless。',
        },
        {
          id: 's2',
          label: '第 2 步（去掉重复否定词）：因为 Unless 本身已经包含否定含义，删去原从句里的否定助动词 doesn’t，避免双重否定。',
        },
        {
          id: 's3',
          label: '第 3 步（写出从句部分）：删掉 doesn’t 后直接保留后面的动词原形，写出从句 “Unless Leo catch the 7:30 subway tomorrow,”。',
        },
        {
          id: 's4',
          label: '第 4 步（拼接主句）：主句保持一般将来时不变，合成 “Unless Leo catch the 7:30 subway tomorrow, he will miss the opening ceremony.”',
        },
      ],
      error_step_id: 's3',
      correction_options: [
        {
          key: 'A',
          label: '第 3 步不能删去否定词，应写成 Unless Leo doesn’t catch the 7:30 subway tomorrow,',
          misconception: 'unless 本身已表示“如果不”，再加 doesn’t 会造成双重否定，句意反变成“除非他赶不上地铁，否则会错过开幕式”。',
        },
        {
          key: 'B',
          label: '第 3 步有 tomorrow 表示明天，应改为将来时 Unless Leo will catch the 7:30 subway tomorrow,',
          misconception: 'unless 引导的条件状语从句必须严格遵守“主将从现”，用一般现在时代替一般将来时，从句绝不能加 will。',
        },
        {
          key: 'C',
          label: '第 3 步主语 Leo 是三单且 catch 以 ch 结尾，去掉 doesn’t 后应补回 -es，写成 Unless Leo catches the 7:30 subway tomorrow,',
        },
        {
          key: 'D',
          label: '第 3 步应直接给动词词尾加 -s，写成 Unless Leo catchs the 7:30 subway tomorrow,',
          misconception: '动词 catch 以字母组合 ch 结尾，变第三人称单数必须加 -es（catches），英语中不存在 catchs 的拼写。',
        },
      ],
      correct_option: 'C',
      misconception_hint: '在一般现在时里，否定助动词 doesn’t 替实义动词背走了什么词尾？把 doesn’t 删掉之后，主语 Leo 后面的动词还能保持原形吗？',
      solving_tip:
        '用“一换连词 unless、二删否定词、三查主将从现与三单变形”三道关卡逐步核对，重点检查删掉 doesn’t 后三单主语的动词词尾！',
      explanation:
        '① 核验第 1、2 步（s1、s2 均正确）：unless 等价于 if ... not，改写时把 If 换成 Unless，同时必须删掉从句里的否定助动词 doesn’t，前两步逻辑完全正确。\n② 定位首错步骤（s3 出错）：虽然从句里有 tomorrow，但 unless 条件从句遵循“主将从现”，用一般现在时；原句里三单标记被助动词 doesn’t 吸走了，如今删掉 doesn’t 变成肯定形式，主语 Leo 是第三人称单数，动词 catch（以 ch 结尾）必须补回 -es 变成 catches！小航在第 3 步直接保留原形 catch 出错（第 4 步的主句时态本身无误）。\n③ 核对拼写细节：catch 以 ch 结尾加 -es 写作 catches（排除错拼的 D 项），故选 C。',
      pitfall_summary:
        '做 if ... doesn’t 转 unless 同义句改写时，十个错题里有七个都是删掉了 doesn’t 却顺手照抄后面的动词原形，忘了把第三人称单数词尾还给动词！',
      core_understanding:
        '同义改写公式：If + 三单主语 + doesn’t + 动词原形 ⇔ Unless + 三单主语 + 动词三单形式（-s / -es）！两头转换都要盯着三单尾巴。',
      extension_tip:
        '家长追问：反过来，把 “Unless Mary studies hard, she won’t make progress.” 改回用 If 引导的句子，studies 要怎么变？（答：If Mary doesn’t study hard, she won’t make progress. 加上 doesn’t 后，studies 要打回原形 study！）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 's1 (If->Unless) and s2 (drop doesn’t) are valid; first error is s3 failing to restore 3sg -es on catch -> catches for subject Leo',
      },
      verify: V_EXTRA,
    },

    // =========================================================================
    // 7. eng.relative-clause (.6, .7, .8, .9)
    // =========================================================================
    {
      id: 'q.eng.relative-clause.6',
      topic_id: 'eng.relative-clause',
      role: 'practice',
      question_type: 'error_spot',
      prompt:
        '【分步找错】题目要求把两个简单句 “I really love the science book. My uncle gave it to me yesterday.” 合并为一个含有定语从句的复合句。请检查小桐的 4 步合并过程，找出最早出错的一步并选出正确改法：',
      steps: [
        {
          id: 's1',
          label:
            '第 1 步（定位共同指代物定先行词）：第 1 句的 the science book 与第 2 句的代词 it 指同一本书，确定主句被修饰的先行词为 the science book。',
        },
        {
          id: 's2',
          label:
            '第 2 步（分析成分选关系代词）：先行词指“物”，且 it 在第 2 句中作动词 gave 的直接宾语（并非“书的……”所属定语，不选 whose），故选用关系代词 that（或 which）。',
        },
        {
          id: 's3',
          label:
            '第 3 步（写出定语从句部分）：把关系代词 that 放在第 2 句最前面，原第 2 句其余单词全部保留，写成从句 that my uncle gave it to me yesterday。',
        },
        {
          id: 's4',
          label:
            '第 4 步（紧贴先行词嵌入主句）：把从句紧跟在先行词 the science book 身后，合成 “I really love the science book that my uncle gave it to me yesterday.”',
        },
      ],
      error_step_id: 's3',
      correction_options: [
        {
          key: 'A',
          label:
            '把第 2、3 步的关系代词 that 改换成所有格关系代词 whose，同时继续保留从句里的代词 it',
          misconception:
            'whose 表示“……的”且后面必须紧跟被修饰的名词（如 whose cover），此处从句缺的是 gave 的宾语，且定语从句中绝不能保留重复代词 it。',
        },
        {
          key: 'B',
          label:
            '删去第 3 步从句中已被关系代词 that 替代的重复宾语代词 it，改为 that my uncle gave to me yesterday',
        },
        {
          key: 'C',
          label:
            '保留第 3 步从句里的代词 it 不删，改为删掉开头的 that，直接写成 my uncle gave it to me yesterday',
          misconception:
            '即使省略作宾语的关系代词 that，也必须先删去重复宾语 it（即 my uncle gave to me yesterday）；保留 it 会变成两个无连词句子硬拼的语法病句。',
        },
        {
          key: 'D',
          label:
            '把第 3 步的关系代词 that 换成 who，同时删掉从句中的代词 it',
          misconception:
            '删掉重复宾语 it 是对的，但先行词 the science book 是“物”而不是“人”，绝对不能使用只指人的关系代词 who。',
        },
      ],
      correct_option: 'B',
      misconception_hint:
        '关系代词 that（或 which）本身就是拿来“顶替”第 2 句里的代词 it 的！既然替身上场了，原来的 it 还能留在句子里占着宾语位置吗？',
      solving_tip:
        '沿着两句合一定语从句的四步口诀逐一核查：“一找同指先行词 → 二按人/物与主宾所属选代词 → 三用关系代词替换并【删去原代词】 → 四紧贴先行词身后”！',
      explanation:
        '① 核验第 1、2 步（s1、s2 均正确）：两句的公共交集是 the science book = it，先行词 the science book 指物；it 在第 2 句中作 gave 的宾语（若是“书的封面 its cover”才换用 whose cover），因此选指物关系代词 that 或 which 完全正确。\n② 定位最早错步（s3 出错）：关系代词的本质是“连接词 + 代词替身”二合一！既然已经在从句开头派出了关系代词 that 顶替原句中的宾语 it，原句里的代词 it 就必须彻底删除；小桐在第 3 步未删 it，导致动词 gave 出现了 that 和 it 两个重复直接宾语（第 4 步嵌入位置本身正确，只是继承了第 3 步的冗余代词）。\n③ 落实修正方案：按 B 项删去多余的 it 后，正确合句为 “I really love the science book that my uncle gave to me yesterday.”（或省略作宾语的 that 写作 “…the science book my uncle gave to me yesterday.”）。',
      pitfall_summary:
        '九年级学生初学合并定语从句时，课堂作文与句型转换里排名第一的顽固病句就是“舍不得删掉原句末尾的 it / them / him”（如写出 *the movie that we watched it last night），一定要养成“关系代词一进场，原句代词必退场”的肌肉记忆！',
      core_understanding:
        '一张表看清两句合并定语从句的“替换删除法则”：① 代替人称代词主格（he/she/they/it）→ 删原主格，换 who/which/that 作从句主语；② 代替人称代词宾格（him/her/them/it）→ 删原宾格，换 who(m)/which/that（可省）移至从句头；③ 代替形容词性物主代词（his/her/its/their + 名词）→ 删原物主代词，换 whose + 名词移至从句头！',
      extension_tip:
        '家长追问：如果第 2 句改成 “Its pictures are very vivid.（它的插图非常生动）”，把这两句合并成一个定语从句时该删掉哪个词、换成哪个关系代词？（答：删掉物主代词 Its，换成所有格关系代词 whose，合成 I really love the science book whose pictures are very vivid.）',
      math_check: {
        kind: 'rule_verified',
        rule_note:
          's1 (antecedent the science book) and s2 (object relative pronoun that/which, not whose) are valid; first error is s3 retaining resumptive pronoun *it after relative pronoun that replaces it → delete it (option B)',
      },
      verify: V_EXTRA,
    },
    {
      id: 'q.eng.relative-clause.7',
      topic_id: 'eng.relative-clause',
      role: 'practice',
      question_type: 'fill_blank',
      prompt:
        '用 be 动词的一般现在时形式填空：All the students who ______ interested in AI programming can sign up at the computer room today.',
      accepted_answers: ['are'],
      case_sensitive: false,
      placeholder: '输入一个 be 动词',
      misconception_hint: '关系代词 who 在定语从句中作主语时，它代表的是前面的哪一个名词？这个名词是单数还是复数？',
      solving_tip:
        '别把关系代词 who 当成单数疑问词“谁”！往前找一步，圈出 who 替身的那个先行词是单数还是复数，be 动词就跟着它走！',
      explanation:
        '① 读懂句意：“所有对人工智能编程感兴趣的学生今天都可以去机房报名。”\n② 明确主谓一致规则：在定语从句 “who ___ interested in AI programming” 中，关系代词 who 充当从句主语；关系代词本身没有固定的单复数，它代表前面的先行词，因此从句谓语动词的单复数必须与先行词严格保持一致！\n③ 核对先行词与时态：空格前被修饰的先行词是复数名词 the students（学生们），结合题目要求与句末 today / can sign up 均为一般现在时，复数主语对应的现在时 be 动词必然是 are。\n④ 代入检验：All the students (who are interested in AI programming) can sign up… 主谓一致完全正确。',
      pitfall_summary:
        '不少同学受特殊疑问句 “Who is interested in…?”（谁感兴趣？作疑问词默认单数用 is）的干扰，在定语从句里看到 who 也习惯性错填成 is！',
      core_understanding:
        '定语从句里的 who / that / which 就像一面“镜子”——镜子前面站着单数先行词（the student），后面谓语就用 is；镜子前面站着复数先行词（the students），后面谓语就用 are！',
      extension_tip:
        '家长追问：如果把句首的 All the students 换成 A student，“对编程感兴趣的学生今天可以报名（A student who ___ interested in…）”横线改填什么？（答：改填 is！先行词变成了单数 A student。）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 'relative pronoun who as clause subject agrees with plural antecedent the students -> present simple are',
      },
      verify: V_EXTRA,
    },
    {
      id: 'q.eng.relative-clause.8',
      topic_id: 'eng.relative-clause',
      role: 'practice',
      question_type: 'true_false',
      prompt:
        '【病句辨析】想表达“这是我读过的最感人的一封信，我很敬佩那位故事感动了所有人的作者”，小琳写：“This is the most touching letter that I have ever read, and I admire the writer whose story moved everyone.” 句中的两个关系代词（that 和 whose）都用对了吗？',
      correct_boolean: true,
      misconception_hint: '分别检查两处：① 先行词 letter 前面有最高级 the most touching 时用哪个词；② writer 和 story 是什么关系。',
      solving_tip:
        '把长句从 and 拆成前后两半逐一诊断：前半句看 letter 前面的最高级修饰词，后半句看 writer 与紧跟其后的名词 story 的关系！',
      explanation:
        '① 诊断第一处关系代词（that）：前半句先行词 letter（信）指物，且前面有形容词最高级 the most touching（最感人的）修饰；根据定语从句特殊规则，先行词被最高级修饰时，指物只用 that 不用 which，此处用 that 完全正确！\n② 诊断第二处关系代词（whose）：后半句先行词是 the writer（那位作者），空格位置后面紧跟名词 story（故事），在从句 “whose story moved everyone” 中表示“那位作者的故事感动了所有人”，属于典型的所属关系（the writer’s story），用所有格关系代词 whose + 名词完全正确！\n③ 综合结论：两处关系代词均精准命中各自的核心规则，整句表达地道无误，故判断为“正确（true）”。',
      pitfall_summary:
        '有些同学看到前半句 letter 是物，误以为一定要用 which 才对（其实有最高级时用 that 最规范）；还有同学把后半句的 whose story 误以为应该用 who story。',
      core_understanding:
        '两句口诀同时过关：① “最高级、序数词在先行词前站岗，关系代词认准 that”；② “先行词后紧跟名词表‘……的’，不管人或物认准 whose”。',
      extension_tip:
        '家长追问：“这是我参观过的第一座博物馆（This is the first museum ___ I have visited）”横线上填 that 还是 which？（答：填 that！先行词被序数词 the first 修饰，只用 that。）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 'superlative the most touching letter requires that; possessive the writer + noun story requires whose -> both correct',
      },
      verify: V_EXTRA,
    },
    {
      id: 'q.eng.relative-clause.9',
      topic_id: 'eng.relative-clause',
      role: 'practice',
      question_type: 'match_pairs',
      prompt:
        '定语从句“关系代词 + 主谓一致”精准配对：请找准每句真正的先行词（特别留意 one of 与 the only one of 对比及不定代词特例），为左侧每句匹配唯一正确的组合（右侧含 1 个干扰项）：',
      left_items: [
        {
          id: 'l1',
          label: 'Emma is one of the girls ______ won the city chess match.',
        },
        {
          id: 'l2',
          label: 'Emma is the only one of the girls ______ won the city chess match.',
        },
        {
          id: 'l3',
          label: 'Everything ______ on this reading list can be borrowed for free.',
        },
        {
          id: 'l4',
          label: 'The two stone bridges ______ famous in this town attract many painters.',
        },
      ],
      right_options: [
        { id: 'r1', label: 'who has' },
        { id: 'r2', label: 'which is' },
        { id: 'r3', label: 'who have' },
        { id: 'r4', label: 'that is' },
        { id: 'r5', label: 'which are' },
      ],
      correct_pairs: [
        { left_id: 'l1', right_id: 'r3' },
        { left_id: 'l2', right_id: 'r1' },
        { left_id: 'l3', right_id: 'r4' },
        { left_id: 'l4', right_id: 'r5' },
      ],
      misconception_hint:
        '一比 one of + 复数名词（修饰复数）与 the only one of + 复数名词（修饰唯一那一个）；二记不定代词 Everything 后禁用 which！',
      solving_tip:
        '每句先用圆圈确定关系代词真正指代的先行词：先判人还是物（以及是不是不定代词）选准 who / which / that，再看先行词单复数拍板谓语动词！',
      explanation:
        '① 配对第 1 句（l1 → r3）：“one of + 复数名词（the girls）”结构中，定语从句修饰的是复数名词 the girls（赢得比赛的女孩们当中的一个），指人且为复数，配 who have（won）。\n② 配对第 2 句（l2 → r1）：一旦前面加上 the only，变成 “the only one of the girls”（女孩们中唯一赢得比赛的那一个），真正的先行词就确定为单数的 the only one，因此从句助动词必须用单数，配 who has（won）。\n③ 配对第 3 句（l3 → r4）：先行词是不定代词 Everything，按规则指物只能用 that 不能用 which（排除干扰项 r2 which is），且复合不定代词作单数看，配 that is。\n④ 配对第 4 句（l4 → r5）：先行词 The two stone bridges 指物且为复数，后接形容词 famous 需用复数系动词 are，配 which are。',
      pitfall_summary:
        '两大经典失分易错点：① 分不清第 1 句和第 2 句，把两句的 who have 与 who has 配反；② 第 3 句看到 Everything 指物就误选了干扰项 which is。',
      core_understanding:
        '定语从句双对比：① “one of 复数谓语复，the only one of 谓语单”；② “普通之物 which / that 皆可，不定代词（everything / anything / all）只认 that 且算单数”！',
      extension_tip:
        '家长追问：“王磊是我们班唯一一个会拉小提琴的男生（Wang Lei is the only one of the boys who ___ the violin）”横线填 play 还是 plays？（答：填三单 plays！因为前面有 the only one，先行词是单数。）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 'one of the girls -> plural who have; the only one of the girls -> singular who has; Everything -> that is (*which is invalid); two bridges -> which are',
      },
      verify: V_EXTRA,
    },
  ],
};
