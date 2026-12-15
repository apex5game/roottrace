import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 课程扩充教研组（双人核验）',
  date: '2026-12-08',
};

const TOPICS: Topic[] = [
  {
    id: 'eng.formal-it-structures',
    subject: 'english',
    name: 'It 作形式主语和形式宾语（It is … to do / find it … to do）',
    grade: 9,
    stage: '初中',
    module: 'eng_clauses',
    standard:
      '掌握形式主语 It is/was + adj. + of/for sb + to do sth 中介词 of 与 for 的本质判据及其他高频形式主语模型，熟练运用 find/think/make/feel/consider + it + adj./n. + to do sth 形式宾语结构',
    curriculum_ref:
      "英语课标（2022）三级语法；人教版（2024）九年级上册 Unit 2《Inspiring People》语法：It is / was … (of / for sb.) to do / It is / was … that …",
    mastery:
      '能用“sb is adj.”还原法快速判断形式主语中的 of sb（评价人品性格）与 for sb（评价事情客观性质），牢记 It\'s no use/good doing 特例，并在 find/think/make/feel/consider 后准确写出“it + 形容词/名词 + to do”而不漏写 it 或误用 that/副词',
    study_guide: {
      concept_plain:
        "“学英语很有趣”可以说 It is fun to learn English. 真正有趣的是学英语这件事，It 只是先占住主语的位置，叫形式主语。换成 I find it fun to learn English.，it 放在 find 后面，叫形式宾语。两句话都把较长的 to learn English 放到了最后。",
      core_rules: [
        '形容词说人怎么样，用 of，比如 It is kind of you to help. 说事情怎么样，用 for，比如 It is easy for you to help.',
        '说“轮到某人做”用 It\'s one\'s turn to do，表示花多少时间用 It takes sb some time to do。说“做了没用”常用 It\'s no use doing。说“据报道”用 It is reported that...。',
        'find、think、make、feel、consider 后面可以用 it 作形式宾语。比如 We think it important to read. 里，it 先占位，真正的宾语是 to read。',
        'it 后面说明这件事怎么样的词叫宾语补足语，可以是形容词或名词。比如 make it easy to read 说的是读起来容易，用 easy，不用 easily。',
      ],
      steps: [
        '先看 it 在句首还是在 find、make 等动词后面。再找出句末真正的主语或宾语。',
        '试着说“某人很……”，看看意思变没变。说某人有礼貌用 polite of，说做某事很重要用 important for。',
        '看后面该用什么形式。a good idea 后接 to do，no use 后常接 doing，It is said 后可用 that 接一句完整的话。',
        '检查 find、make 等动词后有没有漏掉 it。再看说明事情怎么样的形容词有没有错写成副词。',
      ],
      pitfall:
        '说人粗心用 careless of，别把它当成说事情难易的 for。说“让事情变容易”要写 make it easy，不能漏掉 it，也不能把 easy 写成 easily。',
      parent_tip:
        "请孩子填空：It's kind ___ you to help. / It's necessary ___ you to rest. 能说出“夸人好心用 of，说休息有必要用 for”，就分清了。再请孩子给 I find hard to remember new words. 补一个词，看看能不能在 find 后加 it。",
      worked_example: {
        problem:
          '按要求完成填空（每空一词）：① It was very polite ______ the little boy to give his seat to the elderly passenger, and it is important ______ everyone to follow public rules. ② Audio books make ______ ______ (relax) for busy commuters to enjoy classic novels on the subway. ③ It is no use ______ (argue) about the score now; let\'s prepare for the next match.',
        walkthrough: [
          '第一步：第①句夸小男孩有礼貌，能说 The little boy was polite.，填 of。重要的是遵守公共规则这件事，所以第二空填 for。',
          '第二步：第②句把听小说这件事放到最后，make 后先填 it。听小说让人放松，填 relaxing。',
          '第三步：第③句说现在争论没用。no use 后接动名词，argue 去掉 e 再加 -ing，写成 arguing。',
          '第四步：连起来读一遍，看看 polite of、important for、make it relaxing 和 no use arguing 是不是都表达了原来的意思。',
        ],
        answer: '① of；for　② it relaxing　③ arguing',
      },
      mistake_contrast: {
        wrong:
          'It was careless for Leo to lose his lab notes, and digital folders make that conveniently for us to store files.',
        correct:
          'It was careless of Leo to lose his lab notes, and digital folders make it convenient for us to store files.',
        analysis:
          '说 Leo 粗心，用 careless of Leo。make 后的形式宾语是 it，不是 that。方便的是存文件这件事，所以用形容词 convenient，不用副词 conveniently。',
      },
      quick_checks: [
        {
          question:
            '同样后面跟着“sb + to do”，为什么“It is brave of Carla to speak in public.”用 of，而“It is difficult for Carla to speak in public.”却用 for？',
          answer:
            'brave 说卡拉勇敢，所以用 of。difficult 说当众演讲很难，不是说卡拉难相处，所以用 for。',
        },
        {
          question:
            '“We all think it a good habit to preview lessons before class.”这句话里的 it 后接了名词短语 a good habit 而不是形容词，语法正确吗？',
          answer:
            '正确。a good habit 说明课前预习是个好习惯。这样的宾语补足语既可以是名词短语，也可以是 helpful 这样的形容词。',
        },
      ],
    },
    verify: V,
  },
  {
    id: 'eng.modals-inference-polite',
    subject: 'english',
    name: "情态动词表推测",
    grade: 9,
    stage: '初中',
    module: 'eng_tense_voice',
    standard:
      '掌握情态动词 must、may/might/could、can\'t 表示现在或将来可能性推测的三阶确信度梯度，熟练完成 belong to sb 与 be sb\'s 所属权转换，并掌握 Could I/you...? 委婉请求的不对称交际应答规范',
    curriculum_ref:
      "英语课标（2022）三级语法；人教版（2024）八年级上册 Unit 2（Can / Could 礼貌请求）、八年级下册 Unit 2（should / could 提建议）、九年级下册 Unit 2《A Look into the Past》语法：Modal verbs for possibilities",
    mastery:
      '能依据上下文证据强度准确选用 must（100%一定）、may/might/could（30%~60%可能，非过去时）与 can\'t（0%绝不可能，严禁误用只表禁止的 mustn\'t）；准确区分 belong to + 宾格/人名 与 be + 所有格/名词性物主代词；对 Could I...? 委婉请求坚持用 can / can\'t 明确作答',
    study_guide: {
      concept_plain:
        "看到书上写着同桌的名字，你可能会说：“这一定是同桌的书。”英语用情态动词 must 表示这样的推测。没把握时用 may、might 或 could，觉得不可能时用 can't。could 还可以让请求听起来更客气，比如 Could I borrow your book?",
      core_rules: [
        '说“一定”用 must，说“可能”用 may、might 或 could，说“可能不”用 may not 或 might not。后面接动词原形。猜现在正在做什么，可以接 be doing。',
        '推测“不可能”用 can\'t，不用 mustn\'t。比如张老师出差了，说“那人不可能是张老师”用 That man can\'t be Mr. Zhang. 说“不许进”才用 You mustn\'t enter.',
        '说吉他是卡拉的，可以说 The guitar belongs to Carla. 或 The guitar is Carla\'s. 换成代词，分别是 belongs to her 和 is hers。表示归属的 belong to 不用被动语态，也不用进行时。',
        'Could I borrow your camera? 是在客气地问现在能否借相机。同意可以说 Yes, you can.，不同意可以说 Sorry, you can\'t. I\'m using it.',
      ],
      steps: [
        '先看说话的人有多大把握。比如 I\'m not sure 是说“我不确定”，这时用 may、might 或 could 比 must 合适。',
        '再看猜的是身份还是正在做的事。比较 He must be Tom.（一定是汤姆）和 He must be running.（一定在跑步）。',
        '检查物品归属的说法。写 belong to Carla 或 belong to her，换成 be 就写 be Carla\'s 或 be hers。',
        '分清是在请求许可还是在说规定。答应现在的请求用 can，表示禁止用 mustn\'t。',
      ],
      pitfall:
        '别把“一定不是”照着中文写成 mustn\'t be，要用 can\'t be。说“属于卡拉”别写成 belong to Carla\'s，因为 to 后要说的是谁，不是谁的。Could I...? 问的是现在能不能做，不必照着 could 回答。',
      parent_tip:
        "用生活场景问孩子：“爸爸刚发消息说在高铁上，那敲门的不可能是爸爸”——英语用 mustn't be 还是 can't be？（can't be；mustn't 表示“禁止”，不表示推测）再请孩子把“这把吉他一定是她的”用两种方式说：It must belong to her. / It must be hers.",
      worked_example: {
        problem:
          '根据语境填入恰当的情态动词或归属词：① Look at the "Class 3, Grade 9" badge on the jacket—it ______ belong to a student from that class, and it ______ be Tony\'s because his jacket is much smaller. ② This dictionary must be hers. = This dictionary must ______ ______ ______. ③ — Could I try on this VR headset now? — Of course you ______. Go ahead!',
        walkthrough: [
          '第一步：第①题的班徽让人很有把握地说夹克属于九年三班的学生，填 must。托尼的夹克小得多，这件不可能是托尼的，填 can\'t。',
          '第二步：第②题的 be hers 表示“是她的”。换成“属于她”，用 belong to her。',
          '第三步：第③题是在客气地问现在能不能试戴。对方说 Go ahead!，说明同意了，填 can。',
          '第四步：再检查一遍。must 后用原形 belong，to 后用宾格 her。',
        ],
        answer: '① must；can\'t　② belong to her　③ can',
      },
      mistake_contrast: {
        wrong:
          '— Could I use your umbrella? — Yes, you could. Wait, this black one mustn\'t belong to mine; mine is yellow.',
        correct:
          '— Could I use your umbrella? — Yes, you can. Wait, this black one can\'t belong to me; mine is yellow.',
        analysis:
          '对方问现在能不能借伞，同意就说 Yes, you can. 我的伞是黄色的，所以黑伞不可能是我的，用 can\'t，不用表示禁止的 mustn\'t。说“属于我”用 belong to me，说“是我的”用 be mine。',
      },
      quick_checks: [
        {
          question:
            '在句子“Take a raincoat with you—it might rain this evening.”里，might 是 may 的过去式吗？为什么能和今晚（this evening）连用？',
          answer:
            '这里的 might 说的是“可能”，不表示过去。might 和 could 都可以用来猜现在或将来的事，所以能和 this evening 或 tomorrow 一起用。',
        },
        {
          question:
            'The wooden guitar is belonged to Carla\'s. 哪里写错了？能用两种说法改对吗？',
          answer:
            '表示归属的 belong to 不用被动语态，to 后直接写人名。可以说 The wooden guitar belongs to Carla. 或 The wooden guitar is Carla\'s.',
        },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  { from: 'eng.non-finite-verbs', to: 'eng.formal-it-structures', strength: 'hard', reason: '形式主语 It is + adj. + (of/for sb) + to do sth 与形式宾语 find/think/make it + adj. + to do sth 的真正主语和真正宾语均为动词不定式短语', verify: V },
  { from: 'eng.sentence-skeleton', to: 'eng.formal-it-structures', strength: 'hard', reason: '理解 find/make it + adj. + to do 中 it 占据宾语位置、形容词充当宾语补足语（SVOC 骨架），才能避免漏写形式宾语 it 或误将宾补形容词写成副词', verify: V },
  { from: 'eng.verb-patterns-starter', to: 'eng.formal-it-structures', strength: 'soft', reason: 'It takes/took sb + 时间 + to do sth 与 sb spend(s) + 时间 + (in) doing sth 的句式转换是形式主语 It 最经典的日常应用', verify: V },
  { from: 'eng.future-and-modals', to: 'eng.modals-inference-polite', strength: 'hard', reason: '情态动词表可能性推测（must 一定、might/could 可能、can\'t 不可能）延续“情态动词后接动词原形（或 be doing 表正在）”的规则，并须严格区分 can\'t（不可能）与 mustn\'t（严禁）', verify: V },
];

const QUESTIONS: Question[] = [
  // ===========================================================================
  // Topic 1: eng.formal-it-structures (q.1 .. q.9)
  // Types used (7 distinct): choice (2), fill_blank (2), multi_choice (1),
  // true_false (1), step_order (1), match_pairs (1), error_spot (1)
  // ===========================================================================
  {
    id: 'q.eng.formal-it-structures.1',
    topic_id: 'eng.formal-it-structures',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '选择恰当的介词填空：— It is very generous ______ Mrs. Lin to donate fifty science books to our class corner. — Yes, and it is necessary ______ each of us to take good care of them.',
    options: [
      {
        key: 'A',
        label: 'for; for',
        misconception:
          '你可能把 Mrs. Lin 当成接受帮助的人。这里是在夸林太太慷慨，能说 Mrs. Lin is generous.，所以用 of。',
      },
      {
        key: 'B',
        label: 'of; for',
      },
      {
        key: 'C',
        label: 'of; of',
        misconception:
          '第一空夸人，第二空却不是说每个人都有必要存在。有必要的是爱护书，用 for。',
      },
      {
        key: 'D',
        label: 'for; of',
        misconception:
          '你把两个形容词说的对象弄反了。慷慨的是人，用 of。有必要的是爱护书这件事，用 for。',
      },
    ],
    correct_option: 'B',
    solving_tip:
      '先想想慷慨的是谁，有必要的又是什么。',
    explanation:
      '①林太太捐了五十本书，大家说她慷慨，还说每个人都该爱护书。\n②能说 Mrs. Lin is generous.，因为慷慨说的是人。第一空用 of，A、D 都用了 for。\n③有必要的是爱护书这件事，不是说每个人都必不可少。第二空用 for，C、D 的 of 不合适。\n④两空依次用 of、for，选 B。',
    pitfall_summary:
      '两个空后面都有表示人的词，但形容词不一定都在评价人。',
    core_understanding:
      '评价人的品质用 of，评价做某事是否必要用 for。',
    extension_tip:
      '夸人有礼貌，polite 后用什么？（答：of，比如 It is polite of you to wait.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'generous describes human moral character (Mrs. Lin is generous -> of); necessary describes objective task requirement (to take care of books -> for)',
    },
    verify: V,
  },
  {
    id: 'q.eng.formal-it-structures.2',
    topic_id: 'eng.formal-it-structures',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '根据形式宾语结构规则，补全“形式宾语代词 + 括号内词的正确形式”（填入两个英文单词）：High-speed railways make ______ ______ (convenient) for passengers to travel between the two cities in an hour.',
    accepted_answers: ['it convenient'],
    case_sensitive: false,
    placeholder: '输入两个英文单词，如 it easy',
    misconception_hint:
      'make 后需要哪个代词先占住宾语的位置？',
    solving_tip:
      '先读句末的 to travel，找出高铁让什么事变得方便。',
    explanation:
      '①高铁让乘客一小时内到达另一座城市变得方便。真正的宾语是后面 to travel 开头的部分。\n②这部分比较长，放在最后。make 后先用 it 作形式宾语，不用 this 或 that。\n③convenient 说明出行这件事很方便，不是说怎样去 make，所以不用副词 conveniently。\n④连起来是 make it convenient for passengers to travel...，填 it convenient。',
    pitfall_summary:
      '别把中文的“使……方便”直接写成 make convenient，漏了 it。',
    core_understanding:
      'make it convenient for sb to do 表示“让某人做某事很方便”。',
    extension_tip:
      '改成“让出行更容易”呢？（答：make it easier to travel。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'SVOC formal-object pattern: make + formal object it (never that) + adjective complement convenient (never adverb conveniently) + for sb + to do',
    },
    verify: V,
  },
  {
    id: 'q.eng.formal-it-structures.3',
    topic_id: 'eng.formal-it-structures',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '辨析形式主语后的非谓语形式：— I missed two easy goals in yesterday\'s football match! — Cheer up! It is no use ______ over past mistakes. It is a good idea ______ passing the ball with us after school.',
    options: [
      {
        key: 'A',
        label: 'to cry; practice',
        misconception:
          '你可能记得 It is 后常接 to do，但 no use 后常用 crying。第二句说练习是个好主意，要写 to practice。',
      },
      {
        key: 'B',
        label: 'crying; practicing',
        misconception:
          '第一空写对了。第二空别跟着也写成 -ing，a good idea 后面用 to practice。',
      },
      {
        key: 'C',
        label: 'to cry; practicing',
        misconception:
          '两个句子都是 It is 开头，要看后面的词再选。说没用，常用 no use crying。说好主意，用 a good idea to practice。',
      },
      {
        key: 'D',
        label: 'crying; to practice',
      },
    ],
    correct_option: 'D',
    solving_tip:
      '把 no use 和 a good idea 后面的动词分别想一想。',
    explanation:
      '①球赛中错失了两次机会，朋友劝说别为过去的失误哭，放学后一起练传球。\n②说“哭也没用”常用 It is no use crying。A、C 都按一般的不定式句型写了 to cry。\n③说“练习是个好主意”用 It is a good idea to practice。A 漏了 to，B、C 把 practice 也写成了 -ing 形式。\n④两空是 crying 和 to practice，选 D。',
    pitfall_summary:
      '两个句子都以 It is 开头，不代表后面的动词形式一样。',
    core_understanding:
      'no use 后常接 doing，a good idea 后常接 to do。',
    extension_tip:
      '“争论没用”怎么说？（答：It is no use arguing.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'idiomatic formal-subject contrast: It is no use + V-ing (crying) vs It is a good idea + to-infinitive (to practice)',
    },
    verify: V,
  },
  {
    id: 'q.eng.formal-it-structures.4',
    topic_id: 'eng.formal-it-structures',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '下列包含形式主语或形式宾语 It 的句子中，语法与用词**完全正确**的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label: 'Many ninth graders find it helpful to summarize grammar rules with mind maps.',
      },
      {
        key: 'B',
        label: 'It was very careless for Simon to leave his house key inside the classroom.',
        misconception:
          '你可能认为有 to leave 就要用 for。但这里说的是 Simon 粗心，要用 of Simon。',
      },
      {
        key: 'C',
        label: 'It is reported that a new youth science center will open in our district next spring.',
      },
      {
        key: 'D',
        label: 'Smart community apps make that easy for elderly residents to order fresh vegetables.',
        misconception:
          '你可能把“那件事”译成了 that。这里真正的事情在句末，make 后要用 it 先占位。',
      },
    ],
    correct_options: ['A', 'C'],
    misconception_hint:
      '哪句在说人的性格？哪句把形式宾语写成了 that？',
    solving_tip:
      '看 it 在哪里，再看形容词说的是人还是事。',
    explanation:
      '①A 用 find it helpful to summarize... 说整理语法规则有帮助，it 作形式宾语，写对了。\n②B 说西蒙粗心，能说 Simon was careless.，所以用 of，不用 for。\n③C 的 It is reported that... 是“据报道”，后面说新中心明年春天开放，写对了。\n④D 想说订菜变得容易，make 后应用 it，不用 that。选 A、C。',
    pitfall_summary:
      'careless 描述的是人，别因为后面有 to leave 就选 for。',
    core_understanding:
      '句首的 It 可以作形式主语，find、make 后的 it 可以作形式宾语。',
    extension_tip:
      '把 B 中的 careless 换成 foolish，介词变吗？（答：仍用 of，还是在说人。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'A valid (find + it + helpful + to summarize); B invalid (careless describes person -> must be of Simon); C valid (It is reported + that clause); D invalid (formal object must be it, not *that)',
    },
    verify: V,
  },
  {
    id: 'q.eng.formal-it-structures.5',
    topic_id: 'eng.formal-it-structures',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '根据形式主语固定句式，用括号内动词的适当形式填空（填入两个英文单词）：Please don\'t jump the queue—it is your turn ______ (clean) the chemistry lab tables today.',
    accepted_answers: ['to clean'],
    case_sensitive: false,
    placeholder: '输入两个英文单词，如 to read',
    misconception_hint:
      '空前是 your turn，还是 take turns？',
    solving_tip:
      '圈出 your turn，看看轮到谁做什么。',
    explanation:
      '①今天轮到你擦实验室的桌子。\n②it is your turn 表示“轮到你了”，接下来用 to do 说明该做的事。\n③clean 是“擦干净”，这里要加 to，不能照 take turns doing 写成 cleaning。\n④连起来是 it is your turn to clean the chemistry lab tables，填 to clean。',
    pitfall_summary:
      '“轮到你做”和“轮流做”都有 turn，后面的动词形式却不同。',
    core_understanding:
      'It\'s one\'s turn to do 表示轮到某人做某事。',
    extension_tip:
      '“轮到我发言了”怎么说？（答：It\'s my turn to speak.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'fixed formal-subject pattern: It is one\'s turn + to-infinitive (to clean) acting as real subject',
    },
    verify: V,
  },
  {
    id: 'q.eng.formal-it-structures.6',
    topic_id: 'eng.formal-it-structures',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【病句辨析】判断下面这句话的语法是否正确：“Most beginners think it easily to learn basic Python commands with interactive games.”',
    correct_boolean: false,
    misconception_hint:
      '把学习这件事单独拿出来说，是 Learning is easy 还是 Learning is easily？',
    solving_tip:
      '看 easily 想说明的是学命令容易，还是思考起来容易。',
    explanation:
      '①初学者觉得用互动游戏学习基本命令很容易。\n②think 后的 it 先占位，真正的宾语是 to learn 开头的部分。\n③要说明学习这件事容易，用形容词 easy 作宾语补足语。easily 是副词，用来说明动作怎么做。\n④应改为 Most beginners think it easy to learn...，判断为错误。',
    pitfall_summary:
      '别因为 think 是动词就用副词，要先看这个词说明谁。',
    core_understanding:
      'think it easy to do 里的 easy 说的是做某事容易。',
    extension_tip:
      '要说“学得很轻松”，副词怎么用？（答：They learn easily.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'in SVOC pattern think + it + OC + to do, the object complement must be adjective easy, not adverb *easily -> sentence is ungrammatical (false)',
    },
    verify: V,
  },
  {
    id: 'q.eng.formal-it-structures.7',
    topic_id: 'eng.formal-it-structures',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '连词成句：将下列打乱的词块按正确的形式宾语（SVOC）语序排列，表达“我们的英语老师认为我们每天早上大声朗读是很有帮助的”：',
    items: [
      { id: 'c1', label: 'to read aloud' },
      { id: 'c2', label: 'it helpful for us' },
      { id: 'c3', label: 'every morning.' },
      { id: 'c4', label: 'Our English teacher thinks' },
    ],
    correct_order: ['c4', 'c2', 'c1', 'c3'],
    misconception_hint:
      '哪个词块里有形式宾语？哪一个说明读书的时间？',
    solving_tip:
      '先找“老师认为”，再找“有帮助”的事。',
    explanation:
      '①Our English teacher thinks（c4）说出谁在发表看法，放在开头。\n②thinks 后先放 it，再说对我们有帮助，接 it helpful for us（c2）。\n③有帮助的是大声朗读，接 to read aloud（c1）。\n④最后补上时间 every morning.（c3）。全句是 Our English teacher thinks it helpful for us to read aloud every morning.',
    pitfall_summary:
      '不要把 helpful 直接接在 thinks 后面，中间要有 it。',
    core_understanding:
      'think it helpful for sb to do 表示“认为某人做某事有帮助”。',
    extension_tip:
      '把“我们”换成“我”呢？（答：把 for us 换成 for me。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'unique grammatical SVOC word order: Our English teacher thinks (c4) + it helpful for us (c2) + to read aloud (c1) + every morning. (c3)',
    },
    verify: V,
  },
  {
    id: 'q.eng.formal-it-structures.8',
    topic_id: 'eng.formal-it-structures',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      'It 句型“介词 · 占位词 · 非谓语”全景配对：请根据每句的语法结构特征，为左侧 4 个句子匹配唯一正确的填空词（右侧含 1 个典型易错干扰项）：',
    left_items: [
      {
        id: 'l1',
        label: 'It was brave ______ the young firefighter to rush into the smoky house.',
      },
      {
        id: 'l2',
        label: 'It is dangerous ______ children to skate on thin river ice in winter.',
      },
      {
        id: 'l3',
        label: 'It is no good ______ up late the night before an important exam.',
      },
      {
        id: 'l4',
        label: 'Regular outdoor exercise makes ______ easier to stay focused in class.',
      },
    ],
    right_options: [
      { id: 'r1', label: 'staying' },
      { id: 'r2', label: 'that' },
      { id: 'r3', label: 'of' },
      { id: 'r4', label: 'it' },
      { id: 'r5', label: 'for' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r5' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint:
      '哪一句能换成“某人很勇敢”？哪一句是说做某事有危险？',
    solving_tip:
      '先看形容词评价谁，再看 no good 和 makes 后面缺什么。',
    explanation:
      '①勇敢的是年轻消防员，能说 The young firefighter was brave.，配 of（r3）。\n②危险的是在薄冰上滑冰，不是说孩子们危险，配 for（r5）。\n③说熬夜没有好处，no good 后用动名词 staying（r1）。\n④makes 后的 easier 说明专心更容易了。前面要补形式宾语 it（r4），不是 r2 的 that。',
    pitfall_summary:
      'brave 和 dangerous 都是形容词，但这里一个说人，一个说事。',
    core_understanding:
      '选 of 或 for 要看评价对象，选 it 要看是不是需要形式宾语。',
    extension_tip:
      '把“熬夜没好处”改成“抱怨没用”呢？（答：It is no use complaining.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'l1 (brave = human quality) -> r3 of; l2 (dangerous = task hazard) -> r5 for; l3 (It is no good + V-ing) -> r1 staying; l4 (makes + formal object + easier + to do) -> r4 it (r2 that is distractor)',
    },
    verify: V,
  },
  {
    id: 'q.eng.formal-it-structures.9',
    topic_id: 'eng.formal-it-structures',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】小琳在用 consider 的形式宾语结构翻译句子“我们认为每天花半小时阅读科普文章是很有必要的”时写下了以下 4 步推导，请找出她**最早出错**的一步并选出正确的修改方案：',
    steps: [
      {
        id: 's1',
        label:
          '第 1 步（选定主谓核心）：主语“我们”译为 We，谓语“认为”选用形式宾语五虎将动词 consider。',
      },
      {
        id: 's2',
        label:
          '第 2 步（提取真正宾语）：真正被认为有必要的动作是“每天读半小时科普文章”，写成不定式短语 to read popular science articles for half an hour every day。',
      },
      {
        id: 's3',
        label:
          '第 3 步（搭建形式宾语与宾补）：把长不定式后置，在 consider 后用指示代词 that 占位并配副词补语，写成 We consider that necessarily to read popular science articles...。',
      },
      {
        id: 's4',
        label:
          '第 4 步（核对时态与主谓一致）：陈述客观日常观点用一般现在时，主语 We 后动词 consider 保持原形。',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label:
          '把第 3 步改为：删掉占位词直接跟形容词，写成 We consider necessary to read popular science articles for half an hour every day.',
        misconception:
          '中文里“我们认为有必要”中间不用加词。英语这里却要给后面的事留个位置，写 consider it necessary。',
      },
      {
        key: 'B',
        label:
          '把第 3 步改为：只把指示代词 that 换成 it，保留副词写成 We consider it necessarily to read popular science articles for half an hour every day.',
        misconception:
          '你改对了 it，却把“必要”当成修饰 consider 的副词。要说读书这件事有必要，用形容词 necessary。',
      },
      {
        key: 'C',
        label:
          '把第 3 步改为：形式宾语只能用 it 且宾补必须用形容词，写成 We consider it necessary to read popular science articles for half an hour every day.',
      },
      {
        key: 'D',
        label:
          '把第 3 步改为：换成 it necessary 后把真正宾语改为动名词，写成 We consider it necessary reading popular science articles for half an hour every day.',
        misconception:
          '你可能想到 reading 也能表示“阅读这件事”。但在 consider it necessary 后面，这里用 to read。',
      },
    ],
    correct_option: 'C',
    misconception_hint:
      'necessary 和 necessarily 哪个能接在 Reading is 后面？',
    solving_tip:
      '先找“认为”和“读科普文章”，再看中间怎么接。',
    explanation:
      '①第 1 步用 consider 表示认为，第 2 步用 to read... 说出具体的事，都对。\n②第 3 步把形式宾语写成了 that，还用了副词 necessarily。这里要用 it 和形容词 necessary。\n③A 直接删掉了形式宾语，B 只改了代词，D 又把原本正确的 to read 改成了 reading。\n④第 3 步最先出错。C 写成 We consider it necessary to read...，两处都改对了，选 C。',
    pitfall_summary:
      '只把 that 换成 it 还不够，必要的是读文章这件事，要用形容词。',
    core_understanding:
      'consider it necessary to do 表示“认为做某事有必要”。',
    extension_tip:
      '改成“认为每天读书很重要”呢？（答：We consider it important to read every day.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'first error at s3 (*consider that necessarily to read); must use formal object it + adjective complement necessary + to-infinitive (option C)',
    },
    verify: V,
  },

  // ===========================================================================
  // Topic 2: eng.modals-inference-polite (q.1 .. q.9)
  // Types used (7 distinct): choice (2), fill_blank (2), multi_choice (1),
  // true_false (1), step_order (1), match_pairs (1), error_spot (1)
  // ===========================================================================
  {
    id: 'q.eng.modals-inference-polite.1',
    topic_id: 'eng.modals-inference-polite',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '根据上下文证据选择正确的情态动词：— Look! The boy playing table tennis over there looks just like Leo. — It ______ be Leo. He flew to Chengdu with his parents an hour ago. It ______ be his twin brother Lucas.',
    options: [
      {
        key: 'A',
        label: 'can\'t; must',
      },
      {
        key: 'B',
        label: 'mustn\'t; must',
        misconception:
          '按中文把“一定不”写成 mustn\'t，就成了“不许”。要说不可能是利奥，用 can\'t be。',
      },
      {
        key: 'C',
        label: 'can\'t; can\'t',
        misconception:
          '不可能是利奥，不等于也不可能是卢卡斯。男孩长得那么像利奥，说话人认为一定是利奥的孪生兄弟，用 must。',
      },
      {
        key: 'D',
        label: 'might not; mustn\'t',
        misconception:
          'might not 是“可能不是”，但利奥已经离开了。后面要猜是谁，不能用表示禁止的 mustn\'t。',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '先看利奥一小时前去了哪儿，再看谁和利奥长得像。',
    explanation:
      '①利奥一小时前已飞往成都。按对话的意思，眼前打球的不可能是利奥。\n②“不可能是”用 can\'t be。B 的 mustn\'t 表示禁止，D 的 might not 只是说可能不是。\n③男孩很像利奥，说话人推断一定是双胞胎兄弟卢卡斯。C 的 can\'t 又否定了卢卡斯，D 的 mustn\'t 也不表示这种推测。\n④先用 can\'t，再用 must，选 A。',
    pitfall_summary:
      '别把“一定不”按字面写成 mustn\'t。这里没有人在下禁令。',
    core_understanding:
      '推测“一定是”用 must be，推测“不可能是”用 can\'t be。',
    extension_tip:
      '只说“也许是卢卡斯”呢？（答：It might be Lucas.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '100% counter-evidence (flew to Chengdu an hour ago) -> 0% negative inference can\'t (never *mustn\'t); twin likeness + Leo absent -> affirmative inference must',
    },
    verify: V,
  },
  {
    id: 'q.eng.modals-inference-polite.2',
    topic_id: 'eng.modals-inference-polite',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '同义句转换填空（保留人名 Carla，填入三个英文单词）：This silver flute must be Carla\'s. = This silver flute must ______ ______ ______.',
    accepted_answers: ['belong to Carla'],
    case_sensitive: false,
    placeholder: '输入三个英文单词',
    misconception_hint:
      '“属于卡拉”和“是卡拉的”，哪种说法需要 \'s？',
    solving_tip:
      '把“是卡拉的”换成“属于卡拉”，看人名要不要变。',
    explanation:
      '①be Carla\'s 表示“是卡拉的”。换成“属于”，用 belong to。\n②must 是情态动词，后面用原形 belong，不用 belongs。\n③to 后直接说属于谁，写 Carla，去掉表示“……的”的 \'s。\n④整句是 This silver flute must belong to Carla.，填 belong to Carla。',
    pitfall_summary:
      '别把原句中的 Carla\'s 整个搬到 belong to 后面。',
    core_understanding:
      'be 后说“谁的”，belong to 后说“谁”。',
    extension_tip:
      '不用人名，换成代词怎么说？（答：must belong to her 或 must be hers。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'ownership equivalence: must + be + Carla\'s <=> must + base verb belong + preposition to + bare proper noun Carla (no \'s)',
    },
    verify: V,
  },
  {
    id: 'q.eng.modals-inference-polite.3',
    topic_id: 'eng.modals-inference-polite',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '结合委婉请求应答与规章禁令选择正确的一项：— Excuse me, Mia. Could I borrow your compass for the geometry drawing task? — ______. Here you are! Just remember you ______ poke its sharp tip into the wooden desk.',
    options: [
      {
        key: 'A',
        label: 'Yes, you could; mustn\'t',
        misconception:
          '你可能想用同一个词回答 Could I...?。这里的 could 只是表示客气，答应现在可以借，用 can。',
      },
      {
        key: 'B',
        label: 'Of course you can; needn\'t',
        misconception:
          'needn\'t 只是说“不必”，并没有说不许这样做。提醒对方别扎桌面，用 mustn\'t。',
      },
      {
        key: 'C',
        label: 'Of course you can; mustn\'t',
      },
      {
        key: 'D',
        label: 'Sorry, you can\'t; can\'t',
        misconception:
          '如果拒绝借圆规，就不会紧接着说 Here you are!（给你！）。',
      },
    ],
    correct_option: 'C',
    solving_tip:
      '看 Here you are! 是答应还是拒绝，再看后一句在提醒什么。',
    explanation:
      '①对方递来了圆规，说明同意借。D 却说不能借，前后不合。\n②Could I...? 是在客气地问现在能不能借。明确答应用 can，不照着 A 的 could 回答。\n③后面提醒不许扎桌面，用 mustn\'t。B 的 needn\'t 只是“不必”，没有禁止的意思。\n④两处都合适的是 Of course you can 和 mustn\'t，选 C。',
    pitfall_summary:
      '“不必”和“不许”差一个字，意思不同。先想想做了会不会违反规定。',
    core_understanding:
      '同意当前请求可用 can，表示禁止用 mustn\'t。',
    extension_tip:
      '“你不必现在还我”怎么说？（答：You needn\'t give it back now.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'polite request Could I borrow...? + Here you are! -> affirmative permission reply Of course you can (never *Yes, you could); prohibition against damaging desk -> mustn\'t',
    },
    verify: V,
  },
  {
    id: 'q.eng.modals-inference-polite.4',
    topic_id: 'eng.modals-inference-polite',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '下列运用情态动词表可能性推测或归属关系的句子中，语法**完全正确**的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label: 'Whose purple hair band is this? It must belongs to Grace because purple is her favorite color.',
        misconception:
          '主语 It 容易让人想到 belongs。但前面已有 must，后面用原形 belong。',
      },
      {
        key: 'B',
        label: 'Please keep your voice down—Dad must be sleeping in the bedroom after his night shift.',
      },
      {
        key: 'C',
        label: 'This English-Chinese dictionary can\'t be belonged to me; mine has a green cover.',
        misconception:
          '中文说“是我的”，容易多加一个 be。这里用 can\'t belong to me，或者换成 can\'t be mine。',
      },
      {
        key: 'D',
        label: 'We aren\'t sure where the little cat went, so it might be hiding behind those flowerpots.',
      },
    ],
    correct_options: ['B', 'D'],
    misconception_hint:
      'must 后的 belong 要不要加 -s？belong to 能用被动语态吗？',
    solving_tip:
      '看情态动词后是不是动词原形，再看是否在猜正在做的事。',
    explanation:
      '①A 的主语虽然是 It，must 后仍用 belong，不能加 -s。\n②B 说爸爸上完夜班，现在一定在睡觉，must be sleeping 合适。\n③C 想说词典不可能属于我。belong to 不用被动语态，改成 can\'t belong to me。\n④D 不确定小猫去了哪里，用 might be hiding 猜它可能正在躲着。选 B、D。',
    pitfall_summary:
      'be sleeping 是正在睡觉，不代表 belong to 也要加 be。',
    core_understanding:
      '猜正在进行的动作用情态动词加 be doing，表示归属直接接 belong to。',
    extension_tip:
      'A 去掉 must，动词怎么变？（答：It belongs to Grace.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'A invalid (*must belongs); B valid (must be sleeping ongoing affirmative inference); C invalid (*can\'t be belonged to passive error); D valid (aren\'t sure -> might be hiding ongoing tentative inference)',
    },
    verify: V,
  },
  {
    id: 'q.eng.modals-inference-polite.5',
    topic_id: 'eng.modals-inference-polite',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '根据归属短语的代词格位规则，用括号内代词的适当形式填空（仅填一个英文单词）：That thick wool scarf on the chair must belong to ______ (she), because she was wearing it in the morning assembly.',
    accepted_answers: ['her'],
    case_sensitive: false,
    placeholder: '输入一个英文代词',
    misconception_hint:
      '试着把“她”换成“我”，会说 belong to me 还是 belong to mine？',
    solving_tip:
      '看空前是 belong to 还是 be。',
    explanation:
      '①早会上她戴过这条围巾，说话人认为围巾一定属于她。\n②belong to 里的 to 是介词，后面接人称代词的宾格。\n③she 是主格，宾格是 her。hers 是“她的”，要和 be 搭配。\n④填 her，读作 must belong to her。',
    pitfall_summary:
      '中文“围巾是她的”容易让人想到 hers，但题目写的是“属于她”。',
    core_understanding:
      'belong to her 和 be hers 意思相同，代词形式不同。',
    extension_tip:
      '把 she 换成 they 呢？（答：belong to them 或 be theirs。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'preposition to in belong to requires objective personal pronoun her (never subject *she or nominal possessive *hers)',
    },
    verify: V,
  },
  {
    id: 'q.eng.modals-inference-polite.6',
    topic_id: 'eng.modals-inference-polite',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【判断正误】判断下面这组对话的情态动词与时间搭配是否正确：“— Where will our class hold the charity book sale next Saturday? — I\'m not sure yet. We might hold it in the school courtyard if the weather is fine.”',
    correct_boolean: true,
    misconception_hint:
      'might 在这里是说过去发生过，还是说将来有可能？',
    solving_tip:
      '看 I\'m not sure yet，想想说话人对地点有没有把握。',
    explanation:
      '①问的是下周六在哪儿办慈善书市，答话的人还不确定。\n②might hold 表示“可能举办”，不是在讲过去，所以能和 next Saturday 一起用。\n③if the weather is fine 说到时天气好的话，条件从句用一般现在时。\n④时间和语气都合适，判断为正确。',
    pitfall_summary:
      '别把 might 一律当成过去时。这里说的是将来的可能性。',
    core_understanding:
      'might 可以用来猜现在或将来会发生的事。',
    extension_tip:
      '换成“明天可能下雨”呢？（答：It might rain tomorrow.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'modal verb might (with base verb hold) validly expresses tentative future possibility (next Saturday) paired with I\'m not sure yet and if-clause present tense -> grammatical (true)',
    },
    verify: V,
  },
  {
    id: 'q.eng.modals-inference-polite.7',
    topic_id: 'eng.modals-inference-polite',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '连词成句：将下列打乱的词块按正确的英语语序排列，表达“看！那个穿运动鞋的女孩一定正在跑着赶校车”：',
    items: [
      { id: 'c1', label: 'running to catch' },
      { id: 'c2', label: 'the school bus.' },
      { id: 'c3', label: 'Look! The girl in sports shoes' },
      { id: 'c4', label: 'must be' },
    ],
    correct_order: ['c3', 'c4', 'c1', 'c2'],
    misconception_hint:
      '哪个词块可以把 must 和 running 连起来？',
    solving_tip:
      '先找 Look! 指的是谁，再找正在做的动作。',
    explanation:
      '①Look! The girl in sports shoes（c3）让人看那个穿运动鞋的女孩，放在开头。\n②要说“一定正在”，先接 must be（c4）。\n③running 是正在跑，to catch 说为什么跑，接 running to catch（c1）。\n④最后说要赶的是校车，接 the school bus.（c2）。全句是 Look! The girl in sports shoes must be running to catch the school bus.',
    pitfall_summary:
      '别漏掉 be。must 不能直接接 running。',
    core_understanding:
      'must be doing 表示说话人很有把握地猜某人正在做某事。',
    extension_tip:
      '要是没那么确定呢？（答：把 must be running 换成 might be running。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'unique grammatical order: Look! The girl in sports shoes (c3) + must be (c4) + running to catch (c1) + the school bus. (c2)',
    },
    verify: V,
  },
  {
    id: 'q.eng.modals-inference-polite.8',
    topic_id: 'eng.modals-inference-polite',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '情态动词“推测三梯度 · 委婉许可应答”语境精准配对：请根据每句的证据强度或交际场景，为左侧 4 句匹配唯一正确的情态动词（右侧含 1 个典型干扰项）：',
    left_items: [
      {
        id: 'l1',
        label: 'Helen\'s student ID card is inside the wallet, so it ______ belong to her.',
      },
      {
        id: 'l2',
        label: 'Sam is badly allergic to seafood, so this shrimp sandwich ______ be his.',
      },
      {
        id: 'l3',
        label: 'Nobody knows why Alice is late; she ______ be stuck in heavy morning traffic.',
      },
      {
        id: 'l4',
        label: '— Excuse me, could I sit beside the window? — Yes, of course you ______.',
      },
    ],
    right_options: [
      { id: 'r1', label: 'might' },
      { id: 'r2', label: 'mustn\'t' },
      { id: 'r3', label: 'must' },
      { id: 'r4', label: 'can' },
      { id: 'r5', label: 'can\'t' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r5' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint:
      '哪一个人在请求许可？哪一个人说的是“没人知道”？',
    solving_tip:
      '把猜测和请求分开，再看每个猜测有多大把握。',
    explanation:
      '①钱包里有海伦的学生证，说话人认为一定是海伦的，配 must（r3）。\n②山姆对海鲜严重过敏，说话人认为不可能是山姆的，配 can\'t（r5）。r2 的 mustn\'t 表示禁止。\n③Nobody knows 说明没人确定，只能猜可能堵车了，配 might（r1）。\n④Could I sit...? 是在征求许可，答应时用 can（r4）。',
    pitfall_summary:
      '别把“不可能”和“不许”都译成 mustn\'t。',
    core_understanding:
      '推测时看把握大小，回答请求时看同不同意。',
    extension_tip:
      '要是不同意对方坐在这里呢？（答：Sorry, you can\'t.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'l1 (ID inside = 100% proof) -> r3 must; l2 (seafood allergy = 0% possibility) -> r5 can\'t (r2 mustn\'t is distractor); l3 (Nobody knows = uncertain guess) -> r1 might; l4 (affirmative reply to polite could I...?) -> r4 can',
    },
    verify: V,
  },
  {
    id: 'q.eng.modals-inference-polite.9',
    topic_id: 'eng.modals-inference-polite',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '【分步找错】小航在按要求翻译句子“操场上那副网球拍绝不可能是琳达的，她今天生病请假在家（要求使用 belong to 结构）”时写下了以下 4 步推导，请找出他**最早出错**的一步并选出正确订正：',
    steps: [
      {
        id: 's1',
        label:
          '第 1 步（定位主语与地点定语）：“操场上那副网球拍”译为 The tennis racket on the playground，作全句主语。',
      },
      {
        id: 's2',
        label:
          '第 2 步（依据证据选情态动词）：后半句“她今天生病在家”提供了排除她的确凿证据，表达“绝不可能”选用情态动词 mustn\'t。',
      },
      {
        id: 's3',
        label:
          '第 3 步（拼接归属动词短语）：情态动词后接动词原形 belong to，后面直接跟人名 Linda（不加所有格 \'s）。',
      },
      {
        id: 's4',
        label:
          '第 4 步（补全原因分句）：后半句译为 she is ill at home today，整句合成为 The tennis racket on the playground mustn\'t belong to Linda; she is ill at home today.',
      },
    ],
    error_step_id: 's2',
    correction_options: [
      {
        key: 'A',
        label:
          '把第 2 步改为：表达有确凿证据的“绝不可能（0%可能性）”否定推测必须选用情态动词 can\'t，严禁用只表“禁止”的 mustn\'t。',
      },
      {
        key: 'B',
        label:
          '把第 2 步改为：选用不确定推测词 might not，并在第 3 步把单数主语后的动词改为 might not belongs to Linda。',
        misconception:
          'might not 只说“可能不是”，题目要求说“不可能”。即使用 might，后面也不能给 belong 加 -s。',
      },
      {
        key: 'C',
        label:
          '保留第 2 步的 mustn\'t 不变，因为第 2 步没错，真正错在第 3 步应该写成 belong to Linda\'s。',
        misconception:
          '你可能把 be Linda\'s 和 belong to Linda 混在了一起。Linda 不必改，要改的是表示禁止的 mustn\'t。',
      },
      {
        key: 'D',
        label:
          '把第 2 步改为 can\'t 的同时，把第 3 步改为被动结构 can\'t be belonged to Linda。',
        misconception:
          '你改对了 can\'t，但“属于”不用被动语态。直接写 can\'t belong to Linda。',
      },
    ],
    correct_option: 'A',
    misconception_hint:
      '这里是说不许琳达拿球拍，还是在猜球拍是谁的？',
    solving_tip:
      '先看“不可能”是不是在禁止别人做一件事。',
    explanation:
      '①第 1 步用 The tennis racket on the playground 说操场上的网球拍，没错。\n②第 2 步要表达“不可能是琳达的”，却用了表示禁止的 mustn\'t。这里要用 can\'t。\n③第 3 步的 belong to Linda 本来就对。B 的 might not 语气太弱，还多加了 -s。C 保留 mustn\'t，又给 Linda 加了 \'s。D 把 belong to 错改成了被动语态。\n④第 4 步沿用了前面的错误。最早错在第 2 步，A 改成 can\'t belong to Linda，选 A。',
    pitfall_summary:
      '按题目要求翻译“不可能”，别因为中文里有“一定不”就写 mustn\'t。',
    core_understanding:
      'can\'t belong to 加人名表示“不可能属于某人”。',
    extension_tip:
      '不用 belong to，怎样说“不可能是琳达的”？（答：It can\'t be Linda\'s.）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'first error at s2 (using prohibition modal *mustn\'t for 0% negative deduction instead of can\'t; s3 belong to Linda is already correct) -> option A',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'english-mid9-it-modals-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
