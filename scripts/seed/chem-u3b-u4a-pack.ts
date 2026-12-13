import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 课程扩充教研组（双人核验）',
  date: '2026-12-10',
};

const TOPICS: Topic[] = [
  {
    id: 'chem.elements-periodic-intro',
    subject: 'chemistry',
    name: '元素、元素符号与元素周期表初步',
    grade: 9,
    stage: '初中',
    module: 'chem_matter_micro',
    standard:
      '化学课标（2022）物质的组成与结构：认识元素的含义、元素符号的意义及元素分类，能从元素组成角度区分单质、化合物与氧化物，能利用元素周期表获取元素原子的基本信息',
    curriculum_ref:
      '《义务教育化学课程标准（2022年版）》核心概念“物质的组成与结构”（主题二）：人教版（2024）九年级化学上册第三单元《物质构成的奥秘》课题3《元素》（P72–80）及第四单元课题2物质分类（P94–95）',
    mastery:
      '能准确辨析元素的宏观含义与元素符号的宏微观意义，熟记地壳元素含量前四位与元素偏旁分类，正确区分混合物、单质、化合物与氧化物，并能熟练读取元素周期表单元格四项信息推算粒子数目',
    verify: V,
    study_guide: {
      concept_plain:
        '食品包装上的“钙”指的是钙元素，不是某一个钙原子。质子数相同的一类原子统称为一种元素。知道物质含有哪些元素，可以帮助我们给物质分类。想查一种元素的符号或原子的质子数，可以翻元素周期表。',
      core_rules: [
        '说水由什么组成，要说氢、氧两种元素。说一个水分子由什么构成，要说2个氢原子和1个氧原子。',
        '双字母元素符号第一个字母大写，第二个小写。比如铜写作Cu，既能表示铜元素、一个铜原子，也能表示铜这种物质。',
        '只含一种物质的是纯净物。纯净物中只含一种元素的叫单质，含不同元素的叫化合物。恰好含两种元素且其中一种是氧的化合物叫氧化物。',
        '周期表中每种元素占一格，格内有中文名和符号。左上角的原子序数等于核内质子数，下面的相对原子质量是比较出来的数，不是克数。',
      ],
      steps: [
        '看要说明的是物质的组成，还是一个分子的构成。可以数原子有几个，不能说有几个氧元素。',
        '读元素名称和符号。金字旁常提示这是金属元素，但汞也是金属，常温下水银就是液态的汞。',
        '数样品里有几种物质。只有一种物质时，再数元素种类，判断是单质还是化合物。',
        '查周期表里的原子序数。原子不带电，核外电子数也等于这个数。',
      ],
      pitfall:
        '氧气和臭氧混在一起只含氧元素，却有两种物质，不能叫单质。读元素符号还要留意前面的数字，2Fe只表示两个铁原子，不再表示铁元素。',
      parent_tip:
        '找一袋加碘盐，问孩子：“这里的碘指什么？如果写成2I又表示什么？”能说出前者是碘元素、后者是两个碘原子，就分清了种类和个数。',
      worked_example: {
        problem: '元素周期表中，硅这一格有14、Si、硅和28.08。硅是哪类元素？按质量算，它在地壳中排第几？一个硅原子有几个质子？纯净的二氧化硅是哪类物质？',
        walkthrough: [
          '第一步：看名称。“硅”带石字旁，是非金属元素。按质量算，地壳中含量前四位依次是氧、硅、铝、铁，所以硅排第二。',
          '第二步：找原子序数。14表示一个硅原子有14个质子。28.08是相对原子质量，不是质子数。',
          '第三步：数二氧化硅里的元素。它是纯净物，只含硅和氧两种元素，其中一种是氧，所以是氧化物。',
        ],
        answer: '硅是非金属元素，在地壳中的含量排第二。一个硅原子有14个质子，二氧化硅是氧化物。',
      },
      mistake_contrast: {
        wrong: '高锰酸钾里有氧，所以它是氧化物。',
        correct: '高锰酸钾是含氧的化合物，但不是氧化物。',
        analysis: '找到氧还不够，还要把其他元素也数一遍。高锰酸钾有钾、锰、氧三种元素，比氧化物多了一种。',
      },
      quick_checks: [
        { question: '钠原子变成钠离子，还是钠元素吗？', answer: '是。失去电子后核里的质子还是11个，元素种类没变。' },
        { question: 'Fe和3Fe各能表示什么？', answer: 'Fe能表示铁元素、一个铁原子或铁这种物质。3Fe只表示三个铁原子。' },
      ],
    },
  },
  {
    id: 'chem.water-purification-electrolysis',
    subject: 'chemistry',
    name: '水的净化与水的组成（电解水实验）',
    grade: 9,
    stage: '初中',
    module: 'chem_elements_reactions',
    standard:
      '化学课标（2022）物质的组成与化学变化：认识水资源的保护与水的净化常用方法，掌握过滤基本实验操作，通过水的电解与氢气的燃烧实验探究并实证水由氢、氧两种元素组成',
    curriculum_ref:
      '《义务教育化学课程标准（2022年版）》核心概念“物质的组成与结构”“物质的化学变化”及必做实验：人教版（2024）九年级化学上册第四单元《自然界的水》课题1《水资源及其利用》、课题2《水的组成》及实验活动2《水的组成及变化的探究》（P81–95、P107）',
    mastery:
      '能按净化程度排序沉降、过滤、吸附、蒸馏流程并排查过滤操作故障，牢记点燃氢气前验纯，能根据电解水实验现象准确推出正负极气体种类、体积比、质量比及水的宏观元素组成',
    verify: V,
    study_guide: {
      concept_plain:
        '浑浊的河水经过处理变清了，里面还可能溶着看不见的杂质。净化水就是设法把这些杂质除去。要知道水本身由什么组成，可以给水通直流电，让水分解，这叫电解水。检验生成的两种气体，就能知道水由氢、氧两种元素组成。',
      core_rules: [
        '明矾让悬浮的杂质更快沉到底部，这叫沉降。过滤能拦住难溶的固体，活性炭能吸附一些带颜色或气味的杂质，投药消毒可以杀菌。',
        '过滤时把滤纸润湿，贴紧漏斗内壁。滤纸边缘低于漏斗口，液面低于滤纸边缘，防止泥水绕过滤纸。',
        '蒸馏是把水加热变成水蒸气，再冷却收集成液态水。溶在水里的食盐等杂质留在原来的容器里。',
        '电解水时，正极产生氧气，负极产生氢气。同温同压下，氧气和氢气的体积比约为1∶2，质量比约为8∶1。',
      ],
      steps: [
        '看要除去什么。泥沙可以过滤掉，异味可以用活性炭吸附。要除去溶解的盐，可以用蒸馏法取水。',
        '检查液体流过的地方。烧杯嘴靠着玻璃棒，棒的下端轻靠三层滤纸的一边，漏斗下端管口紧靠接水的烧杯内壁。',
        '比较两管气体的体积，再看各接电源哪一极。正极气体能使燃着的木条烧得更旺，负极气体能燃烧。',
        '写出水的组成。化学反应前后元素种类不变，水分解生成氢气和氧气，说明水含氢元素和氧元素。',
      ],
      pitfall:
        '别把电解后才生成的氢气和氧气说成水里原有的两种气体。写比例时也要先写清气体名称和比较的是体积还是质量。氢气里混有一定量空气，遇火可能爆炸，点燃前必须先检查纯度。',
      parent_tip:
        '把一小勺盐溶在一杯水里，问孩子：“水看起来很清，能用滤纸把盐滤出来吗？”孩子能说出盐已经溶在水里，会跟水一起穿过滤纸，说明懂得清水未必是纯水。',
      worked_example: {
        problem: '电解水时，在相同温度和压强下，接电源a极的一管收集到8 mL气体，接b极的一管收集到16 mL。a极是哪一极？怎样检验这一管气体？实验说明水由什么组成？',
        walkthrough: [
          '第一步：比较体积。两管气体的体积比是8∶16，也就是1∶2。较少的一管是氧气，接电源正极，所以a极是正极。',
          '第二步：看老师怎样检验。切断电源后，把燃着的木条放在这管的尖嘴口，慢慢放出气体。木条燃烧得更旺，符合氧气能帮助燃烧的特点。',
          '第三步：找出两种气体含哪些元素。氧气含氧元素，氢气含氢元素。水分解时不会凭空多出新的元素，所以这两种元素都来自水。',
        ],
        answer: 'a极是正极。放出的气体使燃着的木条烧得更旺。水由氢、氧两种元素组成。',
      },
      mistake_contrast: {
        wrong: '电解水得到的氢气是氧气的两倍重。',
        correct: '同温同压下，氢气的体积约为氧气的两倍，质量却只有氧气的约八分之一。',
        analysis: '管上的刻度读出的是体积，不是质量。同样体积的氢气比氧气轻得多，不能把体积比当成质量比。',
      },
      quick_checks: [
        { question: '自来水清澈透明，就是纯净物吗？', answer: '不是。自来水里还溶有一些矿物质，是混合物。' },
        { question: '老师检查氢气纯度时听到尖锐的爆鸣声，说明什么？', answer: '说明氢气不纯，不能直接点燃气源处的氢气。' },
      ],
    },
  },
];

