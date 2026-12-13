import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 课程扩充教研组（双人核验）',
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
        "不定代词用来泛指人、物或数量。① 复合不定代词（something、anyone、nobody、everything 等）：肯定句和表示邀请、希望对方同意的问句（Would you like something…?）用 some- 开头的，否定句和一般疑问句用 any- 开头的；形容词要放在它们后面（something special）；作主语时谓语用单数。② 表示范围与少量：两者之间，“都”用 both，“都不”用 neither，“任何一个”用 either；三者及以上，“都”用 all，“都不”用 none（none 可接 of、答 How many/much；no one 只指人、不接 of、答 Who）；修饰或指代少量时，可数复数用 a few（有几个，肯定）/ few（几乎没有，否定），不可数用 a little（有一点，肯定）/ little（几乎没有，否定）。③ other 的用法：特指封闭范围剩下的唯一一个用 the other，其余的全部用 the others；泛指“另一个”用 another，泛指“别的人或物”用 others。",
      core_rules: [
        '复合不定代词三规则：肯与礼邀（Would you like / Could I have）用 some-，否疑用 any-；定语（形容词 + to do）必须后置；作主语谓语一律用三单。',
        '范围与少量肯定否定对照表：【两者】都 both（复数谓语）/ 都不 neither / 任一 either（后接单数名词）；【三者及以上】都 all / 都不 none；【少量四胞胎】可数复数 a few（有）/ few（几乎无），不可数 a little（有）/ little（几乎无）——“有 a 就有，无 a 几乎无”。',
        'none 与 no one 分水岭：none 指人或物、可接 of 短语、回答 How many / How much；no one（= nobody）只指人、绝不接 of、专门回答 Who。',
        'other 四象限口诀：有 the 特指剩余全（单数 the other 常用 one... the other...，复数 the others）；无 the 泛指不封顶（单数 another 或 another + 数词 + 复数，复数 others 常用 some... others...）。',
      ],
      steps: [
        '第一步（判复合不定代词句式与语序）：看句型是肯定/礼貌邀请（选 some-）还是否定/普通疑问（选 any-），再检查修饰它的形容词和 to do 是否严格排在代词后面，作主语时谓语确定单数（is / was / has / 动词第三人称单数形式）。',
        '第二步（划范围人数“2”还是“≥3”）：找题干里的数量信号词（twin, parents, two sides, between 确定“2”，在 both / neither / either 中选；three, all my classmates, among 确定“≥3”，在 all / none / another 中选）。',
        '第三步（核对肯否语义与问答暗号）：根据转折词 but / and 判断是“都”还是“都不”；若是简短答语，回看问句开头——问 Who 选 No one，问 How many / How much 或后接 of 短语必选 None。',
        '第四步（定 other 家族“特指 vs 泛指、单数 vs 复数”）：题干给出明确总数且指“其余全部”必加 the（剩 1 个填 the other，剩多个填 the others）；没给封顶范围表“再换/再来一个”填 another，泛指“另一些人/物”且后面无名词填 others。',
      ],
      pitfall:
        '三大高频丢分错误：① 受汉语语序影响把“重要的某事”错写成 *important something（必为 something important）；② 看到 Everyone / Everything 觉得“大家、一切”很多就误配复数谓语 are / have（语法上一律按单数配 is / has）；③ 看到“我们中没有人”随手写 *no one of us（no one 严禁接 of，接 of 只能写 none of us 或 neither of us）。',
      parent_tip:
        "请孩子翻译两句：“没什么有趣的事”（nothing interesting）和“我的两只手都不脏”（Neither of my hands is dirty.）。能把 interesting 放在 nothing 后面，并说出“两者用 neither，三者及以上才用 none”，这节的难点就掌握了。",
      worked_example: {
        problem:
          '用括号内恰当的词或词组填空：① —Would you like ______ (something / anything) warm to drink? —Yes, hot milk, please. ② Listen! Everyone in the hall ______ (is / are) cheering for the winners. ③ Lin Tao held two tickets: ______ (one / another) was for himself, and ______ (the other / others) was for his grandpa.',
        walkthrough: [
          '审第①空：虽然是疑问句，但“Would you like...?”是热情招待、希望对方回答 Yes 的礼貌提议句，不用 anything 而保留 something（注意形容词 warm 和不定式 to drink 都后置在它后面）。',
          '审第②空：主语是复合不定代词 Everyone（别被介词短语 in the hall 干扰），复合不定代词作主语时谓语一律用单数，故填 is。',
          '审第③空：题干 two tickets 明确确定总数为“2 张票”，“两张中的一张……另一张（特指剩下的唯一一张）……”必须套用固定搭配 one... the other...。',
        ],
        answer: '① something　② is　③ one; the other',
      },
      mistake_contrast: {
        wrong: 'Everyone in our group have special something to share, and no one of us wants to give up.',
        correct: 'Everyone in our group has something special to share, and none of us wants to give up.',
        analysis:
          '原句连踩三处核心易错点：① Everyone 作主语谓语必须用三单 has，不能用复数 have；② 形容词 special 修饰复合不定代词 something 必须后置为 something special；③ 后面紧跟介词短语 of us 表示“我们当中没有一人”，绝不能用 no one（no one 不可接 of），必须改用 none of us。',
      },
      quick_checks: [
        {
          question: '为什么“有一些新消息要告诉你”不能说 some new thing，用复合不定代词该怎么摆词序？',
          answer:
            '应说 something new to tell you。形容词（new）和动词不定式（to tell you）同时修饰复合不定代词 something 时，必须遵循“复合不定代词 + 形容词 + to do”的后置规则。',
        },
        {
          question: '同样回答“没有”，什么时候必须答 None，什么时候必须答 No one？',
          answer:
            '看问句问什么：问数量（How many books / How much water...?）强调特定对象数量为 0，必须答 None；问人（Who is in the lab?）不限定小范围谁，必须答 No one（或 Nobody）。',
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
        "反身代词表示“某人自己”。当动作的执行者和承受者是同一个人（或同一群人）时，宾语要用反身代词，如 He hurt himself. 单数加 -self，复数加 -selves。第一、二人称由形容词性物主代词构成：myself、yourself、ourselves、yourselves；第三人称由宾格构成：himself、herself、itself、themselves。注意没有 hisself 和 theirselves 这样的词。",
      core_rules: [
        '八词构词双轨口诀：一二人称“形容词性物主代词”打底（myself, ourselves, yourself, yourselves），第三人称“宾格”打底（himself, herself, itself, themselves——严禁写 *hisself / *theirselves！）。',
        '单复词尾与呼语规则：单数加 -self，复数去 f 变 -selves；祈使句看呼语人数——对一人（Tom, ...）用 yourself，对多人（Boys and girls, / Kids, / Class, ...）必用 yourselves！',
        '句法触发与禁区：动作承受者与逻辑主语“同人用反身，异人用宾格”（She hurt herself vs She helped him）；反身代词可作同位语加强语气（I myself did it），但绝不能单独或并列作主语（严禁 *Tom and myself went...）！',
        '六大高频必背搭配：by oneself（独自 = alone，对比 for oneself 亲自/为自己）、enjoy oneself（玩得开心）、teach oneself / learn... by oneself（自学）、help oneself/yourselves to + 食物（随便吃喝）、dress oneself（自己穿衣）、lose oneself in（沉迷于）。',
      ],
      steps: [
        '第一步（找准动作的逻辑主语）：先看这个动作到底是谁发出的——普通陈述句看句首主语；祈使句（Help... / Look after...）看句首或句末呼语是 1 个人还是多个人；不定式（tell sb. to do...）看 to do 真正的执行者 sb.。',
        '第二步（比对主宾是否同一人）：问自己“动作落回发出者自己身上了吗？”若是同一人/同一群人，确定反身代词；若是作用于另一个人（如 Mr. Li teaches us），果断退回普通人称代词宾格。',
        '第三步（按人称和单复数精准拼写）：一二人称用 my/our/your，第三人称用 him/her/it/them；1 个人接 -self，2 人及以上接 -selves（重点核查 himself、themselves、ourselves、yourselves 拼写）。',
        '第四步（复核固定短语与主语禁区）：检查是否构成 by / for / enjoy / teach / help...to / dress / lose...in 等固定搭配，并确认该反身代词没有违规单独充当句子主语。',
      ],
      pitfall:
        '最顽固的三大易错点：① 照搬 my → myself 类推写出英语里根本不存在的 *hisself 和 *theirselves（必须是宾格打底 himself / themselves）；② 看到祈使句 Help ___ to some fish! 不看前面呼语是 Children 还是 Jack，一律惯性填 yourself（多人呼语必须用 yourselves）；③ 没看清主宾异人，看到 teach 就盲填反身代词（“她教我们”主宾不同人，只能说 She teaches us，不能说 *ourselves）。',
      parent_tip:
        "和孩子玩个角色扮演：对一个人说“请随便吃水果”怎么说？（Help yourself to some fruit.）对好几个人说呢？（Help yourselves to some fruit.）再问“他自学游泳”里的“他自己”怎么拼（himself，不是 hisself）。都说对就过关了。",
      worked_example: {
        problem:
          '用括号内代词的恰当形式填空：① Grandpa taught ______ (he) how to edit short videos on the phone. ② "Kids, please help ______ (you) to some fresh strawberries!" Aunt Mei said warmly. ③ My baby sister is too young to dress ______ (she), so Mom dresses ______ (she) every morning.',
        walkthrough: [
          '审第①空：主语 Grandpa 教的对象就是“爷爷自己”（自学剪短视频，主宾同人），第三人称单数男性用“宾格 him + -self”，填 himself（绝不能写 *hisself）。',
          '审第②空：祈使句隐含主语 you 指向呼语 "Kids"（孩子们，复数多人），搭配 help oneself to...（随便吃……），第二人称复数填 yourselves。',
          '审第③空两处对比：前半句 to dress 的逻辑主语是 baby sister（自己给自己穿衣，主宾同人），填反身代词 herself；后半句主语换成了 Mom，妈妈给小妹妹穿衣（主宾不同人），只能填普通宾格 her。',
        ],
        answer: '① himself　② yourselves　③ herself; her',
      },
      mistake_contrast: {
        wrong: 'Tom repaired the broken radio by hisself, and his friends enjoyed theirselves at his home.',
        correct: 'Tom repaired the broken radio by himself, and his friends enjoyed themselves at his home.',
        analysis:
          '第三人称反身代词的构词底词是“人称代词宾格”而不是形容词性物主代词：单数男性必须由宾格 him + -self 拼为 himself，复数必须由宾格 them + -selves 拼为 themselves；*hisself 和 *theirselves 是初中拼写考查中最典型的类推错词。',
      },
      quick_checks: [
        {
          question: '同样有“自己”的味道，by oneself 和 for oneself 在意思上有什么本质区别？',
          answer:
            'by oneself 强调“独自一人、没人帮忙或陪同”（= alone，如 live by himself 独居）；for oneself 强调“亲自、为自己”（= personally，如 Come and see for yourself 亲自来看看）。',
        },
        {
          question: '“My deskmate and myself made this poster.”这句话错在哪？如果想保留反身代词加强语气该怎么改？',
          answer:
            '反身代词不能作主语（也不能在并列主语中代替主格 I），应改为 My deskmate and I made this poster. 若想用反身代词作同位语强调“我们亲自做的”，可写 My deskmate and I made this poster ourselves.',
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
        misconception: '误把形容词 unusual 放在复合不定代词 anything 前面，违背了“形容词修饰复合不定代词必须后置”的语序规则',
      },
      {
        key: 'B',
        label: 'anything unusual; looks',
      },
      {
        key: 'C',
        label: 'something unusual; look',
        misconception: '普通一般疑问句误用了 something，且误把 Everything 当成复数概念而错配了动词原形 look',
      },
      {
        key: 'D',
        label: 'anything unusual; look',
        misconception: '忽略了复合不定代词 Everything 作主语时谓语动词一律用第三人称单数 looks，误用了复数谓语 look',
      },
    ],
    correct_option: 'B',
    solving_tip: '第一眼抓两个核心信号：上句是 Did 引导的普通一般疑问句（定 some-/any- 与形容词位置），下句主语是复合不定代词 Everything（定谓语单复数）。',
    explanation:
      '① 审第一空句式与词序：问句是由 Did 引导的普通一般疑问句（并非邀请或请求），复合不定代词应选用 anything；修饰它的形容词 unusual（异常的）必须严格后置，写作 anything unusual，排除 A、C。\n② 审第二空主谓一致：答句主语是复合不定代词 Everything，尽管汉语翻译为“一切数据”，但在英语语法中所有复合不定代词作主语时谓语动词一律用第三人称单数形式 looks，排除 D。\n③ 代入验算：“Did you notice anything unusual...?”与“Everything... looks quite normal.”语序与主谓一致均完全严密，故选 B。',
    pitfall_summary:
      '最易受汉语“异常的事情”语序干扰误选 unusual anything，或觉得 Everything 代表表格里很多项数据而误选复数动词 look。',
    core_understanding:
      '复合不定代词内部已融合了限定词（some-/any-/every-/no-）与中心词（-thing/-one/-body），因此外部形容词无法再插到前面，只能作后置定语，且语法数永远确定为单数。',
    extension_tip:
      '变式追问：若把答句改为否定句“表格里没有任何异常之处”且用 nothing 表达，该怎么说？（答案：There is nothing unusual in the chart.）',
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
        misconception: '混淆了人数范围与特指泛指：two winter coats 明确限定为两件，“两者都不”不能用三者及以上的 none，两件中的另一件也不能用泛指的 another',
      },
      {
        key: 'B',
        label: 'both; the other',
        misconception: '忽略了转折连词 but 及破折号后“一件太紧、另一件太长”的否定事实，误选了表肯定的“两者都合适” both',
      },
      {
        key: 'C',
        label: 'neither; the other',
      },
      {
        key: 'D',
        label: 'either; others',
        misconception: '误选表肯定的“两者任一” either，且把“两件中的另一件（单数特指）”错选为泛指复数的 others',
      },
    ],
    correct_option: 'C',
    solving_tip: '圈出题干中的精确数量词 two winter coats（确定范围 = 2）与转折词 but（确定否定语义），再看破折号后的“one... ___...”经典双件配对结构。',
    explanation:
      '① 划定第一空范围与肯否：前文 two winter coats 明确范围只有“2 件大衣”；由转折词 but 及后文“一件太紧、另一件太长”可知“两件都不合身”。在“范围 = 2 + 全部否定”坐标格中，唯一对应词是 neither（none 用于 ≥3，排除 A；both/either 表肯定，排除 B、D）。\n② 核验第二空特指剩余：总共只有 2 件大衣，说完了其中一件（one），剩下的就是明确唯一的“另一件”，构成固定搭配 one... the other...。\n③ 综合两空核对，C 项 neither; the other 完全契合语境。',
    pitfall_summary:
      '一看到“都不合身”和后面的 of them 就条件反射选 none，忘了先核查前文的数量到底是 two（用 neither）还是 three or more（用 none）。',
    core_understanding:
      '英语范围代词要先分清维度：both / neither / either 严守“两者（=2）”，all / none / every 用于“三者及以上（≥3）”；而 the other / the others 取决于“封闭集合剩余全部”（剩最后 1 个用 the other——两者中的另一个最典型，三者及以上中的最后一个也用 the other；剩多个用 the others），another 则表未封顶/未清零的泛指“再一个、另一个”。',
    extension_tip:
      '变式追问：如果把题干中的 two winter coats 改成 five winter coats，第一空该把 neither 换成哪个词？（答案：换成 none，因为五件属于三者及以上“都不”。）',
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
      '别被句末的问号骗了！Would you like...? 是热情邀请并期望对方肯定回答的礼貌提议句，必须用 something 而不能机械套用 anything。',
    solving_tip: '虽然句末有问号，但先看句首句型是不是“Would you like... / Could you please... / Can I have...”这类礼貌提议或请求句。',
    explanation:
      '① 识别特殊疑问语气：普通一般疑问句表示说话人不知情、纯粹询问，才把 some- 换成 any-；而本句“Would you like...?”是妈妈主动端来点心、真心邀请并期待肯定回答（Yes, please!）的礼貌提议句。\n② 确定复合不定代词：在表礼貌邀请、提议或请求的疑问句中，必须保留 something 以传递热情肯定的语气，不能用 anything。\n③ 顺带核查后置定语：句中形容词 sweet 与不定式 to eat 依次排在 something 之后（something sweet to eat），完全符合定语后置规则。',
    pitfall_summary:
      '死记“问号一律填 any-”的机械口诀，忽略了 Would you like / What about / Could I have 等礼貌交际句型的例外规则。',
    core_understanding:
      'some- 与 any- 的底层差异不只是“句号还是问号”，而是说话人的心理预设：预设“有/希望成真”用 some-，纯粹未知或彻底否定用 any-。',
    extension_tip:
      '变式追问：你在餐厅口渴想请服务员拿点喝的，说“Could I have ___ to drink?”横线填什么？（答案：填 something，表礼貌请求并希望得到肯定答复。）',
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
      '看问句开头是 How many（问特定范围内的数量“多少个”），回答数量为零必须用 None；No one 只能用来回答 Who（“谁”）引导的问句！',
    solving_tip: '做简短否定回答题，第一眼死盯问句的第一个疑问词：到底是问数量的 How many / How much，还是问身份的 Who。',
    explanation:
      '① 分析问句焦点：问句以“How many students in Group 2...”开头，明确限定了特定范围（第二小组的学生），且核心询问的是“忘记戴护目镜的人数有多少”。\n② 辨析 None 与 No one：None 既可指人也可指物，专门用来否定特定范围内的数量（相当于 Not a single one of them，即数量为 0），精准匹配 How many / How much 问句；而 No one（= Nobody）泛指“没有人”，不预设小范围，专门回答 Who 引导的问句。\n③ 验算答句：此处回答“0 个”，故填 None。',
    pitfall_summary:
      '看到问句里问的是 students（人），就误以为“指人只能用 No one、指物才用 None”，其实 None 既能指物也能指特定范围内的人！',
    core_understanding:
      'None 的本质是“特定集合上的零数量代词（0 out of N）”，所以它能接 of 短语并回答数量问句；No one 的本质是“泛指人称代词”，只答“是谁”。',
    extension_tip:
      '变式追问：若把问句改成“Who broke the window in the corridor?”回答“没人”该填哪个？（答案：填 No one 或 Nobody，因为问句由 Who 引导。）',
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
      '【判断正误】判断下面这句英文中 other 家族代词的用法是否**完全正确**：\n"There are twenty-four apples in the basket; six of them are red, and others are green."',
    correct_boolean: false,
    misconception_hint:
      '篮子里明确限定总共只有 24 个苹果，拿掉 6 个红苹果后，剩下的 18 个是“篮中其余全部苹果”，属于特指剩余全部，必须加定冠词 the 写作 the others！',
    solving_tip: '遇到 others 和 the others 辨析，立刻检查前半句有没有给出“封闭的总数”（如 twenty-four apples）以及后半句是不是把剩下的全算进去了。',
    explanation:
      '① 检查范围是否封顶：前半句明确给出“There are twenty-four apples in the basket”（总数固定为 24 个苹果，是一个封闭集合）。\n② 判断特指还是泛指：除去 6 个红苹果后，后半句要表达剩下的全部 18 个苹果都是绿苹果。“特定范围内除去一部分后其余的全部”必须带定冠词 the 表特指，复数形式应写作 the others（= the other eighteen apples）。\n③ 指出原句病因：原句漏掉了定冠词 the 写成泛指的 others（仅表“另一些”，暗示可能还有黄苹果等未说完，与常见总分封顶语境冲突，属典型失误），故判断为错误（false）。',
    pitfall_summary:
      '背了“some... others...”就到处套用，忽略了一旦前文锁死了总数（如 24 个、全班 40 人）且两部分相加等于全集时，后半部分必须加 the 用 the others。',
    core_understanding:
      'other 家族中的定冠词 the 就是“封顶清零标志”：一旦加上 the（the other / the others），就代表把该集合里剩余的个体一次性全部指代完毕。',
    extension_tip:
      '变式追问：操场上很多同学在活动（未给总数），“一些在踢球，另一些在跳绳（还有人在跑步）”，这时后半句用 others 还是 the others？（答案：用泛指的 others，因为没有封顶清零。）',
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
        misconception: 'no one 绝不能直接与介词 of 连用；后接 of my classmates 表示特定范围内“没有一人”时，必须改用 None of my classmates',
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
      '逐项排查三条硬规则：① 街道只有两侧，either + 单数名词 side 表示“任意一边”（正确）；② no one 严禁接 of 短语（B 错）；③ another + 数字 + 复数名词 = 数字 + more + 复数名词（正确）。',
    solving_tip: '逐句核对高频考点：A 看街道有几边及 side 单复数；B 看 of 前面能不能站 no one；C 看“another + 数词 + 复数”公式；D 看肯定句 someone 与三单谓语。',
    explanation:
      '① 审 A 项：街道只有左右两边（范围 = 2），either side 表示“两边中的任意一边”，either 作限定词后接单数可数名词 side 完全正确（相当于 both sides，注意 both 后接复数 sides，either 后接单数 side）。\n② 审 B 项：no one 不能接 of 短语，“我同学中没有一人”后接 of my classmates 必须改为 None of my classmates，故 B 错误。\n③ 审 C 项：another 虽常接单数名词，但“another + 大于 1 的基数词 + 复数名词”表示在原有基础上“再/又追加一个整体数量”（another ten minutes = ten more minutes，再要十分钟），完全合乎语法。\n④ 审 D 项：肯定句表“有人”用 someone，作主语搭配单数现在进行时谓语 is knocking，完全正确。综上选 A、C、D。',
    pitfall_summary:
      '最容易漏选 A 或 C：误以为街道两边有树只能说 both sides（忽略了 either + 单数名词的等价地道表达），或误以为 another 后面永远不能出现复数词组 ten minutes。',
    core_understanding:
      '熟练掌握代词搭配的“等价换算式”能大幅提分：on either side of the street = on both sides of the street；another + 数词 + 复数名词 = 数词 + more + 复数名词。',
    extension_tip:
      '变式追问：如果把 A 项中的单数名词 side 改成复数 sides，前面的 either 应该换成哪个词？（答案：换成 both，因为街道有两边且后接复数名词 sides。）',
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
      '牢记后置定语排队顺序：复合不定代词（anything）必须排在最前，紧跟形容词（interesting），再接动词不定式（to read），最后放地点状语！',
    solving_tip: '先定句首大写结构 There isn\'t 和句末带句号的地点状语，重点排中间三个词块：复合不定代词、形容词、动词不定式谁在前谁在后。',
    explanation:
      '① 确定首尾骨架：句首必为带否定词的存现句引导结构 "There isn\'t"（s2），句末为带句号的地点介词短语 "in this old magazine."（s5）。\n② 排列核心宾语与双重后置定语：否定句中“任何事物”用复合不定代词 anything（s4，not... anything = nothing）；当形容词与动词不定式同时修饰复合不定代词时，必须严格遵守“复合不定代词 + 形容词 + 动词不定式（to do）”的固定顺序，即 anything（s4）→ interesting（s1）→ to read（s3）。\n③ 连句通读验算："There isn\'t anything interesting to read in this old magazine." 语序地道自然，故正确顺序为 s2 → s4 → s1 → s3 → s5。',
    pitfall_summary:
      '极易把形容词放到代词前排成 *interesting anything to read，或者把不定式插到形容词前排成 *anything to read interesting。',
    core_understanding:
      '“复合不定代词 + 形容词 + to do”（如 something cold to drink / nothing important to say）是初中英语完形、填空与写作最高频的三连语块。',
    extension_tip:
      '变式追问：如果不用 not... anything 结构，改用 nothing 把这句话合并改写，中间三个词块怎么变？（答案：There is nothing interesting to read in this old magazine.）',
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
      '先划人数与特征：five runners（5人≥3 + 接 of + 无人放弃）配 none；商店换大号 T 恤（多件中泛指再拿一件）配 another；twin sisters（双胞胎=2人 + 复数 play）配 both；答 Who 问句配 No one。',
    solving_tip: '给左栏每句话标“人数标签”：L1 标“5人+of”，L2 标“商店泛指再一件”，L3 标“双胞胎2人+肯定”，L4 标“Who 问句答语”，再逐个对号入座。',
    explanation:
      '① L1 配 R3（none）：前文 five runners 确定人数为 5 人（≥3），且顺承句意“全都很拼，他们中没有一人半途放弃”，后接 of them，必须用三者及以上的全否定代词 none。\n② L2 配 R5（another）：顾客在服装店试衣服嫌小，店里不止两件衣服，请求店员“再拿另一件 L 码的看看”属于三者及以上泛指“再一个”+ 单数代词 one，故配 another（干扰项 R4 the other 仅用于特指封闭范围内剩下的唯一一件，而商店选衣库存不封顶，故用 another）。\n③ L3 配 R1（both）：twin sisters（双胞胎姐妹）精准确定人数为 2 人，顺承肯定且谓语动词 play 用复数原形，故配“两者都” both。\n④ L4 配 R2（No one）：问句以 Who 开头询问“是谁开的门”，答语后无 of 短语，表示“没有人”，必须配 No one。',
    pitfall_summary:
      '最易在 L2 中误配干扰项 R4（the other）：记住去商店换衣服、在餐馆再来一碗饭，背景库存都是多件泛指，一律用 another 而非 the other！',
    core_understanding:
      '把范围不定代词与生活真实场景绑定记忆：双胞胎/父母/道路两侧/双手双眼 → 2 的矩阵；全班同学/商店挑选商品/五名选手 → ≥3 的矩阵。',
    extension_tip:
      '变式追问：什么场景下才能选上右侧剩下的干扰项 R4（the other）？（答案：比如“我有两件白衬衫，一件在衣柜里，另一件在洗衣机里”：One is in the closet, and the other is in the washing machine.）',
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
        misconception: '前半句本身是独立的肯定陈述分句，后半句由 but 转折才引出否定，前半句不能受后半句影响误改为 anything',
      },
      {
        key: 'B',
        label: '把第二步中的 delicious something 改为 something delicious，形容词修饰复合不定代词必须后置',
      },
      {
        key: 'C',
        label: '把第二步改为 delicious anything，含转折连词的句子都要用 anything 且形容词前置',
        misconception: '既误用了用于否定/普通疑问句的 anything，又再次违背了形容词修饰复合不定代词必须后置的语法规则',
      },
      {
        key: 'D',
        label: '第二步无需修改，应把第三步的 neither 改为 none',
        misconception: '漏看了第二步语序错误，且混淆了范围：明确只有“两瓶果汁”时，“两者都不”必须用 neither 而不能用三者及以上的 none',
      },
    ],
    correct_option: 'B',
    misconception_hint:
      '逐检每步规则：第一步 Everyone brought 正确；第二步中 delicious 是形容词，修饰复合不定代词 something 时绝不能前置写成 *delicious something！',
    solving_tip: '按步骤顺序逐一核查三大考点：前半句主语与时态 → 复合不定代词与形容词词序 → 后半句数量“两瓶”对应的否定代词 → 主谓一致。',
    explanation:
      '① 核查第一步：主语 Everyone 配一般过去时动词 brought（一般过去时无人称三单词尾变化），完全正确。\n② 找出第二步最早错误：前半句是肯定分句，选用 something 正确；但形容词 delicious 修饰复合不定代词 something 时必须严格后置，写成 *delicious something 违背了定语后置规则，应订正为 something delicious。\n③ 复核第三、四步：后半句明确限定为“两瓶果汁（two bottles）”，两者都不选用 neither of the two bottles of juice，且搭配单数被动谓语 was left 完全规范。因此最早出错步为 step2，正确订正选 B。',
    pitfall_summary:
      '不少同学在单选里认得出 something delicious，一旦自己动手翻译造句，又会不知不觉按母语“美味的东西”把形容词写到前面去。',
    core_understanding:
      '汉译英造句遇到“形容词 + 的 + 某物/某人/没什么”时，脑中要先触发“倒装警报”：先写复合不定代词（something/someone/nothing），再贴形容词标签。',
    extension_tip:
      '变式追问：如果把原句时间“昨天”改成“每次野餐（Every picnic）”，第一步中的谓语动词 brought 要怎么改？（答案：改为三单形式 brings，因为 Everyone 作主语在一般现在时谓语必用三单！）',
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
        misconception: '误把第三人称套用了第一、二人称“形容词性物主代词 + -selves”的规则，臆造出英语中根本不存在的错词 *theirselves',
      },
      {
        key: 'C',
        label: 'himself',
        misconception: '忽略了破折号后主语 the two boys（Leo 和 Sam 两个人）是第三人称复数，误选了单数反身代词 himself',
      },
      {
        key: 'D',
        label: 'them',
        misconception: '混淆了固定搭配 by oneself（独自完成）与普通介词宾语，主语与介词 by 后的代词指代同一群男孩，必须用反身代词而非宾格 them',
      },
    ],
    correct_option: 'A',
    solving_tip: '先抓前文线索“No one helped...（没人帮忙）”确定固定搭配 by oneself（独自），再看主语 the two boys 的人称、单复数及第三人称“宾格构词”规则。',
    explanation:
      '① 识别句法搭配：前半句“No one helped Leo and Sam...”提示后半句表达“这两个男孩全靠他们自己独立设计制作”，对应核心短语 (all) by oneself（独自、靠自己），排除普通宾格 D。\n② 确定人称与单复数：后半句主语 the two boys 指代 Leo 和 Sam 两人，属于第三人称复数（they），单数形式 himself 不匹配，排除 C。\n③ 核对第三人称构词拼写：第三人称反身代词必须用“人称代词宾格 + -self / -selves”构成，复数宾格 them 加 -selves 拼为 themselves（英语中绝无 *theirselves，排除 B），故选 A。',
    pitfall_summary:
      '由于 myself、ourselves、yourselves 都是形容词性物主代词开头，学生极易顺势类推选出 *theirselves（或单数选出 *hisself），这是首字母填空和单选的头号陷阱！',
    core_understanding:
      '反身代词八词分两派记忆最稳：“一二人称物主派”（my/our/your + self/selves），“第三人称宾格派”（him/her/it/them + self/selves）。',
    extension_tip:
      '变式追问：如果只有 Leo 一个男孩独立做好了火箭模型，“all by ___”该填哪个词？怎么拼写？（答案：填 himself，由宾格 him + self 构成，严禁拼成 *hisself。）',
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
        misconception: '第一空忽略了句首呼语 Boys and girls 是复数听众，对多人说“请随便吃”必须用复数形式 yourselves 而非单数 yourself',
      },
      {
        key: 'B',
        label: 'yourselves; herself',
        misconception: '第二空所在疑问句的语法主语是第二人称 you（当面对王老师说话），反身代词必须与主语 you 人称一致用 yourself，不能跨越人称用 herself',
      },
      {
        key: 'C',
        label: 'you; yourself',
        misconception: '第一空忽略了固定短语 help oneself / yourselves to...（请随便吃……）中宾语与祈使句隐含主语指代同一群人，误用了普通宾格 you',
      },
      {
        key: 'D',
        label: 'yourselves; yourself',
      },
    ],
    correct_option: 'D',
    solving_tip: '遇到第二人称 you 的反身代词，必须找准“对话听众到底有几个人”：第一空看呼语 "Boys and girls"，第二空看呼语 "Miss Wang"。',
    explanation:
      '① 审第一空（对多人祈使句）：王老师说话的对象是呼语 "Boys and girls"（同学们，复数多人），祈使句隐含主语为复数“你们”；搭配固定短语 help oneself to + 食物（请随便吃……），第二人称复数必须用 yourselves，排除 A、C。\n② 审第二空（对单人一般疑问句）：同学们当面问王老师 "Did you make it by ___?"，句中主语 you 指代王老师一个人（单数“您/你”）；反身代词必须与本句主语 you 严格保持人称和数的一致，故填单数 yourself（不能看 Miss Wang 是女性就跨人称填 herself，排除 B）。\n③ 两空依次为 yourselves; yourself，故选 D。',
    pitfall_summary:
      '第二空极易犯“只看性别人物不看语法主语”的错：虽然指的是女老师 Miss Wang，但在直接引语 "Did you..." 中主语是第二人称 you，反身代词只能跟主语走填 yourself！',
    core_understanding:
      '英语主格/宾格都是单复同形的 you，唯独在反身代词里强制分化出单数 yourself（1人）与复数 yourselves（≥2人），因此呼语名词是破题唯一标尺。',
    extension_tip:
      '变式追问：如果把同学们的答语改成转述句“同学们问王老师是不是她自己做的：They asked if Miss Wang made it by ___.”这时填什么？（答案：填 herself，因为从句主语变成了第三人称单数 Miss Wang。）',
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
      '堂兄削苹果时不小心割伤了“他自己”（主宾同人），第三人称单数阳性反身代词由“宾格 him + -self”构成，不要写成 *hisself！',
    solving_tip: '先判断割伤的是别人还是堂兄自己（主宾同人），再按“第三人称用宾格打底 + 单数词尾 -self”精准拼写。',
    explanation:
      '① 判断句法触发条件：前句提醒“小心那把锋利的水果刀”，后句主语 My male cousin（我的堂兄）在削苹果时割伤的正是“他自己”。动作承受者与主语指代同一人，宾语位置必须使用反身代词。\n② 核准人称与拼写：括号提示词为第三人称单数男性主格 he，构词时必须先转为宾格 him，再加上单数反身词尾 -self，拼写为 himself。\n③ 防错复查：确认没有误拼为 *hisself 或普通宾格 him（若写 cut him 则变成“堂兄割伤了另一个男性”，不合句意）。',
    pitfall_summary:
      '手滑把物主代词 his 与 -self 拼在一起写成 *hisself，或者没读出“削苹果割伤自己”的语境而直接填了宾格 him。',
    core_understanding:
      '及物动词 hurt / cut / burn / enjoy / teach / dress 后接人作宾语时，只要没出现第二个不同的人物角色，十有八九触发“主宾同人用反身代词”。',
    extension_tip:
      '变式追问：如果主语换成复数“The careless cooks（粗心的厨师们）”切菜时割伤了自己，该填哪个词？（答案：填 themselves，由宾格 them + selves 构成。）',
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
      'have a wonderful/good time = enjoy oneself；主语是第一人称复数 We，需用“形容词性物主代词 our + 复数词尾 -selves”拼成 ourselves（注意把 f 变 v 加 es，别写成 *ourself）！',
    solving_tip: '确定同义短语转换公式 have a good/wonderful time = enjoy oneself，再根据主语 We 写出第一人称复数反身代词并检查词尾 -selves。',
    explanation:
      '① 匹配固定同义搭配：原句“had a wonderful time”（玩得非常开心、过得很愉快）在初中英语中最核心的同义短语就是“enjoy oneself”（注意原句是一般过去时 had，改写句已对应给出过去式 enjoyed）。\n② 匹配主语人称与单复数：句子主语是第一人称复数 We（我们），第一人称反身代词采用“形容词性物主代词 + 复数反身词尾 -selves”构词，即 our + selves → ourselves。\n③ 拼写复查：复数“我们”不止一人，词尾必须把单数 -self 中的 f 变为 v 再加 es，绝不可写成 *ourself。',
    pitfall_summary:
      '两类常见拼写失误：一是忘了 We 是复数而漏变词尾写成 *ourself；二是把中间字母 v 漏掉或拼错成 *ourselvs。',
    core_understanding:
      'enjoy 是及物动词，后面必须带宾语：喜欢某物说 enjoy the party，单纯表达“某人自己玩得尽兴”不能把 enjoy 悬空，必须补上反身代词宾语 enjoy oneself！',
    extension_tip:
      '变式追问：如果原句是“Everyone had fun at the camp.”改成“Everyone enjoyed ___ at the camp.”该填什么？（答案：填 themselves，即 Everyone enjoyed themselves at the camp.；正式书面语中也可写 himself or herself。若主语改为 All the campers，同样填 themselves。）',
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
      '完全正确！前半句主语是 Mr. Wu，教的对象是“我们”（主宾不同人），必须用普通宾格 us；后半句主语是 my twin brother and I（= we），自己教自己编程（主宾同人，表“自学”），必须用反身代词 ourselves！',
    solving_tip: '分别找出前后两个分句各自的“主语”和“teach 的人称宾语”，逐一用“同人用反身、异人用宾格”天平称一称。',
    explanation:
      '① 检验前半句“Mr. Wu teaches us physics”：动作发出者（主语）是第三人称单数 Mr. Wu（吴老师），被教的对象（间接宾语）是第一人称复数“我们”。主语和宾语显然不是同一个人，属于“主宾异人”，必须用人称代词宾格 us（若填 ourselves 就会出现主宾人称冲突的病句），此处完全正确。\n② 检验后半句“my twin brother and I also teach ourselves coding”：并列主语“my twin brother and I”合起来就是第一人称复数“我们（we）”，放学后在家“教我们自己编程”（即自学编程 teach oneself sth.），动作发出者与承受者是同一对兄弟，必须用反身代词 ourselves，拼写与句法也完全正确。\n③ 两处代词精准切换，故判断为正确（true）。',
    pitfall_summary:
      '很多同学一背了“teach oneself = 自学”，看到句中有动词 teach 就不看主语是谁盲目怀疑 us 错了，忘了“老师教我们”本来就该用双宾语 teach sb. sth.！',
    core_understanding:
      '反身代词不是绑定在某个动词上的死配件，而是由“主语 = 宾语”这一动态指代关系触发的：同一个动词 teach，主宾异人就是“教别人”，主宾同人就是“自学”。',
    extension_tip:
      '变式追问：把后半句“teach ourselves coding”换成 learn 引导的同义短语该怎么说？（答案：learn coding by ourselves。）',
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
        misconception: '反身代词绝不能单独作主语，也不能在并列主语中代替主格 I；此处并列主语应改为 Lily and I',
      },
      {
        key: 'B',
        label: 'The smart cat pushed the screen door open all by itself.',
      },
      {
        key: 'C',
        label: 'My four-year-old brother can already dress hisself every morning.',
        misconception: '英语中根本不存在 *hisself 这个拼写，第三人称单数阳性反身代词必须用宾格 him 加 -self 写作 himself',
      },
      {
        key: 'D',
        label: 'Emma lost herself in the fascinating space documentary last night.',
      },
    ],
    correct_options: ['B', 'D'],
    misconception_hint:
      '严守两条语法规则：① 反身代词不能充当主语或并列主语成分（A 项 Lily and myself 必须改为 Lily and I）；② 第三人称只有 himself，绝无 *hisself（C 项拼写错误）。',
    solving_tip: '从“句法位置是否越界（能不能当主语）”、“八词拼写是否合规”、“固定短语搭配是否匹配主语”三个维度逐句扫描。',
    explanation:
      '① 审 A 项：句中“Lily and myself”处在助动词 will 前面充当并列主语，但反身代词在标准英语语法中只能作宾语、表语或同位语，绝不能作主语！应改为“Lily and I”，故 A 错误。\n② 审 B 项：主语 The smart cat 为单数动物（对应人称代词 it），all by itself 表示“全靠它自己（没让人帮忙推门）”，拼写（it + self → itself，注意无撇号）与搭配完全正确。\n③ 审 C 项：虽然 dress oneself（自己穿衣）搭配合理，但把反身代词错拼成了 *hisself（正确拼写应为 himself），故 C 错误。\n④ 审 D 项：固定搭配 lose oneself in... 表示“沉迷于/全神贯注于……”，主语 Emma 为单数女性，对应宾格 her + self → herself，完全正确。综上选 B、D。',
    pitfall_summary:
      'A 项“某人 and myself 作主语”在部分不规范口语中偶有耳闻，但在初中及中考标准语法中属于明确的主格误用病句，必须改成“某人 and I”。',
    core_understanding:
      '反身代词之所以叫“反身（reflexive）”，是因为它必须先行存在一个同句的“先行主语”供它反射指回；如果自己跑去当主语，就失去了反射的源头。',
    extension_tip:
      '变式追问：注意 B 项里的 itself 没有撇号，那带撇号的 it\'s 是什么意思？（答案：it\'s 是 it is 或 it has 的缩写，而 its 是形容词性/名词性物主代词“它的”，itself 才是反身代词“它自己”。）',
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
      '按“主语 → 系表结构（be + adj. + enough）→ 不定式动词（to dress）→ 反身代词宾语（herself）→ 时间状语”顺序排列，注意 dress 后接“人自己”而不是衣服名词！',
    solving_tip: '先确定首字母大写的主语块与末尾带句号的时间状语块，中间套用“be + 形容词 + enough + to do sth.”与“dress oneself（自己穿衣）”结构。',
    explanation:
      '① 确定句子首尾：首字母大写的名词短语 "The five-year-old girl"（s3）作主语排第一；带句号的时间状语 "every morning."（s4）放句末排第五。\n② 搭建谓语“足够大能做某事”：英语中 enough 修饰形容词 old 时必须后置，构成系表结构 "is old enough"（s5），后面紧接动词不定式 "to dress"（s1）。\n③ 补齐反身代词宾语：及物动词 dress 表示“给……穿衣”，宾语接人而不接衣服；小女孩给自己穿衣（主宾同人），在 to dress 后紧跟反身代词 "herself"（s2）。\n④ 通读核验："The five-year-old girl is old enough to dress herself every morning." 结构严密，正确顺序为 s3 → s5 → s1 → s2 → s4。',
    pitfall_summary:
      '常犯两个语序或搭配错误：一是把 enough 放到 old 前面，二是不理解 dress 的宾语是“人（herself）”而非 clothes（不能说 *dress clothes）。',
    core_understanding:
      '表示“穿衣”的词组辨析：put on / wear 后接“衣服”（put on her coat），而 dress 作及物动词时后接“穿衣的对象（人）”，因此“自己穿衣”固定为 dress oneself。',
    extension_tip:
      '变式追问：用“too... to...（太……而不能……）”把这句话改成反义句“这个两岁男孩太小还不能自己穿衣”怎么说？（答案：The two-year-old boy is too young to dress himself.）',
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
      '重点区分介词差异：by oneself 是“独自一人（alone）”，for oneself 是“亲自、为自己（personally）”；teach oneself 是“自学”，lose oneself in 是“沉迷/专心于”。',
    solving_tip: '抓住反身代词前面的核心动词或介词信号：by（独自）vs for（亲自），teach（自学）vs lose...in（沉浸在……里）。',
    explanation:
      '① L1 配 R3：(all) by oneself 强调“没有任何人陪伴或协助、独自一人”，完全等价于 alone 或 on one\'s own，故“travel to Chengdu all by herself”意为独自去成都旅行。\n② L2 配 R5：teach oneself + 学科/技能 意为“自己教自己”，即“自学……”，等价于 learn... by oneself，故配业余时间自学法语。\n③ L3 配 R1：lose oneself in... 字面是“把自己忘我地投入到……之中”，引申为固定短语“沉迷于、全神贯注于……（= be lost in / be absorbed in）”，故配沉浸于经典科幻小说。\n④ L4 配 R2：for oneself 不同于 by oneself，重点强调“亲自体验、为自己核实而非道听途说”（常与 see / judge / find out 搭配），故配亲自尝汤并自己做判断（R4 对应 help oneself to，属多余干扰项）。',
    pitfall_summary:
      '最容易把 L1（by herself）和 L4（for yourself）混为一谈：记住“独自居住”是 live by oneself，“百闻不如一见，亲自去看看”是 go and see for yourself！',
    core_understanding:
      '反身代词与不同介词/动词组合会衍生出高度凝练的习语意义，把每个短语和它的英文同义词（by oneself = alone, teach oneself = learn by oneself）成对背诵效率翻倍。',
    extension_tip:
      '变式追问：如果主人想表达右侧干扰项 R4“请随便吃甜点”，对一位客人 Jack 该怎么说英文整句？（答案：Jack, please help yourself to some desserts!）',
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
        misconception: '虽然找对了逻辑主语是复数 the children，但错拼成了英语中不存在的 *theirselves（第三人称复数必须用宾格 them 加 -selves）',
      },
      {
        key: 'B',
        label: '把第二步填入的代词改为 them，因为陈老师和孩子们不是同一个人',
        misconception: '忽略了不定式 to look after 的真正执行者（逻辑主语）是宾语 the children，“孩子们照顾孩子们自己”属于逻辑主宾同人，不能用普通宾格 them',
      },
      {
        key: 'C',
        label: '把第二步填入的代词改为 themselves，因为不定式 to look after 的逻辑主语是复数名词 the children',
      },
      {
        key: 'D',
        label: '第二步无需修改，应把第四步的 of them 改为 of themselves',
        misconception: '漏看了第二步逻辑主语错位，且第四步 take a photo of... 的主语是陈老师 he、被拍的是孩子们（主宾不同人），必须保留宾格 them',
      },
    ],
    correct_option: 'C',
    misconception_hint:
      '在“tell / ask sb. to do...”复合宾语结构中，to do 动作的发出者（逻辑主语）是前面的宾语 sb.（the children）而不是整句主语 Mr. Chen！',
    solving_tip: '遇到“A 叫 B 照顾自己（A told B to look after ___）”句型，重点追问：执行“照顾（look after）”这个动作的到底是 A 还是 B？',
    explanation:
      '① 核查第一步：一般过去时搭配 tell sb. to do sth. 写出“Yesterday Mr. Chen told the children to look after...”主干完全正确。\n② 找出第二步最早错误：在 tell the children to look after ___ 结构中，不定式 to look after 的逻辑主语是紧挨着它的宾语 the children（陈老师让“孩子们”去照顾“孩子们自己”）。若填 himself，句意就歪曲成了“陈老师叫孩子们来照顾陈老师本人”！由于 the children 是第三人称复数，此处必须按逻辑主语填 themselves（由宾格 them + selves 构成，排除错拼 *theirselves 的 A 项与误用宾格的 B 项）。\n③ 复核第三、四步：后半句主语是 he（陈老师），he himself 作主语同位语表“他亲自”，给孩子们拍照（主宾异人）用 took a group photo of them，完全地道。故选 C。',
    pitfall_summary:
      '做题时只习惯往句首找第一个大主语（Mr. Chen），忽略了动词不定式宾语补足语（tell/ask/want sb. to do）有自己独立的逻辑主语 sb.！',
    core_understanding:
      '反身代词反射的永远是“当前所在最小谓语或非谓语结构自身的逻辑主语”：谁发出这个具体动作，反身代词的人称和单复数就跟谁对齐。',
    extension_tip:
      '变式追问：如果陈老师真的生病了，想请孩子们帮忙照顾一下他（陈老师），这时“Mr. Chen asked the children to look after ___.”横线该填 him 还是 himself？（答案：填普通宾格 him！因为 look after 的逻辑主语是孩子们，照顾对象是陈老师，逻辑主宾不同人，用宾格 him！）',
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
