import type { SeedSliceExpansion } from './validate-slice.ts';

const V_EXTRA = {
  status: 'confirmed' as const,
  reviewer: 'RootTrace 英语教研扩充组（逐题确认）',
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
        '先看 so far 和 three times 说的是到现在为止的几次，再看 last month 说的是哪一次。',
      explanation:
        '①这句话的意思是：“到目前为止，格林先生去过北京三次，上个月他又去了一次。”\n②前半句有 so far（到目前为止），说到现在一共去过三次，用 has been to。A 的 went 是过去式，不能放在 has 后面，D 的 went 和 so far 搭配不上。\n③后半句有 last month（上个月），要用一般过去时 went，不能像 C 那样用 has gone。\n④把两个答案放回原句：Mr. Green has been to Beijing three times, and he went there again last month. 选 B。',
      pitfall_summary:
        '两处都说去北京，容易填成同一种时态。前面数次数，后面只说上个月那一次。',
      core_understanding:
        '说去过某地又回来了，用 have 或 has been to。说去了还没回来，用 have 或 has gone to。',
      extension_tip:
        '如果格林先生去了北京还没回来，怎么说？（答：He has gone to Beijing.）',
    },
    'q.eng.present-perfect.2': {
      solving_tip:
        '看看 for three years 和 still helps me。三年来一直没变的是什么？',
      explanation:
        '①这本词典在我手里已经三年了，现在还帮得上忙。\n②从三年前到现在，我一直有这本词典，要用现在完成时。B 的 bought 和 D 的 had 都是一般过去时。\n③C 的 have bought 虽然是现在完成时，但买下这本词典只要一会儿，持续三年的是“拥有”。\n④表示“拥有”的 have 的过去分词是 had。加上助动词 have，得到 have had，选 A。',
      pitfall_summary:
        '中文说“买了三年了”，容易照着写成 have bought。想想这三年里，词典是不是一直在手里。',
      core_understanding:
        'have had 里的两个词不重复。前一个 have 帮忙表示现在完成时，had 表示“拥有”。',
      extension_tip:
        '“我姐姐买这辆自行车两年了”怎么说？（答：My sister has had this bike for two years.）',
    },
    'q.eng.present-perfect.3': {
      solving_tip:
        '想一想，2015 回答的是“从哪年开始”还是“一共多久”？',
      explanation:
        '①叔叔从 2015 年起就一直当数学老师。\n②since 后面说从什么时候开始，如 since last week。for 后面说持续了多久，如 for three months。\n③2015 是开始的年份，所以填 since，读作 has worked as a math teacher since 2015。',
      pitfall_summary:
        '看见数字容易想到 for。再看看数字后面有没有 years，分清年份和年数。',
      core_understanding:
        '用 since 说从什么时候开始，用 for 说持续了多久。',
      extension_tip:
        '换成 ten years ago 呢？（答：填 since。“十年前”说的是从什么时候开始。）',
    },
    'q.eng.present-perfect.4': {
      solving_tip:
        '看看 He’ll be back in an hour，汤姆现在回来了吗？',
      explanation:
        '①到处找不到汤姆，一小时后才回来，说明汤姆已经去了图书馆。\n②A 的 has been to 表示去过又回来了。C 的 goes 常说平时去哪儿，D 的 will go 是说以后要去。\n③这里说人已经去了，还没回来，所以填 has gone，选 B。',
      pitfall_summary:
        '只看到“去图书馆”就容易选 has been。看看还要多久才回来，就知道现在人不在。',
      core_understanding:
        '问某人现在在哪儿，回答时可以用 has gone to 加地点，说人去了哪里。',
      extension_tip:
        '汤姆已经回来了，想说“汤姆去过图书馆”，怎么说？（答：Tom has been to the library.）',
    },
    'q.eng.present-perfect.5': {
      solving_tip:
        '比较 a week ago 和 for a week，想想这一周里书在谁手上。',
      explanation:
        '①原句说我一周前借了书，现在还没还。改写后要说书在我手里已经一周了。\n②borrow 说的是借到书那一下，不能用 borrowed 来表示这一周一直拿着书。\n③keep 表示“留着”，过去分词是 kept，不是 keeped。前面已经有 have，填 kept。\n④连起来是 I have kept this library book for a week. 填 had 也能表示书在我这里已经一周了。',
      pitfall_summary:
        '看见 borrowed 就想照抄。用 for a week 改写时，要说借来以后书一直在手上。',
      core_understanding:
        '说什么时候借到书用 borrow，说借来放了多久用 keep。',
      extension_tip:
        '“电影已经开始五分钟了”怎么说？（答：The movie has been on for five minutes.）',
    },

    // =========================================================================
    // 2. eng.passive-voice (q.eng.passive-voice.1 .. 5)
    // =========================================================================
    'q.eng.passive-voice.1': {
      solving_tip:
        '先看谁建图书馆、谁借书，再看 last year 和 every week。',
      explanation:
        '①图书馆是人建的，书是人借的。两处都要用被动语态，A 却都写成了主动语态。\n②去年建成用 was built。每周都有人借书，books 又是复数，用 are borrowed。B 把两处时间弄反了。\n③C 虽然有 was 和 are，后面却用了原形 build 和 borrow。两处都要用过去分词，所以选 D。',
      pitfall_summary:
        '看到 last year 就把两空都写成过去时。第二空说的是每周都发生的事。',
      core_understanding:
        '被动语态用 be 加过去分词。先看动作发生的时间，再看主语是单数还是复数，选合适的 be。',
      extension_tip:
        '把 last year 换成 next year，第一空填什么？（答：will be built。）',
    },
    'q.eng.passive-voice.2': {
      solving_tip:
        '想想英语里说“发生事故”时，谁放在 happen 前面。',
      explanation:
        '①这句话想说昨天这里发生了一起小事故。\n②happen 是不及物动词，后面不能直接接宾语。事故本身就可以作主语，不用说“被发生”。\n③yesterday 表示昨天，用 happened 就够了。原句不对，改成 A small accident happened here yesterday.',
      pitfall_summary:
        '看到 accident 不是人，就容易想加 was。先看动词，happen 本身就表示“发生”。',
      core_understanding:
        '说某件事发生了，把这件事放在 happened 前面就行。',
      extension_tip:
        '“这个故事发生在十年前”怎么说？（答：This story happened ten years ago.）',
    },
    'q.eng.passive-voice.3': {
      solving_tip:
        '看 next year，再想想桥能自己建东西吗？',
      explanation:
        '①next year 是明年，要说将来会发生的事。B 的 is built 没表示出将来。\n②桥是人建的，A 的 will build 却把桥当成了建东西的一方。\n③D 的 will built 少了 be。will 后接原形 be，再加 build 的过去分词 built，所以选 C，will be built。',
      pitfall_summary:
        '记得要用 built，却忘了 will 后不能直接接过去分词。检查中间有没有 be。',
      core_understanding:
        '要说某样东西将被建成，用 will be built。',
      extension_tip:
        '“这座桥今年能建成”怎么说？（答：The bridge can be built this year.）',
    },
    'q.eng.passive-voice.4': {
      solving_tip:
        '先找出被修建的是哪样东西，把它放在句首作主语。',
      explanation:
        '①要说长城是怎么建成的，先放 The Great Wall。\n②长城是过去建的，主语是单数，所以接 was built。\n③by 后面放修建长城的人。整句是 The Great Wall was built by ancient Chinese people.',
      pitfall_summary:
        '想按“古代中国人修建长城”来排，容易把人放到句首。这里要先说长城。',
      core_understanding:
        '被动句里，想补充是谁做的，可以把人放在 by 后面。',
      extension_tip:
        '改成主动句怎么说？（答：Ancient Chinese people built the Great Wall.）',
    },
    'q.eng.passive-voice.5': {
      solving_tip:
        '看清用的是 take place，还是表示“举办”的 hold。',
      explanation:
        '①运动会在下周五举行，next Friday 提醒我们说的是将来。\n②take place 本身就表示“举行”，不用被动语态。B 虽然用了 will，却多加了被动形式。\n③C 和 D 也用了被动形式，D 还写成了过去时。用 will take place，选 A。',
      pitfall_summary:
        '中文说“运动会被举办”，容易想加 be。先看动词，take place 不能这样用。',
      core_understanding:
        '同一件事可以说 The meeting takes place，也可以说 The meeting is held。',
      extension_tip:
        '把 take place 换成 hold，该填什么？（答：will be held。）',
    },

    // =========================================================================
    // 3. eng.non-finite-verbs (q.eng.non-finite-verbs.1 .. 5)
    // =========================================================================
    'q.eng.non-finite-verbs.1': {
      solving_tip:
        '先想想做完了什么，再想想出去是为了做什么。',
      explanation:
        '①前半句说做完了作业。finish 后接动词的 -ing 形式，用 doing，不能用 B 的 to do 或 C 的 do。\n②后半句说出去是为了打篮球。表示目的用 to play，D 的 playing 没说出这个意思。\n③连起来就是 finished doing his homework 和 went out to play basketball，选 A。',
      pitfall_summary:
        '看到两空都是动词，容易填成一样的形式。第一空看 finish，第二空看出去的目的。',
      core_understanding:
        '说做完某事用 finish doing，说出去做某事用 go out to do。',
      extension_tip:
        '“练习说英语来提高口语”中，practice 后用什么？（答：用 speaking，表示目的再接 to improve spoken English。）',
    },
    'q.eng.non-finite-verbs.2': {
      solving_tip:
        '先把 look forward to 连起来读，想想 to 后能不能放名词。',
      explanation:
        '①大家都盼着在夏令营见到你。\n②可以说 look forward to the summer camp，盼着夏令营到来。这里的 to 是介词。\n③介词后要说“见到你”，用动名词 seeing，所以填 seeing。',
      pitfall_summary:
        '看到 to 就写 see，容易忽略前面的 look forward。这里的 to 和前面几个词是一组。',
      core_understanding:
        'look forward to 后面既能接名词，也能接动词的 -ing 形式。',
      extension_tip:
        'pay attention to ___ to the teacher 里，listen 怎么变？（答：填 listening，这里的 to 也是介词。）',
    },
    'q.eng.non-finite-verbs.3': {
      solving_tip:
        '看清 made 后面是谁，再找这个人做了什么。',
      explanation:
        '①这部有趣的电影把大厅里的人都逗笑了。\n②表示“让某人做某事”，用 make 加人再加动词原形，不用 A 的 to laugh。\n③C 的 laughed 跟着 made 变了过去式，D 的 laughs 跟着 everyone 加了 s。这里都不需要，选 B，laugh。',
      pitfall_summary:
        '看到 everyone 容易想到 laughs。这里已经有 made 了，laugh 不用跟着 everyone 变。',
      core_understanding:
        '说什么东西让人发笑，可以用 make someone laugh。',
      extension_tip:
        '换成 Everyone was made ___ happily，填什么？（答：填 to laugh，变成被动句要补上 to。）',
    },
    'q.eng.non-finite-verbs.4': {
      solving_tip:
        '先找出 decide、enjoy 和 practice，想想这些词后面的动词该用什么形式。',
      explanation:
        '①A 说决定学法语，decide 后要用 to learn。B 说喜欢看漫画，enjoy reading 正确。\n②C 的 for 是介词，后面用 helping。D 说每天练琴，practice 后要接 playing，不是 to play。\n③E 说父母想让我当医生，want me to be 用得对。选 B、C、E。',
      pitfall_summary:
        'decide 和 practice 后面都能说要做的事，但不能都接 to。把 decide to learn 和 practice playing 分开读。',
      core_understanding:
        '动词用哪种形式，要看前面的词。比如 enjoy 后接 doing，want 后可以接人再接 to do。',
      extension_tip:
        'He left without ___ goodbye. 填 say 还是 saying？（答：填 saying，因为 without 是介词。）',
    },
    'q.eng.non-finite-verbs.5': {
      solving_tip:
        '想想休息是刚停下来的事，还是接下来要做的事。',
      explanation:
        '①前面说累了，所以要停下正在做的事，休息一会儿。\n②stopped to have a rest 表示停下来去休息。要是写成 stopped having a rest，就成了结束休息。\n③原句正好说出了“停下来休息”，所以写对了。',
      pitfall_summary:
        '中文里两种说法都有“停”。看看停下来以后才开始做什么，就知道要不要用 to。',
      core_understanding:
        'stop doing 是不再做这件事，stop to do 是停下手头的事去做另一件事。',
      extension_tip:
        '老师说“别说话了”，怎么说？（答：Stop talking.）',
    },

    // =========================================================================
    // 4. eng.wh-question-order (q.eng.wh-question-order.1 .. 5)
    // =========================================================================
    'q.eng.wh-question-order.1': {
      solving_tip:
        '把问句放在 tell me 后面，先找主语 Mr. Wang。',
      explanation:
        '①要告诉我的是“王先生住在哪儿”，所以 where 仍放在从句开头。C 把 where 放到了最后。\n②A 照抄了问句，把 does 放在主语前。从句要像陈述句一样先说 Mr. Wang，再说住。\n③去掉 does 后，主语是第三人称单数，要用 lives。B 的 live 少了 s，所以选 D，where Mr. Wang lives。',
      pitfall_summary:
        '只删 does 容易留下 live。读一遍 Mr. Wang lives here，就知道该用 lives。',
      core_understanding:
        '把带 does 的问句放进宾语从句时，去掉提问用的 does，动词要跟主语搭配。',
      extension_tip:
        '把 What does your brother like? 放进 I know 后怎么说？（答：I know what your brother likes.）',
    },
    'q.eng.wh-question-order.2': {
      solving_tip:
        '问的是到站时间，先把 when 放在从句开头。',
      explanation:
        '①要问“你知道火车什么时候到吗”，用 when 接在 Do you know 后。\n②火车是主语，放在 will 前面。will 表示将来，要保留，后面接原形 arrive。\n③排成 when the train will arrive。整句是 Do you know when the train will arrive?',
      pitfall_summary:
        '照着原问句排成 when will the train arrive，等于又问了一次。先说火车，再说会到。',
      core_understanding:
        '宾语从句里，表示将来的 will 放在主语后面。',
      extension_tip:
        '把 Where can I buy stamps? 放进 Could you tell me 后呢？（答：Could you tell me where I can buy stamps?）',
    },
    'q.eng.wh-question-order.3': {
      solving_tip:
        '先问自己，What is wrong with the bike? 里哪个词是主语？',
      explanation:
        '①问“自行车怎么了”，what 本身就是主语。the bike 跟在 with 后面，不是主语。\n②B 把 the bike 当成了主语。A 和 D 都想把 is 往后挪，却拆开了 is wrong。\n③原来就已经是主语在前，不用调换。选 C，what is wrong with the bike。',
      pitfall_summary:
        '看到宾语从句就把 is 挪到末尾，容易写错。先看看疑问词自己是不是主语。',
      core_understanding:
        '疑问词本身作主语时，它后面直接跟谓语，放进宾语从句也一样。',
      extension_tip:
        'What’s the matter with Tom? 放在 Please tell me 后呢？（答：Please tell me what’s the matter with Tom.）',
    },
    'q.eng.wh-question-order.4': {
      solving_tip:
        '先找是谁买东西，再看 did 说的是现在还是过去。',
      explanation:
        '①what 问买了什么，放在从句开头。买东西的是 your sister，排在 what 后面。\n②did 在原问句里表示过去。去掉 did 后，buy 要换成过去式 bought。\n③空里填 what your sister bought。整句是 I don’t know what your sister bought.',
      pitfall_summary:
        '只记得删 did 就容易剩下 buy。想想原句问的是已经买了什么。',
      core_understanding:
        '去掉提问用的 did 后，要让后面的动词表示过去。',
      extension_tip:
        '把 Where did they go yesterday? 放进 Do you know 后呢？（答：Do you know where they went yesterday?）',
    },
    'q.eng.wh-question-order.5': {
      solving_tip:
        '问年龄用 how old，这两个词要放在一起。',
      explanation:
        '①how old 合起来问“多大年纪”。B 把 old 放在最后，拆开了这两个词。\n②从句里先放主语 your grandma，再放 is。A 还保留了原问句的顺序。\n③D 看见主语是一个人就多加了 does，可这里已经有 is。选 C，how old your grandma is。',
      pitfall_summary:
        '想把 is 挪到后面时，容易把 old 也挪走。问年龄的 how old 不拆开。',
      core_understanding:
        'how old 和 how far 这样的疑问词组放在从句开头，后面按陈述句的顺序说。',
      extension_tip:
        '把 How far is the station? 放进 Can you tell me 后呢？（答：Can you tell me how far the station is?）',
    },

    // =========================================================================
    // 5. eng.object-clause (q.eng.object-clause.1 .. 5)
    // =========================================================================
    'q.eng.object-clause.1': {
      solving_tip:
        '先读答话。对方是在指路，还是在说几点开门？',
      explanation:
        '①答话说直走，到第一个路口左转。问的应该是怎么去邮局，不是 D 问的几点开门。\n②A 的 where is the nearest post office 和 C 的 how can I get 都能单独用来问路。但放在 tell me 后面，主语要放在 is 或 can 前。\n③B 的 how I can get to the nearest post office 既是问路，语序也对。选 B。',
      pitfall_summary:
        '只看见邮局就选 A，容易忘了前面已有 Could you please tell me。把问路的话放进去还要改语序。',
      core_understanding:
        '宾语从句要用陈述语序。做对话题时，还要看看对方的回答能不能答上问话。',
      extension_tip:
        '如果对方回答 At 8:30 every morning. 应选哪句？（答：D，问邮局几点开门。）',
    },
    'q.eng.object-clause.2': {
      solving_tip:
        '想想地球绕太阳转，是只在老师讲课那天才发生的吗？',
      explanation:
        '①我小时候，地理老师告诉我们，地球绕着太阳转。\n②told 说的是过去讲过这件事。地球绕太阳转是自然规律，从句通常仍用一般现在时，不跟着 told 选 B 的 moved，也不用 D 的 will move。\n③the earth 是单数，不能用 C 的 move，要用 moves，选 A。',
      pitfall_summary:
        '看到 told 就把后面的动词也改成过去式。先看看老师说的是过去的一件事，还是一直如此的自然规律。',
      core_understanding:
        '转述自然规律时，即使主句说的是过去，从句也常用一般现在时。',
      extension_tip:
        'Grandma told me that the sun ___ in the west. 用一般现在时，填 set 还是 sets？（答：sets，太阳从西边落下是自然规律。）',
    },
    'q.eng.object-clause.3': {
      solving_tip:
        '看空后紧跟的 or not，试着读成“来还是不来”。',
      explanation:
        '①我不确定班主任今晚是否来参加聚会。A 的 that 只引出一件事，不表示“是否”。\n②C 的 what 问“什么”，这里不缺要问的东西。B 的 if 也能表示“是否”，但不能在这里直接接 or not。\n③把 whether 和 or not 放在一起，表示“是否”，选 D。',
      pitfall_summary:
        '知道 if 和 whether 都能表示“是否”，就容易以为随便选哪个都行。再看 or not 紧跟在哪儿。',
      core_understanding:
        'or not 紧跟在表示“是否”的词后面时，用 whether or not。',
      extension_tip:
        'I don’t know ___ to go or stay. 可以填 if 吗？（答：不可以，要说 whether to go or stay。）',
    },
    'q.eng.object-clause.4': {
      solving_tip:
        '先看赵老师问的是什么，再看 did Leo finish 能不能照搬。',
      explanation:
        '①赵老师问利奥是否完成了科学报告。第 1 步用 if 表示“是否”是对的，A 换成 that 就没有这个意思了。\n②第 2 步先错了。宾语从句里要先说 Leo，不能像原问句那样把 did 放在前面。\n③去掉 did 后，finish 要变成 finished。C 用原形没表示过去，D 又用 did 又用 finished，把过去表示了两次。\n④整句写成 Miss Zhao asked if Leo finished the science report. 选 B。',
      pitfall_summary:
        '只把 did 移到 Leo 后面，又把 finish 改成 finished，容易多写一个 did。这里用 Leo finished 就够了。',
      core_understanding:
        '转述能用 yes 或 no 回答的问题，可以用 if 或 whether 引出宾语从句，再按陈述句的顺序说。',
      extension_tip:
        '原问句换成 Can Leo finish the science report? 怎么转述？（答：Miss Zhao asked if Leo could finish the science report.）',
    },
    'q.eng.object-clause.5': {
      solving_tip:
        '先找 where 后面是谁，再看 is 放在哪儿。',
      explanation:
        '①整句在问“能告诉我最近的书店在哪儿吗”，Could you tell me 已经是在提问。\n②where 后面先说 the nearest bookshop，再放 is，正是宾语从句要用的陈述语序。\n③所以 Could you tell me where the nearest bookshop is? 写对了。',
      pitfall_summary:
        '看到问号就想把 is 放到书店前面。问号是整句话的，不用在从句里再提问一次。',
      core_understanding:
        '整句话可以是问句，里面的宾语从句仍按陈述句的顺序说。',
      extension_tip:
        '换成 where is the nearest bookshop 行吗？（答：不行，这个顺序适合单独提问。）',
    },

    // =========================================================================
    // 6. eng.adverbial-clause (q.eng.adverbial-clause.1 .. 5)
    // =========================================================================
    'q.eng.adverbial-clause.1': {
      solving_tip:
        '先把 if 读成“如果”，再看 rain 在这里是动词还是形容词。',
      explanation:
        '①明天如果不下雨，我们就去爬山。主句说将来的安排，if 后面说条件，用一般现在时，不选 A 的 won’t rain。\n②rain 在这里是动词，不能像 D 那样直接在前面加 isn’t。\n③主语是 it，不能用 B 的 don’t。要说 it doesn’t rain，选 C。',
      pitfall_summary:
        '看到 tomorrow 就想两边都用 will。看看哪一边在说条件，这一边要用一般现在时。',
      core_understanding:
        '说将来的打算时，主句可以用 will，if 引出的条件通常用一般现在时。',
      extension_tip:
        '换成 if it ___ rainy tomorrow 怎么填？（答：填 isn’t，rainy 是形容词。）',
    },
    'q.eng.adverbial-clause.2': {
      solving_tip:
        '分清哪件事说的是时间，哪件事是我要做的。',
      explanation:
        '①林老师今天下午一回办公室，我就把你的话转告给她。\n②When 后面说什么时候转告，用一般现在时，不用 B 的 will come。Miss Lin 是一个人，要用 comes，C 的 come 少了 s。\n③主句说我到时会转告，用 will give，D 的 give 没说出这个打算。选 A。',
      pitfall_summary:
        '看到今天下午还没到，容易把两空都填成将来时。这里先用 comes 说什么时候，再用 will give 说会做什么。',
      core_understanding:
        'when 表示“当……时”，用来说明将来的时间时，从句通常用一般现在时。',
      extension_tip:
        '把 When 换成 As soon as，两空变吗？（答：不变，还是 comes 和 will give。）',
    },
    'q.eng.adverbial-clause.3': {
      solving_tip:
        '想想会赶不上校车，是因为现在起床，还是因为现在不起床？',
      explanation:
        '①句子要提醒对方，再不起床就赶不上早班校车了。\n②A 的 if 变成“如果起床就赶不上”，B 的 because 变成“因为起床才赶不上”，都把意思说反了。\n③C 的 until 表示“直到”，赶不上这班车不是一直持续到起床的动作。D 的 unless 表示“如果不”，选 D。',
      pitfall_summary:
        '只想到这是条件句就选 if。把 if 读成“如果”，再看看句子里有没有“不”。',
      core_understanding:
        'unless you get up 就是 if you don’t get up，意思是“如果你不起床”。',
      extension_tip:
        '把 unless you get up right now 换成 if 开头怎么说？（答：if you don’t get up right now。）',
    },
    'q.eng.adverbial-clause.4': {
      solving_tip:
        '先看 as soon as 后面是谁到上海。',
      explanation:
        '①爸爸一到上海就会给我打电话。will call 说的是将来要做的事。\n②as soon as 表示“一……就……”，后面说打电话的时间。这里用一般现在时，不用 will arrive。\n③主语是 he，arrive 要加 s，填 arrives。',
      pitfall_summary:
        '只记得不能用 will，容易直接写 arrive。还要看看主语 he，别漏了 s。',
      core_understanding:
        'as soon as 引出将来的时间时，通常用一般现在时。主语是第三人称单数，动词也要跟着变。',
      extension_tip:
        '换成昨天爸爸一到上海就打了电话，怎么说？（答：My dad called me as soon as he arrived in Shanghai.）',
    },
    'q.eng.adverbial-clause.5': {
      solving_tip:
        '先找 if、until、when 和 unless，再看看这些词后面的动词。',
      explanation:
        '①A 说如果明天下雨就待在家，条件用 rains。B 请对方等到我回来，until 后用 come。这两句都对。\n②C 说等那个人回来就把消息告诉他。when 在这里表示“当……时”，要把 will come 改成 comes。\n③D 的 unless you hurry up 是“如果你不快点”，搭配 won’t catch 正好。E 的 Tom 是一个人，don’t 要改成 doesn’t。选 A、B、D。',
      pitfall_summary:
        '看见 B 没有 will 就以为错了。Please wait 是请对方等一等，until 后面照样用一般现在时。',
      core_understanding:
        '主句可以说将来的打算，也可以请人做事。说将来的时间或条件时，从句通常用一般现在时。',
      extension_tip:
        'Don’t get off until the bus ___. 填什么？（答：stops，等车停稳再下车。）',
    },

    // =========================================================================
    // 7. eng.relative-clause (q.eng.relative-clause.1 .. 5)
    // =========================================================================
    'q.eng.relative-clause.1': {
      solving_tip:
        '先找出谁得了一等奖，再看看 won 前面缺什么。',
      explanation:
        '①得了一等奖的是那个女孩。空里的词要指人，不能用 A 的 which，它指物。\n②B 的 whose 表示“谁的”，后面通常要跟名词。D 的 whom 可以指人，但只能作宾语，不能作 won 的主语。\n③这里缺的是得奖的人，用 who 作主语，选 C。',
      pitfall_summary:
        '看到女孩就想选 whom。先问一句“谁得奖”，这个人是做动作的，要用 who。',
      core_understanding:
        '定语从句用来说明说的是哪个人或哪样东西。指人又要在从句里作主语，可以用 who。',
      extension_tip:
        '换成 The girl ___ eyes are big and bright，填什么？（答：whose，表示女孩的眼睛。）',
    },
    'q.eng.relative-clause.2': {
      solving_tip:
        '先看 shows 前面缺什么，再想想是谁在展出古代青铜工具。',
      explanation:
        '①周末对学生免费开放的是那座展出古代青铜工具的历史博物馆。\n②从句里缺少 shows 的主语，指的就是前面的 The history museum。这个被从句说明的名词叫先行词。\n③博物馆是物，which 和 that 都能指它，也都能作主语。填 which 或 that。',
      pitfall_summary:
        '觉得前面已经有 museum，就想把空省掉。试着单看从句，shows 前还缺主语。',
      core_understanding:
        '关系代词指物又在从句里作主语时，可以用 which 或 that，不能直接省去。',
      extension_tip:
        'The dictionary ___ I borrowed yesterday is useful. 填什么？（答：which 或 that。这里作 borrowed 的宾语，也可以省略。）',
    },
    'q.eng.relative-clause.3': {
      solving_tip:
        '把 one of 读成“其中一部”。想想 that 说的是一组好电影，还是只说这一部。',
      explanation:
        '①这句话说的是“这是有史以来拍得最好的电影之一”。\n②that 后面说的是那一组拍出来的好电影，指复数 movies，不是其中一部。A 的 has 是把 one 当成了从句说的对象。\n③后面有 ever been made，要用现在完成时，C 的 is 和 D 的 was 都不能这样接。\n④和 movies 搭配用 have，读作 the best movies that have ever been made，选 B。',
      pitfall_summary:
        '只看见 one 就选 has。先把 one of 遮住，读一读 the best movies that have ever been made。',
      core_understanding:
        '说“一群人或一组东西中的一个”时，如果从句说的是这一群人或这一组东西，动词就用复数形式。',
      extension_tip:
        'Lucy is one of the girls who often ___ me. 填 help 还是 helps？（答：help，常帮我的是那几个女孩。）',
    },
    'q.eng.relative-clause.4': {
      solving_tip:
        '把 my uncle gave me last week 暂时遮住，先看看有趣的是什么。',
      explanation:
        '①主句说这些书很有趣。The books 是复数，要用 are。C 和 D 的 is 都不对。\n②舅舅上周给我的是书，指物要用 which，不能用 A 的 who。D 的 whose 是“谁的”，不是在说给了什么。\n③把说明哪些书的部分放回去，就是 The books which my uncle gave me last week are very interesting. 选 B。',
      pitfall_summary:
        '看到 my uncle 是一个人就想用 is。检查一下，是舅舅有趣，还是那些书有趣？',
      core_understanding:
        '主语和动词中间有定语从句时，可以先把从句遮住，看主句的主语是单数还是复数。',
      extension_tip:
        '第一空的 which 可以省吗？（答：可以。它在这里作 gave 的宾语，也能换成 that。）',
    },
    'q.eng.relative-clause.5': {
      solving_tip:
        '先说“那位男士是医生”，再把“住在隔壁”放到男士后面。',
      explanation:
        '①主句是 The man is a doctor. 现在要说明是哪位男士。\n②指人用 who，后面接 lives next door。只有一位男士，所以用 lives。\n③把这部分紧跟在 The man 后面，排成 The man who lives next door is a doctor.',
      pitfall_summary:
        '想先把主句说完，容易把 who 放在 doctor 后。这里“住在隔壁”是帮我们认出哪位男士，要紧跟 The man。',
      core_understanding:
        '定语从句通常紧跟在它说明的名词后面。把从句暂时拿开，主句仍然读得通。',
      extension_tip:
        '如果有几位男士，lives 怎么变？（答：用 live，写成 The men who live next door ...）',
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
            '记得 I have had，却忘了 My sister 后要用 has。',
        },
        {
          key: 'C',
          label:
            '保留第 3 步的瞬间动词 bought 不变，改为删去第 2 步的助动词 has，直接用 bought 配 for three years',
          misconception:
            '以为删掉 has 就行，其实 bought 还是只说买下的那一刻。',
        },
        {
          key: 'D',
          label:
            '在第 3 步中间加上 been 变成被动延续结构，写成 has been bought',
          misconception:
            '以为加了 been 就能表示持续多久。has been bought 反而成了“姐姐被买了”。',
        },
      ],
      correct_option: 'A',
      misconception_hint:
        '买完以后，姐姐一直有这把吉他。英文里哪个动词表示“有”？',
      solving_tip:
        '想想三年里一直不变的是“买吉他”还是“有这把吉他”。',
      explanation:
        '①第 1 步用 for three years 说到现在已经三年了。第 2 步里 My sister 是一个人，用 has 也对。\n②第 3 步先错了。买吉他的动作早就结束了，持续三年的是“拥有”，该用 have 的过去分词 had。\n③B 照搬了 I have had 里的 have，没看主语。C 删了 has，D 加了 been，都没把“买”改成“拥有”。\n④第 4 步沿用了第 3 步的错误。改成 My sister has had this guitar for three years. 选 A。',
      pitfall_summary:
        '中文说“买了三年”，容易照着写 has bought。用英语说这段时间，要换成 has had。',
      core_understanding:
        'has had 里，has 跟主语 My sister 搭配，had 才表示“拥有”。',
      extension_tip:
        '改用 since 怎么写？（答：My sister has had this guitar since three years ago.）',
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
      misconception_hint: '这里是肯定句。想想表示“已经”的词通常放在 have 和 finished 之间还是句末。',
      solving_tip:
        '小明在回答“已经写完了”，不是在问“写完了吗”。',
      explanation:
        '①I have finished my homework 是肯定句，说作业写完了。\n②问“写完了吗”常在句末加 yet。肯定地说“已经”通常用 already。\n③所以原句不对，可以说 I have already finished my homework.',
      pitfall_summary:
        '问句里听到 yet，回答时容易也带上 yet。先分清是问对方还是告诉对方。',
      core_understanding:
        '现在完成时里，already 常用于肯定句，yet 常放在疑问句或否定句末尾。',
      extension_tip:
        '“我还没看过这部电影”怎么说？（答：I haven’t seen this film yet.）',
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
          misconception: '把“去上海出差还没回来”当成“以前去过上海”，所以选了 been。',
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
          misconception: '只想到读完了，没注意 two days ago 把时间说得很清楚，要用一般过去时。',
        },
      ],
      correct_options: ['A', 'C', 'D'],
      misconception_hint: '分清“去过”和“去了还没回来”。再看看哪些句子说的是到现在已经多久了。',
      solving_tip:
        '先找每句话里的时间，再看看人回来了没有。',
      explanation:
        '①A 说去过西安两次，还想再去，has been to 用得对。B 说人不在办公室，去上海出差还没回来，要用 has gone to。\n②C 问杂志借来放了多久，可以用 kept。D 说 2021 年搬来用 moved，说一直住到现在用 have lived。\n③E 里的 two days ago 指明是两天前读完的，要用 finished，不能用 have finished。选 A、C、D。',
      pitfall_summary:
        '看见“去了上海”容易只想到 been。再看前一句，人不在办公室，这里要说去了还没回来。',
      core_understanding:
        '说过去某天做的事，用一般过去时。说从那时一直持续到现在的事，用现在完成时。',
      extension_tip:
        '“已经在上海待了一周”怎么说？（答：He has been in Shanghai for a week.）',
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
        '想想“离开家乡”以后是不是一直不在家乡，再照这个办法看另外三句。',
      solving_tip:
        '想一想，每个动作结束以后，什么情况一直没变？',
      explanation:
        '①第 1 句说老狗死去三年了。die 只说死去那一刻，不能选 has died，要配 has been dead。\n②第 2 句说李叔叔离开后一直不在家乡。后面有 from his hometown，配 has been away。\n③第 3 句说米娅加入合唱团后，在团里待了半年，配 has been in。\n④第 4 句说客人到了以后已经在这里待了半小时。The guests 是复数，配 have been here。',
      pitfall_summary:
        '记住了 die 的过去分词是 died，就容易直接选 has died。三年说的是死去以后过了多久。',
      core_understanding:
        '用 for 说一段时间时，可以把“加入”换成“一直在里面”，把“到达”换成“一直在这里”。',
      extension_tip:
        '“他们结婚十年了”怎么说？（答：They have been married for ten years.）',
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
          misconception: '只记得 should 后用原形，忘了桌子和黑板是被擦的。',
        },
        {
          key: 'C',
          label: 'should cleaned',
          misconception: '以为 cleaned 就能表示被动，漏了 be。',
        },
        {
          key: 'D',
          label: 'should are cleaned',
          misconception: '看见两个东西就选 are，没注意 should 后要用原形 be。',
        },
      ],
      correct_option: 'A',
      solving_tip:
        '想想下课后是谁擦黑板和桌子，谁被擦。',
      explanation:
        '①黑板和桌子都要由人来擦。B 的 should clean 却像是让黑板和桌子去打扫。\n②要说“应该被擦干净”，用 should 加 be，再加 cleaned。C 直接接 cleaned，少了 be。\n③D 看见主语是复数就用了 are，但 should 后要用原形 be。选 A，should be cleaned。',
      pitfall_summary:
        '只顾着看黑板和桌子是复数，容易写 should are。看看 are 前面还有没有 should。',
      core_understanding:
        '情态动词后面用动词原形，所以表示“应该被……”用 should be 加过去分词。',
      extension_tip:
        'Traffic rules must ___ by everyone. 用 obey 怎么填？（答：be obeyed。）',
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
        '一共有几张照片？上周五拍的照片，该用 was 还是 were？',
      solving_tip:
        '先看 by our art teacher，再看 photos 和 last Friday。',
      explanation:
        '①美术老师拍了这些毕业照。照片放在句首，要说照片是被拍的。\n②上周五是过去的时间，photos 是复数，be 要用 were。\n③take 的过去分词是 taken，所以填 were taken。',
      pitfall_summary:
        '一看到上周五就填 took。这样读起来像是照片去拍照了，应该用被动语态。',
      core_understanding:
        '拍照片的人作主语，可以说 took photos。照片作主语，就说 photos were taken。',
      extension_tip:
        '换成 This graduation photo，填什么？（答：was taken，因为只说一张照片。）',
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
          misconception: '按中文“归某人所有”想到被动，没注意 belong to 本身就是“属于”。',
        },
        {
          key: 'B',
          label: 'These handmade bamboo baskets sell well at the weekend market.',
        },
        {
          key: 'C',
          label: 'The winter chorus competition will be taken place next Wednesday.',
          misconception: '把 take place 当成了 hold。说比赛将举行，用 will take place。',
        },
        {
          key: 'D',
          label: 'Teenagers should be encouraged to develop healthy reading habits.',
        },
        {
          key: 'E',
          label: 'The workers were made work overtime in that old workshop.',
          misconception: '照搬了 made someone work，没给被动句里的 work 补上 to。',
        },
      ],
      correct_options: ['B', 'D'],
      misconception_hint: '检查这三处：什么东西属于谁、比赛什么时候举行、工人被要求做什么。',
      solving_tip:
        '先读懂每个动词的意思，特别看看 belong to 和 take place。',
      explanation:
        '①A 的 belong to 已经表示“属于”，应写 belongs to。B 在说竹篮好卖，用 sell well 就对了。\n②C 的 take place 本来就表示“举行”，改成 will take place。D 说青少年应该受到鼓励，should be encouraged 用得对。\n③E 把主动句里的 work 直接搬了过来。改成被动句要说 were made to work，所以选 B、D。',
      pitfall_summary:
        '看到竹篮是被人卖的，容易以为 sell well 也要改。这里只是说竹篮好卖。',
      core_understanding:
        '说东西好卖、笔写起来顺手，可以用主动形式说出东西的特点。',
      extension_tip:
        '“这支钢笔写起来很顺”怎么说？（答：This pen writes smoothly.）',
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
          misconception: '只想到改 be，忘了 We 要配 were，wear 前还要加 to。',
        },
        {
          key: 'B',
          label: '在第 3 步的 wear 前补回不定式符号 to，写成 We were made to wear safety glasses in the lab',
        },
        {
          key: 'C',
          label: '把第 3 步中的原形 wear 改为现在分词 wearing，拼成 We were made wearing safety glasses in the lab',
          misconception: '把戴眼镜想成正在进行的动作。这里说的是被要求做什么，要用 to wear。',
        },
        {
          key: 'D',
          label: '把第 3 步中的 were made 改为过去进行时 were making，后面加 to wear',
          misconception: '看到 were 就想到进行时，忘了要说“被要求”，用 were made。',
        },
      ],
      correct_option: 'B',
      misconception_hint: '比较“老师让我们戴”和“我们被要求戴”，后一句里 wear 前要加什么？',
      solving_tip:
        '比较 made us wear 和 We were made，看看 wear 前要不要补 to。',
      explanation:
        '①第 1 步把 us 换成主语 We。第 2 步根据昨天和复数主语写 were made，这两步都对。\n②第 3 步先错了。老师让我们戴眼镜是 made us wear，换成我们被要求戴眼镜就要说 were made to wear。\n③A 改成 was，跟 We 不搭。C 用 wearing，没用 to wear。D 的 were making 变成了“我们当时正在做”。\n④第 4 步也要跟着改。写成 We were made to wear safety glasses in the lab yesterday. 选 B。',
      pitfall_summary:
        '主动句里 wear 前没有 to，容易以为被动句也不用加。对照 made us wear 和 were made to wear 读一遍。',
      core_understanding:
        'make 后接人和动词原形，改成这个人作主语的被动句时，动词前要补上 to。',
      extension_tip:
        'Someone saw the boy enter the shop. 改成被动句怎么说？（答：The boy was seen to enter the shop.）',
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
          misconception: '把两个短语的意思弄反了。前面说过去，后面才是现在习惯做的事。',
        },
        {
          key: 'B',
          label: 'get; practicing',
        },
        {
          key: 'C',
          label: 'get; practice',
          misconception: '看到两处都有 to，就都接了原形。第二处的 to 是介词。',
        },
        {
          key: 'D',
          label: 'getting; practicing',
          misconception: '只想到“习惯做”，没注意第一处没有 is，说的是过去常做的事。',
        },
      ],
      correct_option: 'B',
      solving_tip:
        '比较 used to 和 is used to。爷爷过去怎样，现在又习惯了什么？',
      explanation:
        '①爷爷过去起得晚。表示过去常做某事，用 used to 加原形 get，A 和 D 的 getting 都不合适。\n②现在爷爷习惯了早上练太极拳。is used to 里的 to 是介词，后面用 practicing，不能用 C 的 practice。\n③前面是 used to get up late，后面是 is used to practicing Tai Chi。选 B。',
      pitfall_summary:
        '两个短语只差一个 is，容易把后面的动词写成一样。先看看说的是过去的习惯，还是现在已经习惯了。',
      core_understanding:
        'used to do 表示过去常做，be used to doing 表示习惯做。',
      extension_tip:
        '“竹子被用来造纸”怎么说？（答：Bamboo is used to make paper. 这里的 is used 是“被用来”。）',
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
        'warned us 后还要接 to skate。要表示“不要”，not 放在哪儿？',
      solving_tip:
        '先想想“提醒我们去做”怎么说，再加上“不”。',
      explanation:
        '①班主任告诫我们冬天不要在湖面的薄冰上滑冰。\n②warn us to skate 是提醒我们去滑冰。题目要表达相反的意思，把 not 放在 to 前面。\n③连起来是 warned us not to skate，填 not to skate。',
      pitfall_summary:
        '直接提醒别人时可以说 Don’t skate. 转述到 warned us 后面，就要换成 not to skate。',
      core_understanding:
        '告诫某人不要做某事，用 warn someone not to do something。',
      extension_tip:
        'The school doctor told Leo ___ cold food. 表示“不要吃”，怎么填？（答：not to eat。）',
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
      misconception_hint: '玩游戏和准备测验，哪一件先停下，哪一件接着做？',
      solving_tip:
        '把“停止做的事”和“接下来要做的事”分开。',
      explanation:
        '①林涛是做事的人，先排 Lin Tao stopped。\n②停下的是玩游戏，所以接 playing games。停下来是为了准备数学测验，接 to prepare for the math test。\n③整句是 Lin Tao stopped playing games to prepare for the math test.',
      pitfall_summary:
        '如果先排 stopped to prepare，后面就没说清停下的是玩游戏。先接 playing games，再说目的。',
      core_understanding:
        'stop 后接 doing 说明不再做什么，再接 to do 说明停下来是为了什么。',
      extension_tip:
        'Lin Tao stopped to play games. 是什么意思？（答：林涛停下手头的事去玩游戏了。）',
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
        '非谓语动词高频语境配对：请根据上下文语义和语法规则，为左侧每个句子匹配唯一正确的非谓语动词形式（右侧含 1 个错误干扰项）：',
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
        { id: 'r4', label: 'don’t swim' },
        { id: 'r5', label: 'to close' },
      ],
      correct_pairs: [
        { left_id: 'l1', right_id: 'r5' },
        { left_id: 'l2', right_id: 'r1' },
        { left_id: 'l3', right_id: 'r2' },
        { left_id: 'l4', right_id: 'r3' },
      ],
      misconception_hint:
        '第一句是提醒，第二句是回忆。再看看 warn 和 without 后面各该怎么接。',
      solving_tip:
        '先找时间。关窗是还没做的事，还是记得自己做过的事？',
      explanation:
        '①第 1 句提醒出门前记得去关窗，事情还没做，配 to close。\n②第 2 句说记得五分钟前关过窗，事情已经做过，配 closing。\n③第 3 句是告诫别人不要游泳，配 not to swim。直接对人说才用 Don’t swim，不能把 don’t swim 接在 warn 加人之后。\n④第 4 句的 without 是介词，后面用动名词，配 having。',
      pitfall_summary:
        '见到 remember 就选同一种形式，容易把两句配反。找找 five minutes ago 说的是哪一句。',
      core_understanding:
        'remember to do 是记得要做，remember doing 是记得做过。',
      extension_tip:
        'Mom told me ___ stay up late. 表示“不要熬夜”，填什么？（答：not to。）',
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
          misconception: '直接抄了原问句，忘了 Anna 要排在 is 前面。',
        },
        {
          key: 'B',
          label: 'what Anna is drawing in the art room',
        },
        {
          key: 'C',
          label: 'what Anna drawing is in the art room',
          misconception: '以为 is 越靠后越好，结果把 is drawing 排反了。',
        },
        {
          key: 'D',
          label: 'what Anna draws in the art room',
          misconception: '只想把语序改过来，却把“正在画”改成了平时画。',
        },
      ],
      correct_option: 'B',
      solving_tip:
        '先把 is drawing 连起来看，想想谁正在画画。',
      explanation:
        '①原句问安娜正在美术教室画什么。what 放在从句开头，后面跟 Anna。A 的 is 还在 Anna 前面。\n②正在画要用 is drawing。C 把 is 放到了 drawing 后面，D 的 draws 没说出正在画。\n③所以选 B，what Anna is drawing in the art room。',
      pitfall_summary:
        '把 is 移到主语后，容易一下移到 drawing 后面。读一遍 Anna is drawing，就能排对。',
      core_understanding:
        '现在进行时的宾语从句里，先说谁，再接 be 和动词的 -ing 形式。',
      extension_tip:
        '把 Where are the boys playing football? 放进 Do you know 后呢？（答：Do you know where the boys are playing football?）',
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
      misconception_hint: '用 Something happened to Lily. 对照一下，what 替换的是哪个词？',
      solving_tip:
        '看看 to Lily 说的是发生在谁身上，还是谁作主语。',
      explanation:
        '①原句问昨天莉莉遇到了什么事。to Lily 是“发生在莉莉身上”，主语是 what。\n②what 后面已经跟着动词 happened，不需要再换位置。\n③Nobody knows what happened to Lily yesterday. 语序正确。',
      pitfall_summary:
        '看到 Lily 是人就想把 Lily 当主语。别漏看前面的 to，主语其实是 what。',
      core_understanding:
        '问“发生了什么事”用 what happened，放在 knows 后面也这样说。',
      extension_tip:
        '“你能告诉我刚才发生了什么吗”怎么说？（答：Can you tell me what happened just now?）',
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
      misconception_hint: '如果回答“要十分钟”，你会说 It take 还是 It takes？',
      solving_tip:
        '把 how long 当成一组，再看 does 后面的主语是谁。',
      explanation:
        '①问走到博物馆要多久，先写 how long。\n②原句里的 it 是主语，放在 how long 后面。去掉提问用的 does，take 要变成 takes。\n③空里填 how long it takes。整句是 Could you tell me how long it takes to walk to the museum?',
      pitfall_summary:
        '容易写成 how long it take。试着回答 It takes ten minutes. 就知道少了 s。',
      core_understanding:
        '问花多长时间用 How long does it take? 放进宾语从句就用 how long it takes。',
      extension_tip:
        '把 How far is it from here? 放进 Could you tell me 后呢？（答：Could you tell me how far it is from here?）',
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
          misconception: '看到 Leo 就加 s，没注意事情发生在上个月。',
        },
        {
          key: 'C',
          label: '在第 2 步删掉助动词 did 后，按规则动词变化加 -ed，把谓语写为 sended',
          misconception: '以为过去式都能加 ed。send 要变成 sent。',
        },
        {
          key: 'D',
          label: '第 2 步不能删掉助动词 did，应保留 did send 并放在主语 Leo 前面',
          misconception: '想保留过去的意思，就照抄 did Leo send。从句里要改成 Leo sent。',
        },
      ],
      correct_option: 'A',
      misconception_hint: '上个月的事，用 send 的哪种形式才能说清时间？',
      solving_tip:
        '看 last month，再检查去掉 did 后，send 还是不是过去式。',
      explanation:
        '①第 1 步把 how many postcards 放在一起是对的，问的是多少张明信片。\n②第 2 步先错了。去掉 did 后还得说上个月的事，send 要改成 sent，不能像 B 那样用现在时 sends。\n③C 按一般变化写成 sended，但 send 的过去式不规则。D 还把 did 放在 Leo 前面，是直接提问的顺序。\n④后面两步也要用 sent。改成 Could you tell me how many postcards Leo sent last month? 选 A。',
      pitfall_summary:
        '只看到 Leo 是一个人就加 s，容易忘记 last month。先看时间，再决定动词怎么变。',
      core_understanding:
        '原问句用 did send，改成宾语从句后用 sent 表示过去。',
      extension_tip:
        '把 How much money did she spend? 放进 Do you know 后呢？（答：Do you know how much money she spent?）',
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
        '在 where 后面，先放大巴还是先放 would？',
      solving_tip:
        '先排“爸爸问我”，再想想大巴和 would 谁在前。',
      explanation:
        '①先放 Dad asked me。问的是在哪里停靠，接 where。\n②从句里先放主语 the tour bus。爸爸当时问的是以后会在哪儿停，用 would stop。\n③连起来是 Dad asked me where the tour bus would stop.',
      pitfall_summary:
        '容易把“会在哪儿停”排成 where would the tour bus stop。这里是在转述，先说大巴，再说会停。',
      core_understanding:
        '从过去某个时候看将来会做的事，可以用 would 加动词原形。',
      extension_tip:
        '把开头换成 Dad wants to know 呢？（答：Dad wants to know where the tour bus will stop.）',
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
      misconception_hint: '想想 depends on 的最后一个词是什么词，后面能不能直接用 if 表示“是否”。',
      solving_tip:
        '把 depends on 一起读，注意空前的 on。',
      explanation:
        '①我们能不能去春游，取决于星期日是不是晴天。句末还有 or not，空里要表示“是否”。\n②if 和 whether 都能表示“是否”，但这里要接在介词 on 后面，不能填 if。\n③读成 depends on whether the weather will be sunny or not this Sunday，所以填 whether。',
      pitfall_summary:
        '只看到 or not 在句尾，就以为 if 也可以。还得看看前面有没有介词 on。',
      core_understanding:
        '在介词后引出表示“是否”的从句，用 whether。',
      extension_tip:
        'Mom is worried about ___ my brother can fit into the new school. 填什么？（答：whether，前面有介词 about。）',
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
          misconception: '觉得是在问钥匙在哪儿，就把 did 留在了 Mom 前面。放进从句要改成 Mom put。',
        },
        {
          key: 'C',
          label: 'My grandpa told me that the sun rise in the east every morning.',
          misconception: '用一般现在时说自然规律时，忘了 the sun 是单数，rise 要加 s。',
        },
        {
          key: 'D',
          label: 'I wonder who will give a speech at tomorrow’s morning assembly.',
        },
        {
          key: 'E',
          label: 'Sarah is worried about if she can pass the piano grade exam.',
          misconception: '知道 if 可以表示“是否”，却忘了介词 about 后要用 whether。',
        },
      ],
      correct_options: ['A', 'D'],
      misconception_hint: '找一找，哪句说的是自然规律？哪句的疑问词自己就作主语？',
      solving_tip:
        '先读每个从句的开头，看看主语在哪儿，再检查时间和意思。',
      explanation:
        '①A 问当时愿不愿意加入机器人社团，whether I would join 的顺序和时态都对。B 照搬了问句，要改成 where Mom put the spare keys。\n②C 说太阳从东方升起，常用一般现在时。the sun 是单数，要把 rise 改成 rises。\n③D 里 who 就是作报告的人，后面接 will give 没问题。E 在介词 about 后表示“是否”，要用 whether，不用 if。选 A、D。',
      pitfall_summary:
        '见到 who will 就以为是问句的顺序。试着把 who 换成 Tom，就能看出 who 本来就是主语。',
      core_understanding:
        '判断宾语从句，先看开头的词能不能接在这里，再看谁做事、什么时候做。',
      extension_tip:
        'B 为什么改成 Mom put 而不是 Mom puts？（答：原问句用 did，问的是过去的事。put 的过去式还是 put。）',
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
        '想想哪句在问将来的事，哪句讲自然规律，哪句要在两件事中选一件。',
      solving_tip:
        '先看每句话想问什么或说明什么，再找后半句。',
      explanation:
        '①第 1 句在车站礼貌地问下一班机场大巴什么时候出发。Could 表示客气，不是说过去，配 when the next airport bus will leave?\n②第 2 句说水在通常气压下到 0°C 结冰。即使老师以前讲过，讲自然规律仍用一般现在时，配 that water freezes into ice at 0°C。\n③第 3 句问为什么忘带小提琴。事情发生在过去，先说 he 再说 forgot，配 why he forgot to bring his violin。\n④第 4 句还没决定去滑冰还是看话剧。表示两个选择，配 whether to go skating or watch a play，不能把 if 直接放在 to 前面。',
      pitfall_summary:
        '看见 Could 就找过去时，容易配错车站那一句。想想下一班车已经走了，还是还没出发。',
      core_understanding:
        'Could you tell me 可以用来客气地问话，从句用什么时态要看问的事发生在什么时候。',
      extension_tip:
        '“我不知道接下来该做什么”怎么说？（答：I don’t know what to do next.）',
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
        '双面 if 时态辨析：I wonder if it ______ tomorrow. If it ______, we will move the book fair indoors.',
      options: [
        {
          key: 'A',
          label: 'rains; rains',
          misconception:
            '把两个 if 都当成“如果”，没看出第一句是在问明天是否下雨。',
        },
        {
          key: 'B',
          label: 'will rain; rains',
        },
        {
          key: 'C',
          label: 'will rain; will rain',
          misconception:
            '看到 tomorrow 就都用 will，忽略了第二句是在说条件。',
        },
        {
          key: 'D',
          label: 'will rain; rain',
          misconception:
            '分清了两种 if，却忘了 it 后面要用 rains。',
        },
      ],
      correct_option: 'B',
      solving_tip:
        '把两个 if 分别读成“是否”和“如果”，看看哪种意思通顺。',
      explanation:
        '①第一句是“我想知道明天是否下雨”。if 后面是想知道的内容，问将来的天气，用 will rain，A 的 rains 不合适。\n②第二句是“如果下雨，就把书展搬到室内”。这里说条件，用一般现在时，不用 C 的 will rain。\n③主语是 it，D 的 rain 少了 s。两空分别是 will rain 和 rains，选 B。',
      pitfall_summary:
        '看见两处都有 if，就想填成一样。先把意思读出来，前一句在问天气，后一句在说怎么办。',
      core_understanding:
        'if 表示“是否”时，宾语从句按实际时间选时态。if 表示“如果”时，常用一般现在时说将来的条件。',
      extension_tip:
        '“不知道她下周什么时候回来”和“她下周回来时我会去接她”，return 分别怎么变？（答：前一句用 will return，后一句用 returns。）',
      math_check: {
        kind: 'rule_verified',
        rule_note:
          "dual-if contrast: object clause after wonder ('whether') takes future will rain with tomorrow; conditional clause ('if') follows future-main/present-subordinate rule with 3sg rains",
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
      misconception_hint: '试着把 unless you don’t review 改成 if 开头，看看两个“不”放在一起是什么意思。',
      solving_tip:
        '把 unless 换成“如果不”，再把 don’t 的“不”也读出来。',
      explanation:
        '①原意是如果不认真复习，就拿不到好成绩。\n②unless 已经有“如果不”的意思。再加 don’t 就成了“如果你认真复习，反而拿不到好成绩”。\n③所以原句不对。去掉 don’t，写成 You won’t get a good grade in the test unless you review carefully.',
      pitfall_summary:
        '中文里有“不复习”和“拿不到”，容易都写一个否定词。“不复习”的“不”已经由 unless 表达了。',
      core_understanding:
        '把 if you don’t review 换成 unless you review，意思不变。',
      extension_tip:
        'If she doesn’t call me, I won’t go. 换成 unless 开头呢？（答：Unless she calls me, I won’t go.）',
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
      misconception_hint: '先把 You won’t pass 和考试名称连起来。剩下的词里，谁每天练习？',
      solving_tip:
        '先找“你通不过什么”，再找“除非你怎么做”。',
      explanation:
        '①先用大写开头的 You won’t pass，后面跟 the speaking test，表示你通不过口语测试。\n②再放 unless，接上做练习的人 you 和每天要做的事 practice every day。\n③整句是 You won’t pass the speaking test unless you practice every day.',
      pitfall_summary:
        '容易照着中文把“除非”放在最前面。看看题里哪个词大写，先把通不过什么说完整。',
      core_understanding:
        'unless 后面说条件。要说“除非你每天练习”，用 unless you practice every day。',
      extension_tip:
        '把 you 换成 he，后半句怎么说？（答：unless he practices every day。）',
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
          misconception: '想保留“赶不上”的“不”，却忘了 unless 已经有这个意思。',
        },
        {
          key: 'B',
          label: '第 3 步有 tomorrow 表示明天，应改为将来时 Unless Leo will catch the 7:30 subway tomorrow,',
          misconception: '看见 tomorrow 就加 will，没注意 unless 后面说的是条件。',
        },
        {
          key: 'C',
          label: '第 3 步主语 Leo 是三单且 catch 以 ch 结尾，去掉 doesn’t 后应补回 -es，写成 Unless Leo catches the 7:30 subway tomorrow,',
        },
        {
          key: 'D',
          label: '第 3 步应直接给动词词尾加 -s，写成 Unless Leo catchs the 7:30 subway tomorrow,',
          misconception: '记得单数要加 s，漏看了 catch 末尾的 ch，这里要加 es。',
        },
      ],
      correct_option: 'C',
      misconception_hint: '比较 Leo doesn’t catch 和 Leo catches，去掉 doesn’t 后哪个词变了？',
      solving_tip:
        '把 doesn’t 去掉后，检查 Leo 后面的 catch 要不要变。',
      explanation:
        '①第 1 步换成 Unless，第 2 步去掉 doesn’t，合起来还是“如果赶不上”。A 留着 doesn’t，反倒把意思说反了。\n②第 3 步先错了。这里说的是明天的条件，用一般现在时，不用 B 的 will catch。\n③主语 Leo 是一个人，catch 以 ch 结尾，要加 es。D 只加 s，写成 catchs，拼错了。\n④第 4 步也要跟着改。写成 Unless Leo catches the 7:30 subway tomorrow, he will miss the opening ceremony. 选 C。',
      pitfall_summary:
        'doesn’t 后用 catch 没错。去掉 doesn’t 后要看主语，Leo 后面应写 catches。',
      core_understanding:
        '把 if 加否定句改成 unless 加肯定句时，去掉 doesn’t，还要把动词改成第三人称单数形式。',
      extension_tip:
        'Unless Mary studies hard, she won’t make progress. 换成 If 开头呢？（答：If Mary doesn’t study hard, she won’t make progress.）',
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
            '以为只要跟书有关就用 whose。这里要说给了什么书，不是说书的什么东西。',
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
            '记得作宾语的 that 可以省，却以为省了 that 就能保留 it。',
        },
        {
          key: 'D',
          label:
            '把第 3 步的关系代词 that 换成 who，同时删掉从句中的代词 it',
          misconception:
            '看到 my uncle 就选 who，其实要说明的是书，不是舅舅。',
        },
      ],
      correct_option: 'B',
      misconception_hint:
        '问一句“舅舅给了我什么”，看看 that 和 it 是不是说了同一本书。',
      solving_tip:
        '把 the science book 和 it 圈出来，看看合句后谁代替了 it。',
      explanation:
        '①第 1 步找出两句说的是同一本书。第 2 步用 that 指这本书，作 gave 的宾语，这两步都对。\n②第 3 步先错了。that 已经表示舅舅给我的东西，再留下 it，就把同一本书说了两遍。\n③A 的 whose 表示“谁的”，D 的 who 指人，都不合适。C 虽然去掉了 that，但从句里也不能留 it。\n④第 4 步改成 I really love the science book that my uncle gave to me yesterday. 选 B。',
      pitfall_summary:
        '原来的 My uncle gave it to me 读着很顺，容易原封不动搬过来。看看 that 是不是已经代替了 it。',
      core_understanding:
        '关系代词在从句里作宾语时，不要再用 it 或 them 指同一个东西。',
      extension_tip:
        '如果第二句是 Its pictures are very vivid. 怎么合并？（答：I really love the science book whose pictures are very vivid.）',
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
      misconception_hint: '先用 students 替换 who 读一读。students 后面配 is 还是 are？',
      solving_tip:
        '想想对人工智能编程感兴趣的是一个学生还是很多学生。',
      explanation:
        '①这句话说，所有对人工智能编程感兴趣的学生今天都能报名。\n②who 在从句里作主语，指前面的 All the students，是复数。\n③表示“对……感兴趣”用 be interested in。一般现在时里复数主语配 are，所以填 are。',
      pitfall_summary:
        '看到 who 就想到“谁”，容易接 is。这里的 who 不是在提问，要回头看它指哪些人。',
      core_understanding:
        'who 在定语从句中作主语时，它指一个人还是多个人，决定了后面动词的形式。',
      extension_tip:
        '把 All the students 换成 A student 呢？（答：填 is，因为只说一个学生。）',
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
      misconception_hint: '想一想，读过的是什么？故事又是谁的？',
      solving_tip:
        '一句说读过的信，一句说作者的故事。分别看看 that 和 whose 指什么。',
      explanation:
        '①第一处说的是我读过的最感人的一封信。letter 前有最高级 the most touching，这里用 that 指这封信，作 read 的宾语。\n②第二处说故事感动了所有人，故事是作者的。whose story 就是“这位作者的故事”。\n③that 和 whose 都用对了，所以原句正确。',
      pitfall_summary:
        '看到 writer 指人就想用 who。后面紧跟 story，要说的是“谁的故事”，得用 whose。',
      core_understanding:
        '说明是谁的或是什么东西的，可以用 whose 加名词，比如 the writer whose story ...。',
      extension_tip:
        'This is the first museum ___ I have visited. 通常填什么？（答：填 that，museum 前有 the first。）',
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
        '前两句里，哪一句只说一个女孩获胜？再看看 Everything 和 two stone bridges 各是单数还是复数。',
      solving_tip:
        '比较 one of 和 the only one of，再看从句说的是几个人或几样东西。',
      explanation:
        '①第 1 句说的是获胜的女孩中的一个。获胜的有好几个，who 指 the girls，配 who have。\n②第 2 句多了 the only，说的是这些女孩中唯一获胜的那一个，配 who has。\n③第 3 句的 Everything 当单数看。Everything 后通常用 that 引出定语从句，不选 which is，配 that is。\n④第 4 句说两座石桥都很有名。桥是物，又是复数，配 which are。',
      pitfall_summary:
        '两句都有 girls，容易都选 have。看看有没有 the only，只有一个人获胜就要用 has。',
      core_understanding:
        '先问“从句说的是谁或什么”，再问“有几个”，就知道关系代词和动词该怎么搭配了。',
      extension_tip:
        'Wang Lei is the only one of the boys who ___ the violin. 填 play 还是 plays？（答：plays，只有王磊一个人会拉。）',
      math_check: {
        kind: 'rule_verified',
        rule_note: 'one of the girls -> plural who have; the only one of the girls -> singular who has; Everything -> that is (*which is invalid); two bridges -> which are',
      },
      verify: V_EXTRA,
    },
  ],
};
