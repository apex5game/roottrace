import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'confirmed',
  reviewer: 'RootTrace 课程扩充教研组（逐题确认）',
  date: '2026-12-09',
};

const TOPICS: Topic[] = [
  {
    id: 'eng.adverbs-freq-alt-questions',
    subject: 'english',
    name: '频度副词与选择疑问句',
    grade: 7,
    stage: '初中',
    module: 'eng_foundation',
    standard:
      '掌握频度副词（always/usually/often/sometimes/seldom/hardly ever/never）的频率梯度、句中位置及否定属性，熟练运用 How often 提问频率，并掌握选择疑问句（A or B）的两种结构与非 Yes/No 应答规范',
    curriculum_ref:
      '英语课标（2022）三级语法；人教版（2024）七年级下册 Unit 3《Keep Fit》语法：Adverbs of frequency、Unit 4《Eat Well》语法：Alternative questions 及书末 Grammar 附录（p.90, p.96）',
    mastery:
      '能按“be/情态/助动词之后、实义动词之前”安放频度副词且不漏掉三单动词 -s/-es，不在 seldom/hardly ever/never 句中重复加 not，能区分 How often 与 How many times/How long/How soon，并对含 or 的选择疑问句直接择一或用 Both/Either/Neither 作答而不用 Yes/No',
    study_guide: {
      concept_plain:
        '频度副词告诉我们一件事多久发生一次。比如 I often run. 就是“我经常跑步”。从最常到最少，大致是 always、usually、often、sometimes、seldom、hardly ever、never。问别人吃米饭还是面条，可以用 or 把两样食物连起来。这叫选择疑问句，回答时要说清选什么。',
      core_rules: [
        '频度副词通常放在 be、情态动词或助动词后，实义动词前。比较 She is always friendly. 和 He often plays badminton.，注意 plays 还有 -s。',
        'seldom（很少）、hardly ever（几乎从不）和 never（从不）已经有否定的意思。说“从不吃糖”用 never eats sweets，不再加 doesn\'t。',
        '问多久一次用 How often，问一共几次用 How many times。问持续多久用 How long，问还要等多久用 How soon。',
        '你可以问 Do you eat rice↗ or noodles↘? 也可以问 What would you like, tea, juice, or coffee? 前面的选项读升调，最后一个读降调。两样都要说 Both.，随便哪样说 Either.，都不要说 Neither.',
      ],
      steps: [
        '先找动词。说“经常打球”，often 放在 play 前面。主语是 he 或 she 时，一般现在时要写 often plays。',
        '再看看有没有重复否定。例如 He doesn\'t never eat sweets. 要去掉 doesn\'t，把 eat 改成 eats。',
        '看答语说的是每周几次、一共几次，还是持续多久。比如 twice a week 是每周两次，要用 How often 问。',
        '读到 or 时，看看对方是不是在让你选。要是问你选哪样，就直接说出你的选择。',
      ],
      pitfall:
        '别因为多了 never 就漏掉 eats 的 -s。She never eats junk food. 已经说了“从不吃”，不用再加 doesn\'t。遇到 Do you... 开头的问句，先听完再决定能不能答 Yes 或 No。',
      parent_tip:
        '早餐时问孩子：“Would you like bread or eggs for breakfast?” 如果孩子只说 Yes，就问：“那该端哪样呢？”再请孩子说“爸爸很少喝咖啡”。能直接说选哪样，也能说对 Dad seldom drinks coffee. 里的 drinks，就学会了。',
      worked_example: {
        problem:
          '按要求完成填空与选择：① Peter ______ (often / play) badminton after school, and he ______ (always / be) full of energy. ② — ______ ______ does your grandma go to the morning market? — Twice a week. ③ — Would you like warm milk↗ or soy milk↘ for breakfast? — ______ (Yes, I\'d like warm milk. / Soy milk, please.)',
        walkthrough: [
          '第一步：第①句说彼得常打羽毛球。often 放在 plays 前，always 放在 is 后，所以写 often plays 和 is always。',
          '第二步：第②句的 Twice a week 是“每周两次”。问多久去一次早市，用 How often。',
          '第三步：第③句让你选热牛奶还是豆浆。想喝豆浆就说 Soy milk, please.，不用先说 Yes。',
          '第四步：再读一遍。看看 plays 有没有加 -s，问句和答语能不能对上。',
        ],
        answer: '① often plays；is always　② How often　③ Soy milk, please.',
      },
      mistake_contrast: {
        wrong:
          '— Does your brother usually walk↗ or ride a bike↘ to school? — Yes, he rides a bike. He doesn\'t never take a taxi.',
        correct:
          '— Does your brother usually walk↗ or ride a bike↘ to school? — He usually rides a bike. He never takes a taxi.',
        analysis:
          '对方问走路还是骑车，直接回答骑车，不用 Yes。never 已经是“从不”，去掉 doesn\'t。主语是 He，所以 take 要改成 takes。',
      },
      quick_checks: [
        {
          question:
            '同样含有次数，为什么对“twice a month（每月两次）”提问用 How often，而对“twice（两次）”提问却用 How many times？',
          answer:
            'twice a month 是“每个月两次”，问多久一次用 How often。twice 只说“两次”，问几次用 How many times。',
        },
        {
          question:
            '回答选择疑问句“Do you want the blue notebook or the green one?”时，如果想表达“两个随便哪个都行”或者“两个都不要”，分别可以用哪个词简答？',
          answer:
            '哪个都行说 Either is OK.，两个都不要说 Neither.，两个都要说 Both.',
        },
      ],
    },
    verify: V,
  },
  {
    id: 'eng.it-that-subject-clauses',
    subject: 'english',
    name: 'It is … that … 句型（主语从句）',
    grade: 9,
    stage: '初中',
    module: 'eng_clauses',
    standard:
      '掌握九年级 It is/was + adj./n./过去分词 + that 从句（形式主语 It 后置主语从句）的核心结构，准确辨析并转换同单元 It is/was + adj. + (of/for sb.) to do sth. 句型，掌握 that 与 whether 的选择及从句陈述语序',
    curriculum_ref:
      '英语课标（2022）三级语法；人教版（2024）九年级上册 Unit 2《Inspiring People》Grammar Focus：It is / was … (of / for sb.) to do … 与 It is / was … that …（p.15）；另将被动报道句型 It is said / reported / believed that … 与表存疑的 whether 主语从句（It is uncertain whether …）作为九上 Unit 2 形式主语句型的拓展一并纳入',
    mastery:
      '能用形式主语 It（不用 This/That）将长主语从句后置构成 It is/was + amazing/clear/true/a pity/no wonder/said/reported + that 从句；能根据后半句是完整主谓分句还是动词原形准确区分 that 从句与 (for/of sb.) to do；在存疑表语（uncertain/doubtful/a question）后改用 whether 并保持从句陈述语序',
    study_guide: {
      concept_plain:
        '“小小的种子能长成大树，这真神奇！”用英语说就是 It is amazing that tall trees can grow from tiny seeds. 真正让人惊叹的是 that 后面那件事。为了不让句子开头太长，英语常把它放在后面，先用 It 占住主语的位置。这个 It 就叫形式主语。',
      core_rules: [
        '说一件事很明显、很神奇，可以用 It is clear that... 或 It is amazing that...。这里的 It 不是指“这个”或“那个”，不能换成 This 或 That。',
        '说“真遗憾”用 It is a pity that...，说“难怪”用 It is no wonder that...。说“据说”或“据报道”用 It is said that... 或 It is reported that...。',
        '形容词后面要接一句完整的话，可以用 that。要说“某人做某事”，可以用 for 或 of 加人，再接 to do。',
        '说事实用 that，表示“不确定是否”用 whether。从句里先说主语，再说谓语，比如 whether the concert will start on time。',
      ],
      steps: [
        '先找出句子在评价或报道哪件事。那件事放在句末作主语时，句首用 It。',
        '再看空后有没有主语和谓语。比如 tall trees can grow... 是完整的句子，和 to grow 的写法不同。',
        '看说话的人是否确定。说“很明显”用 clear that，说“不确定是否”用 uncertain whether。',
        '检查从句里 will、is 等有没有跑到主语前面。主句用 It was 时，从句一般也用相应的过去时态。说科学事实时仍可用一般现在时。',
      ],
      pitfall:
        '汉语说“这很明显”，这里却要写 It is clear that...。别把 that he won 写成 for him that won。whether 后虽然是个问题，仍要写 whether he will...，不是 whether will he...。',
      parent_tip:
        '请孩子填空：It is amazing ___ a tiny seed can grow into a tall tree. / It is amazing ___ us to see the tall tree. 能说出第一句接完整的句子，填 that，第二句接 us to see，填 for，就分清了。',
      worked_example: {
        problem:
          '按要求完成句子改写与对比填空：① Tall trees can grow from tiny seeds.（用形容词 amazing 改写为形式主语 It 句型）→ ______ ______ ______ ______ tall trees can grow from tiny seeds. ② 对比填空（填 that 或 for）：It is inspiring ______ the blind runner finished the marathon. / It is inspiring ______ us to watch the blind runner finish the marathon. ③ It remains uncertain ______ (that / whether) the outdoor concert will be held tomorrow.',
        walkthrough: [
          '第一步：第①句要说“这真神奇”。原句有主语 tall trees 和谓语 can grow，前面加 It is amazing that。',
          '第二步：第②题里，the blind runner finished the marathon 能独立成句，前面填 that。us to watch 表示“我们去看”，前面填 for。',
          '第三步：第③句说还不确定音乐会明天是否举行。“是否”用 whether，不用 that。',
          '第四步：检查句首是不是 It，从句里是不是先说谁或什么，再说怎么了。',
        ],
        answer: '① It is amazing that　② that；for　③ whether',
      },
      mistake_contrast: {
        wrong:
          'That is a pity that our captain hurt his ankle, and it is uncertain that will he play in Friday\'s final.',
        correct:
          'It is a pity that our captain hurt his ankle, and it is uncertain whether he will play in Friday\'s final.',
        analysis:
          '表示“真遗憾”，开头用 It is a pity，不用 That。后面说队长能否参加决赛还不确定，要写 whether he will play，不是 that will he play。',
      },
      quick_checks: [
        {
          question:
            '“It is said that the 80-year-old craftsman still makes bamboo flutes by hand.”这句话里真正的主语是谁？句首的 It 有实际意思吗？',
          answer:
            'It 只占住主语的位置，不指具体东西。真正的主语是 that 后面说的那件事，八十岁的手艺人还在手工制作竹笛。',
        },
        {
          question:
            '主句是过去时“It was obvious last night that...”，后面的从句一定都要用过去时吗？什么时候例外？',
          answer:
            '不一定。说当时的情况可以用过去时，比如 It was obvious that she was tired. 说自然规律仍用一般现在时，比如 light travels faster than sound。',
        },
      ],
    },
    verify: V,
  },
  {
    id: 'eng.sentence-types-synthesis',
    subject: 'english',
    name: '简单句、并列句与复合句辨析',
    grade: 9,
    stage: '初中',
    module: 'eng_clauses',
    standard:
      '系统掌握按句法结构划分的简单句（Simple）、并列句（Compound）与主从复合句（Complex）三大句子类型判据，能识别隐省引导词的复合句与含并列成分/非谓语的简单句，并在写作中杜绝双连词叠用与无连词逗号粘连病句',
    curriculum_ref:
      '英语课标（2022）三级语法；人教版（2024）九年级下册 Unit 1《Let\'s Celebrate!》Grammar Focus：Simple, compound, and complex sentences（p.5）及书末 Grammar 附录四《句子类型》（p.84）',
    mastery:
      '能按“独立主谓分句套数 + 连接词性质”准确区分简单句（含并列主语/并列谓语/非谓语短语仍为简单句）、and/but/or/so 连接的并列句与含宾语/状语/定语/主语从句（含省略 that 或关系代词）的复合句；熟练互换“祈使句 + and/or + will”与 If 复合句，彻底消除 although...but、because...so 与逗号粘连（含 however 误当连词）错误',
    study_guide: {
      concept_plain:
        '要看懂一个长句，可以先找出谁做了什么。简单句只有一组主谓，哪怕两个人一起做事，也可能是简单句。并列句把能各自说完整的话连在一起。复合句里，一句话是另一句话的一部分，比如说明“我相信什么”。',
      core_rules: [
        '看 and、or 连的是什么。Tom and I 是并列主语，walk or ride 是并列谓语，都可以出现在简单句中。用 and、but、or、so 连接两个独立的简单句，才构成并列句。',
        '有些从句省去了连接词。I believe it\'s hot. 里的 it\'s hot 说明相信的内容，是宾语从句。friends they miss 里的 they miss 说明是哪些朋友，是定语从句。',
        '表示同一个转折，although 或 though 不和 but 一起用。表示同一个因果，because 和 so 也只用一个。两个独立的句子不能只用逗号连接，however 是副词，也不能当连词用。',
        '祈使句后用 and 说照做会怎样，可以改成 If you...。用 or 说不照做会怎样，可以改成 If you don\'t... 或 Unless you...。',
      ],
      steps: [
        '先找出谁做了什么。注意 called Houyi 只是说“叫后羿的”，不算另一个句子。',
        '再看两部分能否各自成句。若其中一部分说明时间、原因或条件等，就看看是不是从句。',
        '检查两部分怎样连接。比如用了 although 就不再加 but。要是两个独立的句子之间只有逗号，就加上合适的连词，或改用句号、分号。',
        '改写祈使句时先读懂意思。比如 Hurry up, or you\'ll be late. 可以改为 If you don\'t hurry up, you\'ll be late.',
      ],
      pitfall:
        '看到 or 别急着选并列句，先看它连的是两个动作还是两句话。没看到 that 也别漏掉从句，比如 people they miss 里的 they miss 就说明是哪些人。',
      parent_tip:
        '给孩子看课本里的对比：“Some students walk or ride bicycles to school.”和“Some students walk to school, and others ride bicycles.”让孩子数数每句话有几套“谁+做什么”：第一句只有一个主语 Some students，是简单句；第二句有 Some students walk 和 others ride 两套主谓，才是并列句。',
      worked_example: {
        problem:
          '判断第①到③句是简单句、并列句还是复合句，再改正第④句的错误。①Some students walk or ride bicycles to school every morning. ②Lanterns lit up the street, and children guessed lantern riddles happily. ③Many families gather to remember relatives they love and miss. ④Although the traditional dragon dance looked difficult, but our team mastered it, we performed it at the lantern fair.',
        walkthrough: [
          '第一步：第①句里的 walk 和 ride 用的是同一个主语 Some students。or 只连了两个动作，所以是简单句。',
          '第二步：第②句里，灯笼照亮街道和孩子们猜灯谜各自都能说成一句话。and 把两句连成了并列句。',
          '第三步：第③句里，they love and miss 说明是哪些亲人。这个定语从句省略了 that 或 whom，全句是复合句。',
          '第四步：第④句有 Although，去掉 but。our team mastered it 和 we performed it... 都能独立成句，不能只靠逗号连接。可以在逗号后补上 and 或 so。',
        ],
        answer:
          '① 简单句　② 并列句　③ 复合句　④ Although the traditional dragon dance looked difficult, our team mastered it, and (或 so) we performed it at the lantern fair.',
      },
      mistake_contrast: {
        wrong:
          'Because the handmade zongzi tasted delicious, so everyone wanted another one, however, the bamboo basket was already empty.',
        correct:
          'Because the handmade zongzi tasted delicious, everyone wanted another one; however, the bamboo basket was already empty.（或把 ; however, 改为 , but）',
        analysis:
          '前面用 Because 说明原因，就不用再加 so。后面的 however 不是连词，要把它前面的逗号改成分号。也可以把 , however, 换成 , but。',
      },
      quick_checks: [
        {
          question:
            '“There is a famous folk story about a brave hero called Houyi.”这句话里有 There is 和 called 两个动词形式，它是复合句吗？',
          answer:
            '是简单句。called Houyi 是过去分词短语，只说明这位英雄叫什么名字。全句只有一个谓语 is。',
        },
        {
          question:
            '为什么“Practice every day, or you won\'t pass the piano test.”是并列句，而“If you don\'t practice every day, you won\'t pass the piano test.”却是复合句？',
          answer:
            '第一句用 or（否则）把命令和结果连起来，是并列句。第二句里的 If 引出条件状语从句，说明什么情况下会考不过，所以是复合句。',
        },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  {
    from: 'eng.present-simple-3sg',
    to: 'eng.adverbs-freq-alt-questions',
    strength: 'hard',
    reason:
      '频度副词（always/usually/often/seldom/never）最常与一般现在时搭配，插入实义动词前时若主语是第三人称单数，动词仍须保持三单 -s/-es 变形（如 He often plays / She never eats）',
    verify: V,
  },
  {
    from: 'eng.be-vs-aux-do',
    to: 'eng.adverbs-freq-alt-questions',
    strength: 'hard',
    reason:
      '频度副词“be 动词之后、实义动词之前”的位置规则以及选择疑问句句首选用 Is/Are 还是 Do/Does，均直接依赖 be 动词与助动词 do/does 的分工',
    verify: V,
  },
  {
    from: 'eng.wh-family-questions',
    to: 'eng.adverbs-freq-alt-questions',
    strength: 'soft',
    reason:
      '针对频度副词和次数短语（twice a week）准确选用 How often 提问，并区分 How many times / How long / How soon，是特殊疑问词家族辨析的直接深化',
    verify: V,
  },
  {
    from: 'eng.formal-it-structures',
    to: 'eng.it-that-subject-clauses',
    strength: 'hard',
    reason:
      '九年级上册 Unit 2 将 It is adj. (of/for sb.) to do 与 It is/was adj. that 从句并列讲授，两者共享形式主语 It 后置真正主语的句法机制，且常需根据空格后是不定式还是完整分句互相辨析转换',
    verify: V,
  },
  {
    from: 'eng.object-clause',
    to: 'eng.it-that-subject-clauses',
    strength: 'soft',
    reason:
      '形式主语 It 引导的主语从句（It is clear/said that... vs It is uncertain whether...）在引导词 that/whether 选择、陈述语序和主从时态呼应上与宾语从句规则相通',
    verify: V,
  },
  {
    from: 'eng.passive-voice',
    to: 'eng.it-that-subject-clauses',
    strength: 'soft',
    reason:
      '高频报道类主语从句 It is said / believed / reported / known that... 的主句谓语本身采用一般现在时被动语态结构',
    verify: V,
  },
  {
    from: 'eng.it-that-subject-clauses',
    to: 'eng.sentence-types-synthesis',
    strength: 'soft',
    reason:
      '在九年级下册语篇句子类型统计中，识别含 It is said/amazing that... 主语从句的句子属于主从复合句而非简单句，需要先掌握形式主语 that 从句结构',
    verify: V,
  },
  {
    from: 'eng.sentence-skeleton',
    to: 'eng.sentence-types-synthesis',
    strength: 'hard',
    reason:
      '判断一个句子是简单句（含并列主语或并列谓语但只有一套主谓框架）还是并列句/复合句（两套及以上主谓结构），核心基本功是拆解简单句的主谓宾/主系表骨架',
    verify: V,
  },
  {
    from: 'eng.exclamative-and-conjunctions',
    to: 'eng.sentence-types-synthesis',
    strength: 'hard',
    reason:
      '准确识别 and/but/or/so 连接的并列句，并在复合句中排查 although...but 与 because...so 双连词共现错误，直接建立在并列连词与让步连词辨析之上',
    verify: V,
  },
  {
    from: 'eng.adverbial-clause',
    to: 'eng.sentence-types-synthesis',
    strength: 'hard',
    reason:
      '区分由 when/if/unless/because/although 引导状语从句的主从复合句，并完成“祈使句 + and/or + will 并列句”与“If 条件复合句”互换，以状语从句为必会基础',
    verify: V,
  },
  {
    from: 'eng.object-clause',
    to: 'eng.sentence-types-synthesis',
    strength: 'hard',
    reason:
      '在真实语篇中识别含 that（常省略）、if/whether、whom 等宾语从句的复合句（如 I wonder if... / I believe (that)...），必须先掌握宾语从句结构',
    verify: V,
  },
  {
    from: 'eng.relative-clause',
    to: 'eng.sentence-types-synthesis',
    strength: 'hard',
    reason:
      '识别含 who/which/that/whose 定语从句（含省略关系代词如 friends they love and miss）的主从复合句，并以非谓语后置定语简单句作对比，依赖定语从句基础',
    verify: V,
  },
];

const QUESTIONS: Question[] = [
  // ===========================================================================
  // Topic 1: eng.adverbs-freq-alt-questions (q.1 .. q.9)
  // Types used (7 distinct): choice (2), fill_blank (2), multi_choice (1),
  // true_false (1), step_order (1), match_pairs (1), error_spot (1)
  // ===========================================================================
  {
    id: 'q.eng.adverbs-freq-alt-questions.1',
    topic_id: 'eng.adverbs-freq-alt-questions',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '选择语序和动词形式都正确的一项补全句子：Lin Tao ______ late for morning exercises, and he ______ table tennis with his classmates after school.',
    options: [
      {
        key: 'A',
        label: 'never is; plays usually',
        misconception:
          '你可能记得频度副词跟着动词放，却把两处放反了。is 后放 never，plays 前放 usually。',
      },
      {
        key: 'B',
        label: 'is never; usually plays',
      },
      {
        key: 'C',
        label: 'is never; usually play',
        misconception:
          '你放对了 usually，却漏了 plays 的 -s。把 usually 遮起来读，还是 he plays。',
      },
      {
        key: 'D',
        label: "doesn't never be; usually plays",
        misconception:
          "你可能想用 doesn't 表示“不”。这里有 is，而且 never 已经是“从不”，用 is never 就行。",
      },
    ],
    correct_option: 'B',
    solving_tip:
      '先找 be late 和 play，再看主语是谁。',
    explanation:
      '①林涛早操从不迟到，放学后通常和同学打乒乓球。说日常习惯用一般现在时。\n②要说 is never late。A 把 never 放到了 is 前面，D 又加了 doesn\'t，重复否定。\n③usually 要放在 play 前面。主语是 he，所以 C 的 play 要加 -s，A 的 plays usually 也排反了。\n④两空是 is never 和 usually plays，选 B。',
    pitfall_summary:
      '写了 usually 也不能漏掉 plays 的 -s。试着先读 he plays，再加 usually。',
    core_understanding:
      '频度副词常放在 be 后、实义动词前，不改变动词的形式。',
    extension_tip:
      '加上 can，always 放哪儿？（答：He can always play table tennis well.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'frequency adverb placement: after be verb (is never) and before notional verb while preserving 3sg inflection (he usually plays)',
    },
    verify: V,
  },
  {
    id: 'q.eng.adverbs-freq-alt-questions.2',
    topic_id: 'eng.adverbs-freq-alt-questions',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '对括号内表示频率的短语提问，补全特殊疑问词组（填入两个英文单词）：My cousin goes swimming at the sports center (three times a week). → ______ ______ does your cousin go swimming at the sports center?',
    accepted_answers: ['How often', 'how often', 'How frequently', 'how frequently'],
    case_sensitive: false,
    placeholder: '输入两个英文单词，如 How long',
    misconception_hint:
      '“一周三次”和“三次”说的是同一回事吗？',
    solving_tip:
      '看看括号里有没有把 a week 也括进去。',
    explanation:
      '①three times a week 是“每周三次”，说的是游泳的频率。\n②只问几次才用 How many times，问游多久才用 How long。这里问多久一次，用 How often。\n③句首的 How 要大写，后面已有 does your cousin go。\n④问“多久去游一次泳”，答“每周三次”，所以填 How often，也可填 How frequently。',
    pitfall_summary:
      '只看 three times 容易填 How many times，别漏看 a week。',
    core_understanding:
      '问多久一次用 How often，问一共几次用 How many times。',
    extension_tip:
      '只问 three times，把 a week 留在问句里呢？（答：How many times does your cousin go swimming a week?）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'questioning frequency phrase "three times a week" (count + period) allows "How often" or "How frequently" (not How many times / How long)',
    },
    verify: V,
  },
  {
    id: 'q.eng.adverbs-freq-alt-questions.3',
    topic_id: 'eng.adverbs-freq-alt-questions',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '选择符合英语交际规范的答语完成对话（问句按选择疑问句“前升后降”的语调朗读）：— Do you usually have rice↗ or noodles↘ for lunch at school? — ______ They taste great with tomato and egg soup.',
    options: [
      {
        key: 'A',
        label: 'Yes, I usually have noodles.',
        misconception:
          '你选对了面条，但多答了 Yes。对方问的是吃哪样，不是吃不吃。',
      },
      {
        key: 'B',
        label: "No, I don't eat rice.",
        misconception:
          '看到 Do you 就想答 No？听到 rice or noodles，还得说出你选哪样。',
      },
      {
        key: 'C',
        label: 'I usually have noodles.',
      },
      {
        key: 'D',
        label: 'Yes, either is fine.',
        misconception:
          'either 是“随便哪样”，可后一句的 They 特指面条。还要去掉句首的 Yes。',
      },
    ],
    correct_option: 'C',
    solving_tip:
      '先听 or 前后的语调，再看答语中的 They。',
    explanation:
      '①rice 读升调，noodles 读降调，是问午餐选米饭还是面条。\n②虽然开头是 Do you，这里却不是问吃不吃。A、D 用 Yes，B 用 No，都没按要求直接回答。\n③They 指复数名词 noodles。rice 不可数，这里要用 it 指代。\n④C 直接说通常吃面条，和后一句也对得上，选 C。',
    pitfall_summary:
      '不要一听到 Do you 就答 Yes，先听听对方让不让你选。',
    core_understanding:
      '选择疑问句问的是“哪一种”，回答要说出选择。',
    extension_tip:
      '在果汁、牛奶和热茶中选热茶怎么说？（答：Hot tea, please.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'alternative question with "or" (rice or noodles) cannot be answered with Yes/No (eliminates A, B, D); plural pronoun "They" matches plural "noodles" in C',
    },
    verify: V,
  },
  {
    id: 'q.eng.adverbs-freq-alt-questions.4',
    topic_id: 'eng.adverbs-freq-alt-questions',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '下列关于频度副词与选择疑问句的句子或对话中，语法和交际应答**完全正确**的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label:
          '— What would you like to drink, green tea, orange juice, or warm water? — Orange juice, please.',
      },
      {
        key: 'B',
        label: "My younger brother doesn't hardly ever eat sweet snacks before going to bed.",
        misconception:
          "hardly ever 看起来没有 not，其实已经是“几乎从不”。去掉 doesn't，写 hardly ever eats。",
      },
      {
        key: 'C',
        label: '— Is your new music teacher tall↗ or of medium height↘? — Yes, she is tall.',
        misconception:
          '如果只问“高吗”，可以答 Yes。这里问高还是中等身高，直接说 She is tall.',
      },
      {
        key: 'D',
        label: 'Grandpa seldom watches TV at night; he usually takes a walk in the neighborhood.',
      },
    ],
    correct_options: ['A', 'D'],
    misconception_hint:
      '问句给了哪些选择？hardly ever 本身是什么意思？',
    solving_tip:
      '问句看对方让不让你选，陈述句看副词和动词怎么搭配。',
    explanation:
      '①A 问想喝哪种饮料，直接说要橙汁，合适。\n②B 的 hardly ever 已经是“几乎从不”，不用再加 doesn\'t，应写 hardly ever eats。\n③C 看起来像是在问“高不高”，其实让人选身高。直接说 She is tall.，不用 Yes。\n④D 的 seldom 和 usually 都在实义动词前，watches 和 takes 也都用对了。选 A、D。',
    pitfall_summary:
      'hardly ever 里没有 not，也已经有否定的意思。',
    core_understanding:
      '先看句子想表达什么，再决定要不要加否定词或用 Yes、No。',
    extension_tip:
      '对 Grandpa seldom watches TV at night. 中的 seldom 提问呢？（答：How often does Grandpa watch TV at night?）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'A valid (Wh- + A, B, or C? answered directly); B invalid (*doesn\'t hardly ever double negation); C invalid (Yes used for alternative question); D valid (seldom watches / usually takes)',
    },
    verify: V,
  },
  {
    id: 'q.eng.adverbs-freq-alt-questions.5',
    topic_id: 'eng.adverbs-freq-alt-questions',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '根据括号内的频度副词和动词，用正确的语序和一般现在时词形填空（填入两个英文单词）：Aunt Mei cares about healthy eating, so she ______ ______ (seldom / drink) sugary soft drinks.',
    accepted_answers: ['seldom drinks'],
    case_sensitive: false,
    placeholder: '输入两个英文单词，如 often plays',
    misconception_hint:
      '想想 she drink 和 she drinks 哪个对，再放入 seldom。',
    solving_tip:
      '先读 she drinks，再把 seldom 放进去。',
    explanation:
      '①cares 说明这是梅姨平时的习惯。后半句的主语是 she。\n②drink 是实义动词，seldom 放在它前面。\n③seldom 已经表示“很少”，不加 doesn\'t。主语是 she，drink 要加 -s。\n④“她很少喝含糖饮料”就是 She seldom drinks sugary soft drinks.，填 seldom drinks。',
    pitfall_summary:
      '别照着 don\'t drink 写成 seldom drink。seldom 不是助动词。',
    core_understanding:
      '一般现在时里，she 后面加了 seldom，动词仍要用第三人称单数。',
    extension_tip:
      '换成 always 和 be，she 后面怎么写？（答：is always。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'present simple 3sg subject "she" + frequency adverb before main verb -> "seldom drinks" (no auxiliary doesn\'t, 3sg -s required)',
    },
    verify: V,
  },
  {
    id: 'q.eng.adverbs-freq-alt-questions.6',
    topic_id: 'eng.adverbs-freq-alt-questions',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【病句辨析】判断下面这句话的语法是否正确：“Sam doesn\'t never eat fast food because he wants to keep fit.”',
    correct_boolean: false,
    misconception_hint:
      'never 已经表示“从不”，还需要 doesn\'t 吗？',
    solving_tip:
      '看看 doesn\'t 和 never 有没有把“不”说了两遍。',
    explanation:
      '①doesn\'t 里有 not，never 是“从不”。\n②这里要说山姆从不吃快餐，不用再加一个否定词来加强语气。\n③可以说 Sam never eats fast food.，也可以说 Sam doesn\'t ever eat fast food.\n④原句重复否定，所以判断为错误。',
    pitfall_summary:
      '删掉 doesn\'t 以后别忘了把 eat 改成 eats。',
    core_understanding:
      'never 本身就相当于 not...ever。',
    extension_tip:
      '改成“去年山姆从不吃快餐”呢？（答：Sam never ate fast food last year.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'ungrammatical double negation "*doesn\'t never eat": negative frequency adverb "never" cannot co-occur with negative auxiliary "doesn\'t" (should be "never eats") -> false',
    },
    verify: V,
  },
  {
    id: 'q.eng.adverbs-freq-alt-questions.7',
    topic_id: 'eng.adverbs-freq-alt-questions',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '连词成句：将下列打乱的词块按正确的语序排成一句含频度副词的选择疑问句，表达“你在周末通常踢足球还是打羽毛球？”：',
    items: [
      { id: 'c1', label: 'football or badminton' },
      { id: 'c2', label: 'on weekends?' },
      { id: 'c3', label: 'Do you' },
      { id: 'c4', label: 'usually play' },
    ],
    correct_order: ['c3', 'c4', 'c1', 'c2'],
    misconception_hint:
      '哪个词块有问号？哪两个项目用 or 连在一起？',
    solving_tip:
      '先找问句开头的 Do you，再找带问号的词块。',
    explanation:
      '①用 Do you（c3）开头，询问对方平时的习惯。\n②usually 放在实义动词 play 前面，接 usually play（c4）。\n③play 后说运动项目，接 football or badminton（c1）。\n④最后说时间 on weekends?（c2）。连起来是 Do you usually play football or badminton on weekends?',
    pitfall_summary:
      '别把 usually 放在 play 和球类名称之间。',
    core_understanding:
      '用 or 连接两个运动项目，前面相同的 play 只说一次。',
    extension_tip:
      '两样都打怎么回答？（答：Both! I play football on Saturday and badminton on Sunday.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'unique valid alternative-question word order: Do you (c3) + usually play (c4) + football or badminton (c1) + on weekends? (c2)',
    },
    verify: V,
  },
  {
    id: 'q.eng.adverbs-freq-alt-questions.8',
    topic_id: 'eng.adverbs-freq-alt-questions',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '频率提问词组与选择疑问句应答配对：请根据答语线索或问句结构，为左侧 4 组对话匹配唯一恰当的填空项（右侧含 1 个典型干扰项）：',
    left_items: [
      {
        id: 'l1',
        label: '— ______ do you tidy up your study desk? — Twice a week.',
      },
      {
        id: 'l2',
        label: '— ______ did you go to the City Science Museum last term? — Three times.',
      },
      {
        id: 'l3',
        label: '— ______ do you jump rope every afternoon? — For twenty minutes.',
      },
      {
        id: 'l4',
        label:
          '— Would you like cola↗ or sweet iced tea↘ with your meal? — ______, thanks. Warm water is fine for me.',
      },
    ],
    right_options: [
      { id: 'r1', label: 'How long' },
      { id: 'r2', label: 'No, I would not' },
      { id: 'r3', label: 'How often' },
      { id: 'r4', label: 'Neither' },
      { id: 'r5', label: 'How many times' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r5' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint:
      '找找 a week 和 for，想想它们分别告诉了你什么。',
    solving_tip:
      '把答语换成中文，看看说的是频率、次数、时长还是选择。',
    explanation:
      '①Twice a week 是每周两次，问多久整理一次书桌，用 How often（r3）。\n②Three times 只说去了三次，问去了几次，用 How many times（r5）。\n③For twenty minutes 说跳绳持续了二十分钟，问时长用 How long（r1）。\n④最后只想喝温水，两种饮料都不要，用 Neither（r4）。r2 的 No 是回答要不要，不是选哪种。',
    pitfall_summary:
      '两次和每周两次都有次数，但只有后者说了多久重复一次。',
    core_understanding:
      '答语说明的是哪一件事，问句就要问哪一件事。',
    extension_tip:
      '答 In fifteen minutes.，问还要多久用什么？（答：How soon。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'l1 (Twice a week = frequency) -> r3 How often; l2 (Three times = count) -> r5 How many times; l3 (For twenty minutes = duration) -> r1 How long; l4 (rejecting both options in A-or-B question) -> r4 Neither (r2 No... is distractor)',
    },
    verify: V,
  },
  {
    id: 'q.eng.adverbs-freq-alt-questions.9',
    topic_id: 'eng.adverbs-freq-alt-questions',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】小宇在编写七年级下册饮食与频度对话（表达“——你妹妹早餐通常吃面包还是饺子？——她从不吃面包，她总是吃饺子。”）时写下了以下 4 步推导，请找出他**最早出错**的一步并选出正确的修改方案：',
    steps: [
      {
        id: 's1',
        label:
          '第 1 步（确定问句助动词）：主语 your sister 是第三人称单数，句中有实义动词 eat，句首借用助动词 Does，后面动词用原形 eat。',
      },
      {
        id: 's2',
        label:
          '第 2 步（组成选择疑问句）：把频度副词 usually 放在实义动词 eat 前，并用 or 连接两种食物，写出 Does your sister usually eat bread↗ or dumplings↘ for breakfast?（按“前升后降”选择疑问句语调朗读）',
      },
      {
        id: 's3',
        label:
          '第 3 步（编写否定前项的答语）：先用 No 否定第一个选项 bread，再加频度副词 never，写出 No, she never eat bread; she always eats dumplings.',
      },
      {
        id: 's4',
        label:
          '第 4 步（检查后半分句）：后半句 always 放在实义动词 eats 之前，且三单主语 she 后面的动词加上了 -s。',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label:
          '把第 3 步改为：保留句首的 No，只把动词改成三单形式，写成 No, she never eats bread; she always eats dumplings.',
        misconception:
          '你改对了 eats，但还留着 No。问面包还是饺子，要直接说选哪样。',
      },
      {
        key: 'B',
        label:
          "把第 3 步改为：删掉句首的 No，借用否定助动词 doesn't 写成 She doesn't never eat bread; she always eats dumplings.",
        misconception:
          "你去掉了 No，却又加了 doesn't。never 已经表示“从不”，不必再否定一次。",
      },
      {
        key: 'C',
        label:
          '把第 3 步改为：删掉句首的 No，在 never 后把实义动词变为三单形式，写成 She never eats bread; she always eats dumplings.',
      },
      {
        key: 'D',
        label:
          '把第 3 步改为：删掉句首的 No，并把频度副词移到实义动词后面，写成 She eats never bread; she always eats dumplings.',
        misconception:
          '你可能把 eats 当成了 is 那样的动词。eats 表示动作，要写 never eats。',
      },
    ],
    correct_option: 'C',
    misconception_hint:
      '第 3 步的 No 回答了什么？she 后面的 eat 少了什么？',
    solving_tip:
      '把问句和答语分开检查，答语还要看 she 后面的动词。',
    explanation:
      '①第 1 步用 Does 问妹妹的习惯，第 2 步把 usually 放在 eat 前，用 or 连接两样食物，都对。\n②第 3 步先错了。问选哪样不能先答 No，she 后面的 eat 也要加 -s。\n③A 只改了动词，保留了 No。B 多加了 doesn\'t，D 把 never 放在了 eats 后。\n④C 两处都改对了，写成 She never eats bread.，所以选第 3 步和 C。',
    pitfall_summary:
      '删掉 No 后还要看动词。never 不会让 eats 变成 eat。',
    core_understanding:
      '选择疑问句要直接回答，陈述习惯时动词要和主语一致。',
    extension_tip:
      '只说“她通常吃饺子”呢？（答：She usually eats dumplings.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        's1-s2 valid; s3 is first faulty step (1. using "No" to answer an alternative question; 2. missing 3sg -s in "*she never eat"); C fixes both -> "She never eats bread..."',
    },
    verify: V,
  },

  // ===========================================================================
  // Topic 2: eng.it-that-subject-clauses (q.1 .. q.9)
  // Types used (7 distinct): choice (2), fill_blank (2), multi_choice (1),
  // true_false (1), step_order (1), match_pairs (1), error_spot (1)
  // ===========================================================================
  {
    id: 'q.eng.it-that-subject-clauses.1',
    topic_id: 'eng.it-that-subject-clauses',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '对比九年级上册 Unit 2 的两组同源句型，选择完全正确的一项填空：① ______ is wonderful ______ our school choir won first prize in the city competition. ② It is wonderful ______ us to sing together on the big stage.',
    options: [
      {
        key: 'A',
        label: 'It, that; for',
      },
      {
        key: 'B',
        label: 'That, that; for',
        misconception:
          '中文说“那太棒了”，容易想到 That。这里不是指某个东西，句首要用 It。',
      },
      {
        key: 'C',
        label: 'It, to; of',
        misconception:
          '你可能把两个句型弄反了。第①句接完整的句子，用 that。第②句说一起唱歌这件事，用 for us to sing。',
      },
      {
        key: 'D',
        label: 'It, whether; for',
        misconception:
          'whether 是“是否”，可合唱团已经获奖了。说出这件令人高兴的事，用 that。',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '比较 our school choir won 和 us to sing。',
    explanation:
      '①第①句评价的是合唱团得了一等奖这件事。句首用形式主语 It，不能像 B 那样用 That。\n②our school choir won... 有主语和谓语，用 that。C 的 to 后不能接这个句子，D 的 whether 表示“是否”，与已经获奖不符。\n③第\n②句说一起唱歌很美好，不是夸我们人好，所以用 for us，不用 C 的 of。\n④依次填 It、that、for，选 A。',
    pitfall_summary:
      '别把中文的“那真好”直接翻成 That is wonderful that...。',
    core_understanding:
      '说一件事可以用 that 加完整的句子，也可以用 for sb to do。',
    extension_tip:
      '把 wonderful 换成 clear，说“很明显我们赢了”呢？（答：It is clear that we won.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'formal subject must be "It" (never *That); followed by complete factual clause "our school choir won..." -> "that"; followed by sb + to-infinitive with task-evaluating adj "wonderful" -> "for"',
    },
    verify: V,
  },
  {
    id: 'q.eng.it-that-subject-clauses.2',
    topic_id: 'eng.it-that-subject-clauses',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '参照教材“It is + adj. + that...”形式主语句型，结合括号内的形容词改写句子（填入四个英文单词）：The young engineer solved the difficult problem in three days. (inspiring) → ______ ______ ______ ______ the young engineer solved the difficult problem in three days.',
    accepted_answers: ['It is inspiring that'],
    case_sensitive: false,
    placeholder: '输入四个英文单词，如 It is clear that',
    misconception_hint:
      '后面已有谁做了什么，前面用 to 还是 that？',
    solving_tip:
      '找出要评价的整件事，再用 inspiring 说出感受。',
    explanation:
      '①年轻工程师三天解决了难题，令人鼓舞的是这件事。\n②先用 It 作形式主语。现在评价这件事，写 It is inspiring。\n③后面 the young engineer solved... 是完整的句子，用 that 引出。\n④合起来是 It is inspiring that the young engineer solved the difficult problem in three days. 填 It is inspiring that。',
    pitfall_summary:
      '事情发生在过去，不等于现在作评价也要用过去时。',
    core_understanding:
      'It is inspiring that... 表示“……这件事令人鼓舞”。',
    extension_tip:
      '换成“令人惊讶”呢？（答：It is surprising that...。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'PEP 9A U2 p.15 sentence transformation: statement + (inspiring) -> "It is inspiring that" + full declarative clause',
    },
    verify: V,
  },
  {
    id: 'q.eng.it-that-subject-clauses.3',
    topic_id: 'eng.it-that-subject-clauses',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '选择引导词、语序和时态都正确的一项补全句子：It is still uncertain ______ to Shanghai by high-speed train next Monday.',
    options: [
      {
        key: 'A',
        label: 'that the robotics team will travel',
        misconception:
          '你可能记住了 It is...that...，却漏看 uncertain。还没确定是否去，要用 whether。',
      },
      {
        key: 'B',
        label: 'whether will the robotics team travel',
        misconception:
          '你选对了 whether，却照着问句把 will 提到了前面。从句要先说 the robotics team。',
      },
      {
        key: 'C',
        label: 'whether the robotics team traveled',
        misconception:
          '语序没问题，但 next Monday 是下周一。traveled 说过去，这里要写 will travel。',
      },
      {
        key: 'D',
        label: 'whether the robotics team will travel',
      },
    ],
    correct_option: 'D',
    solving_tip:
      '看 uncertain 和 next Monday，再检查 will 的位置。',
    explanation:
      '①uncertain 表示还不确定，要问的是“是否去”。A 用 that 陈述事实，意思不对。\n②虽然有疑问，从句里也要先说 the robotics team，再说 will travel。B 把 will 提前了。\n③next Monday 是下周一，C 的 traveled 却说过去。\n④D 用 whether the robotics team will travel，选 D。',
    pitfall_summary:
      '别把直接提问的 Will the team...? 原样放进从句。',
    core_understanding:
      'whether 引出“是否”时，从句仍按陈述句的顺序写。',
    extension_tip:
      '改成“很明显会去”呢？（答：It is clear that the robotics team will travel...。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'uncertain predicative requires "whether" (not that); noun subject clause requires declarative order (the robotics team will travel, not *will the... travel) and future tense with "next Monday" (not past simple "traveled")',
    },
    verify: V,
  },
  {
    id: 'q.eng.it-that-subject-clauses.4',
    topic_id: 'eng.it-that-subject-clauses',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '下列含有形式主语 It 引导主语从句的句子中，语法结构与时态用法**完全正确**的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label:
          'This is a great pity that Leo missed the final basketball game because of a heavy cold.',
        misconception:
          '“这真遗憾”容易让人想用 This。要接后面那件事，开头写 It is a great pity that...。',
      },
      {
        key: 'B',
        label:
          'It is reported that three new community libraries will open in our district this autumn.',
      },
      {
        key: 'C',
        label:
          'You practiced aloud every morning, so it is no wonder that your spoken English has improved so much.',
      },
      {
        key: 'D',
        label:
          'Even 300 years ago, it was clear to astronomers that the earth moves around the sun.',
      },
    ],
    correct_options: ['B', 'C', 'D'],
    misconception_hint:
      '哪句把“这”直译成了 This？哪句说的是自然规律？',
    solving_tip:
      '看句首是不是形式主语 It，再看从句说的是哪一段时间。',
    explanation:
      '①A 想说“真遗憾”，但照着中文用了 This。这里应写 It is a great pity that...。\n②B 的 It is reported that... 是“据报道”，will open 说今年秋天将开馆，合适。\n③C 每天练习，难怪口语已经进步了。no wonder that 和 has improved 都合适。\n④D 说地球绕太阳转，是自然规律。主句用了 was，从句仍可用 moves。选 B、C、D。',
    pitfall_summary:
      '主句是过去时，也别把说明自然规律的 moves 改成 moved。',
    core_understanding:
      '从句用什么时态，还要看它说的是一次事件还是自然规律。',
    extension_tip:
      '“据说这里以前有个公园”怎么说？（答：It is said that there used to be a park here.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'A invalid (*This instead of formal subject It); B valid (It is reported that...); C valid (it is no wonder that...); D valid (past main clause It was clear + eternal scientific truth in present simple moves)',
    },
    verify: V,
  },
  {
    id: 'q.eng.it-that-subject-clauses.5',
    topic_id: 'eng.it-that-subject-clauses',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '运用“It is + 过去分词 + that 从句”被动报道结构完成同义句转换（填入四个英文单词）：People say that tea was first discovered by Shen Nong thousands of years ago. = ______ ______ ______ ______ tea was first discovered by Shen Nong thousands of years ago.',
    accepted_answers: ['It is said that'],
    case_sensitive: false,
    placeholder: '输入四个英文单词，如 It is known that',
    misconception_hint:
      '要改的是 People say，还是 tea was first discovered？',
    solving_tip:
      '先把“人们说”换成“据说”，后面的内容不动。',
    explanation:
      '①People say that... 没说具体是谁说的，可以换成 It 开头的被动句。\n②say 用一般现在时，和 It 搭配写 is said。said 是 say 的过去分词。\n③后面是茶被发现的完整故事，保留 that。\n④“据说茶是几千年前由神农首次发现的”，开头填 It is said that。',
    pitfall_summary:
      '几千年前说的是发现茶的时间，不是人们这样说的时间。',
    core_understanding:
      'People say that... 和 It is said that... 都能表示“据说”。',
    extension_tip:
      '把 say 换成 believe 呢？（答：It is believed that...。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'active reporting "People say that..." transforms into passive formal-subject reporting "It is said that..." (present simple passive + conjunction that)',
    },
    verify: V,
  },
  {
    id: 'q.eng.it-that-subject-clauses.6',
    topic_id: 'eng.it-that-subject-clauses',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】判断下面这句话的语法是否正确：“It is a well-known fact that giant pandas mainly live on fresh bamboo.”',
    correct_boolean: true,
    misconception_hint:
      'fact 后面是不是一句完整的话？',
    solving_tip:
      '先找 a well-known fact 指的是什么事实。',
    explanation:
      '①It is a well-known fact 是说“这是一个众所周知的事实”。It 先占住主语的位置。\n②大熊猫主要吃新鲜竹子，这件事用完整的句子来讲，由 that 引出。\n③说一般习性用一般现在时。giant pandas 是复数，后面用 live。\n④句型和动词都合适，判断为正确。',
    pitfall_summary:
      '别以为 It is 后只能接形容词，a well-known fact 也能放在这里。',
    core_understanding:
      'It is 后面可以用名词短语评价 that 引出的事。',
    extension_tip:
      '把 giant pandas 换成 a giant panda 呢？（答：live 改成 lives。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'grammatical noun-predicative formal-subject clause: It (formal subject) + is a well-known fact + that + complete present-simple factual clause -> true',
    },
    verify: V,
  },
  {
    id: 'q.eng.it-that-subject-clauses.7',
    topic_id: 'eng.it-that-subject-clauses',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '连词成句：将下列打乱的词块按“形式主语 It + 名词表语 + that 主语从句”的正确语序排列，表达“真遗憾昨天因为大雨我们没能去参观植物园”：',
    items: [
      { id: 'c1', label: "we couldn't visit the botanical garden" },
      { id: 'c2', label: 'because of the heavy rain yesterday.' },
      { id: 'c3', label: 'that' },
      { id: 'c4', label: 'It was a pity' },
    ],
    correct_order: ['c4', 'c3', 'c1', 'c2'],
    misconception_hint:
      '哪个词块说的是原因？它后面带什么标点？',
    solving_tip:
      '先找表示“真遗憾”的词块，再看遗憾的是什么事。',
    explanation:
      '①说昨天的事，先放 It was a pity（c4）。\n②用 that（c3）引出什么事让人遗憾。\n③先说我们没能参观植物园，接 we couldn\'t visit the botanical garden（c1）。\n④最后补充原因和时间 because of the heavy rain yesterday.（c2）。顺序是 c4、c3、c1、c2。',
    pitfall_summary:
      '别把 couldn\'t 提到 we 前面，这里不是在问问题。',
    core_understanding:
      'It was a pity that... 之后按陈述句的顺序说出遗憾的事。',
    extension_tip:
      '改成“真遗憾我们输了”呢？（答：It was a pity that we lost.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'unique valid formal-subject clause order: It was a pity (c4) + that (c3) + we couldn\'t visit the botanical garden (c1) + because of the heavy rain yesterday. (c2)',
    },
    verify: V,
  },
  {
    id: 'q.eng.it-that-subject-clauses.8',
    topic_id: 'eng.it-that-subject-clauses',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '九年级 It 形式主语句型全景辨析配对：请根据每句的表语含义与后半句语法结构，为左侧 4 个句子匹配唯一正确的填空项（右侧含 1 个典型干扰项）：',
    left_items: [
      {
        id: 'l1',
        label: 'It is obvious ______ regular sleep helps teenagers stay focused in class.',
      },
      {
        id: 'l2',
        label: 'It is important for every citizen ______ wild animals and wetland forests.',
      },
      {
        id: 'l3',
        label: 'It is still a question ______ the outdoor sports meeting will be held on Friday.',
      },
      {
        id: 'l4',
        label:
          'It is widely ______ that the ancient stone bridge was built over six hundred years ago.',
      },
    ],
    right_options: [
      { id: 'r1', label: 'whether' },
      { id: 'r2', label: 'what' },
      { id: 'r3', label: 'that' },
      { id: 'r4', label: 'believed' },
      { id: 'r5', label: 'to protect' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r5' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint:
      '哪句话还没有确定的答案？哪句话已经有 for 加人？',
    solving_tip:
      '先看空后有没有完整的句子，再读空前的意思。',
    explanation:
      '①obvious 说明事情很明显。regular sleep helps... 不缺主语或宾语，用 that（r3），不用 what（r2）。\n②第 2 句说每个公民都应该保护野生动物和湿地森林，for every citizen 后接 to protect（r5）。\n③still a question 表示还不知道运动会周五是否举行，配 whether（r1）。\n④人们普遍相信某件事，用 It is widely believed that...，配过去分词 believed（r4）。',
    pitfall_summary:
      '别一看到 It is 就填 that。先看看是否在问“是否”。',
    core_understanding:
      '说事实用 that，说是否用 whether，for sb 后可以接 to do。',
    extension_tip:
      '把 obvious 换成 uncertain，引导词怎么变？（答：that 改成 whether。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'l1 (obvious + complete clause) -> r3 that; l2 (important for sb + infinitive) -> r5 to protect; l3 (still a question + uncertainty clause) -> r1 whether; l4 (It is widely ___ that...) -> r4 believed (r2 what is distractor)',
    },
    verify: V,
  },
  {
    id: 'q.eng.it-that-subject-clauses.9',
    topic_id: 'eng.it-that-subject-clauses',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】小陈在用九年级形式主语主语从句翻译“真令人惊叹，这位十岁的小女孩竟然自己修好了那台坏收音机”时写下了以下 4 步推导，请找出他**最早出错**的一步并选出正确的修改方案：',
    steps: [
      {
        id: 's1',
        label:
          '第 1 步（选定全句时态）：修好收音机是已经发生的过去具体事件，主句与从句均围绕过去语境使用一般过去时。',
      },
      {
        id: 's2',
        label:
          '第 2 步（搭建形式主语主句）：将“真令人惊叹”放在句首，用指示代词充当形式主语占位，写出 That was amazing...。',
      },
      {
        id: 's3',
        label:
          '第 3 步（选定从句引导词）：因为“小女孩修好收音机”是确定发生的事实且从句成分齐全，选用连词 that 引导后置的主语从句。',
      },
      {
        id: 's4',
        label:
          '第 4 步（写出陈述语序从句）：按“主语 + 谓语 + 宾语”陈述语序写出 the ten-year-old girl repaired the broken radio by herself.。',
      },
    ],
    error_step_id: 's2',
    correction_options: [
      {
        key: 'A',
        label: '把第 2 步改为：换用近指代词 This 充当形式主语，写成 This was amazing...。',
        misconception:
          '把“那”换成“这”也不行。This 和 That 都是指东西的，这里先用 It 占位。',
      },
      {
        key: 'B',
        label: '把第 2 步改为：必须使用唯一合法的形式主语代词 It 占位，写成 It was amazing...。',
      },
      {
        key: 'C',
        label:
          '把第 2 步改为：换用 It 作主语，但把形容词改成 -ed 形式，写成 It was amazed...。',
        misconception:
          '女孩修好收音机这件事令人惊叹，用 amazing。amazed 说的是人感到惊叹。',
      },
      {
        key: 'D',
        label:
          '把第 2、3 步合并改为：It was amazing for the ten-year-old girl that repaired the broken radio by herself.',
        misconception:
          '你可能想把两种句型合在一起。写了 for the girl，后面就用 to repair。用 that 就要写 that the girl repaired。',
      },
    ],
    correct_option: 'B',
    misconception_hint:
      '句首在指某个东西，还是给后面的事情占位？',
    solving_tip:
      '从第 1 步开始看，先查时态，再查句首的代词。',
    explanation:
      '①修收音机和当时感到惊叹都是过去的事，第 1 步用过去时没错。\n②第 2 步把“那真令人惊叹”直译成 That was amazing。这里要用形式主语 It。\n③第 3、4 步用 that 接陈述句是对的。A 的 This 也不能占位，C 的 amazed 说人感到惊叹，D 把 for sb 和 that 从句混用了。\n④第 2 步最先出错。B 改成 It was amazing that the ten-year-old girl repaired the broken radio by herself.，选 B。',
    pitfall_summary:
      '别把“令人惊叹”和“感到惊叹”弄反，前者用 amazing。',
    core_understanding:
      'It was amazing that... 评价的是后面那件事。',
    extension_tip:
      '要说女孩感到惊讶呢？（答：The girl was amazed.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        's1 valid; s2 is first error (using demonstrative "*That" instead of formal subject "It" before a postposed that-clause); B correctly replaces it with "It was amazing..."',
    },
    verify: V,
  },

  // ===========================================================================
  // Topic 3: eng.sentence-types-synthesis (q.1 .. q.9)
  // Types used (7 distinct): choice (2), fill_blank (2), multi_choice (1),
  // true_false (1), step_order (1), match_pairs (1), error_spot (1)
  // ===========================================================================
  {
    id: 'q.eng.sentence-types-synthesis.1',
    topic_id: 'eng.sentence-types-synthesis',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '按照英语句法结构（简单句、并列句、复合句）对下列三句话依次分类，完全正确的一项是：① My parents and I swept the floor and hung red lanterns before the Spring Festival. ② Hurry up, or we will miss the opening show of the lantern fair. ③ There is a famous folk story about a brave hero called Houyi.',
    options: [
      {
        key: 'A',
        label: '并列句；并列句；复合句',
        misconception:
          '第①句两个 and 只连接人和动作。第③句的 called Houyi 只说英雄的名字。这两句都是简单句。',
      },
      {
        key: 'B',
        label: '简单句；复合句；简单句',
        misconception:
          '你可能把“否则”理解成“如果不”。意思相近，但这里用 or 连接两个能独立成句的部分，是并列句。',
      },
      {
        key: 'C',
        label: '简单句；并列句；简单句',
      },
      {
        key: 'D',
        label: '并列句；复合句；复合句',
        misconception:
          '别只数动词和连词。第①句的动作共用主语，第②句的 or 连了两句话，第③句的 called Houyi 只补充说明名字。',
      },
    ],
    correct_option: 'C',
    solving_tip:
      '看 and 和 or 连的是词、动作还是两句话。',
    explanation:
      '①第一句里，父母和我一起扫地、挂灯笼。两个动作共用主语，是简单句，A、D 把它当成并列句了。\n②第二句的 Hurry up 本身就是一句命令。or 表示“否则”，连接两句话，是并列句，不是 B、D 说的复合句。\n③第三句的 called Houyi 只说明英雄的名字，不是从句，所以也是简单句。\n④依次是简单句、并列句、简单句，选 C。',
    pitfall_summary:
      '祈使句没写出 you，也能独立成句。',
    core_understanding:
      '判断句子类型，要看各部分的关系，不能只数动词。',
    extension_tip:
      '把 called Houyi 换成 who was called Houyi 呢？（答：多了定语从句，变成复合句。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '1: compound subject + compound predicate = 1 clause framework (simple); 2: imperative + coordinating conjunction "or" + independent clause (compound); 3: There is... + past participle phrase "called Houyi" (simple)',
    },
    verify: V,
  },
  {
    id: 'q.eng.sentence-types-synthesis.2',
    topic_id: 'eng.sentence-types-synthesis',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '将下面的“祈使句 + or + 将来时”并列句改写为同义的 If 条件状语复合句（填入三个英文单词，否定助动词用缩写形式）：Wear a warm coat, or you will catch a cold in the night wind. = ______ ______ ______ wear a warm coat, you will catch a cold in the night wind.',
    accepted_answers: ["If you don't"],
    case_sensitive: false,
    placeholder: "输入三个英文单词，如 If you don't",
    misconception_hint:
      '想想穿外套和不穿外套，哪种情况更容易感冒？',
    solving_tip:
      '把“穿上外套，否则……”换成“如果不穿外套……”。',
    explanation:
      '①or 是“否则”。感冒是不听建议的结果。\n②换成条件句，就是“如果你不穿暖和的外套，你就会感冒”。命令的对象是 you。\n③主句用 will catch，If 从句用一般现在时。you 后否定 wear 要用 don\'t。\n④写成 If you don\'t wear a warm coat, you will catch a cold in the night wind. 填 If you don\'t。',
    pitfall_summary:
      '漏了 don\'t 就变成穿上外套会感冒，意思反了。',
    core_understanding:
      '“照做，否则……”可以换成“如果不照做，就……”。',
    extension_tip:
      '把 If you don\'t 换成两个词呢？（答：Unless you。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'compound "Imperative, or + you will..." transforms to negative conditional complex sentence "If you don\'t + base verb, you will..." (present simple in if-clause)',
    },
    verify: V,
  },
  {
    id: 'q.eng.sentence-types-synthesis.3',
    topic_id: 'eng.sentence-types-synthesis',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '在英语书面表达中，分句之间的连接必须严格遵守连词与标点规则。下列四个句子中，句法结构**完全正确**的一项是：',
    options: [
      {
        key: 'A',
        label:
          'The sweet zongzi smelled really good, so every guest at the table asked for a second one.',
      },
      {
        key: 'B',
        label:
          'Although the Mid-Autumn moon hid behind thin clouds, but we still enjoyed sharing mooncakes in the yard.',
        misconception:
          '中文常把“虽然”和“但是”一起说。英语这句有了 Although，就不用 but。',
      },
      {
        key: 'C',
        label:
          "The folk museum closed at five o'clock, we had to visit the paper-cutting show the next morning.",
        misconception:
          '读到逗号可以停顿，但它不能单独连两句完整的话。这里可以在逗号后加 so。',
      },
      {
        key: 'D',
        label:
          'Chinese clay art requires great patience, however, many students in our club have fallen in love with it.',
        misconception:
          'however 和 but 都能译成“但是”，用法却不同。however 是副词，这里要把前面的逗号改成分号或句号。',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '把每句话从逗号处分开，看看两边是怎么连起来的。',
    explanation:
      '①A 前面说粽子香，后面说客人又要了一个。用 so 引出结果，合适。\n②B 像中文“虽然……但是……”那样用了两个连词。已有 Although，就删去 but。\n③C 两边都能独立成句，只有逗号不够，可以加 so。\n④D 的 however 虽然也译成“然而”，却是副词，前面可改用分号。所以选 A。',
    pitfall_summary:
      '别只看 however 和 but 的中文意思，还要看前面的标点。',
    core_understanding:
      '两个独立的句子可以用逗号加并列连词连接，不能只用逗号。',
    extension_tip:
      'D 保留逗号，怎样换词？（答：把 , however, 换成 , but。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'A valid compound sentence joined by ", so"; B invalid (*Although...but double conjunction); C invalid (comma splice with 0 conjunctions); D invalid (conjunctive adverb "however" used as comma splice)',
    },
    verify: V,
  },
  {
    id: 'q.eng.sentence-types-synthesis.4',
    topic_id: 'eng.sentence-types-synthesis',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '真实英语语篇中常有省略了引导词或后置了从句的句子。下列四个句子中，属于**主从复合句（Complex sentence）**的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label:
          'During the Double Ninth Festival, people often climb hills and visit elders they respect and love.',
      },
      {
        key: 'B',
        label:
          'Both the local hosts and the foreign guests made dumplings and sang folk songs on New Year\'s Eve.',
        misconception:
          '两组人一起做了两件事，看起来很长，却没有从句。made 和 sang 共用主语。',
      },
      {
        key: 'C',
        label:
          'I believe the dragon boat race on the river tomorrow will attract thousands of cheering visitors.',
      },
      {
        key: 'D',
        label:
          'It is widely believed that pasting red couplets on doors brings good fortune to the family.',
      },
    ],
    correct_options: ['A', 'C', 'D'],
    misconception_hint:
      '哪句话说明了长辈是哪些人？哪句话说明相信什么？',
    solving_tip:
      '试着在动词或名词后补回省去的 that。',
    explanation:
      '①A 的 they respect and love 说明是哪群长辈，是省了关系代词的定语从句。\n②B 有两组人、两个动作，却共用一组主谓，没有从句。\n③C 的 believe 后说相信什么，是省了 that 的宾语从句。\n④D 的 It 是形式主语，that 后面是主语从句。选 A、C、D。',
    pitfall_summary:
      '有 and 不一定是并列句，没有 that 也可能有从句。',
    core_understanding:
      '一句话里的某一部分本身有主语和谓语，又给另一部分作说明，就要留意是不是从句。',
    extension_tip:
      '给 C 补回 that，放哪儿？（答：放在 believe 后面。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'A complex (omitted relative pronoun "[that/whom] they respect and love"); B simple (compound subject + compound predicate); C complex (omitted "[that]" object clause after believe); D complex (formal subject It + that subject clause)',
    },
    verify: V,
  },
  {
    id: 'q.eng.sentence-types-synthesis.5',
    topic_id: 'eng.sentence-types-synthesis',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '根据前后分句的顺承条件与结果关系，在逗号后填入唯一恰当的并列连词（从 and / but / or / so 中选一词填入）：Follow the recipe step by step, ______ you will make delicious sweet dumplings on your first try.',
    accepted_answers: ['and'],
    case_sensitive: false,
    placeholder: '输入一个并列连词',
    misconception_hint:
      '后半句说的是听从建议的结果吗？',
    solving_tip:
      '看做出美味汤圆是照着食谱做的结果，还是不照做的结果。',
    explanation:
      '①Follow the recipe step by step 是让人照着食谱一步步做。\n②后面是说照做就能成功，不是说不照做会怎样，所以不用 or。\n③这里没有转折，不用 but。前面是命令，不是在陈述原因，表示“这样就会”用 and，不用 so。\n④填 and，意思是“照着食谱一步步做，第一次就能做出美味的汤圆”。',
    pitfall_summary:
      '中文里有“就”，不一定填 so。看看前面是不是祈使句。',
    core_understanding:
      '祈使句后用 and，可以引出照做的结果。',
    extension_tip:
      '如果改成“不然你就会失败”呢？（答：用 or you will fail。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'fixed compound pattern "Imperative, and + subject + will..." for positive consequent outcome (contrasted with "or" for negative warning)',
    },
    verify: V,
  },
  {
    id: 'q.eng.sentence-types-synthesis.6',
    topic_id: 'eng.sentence-types-synthesis',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】判断下面这项语法结构分析是否正确：“句子‘The performers wore colorful costumes and danced happily in the parade.’中含有两个过去式谓语动词 wore 和 danced 以及连词 and，因此它是一个并列句（Compound sentence）。”',
    correct_boolean: false,
    misconception_hint:
      'and 后面有没有另一个主语？',
    solving_tip:
      '先找出穿衣服和跳舞的分别是谁，看看主语有没有变。',
    explanation:
      '①wore 和 danced 的主语都是 The performers。穿着彩衣和欢快起舞的是同一群表演者。\n②and 只连了两个动作。要是后面另写 and they danced...，才是连接两句独立的话。\n③原句是有并列谓语的简单句，说它是并列句是错误的。',
    pitfall_summary:
      '看到两个过去式就数成两句话，容易漏看它们共用主语。',
    core_understanding:
      '并列谓语是一个主语有几个动作，并列句则有能各自独立的分句。',
    extension_tip:
      '给 danced 补一个主语，句子类型怎么变？（答：写成 and they danced... 后就是并列句。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'one shared subject ("The performers") with a compound predicate ("wore... and danced...") forms only one clause framework -> Simple sentence, NOT a Compound sentence -> false',
    },
    verify: V,
  },
  {
    id: 'q.eng.sentence-types-synthesis.7',
    topic_id: 'eng.sentence-types-synthesis',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '连词成句：将下列打乱的词块排成一句结构规范的主从复合句（注意避免双连词错误），表达“尽管制作花灯花费了不少时间，全家人还是非常享受一起动手制作的过程”：',
    items: [
      { id: 'c1', label: 'the whole family' },
      { id: 'c2', label: 'making lanterns together.' },
      { id: 'c3', label: 'Although it took a lot of time,' },
      { id: 'c4', label: 'really enjoyed' },
    ],
    correct_order: ['c3', 'c1', 'c4', 'c2'],
    misconception_hint:
      'enjoy 后面该接 making 还是 to make？',
    solving_tip:
      '找出“尽管”引出的部分，再看全家人喜欢做什么。',
    explanation:
      '①Although it took a lot of time,（c3）表示“尽管花了不少时间”，放在开头。\n②已经用了 Although，不加 but，直接接主语 the whole family（c1）。\n③再说全家人很喜欢，接 really enjoyed（c4）。\n④enjoy 后用动名词，最后接 making lanterns together.（c2）。顺序是 c3、c1、c4、c2。',
    pitfall_summary:
      '汉语里常把“尽管”和“但是”一起说，英语这里用 Although 就够了。',
    core_understanding:
      'Although 引出让步状语从句，后面直接接主句。',
    extension_tip:
      '去掉 Although，可以在主句前补什么？（答：but。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'unique valid complex sentence order: Although it took a lot of time, (c3) + the whole family (c1) + really enjoyed (c4) + making lanterns together. (c2)',
    },
    verify: V,
  },
  {
    id: 'q.eng.sentence-types-synthesis.8',
    topic_id: 'eng.sentence-types-synthesis',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '语篇句子结构与病句全面诊断配对：请拆解左侧 4 个句子的主谓套数与连接方式，为每句匹配唯一准确的语法判定结论（右侧含 1 个概念错误干扰项）：',
    left_items: [
      {
        id: 'l1',
        label: 'Villagers hang mugwort leaves on doors and wear scented bags made by hand.',
      },
      {
        id: 'l2',
        label:
          'The dragon boat drum beat faster, and the rowers pulled their paddles with all their strength.',
      },
      {
        id: 'l3',
        label: 'Grandma hopes the dishes she cooked today will remind everyone of sweet memories.',
      },
      {
        id: 'l4',
        label:
          'Because the paper lantern was thin, so Leo held it carefully, however, the wind blew it out.',
      },
    ],
    right_options: [
      {
        id: 'r1',
        label: '主从复合句（同时嵌套省略 that 的宾语从句与省略关系代词的定语从句）',
      },
      {
        id: 'r2',
        label: '主从复合句（由并列连词 and 或连接副词 however 引导从属状语从句）',
      },
      {
        id: 'r3',
        label: '简单句（共用唯一主语，含并列谓语动词与过去分词短语后置定语）',
      },
      {
        id: 'r4',
        label: '结构病句（同时存在 because...so 双连词叠用与 however 逗号粘连）',
      },
      {
        id: 'r5',
        label: '并列句（由并列连词连接两个各自具备独立主谓结构的平等分句）',
      },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r5' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint:
      '找找哪句话里既说了奶奶希望什么，又说了是哪几道菜。',
    solving_tip:
      '先找每个动作的主语，再看两句话之间有没有少用或多用连词。',
    explanation:
      '①Villagers 既 hang 又 wear，made by hand 只说明袋子是手工做的。这是简单句，配 r3。\n②鼓响了，划船的人划起桨来。and 连了两个独立分句，是并列句，配 r5。\n③hopes 后是宾语从句，the dishes 后还有定语从句。两个从句都省了连接词，配 r1。\n④最后一句既用了 Because 又用了 so，还误把 however 当成连词，配 r4。r2 没分清副词和连词。',
    pitfall_summary:
      '别把 made by hand 当成一个句子。先问它有没有自己的主语和谓语。',
    core_understanding:
      '要分清句子结构，既要看写出来的连接词，也要注意省掉的连接词。',
    extension_tip:
      '如何给 Grandma hopes 后面的从句补上连接词？（答：在 hopes 后加 that。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'l1 (1 subject + compound predicate + participle modifier) -> r3 simple; l2 (clause 1 + ", and" + clause 2) -> r5 compound; l3 (omitted-that object clause + omitted-that relative clause) -> r1 complex; l4 (*Because...so + *, however, comma splice) -> r4 ungrammatical (r2 is distractor)',
    },
    verify: V,
  },
  {
    id: 'q.eng.sentence-types-synthesis.9',
    topic_id: 'eng.sentence-types-synthesis',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】小航在写九年级英语传统节日习俗短文时，分 4 步将“因为灯会上的灯谜既有趣又有教育意义，所以许多游客停下来猜谜；然而有些谜语很难解开”组合成英文长句，请找出他**最早出现句法结构错误**的一步并选出正确的修改方案：',
    steps: [
      {
        id: 's1',
        label:
          '第 1 步（构建原因状语从句）：选用从属连词 Because 引导原因分句，写出 Because the lantern riddles at the fair were both fun and educational,。',
      },
      {
        id: 's2',
        label:
          '第 2 步（衔接主句结果分句）：顺着中文“因为……所以……”的习惯，在主句开头加上并列连词 so，写出 so many visitors stopped to guess them。',
      },
      {
        id: 's3',
        label:
          '第 3 步（规范连接副词转折）：在第二个独立意思前改用分号加连接副词 however 和逗号，写出 ; however, some of the riddles were quite hard to solve.。',
      },
      {
        id: 's4',
        label:
          '第 4 步（统合全文过去时态）：全文记叙去年元宵节逛灯会的经历，各分句谓语动词 were、stopped、were 统一采用一般过去时。',
      },
    ],
    error_step_id: 's2',
    correction_options: [
      {
        key: 'A',
        label:
          '把第 2 步改为：只删去第 1 步末尾的逗号，直接连写 so many visitors stopped to guess them 就不会冲突。',
        misconception:
          '你可能以为删掉逗号就能保留 so。问题在于同一个因果关系已经用 Because 说过了。',
      },
      {
        key: 'B',
        label:
          '把第 2 步改为：把并列连词 so 换成副词 therefore，写成 Because..., therefore many visitors stopped to guess them。',
        misconception:
          'therefore 也表示“因此”。前面有 Because，后面直接说游客做了什么就够了。',
      },
      {
        key: 'C',
        label:
          '保留第 2 步的 so 不变，在它前面再加一个 and 写成 and so many visitors stopped to guess them。',
        misconception:
          '加上 and 仍然保留了 so。前面用 Because 说明原因，后面直接写 many visitors stopped... 就行。',
      },
      {
        key: 'D',
        label:
          '把第 2 步改为：直接删去多余的并列连词 so，保留独立主句 many visitors stopped to guess them（或删去第 1 步的 Because 只保留第 2 步的 so 改写为并列句）。',
      },
    ],
    correct_option: 'D',
    misconception_hint:
      '第 1 步已经说明原因，第 2 步还需要 so 吗？',
    solving_tip:
      '按顺序读，看看 Because 后面是否又用了表示结果的连词。',
    explanation:
      '①第 1 步用 Because 说明原因，both...and... 连着两个特点，没错。\n②第 2 步照着中文“因为……所以……”又加了 so。这里直接说游客停下猜谜就行。\n③第 3 步在 however 前用分号，第 4 步用过去时，都对。A 只删逗号，C 加 and，都还留着 so。B 换成 therefore 仍重复强调结果。\n④第 2 步最先出错。D 删去 so，或者删去 Because 只留 so，选 D。',
    pitfall_summary:
      '只改标点不能解决 Because 和 so 重复的问题。',
    core_understanding:
      '同一对因果关系，可以用 because 说原因，或用 so 说结果。',
    extension_tip:
      '后半句想用 but 连接，怎么改？（答：把 ; however, 换成 , but。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        's1 valid; s2 is first error (double conjunction "*Because..., so..."); s3 valid (semicolon "; however," properly joins independent clause); D fixes s2 by removing redundant "so"',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'english-mid79-freq-sent-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
