import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 课程扩充教研组（双人核验）',
  date: '2026-12-10',
};

const TOPICS: Topic[] = [
  {
    id: 'bio.cell-division-hierarchy',
    subject: 'biology',
    name: '细胞分裂分化与生物体的结构层次',
    grade: 7,
    stage: '初中',
    module: 'bio_cells_diversity',
    standard:
      '《义务教育生物学课程标准（2022年版）》主题一“生物体的结构层次”：描述细胞分裂和分化的基本过程，识别人体的四种基本组织和植物体的主要组织，说明动植物体的结构层次，阐明单细胞生物可以独立完成生命活动',
    curriculum_ref:
      '《义务教育生物学课程标准（2022年版）》主题一“生物体的结构层次”（人教版（2024）七年级上册第一单元第三章《从细胞到生物体》第1～4节，P33–55）',
    mastery:
      '能准确描述动植物细胞分裂过程与染色体“先复制再平均分配”的规律，理解细胞分化形成组织且遗传物质不变，能区分人体四大组织与植物五大组织，掌握植物体无“系统”层次以及草履虫各结构的功能',
    study_guide: {
      concept_plain: '一粒种子长成幼苗，细胞不只是变大了。一个细胞分成两个叫细胞分裂，细胞数目就这样增加了。有些细胞后来形状和作用变得不同，这叫细胞分化。了解这些变化，就知道同一棵植物为什么既有柔软的果肉，也有能支撑枝叶的茎。',
      core_rules: [
        '染色体是细胞核里携带遗传物质的结构。分裂前它先复制，分裂时再平均分配，两个新细胞各得到完整的一份。',
        '形态相似、结构和功能相同的细胞组成组织。人体有上皮、肌肉、结缔和神经四种基本组织。',
        '不同组织按一定次序组成能完成一定工作的器官。植物的分生、保护、机械、输导和薄壁组织可以组成不同器官。',
        '人体中共同完成一项或几项生理活动的器官组成系统。绿色开花植物的各个器官直接构成植物体，不经过系统这一层。',
      ],
      steps: [
        '先看一个细胞的体积有没有变大。细胞吸收营养，体积逐渐增大，叫细胞生长。',
        '数一数分裂了几轮。如果每轮所有细胞都分裂一次，就每轮把细胞总数乘2。',
        '比较细胞后来做的工作。如果有的能收缩，有的能传递信息，就是分化出了不同种类的细胞。',
        '判断说的是一个细胞、一种组织，还是多种组织组成的器官。遇到草履虫要注意，它一个细胞就是一个完整的生物体。',
      ],
      pitfall: '别把细胞总数和每个细胞里的染色体数混在一起。一次正常的体细胞分裂后，细胞数翻倍，每个新细胞里的染色体数却和原来一样。',
      parent_tip: '拿一个番茄问孩子：“外皮和果肉做的事一样吗？整个番茄算一种组织吗？”孩子能说出外皮保护、果肉储存营养，整个果实由多种组织组成，是器官，就懂了。',
      worked_example: {
        problem: '某动物的一个体细胞里有12条染色体。它分裂一次，产生的两个细胞又各分裂一次。此时共有几个细胞？其中一个后来分化成肌肉细胞，里面有几条染色体？',
        walkthrough: [
          '第一步：先数细胞。第一轮由1个变成2个，第二轮这2个各分成2个，一共是2×2＝4个。',
          '第二步：再看每个细胞里的染色体。每次分裂前都先复制，分裂时再平均分配，所以每个新细胞都有12条。',
          '第三步：看分化改变了什么。细胞变得能收缩了，但通常没有改变细胞核里的遗传物质，染色体仍是12条。',
        ],
        answer: '两轮分裂后共有4个细胞，分化出的肌肉细胞里有12条染色体。',
      },
      mistake_contrast: {
        wrong: '番茄表皮和人体表皮都能保护里面的部分，所以都叫上皮组织。',
        correct: '番茄表皮属于保护组织，人体表皮属于上皮组织。',
        analysis: '两者的作用相似，名称却不同。先看是植物还是动物，再选对应的组织名称。',
      },
      quick_checks: [
        { question: '一片叶子算一种组织吗？', answer: '不算。叶片里有保护组织、薄壁组织和输导组织等，整片叶是器官。' },
        { question: '草履虫没有肺，怎样和水里交换气体？', answer: '氧通过身体表面的表膜进入，二氧化碳也通过表膜排出。' },
      ],
    },
    anchor: true,
    verify: V,
  },
  {
    id: 'bio.algae-plants-groups',
    subject: 'biology',
    name: '藻类、苔藓、蕨类与种子植物',
    grade: 7,
    stage: '初中',
    module: 'bio_cells_diversity',
    standard:
      '《义务教育生物学课程标准（2022年版）》主题二“生物的多样性”：概述藻类、苔藓植物、蕨类植物的主要特征及与人类生活的关系，解剖识别双子叶与单子叶种子的结构，区分裸子植物和被子植物',
    curriculum_ref:
      '《义务教育生物学课程标准（2022年版）》主题二“生物的多样性”（人教版（2024）七年级上册第二单元第一章《藻类与植物的类群》第1～2节，P56–72）',
    mastery:
      '能按器官分化程度与输导组织有无准确区分藻类、苔藓植物和蕨类植物，掌握菜豆种子与玉米种子的结构异同（胚的四部分组成、子叶数目与营养储存部位），能依据种子外有无果皮包被区分裸子植物与被子植物',
    study_guide: {
      concept_plain: '海带像一片长叶子，却没有真正的叶。松树结的球果像果实，却没有果皮。分清藻类和不同植物，不能只看名字和外形。要看有没有根、茎、叶，能不能产生种子，种子外有没有果皮。',
      core_rules: [
        '藻类没有根、茎、叶的分化。葫芦藓这样的苔藓植物有类似茎和叶的结构，假根主要用来固定身体。',
        '蕨类植物有真正的根、茎、叶，还有运输水分等物质的输导组织。它们和苔藓植物都靠孢子繁殖，孢子是一种生殖细胞。',
        '种子外有种皮保护，里面有胚，也就是新植物的幼体。胚包括胚根、胚轴、胚芽和子叶。',
        '裸子植物的种子外没有果皮，如松树。被子植物的种子外有果皮，如桃树，果皮和种子一起构成果实。',
      ],
      steps: [
        '先找有没有种子。别把蕨叶背面装着孢子的褐色小包当成种子。',
        '比较不结种子的几种生物。看看有没有真正的根，再找有没有输导组织。',
        '观察种子内部，数一数子叶。菜豆靠两片肥厚的子叶储存营养，玉米只有一片子叶，主要靠胚旁边的胚乳储存营养。',
        '检查种皮外面还有没有果皮。别把紧贴种皮的果皮漏掉，玉米粒的这两层皮就紧贴在一起。',
      ],
      pitfall: '别凭一个“果”字判断有没有果皮。松树球果上的硬片叫鳞片，种子长在鳞片上，并没有被果皮包起来。',
      parent_tip: '剥开一个花生荚，问孩子：“硬壳和花生仁外面的红衣，哪层是果皮？”孩子能说出硬壳是果皮，红衣是种皮，因此花生是被子植物，就分清了。',
      worked_example: {
        problem: '甲树结的“白果”外面没有果皮。乙树春天开桃花，夏天结桃子，桃核里面有种子。两棵树各属哪一类？哪一棵能找到绿色开花植物的六种器官？',
        walkthrough: [
          '第一步：看甲树的“白果”。它是银杏的种子，外面没有果皮，所以银杏是裸子植物。',
          '第二步：看乙树的桃子。桃肉和硬桃核的壳都是果皮的一部分，包住里面的种子，所以桃树是被子植物。',
          '第三步：数一数桃树的器官。除了根、茎、叶，它还能开花，形成果实和种子，六种器官都齐了。',
        ],
        answer: '甲是裸子植物，乙是被子植物。乙有根、茎、叶、花、果实和种子六种器官。',
      },
      mistake_contrast: {
        wrong: '玉米的胚乳也在种子里，所以它是胚的一部分。',
        correct: '玉米的胚乳在胚旁边，不属于胚。',
        analysis: '种子里面不只有胚。胚将来发育成新植株，胚乳主要给它提供营养。',
      },
      quick_checks: [
        { question: '为什么葫芦藓通常长不高？', answer: '它没有专门运输水分等物质的输导组织，很难把水送到很高的地方。' },
        { question: '种子比一粒孢子多了哪些保护和储备？', answer: '种子有种皮保护胚，通常还有供胚萌发时使用的营养物质。' },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  {
    from: 'bio.cell-structure-life',
    to: 'bio.cell-division-hierarchy',
    strength: 'hard',
    reason:
      '理解细胞分裂时细胞核内染色体复制均分、动物细胞膜内陷与植物形成新细胞壁的差异，必须以动植物细胞的基本结构为前提',
    verify: V,
  },
  {
    from: 'bio.cell-division-hierarchy',
    to: 'bio.algae-plants-groups',
    strength: 'soft',
    reason:
      '区分藻类无根茎叶分化、苔藓无输导组织、蕨类与种子植物具备发达输导组织及六大器官完整度，依赖植物组织与器官结构层次概念',
    verify: V,
  },
];

const QUESTIONS: Question[] = [
  // ==================== Topic 1: bio.cell-division-hierarchy ====================
  {
    id: 'q.bio.cell-division-hierarchy.1',
    topic_id: 'bio.cell-division-hierarchy',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '人体受精卵细胞核内含有 $46$ 条染色体，经过多次细胞分裂和细胞分化后形成了神经细胞、心肌细胞等不同细胞。下列关于这一发育过程的叙述，正确的是（  ）',
    options: [
      {
        key: 'A',
        label: '细胞分裂过程中，总是细胞质先分成两份，随后细胞核再一分为二',
        misconception: '觉得细胞得先分成两半，里面的核才能跟着分开。',
      },
      {
        key: 'B',
        label: '受精卵连续分裂两次后，每个新细胞内的染色体数目会减少为 $12$ 条左右',
        misconception: '以为46条染色体要直接分给4个细胞，忘了分裂前还要复制。',
      },
      {
        key: 'C',
        label: '细胞分化使子代细胞在形态、结构和生理功能上产生差异，形成了不同的组织',
      },
      {
        key: 'D',
        label: '神经细胞与心肌细胞功能不同，是因为细胞分化改变了它们细胞核内的遗传物质',
        misconception: '看到两种细胞做的事不同，就以为它们的遗传物质也换了。',
      },
    ],
    correct_option: 'C',
    solving_tip: '先分清细胞变多和细胞变得不同，分别是哪种变化。',
    explanation: '①分裂时先是细胞核分成两个，接着细胞质分成两份，A把顺序说反了。②染色体事先复制，分裂时平均分配，每个新细胞仍有46条，B不对。③分化使细胞的形状、结构和功能出现差异，形成不同组织，通常不改变遗传物质。D不对，选C。',
    pitfall_summary: '别拿46除以细胞个数。分裂前先复制，每个新细胞都能得到完整的一份。',
    core_understanding: '分裂增加细胞数，分化让不同的细胞能各做各的工作，形成不同组织。',
    extension_tip: '一个细胞体积变大，数量没变，叫什么？（答：这是细胞生长，不是分裂。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据人教版七上P34-40细胞分裂染色体复制均分规律及细胞分化形成组织且遗传物质不变的原理核验',
    },
    verify: V,
  },
  {
    id: 'q.bio.cell-division-hierarchy.2',
    topic_id: 'bio.cell-division-hierarchy',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '与大熊猫等高等动物体的结构层次相比，油菜、番茄等绿色开花植物体的结构层次由微观到宏观依次为“细胞 $\\rightarrow$ 组织 $\\rightarrow$ 器官 $\\rightarrow$ 植物体”，缺少了______这一结构层次。',
    accepted_answers: ['系统', '系统层次', '系统这一层次', '器官系统'],
    placeholder: '填写两个字的生物学结构层次名称',
    misconception_hint: '对比动物体“细胞→组织→器官→系统→动物体”与植物体“细胞→组织→器官→植物体”即可发现缺失的一环。',
    solving_tip: '把人体从胃到整个人的层次写出来，再和植物比较。',
    explanation: '①胃能暂时储存食物，是一个器官。胃和食管、小肠等器官一起完成消化等工作，组成消化系统。②人体从器官到整个人之间，还有系统这一层。③油菜的根、茎、叶等器官直接组成植物体，所以少的一层填“系统”。',
    pitfall_summary: '别因为植物没有系统，就把器官也去掉。根和叶都是植物的器官。',
    core_understanding: '人体中一些器官共同完成某种生理活动，组成系统。绿色开花植物没有这个层次。',
    extension_tip: '人的心脏和血管共同属于哪个系统？（答：它们都是循环系统的器官。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据人教版七上P42-45动植物体结构层次对比：植物体无“系统”层次',
    },
    verify: V,
  },
  {
    id: 'q.bio.cell-division-hierarchy.3',
    topic_id: 'bio.cell-division-hierarchy',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '吃成熟的番茄果实时，先剥下外层表皮，咬开后有酸甜的果肉汁液流出，还能看到果肉里一条条白色的“筋络”。结合动植物体的结构层次分析，下列说法正确的是（  ）',
    options: [
      {
        key: 'A',
        label: '番茄表皮起保护作用，属于上皮组织，与人体皮肤表皮所属的组织类型相同',
        misconception: '觉得都有保护作用，番茄表皮和人体表皮就该同名。',
      },
      {
        key: 'B',
        label: '酸甜多汁的番茄果肉主要属于薄壁组织，白色“筋络”里有输导组织',
      },
      {
        key: 'C',
        label: '一颗完整的番茄果实富含营养物质，在结构层次上属于绿色开花植物的营养器官',
        misconception: '觉得番茄很有营养，果实就该算营养器官。',
      },
      {
        key: 'D',
        label: '人体血管内的血液能运输营养物质和氧气，与番茄“筋络”一样属于输导组织',
        misconception: '看到血液也能运输物质，就套用了植物组织的名称。',
      },
    ],
    correct_option: 'B',
    solving_tip: '先看是在说番茄的一部分，还是在说整个果实。',
    explanation: '①番茄表皮属于植物的保护组织，不是动物的上皮组织，A不对。②果肉储存营养，主要是薄壁组织。白色筋络里有运输物质的输导组织，B对。③果实与繁殖有关，属于生殖器官，C不对。人体血液属于结缔组织，D也不对，所以选B。',
    pitfall_summary: '果肉有营养，不等于果实就是营养器官。要看整个果实在植物生活中的作用。',
    core_understanding: '同一器官里可以有不同组织，番茄表皮负责保护，果肉能储存营养。',
    extension_tip: '番茄植株的营养器官有哪些？（答：根、茎、叶，花、果实和种子是生殖器官。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据人教版七上P40-45人体四大基本组织与植物五大主要组织及六大器官分类标准核验',
    },
    verify: V,
  },
  {
    id: 'q.bio.cell-division-hierarchy.4',
    topic_id: 'bio.cell-division-hierarchy',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '判断正误：动物细胞和植物细胞在分裂末期的分隔方式完全相同，都是通过细胞膜从细胞中部向内凹陷，最终缢裂为两个新细胞。',
    correct_boolean: false,
    misconception_hint: '回想植物细胞最外层比动物细胞多出了什么坚韧结构，它能不能像动物细胞膜那样向内凹陷缢裂？',
    solving_tip: '把注意力放在分裂快结束的时候，比较两个细胞怎样分开。',
    explanation: '①这两类细胞分裂时，细胞核先分成两个，细胞质再分成两份。②动物细胞的细胞膜从中间向内凹，把细胞分开。植物细胞有细胞壁，在原细胞中央形成新的细胞膜和细胞壁。③最后分开的方式不同，所以“完全相同”是错的。',
    pitfall_summary: '前面都要分细胞核，不代表最后也一样。看中间有没有形成新的细胞壁。',
    core_understanding: '动物细胞靠细胞膜向内凹陷分开，植物细胞则在两个新细胞之间形成新壁。',
    extension_tip: '看到细胞中央正在形成新的细胞壁，可能是哪种细胞？（答：植物细胞，比如洋葱根尖细胞。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据人教版七上P35动植物细胞分裂过程对比：植物细胞在原细胞中央形成新的细胞膜和新的细胞壁',
    },
    verify: V,
  },
  {
    id: 'q.bio.cell-division-hierarchy.5',
    topic_id: 'bio.cell-division-hierarchy',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '在“观察草履虫及其对外界刺激的反应”探究实验中，下列关于实验操作与草履虫生命活动的分析，正确的有（  ）',
    options: [
      {
        key: 'A',
        label: '草履虫身体虽小但结构精巧，细胞分化形成了专门负责呼吸的器官——表膜',
        misconception: '觉得只要能负责换气，就该算一个呼吸器官。',
      },
      {
        key: 'B',
        label: '从草履虫培养液的表层吸取液滴，是因为表层溶解氧丰富，草履虫大量聚集在此呼吸',
      },
      {
        key: 'C',
        label: '制作临时装片时在液滴中放几丝棉花纤维，是为了限制草履虫靠纤毛摆动得过快，便于观察',
      },
      {
        key: 'D',
        label: '两滴培养液相通。在右侧液滴外缘放一粒食盐，许多草履虫会避开盐粒，向左游动，说明它能逃避有害刺激',
      },
    ],
    correct_options: ['B', 'C', 'D'],
    misconception_hint: '单细胞生物只有一个细胞，任何“分化出组织/器官/系统”的表述都违背单细胞生物的定义。',
    solving_tip: '先记住一个草履虫就是一个细胞，再看每一步操作有什么用。',
    explanation: '①草履虫只有一个细胞，表膜只是细胞表面的结构，不是器官，A不对。②培养液表层氧气较多，容易找到草履虫。棉花纤维能限制它们的活动，便于观察，B、C对。③两滴液体相通时，草履虫会避开盐粒附近的刺激，D也对。选B、C、D。',
    pitfall_summary: '能换气的不一定是呼吸器官。草履虫只靠一个细胞就能完成各种生命活动。',
    core_understanding: '草履虫虽然只有一个细胞，却能运动、交换气体，还能对外界刺激作出反应。',
    extension_tip: '课本实验为什么要让两个液滴相通？（答：让草履虫能在两边来回游动，方便观察它的反应。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据人教版七上P46-49单细胞生物草履虫实验操作、结构功能与趋利避害反应核验',
    },
    verify: V,
  },
  {
    id: 'q.bio.cell-division-hierarchy.6',
    topic_id: 'bio.cell-division-hierarchy',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '显微镜下观察洋葱根尖分生区，若有 $3$ 个正在旺盛分裂的细胞（每个细胞内均含有 $16$ 条染色体），连续分裂 $3$ 轮，每轮每个细胞都分裂一次。最后共有多少个细胞？',
    correct_value: '24',
    unit: '个',
    input_hint: '填写纯整数（无需输入单位）',
    solving_tip: '先圈出起初有几个细胞、分几轮，再看题目问的单位。',
    explanation: '①题目问细胞个数，不是染色体条数。起初有3个细胞，第一轮结束时有3×2＝6个。②第二轮这6个细胞都分裂，得到6×2＝12个。③第三轮结束时有12×2＝24个，所以答案是24个，不需要用到16条染色体。',
    pitfall_summary: '别把3轮分裂算成乘3。每轮所有细胞都一分为二，要连续乘三次2。',
    core_understanding: '每个细胞每轮都分裂一次时，这一轮结束的细胞总数就是下一轮开始的个数。',
    extension_tip: '再让这24个细胞各分裂一次，会有几个？（答：24×2＝48个，每个仍有16条染色体。）',
    math_check: {
      kind: 'rational_eval',
      expression: '3 * 2 * 2 * 2',
      expected: '24',
    },
    verify: V,
  },
  {
    id: 'q.bio.cell-division-hierarchy.7',
    topic_id: 'bio.cell-division-hierarchy',
    role: 'practice',
    question_type: 'step_order',
    prompt: '请将植物根尖分生区的一个细胞完成一次细胞分裂的主要过程，按照时间先后发生的正确顺序排列：',
    items: [
      { id: 's3', label: '细胞质分成两份，每份中各含有一个细胞核' },
      { id: 's1', label: '细胞核内的染色体在分裂前完成复制' },
      { id: 's4', label: '在原来的细胞中央，形成新的细胞膜和新的细胞壁，成为两个新细胞' },
      { id: 's2', label: '染色体平均分配到两端，细胞核先由一个分成两个' },
    ],
    correct_order: ['s1', 's2', 's3', 's4'],
    misconception_hint: '先想染色体何时复制，再看两个细胞核形成后，细胞质怎么分开。',
    solving_tip: '先想怎样让两个新细胞都有一份遗传物质，再看它们怎样分开。',
    explanation: '①分裂前，细胞核里的染色体要先复制。②分裂时，染色体平均分配，形成两个细胞核。接着细胞质分成两份，每份有一个核。③最后原细胞中央形成新的细胞膜和细胞壁。所以依次是复制染色体、分核、分细胞质、形成新膜和新壁。',
    pitfall_summary: '别把复制放在分核之后。先备好两份，分开时每个新细胞才能各得一份。',
    core_understanding: '染色体先复制再平均分配，能让新细胞的染色体形态和数目与原细胞相同。',
    extension_tip: '换成动物细胞，最后也要形成新细胞壁吗？（答：不用，动物细胞没有细胞壁。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据人教版七上P35植物细胞分裂过程：染色体复制→核分裂→质分裂→中央形成新细胞膜和新细胞壁',
    },
    verify: V,
  },
  {
    id: 'q.bio.cell-division-hierarchy.8',
    topic_id: 'bio.cell-division-hierarchy',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将左侧的生物体结构实例与右侧对应的组织类型、器官类别或生理功能进行一一配对：',
    left_items: [
      { id: 'l1', label: '人体的血液与骨组织' },
      { id: 'l2', label: '植物根尖分生区与芽尖能够不断分裂的细胞群' },
      { id: 'l3', label: '甘薯的块根与马铃薯的块茎' },
      { id: 'l4', label: '草履虫体内的收集管和伸缩泡' },
    ],
    right_options: [
      { id: 'r1', label: '植物的分生组织（细胞小、壁薄、核大质浓，终生保持分裂能力）' },
      { id: 'r2', label: '绿色开花植物的生殖器官（与开花结果和繁殖后代直接相关）' },
      { id: 'r3', label: '人体的结缔组织（细胞间隙大，具有支持、连接、保护、营养等功能）' },
      { id: 'r4', label: '把单细胞体内的多余水分和废物收集起来并排到体外' },
      { id: 'r5', label: '绿色开花植物的营养器官（负责吸收、运输或制造储藏营养物质）' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r1' },
      { left_id: 'l3', right_id: 'r5' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint: '注意血液属于结缔组织而非输导组织；根和茎（哪怕长在地下储存淀粉）都属于营养器官而非生殖器官。',
    solving_tip: '看清每一行说的是人体、植物还是草履虫，再按作用配对。',
    explanation: '①血液能运输物质，骨组织能支持身体，两者都是人体的结缔组织。②根尖和芽尖能不断分裂产生新细胞的部分属于分生组织。甘薯的块根和马铃薯的块茎都储存营养，属于营养器官。③草履虫的收集管和伸缩泡负责收集并排出多余的水和废物。',
    pitfall_summary: '别看血液会运输就选输导组织。输导组织是植物用来运输物质的组织。',
    core_understanding: '配对时既要看功能，也要看属于哪类生物、说的是组织还是整个器官。',
    extension_tip: '甘薯和马铃薯都长在地下，都是根吗？（答：不是，甘薯吃的是块根，马铃薯吃的是块茎。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据人教版七上P40人体结缔组织、P43植物分生组织与营养器官、P49草履虫收集管伸缩泡功能核验',
    },
    verify: V,
  },
  {
    id: 'q.bio.cell-division-hierarchy.9',
    topic_id: 'bio.cell-division-hierarchy',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '小明同学在复习总结“人体与油菜植株的结构层次比较”时写下了以下四步推导笔记，请找出其中最早出现科学错误的一步，并选择正确的修正方案：',
    steps: [
      {
        id: 's1',
        label:
          '第一步：人的胃内表面有上皮组织，胃壁内还有平滑肌（肌肉组织）、血管内的血液（结缔组织）以及神经（神经组织）。',
      },
      {
        id: 's2',
        label: '第二步：胃是由上述多种基本组织按照一定次序结合在一起、能够贮存和初步消化食物的器官。',
      },
      {
        id: 's3',
        label:
          '第三步：同理，油菜叶片的表皮起保护作用，属于上皮组织；叶肉属于薄壁组织，叶脉内有输导组织，因此一片油菜叶也属于器官。',
      },
      {
        id: 's4',
        label:
          '第四步：胃与口腔、食管、小肠等器官共同组成人体的消化系统，而油菜由六大器官直接构成植物体，没有“系统”这一层次。',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label: '将第三步中的“上皮组织”改为“保护组织”，因为植物体表面起保护作用的是保护组织，上皮组织是动物特有的组织',
      },
      {
        key: 'B',
        label: '将第三步中的“一片油菜叶也属于器官”改为“一片油菜叶属于薄壁组织”，因为整片叶子主要用来进行光合作用',
        misconception: '看到叶肉占了大半片叶，就把整片叶当成了叶肉。',
      },
      {
        key: 'C',
        label: '将第一步中的“血液（结缔组织）”改为“血液（输导组织）”，因为血液在血管中循环流动起运输作用',
        misconception: '觉得只要在体内运送物质，就都叫输导组织。',
      },
      {
        key: 'D',
        label: '将第四步改为“油菜的花、果实、种子共同组成生殖系统”，因为多细胞植物体和动物体一样都具有系统层次',
        misconception: '觉得植物也要繁殖，就一定也有生殖系统这一层。',
      },
    ],
    correct_option: 'A',
    misconception_hint: '仔细检查第三步中对油菜叶表皮的组织命名，看看是不是误用了动物体的专属组织名称。',
    solving_tip: '先看胃的组织名称，再看写到油菜叶时有没有沿用动物的名称。',
    explanation: '①胃里有多种组织，合起来能储存和初步消化食物，所以前两步正确。②第三步把植物表皮写成上皮组织，应改为保护组织。B把整片叶当成一种组织，C把人体血液当成植物的输导组织，都不对。③D给油菜加上了系统这一层，也不对。所以最早错在第三步，选A。',
    pitfall_summary: '第三步的结论虽对，理由里却有一个名称用错了。检查时别只看最后一句。',
    core_understanding: '叶和胃都是由多种组织组成的器官，但植物和动物的组织名称不完全相同。',
    extension_tip: '人的皮肤和一片油菜叶在哪个层次相同？（答：两者都由多种组织组成，都是器官。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据人教版七上P40-44人体基本组织与植物主要组织对比：植物叶表皮属于保护组织而非上皮组织',
    },
    verify: V,
  },
  {
    id: 'q.bio.cell-division-hierarchy.10',
    topic_id: 'bio.cell-division-hierarchy',
    role: 'practice',
    question_type: 'choice',
    prompt: '人体的结构层次由小到大是：细胞→组织→器官→系统→人体。下列结构中，属于器官的是（  ）',
    options: [
      {
        key: 'A',
        label: '血液',
        misconception: '血液里有多种细胞，就以为它是器官，其实血液属于结缔组织。',
      },
      {
        key: 'B',
        label: '神经元',
        misconception: '神经元很长，看起来复杂，但它只是一个细胞，也叫神经细胞。',
      },
      {
        key: 'C',
        label: '消化系统',
        misconception: '把系统和器官混为一谈，系统是由多个器官组成的。',
      },
      {
        key: 'D',
        label: '心脏',
      },
    ],
    correct_option: 'D',
    solving_tip: '器官是由几种不同的组织按一定次序结合在一起、完成一定功能的结构。逐个看哪一项符合。',
    explanation:
      '①神经元是一个细胞，属于细胞层次。②血液是一种结缔组织，属于组织层次。③心脏由肌肉组织、上皮组织、结缔组织和神经组织等多种组织构成，能推动血液流动，属于器官，所以选D。④消化系统由口腔、胃、肠等多个器官组成，属于系统层次。',
    pitfall_summary: '最容易把血液当成器官。血液能流动，看上去不像组织，但它是由细胞和细胞间物质组成的结缔组织。',
    core_understanding: '细胞构成组织，几种组织构成器官，几个器官构成系统，各系统协调配合构成完整的人体。',
    extension_tip: '追问：胃属于哪个层次？它属于哪个系统？（答：胃是器官，属于消化系统。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '七上第一单元第三章动物体的结构层次：神经元为细胞，血液为结缔组织，心脏由多种组织构成为器官，消化系统为系统',
    },
    verify: V,
  },
  {
    id: 'q.bio.cell-division-hierarchy.11',
    topic_id: 'bio.cell-division-hierarchy',
    role: 'practice',
    question_type: 'true_false',
    prompt: '判断正误：细胞能从周围环境中吸收营养物质，体积不断长大。所以只要营养充足，一个细胞可以无限地长大。',
    correct_boolean: false,
    solving_tip: '想一想：我们的身体长大，主要是因为细胞变大了，还是细胞变多了？',
    explanation:
      '①新分裂出来的细胞很小，能从周围吸收营养物质，体积逐渐增大，这就是细胞生长。②但是细胞不能无限长大。长到一定大小后，有的细胞会分裂成两个，有的就不再生长。③生物体长大，既靠细胞生长使体积增大，也靠细胞分裂使数目增多。④所以说法错误。',
    pitfall_summary: '容易以为细胞“吃得多就能一直长”。实际上细胞长到一定程度就停止生长或进行分裂。',
    core_understanding: '生物体由小长大，与细胞的生长、分裂和分化都有关系：生长使细胞变大，分裂使细胞变多，分化形成不同组织。',
    extension_tip: '追问：一棵小树长成大树，主要靠什么？（答：靠细胞分裂增加细胞数目，同时靠细胞生长增大细胞体积。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '七上第一单元第三章第1节：细胞生长使体积增大但不能无限长大，生物体由小长大与细胞生长、分裂和分化有关',
    },
    verify: V,
  },
  {
    id: 'q.bio.cell-division-hierarchy.12',
    topic_id: 'bio.cell-division-hierarchy',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '人体由多个系统组成。请把左侧的系统和右侧它的主要功能配对。',
    left_items: [
      { id: 'l1', label: '消化系统' },
      { id: 'l2', label: '呼吸系统' },
      { id: 'l3', label: '泌尿系统' },
      { id: 'l4', label: '神经系统' },
    ],
    right_options: [
      { id: 'r3', label: '形成和排出尿液' },
      { id: 'r5', label: '把营养物质和氧运送到全身各处' },
      { id: 'r1', label: '消化食物、吸收营养物质' },
      { id: 'r4', label: '调节和控制人体的各项生命活动' },
      { id: 'r2', label: '吸入氧气、呼出二氧化碳' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r1' },
      { left_id: 'l2', right_id: 'r2' },
      { left_id: 'l3', right_id: 'r3' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint: '“运送营养物质和氧”是哪个系统的功能？左边没有它。',
    solving_tip: '从系统的名字想它管什么：消化管食物，呼吸管气体，泌尿管尿液，神经管指挥。',
    explanation:
      '①消化系统负责消化食物、吸收营养物质。②呼吸系统负责吸入氧气、呼出二氧化碳。③泌尿系统负责形成和排出尿液。④神经系统负责调节和控制各项生命活动。⑤“把营养物质和氧运送到全身”是循环系统的功能，左侧没有，是干扰项。',
    pitfall_summary: '容易把“运输氧气”当成呼吸系统的功能。呼吸系统负责交换气体，把氧送到全身各处的是循环系统。',
    core_understanding: '人体各系统分工不同，又在神经系统等的调节下协调配合，共同完成各项生命活动。',
    extension_tip: '追问：踢足球时，哪些系统在一起工作？（答：运动、呼吸、循环、神经等多个系统共同参与。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '七上第一单元第三章动物体的结构层次：人体八大系统及功能，消化系统消化吸收、呼吸系统气体交换、泌尿系统形成排出尿液、神经系统调节控制、循环系统运输物质',
    },
    verify: V,
  },

  // ==================== Topic 2: bio.algae-plants-groups ====================
  {
    id: 'q.bio.algae-plants-groups.1',
    topic_id: 'bio.algae-plants-groups',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '某校生物兴趣小组在池塘、潮湿墙角和山林阴湿处分别采集到水绵、葫芦藓和肾蕨三种生物样本。下列关于这三类生物形态结构与作用的叙述，正确的是（  ）',
    options: [
      {
        key: 'A',
        label: '水绵生活在淡水中，已有根、茎、叶的分化，能通过叶片进行光合作用释放氧气',
        misconception: '看到水绵是绿色的，就以为只有长出叶子才能进行光合作用。',
      },
      {
        key: 'B',
        label: '葫芦藓植株矮小，依靠假根吸收土壤中的水分和无机盐，并通过茎内的导管向上运输',
        misconception: '觉得名字里有根，就能像树根一样吸水，再用导管往上送。',
      },
      {
        key: 'C',
        label: '肾蕨叶片背面有许多褐色的隆起，里面装满了细小的种子，因此比葫芦藓高大得多',
        misconception: '把叶背小包里的孢子想成了会发芽的小种子。',
      },
      {
        key: 'D',
        label: '葫芦藓的叶大多只有一层细胞，对二氧化硫等有毒气体十分敏感，可作监测空气污染程度的指示植物',
      },
    ],
    correct_option: 'D',
    solving_tip: '先比较三种生物有没有根和输导组织，再看叶背的小包里装着什么。',
    explanation: '①水绵是藻类，没有真正的根、茎、叶，A不对。葫芦藓的假根主要起固定作用，茎状部分没有导管，B不对。②肾蕨叶背的褐色小包里是孢子，不是种子，C不对。③葫芦藓的叶大多只有一层细胞，容易受有害气体影响，能帮助判断空气污染程度，选D。',
    pitfall_summary: '别把能长出新个体的小颗粒都叫种子。蕨类植物不结种子，靠孢子繁殖。',
    core_understanding: '苔藓植物的叶很薄，有害气体容易侵入细胞，因此能用来监测空气污染。',
    extension_tip: '肾蕨比葫芦藓长得高，和什么组织有关？（答：肾蕨有能运输水分等物质的输导组织。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据人教版（2024）七上P58-63藻类、苔藓植物和蕨类植物的主要特征与作用核验',
    },
    verify: V,
  },
  {
    id: 'q.bio.algae-plants-groups.2',
    topic_id: 'bio.algae-plants-groups',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '在“观察种子的结构”实验中，将浸软的玉米种子从中央纵向剖开，在剖面上滴一滴稀碘液，用放大镜观察，可以看到被染成蓝色的结构主要是______。',
    accepted_answers: ['胚乳', '玉米胚乳', '玉米的胚乳', '胚乳部分', '玉米种子的胚乳', '玉米种子胚乳'],
    placeholder: '填写玉米种子中储存淀粉的两个字结构名称',
    misconception_hint: '淀粉遇碘变蓝；回想玉米（单子叶植物）与菜豆（双子叶植物）储存营养物质的结构有什么不同！',
    solving_tip: '先想遇到碘会变蓝的物质，再想玉米粒里哪部分含它最多。',
    explanation: '①碘液能让淀粉变蓝，所以要找玉米粒里储存大量淀粉的地方。②玉米只有一片子叶，胚旁边还有一大片胚乳，里面储存着丰富的淀粉。③剖面上主要变蓝的就是这部分。题目问结构名称，不是问物质名称，所以填“胚乳”。',
    pitfall_summary: '别把淀粉当成结构名称。淀粉是储存的物质，胚乳是储存它的地方。',
    core_understanding: '用碘液检验淀粉时，变蓝的部位能帮助我们找到种子储存淀粉的地方。',
    extension_tip: '换成菜豆种子，主要在哪里储存营养？（答：主要储存在两片肥厚的子叶里。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据人教版（2024）七上P66观察玉米种子结构实验：剖面滴加碘液变蓝的部分是胚乳',
    },
    verify: V,
  },
  {
    id: 'q.bio.algae-plants-groups.3',
    topic_id: 'bio.algae-plants-groups',
    role: 'practice',
    question_type: 'choice',
    prompt: '对比菜豆种子和玉米种子的基本结构，下列分析正确的是（  ）',
    options: [
      {
        key: 'A',
        label: '两种种子中“新植物的幼体”都是胚，且胚都由胚芽、胚轴、胚根和子叶四部分组成',
      },
      {
        key: 'B',
        label: '玉米种子的胚比菜豆种子的胚多了一个“胚乳”，因此玉米的胚共由五部分组成',
        misconception: '看到胚乳和胚挨在一起，名字又像，就把它们算成一体。',
      },
      {
        key: 'C',
        label: '菜豆种子和玉米种子萌发所需的营养物质，都主要储存在肥厚的子叶中',
        misconception: '记得菜豆靠子叶储存营养，就照搬到玉米上。',
      },
      {
        key: 'D',
        label: '剥下玉米粒最外层透明的皮只是种皮，说明一粒完整的玉米粒仅属于种子而非果实',
        misconception: '只剥下一层皮，就以为玉米粒外面没有果皮。',
      },
    ],
    correct_option: 'A',
    solving_tip: '把胚的组成和储存营养的部位分开比较，别把两张清单混在一起。',
    explanation: '①菜豆和玉米的胚都由胚芽、胚轴、胚根和子叶组成，A对。②玉米的胚乳不属于胚，B不对。菜豆主要靠子叶储存营养，玉米主要靠胚乳，C不对。③玉米粒外面的果皮和种皮紧贴在一起，整粒是果实，D不对。所以选A。',
    pitfall_summary: '别把种子里的结构全算进胚。看清胚乳虽在种子里，却在胚的旁边。',
    core_understanding: '胚是新植物的幼体，菜豆和玉米的胚都有四部分，只是子叶数目不同。',
    extension_tip: '把菜豆种子的两片子叶拿掉，胚还完整吗？（答：不完整，子叶本来就是胚的一部分。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据人教版（2024）七上P65-67菜豆种子和玉米种子结构异同比较表核验',
    },
    verify: V,
  },
  {
    id: 'q.bio.algae-plants-groups.4',
    topic_id: 'bio.algae-plants-groups',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '判断正误：银杏树结出的“白果”虽然俗名里带一个“果”字，但它的种子外面没有果皮包被，因此银杏属于裸子植物，“白果”实际上是种子而不是果实。',
    correct_boolean: true,
    misconception_hint: '判断果实还是种子，不能看俗名带不带“果”字，唯一标准是“种子外面有没有果皮包被”！',
    solving_tip: '别急着看“白果”叫什么，先看种子外面包着的是不是果皮。',
    explanation: '①果实里有种子，种子外面还包着果皮。光凭名字里有个“果”字，不能确定它就是果实。②银杏的“白果”是种子，外面虽然有种皮，却没有果皮。③种子外没有果皮包被的种子植物叫裸子植物，所以题目的判断正确。',
    pitfall_summary: '裸露不是指连种皮都没有。分清种皮和果皮，才不会被外面的一层皮骗过。',
    core_understanding: '判断种子植物属于哪一类，要看种子外有没有果皮，而不是看外层软硬。',
    extension_tip: '松子外面有硬壳，松树就属于被子植物吗？（答：不是，硬壳是种皮，不是果皮。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据人教版（2024）七上P67-68裸子植物定义及银杏“白果”为裸露种子无果皮包被核验',
    },
    verify: V,
  },
  {
    id: 'q.bio.algae-plants-groups.5',
    topic_id: 'bio.algae-plants-groups',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '关于种子植物（裸子植物与被子植物）的特征及适应陆地生活的原因，下列说法正确的有（  ）',
    options: [
      {
        key: 'A',
        label: '油松、红豆杉和水杉的种子都裸露在外，没有果皮包被，都属于裸子植物',
      },
      {
        key: 'B',
        label: '被子植物的果皮不仅能保护里面的种子，不少果皮还能帮助种子传播，有助于被子植物在陆地上广泛分布',
      },
      {
        key: 'C',
        label: '松树上的“球果”成熟后木质鳞片张开露出松子，说明鳞片属于果皮，松树属于被子植物',
        misconception: '觉得鳞片能遮住松子，作用像果皮，就把它当成果皮。',
      },
      {
        key: 'D',
        label: '与苔藓、蕨类产生的单细胞孢子相比，种子通常有营养储备和种皮保护，能更好地适应不利环境',
      },
    ],
    correct_options: ['A', 'B', 'D'],
    misconception_hint: '特别留意松树的“球果”只是木质种鳞着生裸露种子的结构，并不是由果皮包被种子构成的真正果实！',
    solving_tip: '先看种子外面有没有果皮，再比较种子和一粒孢子有什么不同。',
    explanation: '①油松、红豆杉和水杉的种子外都没有果皮，属于裸子植物，A对。松树球果上的鳞片不是果皮，C不对。②被子植物的果皮能保护种子，有些还有助于传播，B对。③种子通常有营养储备和种皮保护，比单个孢子更能耐受不利环境，D对。所以选A、B、D。',
    pitfall_summary: '别见球果就当果实。先看松子是长在鳞片上，还是被果皮包在里面。',
    core_understanding: '种皮保护幼嫩的胚，储存的营养能供胚发育，这有助于种子植物适应陆地生活。',
    extension_tip: '种子有营养储备，萌发就不用水了吗？（答：不是，萌发仍然需要适量的水。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据人教版（2024）七上P65-70种子比孢子的优势、松球果非果实、裸子植物与被子植物特征核验',
    },
    verify: V,
  },
  {
    id: 'q.bio.algae-plants-groups.6',
    topic_id: 'bio.algae-plants-groups',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '生物实验课上，某小组同学完整解剖了 $15$ 粒饱满的菜豆种子和 $10$ 粒饱满的玉米种子。若每粒种子的胚均完好无损，该小组同学在这些种子中一共能观察到多少片子叶？',
    correct_value: '40',
    unit: '片',
    input_hint: '填写纯整数（无需输入单位）',
    solving_tip: '先在菜豆和玉米旁边分别写上每粒有几片子叶。',
    explanation: '①每粒菜豆种子有两片子叶，15粒就有15×2＝30片。②每粒玉米种子只有一片子叶，10粒有10×1＝10片。胚乳不是子叶，不要算进去。③把两种种子的子叶片数相加，30＋10＝40，所以一共有40片。',
    pitfall_summary: '别直接把种子粒数相加。每粒菜豆有两片子叶，要先把粒数乘2。',
    core_understanding: '两种种子都有胚，胚里都有子叶，但一粒菜豆的子叶数是一粒玉米的两倍。',
    extension_tip: '把其中一粒菜豆换成一粒玉米，总数怎样变？（答：少一片子叶，变成39片。）',
    math_check: {
      kind: 'rational_eval',
      expression: '15 * 2 + 10 * 1',
      expected: '40',
    },
    verify: V,
  },
  {
    id: 'q.bio.algae-plants-groups.7',
    topic_id: 'bio.algae-plants-groups',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '请将下列四种常见生物按照其所属类群在形态结构上“由简单到复杂”（从无根茎叶分化，到出现假根与类似茎叶、出现输导组织靠孢子繁殖，再到产生裸露种子繁殖）的顺序依次排列：',
    items: [
      { id: 's3', label: '肾蕨（生活在森林阴湿处，叶片背面生有褐色孢子囊群）' },
      { id: 's1', label: '海带（生活在海水中，依靠叶状体进行光合作用）' },
      { id: 's4', label: '银杏（高大乔木，秋天结出种子裸露在外的“白果”）' },
      { id: 's2', label: '葫芦藓（植株矮小，依靠假根固着在潮湿墙角地面）' },
    ],
    correct_order: ['s1', 's2', 's3', 's4'],
    misconception_hint: '先判断每种生物所属类群（藻类、苔藓植物、蕨类植物、裸子植物），再按结构由简单到复杂排序。',
    solving_tip: '先找没有根、茎、叶之分的，再找唯一会结种子的。',
    explanation: '①海带虽然扁平像叶，却没有根、茎、叶的分化，排第一。②葫芦藓有假根和类似茎、叶的结构，排第二。肾蕨有真正的根、茎、叶和输导组织，靠孢子繁殖，排第三。③银杏能产生种子，排最后。顺序是海带、葫芦藓、肾蕨、银杏。',
    pitfall_summary: '别按个头大小排。海带能长得很长，身体却没有真正的根、茎、叶。',
    core_understanding: '区分这四种生物，可以依次比较根、茎、叶的分化情况、输导组织和种子。',
    extension_tip: '换一种有根、茎、叶，叶背有孢子囊群的植物，应放在哪一类？（答：和肾蕨同属蕨类植物。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据人教版（2024）七上第二单元第一章藻类→苔藓植物→蕨类植物→裸子植物结构复杂程度递进规律核验',
    },
    verify: V,
  },
  {
    id: 'q.bio.algae-plants-groups.8',
    topic_id: 'bio.algae-plants-groups',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将左侧的生物或自然资源实例与右侧对应的类群结构特征进行一一配对：',
    left_items: [
      { id: 'l1', label: '紫菜与水绵' },
      { id: 'l2', label: '课本中提到的一类古代高大植物，靠孢子繁殖，遗体能形成煤' },
      { id: 'l3', label: '我国一级保护植物红豆杉' },
      { id: 'l4', label: '花生与向日葵' },
    ],
    right_options: [
      { id: 'r1', label: '古代蕨类植物（有真正的根、茎、叶和输导组织，靠孢子繁殖）' },
      { id: 'r2', label: '苔藓植物（具有假根，叶大多只有一层细胞，体内没有输导组织）' },
      { id: 'r3', label: '被子植物（种子外有果皮包被，花生和向日葵的种子都有两片子叶）' },
      { id: 'r4', label: '藻类（没有根、茎、叶的分化，是大气中氧气的重要来源）' },
      { id: 'r5', label: '裸子植物（种子裸露在外、无果皮包被，没有真正的花和果实）' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r4' },
      { left_id: 'l2', right_id: 'r1' },
      { left_id: 'l3', right_id: 'r5' },
      { left_id: 'l4', right_id: 'r3' },
    ],
    misconception_hint: '红豆杉种子外红色的部分并不是果皮。不能光看名字里有没有“杉”字来分类。',
    solving_tip: '先看水中生活的例子和煤的来源，再比较两组种子的外层。',
    explanation: '①紫菜和水绵都没有根、茎、叶的分化，配藻类。古代高大的蕨类植物遗体经过漫长变化，能形成煤。②红豆杉的种子外没有果皮，配裸子植物。③花生和向日葵的种子外都有果皮，配被子植物。四组里没有苔藓植物。',
    pitfall_summary: '别把红豆杉种子外面红色的部分当成果皮。看起来像果实，不一定真是果实。',
    core_understanding: '植物分类要比较结构。种子外有没有果皮，比颜色、名字或生长地点更能说明问题。',
    extension_tip: '平时嗑的葵花子，外面的硬壳是什么？（答：是果皮，里面的仁才是种子。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据人教版（2024）七上P58-70藻类供氧、古代蕨类成煤、红豆杉属裸子植物、花生向日葵属被子植物核验',
    },
    verify: V,
  },
  {
    id: 'q.bio.algae-plants-groups.9',
    topic_id: 'bio.algae-plants-groups',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '小华在完成“观察菜豆种子和玉米种子的结构”实验后整理了以下四条实验报告结论，请找出其中最早出现科学错误的一条，并选出正确的修正方案：',
    steps: [
      {
        id: 's1',
        label: '第一步：剥去浸软菜豆种子最外层坚韧的种皮后，分开合拢着的两片肥厚子叶，可在放大镜下看清胚芽、胚轴和胚根。',
      },
      {
        id: 's2',
        label: '第二步：菜豆种子没有胚乳，它萌发早期所需的营养物质主要储存在这两片肥厚的子叶里。',
      },
      {
        id: 's3',
        label: '第三步：用刀片将玉米种子从中央纵向剖开，在剖面上滴一滴稀碘液，可以看到玉米那一片肥厚的子叶迅速变成深蓝色。',
      },
      {
        id: 's4',
        label: '第四步：对比两种种子可以发现，无论菜豆种子还是玉米种子，都有种皮和胚，胚都是新植物的幼体。',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label: '将第一步改为“菜豆种子剥去种皮后只有一片子叶”，因为双子叶植物指的是拥有两片胚芽',
        misconception: '把双子叶的“双”理解成有两个胚芽。',
      },
      {
        key: 'B',
        label: '将第二步改为“菜豆种子的营养物质主要储存在种皮中”，因为种皮包在最外面而且最坚韧厚实',
        misconception: '觉得种皮包得严实，营养就一定藏在种皮里。',
      },
      {
        key: 'C',
        label: '将第三步中“那一片肥厚的子叶迅速变成深蓝色”改为“储存淀粉的胚乳部分被染成蓝色，而子叶只有薄薄一片”',
      },
      {
        key: 'D',
        label: '将第四步改为“玉米种子的胚除了胚芽、胚轴、胚根、子叶外，还包括胚乳”，因为胚乳也在玉米粒内部',
        misconception: '认为只要在种皮里面，就都是胚的一部分。',
      },
    ],
    correct_option: 'C',
    misconception_hint: '回想玉米种子纵切面上滴加稀碘液后，究竟是哪个富含淀粉的结构变蓝？玉米的一片子叶肥厚吗？',
    solving_tip: '按记录顺序，先检查菜豆的两片子叶，再找玉米剖面变蓝的位置。',
    explanation: '①菜豆有两片肥厚的子叶，里面储存着营养，前两步正确。A把子叶说成胚芽，B把储存营养的地方说成种皮，都不对。②玉米只有一片薄子叶，遇碘明显变蓝的是富含淀粉的胚乳，第三步最先出错。③D把胚乳算进胚，也不对。所以选C。',
    pitfall_summary: '别把菜豆子叶肥厚的特点套在玉米上。看玉米剖面时，先找大片的胚乳。',
    core_understanding: '观察两种种子时，要分别记录子叶的数目、厚薄和储存营养的部位。',
    extension_tip: '能不能根据玉米胚乳变蓝就说它是新植物的幼体？（答：不能，变蓝说明含淀粉，新植物的幼体是胚。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据人教版（2024）七上P66观察菜豆种子和玉米种子结构实验步骤与碘液染色现象核验',
    },
    verify: V,
  },
  {
    id: 'q.bio.algae-plants-groups.10',
    topic_id: 'bio.algae-plants-groups',
    role: 'practice',
    question_type: 'choice',
    prompt: '一棵桃树有根、茎、叶、花、果实、种子六种器官。其中全部属于生殖器官的一组是（  ）',
    options: [
      {
        key: 'A',
        label: '根、茎、叶',
        misconception: '把负责营养的器官当成了生殖器官。',
      },
      {
        key: 'B',
        label: '花、叶、种子',
        misconception: '把叶也算进来了，叶主要进行光合作用制造有机物，属于营养器官。',
      },
      {
        key: 'C',
        label: '根、果实、种子',
        misconception: '把根也算进来了，根主要吸收水和无机盐，属于营养器官。',
      },
      {
        key: 'D',
        label: '花、果实、种子',
      },
    ],
    correct_option: 'D',
    solving_tip: '先分清两类器官：哪些和植物自身生长有关，哪些和繁殖后代有关。',
    explanation:
      '①根、茎、叶与植物吸收营养、运输物质、制造有机物有关，叫营养器官。②花、果实、种子与植物繁殖后代有关，叫生殖器官。③所以全部属于生殖器官的是花、果实、种子，选D。④其他选项都混进了根或叶。',
    pitfall_summary: '容易因为“种子能长成新植株”就把与之相连的根也算进去。分类时只看这个器官本身的主要功能。',
    core_understanding: '被子植物（绿色开花植物）由六种器官组成，根、茎、叶是营养器官，花、果实、种子是生殖器官。',
    extension_tip: '追问：我们吃的马铃薯属于哪一类器官？（答：马铃薯是块茎，属于营养器官。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '七上第二单元第一章种子植物：绿色开花植物由根、茎、叶（营养器官）和花、果实、种子（生殖器官）六种器官组成',
    },
    verify: V,
  },
  {
    id: 'q.bio.algae-plants-groups.11',
    topic_id: 'bio.algae-plants-groups',
    role: 'practice',
    question_type: 'fill_blank',
    prompt: '藻类、苔藓和蕨类植物都不结种子。它们产生一种很小的生殖细胞来繁殖后代，这种生殖细胞叫________。',
    accepted_answers: ['孢子'],
    placeholder: '填两个字',
    misconception_hint: '肾蕨叶背面那些褐色隆起里装的就是它。',
    solving_tip: '回想肾蕨叶片背面的褐色小点里面是什么。',
    explanation:
      '①藻类、苔藓和蕨类植物都不能产生种子。②它们产生一种很小的生殖细胞，叫孢子。孢子落在温暖潮湿的地方，就能萌发长成新个体。③因此这三类植物被统称为孢子植物。所以填“孢子”。',
    pitfall_summary: '容易把肾蕨叶背面的褐色隆起当成种子。那是孢子囊群，里面装的是孢子，不是种子。',
    core_understanding: '按繁殖方式，植物可分为孢子植物（藻类、苔藓、蕨类）和种子植物（裸子植物、被子植物）。',
    extension_tip: '追问：为什么蕨类植物大多生活在阴湿的环境中？（答：孢子萌发和受精都离不开水，所以生殖过程需要潮湿环境。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '七上第二单元第一章：藻类、苔藓、蕨类植物不结种子，用孢子繁殖，统称孢子植物',
    },
    verify: V,
  },
  {
    id: 'q.bio.algae-plants-groups.12',
    topic_id: 'bio.algae-plants-groups',
    role: 'practice',
    question_type: 'error_spot',
    prompt: '小丽整理了几类植物的特点，写了四条笔记。请找出最先出错的一条，并选出正确的改法。',
    steps: [
      { id: 's1', label: '第一条：海带是藻类，没有根、茎、叶的分化，整个身体都能进行光合作用。' },
      { id: 's2', label: '第二条：葫芦藓有类似茎和叶的分化，但它的根是假根，只起固着作用。' },
      { id: 's3', label: '第三条：肾蕨有真正的根、茎、叶，但体内没有输导组织，所以长得不高。' },
      { id: 's4', label: '第四条：桃树的种子外有果皮包被，属于被子植物。' },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label: '第一条应改为：海带有根、茎、叶，用根吸收海水中的无机盐',
        misconception: '把海带基部的固着器当成了根，其实海带没有根、茎、叶的分化。',
      },
      {
        key: 'B',
        label: '第二条应改为：葫芦藓有真正的根，能从土壤中吸收大量水分',
        misconception: '没记住苔藓的“根”是假根，吸水主要靠叶。',
      },
      {
        key: 'C',
        label: '第三条应改为：肾蕨有真正的根、茎、叶，体内有输导组织，所以一般比苔藓高大',
      },
      {
        key: 'D',
        label: '第四条应改为：桃树的种子是裸露的，属于裸子植物',
        misconception: '把桃核当成了果皮外面的种子，其实桃的种子包在果实里。',
      },
    ],
    correct_option: 'C',
    solving_tip: '逐条核对“有没有根茎叶”“有没有输导组织”这两点。',
    explanation:
      '①第一条：海带属于藻类，没有根、茎、叶的分化，正确。②第二条：葫芦藓有类似茎和叶的分化，根是假根，正确。③第三条：蕨类植物有真正的根、茎、叶，而且体内有输导组织，能把水分运到较高的地方，所以一般比苔藓高大。第三条说没有输导组织，是最先出错的一条，选C。④第四条：桃树种子外有果皮，是被子植物，正确。',
    pitfall_summary: '容易把苔藓和蕨类的特点弄混。苔藓没有输导组织，长不高；蕨类有输导组织，可以长得比较高大。',
    core_understanding: '从藻类到苔藓、蕨类再到种子植物，植物的结构越来越复杂，越来越适应陆地生活。',
    extension_tip: '追问：古代高大的蕨类植物埋在地下，经过漫长年代变成了什么？（答：变成了煤。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '七上第二单元第一章：藻类无根茎叶分化；苔藓有类似茎叶、假根、无输导组织；蕨类有根茎叶和输导组织；被子植物种子外有果皮包被',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'bio-g7a-hierarchy-plants-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