const DEPENDENCIES: Dependency[] = [
  {
    from: 'chem.molecules-atoms-ions',
    to: 'chem.elements-periodic-intro',
    strength: 'hard',
    reason:
      '元素定义为质子数（核电荷数）相同的一类原子的总称，读懂元素周期表单元格直接依赖质子数、核外电子数与相对原子质量概念',
    verify: V,
  },
  {
    from: 'chem.air-oxygen-properties',
    to: 'chem.elements-periodic-intro',
    strength: 'soft',
    reason: '将物质细分为单质、化合物与氧化物之前，必须先能在宏观层面区分纯净物与混合物',
    verify: V,
  },
  {
    from: 'chem.changes-and-lab-basics',
    to: 'chem.water-purification-electrolysis',
    strength: 'soft',
    reason: '过滤操作的“一贴二低三靠”和液体倾倒引流直接调用化学实验常用仪器操作规范',
    verify: V,
  },
  {
    from: 'chem.elements-periodic-intro',
    to: 'chem.water-purification-electrolysis',
    strength: 'soft',
    reason:
      '由电解水生成氢气和氧气两种单质推导出“水由氢、氧两种元素组成”，依赖化学反应前后元素种类不变及单质化合物分类',
    verify: V,
  },
];

const QUESTIONS: Question[] = [
  // =========================================================================
  // Topic 1: chem.elements-periodic-intro (q.1 .. q.9)
  // =========================================================================
  {
    id: 'q.chem.elements-periodic-intro.1',
    topic_id: 'chem.elements-periodic-intro',
    role: 'primary',
    question_type: 'choice',
    prompt: '关于“元素”的概念以及物质宏观组成与微观构成的描述，下列说法正确的是（　　）',
    options: [
      {
        key: 'A',
        label: '水是由2个氢元素和1个氧元素组成的',
        misconception: '把一个水分子中的原子个数照搬给了元素。',
      },
      {
        key: 'B',
        label: '质子数相同的两种微观粒子一定属于同种元素',
        misconception: '以为所有粒子都像单个原子那样只有一个原子核。',
      },
      {
        key: 'C',
        label: '不同种元素的本质区别是原子核内的质子数（即核电荷数）不同',
      },
      {
        key: 'D',
        label: '二氧化碳分子是由碳元素和氧元素构成的',
        misconception: '记得二氧化碳含碳和氧，就用元素来描述一个分子的构成。',
      },
    ],
    correct_option: 'C',
    solving_tip: '先圈出句子说的是一种物质、一个分子，还是一类原子。',
    explanation: '①说水的组成要说氢、氧两种元素，不能像A那样数几个元素。一个二氧化碳分子由原子构成，D把原子写成了元素。②B说的粒子还可能是分子。例如一个水分子和一个氖原子都有10个质子，却不能说它们属于同种元素。③元素是质子数相同的一类原子的总称，区分元素看质子数，选C。',
    pitfall_summary: '别把“一类原子”换成“所有粒子”。一个分子里可能有好几个原子核。',
    core_understanding: '给原子分类看核里的质子数。说一种物质含哪些元素时，说的是原子的种类。',
    extension_tip: '一个二氧化碳分子由什么构成？（答：由一个碳原子和两个氧原子构成。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '元素定义为质子数（核电荷数）相同的一类原子的总称，只讲种类不讲个数，宏观物质配元素组成，微观分子配原子构成',
    },
    verify: V,
  },
  {
    id: 'q.chem.elements-periodic-intro.2',
    topic_id: 'chem.elements-periodic-intro',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '地壳中各种元素的含量（质量分数）排在前四位的依次是氧、硅、铝、铁，其中含量最高的金属元素是____（请填写该元素的中文名称，如“铁”，或直接填写其元素符号）。',
    accepted_answers: ['铝', '铝元素', 'Al', '铝（Al）', '铝元素（Al）', 'Al（铝）'],
    case_sensitive: true,
    placeholder: '例如：铁 或 Fe',
    solving_tip: '留意题目中“金属”两个字，从给出的顺序往后找。',
    explanation: '①题目已经按质量分数从高到低列出氧、硅、铝、铁。质量分数就是一种元素的质量占总质量的比例。②氧和硅都是非金属元素，所以排在最前面的两种都不符合要求。③铝和铁都是金属元素，铝排在铁前面，所以填铝，也可写Al。',
    pitfall_summary: '看到含量最高容易直接填氧。先分清问的是所有元素，还是只比较金属元素。',
    core_understanding: '按质量算，地壳中含量最多的元素是氧，含量最多的金属元素是铝。',
    extension_tip: '地壳中含量排第二的金属元素是什么？（答：铁，在全部元素中排第四。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '人教版九上第三单元课题3图3-19：地壳含量前四位依次为氧、硅、铝、铁，其中氧和硅为非金属元素，含量最高的金属元素为铝（Al）',
    },
    verify: V,
  },
  {
    id: 'q.chem.elements-periodic-intro.3',
    topic_id: 'chem.elements-periodic-intro',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '钛合金因强度高、耐腐蚀而被广泛用于航空航天和医疗器械。在元素周期表的钛元素单元格中，左上角数字为 $22$，右上角符号为 $\\text{Ti}$，中间汉字为“钛”，最下方数字为 $47.87$。据此判断，下列说法正确的是（　　）',
    options: [
      {
        key: 'A',
        label: '钛属于非金属元素',
        misconception: '不熟悉钛这种材料，没注意它的名字有金字旁。',
      },
      {
        key: 'B',
        label: '1个钛原子的核外电子数为 $22$',
      },
      {
        key: 'C',
        label: '由原子序数可以断定，每个钛原子核内的中子数都为 $22$',
        misconception: '以为原子序数把中子数也告诉我们了。',
      },
      {
        key: 'D',
        label: '1个钛原子的真实质量为 $47.87\\text{ g}$',
        misconception: '看到带小数的质量数值，就按平常称重的习惯加上克。',
      },
    ],
    correct_option: 'B',
    solving_tip: '找出左上角和下方的两个数，先说清它们分别代表什么。',
    explanation: '①“钛”有金字旁，是金属元素，A错。左上角的22是原子序数，也就是一个钛原子的质子数。②原子不带电，电子也有22个，B对。原子序数不表示中子数，C没有依据。③47.87是相对原子质量，不是一个原子有多少克，D错。所以选B。',
    pitfall_summary: '别把质子数和中子数当成一定相等。原子不带电只要求质子数等于电子数。',
    core_understanding: '周期表按原子序数给元素编号，这个数与原子核所带的正电荷数相同。',
    extension_tip: '一个钛原子的核带几个单位的正电荷？（答：22个，每个质子带一个单位正电荷。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '周期表单元格左上角原子序数22=质子数=原子核外电子数；钛带钅旁属金属元素；47.87为相对原子质量无单位g，故B正确',
    },
    verify: V,
  },
  {
    id: 'q.chem.elements-periodic-intro.4',
    topic_id: 'chem.elements-periodic-intro',
    role: 'practice',
    question_type: 'true_false',
    prompt: '判断正误：由同种元素组成的物质一定是单质。（　　）',
    correct_boolean: false,
    solving_tip: '想想只含同一种元素的样品里，能不能同时有两种物质。',
    explanation: '①单质必须是纯净物，也就是只含一种物质，而且只由一种元素组成。②氧气和臭氧都是由氧元素组成的，但氧分子和臭氧分子不同，氧气和臭氧是两种物质。③把它们混合后仍只含氧元素，却是混合物，不是单质。所以判断为错。',
    pitfall_summary: '只数元素会漏掉混合物。先看样品有几种物质，再数元素有几种。',
    core_understanding: '一种元素可以组成不同的单质，所以元素种类少不等于物质种类也少。',
    extension_tip: '一瓶只有臭氧的气体属于什么类别？（答：只含一种物质和一种元素，属于单质。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '单质是由同种元素组成的纯净物；氧气与臭氧混合只含氧一种元素但属于混合物而非单质，故该命题为假',
    },
    verify: V,
  },
  {
    id: 'q.chem.elements-periodic-intro.5',
    topic_id: 'chem.elements-periodic-intro',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '（多选）下列关于元素符号书写规范、元素分类特例及符号宏微观意义的说法中，正确的有（　　）',
    options: [
      {
        key: 'A',
        label: '铜、氯、硅三种元素的符号分别写作 $\\text{Cu}$、$\\text{Cl}$、$\\text{Si}$，都是第一个字母大写，第二个字母小写',
      },
      {
        key: 'B',
        label: '化学符号 $2\\text{N}$ 既可以宏观表示氮元素，也可以微观表示2个氮原子',
        misconception: '以为在N前写上数字后，原来的所有意思都还在。',
      },
      {
        key: 'C',
        label: '“汞”（俗称水银）虽然汉字不带“钅”字旁，但它属于常温下呈液态的金属元素',
      },
      {
        key: 'D',
        label: '符号 $\\text{Cu}$ 既能表示铜元素和1个铜原子，也能宏观表示铜这种金属单质',
      },
    ],
    correct_options: ['A', 'C', 'D'],
    solving_tip: '先看符号的大小写和前面的数字，再想汞和铜各有什么特点。',
    explanation: '①双字母符号首字母大写、第二个小写，Cu、Cl、Si都合要求，A对。2N只表示两个氮原子，B错。②汞没有金字旁，但水银的确是常温下呈液态的金属，C对。③铜由铜原子构成，Cu能表示铜元素、一个铜原子和铜这种物质，D对。选A、C、D。',
    pitfall_summary: '别看见N就答氮元素。前面写了2，问的就是两个氮原子。',
    core_understanding: '元素符号可以表示一种元素和它的一个原子，像铜这样由原子直接构成的物质也能用它表示。',
    extension_tip: '写三个铜原子时，3应该放在哪里？（答：放在符号前，写作3Cu。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '双字母元素符号首大次小（Cu、Cl、Si）；汞是唯一不带钅旁的液态金属元素；Cu具三重意义；2N仅表示2个氮原子，故A、C、D正确',
    },
    verify: V,
  },
  {
    id: 'q.chem.elements-periodic-intro.6',
    topic_id: 'chem.elements-periodic-intro',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '铁元素的原子序数为26。已知某一种铁原子的相对原子质量约为56。已知在原子中“相对原子质量 $\\approx$ 质子数 $+$ 中子数”，请估算这种铁原子核内有多少个中子？',
    correct_value: '30',
    unit: '个',
    input_hint: '请直接填写整数，无需输入单位',
    solving_tip: '把质子和中子看成核里的两部分，先找总数再减去已知的一部分。',
    explanation: '①铁的原子序数为26，所以这个铁原子核里有26个质子。②题目给出这种铁原子的相对原子质量约为56，按题给的近似关系，质子数和中子数之和取56。③从总数里减去质子数，56－26＝30。所以估算有30个中子。',
    pitfall_summary: '别把周期表里的数当成每个铁原子的精确数据。这里是按题目给定的近似值估算。',
    core_understanding: '估算中子数时，用这种原子的相对原子质量的近似整数减去质子数。',
    extension_tip: '一种碳原子有6个质子，相对原子质量约为13，中子数约是多少？（答：13－6＝7个。）',
    math_check: {
      kind: 'rational_eval',
      expression: '56 - 26',
      expected: '30',
    },
    verify: V,
  },
  {
    id: 'q.chem.elements-periodic-intro.7',
    topic_id: 'chem.elements-periodic-intro',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '小林从大类到小类，逐步判断一种样品是不是氧化物。请给下面四步排序。',
    items: [
      {
        id: 's1',
        label: '这种纯净物含有不止一种元素，属于化合物',
      },
      {
        id: 's2',
        label: '两种元素中有一种是氧，所以这种化合物是氧化物',
      },
      {
        id: 's3',
        label: '样品只含一种物质，属于纯净物',
      },
      {
        id: 's4',
        label: '数一数，这种化合物恰好含有两种元素',
      },
    ],
    correct_order: ['s3', 's1', 's4', 's2'],
    solving_tip: '先看哪一步把混合物分了出去，再找每次新添的条件。',
    explanation: '①先确定样品只含一种物质，是纯净物。再看有几种元素，不止一种就属于化合物。②化合物还可能含三种或更多元素，所以接着要确认正好有两种元素。③最后确认其中一种是氧。所以从大类到小类依次是纯净物、化合物、两种元素组成的化合物、氧化物。',
    pitfall_summary: '别一见氧就归到氧化物。比如氧气只有一种元素，连化合物都不是。',
    core_understanding: '氧化物是化合物中的一类，除了含氧，还必须只含另一种元素。',
    extension_tip: '食盐的主要成分氯化钠含钠、氯两种元素，是氧化物吗？（答：不是，两种元素中没有氧。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '氧化物判定的严格包含层级为：物质→纯净物（s3）→化合物（s1）→两种元素组成的化合物（s4）→含氧元素的氧化物（s2），顺序唯一',
    },
    verify: V,
  },
  {
    id: 'q.chem.elements-periodic-intro.8',
    topic_id: 'chem.elements-periodic-intro',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将左侧的四种常见物质与右侧最准确、最具体的物质类别描述一一配对：',
    left_items: [
      { id: 'l1', label: '洁净的空气' },
      { id: 'l2', label: '液态氧（$\\text{O}_2$）' },
      { id: 'l3', label: '冰水共存物（$\\text{H}_2\\text{O}$）' },
      { id: 'l4', label: '高锰酸钾（$\\text{KMnO}_4$）' },
    ],
    right_options: [
      { id: 'r1', label: '由两种元素组成且含氧元素的氧化物' },
      { id: 'r2', label: '含有氮气、氧气等多种物质的混合物' },
      { id: 'r3', label: '由三种元素组成的含氧化合物（非氧化物）' },
      { id: 'r4', label: '由同种元素组成的非金属单质' },
      { id: 'r5', label: '由同种元素组成的金属单质' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r2' },
      { left_id: 'l2', right_id: 'r4' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r3' },
    ],
    solving_tip: '先找哪份样品有多种物质，再把其余三份按元素种类分开。',
    explanation: '①洁净空气仍有氮气和氧气等，是混合物。液态氧只含氧气，是非金属单质。②冰和液态水都是水，只含氢、氧两种元素，属于氧化物。③高锰酸钾有钾、锰、氧三种元素。所以依次配混合物、非金属单质、氧化物和含三种元素的含氧化合物。',
    pitfall_summary: '别把冰和水当成两种物质。它们只是状态不同，都是由水分子构成的。',
    core_understanding: '要数物质的种类，不能只看样品分几层、有什么颜色或有几种状态。',
    extension_tip: '一瓶里只有液态氧和氧气，算混合物吗？（答：不算，两种状态下都是氧气。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '洁净空气为混合物(r2)，液态氧为非金属单质(r4)，冰水共存物只含H2O为氧化物(r1)，高锰酸钾含K、Mn、O三种元素为含氧化合物非氧化物(r3)',
    },
    verify: V,
  },
  {
    id: 'q.chem.elements-periodic-intro.9',
    topic_id: 'chem.elements-periodic-intro',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '某同学阅读元素周期表中铝元素的单元格（左上角 $13$、右上角 $\\text{Al}$、中间“铝”、最下方 $26.98$）后，写下了以下四步学习笔记。请找出其中最早出现错误的一步，并选择正确的修正方案：',
    steps: [
      {
        id: 's1',
        label: '第一步：由中文名称“铝”带“钅”字旁可知铝属于金属元素，且铝是地壳中含量最高的金属元素。',
      },
      {
        id: 's2',
        label: '第二步：由左上角原子序数为 $13$，可知1个铝原子核内有 $13$ 个质子，核外也有 $13$ 个电子。',
      },
      {
        id: 's3',
        label: '第三步：由最下方数字 $26.98$，可知1个铝原子的真实质量为 $26.98\\text{ g}$。',
      },
      {
        id: 's4',
        label: '第四步：若在元素符号前加上数字写成 $2\\text{Al}$，则该符号只具有微观意义，表示2个铝原子。',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label: '应将第三步修改为：1个铝原子的真实质量为 $13\\text{ g}$',
        misconception: '以为只是看错了位置，换成左上角的数就能写克。',
      },
      {
        key: 'B',
        label: '应将第三步修改为：铝元素的相对原子质量为 $26.98\\text{ g}$',
        misconception: '以为只要名称中有质量两个字就应该写克。',
      },
      {
        key: 'C',
        label: '应将第三步修改为：铝元素的相对原子质量为 $26.98$（单位为“1”，通常省略不写）',
      },
      {
        key: 'D',
        label: '应将第三步修改为：1个铝原子核内含有 $26.98$ 个中子',
        misconception: '知道原子核里有中子，就把另一个数当成了中子数。',
      },
    ],
    correct_option: 'C',
    solving_tip: '把铝这一格的13和26.98分别读出来，再看它们能不能带克。',
    explanation: '①铝是地壳中含量最高的金属元素。原子序数13表示铝原子有13个质子和13个电子，前两步都对。②第三步把相对原子质量当成克数。A把编号写成克数，B仍多写了克，D把小数当成中子个数，都不对。③第四步的2Al表示两个铝原子，没错。所以最先错在第三步，改为相对原子质量26.98，选C。',
    pitfall_summary: '看见“质量”先别急着加单位。相对原子质量是和标准相比的结果，不写克。',
    core_understanding: '周期表中原子序数是整数，相对原子质量可以带小数，两者都不表示一个原子的实际克数。',
    extension_tip: '铝原子失去三个电子后还有几个电子？（答：13－3＝10个，核里仍有13个质子。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        's1、s2、s4均完全正确；s3将周期表下方相对原子质量26.98误作1个原子的真实质量26.98g，应改为相对原子质量为26.98（无单位g）',
    },
    verify: V,
  },
  {
    id: 'q.chem.elements-periodic-intro.10',
    topic_id: 'chem.elements-periodic-intro',
    role: 'practice',
    question_type: 'choice',
    prompt: '关于元素周期表的排列方式，下列说法正确的是（  ）',
    options: [
      {
        key: 'A',
        label: '元素按原子序数由小到大排列，共有7个横行，每个横行叫一个周期',
      },
      {
        key: 'B',
        label: '元素是按相对原子质量由小到大排列的',
        misconception: '看到表格里写着相对原子质量，就以为排序依据是它。',
      },
      {
        key: 'C',
        label: '同一个横行里的元素全是金属元素',
        misconception: '只看了周期开头的几个元素，没看到同一横行后面还有非金属和稀有气体。',
      },
      {
        key: 'D',
        label: '原子序数等于这种原子核内的中子数',
        misconception: '把原子序数和中子数混在一起，其实原子序数等于质子数。',
      },
    ],
    correct_option: 'A',
    solving_tip: '先回想元素周期表是按哪个数排队的，再想想一个横行从左到右都有哪些元素。',
    explanation:
      '①元素周期表按原子序数从小到大排列。原子序数就是核电荷数，也等于质子数，所以B和D都不对。②周期表一共有7个横行，每一个横行叫一个周期，A对。③除第一周期外，每个周期开头是金属元素，靠近末尾是非金属元素，最后是稀有气体元素，所以C不对。④答案选A。',
    pitfall_summary: '相对原子质量大多也随原子序数变大，所以很多人以为是按它排序。排序的依据其实是原子序数。',
    core_understanding: '元素周期表把元素按质子数排好队。看懂它，就能从一格里读出元素的原子序数、符号、名称和相对原子质量。',
    extension_tip: '追问：元素周期表每一周期最后一个元素属于哪一类？（答：稀有气体元素，如氦、氖、氩。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '九上第三单元课题3元素周期表：按原子序数递增排列，7个横行（周期）、18个纵列；每周期开头为金属元素（第一周期除外），靠近尾部为非金属元素，结尾为稀有气体元素',
    },
    verify: V,
  },
  {
    id: 'q.chem.elements-periodic-intro.11',
    topic_id: 'chem.elements-periodic-intro',
    role: 'practice',
    question_type: 'fill_blank',
    prompt: '元素的中文名称有规律：氦、氖、氩、氧、氮等元素的名称都带“____”字头，表示它们的单质在常温下是气体。',
    accepted_answers: ['气', '气字头', '“气”'],
    placeholder: '填一个汉字',
    misconception_hint: '想想这几个字共同的上半部分是什么。',
    solving_tip: '把“氦、氖、氩”写在纸上，找出它们共同的偏旁。',
    explanation:
      '①元素名称的偏旁可以帮我们判断元素种类。②金属元素多带“钅”旁，但汞例外。固态非金属元素带“石”旁，如碳、硅、硫。液态非金属元素带“氵”旁，如溴。③氦、氖、氩、氧、氮都带“气”字头，它们的单质常温下都是气体。所以填“气”。',
    pitfall_summary: '别把“气”字头和“钅”旁、“石”旁的含义弄混。另外要记住汞是金属却没有“钅”旁。',
    core_understanding: '汉字偏旁能帮助记忆元素种类和单质常温下的状态，但判断时要注意汞这样的特例。',
    extension_tip: '追问：“硅”和“磷”的单质常温下是什么状态？（答：都是固体，所以名称带“石”旁。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '九上第三单元课题3元素分类：气态非金属元素名称带“气”字头，固态非金属带“石”旁，液态非金属带“氵”旁，金属带“钅”旁（汞除外）',
    },
    verify: V,
  },
  {
    id: 'q.chem.elements-periodic-intro.12',
    topic_id: 'chem.elements-periodic-intro',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '有几个元素符号很容易写混。请把左侧的元素符号和右侧的元素名称配对。',
    left_items: [
      { id: 'l1', label: '$\\text{Mg}$' },
      { id: 'l2', label: '$\\text{Mn}$' },
      { id: 'l3', label: '$\\text{Hg}$' },
      { id: 'l4', label: '$\\text{Ag}$' },
    ],
    right_options: [
      { id: 'r4', label: '银' },
      { id: 'r5', label: '铝' },
      { id: 'r2', label: '锰' },
      { id: 'r1', label: '镁' },
      { id: 'r3', label: '汞' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r1' },
      { left_id: 'l2', right_id: 'r2' },
      { left_id: 'l3', right_id: 'r3' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint: 'Mg 和 Mn 只差第二个字母，Hg 和 Ag 也只差第一个字母。',
    solving_tip: '先配自己最有把握的一个，再用排除法配剩下的。注意有一个名称用不上。',
    explanation:
      '①$\\text{Mg}$ 是镁，$\\text{Mn}$ 是锰，两个符号只差第二个字母。②$\\text{Hg}$ 是汞，也就是水银，常温下是液体。$\\text{Ag}$ 是银。③铝的符号是 $\\text{Al}$，这里没有出现，是多出来的干扰项。',
    pitfall_summary: '最容易把镁和锰、汞和银写反。可以记：高锰酸钾里有锰，是 Mn；温度计里的水银是 Hg。',
    core_understanding: '元素符号多来自元素的拉丁文名称，第一个字母大写，第二个字母小写。字母不同就是不同的元素。',
    extension_tip: '追问：铝和氯的元素符号怎么写？（答：铝是 Al，氯是 Cl。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '九上第三单元课题3常见元素符号表：镁 Mg、锰 Mn、汞 Hg、银 Ag、铝 Al',
    },
    verify: V,
  },

  // =========================================================================
  // Topic 2: chem.water-purification-electrolysis (q.1 .. q.9)
  // =========================================================================
  {
    id: 'q.chem.water-purification-electrolysis.1',
    topic_id: 'chem.water-purification-electrolysis',
    role: 'primary',
    question_type: 'choice',
    prompt: '实验室用直流电进行电解水实验以探究水的组成，下列关于该实验的现象、数据与结论说法正确的是（　　）',
    options: [
      {
        key: 'A',
        label: '与电源正极相连的玻璃管内产生的气体能被点燃，发出淡蓝色火焰',
        misconception: '记住氢气能燃烧，却把产生氢气的电极记反了。',
      },
      {
        key: 'B',
        label: '正极与负极收集到的气体质量比约为 $1:2$',
        misconception: '看到刻度是1∶2，就当成了两种气体的质量比。',
      },
      {
        key: 'C',
        label: '该实验证明水是由氢气和氧气两种物质组成的',
        misconception: '以为电解像过滤一样，只是把原来混在一起的物质分开。',
      },
      {
        key: 'D',
        label: '正极产生的气体能使带火星的木条复燃，实验证明水是由氢、氧两种元素组成的',
      },
    ],
    correct_option: 'D',
    solving_tip: '先写出正极和负极分别生成什么气体，再对照现象和比例。',
    explanation: '①正极产生氧气，能帮助木条燃烧。发出淡蓝色火焰的是氢气，来自负极，A说反了。②同温同压下，氧气和氢气的体积比约为1∶2，质量比约为8∶1，B混淆了这两个比。③两种气体是分解生成的，不是原来混在水里的，C错。反应前后元素种类不变，水由氢、氧元素组成，选D。',
    pitfall_summary: '不要把氢气和氢元素混用。说实验产生了什么用气体名称，说水的组成用元素名称。',
    core_understanding: '从水分解得到的两种气体可以推知水的组成，因为化学变化不会产生新的元素种类。',
    extension_tip: '正极和负极哪边的气体体积更大？（答：同温同压下，负极的氢气体积约为正极氧气的两倍。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '电解水正极产氧气（使带火星木条复燃）、负极产氢气（淡蓝色火焰），正负体积比1:2、质量比8:1，结论为水由氢、氧两种元素组成',
    },
    verify: V,
  },
  {
    id: 'q.chem.water-purification-electrolysis.2',
    topic_id: 'chem.water-purification-electrolysis',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '在实验室进行过滤操作以除去水中的难溶性固体杂质时，向漏斗内倾倒待过滤液体必须使用玻璃棒，此时玻璃棒所起的作用是____（填两个字的实验术语）。',
    accepted_answers: ['引流', '引流液体', '引导液体流下', '引导液体流动', '引导水流', '引导液体流入漏斗', '引流作用', '起引流作用', '导流'],
    placeholder: '请填写2字标准实验术语',
    solving_tip: '顺着水流看，液体离开烧杯嘴以后沿着什么进入漏斗？',
    explanation: '①倾倒时让烧杯嘴靠在玻璃棒上，玻璃棒的下端轻靠三层滤纸的一边。②液体沿玻璃棒慢慢流进漏斗，不容易溅出，也不会直接冲击滤纸。③像这样给液体指明流动方向的作用叫引流，所以填“引流”。',
    pitfall_summary: '别写成搅拌。过滤时玻璃棒要靠稳，来回搅动可能把湿滤纸戳破。',
    core_understanding: '同样是玻璃棒，溶解时可以用来搅拌，过滤时则是让液体沿着它流下。',
    extension_tip: '玻璃棒的下端为什么靠三层滤纸的一边？（答：这里厚一些，不容易被戳破。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版九上实验4-2过滤操作规范：待过滤液体沿玻璃棒慢慢向漏斗中倾倒，玻璃棒的标准作用为“引流”',
    },
    verify: V,
  },
  {
    id: 'q.chem.water-purification-electrolysis.3',
    topic_id: 'chem.water-purification-electrolysis',
    role: 'practice',
    question_type: 'choice',
    prompt: '关于自来水厂净水流程与实验室常用净水方法的原理分析，下列说法完全正确的是（　　）',
    options: [
      {
        key: 'A',
        label: '活性炭除去水中的色素和异味利用了其吸附性，属于物理变化；投药消毒杀菌则属于化学变化',
      },
      {
        key: 'B',
        label: '向浑浊河水中加入明矾并搅拌，可以直接杀灭水中的细菌和病毒',
        misconception: '看见加了明矾后水变清，就以为细菌也都被杀死了。',
      },
      {
        key: 'C',
        label: '天然水经过沉降、过滤、活性炭吸附三步处理变得无色透明后，就已经属于纯净物',
        misconception: '认为眼睛看不见杂质就说明水里只有水分子。',
      },
      {
        key: 'D',
        label: '在沉降、过滤、吸附、蒸馏四种单一净水操作中，过滤的净化程度最高',
        misconception: '以为滤纸上的小孔能把所有杂质都挡下来。',
      },
    ],
    correct_option: 'A',
    solving_tip: '先想每种方法除掉了什么，再看有没有生成新物质。',
    explanation: '①活性炭把一些带颜色和气味的杂质吸附在表面，没有生成新物质。投药消毒会发生化学变化，A对。②明矾帮助悬浮杂质沉降，不能替代消毒，B错。清水中还可能溶有盐，C错。③过滤拦不住溶解的盐，蒸馏却能把水和盐分开，D错。所以选A。',
    pitfall_summary: '清澈只是看不见悬浮的颗粒，不能说明里面没有溶解的杂质。',
    core_understanding: '吸附是让一些杂质附着在固体表面，过滤是用滤纸等材料拦住难溶的固体。',
    extension_tip: '透明的食盐水用普通滤纸过滤，滤液里还有盐吗？（答：有，溶解的盐会随水通过滤纸。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '活性炭吸附无新物质生成属物理变化，投药消毒属化学变化；明矾仅促沉降；过滤吸附后仍含可溶物属混合物；蒸馏净化程度最高，故A正确',
    },
    verify: V,
  },
  {
    id: 'q.chem.water-purification-electrolysis.4',
    topic_id: 'chem.water-purification-electrolysis',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '判断正误：氢气具有可燃性，若混有一定量的空气或氧气遇明火可能发生爆炸，因此点燃氢气前必须先检验其纯度。（　　）',
    correct_boolean: true,
    solving_tip: '留意题中说的是纯净的氢气，还是混有空气的氢气。',
    explanation: '①氢气能燃烧。空气中含有氧气，所以氢气里混入空气后，里面也就有了氧气。②两者混合到一定比例，遇火可能迅速燃烧并发生爆炸。看气体的颜色不能排除这种危险。③因此点燃氢气前必须先检验纯度，题目说法正确。',
    pitfall_summary: '氢气和空气都是无色的。不能因为没看到杂质，就觉得可以直接点燃。',
    core_understanding: '检验纯度是为了防止混有一定量空气或氧气的氢气遇火发生爆炸。',
    extension_tip: '老师检验氢气时听到尖锐的爆鸣声，说明什么？（答：氢气不纯，不能直接点燃气源处的气体。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '人教版九上第四单元课题2：混有一定量空气或氧气的氢气遇明火会发生爆炸，因此点燃氢气前必须检验纯度，该命题为真',
    },
    verify: V,
  },
  {
    id: 'q.chem.water-purification-electrolysis.5',
    topic_id: 'chem.water-purification-electrolysis',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '（多选）某同学在实验室组装过滤装置过滤浑浊河水，过滤结束后发现承接烧杯中的滤液仍然浑浊。造成滤液仍浑浊的可能原因有（　　）',
    options: [
      {
        key: 'A',
        label: '折叠滤纸或使用玻璃棒时不小心戳破了滤纸',
      },
      {
        key: 'B',
        label: '倾倒待过滤液体时，漏斗内的液面高过了滤纸边缘',
      },
      {
        key: 'C',
        label: '滤纸没有紧贴漏斗内壁，滤纸与漏斗壁之间残留了气泡',
        misconception: '记得滤纸要贴紧，就以为有气泡一定会让泥沙穿过去。',
      },
      {
        key: 'D',
        label: '下方用于承接滤液的烧杯事先没有洗净，内壁沾有泥沙污物',
      },
    ],
    correct_options: ['A', 'B', 'D'],
    solving_tip: '想一想，泥沙能从哪里绕过滤纸，又可能在哪里重新混进水里？',
    explanation: '①滤纸有破洞，泥水能从洞里漏下去。液面超过滤纸边缘，泥水又能从边上流下去，所以A、B都可能。②滤纸和漏斗壁之间有气泡主要使过滤变慢，并不会给泥沙开出通道，C不选。③接水的烧杯内有泥沙，滤液也会再次变浑浊。所以选A、B、D。',
    pitfall_summary: '别把过滤得慢和滤液浑浊当成一回事。判断时要找泥沙进入滤液的机会。',
    core_understanding: '滤液是穿过滤纸后收集到的液体。要让它保持澄清，既要滤纸完好，也要接水的容器干净。',
    extension_tip: '发现滤纸破了，怎样处理已经接到的浑水？（答：换上完好的滤纸，用干净的烧杯重新过滤收集。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '过滤后滤液仍浑浊的三大标准原因为：滤纸破损(A)、液面高于滤纸边缘(B)、承接烧杯不干净(D)；留有气泡(C)仅减慢过滤速度',
    },
    verify: V,
  },
  {
    id: 'q.chem.water-purification-electrolysis.6',
    topic_id: 'chem.water-purification-electrolysis',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '在电解水实验中，接通直流电源一段时间后，若在与电源正极相连的玻璃管内收集到 $12\\text{ mL}$ 氧气，则在相同温度和压强下，理论上与电源负极相连的玻璃管内大约可收集到多少 $\\text{mL}$ 氢气？',
    correct_value: '24',
    unit: 'mL',
    input_hint: '请直接填写整数，无需输入单位',
    solving_tip: '先看12 mL是哪种气体的体积，再看要求的是哪种气体。',
    explanation: '①正极产生氧气，负极产生氢气。相同温度和压强下，氢气和氧气的体积比约为2∶1。②题中12 mL氧气对应一份，氢气占两份，应当用12乘2。③12 mL×2＝24 mL，比氧气多一倍，符合负极气体较多的现象。所以填24。',
    pitfall_summary: '先别急着除以2。已知的是体积小的氧气，求体积大的氢气应该乘2。',
    core_understanding: '比较气体体积要在同温同压下进行。电解水时，每生成一份体积的氧气就生成约两份体积的氢气。',
    extension_tip: '如果负极收集到30 mL气体，正极约有多少？（答：同温同压下约有30÷2＝15 mL。）',
    math_check: {
      kind: 'rational_eval',
      expression: '12 * 2',
      expected: '24',
    },
    verify: V,
  },
  {
    id: 'q.chem.water-purification-electrolysis.7',
    topic_id: 'chem.water-purification-electrolysis',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '请按课本图4-9所示的自来水厂净水过程，给下面四道工序排序。',
    items: [
      {
        id: 's1',
        label: '将滤去泥沙的清液送入活性炭吸附池，利用疏松多孔结构除去水中的色素和异味',
      },
      {
        id: 's2',
        label: '取天然水后先加入明矾等絮凝剂，使水中微小悬浮杂质凝聚并在反应沉淀池中较快沉降',
      },
      {
        id: 's3',
        label: '在配水送往用户管网前向清水中投药消毒，杀灭水中的细菌和病毒，最终制得自来水',
      },
      {
        id: 's4',
        label: '将沉降后的上层水体引入过滤池，通过沙砾过滤层除去水中剩余的难溶性固体杂质',
      },
    ],
    correct_order: ['s2', 's4', 's1', 's3'],
    solving_tip: '从刚取来的浑水出发，找出哪一步需要用到已经沉降过的水。',
    explanation: '①先加入能让细小颗粒聚在一起的絮凝剂，例如明矾，让杂质较快沉降。②上层水中还有没沉下去的泥沙，先过滤拦住它们。再让水通过活性炭，吸附一些带颜色和气味的杂质。③最后按图示流程投药消毒。所以依次是沉降、过滤、吸附、消毒。',
    pitfall_summary: '过滤后水虽然清了，也不能省去消毒。清澈不等于水中没有致病微生物。',
    core_understanding: '自来水厂的不同工序各有作用，先除去大部分悬浮物，也能让后面的滤层不容易堵塞。',
    extension_tip: '为什么不直接把很浑的水送到过滤池？（答：泥沙太多，滤层容易堵，先沉降能减轻负担。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '人教版九上第四单元课题1P86图4-9自来水厂净水过程：加絮凝剂反应沉淀(s2)→过滤池(s4)→活性炭吸附池(s1)→投药消毒(s3)',
    },
    verify: V,
  },
  {
    id: 'q.chem.water-purification-electrolysis.8',
    topic_id: 'chem.water-purification-electrolysis',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将左侧的水资源利用、净水或实验操作与右侧对应的核心作用或科学原理一一配对：',
    left_items: [
      { id: 'l1', label: '过滤时使漏斗下端管口紧靠烧杯内壁' },
      { id: 'l2', label: '实验室采用蒸馏法处理普通自来水' },
      { id: 'l3', label: '电解水实验时向纯水中加入少量硫酸钠溶液或氢氧化钠溶液' },
      { id: 'l4', label: '农田灌溉由传统大水漫灌改为喷灌、滴灌' },
    ],
    right_options: [
      { id: 'r1', label: '增强水的导电性，加快电解水产生气体的速率' },
      { id: 'r2', label: '使滤液沿烧杯内壁顺畅流下，防止液滴飞溅' },
      { id: 'r3', label: '除去水中溶解的盐等杂质，收集净化程度较高的水' },
      { id: 'r4', label: '提高农业用水利用率，在生产环节节约宝贵的淡水资源' },
      { id: 'r5', label: '直接充当催化剂把水分解成氢气和氧气，改变生成物总质量' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r2' },
      { left_id: 'l2', right_id: 'r3' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    solving_tip: '把四件事分开想：水怎样流、盐留在哪里、电流怎样通过、庄稼怎样用水。',
    explanation: '①漏斗下端靠烧杯壁，滤液沿壁流下，不容易飞溅。蒸馏让水先变成蒸气，溶在水里的盐留在原处。②加少量硫酸钠溶液让水更容易导电，不是靠它催化分解。③喷灌和滴灌能减少灌溉中的水分损失。所以依次配防飞溅、除盐取水、增强导电性和农业节水。',
    pitfall_summary: '别把加快产生气泡的物质都叫催化剂。这里加硫酸钠溶液是因为纯水很难导电。',
    core_understanding: '解释操作要找它直接改变的地方。例如让水沿杯壁流下，改变的是水流方向，不是水的纯度。',
    extension_tip: '蒸馏食盐水时，原来溶在水里的盐主要留在哪里？（答：留在加热的烧瓶里，不随水蒸气一起出来。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '漏斗下端紧靠烧杯壁防液滴飞溅(r2)；蒸馏除去溶解的盐(r3)；电解水加硫酸钠增强导电性(r1)；喷灌滴灌节约农业用水(r4)',
    },
    verify: V,
  },
  {
    id: 'q.chem.water-purification-electrolysis.9',
    topic_id: 'chem.water-purification-electrolysis',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '某同学在实验室进行“过滤浑浊泥水”实验时写下了以下四步操作记录。请对照“一贴、二低、三靠”规范，找出其中最早出现操作违规的一步，并选择正确的修正方案：',
    steps: [
      {
        id: 's1',
        label: '第一步（折贴滤纸）：将圆形滤纸对折两次打开成圆锥形放入漏斗，用水润湿使滤纸紧贴漏斗内壁无气泡，且滤纸边缘略低于漏斗口。',
      },
      {
        id: 's2',
        label: '第二步（架设漏斗）：将漏斗架在铁架台铁圈上，使漏斗下端管口悬空对准烧杯正中央，并在过滤时用玻璃棒在漏斗内不断搅拌以加快过滤。',
      },
      {
        id: 's3',
        label: '第三步（倾倒引流）：倾倒泥水时将烧杯尖嘴紧靠玻璃棒，让液体沿玻璃棒缓缓流入漏斗，同时保持漏斗内液面始终低于滤纸边缘。',
      },
      {
        id: 's4',
        label: '第四步（检视重滤）：过滤结束后观察承接烧杯中的滤液，若发现滤液仍然浑浊，则查明原因并更换新滤纸重新过滤。',
      },
    ],
    error_step_id: 's2',
    correction_options: [
      {
        key: 'A',
        label: '应将第二步修改为：使漏斗下端管口紧靠烧杯内壁，玻璃棒下端轻靠在三层滤纸的一边仅用于引流，严禁在漏斗内搅拌',
      },
      {
        key: 'B',
        label: '应将第二步修改为：漏斗下端管口保持悬空，只把玻璃棒改成紧靠在一层滤纸的一边轻轻搅拌',
        misconception: '觉得只要手上轻一点，搅拌就不会损伤单层滤纸。',
      },
      {
        key: 'C',
        label: '应将第二步修改为：使漏斗下端管口伸入下方滤液液面以下，并用玻璃棒在漏斗中央轻轻搅拌',
        misconception: '以为管口泡在水里就不会溅出，搅拌还能加快过滤。',
      },
      {
        key: 'D',
        label: '应将第二步修改为：使漏斗下端管口紧靠烧杯内壁，撤走玻璃棒，直接把烧杯中的泥水快速倒入漏斗中央',
        misconception: '觉得漏斗已经靠稳了，就不需要玻璃棒再帮忙引流。',
      },
    ],
    correct_option: 'A',
    solving_tip: '沿着水流从漏斗上方看到下方，检查玻璃棒和漏斗下端分别靠在哪里。',
    explanation: '①第一步把滤纸润湿贴紧，边缘低于漏斗口，正确。第二步把漏斗下端悬空，水容易飞溅，搅拌又会戳破滤纸。②B仍悬空，C把管口沉入滤液，两项都还在搅拌。D撤掉玻璃棒，水容易冲破滤纸。③第三步沿棒慢倒，第四步查明原因再过滤，都合适。最先错在第二步，应靠壁并用玻璃棒引流，选A。',
    pitfall_summary: '只改漏斗位置还不够。玻璃棒也要轻靠三层滤纸的一边，不要用它搅动泥水。',
    core_understanding: '水沿玻璃棒进入漏斗，再沿烧杯内壁流下，这两处都能让水流平稳，减少飞溅。',
    extension_tip: '过滤时液面快到滤纸边缘了怎么办？（答：暂停倾倒，等液面降低后再沿玻璃棒慢慢倒。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        's1、s3、s4均符合过滤操作规范；s2中漏斗下端悬空且在漏斗内用玻璃棒搅拌严重违规，应按“三靠”改为下端紧靠烧杯内壁、玻璃棒轻靠三层滤纸处引流',
    },
    verify: V,
  },
  {
    id: 'q.chem.water-purification-electrolysis.10',
    topic_id: 'chem.water-purification-electrolysis',
    role: 'practice',
    question_type: 'choice',
    prompt: '地球上的水很多，但能直接利用的淡水只占很少一部分。下列做法中，有利于爱护水资源的是（  ）',
    options: [
      {
        key: 'A',
        label: '工厂的废水不经处理直接排进江河',
        misconception: '以为江河的水很多，少量废水会被冲淡，不会造成污染。',
      },
      {
        key: 'B',
        label: '农业上合理使用农药和化肥',
      },
      {
        key: 'C',
        label: '洗手打肥皂时一直开着水龙头',
        misconception: '觉得每次只浪费一点点，没想到人人这样做，浪费就很大。',
      },
      {
        key: 'D',
        label: '为了让庄稼长得好，大量施用化肥',
        misconception: '只看到化肥能增产，没想到多余的化肥会随雨水流进河湖造成污染。',
      },
    ],
    correct_option: 'B',
    solving_tip: '爱护水资源有两条路：一是节约用水，二是防止水被污染。逐个看选项符合哪一条。',
    explanation:
      '①爱护水资源要做到两点：节约用水，防治水体污染。②A直接排放未处理的工业废水，会污染河水。D大量施用化肥，多余的化肥会被雨水冲进水里，也会造成污染。③C开着水龙头打肥皂，浪费了水。④B合理使用农药和化肥，能减少对水的污染，所以选B。',
    pitfall_summary: '看到“让庄稼长得好”容易觉得是好事。关键在“大量”二字，用多了就会污染水源。',
    core_understanding: '淡水资源有限，保护水资源既要少浪费，也要不污染，两方面缺一不可。',
    extension_tip: '追问：生活中你还能想到哪些节约用水的做法？（答：如用洗菜水浇花、使用节水马桶、及时关紧水龙头。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '九上第四单元课题1水资源及其利用：爱护水资源一方面要节约用水，另一方面要防治水体污染（工业废水处理达标后排放、农业合理使用农药化肥等）',
    },
    verify: V,
  },
  {
    id: 'q.chem.water-purification-electrolysis.11',
    topic_id: 'chem.water-purification-electrolysis',
    role: 'practice',
    question_type: 'true_false',
    prompt: '判断正误：点燃纯净的氢气，在火焰上方罩一个干冷的烧杯，烧杯内壁出现水雾。这个实验也能说明水是由氢元素和氧元素组成的。',
    correct_boolean: true,
    solving_tip: '想一想反应前有哪些元素，生成的水里又有哪些元素。',
    explanation:
      '①氢气只含氢元素，它燃烧时和空气中的氧气反应。②烧杯内壁出现水雾，说明生成了水。③化学反应前后元素的种类不变。反应前只有氢、氧两种元素，所以水也由氢、氧两种元素组成。④这和电解水得出的结论一样，所以说法正确。',
    pitfall_summary: '有人以为只有电解水才能说明水的组成。其实“生成水”和“分解水”都能说明，一个是合成，一个是分解。',
    core_understanding: '探究物质由哪些元素组成，可以把它分解，也可以用已知元素去合成它，依据都是元素种类在反应前后不变。',
    extension_tip: '追问：为什么要用干冷的烧杯？（答：干燥是为了排除原有水的干扰，冷是为了让水蒸气更容易凝结成水雾。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '九上第四单元课题2水的组成：氢气在空气中燃烧生成水（干冷烧杯内壁出现水雾），与电解水实验共同说明水由氢、氧两种元素组成',
    },
    verify: V,
  },
  {
    id: 'q.chem.water-purification-electrolysis.12',
    topic_id: 'chem.water-purification-electrolysis',
    role: 'practice',
    question_type: 'error_spot',
    prompt: '小红想知道家里的井水是硬水还是软水，记录了四步做法。请找出最先出错的一步，并选出正确的改法。',
    steps: [
      { id: 's1', label: '第一步：取两只相同的杯子，分别倒入等量的井水和蒸馏水。' },
      { id: 's2', label: '第二步：向两杯水中各加入等量的肥皂水，搅拌。' },
      { id: 's3', label: '第三步：井水中泡沫多、浮渣少，说明井水是硬水。' },
      { id: 's4', label: '第四步：如果井水是硬水，饮用前可以把它煮沸，降低水的硬度。' },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label: '第三步应改为：泡沫多、浮渣少的是软水；泡沫少、浮渣多的才是硬水',
      },
      {
        key: 'B',
        label: '第二步应改为：向两杯水中各加入等量的食盐，搅拌',
        misconception: '以为加什么都能区分，其实食盐溶解后两杯水看不出差别。',
      },
      {
        key: 'C',
        label: '第四步应改为：硬水只要过滤一下就能变成软水',
        misconception: '以为硬水里的物质是泥沙，其实是溶解在水中的钙、镁化合物，过滤除不掉。',
      },
      {
        key: 'D',
        label: '第一步应改为：只取井水一杯就够了，不需要蒸馏水作对比',
        misconception: '没意识到对比实验能让现象差别更明显，判断更可靠。',
      },
    ],
    correct_option: 'A',
    solving_tip: '先想清楚硬水和软水的区别在哪里，再看肥皂水在两种水里会有什么不同的现象。',
    explanation:
      '①硬水是含有较多可溶性钙、镁化合物的水，软水含得少或不含。②肥皂水遇到硬水，泡沫少，还会产生较多浮渣；遇到软水，泡沫多、浮渣少。③第三步把现象和结论配反了，是最先出错的一步，应选A。④第一、二步设置对比、加等量肥皂水，都正确。第四步说煮沸能降低硬度，也正确。',
    pitfall_summary: '容易把“泡沫多”当成水“杂质多”的表现。其实正好相反，硬水会让肥皂起泡变少。',
    core_understanding: '用肥皂水可以区分硬水和软水。生活中通过煮沸降低水的硬度，实验室常用蒸馏的方法。',
    extension_tip: '追问：长期烧开水的水壶底部为什么会结一层水垢？（答：水中的钙、镁化合物受热后变成不溶物沉在壶底。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '九上第四单元课题1：用肥皂水区分硬水和软水，泡沫多浮渣少为软水，泡沫少浮渣多为硬水；生活中煮沸、实验室蒸馏可降低水的硬度',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'chem-u3b-u4a-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
