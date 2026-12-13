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
        "当主语或宾语是较长的不定式短语（to do sth.）或从句时，英语常用 it 代替它，把真正的主语或宾语放到句子后面，这就是形式主语和形式宾语。① It is + 形容词 + of/for sb. to do sth.：形容词描述人的品质（如 kind、careless）时用 of，描述事情本身（如 hard、important）时用 for。② find、think、make、feel、consider 等动词后面，如果宾语是不定式，要用 it 作形式宾语，结构是“动词 + it + 形容词/名词 + to do”，it 不能省略，也不能换成 that。",
      core_rules: [
        '形式主语 of 与 for 检验方法（还原造句法）：试着拼一句“sb is + adj.”——如果通顺合理（kind, nice, polite, rude, brave, clever, wise, foolish, careless, generous 等评价人的品格心智），必用 of sb；如果说不通（important, necessary, easy, hard, dangerous, safe, possible, helpful 等评价做这件事的客观属性），必用 for sb！',
        '形式主语四大高频延伸模型：① 名词型 It\'s one\'s turn / duty / a good idea to do sth；② 花费时间型 It takes / took sb + 时间 + to do sth；③ 动名词特例型 It\'s no use / no good / a waste of time + V-ing（表示“做某事没用/没好处/白费时间”，后接动名词 doing 作真正主语的高频形式主语特例！）；④ 主语从句型 It is said / reported / believed + that 从句。',
        '形式宾语“五虎将”铁三角公式：find / think / make / feel / consider + it + adj./n. (+ for sb) + to do sth——其中 it 是唯一合法的形式宾语占位词，adj./n. 是宾语补足语，句末 to do sth 是真正宾语。',
        '形式宾语“三不准”防错口诀：一不准漏写占位词 it（严禁写 *find difficult to learn）；二不准把 it 偷换成指示代词 that / this（严禁写 *make that easy）；三不准把宾补形容词误写成 -ly 副词（严禁写 *make it easily / conveniently）。',
      ],
      steps: [
        '第一步认准替身 It 的岗位：看 It 站在句首（It is/was / It takes... 形式主语）还是紧跟在五虎将动词 find / think / make / feel / consider 后面（形式宾语），并在后半句圈出真正的主语或宾语（to do sth、V-ing 或 that 从句）。',
        '第二步用“人品试金石”判 of / for：遇到 It is/was + adj. + ___ sb + to do sth，立刻看紧前面的形容词能不能直接说“sb is adj.”——能修饰人品格脾气的填 of，只能修饰事件难易安危重要性的填 for。',
        '第三步排查句末非谓语与从句特例：常规形容词和 a good idea / one\'s duty / one\'s turn 后一律接 to do；一旦看见 no use 或 no good 立刻刹车改接 V-ing；看见 is said / reported / believed 后接完整的 that 陈述句。',
        '第四步三查形式宾语 SVOC 骨架：见到 find / think / make / feel / consider 后跟形容词和不定式时，依次核对“① 有没有 it → ② 宾补是不是形容词或名词（划掉 -ly 副词）→ ③ 真正宾语是不是 to do”。',
      ],
      pitfall:
        '① 把评价事情的 helpful / important 误配成 of sb，或把批评人粗心的 careless / foolish 误配成 for sb；② 在 find / make 后面漏写形式宾语 it、错写成 that，或受中文“使它容易地……”误导把宾补形容词 easy 写成副词 easily；③ 在 It\'s no use 后面惯性误填不定式 to cry。',
      parent_tip:
        "问孩子：It's kind ___ you 和 It's necessary ___ you 分别填 of 还是 for？教一个检验方法：能说“You are kind”就用 of；“You are necessary”说不通，就用 for。再问 I find hard to remember new words 少了哪个词（少了 it：I find it hard to…）。",
      worked_example: {
        problem:
          '按要求完成填空（每空一词）：① It was very polite ______ the little boy to give his seat to the elderly passenger, and it is important ______ everyone to follow public rules. ② Audio books make ______ ______ (relax) for busy commuters to enjoy classic novels on the subway. ③ It is no use ______ (argue) about the score now; let\'s prepare for the next match.',
        walkthrough: [
          '用“还原造句法”解第①题：第一空形容词 polite（有礼貌的）可以还原为 The little boy was polite，评价人的品格教养，填 of；第二空 important（重要的）评价“遵守公共规则这件事”的重要性（不能说 *Everyone is important 来表达此意），填 for。',
          '套“五虎将公式”解第②题：动词 make 后接形式宾语骨架 make + it + adj. + for sb + to do，第一空填唯一占位词 it；第二空修饰“在地铁上听经典小说这件事”令人放松，用物作逻辑主语的 -ing 形容词 relaxing 作宾补。',
          '抓“动名词特例”解第③题：句首出现固定句型 It is no use...（做某事是没有用的），后接动名词作真正主语；argue 去掉末尾不发音的 e 加 -ing 变为 arguing。',
          '通读复查：① of；for ② it relaxing ③ arguing，介词判据、SVOC 骨架与分词拼写全部吻合规范。',
        ],
        answer: '① of；for　② it relaxing　③ arguing',
      },
      mistake_contrast: {
        wrong:
          'It was careless for Leo to lose his lab notes, and digital folders make that conveniently for us to store files.',
        correct:
          'It was careless of Leo to lose his lab notes, and digital folders make it convenient for us to store files.',
        analysis:
          '原句踩中本节三大核心易错点：第一，careless（粗心大意的）描述的是 Leo 本人的性格行为特征（可以说 Leo was careless），介词必须用 of 而不能用 for；第二，后半句动词 make 的形式宾语只能用人称代词 it，严禁用指示代词 that；第三，形式宾语后面的宾语补足语用来说明宾语状态，必须用形容词 convenient 而不能用副词 conveniently。',
      },
      quick_checks: [
        {
          question:
            '同样后面跟着“sb + to do”，为什么“It is brave of Carla to speak in public.”用 of，而“It is difficult for Carla to speak in public.”却用 for？',
          answer:
            '因为 brave（勇敢的）评价的是 Carla 这个人的内在品质（可以说 Carla is brave），所以用 of；而 difficult（困难的）评价的是“当众演讲这件事”本身的客观难度，并非说 Carla 这个人很难相处，所以必须用 for。',
        },
        {
          question:
            '“We all think it a good habit to preview lessons before class.”这句话里的 it 后接了名词短语 a good habit 而不是形容词，语法正确吗？',
          answer:
            '完全正确！形式宾语结构“find / think / make / feel / consider + it + 宾补 + to do”中，宾语补足语既可以是形容词（如 helpful / necessary），也可以是名词短语（如 a good habit / our duty / a rule）。',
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
        "情态动词可以表示推测，语气由强到弱：有充分证据、很肯定时，用 must（一定）；不太确定时，用 may、might 或 could（也许、可能）——这里的 might、could 不表示过去，只是语气更不确定；有充分证据、肯定不是时，用 can't（不可能）。注意：表示“一定不是”不能用 mustn't，mustn't 表示“禁止”，不用于推测。另外，回答用 Could I…? 提出的请求时，用 can 回答（Yes, you can.）。",
      core_rules: [
        '可能性推测三阶梯度公式：100% 有确凿证据肯定推测（“一定/准是”）→ must + 动词原形（或 be doing 表此刻正在做）；30%~60% 不确定推测（“可能/也许”，否定“可能不”用 may not / might not）→ may / might / could + 原形（或 be doing）；0% 有反证否定推测（“绝不可能”）→ can\'t + 原形（或 be doing）！',
        '最重要的规则：“肯定推测找 must，否定推测找 can\'t；mustn\'t 永远只表‘严禁/不许’，绝不表‘不可能’！”（例如：那个人不可能是张老师，他去北京出差了 → That man can\'t be Mr. Zhang. 绝不能写 mustn\'t be！）。',
        '物品归属权同义转换双结构：物 + must / might / can\'t + belong to + 人名 / 代词宾格（me / him / her / us / them）⇄ 物 + must / might / can\'t + be + 名词所有格（Carla\'s） / 名词性物主代词（mine / his / hers / ours / theirs）。牢记 belong to 既无被动语态也无进行时，后面绝不加 \'s 或名词性物主代词！',
        '委婉请求许可“问虚答实”规则：用 Could I borrow your camera? 提问时，Could 仅用来软化语气表客气礼貌（不是过去时！）；同意许可必须回归干脆明确的现在时 Yes, you can. / Of course you can.（严禁答 *Yes, you could.!），委婉拒绝常答 Sorry, you can\'t. I\'m using it.',
      ],
      steps: [
        '第一步读上下文抓“证据温度”：看见 I\'m sure / her name is on it / hasn\'t slept all night 等强证据锁 100% 档 must；看见 I\'m not sure / have no idea / maybe 等犹豫词锁不确定档 may / might / could；看见 flew to Beijing / hates sweet food / lost it yesterday 等排他反证锁 0% 档 can\'t。',
        '第二步定情态动词后的动词结构：推测静态身份、特征或归属用“情态动词 + be / belong to / know”；推测说话这一刻正在发生的画面用“情态动词 + be + V-ing”（如 He must be running to catch a bus）。',
        '第三步严查归属句尾巴：空格前是 belong to 时，后面只准放“人名或宾格代词（Carla / her）”；空格前是系动词 be 时，后面必须放“所有格或名词性物主代词（Carla\'s / hers）”，同时一眼划掉任何 *is belonged to 或 *belongs（情态动词后必用原形）。',
        '第四步区分“礼貌请求”与“规章禁令”：见到 Could I...? 问许可，答语里凡是带 could 的选项直接淘汰，选 can / Sorry, you can\'t；只有见到交通法规、考场实验室禁令时才选 mustn\'t。',
      ],
      pitfall:
        '① 受中文“一定不可能是”干扰，在否定推测题中误选只表“禁止”的 mustn\'t；② 把归属结构混搭成 *must belong to Carla\'s / hers 或造出伪被动 *must be belonged to；③ 见到 Could I...? 顺嘴照搬答成 *Yes, you could.；④ 误以为 might / could 只能用于过去时，不敢用来推测现在或明天的事。',
      parent_tip:
        "用生活场景问孩子：“爸爸刚发消息说在高铁上，那敲门的不可能是爸爸”——英语用 mustn't be 还是 can't be？（can't be；mustn't 表示“禁止”，不表示推测）再请孩子把“这把吉他一定是她的”用两种方式说：It must belong to her. / It must be hers.",
      worked_example: {
        problem:
          '根据语境填入恰当的情态动词或归属词：① Look at the "Class 3, Grade 9" badge on the jacket—it ______ belong to a student from that class, and it ______ be Tony\'s because his jacket is much smaller. ② This dictionary must be hers. = This dictionary must ______ ______ ______. ③ — Could I try on this VR headset now? — Of course you ______. Go ahead!',
        walkthrough: [
          '抓证据解第①题：前半句夹克上明明白白印着“九年三班”专属班徽，有 100% 确凿证据推断物主来自该班，填肯定推测词 must；后半句“托尼的夹克小得多”给出 100% 排他反证，表“绝不可能”填否定推测词 can\'t（严禁填 mustn\'t！）。',
          '转归属结构解第②题：原句 must be + 名词性物主代词 hers，同义转换为“情态动词 must + 动词原形 belong to + 人称代词宾格 her”，故填 belong to her。',
          '套委婉应答解第③题：问句 Could I try on...? 中的 Could 表客气请求现在试戴，肯定授权必须回归明确的 can，绝不能填 could。',
          '全面复核：① must；can\'t ② belong to her ③ can，情态动词后均接原形且代词格位准确无误。',
        ],
        answer: '① must；can\'t　② belong to her　③ can',
      },
      mistake_contrast: {
        wrong:
          '— Could I use your umbrella? — Yes, you could. Wait, this black one mustn\'t belong to mine; mine is yellow.',
        correct:
          '— Could I use your umbrella? — Yes, you can. Wait, this black one can\'t belong to me; mine is yellow.',
        analysis:
          '这段简短对话连踩三处高频陷阱：第一，对委婉请求 Could I...? 作肯定回答时，必须用明确的现在时 Yes, you can.，不能含糊答成 Yes, you could.；第二，根据“我的伞是黄色的”推断黑伞“不可能是我的”，否定推测必须用 can\'t 而绝不能用只表“禁止”的 mustn\'t；第三，belong to 后面必须接人称代词宾格 me，不能接名词性物主代词 mine（若保留 mine 则应改为 can\'t be mine）。',
      },
      quick_checks: [
        {
          question:
            '在句子“Take a raincoat with you—it might rain this evening.”里，might 是 may 的过去式吗？为什么能和今晚（this evening）连用？',
          answer:
            '这里的 might 不是过去式！在表示可能性推测时，might 和 could 都可以直接用来推测现在或将来的情况，它们只是比 may 的把握更小、语气更委婉不确定（大约 30%~40% 的可能性），因此完全可以和 this evening / tomorrow 连用。',
        },
        {
          question:
            '为什么“The wooden guitar is belonged to Carla\'s.”这句话一处对的地方都没有？应该怎样改成正确的两种说法？',
          answer:
            '原句犯了双重错误：① belong to 是不及物动词短语，永远没有被动语态（不能写 is belonged to）；② belong to 后面只能接人名 Carla，不能加所有格 \'s。正确的两种说法是：The wooden guitar belongs to Carla. 或 The wooden guitar is Carla\'s.',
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
          '第一空形容词 generous（慷慨大方的）评价的是林太太个人的内在品德（Mrs. Lin is generous），必须用介词 of 而不能用 for。',
      },
      {
        key: 'B',
        label: 'of; for',
      },
      {
        key: 'C',
        label: 'of; of',
        misconception:
          '第二空形容词 necessary（必要的）评价的是“爱护书籍这件事”的客观必要性（不能说 *Each of us is necessary），必须用介词 for。',
      },
      {
        key: 'D',
        label: 'for; of',
        misconception:
          '把 of 与 for 的判定标准彻底颠倒了：评价人品格的 generous 应用 of，评价事情必要性的 necessary 应用 for。',
      },
    ],
    correct_option: 'B',
    solving_tip:
      '盯住两个空格前面的形容词 generous 和 necessary，在脑海里用“人 + is + 形容词”造句测试：说得通填 of，说不通填 for！',
    explanation:
      '① 读懂对话：“——林太太向我们班级图书角捐赠五十本科学书，真是太慷慨了。——是啊，我们每个人都有必要好好爱护它们。”\n② 判定第一空（generous）：用还原试金石检验——“Mrs. Lin is very generous.（林太太非常慷慨大方）”完全通顺，说明 generous 评价的是逻辑主语 Mrs. Lin 的内在品德特征，因此必须配介词 of（排除 A、D）。\n③ 判定第二空（necessary）：同样尝试还原——不能说“*Each of us is necessary”来表达原句含义，因为 necessary 评价的是后面不定式“to take good care of them（好好爱护书籍这件事）”的客观必要性，因此必须配介词 for（排除 C）。\n④ 复核句式：It is generous of sb to do 与 It is necessary for sb to do 精准对应，故选 B。',
    pitfall_summary:
      '不少同学一看到“It is + adj. + ___ sb + to do”就凭语感全填 for（误选 A），忽略了只要形容词是在夸奖或批评人的品行（kind, polite, brave, generous, careless）就必须切换成 of。',
    core_understanding:
      '一句话吃透 of 与 for 的分工：“夸人骂人看品格，还原 sb is adj. 通顺就用 of；评事难易和安危，只针对 to do 这件事就用 for。”',
    extension_tip:
      '家长追问：如果把第一句的 generous 换成 helpful（有帮助的），说“It is helpful ___ you to read these science books.”，介词该填 of 还是 for？（答：填 for！此处指“读这些科学书这件事对你很有帮助”，评价事情的作用而非夸你乐于助人；若夸人“你帮我搬书真乐于助人”才说 It\'s kind/helpful of you to carry my books。）',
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
      '牢记五虎将公式“make + 形式宾语 + 形容词宾补 + (for sb) + to do”：占位词只能用哪个代词？宾补能加 -ly 变副词吗？',
    solving_tip:
      '一眼识别谓语动词 make 和后面的真正宾语 to travel...，中间缺的正是“形式宾语占位词 + 宾语补足语”常用搭配！',
    explanation:
      '① 拆解句子骨架（SVOC）：主语是 High-speed railways，谓语是 make，句末不定式短语 to travel between the two cities in an hour 是真正的宾语。\n② 确定第一词（形式宾语）：由于真正宾语不定式太长被移到了句末，紧跟在 make 后面的宾语空位必须填入唯一合法的形式宾语代词 it（严禁漏写，也绝不能填指示代词 that 或 this）。\n③ 确定第二词（宾语补足语）：形式宾语 it 后面需要宾语补足语来说明“一小时往返两座城市这件事”的状态性质，必须保持形容词原形 convenient，绝不能受动词 make 误导改成副词 conveniently。\n④ 代入通读：High-speed railways make it convenient for passengers to travel... 结构严谨地道，故填 it convenient。',
    pitfall_summary:
      '这道题专治形式宾语三大顽疾：① 误用指示代词写成 that convenient；② 误将宾补形容词改成副词写成 it conveniently；③ 只填了一个形容词 convenient 而漏掉了形式宾语 it。',
    core_understanding:
      '在“make / find / think / feel / consider + it + adj. + to do”中，形容词修饰的不是谓语动词 make，而是宾语 it（即后面那件事 to travel），相当于“这件事是 convenient 的”，所以宾补永远用形容词！',
    extension_tip:
      '家长追问：如果把这句改成主语在句首的形式主语句“乘客在一小时内往返两城是很方便的”，开头该怎么说？（答：It is convenient for passengers to travel between the two cities in an hour. 绝不能写成 *Passengers are convenient to travel...！）',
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
          '两空都错了：It is no use / no good 后面习惯接动名词 V-ing（crying），不用不定式 to cry；It is a good idea 后面要接不定式 to practice，不能只写动词原形 practice。',
      },
      {
        key: 'B',
        label: 'crying; practicing',
        misconception:
          '第一空选对了，但第二空固定句型 It is a good idea 后面必须接动词不定式 to practice 作真正主语，不能顺手也接动名词。',
      },
      {
        key: 'C',
        label: 'to cry; practicing',
        misconception:
          '两空非谓语形式恰好全反了：It is no use 后固定接动名词 crying，而 It is a good idea 后固定接动词不定式 to practice。',
      },
      {
        key: 'D',
        label: 'crying; to practice',
      },
    ],
    correct_option: 'D',
    solving_tip:
      '对比两个形式主语开头：第一句出现了特例信号词“no use”，第二句是常规名词句型“a good idea”，分开确定 doing 与 to do！',
    explanation:
      '① 读懂对话语境：“——昨天的足球赛我踢丢了两个必进球！——振作起来！为过去的失误哭泣是没有用的。放学后和我们一起练传球是个好主意。”\n② 突破第一空（It is no use...）：在初中形式主语 It 句型家族中，“It is no use / no good + V-ing（做某事没用/没好处）”是需要单独记住的动名词特例，源于英语谚语 It is no use crying over spilt milk，地道常用的说法是接 doing，因此第一空填 crying（排除 A、C）。\n③ 突破第二空（It is a good idea...）：当表语为 a good idea / one\'s duty / one\'s turn 或常规形容词时，句末真正主语一律用动词不定式 to do，因此第二空填 to practice（排除 A、B）。\n④ 对比验证：前句 no use crying，后句 a good idea to practice，故选 D。',
    pitfall_summary:
      '很多同学背熟了“形式主语 It 后面都接 to do”，第一空一见到 It is... 就直接选不定式 to cry（误选 A 或 C），结果在高频常考特例 It\'s no use / no good doing 上栽了跟头。',
    core_understanding:
      '形式主语非谓语速记口诀：“常规形容词、好主意（a good idea）、轮到谁（one\'s turn）接 to do；遇到没用没好处、白费时间（no use / no good / a waste of time）等特例接 doing！”',
    extension_tip:
      '家长追问：如果接着说“我每天放学后要花半小时练传球（It takes me half an hour ___ (practice) passing the ball after school every day）”，横线上该用 to practice 还是 practicing？（答：用不定式 to practice！It takes sb + 时间 + to do sth；若换成 I spend half an hour 开头才配 practicing。）',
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
          '形容词 careless（粗心的）评价的是 Simon 个人的性格行为（Simon was careless），介词必须用 of Simon 而不能用 for Simon。',
      },
      {
        key: 'C',
        label: 'It is reported that a new youth science center will open in our district next spring.',
      },
      {
        key: 'D',
        label: 'Smart community apps make that easy for elderly residents to order fresh vegetables.',
        misconception:
          '在 make + 形式宾语 + adj. + to do 结构中，形式宾语占位词只能用人称代词 it，严禁误用指示代词 that。',
      },
    ],
    correct_options: ['A', 'C'],
    misconception_hint:
      '逐项过三道安检门：① careless 评人该配 of 还是 for？② 形式宾语能用 that 充当吗？③ It is reported that 从句和 find it adj. to do 是否完整？',
    solving_tip:
      '分别检查每句的核心考点：A、D 查形式宾语“五虎将 + it + adj. + to do”，B 查形式主语“of / for 判据”，C 查“It is + 过去分词 + that 从句”！',
    explanation:
      '① 诊断 A 项（正确）：谓语动词 find 后接形式宾语 it、形容词宾补 helpful 以及真正宾语不定式 to summarize...，完美符合“find + it + adj. + to do sth”结构。\n② 诊断 B 项（错误）：careless（粗心大意的）描述的是 Simon 这个人的行事品质（可以说 Simon was very careless），逻辑主语前必须用介词 of，写成 for Simon 错误。\n③ 诊断 C 项（正确）：“It is reported + that 从句（据报道……）”是标准的形式主语从句模型，It 作形式主语，后面 that 引导的完整陈述句作真正主语，时态与语序完全正确。\n④ 诊断 D 项（错误）：动词 make 后的形式宾语只能用 it，写成 make that easy 犯了代词偷换错误，应改为 make it easy。综上所述，正确选项为 A、C。',
    pitfall_summary:
      '最容易多选 D 项或 B 项：中文常说“使那件事变得容易”，导致学生觉得 make that easy 很顺口，却忘了英语形式宾语规则“唯 it 独尊，拒用 this / that”。',
    core_understanding:
      '形式词 It 的三大舞台全覆盖：① 替不定式作主语（It is adj. of/for sb to do）；② 替 that 从句作主语（It is said / reported / believed that...）；③ 替不定式作宾语（find / make / think / feel / consider it adj. to do）。',
    extension_tip:
      '家长追问：C 项的“It is reported that...”如果把 reported 换成“据说”或“人们相信”，分别该换哪两个过去分词？（答：“据说”用 It is said that...；“人们相信/普遍认为”用 It is believed that...！）',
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
      '认准句型“It is one\'s turn...（轮到某人做某事了）”：它属于常规形式主语模型，句末真正主语要用动词不定式还是动名词？',
    solving_tip:
      '圈出句中标志词“it is your turn（轮到你……）”，回忆名词型形式主语（one\'s turn / one\'s duty / a good idea）后接的非谓语形式！',
    explanation:
      '① 读懂句意：“请不要插队——今天轮到你擦化学实验室的桌子了。”\n② 识别形式主语模型：句中“it is your turn + ___”属于典型的“It is one\'s turn / duty + to do sth（轮到某人做某事 / 做某事是某人的职责）”结构；句首的 it 是形式主语，后面必须用动词不定式短语作真正主语。\n③ 核对词形：括号内给出动词原形 clean，加上不定式符号 to 构成 to clean（切勿与 take turns doing sth“轮流做某事”混淆！当用 It\'s one\'s turn 开头时固定接 to do）。\n④ 代入检验：it is your turn to clean the chemistry lab tables today 语法严密自然。',
    pitfall_summary:
      '学生常把两个“轮流/轮到”短语记串：看到 turn 就想起 take turns doing sth 而误填 cleaning，忽略了“It\'s one\'s turn + to do sth”中 turn 是名词（轮次），后面必须用不定式作真正主语。',
    core_understanding:
      '成对对比记忆永不混：① It\'s one\'s turn to do sth（今天轮到某人做某事，It 形式主语配 to do）；② sb take(s) turns doing / to do sth（大家轮流做某事）。同样地：It takes sb time to do 对比 sb spend(s) time doing！',
    extension_tip:
      '家长追问：如果接着加一句“打扫实验室花了她二十分钟（It took her twenty minutes ___ the lab）”，空格依然填 to clean 吗？如果换成“She spent twenty minutes ___ the lab”呢？（答：It took 句型依然填 to clean；换成 She spent 句型就要改成动名词 cleaning！）',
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
      '仔细检查形式宾语 it 后面的词 easily：在这个 SVOC 句子骨架里，这个位置充当的是状语还是宾语补足语？该用副词还是形容词？',
    solving_tip:
      '先划出五虎将结构“think + it + ___ + to learn...”，立刻拿放大镜盯住 it 后面的词尾是不是多长了一条“-ly”尾巴！',
    explanation:
      '① 拆解句子成分：主语 Most beginners，谓语 think，形式宾语 it（指代句末真正宾语 to learn basic Python commands...），紧跟在 it 后面的词在句中充当“宾语补足语（Object Complement）”。\n② 找出核心语法错误：原句在形式宾语 it 后面写了副词 easily！在英语 SVOC（主+谓+宾+宾补）结构中，宾语补足语用来补充说明宾语 it（即“通过互动游戏学基础 Python 命令这件事”）的特征——“这件事是容易的（It is easy）”，必须使用形容词 easy，绝不能用修饰动作方式的副词 easily。\n③ 正确修改写法：将副词 easily 改为形容词 easy，即“Most beginners think it easy to learn basic Python commands with interactive games.”。\n④ 结论判定：原句误将宾语补足语形容词写成了副词，故判断为“错误（false）”。',
    pitfall_summary:
      '这是初中生写英语作文和做改错题最高频的隐蔽错误：看到前面有实义动词 think / make / find，就条件反射以为“动词后面配副词”，结果错写成 think it easily / make it possiblely。',
    core_understanding:
      '判断 SVOC 宾补用形容词的规则：把“宾语 + 宾补”单独拎出来加个 is——可以说“It is easy（它是容易的）”，绝不能说“*It is easily”，所以宾补位置雷打不动用形容词！',
    extension_tip:
      '家长追问：如果不用 think it easy 形式宾语，想改写成 think 接宾语从句“大多数初学者认为学基础 Python 命令是容易的”，应该怎么说？（答：Most beginners think (that) it is easy to learn basic Python commands... 从句里有了系动词 is，后面就更清楚必须用形容词 easy 了！）',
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
      '严格按照“主语 + 五虎将谓语（thinks）+ 形式宾语与宾补（it + adj. + for sb）+ 真正宾语（to do）+ 时间状语”的顺序拼装！',
    solving_tip:
      '先找大写开头的“主语 + 谓语动词 thinks”，紧接着放占位的“形式宾语 it + 形容词宾补 (+ for sb)”，再接真正宾语“to do”，最后用带句号的时间状语收尾！',
    explanation:
      '① 确定主谓排头兵：c4（Our English teacher thinks）以大写首字母开头，包含全句主语和五虎将谓语动词 thinks，排第 1 位。\n② 紧接形式宾语与宾补：谓语动词 thinks 后不能直接跟长不定式，必须先放形式宾语 it、形容词宾补 helpful 以及不定式的逻辑主语 for us，故 c2（it helpful for us）排第 2 位。\n③ 衔接真正宾语不定式：在逻辑主语 for us 之后自然引出真正宾语不定式短语“大声朗读”，故 c1（to read aloud）排第 3 位。\n④ 时间状语收尾：c3（every morning.）作时间状语修饰 read aloud 且带有句末句号，排第 4 位。完整句子为：Our English teacher thinks it helpful for us to read aloud every morning.',
    pitfall_summary:
      '容易排错的顺序是把 c1（to read aloud）直接塞到 thinks 后面变成“*thinks to read aloud it helpful...”，违背了形式宾语“先用 it 占位接宾补，再把真正宾语 to do 挪到后面”的核心规则。',
    core_understanding:
      '背熟这一条语序链条：“主语 + find/think/make/feel/consider + it + adj./n. (+ for sb) + to do sth (+ 时间/地点状语)”——只要顺序锁死，连词成句和书面表达造句都能一次写对。',
    extension_tip:
      '家长追问：在这个排好的句子里，为什么 helpful 后面配的是 for us 而不是 of us？（答：因为 helpful 评价的是“每天早上大声朗读这件事”对我们有帮助，而不是夸奖我们乐于助人，所以逻辑主语用 for us！）',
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
      '避开干扰项 that（形式宾语绝不用 that）！再区分 brave（评人勇气 → of）、dangerous（评事危险 → for）以及 no good 后的动名词！',
    solving_tip:
      '前两句看形容词评人还是评事分清 of 与 for；第 3 句抓特例短语 no good；第 4 句抓五虎将动词 makes 后的唯一形式宾语代词！',
    explanation:
      '① 配对第 1 句（l1 → r3）：形容词 brave（勇敢的）评价的是年轻消防员的内在品质（The young firefighter was brave），逻辑主语前必须用介词 of。\n② 配对第 2 句（l2 → r5）：形容词 dangerous（危险的）评价的是“冬天在薄河冰上滑冰这件事”本身的客观危险性，而非说孩子们很危险，因此必须用介词 for。\n③ 配对第 3 句（l3 → r1）：固定句型“It is no good / no use + V-ing”表示“做某事没有好处/没有用”，后接动名词 staying（stay up late 熬夜）。\n④ 配对第 4 句（l4 → r4）：动词 makes 后跟形容词比较级宾补 easier 和真正宾语不定式 to stay focused...，中间缺形式宾语占位词 it（排开典型中式直译干扰项 r2 that）。',
    pitfall_summary:
      '最容易犯下两处错误：① 在 l4 中把干扰项 that 当成形式宾语选进去（误配 make that easier）；② 把 l1 和 l2 的 of / for 搞混，误以为只要翻译成“对某人来说”就全选 for。',
    core_understanding:
      '这四句话浓缩了九上 Unit 2 It 专章的四根顶梁柱：评人品格用 of、评事性质用 for、no good/use 特例接 doing、形式宾语五虎将只认 it 不认 that！',
    extension_tip:
      '家长追问：第 4 句里的比较级 easier 是形容词还是副词？能不能换成副词比较级 more easily？（答：easier 是形容词 easy 的比较级，作宾语 it 的补足语完全正确；绝不能换成副词比较级 more easily！）',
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
          '漏掉了必不可少的形式宾语 it，及物动词 consider 后直接跟形容词宾补和长不定式会导致宾语空缺的严重病句。',
      },
      {
        key: 'B',
        label:
          '把第 3 步改为：只把指示代词 that 换成 it，保留副词写成 We consider it necessarily to read popular science articles for half an hour every day.',
        misconception:
          '虽然换对了形式宾语 it，但宾语补足语用来补充说明宾语 it 的性质状态，必须用形容词 necessary，严禁用副词 necessarily。',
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
          '在常规“consider / find / make + it + necessary”结构中（非 no use / no good 特例），真正宾语应使用动词不定式 to read 而非动名词 reading。',
      },
    ],
    correct_option: 'C',
    misconception_hint:
      '紧盯第 3 步里的“that necessarily”：形式宾语占位词能用 that 吗？宾语补足语能带 -ly 副词后缀吗？两处病灶要一次改正！',
    solving_tip:
      '顺着 4 步逐一核查：第 1 步选词、第 2 步提不定式都没问题，一到第 3 步立刻发现“that”和“necessarily”同时违反了形式宾语两大规则！',
    explanation:
      '① 逐排前两步：第 1 步选用五虎将动词 consider 准确；第 2 步将真正宾语表达为动词不定式短语 to read popular science articles for half an hour every day 也完全正确。\n② 确定最早出错步骤（s3）：第 3 步在拼接 SVOC 骨架时连犯两错——第一，英语中充当形式宾语的占位代词只能是 it，绝不能用指示代词 that；第二，跟在形式宾语后面的宾语补足语说明“读科普文章这件事是必要的”，必须用形容词 necessary，不能用副词 necessarily。\n③ 辨析四个订正选项：A 项漏掉了形式宾语 it；B 项未把副词 necessarily 改回形容词 necessary；D 项无故把真正宾语不定式 to read 改成了动名词 reading；唯有 C 项同时修正为 consider it necessary to read...，故选 C。',
    pitfall_summary:
      '学生改错时常常“顾头不顾尾”——只看出了 that 要改成 it 就匆忙选了 B，却漏看了紧挨着的副词 necessarily 同样是严重语法错误。',
    core_understanding:
      '写形式宾语句子前先默念四字真言“it + 形 + to do”：占位必用 it，宾补必用形（或名词），真宾必用 to do（除非遇到 no use / no good 特例才用 doing）。',
    extension_tip:
      '家长追问：如果不用形式宾语，想把小琳这句话改成形式主语开头（It is...），整句话该怎么说？（答：It is necessary for us to read popular science articles for half an hour every day. 注意 necessary 评事配 for us！）',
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
          '头号陷阱：把中文“一定不是/绝不可能是”直译成了 mustn\'t；英语中 mustn\'t 永远只表示“禁止、不许”，有反证的否定推测必须用 can\'t。',
      },
      {
        key: 'C',
        label: 'can\'t; can\'t',
        misconception:
          '第一空选对了，但第二空结合“长得一模一样且利奥不在本地”推断“准是他的双胞胎弟弟卢卡斯”，属于高度肯定的推测，应用 must 而非 can\'t。',
      },
      {
        key: 'D',
        label: 'might not; mustn\'t',
        misconception:
          '“一小时前已坐飞机去成都”是 100% 排除利奥的确凿证据而非半信半疑的 might not；且第二空 mustn\'t 既不能表否定推测更不能表肯定推测。',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '先圈出关键证据句“He flew to Chengdu an hour ago（一小时前飞去成都了）”确定 0% 否定推测词，再看“双胞胎弟弟”确定 100% 肯定推测词！',
    explanation:
      '① 读懂对话逻辑：“——看！那边打乒乓球的男孩长得跟利奥一模一样。——绝不可能是利奥。他一小时前和爸妈坐飞机去成都了。那准是他的双胞胎弟弟卢卡斯。”\n② 突破第一空（0% 否定推测）：后句给出了确凿无疑的反证“一小时前已飞往成都”，完全排除那个男孩是利奥的可能；在英语中表示有把握的否定推测（“绝不可能”）必须用 can\'t，严禁用只表“禁止/不许”的 mustn\'t（排除 B、D）。\n③ 突破第二空（100% 肯定推测）：既然长得和利奥一模一样，而利奥本人又在外地，由此十拿九稳地断定“一定/准是他的双胞胎弟弟卢卡斯”，肯定推测用 must（排除 C）。\n④ 代入核验：It can\'t be Leo... It must be his twin brother Lucas 证据链与情态动词梯度严丝合缝，故选 A。',
    pitfall_summary:
      '九年级情态动词推测题失分率第一名就是误选 B（mustn\'t）：因为肯定推测“一定是”用 must be，很多同学顺着惯性以为反义词“一定不是”就是 mustn\'t be，忘了 must 的否定推测反义词是 can\'t！',
    core_understanding:
      '牢记情态动词“双轨反义词表”：① 表义务规矩时：must（必须）的反面是 needn\'t / don\'t have to（不必），mustn\'t 表示“严禁”；② 表可能性推测时：must（一定）的反面永远是 can\'t（不可能）！',
    extension_tip:
      '家长追问：如果答话人也不确定利奥有没有去成都，只是半信半疑地说“也许是他双胞胎弟弟卢卡斯吧，我也不太确定”，第二空把 must 换成哪三个词都可以？（答：换成 may、might 或 could 都可以，都表示 30%~60% 把握不大的现在推测！）',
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
      '情态动词 must 后面动词用什么形式？belong 后面配哪个介词？人名 Carla 后面还能再加所有格 \'s 吗？',
    solving_tip:
      '用“be + 名词所有格（Carla\'s）”对标转换“belong to + 人本身（Carla）”，特别检查三件事：动词原形、介词 to、去掉尾巴 \'s！',
    explanation:
      '① 对比两种归属表达：原句“must be Carla\'s”使用的是“情态动词 + be + 名词所有格（某人的东西）”结构；同义改写为三空结构，对应的正是“情态动词 + belong to + 某人（属于某人）”。\n② 检查情态动词规则：空格前有情态动词 must，即使主语 This silver flute 是单数名词，后面的实义动词也必须保持原形 belong（绝不能加 -s 写成 belongs，更不能加 be 写成被动语态）。\n③ 检查人名尾巴：belong to 意为“属于（某个人）”，后面直接跟物主本人 Carla，必须把原句 Carla\'s 末尾的所有格“\'s”彻底去掉（否则写成 *belong to Carla\'s 就成了“属于卡拉的东西的”，逻辑重复且语法错误）。\n④ 核对字数与拼写：belong to Carla 恰好三个英文单词，语义完全等价。',
    pitfall_summary:
      '同义句转换最常见的三种扣分写法：① 忘了删掉所有格尾巴写成 belong to Carla\'s；② 受单数主语 flute 影响写成 belongs to Carla；③ 漏掉介词 to。',
    core_understanding:
      '把归属双结构想象成天平两端：“be 动词轻，后面人名必须挂上 \'s 重尾巴（be Carla\'s / hers）；belong to 自身带了介词 to，后面只接干干净净的人名或宾格（belong to Carla / her）！”',
    extension_tip:
      '家长追问：如果把原句里的“Carla\'s”换成名词性物主代词“mine（我的）”，即“This silver flute must be mine.”，改写成 belong to 结构时后面该接哪个代词？（答：必须接第一人称宾格 me，即 must belong to me，绝不能写 must belong to mine 或 I！）',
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
          '问句中的 Could I 只是表委婉客气而非过去时，给出肯定许可时必须回归明确干脆的现在时 can，严禁照搬答成 Yes, you could。',
      },
      {
        key: 'B',
        label: 'Of course you can; needn\'t',
        misconception:
          '第一空答对了，但第二空叮嘱对方“严禁把圆规尖头扎进木课桌里”属于禁止不当行为，应用 mustn\'t（不许），而 needn\'t 只表示“不必”。',
      },
      {
        key: 'C',
        label: 'Of course you can; mustn\'t',
      },
      {
        key: 'D',
        label: 'Sorry, you can\'t; can\'t',
        misconception:
          '后面紧跟着说了“Here you are!（给你！）”，说明米娅爽快同意借出圆规了，与拒绝答语 Sorry, you can\'t 前后自相矛盾。',
      },
    ],
    correct_option: 'C',
    solving_tip:
      '第一空紧盯“Could I...?（客气请求）”配“Here you are!（同意借出）”，套用“问虚答实”规则；第二空区分“禁止扎桌子”该用 mustn\'t 还是 needn\'t！',
    explanation:
      '① 读懂交际场景：“——打扰一下，米娅。我能借你的圆规画几何图吗？——当然可以。给你！只是记住不要把尖头扎进木课桌里。”\n② 突破第一空（委婉请求应答）：问句用“Could I borrow...?”并不是问过去能不能借，而是用 Could 表达礼貌委婉的请求；后句“Here you are!”表明同意借出，肯定授权必须回归直截了当的现在时 can，即 Of course you can（排除照搬 could 的 A 和表拒绝的 D）。\n③ 突破第二空（禁止提醒）：叮嘱借用人“不许/严禁用圆规尖扎木头课桌”，这正是情态动词 mustn\'t 的本职工作——表示“禁止、不要”（排除只表示“没必要去扎”的 B 项 needn\'t）。\n④ 综合核对：第一空 Of course you can 礼貌得体，第二空 mustn\'t 准确表达禁令，故选 C。',
    pitfall_summary:
      '不少同学做口语交际题喜欢“用什么词问就用什么词答”（看到 Did 答 did，看到 Was 答 was），结果一看到 Could I...? 就中计选了 A（Yes, you could），忘了委婉请求问答是不对称的！',
    core_understanding:
      '这道题把九年级两处高频辨析串在了一起：① Could I...? 问句里 could 是“礼貌滤镜”，答句给准话必须摘掉滤镜回 can / can\'t；② mustn\'t 不管推测，专管像“不许扎课桌、不许闯红灯”这样的禁止事项！',
    extension_tip:
      '家长追问：如果米娅自己正画到一半没法借，想礼貌拒绝，应该回答“No, you couldn\'t.”还是“Sorry, you can\'t. I\'m using it right now.”？（答：必须答 Sorry, you can\'t. I\'m using it right now. 既回归了 can\'t，又比生硬的 No 更符合英语礼貌交际习惯！）',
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
          '情态动词 must 后面必须跟动词原形 belong，即便主语 It 是第三人称单数也严禁加 -s 写成 belongs。',
      },
      {
        key: 'B',
        label: 'Please keep your voice down—Dad must be sleeping in the bedroom after his night shift.',
      },
      {
        key: 'C',
        label: 'This English-Chinese dictionary can\'t be belonged to me; mine has a green cover.',
        misconception:
          '不及物动词短语 belong to 永远没有被动语态，绝不能写成 be belonged to，应改为 can\'t belong to me 或 can\'t be mine。',
      },
      {
        key: 'D',
        label: 'We aren\'t sure where the little cat went, so it might be hiding behind those flowerpots.',
      },
    ],
    correct_options: ['B', 'D'],
    misconception_hint:
      '重点排查两类高频病句：① 情态动词后有没有偷加三单 -s？② belong to 有没有被错写成被动语态 be belonged to？再看“情态动词 + be doing”表此刻正在进行的推测！',
    solving_tip:
      '逐项检查情态动词后的动词形态：凡是见到 belongs（加了 s）或 be belonged to（伪被动）立刻一票否决；见到“must / might + be + V-ing”核对语境是否推测正在进行的动作！',
    explanation:
      '① 诊断 A 项（错误）：情态动词 must 后接任何主语都必须使用动词原形，写成 must belongs 违反了情态动词规则，应改为 must belong to Grace。\n② 诊断 B 项（正确）：由前句“请小声点”和后句“上完夜班”可高度确信爸爸此刻“一定正在卧室睡觉”，使用“must + be + V-ing（must be sleeping）”对正在进行的动作作肯定推测，非常地道。\n③ 诊断 C 项（错误）：belong to（属于）是不及物动词短语，英语中严禁使用被动形式 be belonged to，应改为 can\'t belong to me。\n④ 诊断 D 项（正确）：前半句 We aren\'t sure 给出不确定信号，后半句用“might + be + V-ing（might be hiding）”推测小猫此刻“可能正躲在那些花盆后面”，完全正确。故正确选项为 B、D。',
    pitfall_summary:
      '学生常出现两类误判：① 受中文“被归属于我”影响看不出 C 项 be belonged to 的错误；② 不熟悉“情态动词 + be doing”结构，误以为 must / might 后面只能接单个实义动词原形而漏选 B、D。',
    core_understanding:
      '情态动词表推测不仅能接“原形”猜常态（must be tired / might know her），还能接“be + V-ing”猜此时此刻正在上演的动作（must be sleeping / might be hiding / can\'t be joking）——本质上 be 依然是动词原形！',
    extension_tip:
      '家长追问：把 B 项“爸爸一定正在卧室睡觉”改成 0% 否定推测“爸爸绝不可能正在睡觉，我刚看见他在阳台浇花”，该怎么改？（答：把 must 换成 can\'t 即可：Dad can\'t be sleeping in the bedroom...！）',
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
      '看清楚空格前面是介词 to（belong to ___）而不是系动词 be！介词 to 后面应该接人称代词宾格，还是名词性物主代词 hers？',
    solving_tip:
      '一眼锁死空格前紧挨着的“belong to”——to 是介词，介词后面接“她这个人”的宾格，不要写成“她的东西”hers！',
    explanation:
      '① 读懂句意：“椅子上那条厚羊毛围巾一定属于她，因为早会时她正戴着这条围巾。”\n② 辨析 belong to 与 be 后的代词差异：如果前面是 must be ___，表达“一定是她的（围巾）”，需要填名词性物主代词 hers；但本题空格前是“must belong to ___”，意为“一定属于她（这个人）”，其中 to 是介词。\n③ 变形括号代词：介词 to 后面必须跟人称代词的宾格形式作介词宾语，主格代词 she 的宾格是 her（形容词性物主代词虽同形，此处语法功能为宾格代词 her，绝不能加 -s 写成名词性物主代词 hers，也不能保留主格 she）。\n④ 代入复核：must belong to her 语法严密，与后句证据完全呼应。',
    pitfall_summary:
      '这道题看着只有一个词，却是中考填空超高频易错点：近一半粗心的同学看到猜东西是谁的就顺手写 hers，造出“*belong to hers（属于她的东西）”的典型病句。',
    core_understanding:
      '四组人称归属代词对照速记表：① belong to me ⇄ be mine；② belong to him ⇄ be his（唯独他两个同形）；③ belong to her ⇄ be hers；④ belong to us / them ⇄ be ours / theirs！',
    extension_tip:
      '家长追问：快速抢答——如果把括号里的 (she) 换成 (they)，在“must belong to ___”和“must be ___”里分别填哪两个词？（答：belong to 后面填宾格 them；must be 后面填名词性物主代词 theirs！）',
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
      '别一看到 might 就当成“过去时”！想一想：在表示不确定推测（30%~50%可能）时，might 和 could 能不能用来猜测现在或将来的事情？',
    solving_tip:
      '先圈出问句的时间词 next Saturday（下周六）和答句的犹豫信号词 I\'m not sure yet，再回忆推测用法中 might 的真实身份！',
    explanation:
      '① 分析对话语境：问句询问“下周六我们班将在哪里举办爱心义卖书展”（将来时间 next Saturday），答句先说“I\'m not sure yet（我还不确定）”，接着给出把握不大的推测“如果天气好，我们可能会在学校庭院里举办”。\n② 核验 might 的时态与推测功能：很多同学死记硬背“might 是 may 的过去式”，误以为句中有 next Saturday 就不能用 might；实际上，在九年级“情态动词表可能性推测”体系中，might 和 could 都可以直接用于现在或将来的语境，它们并不表示过去时间，而是表示比 may 更委婉、更不太确定的可能性（“也许、没准儿”）。\n③ 核验条件从句时态：if 引导的条件状语从句“if the weather is fine”使用一般现在时表将来，主句用情态动词 might + 原形 hold 表不确定的将来推测，语法完全规范。\n④ 结论判定：该对话情态动词与时态搭配完全正确，故判断为“正确（true）”。',
    pitfall_summary:
      '最常见的误判就是犯“过去式刻板印象”错误：看到 next Saturday + might 就误判为时态冲突选 false，忘了只有宾语从句时态呼应里的 might 才表过去，独立句表推测时 might 说的就是现在和将来！',
    core_understanding:
      '记住推测家族里两个“看似过去、实则现在/将来”的特工词——might 和 could：说“It might / could snow tomorrow（明天没准会下雪）”百分百地道，它们降低的是“确定度”，不是把时间倒回昨天！',
    extension_tip:
      '家长追问：如果在这句里想表达“如果明天一直下大雨，我们也有可能不在露天庭院办（可能不办）”，能用 couldn\'t hold 吗？还是该用 might not hold？（答：必须用 may not / might not hold 表“可能不”！因为 couldn\'t / can\'t 一旦变否定就成了 0%“绝不可能/办不成”，不再是半信半疑的“可能不”了！）',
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
      '对眼前正在发生的动作作肯定推测，主干公式是“主语（含后置介词短语定语）+ must be + V-ing + 目的不定式”！',
    solving_tip:
      '先找感叹提示词“Look!”开头的完整主语块，紧接着搭好正在进行推测的核心“must be + V-ing”，最后接追赶的目标宾语收尾！',
    explanation:
      '① 确定句首观察信号与主语：c3（Look! The girl in sports shoes）以大写提示词 Look! 开头，并给出带介词短语定语的主语“那个穿运动鞋的女孩”，排第 1 位。\n② 搭建情态动词进行态骨架：由 Look! 可知推测的是眼前这一刻正在进行的动作，“一定正在……”结构为 must + 原形 be + 现在分词，故 c4（must be）紧跟主语之后排第 2 位。\n③ 衔接现在分词与目的不定式：must be 后面必须紧跟现在分词 running 构成完整谓语 must be running，后连目的状语 to catch（去赶……），故 c1（running to catch）排第 3 位。\n④ 补全宾语与句号：及物动词 catch 后接宾语 the school bus. 并以句号收束全句，故 c2 排第 4 位。整句为：Look! The girl in sports shoes must be running to catch the school bus.（九下教材核心经典句式迁移）。',
    pitfall_summary:
      '容易排错的地方是漏看 must be 与 running 的绑定关系，或者误以为 must 后面不能跟 be + V-ing 而不知如何安放 c4（must be）。',
    core_understanding:
      '人教版九年级最经典的街头观察推测模型就是“主语 + must / might / could + be + doing sth (+ to do sth)”：既守住了情态动词后接动词原形（be）的规矩，又精准描绘了此刻正在发生的动态画面！',
    extension_tip:
      '家长追问：如果你不太确定她是不是在赶校车，想表达“那个穿运动鞋的女孩可能正在跑着赶校车”，只需把原句中的 must be 换成什么？（答：换成 might be / could be / may be，即 The girl in sports shoes might be running to catch the school bus.）',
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
      '警惕右侧的头号干扰项 mustn\'t（它只表禁止，绝不能配第 2 句的否定推测）！同时留意第 4 句 Could I 委婉提问要用明确的现在时作答！',
    solving_tip:
      '按“证据刻度尺”逐句对号入座：学生证在里面（100% 确凿证据）→ 海鲜严重过敏（0% 反证）→ 没人知道原因（40% 盲猜）→ Could I 客气请求（干脆给许可）！',
    explanation:
      '① 配对第 1 句（l1 → r3）：钱包里有海伦本人的学生证，属于 100% 确凿证据，肯定推测“一定属于海伦”配 must。\n② 配对第 2 句（l2 → r5）：山姆对海鲜严重过敏，提供 100% 排他反证，否定推测“绝不可能是他的”必须配 can\'t（坚决排开只表“禁止”的头号陷阱干扰项 r2 mustn\'t）。\n③ 配对第 3 句（l3 → r1）：前半句 Nobody knows 明确提示大家都不确定原因，对“她可能堵在早高峰车流里了”作把握不大的猜测，配 might。\n④ 配对第 4 句（l4 → r4）：对委婉礼貌请求“could I sit...?”作肯定回答，必须回归明确干脆的现在时许可词 can。',
    pitfall_summary:
      '最容易配错的是 l2：看到中文意思“这个虾仁三明治一定不是他的”，手一滑就配给了 r2（mustn\'t），掉进了本单元最核心的反义词陷阱。',
    core_understanding:
      '做完这组配对就梳理清楚了九年级情态动词四种用法：确凿证据肯定用 must、确凿证据否定用 can\'t、没准瞎猜用 might、客气问 could 答回 can（而 mustn\'t 留给规章禁令）！',
    extension_tip:
      '家长追问：如果想给右侧剩下的那个落单词 mustn\'t 造一个真正正确的句子（还和山姆海鲜过敏有关），该怎么说？（答：Sam is allergic to seafood, so he mustn\'t eat this shrimp sandwich! 意为“山姆不能/严禁吃这个虾仁三明治”——不许吃用 mustn\'t，猜不是他的用 can\'t！）',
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
          '“她今天生病请假在家”是确定反证而非不确定猜测；况且情态动词后永远接动词原形 belong，改成 belongs 属于双重语法错误。',
      },
      {
        key: 'C',
        label:
          '保留第 2 步的 mustn\'t 不变，因为第 2 步没错，真正错在第 3 步应该写成 belong to Linda\'s。',
        misconception:
          '连犯两处错误：mustn\'t 绝不能表否定推测，且第 3 步写 belong to Linda 原本完全正确，加上 \'s 反而变成了病句。',
      },
      {
        key: 'D',
        label:
          '把第 2 步改为 can\'t 的同时，把第 3 步改为被动结构 can\'t be belonged to Linda。',
        misconception:
          '虽然把情态动词改对了 can\'t，却把原本正确的 belong to 错改成了伪被动语态 be belonged to（belong to 绝无被动语态）。',
      },
    ],
    correct_option: 'A',
    misconception_hint:
      '小航在第 3 步的“belong to Linda（原形 + 不加 \'s）”其实写得非常标准！真正从根上选错词的是哪一步？“绝不可能”能用 mustn\'t 吗？',
    solving_tip:
      '从第 1 步往下顺查：主语+后置定语没问题，一看到第 2 步用“mustn\'t”表达“绝不可能”立刻警铃大作——这是否定推测最经典的错词源头！',
    explanation:
      '① 核查第 1 步：主语 The tennis racket 配介词短语后置定语 on the playground 语序地道无误。\n② 找出最早出错步骤（s2）：第 2 步准确判断出了“生病在家”是 0% 可能性的排他确凿证据，但在选词时掉进了中文直译陷阱——误选了只表“禁止、不许”的 mustn\'t！英语中有充分证据的否定推测（“绝不可能”）唯一标准用词是 can\'t（而第 3 步小航写的原形 belong to + 人名 Linda 本身是完全正确的，第 4 步只是延续了第 2 步选错的 mustn\'t）。\n③ 辨析订正选项：B 项误用 might not 且错加三单 -s；C 项不仅没改掉 mustn\'t，还把正确的 Linda 错改成了 Linda\'s；D 项画蛇添足造出了错误的被动语态 be belonged to；唯有 A 项精准指正将 mustn\'t 换成 can\'t（同步得到 can\'t belong to Linda），故选 A。',
    pitfall_summary:
      '不少同学做分步找错题时看到 belong to 就习惯性怀疑第 3 步漏了 \'s 或缺了被动（误选 C、D），反而放过了第 2 步明晃晃的“mustn\'t 表推测”错误。',
    core_understanding:
      '检验自己是否真正过关的两条标准：① 推测题里只要表示“不可能”，百分百用 can\'t，永远不用 mustn\'t；② 归属题里只要用了 belong to，既不准变被动，也不准在人名后加 \'s！',
    extension_tip:
      '家长追问：如果题目不要求用 belong to，让小航改用系动词 be 翻译“那副网球拍绝不可能是琳达的”，该怎么说？（答：The tennis racket on the playground can\'t be Linda\'s. 换成 be 之后，人名 Linda 后面就必须加上所有格 \'s 了！）',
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
