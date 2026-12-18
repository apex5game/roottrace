import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'confirmed',
  reviewer: 'RootTrace 课程扩充教研组（逐题确认）',
  date: '2026-12-10',
};

const TOPICS: Topic[] = [
  {
    id: 'bio.invertebrates-vertebrates',
    subject: 'biology',
    name: '无脊椎动物与脊椎动物类群特征',
    grade: 7,
    stage: '初中',
    module: 'bio_cells_diversity',
    standard:
      '义务教育生物学课程标准（2022年版）主题二“生物的多样性”：概述无脊椎动物（刺胞动物、扁形动物、线虫动物、环节动物、节肢动物等）和脊椎动物（鱼、两栖动物、爬行动物、鸟、哺乳动物）的主要特征，形成结构与功能、生物与环境相适应的观念',
    curriculum_ref:
      '《义务教育生物学课程标准（2022年版）》主题二“生物的多样性”｜人教版（2024）七年级上册第二单元《多种多样的生物》第二章《动物的类群》第一节《无脊椎动物》、第二节《脊椎动物》（P73–97）',
    mastery:
      '能以脊柱有无划分无脊椎动物与脊椎动物，准确采用刺胞动物、线虫动物等2024新教材术语辨析各大动物类群的体形对称、体表结构、呼吸器官、运动方式、体温调节及生殖发育特征，并纠正常见动物“名不副实”归类误区',
    study_guide: {
      concept_plain: '鱼和鲸都会游泳，为什么不属于同一类？给动物分类，要看身体有哪些结构，也要看怎样呼吸、怎样繁殖。先看体内有没有脊柱，也就是一块块脊椎骨连成的长柱。再比较其他特征，就不容易被名字骗了。',
      core_rules: [
        '有脊柱的是脊椎动物，没有的是无脊椎动物。虾有硬壳却没有脊柱，鱼有脊柱。',
        '比较无脊椎动物时，可以看身体有没有分节。蛔虫不分节，蚯蚓有许多相似的体节，蝗虫连足和触角也分节。',
        '鱼用鳃从水里获得氧气，青蛙长大后主要用肺呼吸。青蛙湿润的皮肤也能帮助呼吸。',
        '鸟和哺乳动物都能保持相对稳定的体温，叫恒温动物。鸟有羽毛，哺乳动物的母兽能用乳汁喂幼仔。'
      ],
      steps: [
        '找出有没有脊柱的证据。别把硬壳或硬刺当成脊柱。',
        '看身体的样子。水螅绕着身体中央能分出多组对称的两半，叫辐射对称；涡虫只有左右两侧对称。',
        '比较体表和呼吸器官。蜥蜴有角质鳞片，用肺呼吸，和皮肤裸露的青蛙不同。',
        '核对繁殖特点。例如鲸用肺呼吸，还给幼仔哺乳，这就能把鲸和鱼分开。'
      ],
      pitfall: '别把“会飞”当成鸟的标志。蝙蝠会飞却没有羽毛，企鹅有羽毛却不会飞。还要看动物的身体结构。',
      parent_tip: '把企鹅和蝙蝠的照片放在一起，问“哪一个是鸟？你看的是哪个特征？”企鹅有羽毛，属于鸟类。蝙蝠虽然会飞，却用乳汁哺育幼崽，属于哺乳动物。',
      worked_example: {
        problem: '博物馆展出了墨鱼、大鲵、扬子鳄和蓝鲸。它们都能在水里生活，哪一种没有脊柱？另外三种各属于哪一类？',
        walkthrough: [
          '第一步：先看脊柱。墨鱼就是乌贼，身体柔软，没有脊柱，属于软体动物。其他三种都有脊柱。',
          '第二步：比较大鲵和扬子鳄。大鲵的幼体用鳃呼吸，成体用肺，皮肤也能辅助呼吸。扬子鳄身上有角质甲，用肺呼吸，在陆地上产卵。',
          '第三步：再看蓝鲸。它要浮出水面呼吸空气，幼鲸吃母鲸的乳汁，这是判断它属于哺乳动物的重要依据。'
        ],
        answer: '只有墨鱼没有脊柱。大鲵是两栖动物，扬子鳄是爬行动物，蓝鲸是哺乳动物。'
      },
      mistake_contrast: {
        wrong: '海蜇和海龟都住在海里，所以都是鱼。',
        correct: '海蜇是刺胞动物，海龟是爬行动物。',
        analysis: '生活在同一片海里，身体结构也可能完全不同。海蜇没有脊柱，体表有能刺伤猎物的刺细胞。海龟有脊柱和甲，用肺呼吸。'
      },
      quick_checks: [
        {
          question: '蜘蛛是昆虫吗？',
          answer: '不是。蜘蛛有四对足，昆虫有三对足。'
        },
        {
          question: '青蛙的幼体叫什么？用什么呼吸？',
          answer: '叫蝌蚪，主要用鳃呼吸。'
        }
      ]
    },
    verify: V,
  },
  {
    id: 'bio.microbes-classification',
    subject: 'biology',
    name: '细菌、真菌、病毒与生物分类',
    grade: 7,
    stage: '初中',
    module: 'bio_cells_diversity',
    standard:
      '义务教育生物学课程标准（2022年版）主题二“生物的多样性”：描述细菌、真菌和病毒的主要特征、繁殖方式及与人类生活的关系；学会根据一定特征对生物进行分类，说出从种到界的分类等级及其内在规律',
    curriculum_ref:
      '《义务教育生物学课程标准（2022年版）》主题二“生物的多样性”｜人教版（2024）七年级上册第二单元《多种多样的生物》第三章《微生物》（P98–121）、第四章《生物分类的方法》（P122–134）',
    mastery:
      '掌握细菌和真菌培养四步法与菌落辨析，能从细胞结构（原核、真核、无细胞结构）、营养与生殖方式精准区分细菌、真菌和病毒，熟记常见发酵食品对应菌种，并能运用被子植物分类依据及“界门纲目科属种”等级规律判断生物亲缘关系远近',
    study_guide: {
      concept_plain: '酸奶里的乳酸菌和发面用的酵母菌，名字里都有“菌”，身体结构却不同。乳酸菌的细胞里没有成形的细胞核，酵母菌的细胞里有。病毒连细胞结构都没有。学会比较这些特征，就能分清它们，也能理解科学家为什么要给生物分类。',
      core_rules: [
        '细菌是单细胞的原核生物，也就是没有成形细胞核的生物。一个细菌可以分裂成两个。',
        '真菌有成形的细胞核，属于真核生物。酵母菌只有一个细胞，青霉和蘑菇却由许多细胞构成。',
        '病毒必须在活细胞内才能繁殖。按感染的细胞不同，可以分为动物病毒、植物病毒和细菌病毒。',
        '生物分类单位从大到小是界、门、纲、目、科、属、种。两种生物共同所属的单位越小，通常亲缘关系越近。'
      ],
      steps: [
        '看有没有细胞结构。没有细胞结构，必须依靠活细胞繁殖的，是病毒。',
        '找成形的细胞核。在细菌和真菌中，只有真菌有成形的细胞核。',
        '比较繁殖方式。细菌分裂繁殖，许多真菌能产生孢子，孢子能发育成新个体。',
        '找出两种生物共同所属的最小分类单位。例如同属比同科不同属的亲缘关系更近。'
      ],
      pitfall: '别把芽孢和孢子当成同一回事。有些细菌形成芽孢是为了度过不利时期，数目没有增加。霉菌产生许多孢子却可以繁殖后代。',
      parent_tip: '做酸奶用的乳酸菌和发面用的酵母菌，都叫“菌”。请孩子对照课本插图找细胞核。酵母菌有成形的细胞核，属于真菌。乳酸菌没有成形的细胞核，属于细菌。',
      worked_example: {
        problem: '有三张记录卡。甲没有细胞结构，能感染烟草。乙由许多细胞组成，每个细胞都有成形的细胞核，能长出菌丝。丙只有一个细胞，没有成形的细胞核。怎样把它们分到细菌、真菌和病毒三类中？',
        walkthrough: [
          '第一步：先找没有细胞结构的甲。它能感染烟草，属于植物病毒。',
          '第二步：再看丙。它有细胞，只是没有成形的细胞核，属于细菌。',
          '第三步：最后看乙。组成它的细胞有成形的细胞核，还能长成细长的丝状结构，叫菌丝，符合真菌的特征。'
        ],
        answer: '甲是病毒，乙是真菌，丙是细菌。'
      },
      mistake_contrast: {
        wrong: '细菌没有成形的细胞核，所以没有遗传物质。',
        correct: '细菌有遗传物质，只是没有成形的细胞核。',
        analysis: '细胞核和遗传物质不是一回事。细菌细胞里也有控制遗传的物质，分裂时能传给后代。'
      },
      quick_checks: [
        {
          question: '蘑菇个头不小，也是真菌吗？',
          answer: '是。不能按大小分类，蘑菇由许多有成形细胞核的细胞构成。'
        },
        {
          question: '同科的生物一定同属吗？',
          answer: '不一定。一个科可以包括好几个属。'
        }
      ]
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  {
    from: 'bio.characteristics-microscope',
    to: 'bio.invertebrates-vertebrates',
    strength: 'soft',
    reason: '观察比较各类动物适应水生、陆生或飞行环境的形态结构、呼吸与运动特征，建立在生物基本特征与科学观察方法之上',
    verify: V,
  },
  {
    from: 'bio.cell-division-hierarchy',
    to: 'bio.invertebrates-vertebrates',
    strength: 'soft',
    reason: '理解从低等无脊椎动物到高等哺乳动物器官与系统的分化协作，必须掌握动物体“细胞→组织→器官→系统”的结构层次',
    verify: V,
  },
  {
    from: 'bio.cell-structure-life',
    to: 'bio.microbes-classification',
    strength: 'hard',
    reason: '区分细菌无成形细胞核（原核）、真菌有成形细胞核（真核）、无叶绿体异养以及病毒无细胞结构，直接以细胞基本结构与功能为对照基准',
    verify: V,
  },
  {
    from: 'bio.algae-plants-groups',
    to: 'bio.microbes-classification',
    strength: 'soft',
    reason: '依据有无种子、果皮、根茎叶和输导组织对藻类与植物进行二歧分类，必须先熟练掌握藻类、苔藓、蕨类、裸子与被子植物的特征',
    verify: V,
  },
  {
    from: 'bio.invertebrates-vertebrates',
    to: 'bio.microbes-classification',
    strength: 'soft',
    reason: '依据脊柱有无、体温是否恒定及生殖呼吸方式将动物从种到界归类定位，必须先掌握无脊椎动物与脊椎动物各大类群的核心特征',
    verify: V,
  },
];

const QUESTIONS: Question[] = [
  // bio.invertebrates-vertebrates (12 questions)
  {
    id: 'q.bio.invertebrates-vertebrates.1',
    topic_id: 'bio.invertebrates-vertebrates',
    role: 'primary',
    question_type: 'choice',
    prompt: '下面对无脊椎动物的描述，哪一项完全正确？',
    options: [
      { key: 'A', label: '水螅是刺胞动物，身体两侧对称，有口有肛门', misconception: '觉得水螅也像人一样左右对称，食物和残渣各走一个开口。' },
      { key: 'B', label: '蛔虫是线虫动物，身体细长呈圆柱形，体表有角质层，有口有肛门' },
      { key: 'C', label: '蚯蚓是环节动物，身体分节，靠气门和气管呼吸', misconception: '以为蚯蚓和蝗虫都叫“虫”，呼吸的结构也一样。' },
      { key: 'D', label: '蝗虫是节肢动物，体表的外骨骼能随身体一起长大', misconception: '以为外骨骼和皮肤一样，身体长大时也能跟着长。' }
    ],
    correct_option: 'B',
    solving_tip: '先看身体有没有分节，再核对呼吸方式和体表结构。',
    explanation: '①水螅的身体呈辐射对称，有口无肛门，A把这两处都说错了。②蚯蚓靠湿润的体壁呼吸，不靠气管，C错。蝗虫的外骨骼限制生长，需要蜕皮，D错。③蛔虫身体细长，外有保护身体的角质层，前端有口，后端有肛门，选B。',
    pitfall_summary: '别看到“身体分节”就选蚯蚓那项，还要检查它靠什么呼吸。',
    core_understanding: '同样叫虫，蛔虫身体不分节，蚯蚓身体分节，蝗虫的足和触角也分节。',
    extension_tip: '蝉蜕是蝉留下的什么结构？（答：长大时蜕下的外骨骼。）',
    math_check: { kind: 'rule_verified', rule_note: '核验人教版（2024）七上第二单元第二章第一节无脊椎动物类群核心特征定义' },
    verify: V,
  },
  {
    id: 'q.bio.invertebrates-vertebrates.2',
    topic_id: 'bio.invertebrates-vertebrates',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt: '动物学上，按体内有没有由多块脊椎骨连接成的______，可以把动物分成脊椎动物和无脊椎动物。',
    accepted_answers: [ '脊柱', '脊梁骨', '脊梁', '脊椎柱' ],
    placeholder: '填写结构名称',
    solving_tip: '注意“多块”和“连接成”，要填的是整个结构的名称。',
    explanation: '①摸一摸自己背部的正中间，能摸到一排突起。它们属于一块块脊椎骨。②这些骨头连在一起，组成支撑身体的脊柱。鱼和人都有脊柱，蚯蚓没有。③题目问的是连接起来的整体，不是其中的一块骨头，所以填脊柱。',
    pitfall_summary: '别写成脊椎骨。题目已经给出小块骨头的名字，问的是整体。',
    core_understanding: '区分脊椎动物和无脊椎动物，要看体内有没有脊柱，不是看身体摸起来硬不硬。',
    extension_tip: '螃蟹外面有硬壳，算脊椎动物吗？（答：不算，硬壳不是脊柱。）',
    math_check: { kind: 'rule_verified', rule_note: '核验课本P73无脊椎动物与脊椎动物划分的唯一结构基准“脊柱”' },
    verify: V,
  },
  {
    id: 'q.bio.invertebrates-vertebrates.3',
    topic_id: 'bio.invertebrates-vertebrates',
    role: 'practice',
    question_type: 'choice',
    prompt: '下面哪一项既分对了动物的类群，又说对了理由？',
    options: [
      { key: 'A', label: '乌龟既能游泳又能上岸，所以和青蛙一样是两栖动物', misconception: '按“两栖”两个字的意思，把能上岸又能下水的都算进去。' },
      { key: 'B', label: '蓝鲸在海里生活，用鳃呼吸，所以是鱼', misconception: '以为生活在海里的大型动物都能用鳃呼吸。' },
      { key: 'C', label: '蝙蝠的前肢变成了翼，能飞，所以是鸟', misconception: '把会飞当成了鸟才有的特点，忘了看有没有羽毛。' },
      { key: 'D', label: '蜥蜴体表有角质鳞片，用肺呼吸，在陆地上产有卵壳的卵，属于爬行动物' }
    ],
    correct_option: 'D',
    solving_tip: '先把住在哪里、会怎样运动放在一边，看看它怎么呼吸和繁殖。',
    explanation: '①乌龟有甲，用肺呼吸，属于爬行动物，能下水不是两栖动物的判断标准，A错。②蓝鲸用肺而不是鳃呼吸，B错。蝙蝠虽会飞，却没有羽毛，还能哺乳，C错。③蜥蜴有角质鳞片，用肺呼吸，在陆地产有卵壳的卵，符合爬行动物的特点，选D。',
    pitfall_summary: '不要只看生活环境。鲸要到水面换气，正是它用肺呼吸的线索。',
    core_understanding: '动物在相同环境里可以有相似的外形，分类还要比较体表、呼吸和繁殖方式。',
    extension_tip: '海龟在哪里产卵？（答：海龟虽然常在海中活动，却要到陆地上产卵。）',
    math_check: { kind: 'rule_verified', rule_note: '核验两栖动物、爬行动物、鸟类与哺乳动物的核心分类鉴别标准' },
    verify: V,
  },
  {
    id: 'q.bio.invertebrates-vertebrates.4',
    topic_id: 'bio.invertebrates-vertebrates',
    role: 'practice',
    question_type: 'true_false',
    prompt: '判断正误：鸟的气囊与肺相通。吸气时在肺里进行气体交换，呼气时改在气囊里进行气体交换。',
    correct_boolean: false,
    solving_tip: '把气体暂时存在哪里和气体在哪里与血液交换分开想。',
    explanation: '①鸟的气囊像暂时存放空气的袋子，跟肺相通，能辅助呼吸。②吸气时，一部分空气进入肺里进行气体交换，还有一部分进入气囊。③呼气时，气囊中的空气又经过肺，气体交换仍在肺里进行。所以这句话是错的。',
    pitfall_summary: '别把气囊当成第二个肺。气囊能存气，但不能代替肺交换气体。',
    core_understanding: '鸟吸气和呼气时肺里都能进行气体交换，有利于满足飞行时对氧气的需要。',
    extension_tip: '鸟飞行时为什么需要较多氧气？（答：胸肌活动强，需要消耗较多能量。）',
    math_check: { kind: 'rule_verified', rule_note: '核验课本鸟类呼吸特征：用肺呼吸，气囊辅助呼吸，气囊无气体交换功能' },
    verify: V,
  },
  {
    id: 'q.bio.invertebrates-vertebrates.5',
    topic_id: 'bio.invertebrates-vertebrates',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '关于鸟和哺乳动物，下面哪些说法正确？（多选）',
    options: [
      { key: 'A', label: '所有哺乳动物都有门齿、犬齿和臼齿三种牙齿', misconception: '看过狼的牙齿，就以为兔等哺乳动物也都有这三种牙。' },
      { key: 'B', label: '鸟和哺乳动物通常能保持相对稳定的体温，属于恒温动物' },
      { key: 'C', label: '绝大多数哺乳动物胎生、哺乳，有利于提高后代的成活率' },
      { key: 'D', label: '家鸽前肢变成翼，有些骨内部中空，发达的胸肌能牵动两翼飞行' }
    ],
    correct_options: [ 'B', 'C', 'D' ],
    solving_tip: '先用家兔的牙齿检查“所有”，再看其他特点各有什么用。',
    explanation: '①家兔有切断食物的门齿和磨碎食物的臼齿，没有犬齿，A错。②鸟和哺乳动物的体温通常比较稳定，B对。胎生时胚胎在母体内发育，出生后还有乳汁，C对。③家鸽有些骨内部中空，有助于减轻体重，胸肌能牵动翼，D对。选B、C、D。',
    pitfall_summary: '别把狼的牙齿当成所有哺乳动物的样子。比较家兔和狼就能发现区别。',
    core_understanding: '牙齿的形状和食物有关，鸟的骨骼、肌肉和翼也与飞行相适应。',
    extension_tip: '狼发达的犬齿有什么用？（答：能帮助狼撕裂食物，家兔没有这种牙。）',
    math_check: { kind: 'rule_verified', rule_note: '核验鸟类适于飞行特征、恒温动物范围及哺乳动物牙齿分化与胎生哺乳意义' },
    verify: V,
  },
  {
    id: 'q.bio.invertebrates-vertebrates.6',
    topic_id: 'bio.invertebrates-vertebrates',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt: '托盘里有4只蝗虫、2只七星瓢虫和3只蜘蛛，足都完整。已知蜘蛛有4对足。只数其中昆虫的足，一共有多少条？请按条数作答。',
    correct_value: '36',
    unit: '条',
    input_hint: '填写纯整数（注意“三对足”换算为单条足的数量）',
    solving_tip: '先数有几只昆虫，再把每只昆虫的三对足换成条数。',
    explanation: '①蝗虫和七星瓢虫都是昆虫。蜘蛛有四对足，不是昆虫，不计入总数。②托盘里有4＋2＝6只昆虫。每只昆虫有三对足，一对是两条，所以每只有3×2＝6条足。③把昆虫只数乘以每只的足数，6×6＝36，答案是36条。',
    pitfall_summary: '把6乘3得到的是18对。题目按条数作答，还要把对数乘2。',
    core_understanding: '昆虫成虫有三对足。统计某类动物的结构数量，先确定哪些动物属于这一类。',
    extension_tip: '若托盘里再放一只足完整的蜜蜂，昆虫共有多少条足？（答：36＋6＝42条。）',
    math_check: { kind: 'rational_eval', expression: '(4 + 2) * 3 * 2', expected: '36' },
    verify: V,
  },
  {
    id: 'q.bio.invertebrates-vertebrates.7',
    topic_id: 'bio.invertebrates-vertebrates',
    role: 'practice',
    question_type: 'step_order',
    prompt: '观察鲫鱼呼吸时，从水进入鱼口开始，按水经过的先后顺序排列。',
    items: [
      { id: 's1', label: '水流过鳃丝时，氧进入血液，血液里的二氧化碳进入水中' },
      { id: 's2', label: '鱼张口，水从口进入' },
      { id: 's3', label: '水从鳃盖后缘流出' },
      { id: 's4', label: '水到达两侧的鳃，流向许多细长的鳃丝' }
    ],
    correct_order: [ 's2', 's4', 's1', 's3' ],
    solving_tip: '跟着一滴水走，先找入口和出口，再看它在鳃上经过哪里。',
    explanation: '①水先从鱼口进入，流到头部两侧的鳃。鳃上有许多细长的鳃丝。②鳃丝里有很多很细的血管，叫毛细血管。水中的氧进入血液，血液中的二氧化碳进入水里。③水最后从鳃盖后缘流出。顺序是口进水、到达鳃丝、交换气体、鳃盖后缘出水。',
    pitfall_summary: '别以为鱼把呼吸用的水都吞进了肚子。注意观察鳃盖后缘的出水处。',
    core_understanding: '鱼用鳃从水中获得氧气，水流经鳃丝时还带走血液排出的二氧化碳。',
    extension_tip: '流出的水和流入的水相比，哪种气体减少了？（答：溶在水中的氧气减少了。）',
    math_check: { kind: 'rule_verified', rule_note: '核验课本P82-83鱼的呼吸观察实验水流路径与鳃丝毛细血管气体交换顺序' },
    verify: V,
  },
  {
    id: 'q.bio.invertebrates-vertebrates.8',
    topic_id: 'bio.invertebrates-vertebrates',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '把每种动物和它所属的类群及特点配起来。',
    left_items: [
      { id: 'l1', label: '水螅' },
      { id: 'l2', label: '涡虫' },
      { id: 'l3', label: '河蚌' },
      { id: 'l4', label: '青蛙' }
    ],
    right_options: [
      { id: 'r1', label: '两栖动物：幼体用鳃呼吸，成体用肺呼吸，皮肤辅助呼吸' },
      { id: 'r2', label: '爬行动物：体表有角质鳞片或甲，用肺呼吸' },
      { id: 'r3', label: '刺胞动物：身体呈辐射对称，有刺细胞' },
      { id: 'r4', label: '软体动物：身体柔软，大多数有贝壳' },
      { id: 'r5', label: '扁形动物：身体两侧对称，背腹扁平' }
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r5' },
      { left_id: 'l3', right_id: 'r4' },
      { left_id: 'l4', right_id: 'r1' }
    ],
    solving_tip: '先找刺细胞、贝壳等明显特点，再比较身体形状和呼吸方式。',
    explanation: '①水螅的触手上有刺细胞，能帮助捕食，属于刺胞动物。涡虫背腹扁平，左右对称，属于扁形动物。②河蚌的身体柔软，有两片贝壳保护，属于软体动物。③青蛙的幼体用鳃呼吸，成体用肺和皮肤呼吸，配两栖动物。没有一种配爬行动物。',
    pitfall_summary: '水螅和涡虫都有口无肛门，不能只比这一点，还要看身体怎样对称。',
    core_understanding: '给动物分类时，几种动物可能共有一个特征，比较多个特征才能分得更清楚。',
    extension_tip: '海葵的触手上也有刺细胞，它和谁同类？（答：和水螅同属刺胞动物。）',
    math_check: { kind: 'rule_verified', rule_note: '核验刺胞动物、扁形动物、软体动物与两栖动物的代表生物及定义特征一一对应关系' },
    verify: V,
  },
  {
    id: 'q.bio.invertebrates-vertebrates.9',
    topic_id: 'bio.invertebrates-vertebrates',
    role: 'practice',
    question_type: 'error_spot',
    prompt: '小华观察一条有明显环带的成年蚯蚓。请找出记录中最早出错的一步，并选出正确的改法。',
    steps: [
      { id: 's1', label: '蚯蚓有许多相似的环形体节。靠近较宽的环带的一端是前端。' },
      { id: 's2', label: '蚯蚓腹面有细小的刚毛，能配合肌肉运动。' },
      { id: 's3', label: '观察时要擦干体表的黏液，免得堵住蚯蚓的气门。' },
      { id: 's4', label: '蚯蚓没有脊柱，属于环节动物。观察后把它放回原来的湿土里。' }
    ],
    error_step_id: 's3',
    correction_options: [
      { key: 'A', label: '第1步改为：远离环带的一端才是前端。', misconception: '觉得较宽的环带像一条腰带，应该靠近尾部。' },
      { key: 'B', label: '第2步改为：只靠刚毛就能运动，不需要肌肉。', misconception: '把刚毛当成了能单独迈步的小脚。' },
      { key: 'C', label: '第3步改为：用湿棉球轻擦体表，让体壁保持湿润，方便呼吸。' },
      { key: 'D', label: '第3步改为：把蚯蚓完全浸在水里，让它用鳃呼吸。', misconception: '以为喜欢湿土的动物都和鱼一样有鳃。' }
    ],
    correct_option: 'C',
    solving_tip: '先看前端和刚毛的记录，再想想蚯蚓的体表为什么总是湿润的。',
    explanation: '①成年蚯蚓靠近环带的一端是前端，刚毛要配合肌肉才能帮助运动，前两步没错，A、B不用改。②第3步最先出错。蚯蚓靠湿润的体壁交换气体，擦干反而妨碍呼吸。③蚯蚓没有鳃，D不对。用湿棉球保持体表湿润即可，选C。',
    pitfall_summary: '别把蝗虫的气门安在蚯蚓身上。蚯蚓的体壁需要保持湿润。',
    core_understanding: '氧气先溶在蚯蚓体表的水分中，再穿过体壁进入毛细血管里的血液。',
    extension_tip: '蚯蚓放在光滑的玻璃板上为什么难爬？（答：刚毛不容易在光滑表面使上力。）',
    math_check: { kind: 'rule_verified', rule_note: '核验课本“观察蚯蚓”分组实验规范：浸水湿棉球保持体壁湿润以维持体壁呼吸' },
    verify: V,
  },
  {
    id: 'q.bio.invertebrates-vertebrates.10',
    topic_id: 'bio.invertebrates-vertebrates',
    role: 'practice',
    question_type: 'choice',
    prompt: '水族馆要给棘皮动物做一块展牌。下面哪一组动物都能画在这块展牌上？',
    options: [
      { key: 'A', label: '海星、海蜇', misconception: '看见海蜇的触手向四周伸展，就把它和海星归为一类。' },
      { key: 'B', label: '海胆、河蚌', misconception: '看到河蚌有硬壳，就以为硬壳和海胆的棘是一回事。' },
      { key: 'C', label: '海星、海参' },
      { key: 'D', label: '海参、海葵', misconception: '觉得海参和海葵都常在海底，应该属于同一类。' }
    ],
    correct_option: 'C',
    math_check: { kind: 'rule_verified', rule_note: '七上P76：棘皮动物生活在海洋里，代表动物有海星、海胆、海参等。' },
    solving_tip: '先回想哪些动物体表有棘，再找每组中容易混进来的其他动物。',
    explanation: '①棘皮动物因体表有棘而得名，生活在海洋里。海星、海胆和海参都是这一类。②A中的海蜇和D中的海葵都有刺细胞，属于刺胞动物。B中的河蚌身体柔软，有贝壳，是软体动物。③只有海星和海参都属于棘皮动物，所以选C。',
    pitfall_summary: '别把“棘”和“刺细胞”当成同一结构。海葵有刺细胞，不是棘皮动物。',
    core_understanding: '棘皮动物都生活在海洋里，但生活在海洋里的动物并不都属于棘皮动物。',
    extension_tip: '海胆和海蜇，哪一个与海星同类？（答：海胆，它们都属于棘皮动物。）',
    verify: V,
  },
  {
    id: 'q.bio.invertebrates-vertebrates.11',
    topic_id: 'bio.invertebrates-vertebrates',
    role: 'practice',
    question_type: 'true_false',
    prompt: '判断正误：鲫鱼的身体呈流线型，鳞片表面还有滑滑的黏液。这两个特点都有利于减小游泳时水的阻力。',
    correct_boolean: true,
    math_check: { kind: 'rule_verified', rule_note: '七上P83：鱼的流线型体形和体表黏液都有利于减小游动时的阻力。' },
    solving_tip: '分别想一想，鱼的外形和表面那层黏液会怎样影响水流。',
    explanation: '①鲫鱼身体中间较宽，两端较窄，这样的外形叫流线型，能减小前进时水的阻力。②鳞片表面的黏液使体表很光滑，除了能保护身体，也能减小游动时的阻力。③两种特点都有助于鲫鱼在水中游动，所以这句话是对的。',
    pitfall_summary: '别以为黏液只保护鱼体。滑滑的体表还能让鱼游起来更省力。',
    core_understanding: '鱼的体形和体表特点都与水中生活相适应，减小阻力可以让鱼更容易前进。',
    extension_tip: '鲫鱼游动时只靠鳍吗？（答：不是，还靠躯干部和尾部的摆动。）',
    verify: V,
  },
  {
    id: 'q.bio.invertebrates-vertebrates.12',
    topic_id: 'bio.invertebrates-vertebrates',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '给科普展板上的三种无脊椎动物配上课本介绍的用途。',
    left_items: [ { id: 'l1', label: '蜜蜂' }, { id: 'l2', label: '果蝇' }, { id: 'l3', label: '蛭' } ],
    right_options: [
      { id: 'r1', label: '常用来研究遗传现象的实验动物' },
      { id: 'r2', label: '唾液中的蛭素可用于生产抗血栓药物' },
      { id: 'r3', label: '能帮植物传粉，还能酿蜜' }
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r1' },
      { left_id: 'l3', right_id: 'r2' }
    ],
    math_check: { kind: 'rule_verified', rule_note: '七上P77图2-20：蜜蜂传粉、酿蜜，果蝇是实验动物，蛭素能防止血液凝固。' },
    solving_tip: '从熟悉的蜂蜜想起，再区分科学研究和医药方面的用途。',
    explanation: '①蜜蜂采集花蜜时会沾上花粉，飞到别的花上就能帮忙传粉，还能酿蜜。②果蝇常被科学家用来研究特征怎么传给后代，配实验动物。③蛭的唾液里有能防止血液凝固的蛭素，可以用来生产抗血栓药物，所以蛭配制药。',
    pitfall_summary: '别因为蛭会吸血就认为它毫无用处。要看它的唾液里有什么物质。',
    core_understanding: '同一种动物对人可能既有不利的一面，又有能在生产或医学上利用的一面。',
    extension_tip: '蚯蚓能给农田带来什么好处？（答：能疏松土壤，粪便还能提高土壤肥力。）',
    verify: V,
  },

  // bio.microbes-classification (12 questions)
  {
    id: 'q.bio.microbes-classification.1',
    topic_id: 'bio.microbes-classification',
    role: 'primary',
    question_type: 'choice',
    prompt: '比较细菌、真菌和病毒，哪一项正确？',
    options: [
      { key: 'A', label: '大肠杆菌和酵母菌都只有一个细胞，都有成形的细胞核', misconception: '觉得只要细胞数相同，细胞里的结构就都一样。' },
      { key: 'B', label: '一个细菌能形成很多芽孢，靠芽孢繁殖后代', misconception: '把细菌的芽孢当成了真菌用来繁殖的孢子。' },
      { key: 'C', label: '病毒没有细胞结构，含有蛋白质和遗传物质，必须在活细胞内繁殖' },
      { key: 'D', label: '青霉呈青绿色，是因为有叶绿体，能进行光合作用', misconception: '看到青绿色就想到了绿叶，以为颜色来自叶绿素。' }
    ],
    correct_option: 'C',
    solving_tip: '先看有没有细胞，再看细胞里有没有成形的细胞核。',
    explanation: '①大肠杆菌没有成形的细胞核，酵母菌有，A错。芽孢是有些细菌度过不利时期的休眠体，不是繁殖后代用的，B错。②青霉的青绿色来自孢子，不是叶绿体，D错。③病毒没有细胞结构，有蛋白质和遗传物质，只能在活细胞中繁殖，选C。',
    pitfall_summary: '不要看到“芽孢”就想到发芽繁殖。看形成芽孢后个体数有没有增加。',
    core_understanding: '细菌和真菌都有细胞，区别之一是有没有成形的细胞核；病毒根本没有细胞结构。',
    extension_tip: '蘑菇也靠芽孢繁殖吗？（答：不是，蘑菇靠孢子繁殖，别多写一个“芽”字。）',
    math_check: { kind: 'rule_verified', rule_note: '核验细菌（原核、芽孢休眠体）、真菌（真核、无叶绿体）与病毒（无细胞结构）核心定义' },
    verify: V,
  },
  {
    id: 'q.bio.microbes-classification.2',
    topic_id: 'bio.microbes-classification',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt: '生物分类的七个主要单位从大到小依次是界、门、纲、目、科、属、______。最后这一级也是最基本的分类单位。',
    accepted_answers: [ '种', '物种', '种（物种）', '物种（种）' ],
    placeholder: '填写分类单位',
    solving_tip: '按从大到小读一遍七个等级，想想一个属还能分成什么。',
    explanation: '①界包含门，门下面有纲，再往下是目、科、属。越往下，分类的范围越小。②一个属可以包含多个种。例如狼和郊狼都在犬属，却属于不同的种。③在这七级里，种的范围最小，是最基本的分类单位，所以填“种”。',
    pitfall_summary: '别把“界”当成最基本的单位。界的范围最大，题目要的是最小的一级。',
    core_understanding: '种也叫物种。同种生物的共同特征多，在这七个分类等级中亲缘关系最密切。',
    extension_tip: '同属的两种动物一定同科吗？（答：一定，同一个属归在同一个科里。）',
    math_check: { kind: 'rule_verified', rule_note: '核验课本第四章第二节“从种到界”七个分类等级序列与最基本分类单位“种”' },
    verify: V,
  },
  {
    id: 'q.bio.microbes-classification.3',
    topic_id: 'bio.microbes-classification',
    role: 'practice',
    question_type: 'choice',
    prompt: '关于生物的分类和命名，哪一项正确？',
    options: [
      { key: 'A', label: '花、果实和种子的形态结构是给被子植物分类的重要依据' },
      { key: 'B', label: '从种到界，分类单位越大，包含的生物种类越少，共同特征越多', misconception: '觉得分类单位越大，里面的生物就越相似。' },
      { key: 'C', label: '虎和猫同科，虎和狼同目不同科，所以虎和狼的亲缘关系更近', misconception: '觉得目比科大，能归在同一目就说明关系更近。' },
      { key: 'D', label: '按林奈的双名法，学名先写种加词，再写属名', misconception: '觉得要先说明是哪一个种，学名就该先写种加词。' }
    ],
    correct_option: 'A',
    solving_tip: '先看分类范围由小变大时，共同特征是变多还是变少。',
    explanation: '①从种到界，包含的生物种类通常增多，共同特征减少，B说反了。②科比目小，虎和猫同科，关系更近，C错。双名法用两个词表示学名，先写属名，再写种加词，D错。③给被子植物分类时，常比较花、果实和种子的形态结构，所以选A。',
    pitfall_summary: '别把等级大当成亲缘近。要找两种生物都属于的最小单位。',
    core_understanding: '科学家比较生物的共同点和不同点来分类，用统一的学名避免俗名引起混乱。',
    extension_tip: '双名法中哪个词的首字母要大写？（答：属名，种加词的首字母小写。）',
    math_check: { kind: 'rule_verified', rule_note: '核验课本第四章被子植物分类重要依据、分类等级大小与亲缘关系规律及林奈双名法规则' },
    verify: V,
  },
  {
    id: 'q.bio.microbes-classification.4',
    topic_id: 'bio.microbes-classification',
    role: 'practice',
    question_type: 'true_false',
    prompt: '判断正误：噬菌体是感染细菌的病毒。它没有细胞结构，离开活细胞就不能独立繁殖。',
    correct_boolean: true,
    solving_tip: '看“噬菌体”这个名字时，先分清它本身和它感染的对象。',
    explanation: '①噬菌体这个名字里的“菌”指它感染的细菌，不是说噬菌体本身是细菌。②噬菌体是病毒，和其他病毒一样，没有细胞结构，必须依靠活细胞才能繁殖。③题目既说对了它感染的对象，也说对了繁殖特点，所以判断为对。',
    pitfall_summary: '不要因为名字带“菌”就归入细菌。先问它有没有自己的细胞结构。',
    core_understanding: '病毒可以按感染的细胞种类来分，感染细菌的病毒也叫细菌病毒或噬菌体。',
    extension_tip: '烟草花叶病毒属于哪类病毒？（答：它感染植物细胞，属于植物病毒。）',
    math_check: { kind: 'rule_verified', rule_note: '七上P115–116：感染细菌的病毒叫噬菌体，病毒必须寄生在活细胞中才能繁殖。' },
    verify: V,
  },
  {
    id: 'q.bio.microbes-classification.5',
    topic_id: 'bio.microbes-classification',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '许多细菌或真菌聚在一起，形成肉眼看得见的菌落。下面哪些说法正确？（多选）',
    options: [
      { key: 'A', label: '细菌菌落一般较小，霉菌菌落一般较大，常像绒毛或棉絮' },
      { key: 'B', label: '青霉和蘑菇能靠孢子繁殖，酵母菌能出芽生殖' },
      { key: 'C', label: '青霉素能杀死或抑制某些细菌，不能用来杀灭流感病毒' },
      { key: 'D', label: '乳酸菌和酵母菌都能用来制作食品，所以都是单细胞真菌', misconception: '觉得两个名字里都有“菌”，又都能用来发酵，应该是同一类。' }
    ],
    correct_options: [ 'A', 'B', 'C' ],
    solving_tip: '把菌落的外形、繁殖方式和药物作用分开看，最后比较两种菌。',
    explanation: '①细菌菌落一般较小，霉菌菌落常有绒毛，A对。青霉和蘑菇能产生孢子，酵母菌能长出小芽，B对。②青霉素针对某些细菌，不能杀灭流感病毒，C对。③乳酸菌是细菌，酵母菌才是真菌，D错。选A、B、C。',
    pitfall_summary: '不要拿用途判断类别。乳酸菌和酵母菌都能发酵，细胞结构却不同。',
    core_understanding: '菌落的形状能帮助初步分辨微生物，进一步区分细菌和真菌还可以比较细胞结构。',
    extension_tip: '一个菌落就是一个细胞吗？（答：不是，一个菌落通常含有许多细胞。）',
    math_check: { kind: 'rule_verified', rule_note: '核验菌落特征、真菌繁殖方式、乳酸菌原核细菌归属及抗生素作用范围' },
    verify: V,
  },
  {
    id: 'q.bio.microbes-classification.6',
    topic_id: 'bio.microbes-classification',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt: '一幅动画用圆点表示细菌。开始有15个点，每过20分钟，每个点都分成两个，表示细菌分裂一次。没有点消失，1小时后画面上一共有多少个点？',
    correct_value: '120',
    unit: '个',
    input_hint: '先算出60分钟内共分裂几代，再按每代翻倍（乘以2）计算总数',
    solving_tip: '先把小时换成分钟，算出所有圆点一共经历了几次翻倍。',
    explanation: '①1小时是60分钟，每20分钟变化一次，所以共变化60÷20＝3次。②每个点分成两个，表示总数每次乘2。第一次有15×2＝30个，第二次有30×2＝60个。③第三次有60×2＝120个，所以1小时后画面上有120个点。',
    pitfall_summary: '别把三次翻倍当成乘3。每次都要用上一次得到的总数再乘2。',
    core_understanding: '一个细菌分裂成两个，题中每个圆点都分裂时，下一次的点数就是原来的两倍。',
    extension_tip: '动画只播放40分钟，有多少个点？（答：变化两次，15×2×2＝60个。）',
    math_check: { kind: 'rational_eval', expression: '15 * 2 * 2 * 2', expected: '120' },
    verify: V,
  },
  {
    id: 'q.bio.microbes-classification.7',
    topic_id: 'bio.microbes-classification',
    role: 'practice',
    question_type: 'step_order',
    prompt: '分类展板上有四张介绍狼的卡片。请按每张卡片所说的分类单位从大到小排列。',
    items: [
      { id: 's1', label: '食肉目，如狼、虎' },
      { id: 's2', label: '犬属，如狼、郊狼' },
      { id: 's3', label: '哺乳纲，如狼、兔' },
      { id: 's4', label: '犬科，如狼、狐' }
    ],
    correct_order: [ 's3', 's1', 's4', 's2' ],
    solving_tip: '先找范围最广的卡片，想想狼和兔在哪一级还可以放在一起。',
    explanation: '①狼和兔都属于哺乳纲，四张卡中纲的范围最大，先放这一张。②哺乳纲里有食肉目，虎和狼都属于这个目。食肉目下还有犬科，狼和狐都属于犬科。③犬属又是犬科的一部分。所以从大到小是哺乳纲、食肉目、犬科、犬属。',
    pitfall_summary: '别按动物名字有几个字排序。看每张卡末尾的纲、目、科、属各是哪一级。',
    core_understanding: '较大的分类单位包括较小的分类单位，一种动物能同时属于一个纲、一个目、一个科和一个属。',
    extension_tip: '若加一张“脊索动物门”，该排在哪里？（答：在哺乳纲之前，因为门比纲大。）',
    math_check: { kind: 'rule_verified', rule_note: '七上P129：狼属于哺乳纲、食肉目、犬科、犬属，范围依次缩小。' },
    verify: V,
  },
  {
    id: 'q.bio.microbes-classification.8',
    topic_id: 'bio.microbes-classification',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '有些食品制作时会用到不止一种微生物。请按下面列出的具体作用，把食品和微生物配起来。',
    left_items: [
      { id: 'l1', label: '发面时产生气体，让面团膨松' },
      { id: 'l2', label: '制作酸奶时产生乳酸' },
      { id: 'l3', label: '酿醋时产生醋酸' },
      { id: 'l4', label: '制作腐乳时，豆腐表面长出白色菌丝' }
    ],
    right_options: [
      { id: 'r1', label: '醋酸菌（细菌）' },
      { id: 'r2', label: '酵母菌（单细胞真菌）' },
      { id: 'r3', label: '噬菌体（病毒）' },
      { id: 'r4', label: '乳酸菌（细菌）' },
      { id: 'r5', label: '霉菌（多细胞真菌）' }
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r2' },
      { left_id: 'l2', right_id: 'r4' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r5' }
    ],
    solving_tip: '先找产生乳酸和醋酸的两项，再看谁让面团膨松、谁长出菌丝。',
    explanation: '①酵母菌能产生二氧化碳，气体使面团膨松。制作酸奶时，乳酸菌产生乳酸，带来酸味。②酿醋时，产生醋酸的是醋酸菌。腐乳制作中，豆腐上长出白色菌丝的是霉菌。③所以依次配酵母菌、乳酸菌、醋酸菌、霉菌，噬菌体不选。',
    pitfall_summary: '别一尝到酸味就想到乳酸菌。酸奶和醋的酸味主要来自不同的物质。',
    core_understanding: '一种食品可能用到多种微生物，判断时要看题目问的是哪一种具体作用。',
    extension_tip: '面包里的小孔是怎么来的？（答：酵母菌产生的二氧化碳让面团里出现了许多气泡。）',
    math_check: { kind: 'rule_verified', rule_note: '核验课本第三章发酵食品与对应微生物（酵母菌、乳酸菌、醋酸菌、霉菌）配对表' },
    verify: V,
  },
  {
    id: 'q.bio.microbes-classification.9',
    topic_id: 'bio.microbes-classification',
    role: 'practice',
    question_type: 'error_spot',
    prompt: '小华阅读洗手前后的菌落统计图，想知道洗手是否有助于减少手上的细菌和真菌。哪一步最先出错？应该怎样改？',
    steps: [
      { id: 's1', label: '图上记录了同一批同学洗手前后的数据，其他条件相同。' },
      { id: 's2', label: '图上洗手前平均有48个菌落，洗手后有12个，说明每个人洗手后都恰好剩下12个菌落。' },
      { id: 's3', label: '按平均数看，洗手后的菌落比洗手前少。' },
      { id: 's4', label: '这些数据支持洗手有助于减少手上的细菌和真菌。' }
    ],
    error_step_id: 's2',
    correction_options: [
      { key: 'A', label: '第1步改为：比较时必须换另一批同学。', misconception: '觉得用两批不同的人比较才算做了两次调查。' },
      { key: 'B', label: '第2步改为：12是洗手后的平均数，不能据此确定每个人的结果。' },
      { key: 'C', label: '第3步改为：洗手后还有菌落，所以平均数没有下降。', misconception: '把“没有全部消失”理解成了“没有减少”。' },
      { key: 'D', label: '第4步改为：这些数据证明洗手能去掉所有细菌和真菌。', misconception: '看到平均数变小，就把数量减少说成完全没有。' }
    ],
    correct_option: 'B',
    solving_tip: '圈出“平均”和“每个人”，看统计图能不能说明每个人的情况。',
    explanation: '①同一批人洗手前后作比较，能减少人员不同带来的影响，第1步不用按A改。②第2步最先出错。平均12个，可能有人多于12个，有人少于12个，应该选B。③12小于48，平均数下降了，C错。洗手后平均数不为零，不能说全部去掉了，D也错。',
    pitfall_summary: '平均数能说明这批人的总体情况，不能把它当成每个人的实际数值。',
    core_understanding: '根据菌落统计图得结论时，要分清数量减少和完全消失，也要分清平均值和个人记录。',
    extension_tip: '两名同学的记录分别是10个和14个，平均是多少？（答：两数相加再除以2，是12个。）',
    math_check: { kind: 'rule_verified', rule_note: '七上《微生物》：比较菌落数量可帮助判断微生物多少；一组人的平均值不代表每个人的数值。' },
    verify: V,
  },
  {
    id: 'q.bio.microbes-classification.10',
    topic_id: 'bio.microbes-classification',
    role: 'practice',
    question_type: 'choice',
    prompt: '树林里的落叶慢慢腐烂。许多细菌和真菌在这个过程中起什么作用？',
    options: [
      { key: 'A', label: '把落叶全变成氧气，供树根呼吸', misconception: '把绿叶能放出氧气当成了落叶腐烂时也会放出氧气。' },
      { key: 'B', label: '把整片叶子送进树根，让根直接吸收', misconception: '觉得落叶是肥料，树根就能直接吃掉落叶。' },
      { key: 'C', label: '把落叶变成阳光，给小树提供能量', misconception: '知道绿叶能利用阳光，便以为落叶腐烂会变回阳光。' },
      { key: 'D', label: '分解落叶中的有机物，产生二氧化碳、水和无机盐等' }
    ],
    correct_option: 'D',
    math_check: { kind: 'rule_verified', rule_note: '七上P112：细菌和真菌能分解动植物遗体，产生二氧化碳、水和无机盐，供植物重新利用。' },
    solving_tip: '想一想，落叶不见了以后，里面的物质还能不能被植物利用。',
    explanation: '①许多细菌和真菌能把落叶里的有机物分解成二氧化碳、水和无机盐等，并不会全变成氧气，A错。②根能吸收水和无机盐，不能直接吸收整片落叶，B错。阳光也不是落叶分解的产物，C错。③分解产生的物质能被植物再次利用，所以选D。',
    pitfall_summary: '别把落叶能肥田理解成根会吃落叶。要想到中间还有微生物的分解作用。',
    core_understanding: '细菌和真菌分解动植物遗体，能让其中的物质回到环境中，供其他生物再利用。',
    extension_tip: '如果没有这些分解遗体的微生物，林地会怎样？（答：枯枝落叶等会越积越多。）',
    verify: V,
  },
  {
    id: 'q.bio.microbes-classification.11',
    topic_id: 'bio.microbes-classification',
    role: 'practice',
    question_type: 'true_false',
    prompt: '判断正误：蓝细菌能进行光合作用，所以它和绿叶中的细胞一样，有成形的细胞核。',
    correct_boolean: false,
    math_check: { kind: 'rule_verified', rule_note: '七上P107：蓝细菌能进行光合作用，但属于没有成形细胞核的原核生物。' },
    solving_tip: '分开看两个问题：能不能制造有机物，和有没有成形的细胞核。',
    explanation: '①蓝细菌确实能利用光能制造有机物，也就是能进行光合作用。②但蓝细菌属于细菌，没有成形的细胞核。绿叶里的叶肉细胞却有成形的细胞核。③能做相同的事，不表示细胞结构完全一样，所以这句话是错的。',
    pitfall_summary: '别以为能进行光合作用就一定是植物。蓝细菌也有这个本领。',
    core_understanding: '区分原核生物和真核生物要看有没有成形的细胞核，不是看能否进行光合作用。',
    extension_tip: '蓝细菌和大肠杆菌在细胞结构上有什么共同点？（答：都没有成形的细胞核。）',
    verify: V,
  },
  {
    id: 'q.bio.microbes-classification.12',
    topic_id: 'bio.microbes-classification',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '给蘑菇结构图上的三个名称配上说明。',
    left_items: [ { id: 'l1', label: '菌盖' }, { id: 'l2', label: '菌柄' }, { id: 'l3', label: '地下的菌丝' } ],
    right_options: [
      { id: 'r1', label: '像伞把，支撑上面的部分' },
      { id: 'r2', label: '从周围吸收水和有机物' },
      { id: 'r3', label: '像伞面，位于最上方' }
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r1' },
      { left_id: 'l3', right_id: 'r2' }
    ],
    math_check: { kind: 'rule_verified', rule_note: '七上P111蘑菇结构示意图：地上部分有菌盖和菌柄，地下菌丝吸收水和有机物。' },
    solving_tip: '把蘑菇露出地面的部分想成一把伞，再找藏在地下的部分。',
    explanation: '①蘑菇上部像伞面一样展开的部分叫菌盖，“盖”能提醒我们它在上面。②支撑菌盖的部分像伞把，叫菌柄。菌盖和菌柄组成蘑菇的地上部分，叫子实体。③地下还有细丝状的菌丝，所以吸收水和有机物的这一项配地下菌丝。',
    pitfall_summary: '别把地下的菌丝叫作根。蘑菇是真菌，没有植物那样的根、茎和叶。',
    core_understanding: '平常看到的蘑菇只是地上部分，地下还有能从周围吸收营养的菌丝。',
    extension_tip: '蘑菇的菌盖能像绿叶一样制造有机物吗？（答：不能，真菌细胞没有叶绿体。）',
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'bio-g7a-animals-microbes-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
