import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'confirmed',
  reviewer: 'RootTrace 课程扩充教研组（逐题确认）',
  date: '2026-12-10',
};

const TOPICS: Topic[] = [
  {
    id: 'chem.carbon-oxides-co2-prep',
    subject: 'chemistry',
    name: '碳单质、一氧化碳与二氧化碳性质及制取',
    grade: 9,
    stage: '初中',
    module: 'chem_elements_reactions',
    standard:
      '认识金刚石、石墨等碳单质的物理性质差异与碳单质的化学性质；掌握二氧化碳和一氧化碳的主要性质及用途；初步学会实验室制取二氧化碳的原理、装置选择、收集、检验与验满方法，树立低碳环保意识。',
    curriculum_ref:
      '《义务教育化学课程标准（2022年版）》“物质的性质与应用”“化学与社会·跨学科实践”主题；人教版（2024）九年级化学上册第六单元《碳和碳的氧化物》课题1《碳单质的多样性》、课题2《碳的氧化物》、课题3《二氧化碳的实验室制取》及实验活动3、跨学科实践活动5（P127–156）',
    mastery:
      '能从碳原子排列方式解释碳单质物理性质差异，准确书写碳单质及碳氧化物核心化学方程式，独立选配实验室制取二氧化碳的发生与收集装置并规范完成检验与验满。',
    study_guide: {
      concept_plain: '钻头上的金刚石和铅笔芯里的石墨，都只含碳元素。碳原子排法不同，一种很硬，一种却很软。碳和氧还能组成一氧化碳和二氧化碳，这两种气体的性质也不同。知道这些差别，就能解释为什么用二氧化碳灭火，却要提防一氧化碳中毒。',
      core_rules: [
        '金刚石和石墨都是碳单质，也就是只由碳元素组成的纯净物。石墨里的碳原子一层层排列，层与层容易滑动，所以石墨能在纸上留下痕迹。',
        '常温下碳不容易发生化学反应。高温下碳却能夺走氧化铜里的氧，让铜还原出来，这叫碳的还原性。',
        '一氧化碳能燃烧，也能夺走某些金属氧化物里的氧。它有毒又没有气味，不能靠闻气味判断是否安全。',
        '二氧化碳通常不燃烧，也不支持燃烧。它能溶于水，其中一部分与水反应生成碳酸，能让紫色石蕊溶液变红。',
      ],
      steps: [
        '选用块状大理石或石灰石和稀盐酸。石块中的碳酸钙与盐酸反应，生成氯化钙、水和二氧化碳。',
        '连接装置，检查气密性，也就是看装置漏不漏气。确认不漏后先放石块，再加稀盐酸，不用加热。',
        '把一小股气体通入澄清石灰水。看到石灰水变浑浊，就能在这个实验中确认生成了二氧化碳。',
        '把导管伸到直立集气瓶的底部附近，让空气从上面排出。把燃着的木条放在瓶口，木条熄灭说明已收集满。',
      ],
      pitfall: '检验问“是什么气体”，验满问“装满没有”。木条熄灭不能单独证明是二氧化碳，因为氮气也能让木条熄灭。验满时别把木条伸进瓶底。',
      parent_tip: '画一个正放的集气瓶，请孩子标出收集二氧化碳时的导管末端和验满的位置。二氧化碳比空气密度大，导管伸到接近瓶底。验满时要看瓶口，所以木条放在瓶口。',
      worked_example: {
        problem: '四朵干纸花都用石蕊染成了紫色。①喷稀醋酸。②喷水。③放入干燥的二氧化碳中。④喷水后放入二氧化碳中。哪些花变红？为什么要做②和③？',
        walkthrough: [
          '第一步：先看①。石蕊是一种遇酸能变红的物质，稀醋酸使纸花变红，说明可以用纸花来判断有没有酸。',
          '第二步：看②和③。只喷水，花还是紫色。干花只接触干燥的二氧化碳，也没有变红。',
          '第三步：看④和前两朵有什么不同。这里水和二氧化碳同时存在，它们反应生成碳酸，所以紫花变红。',
        ],
        answer: '①和④变红。②说明单独用水不会使花变红，③说明干燥的二氧化碳也不能单独使干花变红。',
      },
      mistake_contrast: {
        wrong: '纸花变红，说明二氧化碳本身就是酸。',
        correct: '让纸花变红的是二氧化碳和水反应生成的碳酸。',
        analysis: '如果二氧化碳本身就能让干花变红，③也该变红。把③和④放在一起看，就知道水不能少。',
      },
      quick_checks: [
        { question: '为什么收集二氧化碳时把瓶口朝上？', answer: '同温同压下，二氧化碳比空气密度大。它从瓶底附近进入，能把空气向上排出。' },
        { question: '活性炭为什么能减轻冰箱里的异味？', answer: '它有很多细孔，能把带气味的分子吸在表面。这种作用叫吸附。' },
      ],
    },
    verify: V,
  },
  {
    id: 'chem.combustion-fuels-energy',
    subject: 'chemistry',
    name: '燃烧条件、灭火原理与能源合理利用',
    grade: 9,
    stage: '初中',
    module: 'chem_elements_reactions',
    standard:
      '通过实验探究认识燃烧的条件和灭火的原理，了解易燃物和易爆物的安全知识；认识化学反应伴随能量变化；知道化石能源的综合利用及对环境的影响，了解氢能等清洁能源的开发与合理利用。',
    curriculum_ref:
      '《义务教育化学课程标准（2022年版）》“化学反应与规律”“化学与社会·跨学科实践”主题；人教版（2024）九年级化学上册第七单元《能源的合理利用与开发》课题1《燃料的燃烧》、课题2《化石能源的合理利用》及实验活动4、跨学科实践活动6（P157–182）',
    mastery:
      '能运用控制变量法分析燃烧三条件探究实验，准确区分灭火三原理并避开“降低着火点”误区，辨析化学反应吸放热实例、化石能源加工变化类型及清洁氢能燃烧方程式。',
    study_guide: {
      concept_plain: '同样是灭火，为什么纸箱着火能用水，油锅着火却不能泼水？先弄清火为什么能烧起来，才能选合适的灭火方法。日常燃烧一般要有可燃物、接触氧气，温度还要达到着火点。着火点就是在一定条件下物质燃烧所需要的最低温度。',
      core_rules: [
        '让火熄灭，破坏一个燃烧条件就够了。例如盖上锅盖能隔开空气，用水浇湿燃着的纸能让温度降到着火点以下。',
        '燃料要烧得充分，氧气要够，接触面积也要大。把煤磨成粉，原来藏在煤块里面的部分也能接触空气。',
        '有的反应放热，有的反应吸热。生石灰加水会放热，碳和二氧化碳在高温下反应却要吸热。',
        '煤、石油、天然气是化石能源，由古代生物遗体经过漫长变化形成。短期内用掉的难以补回来，所以要节约使用，也要开发太阳能等能源。',
      ],
      steps: [
        '找出什么物质能燃烧，它有没有接触氧气。',
        '比较实际温度和这种物质的着火点。温度还不够，即使接触了空气也不会燃烧。',
        '对照两次实验，先说清哪些条件一样，再找出改变的那一个条件。',
        '判断灭火措施改变的是燃料、氧气还是温度。遇到真实火灾先确保自身安全，及时撤离并报警。',
      ],
      pitfall: '水能降低物体的温度，不是降低着火点。别把纸箱灭火的方法用在油锅上，水遇到热油会迅速汽化，可能把燃着的油溅出来。',
      parent_tip: '看图聊聊吹灭蜡烛和用杯子罩灭蜡烛的区别。吹气会带走热量，罩住后氧气得不到补充。问“这两种办法各让燃烧少了哪个条件？”用图来讲就能说清，不用点火。',
      worked_example: {
        problem: '看老师的演示记录：铜片上有白磷和红磷，片下是 80 ℃ 的热水，水底也有白磷。白磷和红磷的着火点分别约为 40 ℃ 和 260 ℃。为什么只有铜片上的白磷燃烧？热水起了哪些作用？',
        walkthrough: [
          '第一步：看铜片上的白磷。它能接触空气，热水通过铜片传热，白磷的温度能达到 40 ℃，所以它燃烧了。',
          '第二步：看铜片上的红磷。它也接触空气，但即使升到 80 ℃，离 260 ℃ 还差得远，所以没有燃烧。',
          '第三步：看水底的白磷。水温高于它的着火点，但水把它和空气隔开了，没有足够的氧气供它燃烧。',
        ],
        answer: '只有铜片上的白磷同时满足三个条件。热水既提供热量，又把水底的白磷与空气隔开。',
      },
      mistake_contrast: {
        wrong: '水底的白磷不燃烧，是因为水把它冷却到了着火点以下。',
        correct: '热水有 80 ℃，高于白磷的着火点。水底的白磷缺的是充足的氧气。',
        analysis: '平时常用水降温，很容易一看见水就想到冷却。先比较水温和着火点，再看看水隔开了什么。',
      },
      quick_checks: [
        { question: '点燃木柴要先加热，木柴燃烧就一定吸热吗？', answer: '不是。开始时加热是为了达到着火点，木柴燃烧时会放出热量。' },
        { question: '燃气灶关掉供气阀后为什么会熄火？', answer: '阀门关上后没有新的燃料送来，剩下的燃气烧完，火就灭了。' },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  {
    from: 'chem.oxygen-lab-preparation',
    to: 'chem.carbon-oxides-co2-prep',
    strength: 'soft',
    reason:
      '实验室制取二氧化碳选用固液常温型发生装置和向上排空气法收集，直接沿用氧气实验室制取的装置选择与检验验满思维框架',
    verify: V,
  },
  {
    from: 'chem.mass-conservation-equations',
    to: 'chem.carbon-oxides-co2-prep',
    strength: 'soft',
    reason:
      '正确书写木炭还原氧化铜、二氧化碳与水及澄清石灰水、大理石与稀盐酸反应的化学方程式并进行定量计算，依赖方程式书写与配平规范',
    verify: V,
  },
  {
    from: 'chem.air-oxygen-properties',
    to: 'chem.combustion-fuels-energy',
    strength: 'soft',
    reason:
      '探究燃烧需要氧气并达到着火点的控制变量实验以及燃料充分燃烧调节氧气供给，建立在氧气助燃性与氧化反应基础之上',
    verify: V,
  },
  {
    from: 'chem.carbon-oxides-co2-prep',
    to: 'chem.combustion-fuels-energy',
    strength: 'soft',
    reason:
      '理解含碳燃料不充分燃烧产生有毒一氧化碳、二氧化碳灭火器的灭火机理及化石燃料燃烧与碳中和的关系需结合碳氧化物性质',
    verify: V,
  },
];

const QUESTIONS: Question[] = [
  // =========================================================================
  // Topic 1: chem.carbon-oxides-co2-prep (12 questions)
  // =========================================================================
  {
    id: 'q.chem.carbon-oxides-co2-prep.1',
    topic_id: 'chem.carbon-oxides-co2-prep',
    role: 'primary',
    question_type: 'choice',
    prompt: '关于金刚石、石墨、$\\text{C}_{60}$ 等碳单质的组成、结构与性质，下列说法正确的是（ ）',
    options: [
      {
        key: 'A',
        label: '金刚石和石墨物理性质差异巨大，是因为构成它们的碳原子大小和种类不同',
        misconception: '觉得硬度差这么多，一定是组成它们的碳原子也不一样。',
      },
      {
        key: 'B',
        label: '古代用墨（主要含炭黑）书写或绘制的字画能够保存至今不褪色，是因为常温下碳的化学性质不活泼',
      },
      {
        key: 'C',
        label: '活性炭能除去冰箱异味和水中色素，是因为碳在常温下与色素、异味分子发生了化学反应',
        misconception: '以为闻不到异味就是带气味的物质被反应掉了。',
      },
      {
        key: 'D',
        label: '石墨在高温高压和催化剂条件下转化为金刚石，前后均只含碳元素，因此属于物理变化',
        misconception: '觉得没有增加新的元素，就不可能出现新的物质。',
      },
    ],
    correct_option: 'B',
    solving_tip: '先分清碳原子本身和碳原子的排法，再看变化后有没有生成另一种物质。',
    explanation: '① 金刚石和石墨里的碳原子排法不同，并不是碳原子的种类不同，A 不对。② 墨里的炭黑在常温下不容易和别的物质反应，所以字迹能保留很久，B 对。③ C 中活性炭靠表面的细孔吸附杂质，不必生成新物质。D 中石墨变成了另一种物质金刚石，是化学变化。所以选 B。',
    pitfall_summary: '不能只看元素名称。石墨变成金刚石，虽然都只含碳元素，却生成了另一种单质。',
    core_understanding: '同一种元素能组成不同的单质。原子排列方式不同，硬度等性质也可能很不一样。',
    extension_tip: '把石墨和金刚石的粉末混在一起算纯净物吗？（答：不算，里面有两种物质。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '碳单质物理性质差异源于碳原子排列方式不同；常温下碳化学性质稳定；活性炭吸附属物理变化；石墨转金刚石属化学变化。',
    },
    verify: V,
  },
  {
    id: 'q.chem.carbon-oxides-co2-prep.2',
    topic_id: 'chem.carbon-oxides-co2-prep',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '一氧化碳（$\\text{CO}$）有毒且能燃烧，而二氧化碳（$\\text{CO}_2$）通常不能燃烧。这两种气体均由碳、氧两种元素组成，但化学性质截然不同，比较每个分子中原子的种类和个数，可以看出它们的________不同（用含“分子”的词语作答）。',
    accepted_answers: ['分子构成', '分子结构', '分子的构成', '分子种类', '分子的种类', '分子的结构', '分子组成', '分子的组成', '分子', '分子中原子的个数', '分子中的原子个数', '分子中的氧原子个数', '分子中氧原子的个数', '分子中氧原子数', '分子中原子个数', '分子内原子的个数', '分子的构成方式', '分子构成方式'],
    placeholder: '填写含“分子”的词语',
    misconception_hint: '不要填“元素种类”。两个式子里都是碳和氧，不同的是一个分子里有几个氧原子。',
    solving_tip: '把两个化学式并排写，数一数每个分子里各有几个碳原子和氧原子。',
    explanation: '① 两种气体都含碳、氧两种元素，只看元素名称看不出区别。② 一个一氧化碳分子有一个碳原子和一个氧原子。一个二氧化碳分子也有一个碳原子，却有两个氧原子。③ 每个分子里的原子个数不同，形成的分子也不同，所以填“分子构成”。',
    pitfall_summary: '不要填“元素种类”。两个式子里都是碳和氧，不同的是一个分子里有几个氧原子。',
    core_understanding: '对由分子构成的物质来说，分子是保持它的化学性质的最小粒子，要比较的是分子的构成。',
    extension_tip: '水和过氧化氢都含氢、氧，分子一样吗？（答：不一样，一个过氧化氢分子多一个氧原子。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '由分子构成的物质，分子构成不同则化学性质不同；1个CO2分子与1个CO分子相差1个氧原子。',
    },
    verify: V,
  },
  {
    id: 'q.chem.carbon-oxides-co2-prep.3',
    topic_id: 'chem.carbon-oxides-co2-prep',
    role: 'practice',
    question_type: 'choice',
    prompt: '实验室制取并收集二氧化碳气体时，下列关于试剂选择与实验操作的说法正确的是（ ）',
    options: [
      {
        key: 'A',
        label: '可用稀硫酸代替稀盐酸与块状大理石反应，持续平稳地制取二氧化碳',
        misconception: '认为稀硫酸也是酸，没想到生成的硫酸钙会挡住后续反应。',
      },
      {
        key: 'B',
        label: '为加快产气速率并制得纯净的二氧化碳，应改用浓盐酸与纯碳酸钠粉末反应',
        misconception: '觉得冒泡越快气体就越纯，没考虑浓盐酸会挥发出氯化氢。',
      },
      {
        key: 'C',
        label: '因二氧化碳能溶于水且密度比空气大，应采用向上排空气法收集，并将燃着的木条平放在集气瓶口验满',
      },
      {
        key: 'D',
        label: '收集结束后，将燃着的木条伸入集气瓶中部，若木条熄灭即可证明收集到的气体一定是二氧化碳',
        misconception: '只记得二氧化碳能灭火，就以为能让木条熄灭的只有它。',
      },
    ],
    correct_option: 'C',
    solving_tip: '先看哪组试剂能平稳地产气，再看木条放在哪里、要用它判断什么。',
    explanation: '① A 中生成的硫酸钙不易溶解，会盖在石块表面，反应越来越慢。B 中粉末反应太快，浓盐酸还容易挥发出氯化氢，混入气体。② 二氧化碳能溶于水，密度比空气大，适合让它从瓶底进入，把空气向上排出。③ 瓶口木条熄灭能说明收集满了，C 对。D 中氮气也能让木条熄灭，不能据此认定是二氧化碳。选 C。',
    pitfall_summary: '别把验满当检验。木条放在瓶口能帮助判断是否装满，不是用来认出气体种类的。',
    core_understanding: '实验室制气既要考虑反应快慢和气体是否纯净，也要按气体的溶解性和密度选收集方法。',
    extension_tip: '大理石换成主要成分也是碳酸钙的块状石灰石行吗？（答：可以，同样能和稀盐酸反应放出二氧化碳。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '实验室用大理石与稀盐酸制CO2，反应方程式CaCO3+2HCl=CaCl2+H2O+CO2↑，向上排空气法收集，燃着木条瓶口验满。',
    },
    verify: V,
  },
  {
    id: 'q.chem.carbon-oxides-co2-prep.4',
    topic_id: 'chem.carbon-oxides-co2-prep',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '判断正误：向放有高低两支燃着蜡烛的烧杯中缓慢倾倒二氧化碳，下层蜡烛先熄灭、上层蜡烛后熄灭，这一现象既证明二氧化碳密度比空气大，也证明二氧化碳本身具有毒性。',
    correct_boolean: false,
    misconception_hint: '把火焰熄灭看成“中毒”就多推了一步。这个实验看的是燃烧能不能继续。',
    solving_tip: '把“哪支先熄灭”和“为什么会熄灭”分开想，再看实验有没有检验毒性。',
    explanation: '① 下层蜡烛先熄灭，说明倒入的二氧化碳先在低处聚集，符合它的密度比空气大的特点。② 二氧化碳在这里不能燃烧，也不支持蜡烛燃烧。火焰周围的氧气不足，火就灭了。③ 这个实验没有检验毒性，不能从蜡烛熄灭推出有毒，所以说法错误。',
    pitfall_summary: '把火焰熄灭看成“中毒”就多推了一步。这个实验看的是燃烧能不能继续。',
    core_understanding: '观察到的现象只能支持和实验条件有关的结论，能不能支持燃烧和有没有毒不是一回事。',
    extension_tip: '装满二氧化碳的容器能供人呼吸吗？（答：不能，其中氧气不足，高浓度二氧化碳也会危害人体。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '倾倒CO2熄灭阶梯蜡烛证明CO2密度比空气大且不燃烧不支持燃烧；不能据此判断毒性，故命题为假。',
    },
    verify: V,
  },
  {
    id: 'q.chem.carbon-oxides-co2-prep.5',
    topic_id: 'chem.carbon-oxides-co2-prep',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '下列关于碳单质及碳的氧化物的实验分析、用途与“低碳”理念的说法中，正确的有（ ）',
    options: [
      {
        key: 'A',
        label: '木炭与氧化铜在高温下充分反应（$\\text{C} + 2\\text{CuO} \\xrightarrow{\\text{高温}} 2\\text{Cu} + \\text{CO}_2\\uparrow$），黑色粉末逐渐变为红色',
      },
      {
        key: 'B',
        label: '一氧化碳还原氧化铜实验中，因为一氧化碳无色无臭且难溶于水，未反应完的尾气可直接排入室内空气中',
        misconception: '觉得尾气既没有颜色也闻不到，就可以直接排到教室里。',
      },
      {
        key: 'C',
        label: '固态二氧化碳俗称“干冰”，干冰升华时吸收大量的热且不产生液体残留，可用于人工增雨和冷链保鲜',
      },
      {
        key: 'D',
        label: '大气中二氧化碳过多会加剧温室效应，植树造林增加树木吸收的二氧化碳量与减少化石燃料燃烧均有助于实现“碳中和”',
      },
    ],
    correct_options: ['A', 'C', 'D'],
    misconception_hint: '一氧化碳没有气味，不等于没有毒。闻不到也可能有危险，实验尾气要妥善处理。',
    solving_tip: '分别想想黑色粉末变成了什么、尾气有没有毒、干冰怎样制冷和树木怎样吸收碳。',
    explanation: '① 木炭在高温下夺走氧化铜里的氧，生成红色的铜，A 对。一氧化碳会妨碍血液输送氧气，尾气不能直接排进室内，B 错。② 干冰直接从固体变成气体叫升华，这时要吸热，能用来制冷，C 对。③ 少烧化石燃料能少排二氧化碳，植树能增加吸收量，两者都有助于实现碳中和。D 对，选 A、C、D。',
    pitfall_summary: '一氧化碳没有气味，不等于没有毒。闻不到也可能有危险，实验尾气要妥善处理。',
    core_understanding: '碳中和是让一定时期内人为排放的二氧化碳和被吸收、清除的量相抵，减排和增加吸收都有用。',
    extension_tip: '舞台上用干冰造出的白雾就是二氧化碳吗？（答：不是，主要是水蒸气遇冷形成的小水滴。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '木炭高温还原黑色CuO生成紫红色Cu；CO剧毒必须处理尾气；干冰升华吸热制冷；减排增汇符合碳中和，故选ACD。',
    },
    verify: V,
  },
  {
    id: 'q.chem.carbon-oxides-co2-prep.6',
    topic_id: 'chem.carbon-oxides-co2-prep',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '实验室取大理石样品 $28\\text{ g}$（其中含不与稀盐酸反应且不产生气体的杂质 $3\\text{ g}$，其余全部为碳酸钙 $\\text{CaCO}_3$），向其中加入足量稀盐酸充分反应（$\\text{CaCO}_3 + 2\\text{HCl} = \\text{CaCl}_2 + \\text{H}_2\\text{O} + \\text{CO}_2\\uparrow$），理论上最多可制得二氧化碳的质量是多少克？（相对原子质量：$\\text{C}-12$，$\\text{O}-16$，$\\text{Ca}-40$）',
    correct_value: '11',
    unit: 'g',
    input_hint: '直接输入纯数字，无需输入单位',
    solving_tip: '先从大理石总质量里去掉不反应的杂质，再看碳酸钙和二氧化碳的质量比。',
    explanation: '① 能参加反应的碳酸钙只有 28－3＝25 克。② 方程式中碳酸钙和二氧化碳前面的数都是 1。前者的相对分子质量是 40＋12＋16×3＝100，后者是 12＋16×2＝44。③ 每 100 克碳酸钙能生成 44 克二氧化碳，25 克能生成 25×44÷100＝11 克，填 11。',
    pitfall_summary: '把 28 克直接代进去，会把 3 克杂质也当成能生成二氧化碳的碳酸钙。',
    core_understanding: '用方程式算产量时，要找真正参加反应的那部分质量，样品中的杂质不一定参加反应。',
    extension_tip: '同样的样品只取一半，盐酸仍足量，能得到多少气体？（答：11÷2＝5.5 克二氧化碳。）',
    math_check: {
      kind: 'rational_eval',
      expression: '(28 - 3) * (12 + 16 * 2) / (40 + 12 + 16 * 3)',
      expected: '11',
    },
    verify: V,
  },
  {
    id: 'q.chem.carbon-oxides-co2-prep.7',
    topic_id: 'chem.carbon-oxides-co2-prep',
    role: 'practice',
    question_type: 'step_order',
    prompt: '请将实验室用大理石与稀盐酸制取、收集并验满一瓶二氧化碳气体的操作步骤按先后顺序排列：',
    items: [
      {
        id: 's1',
        label: '先向锥形瓶中装入块状大理石，塞紧双孔橡胶塞后再从长颈漏斗注入稀盐酸并浸没漏斗下端管口',
      },
      {
        id: 's2',
        label: '组装固液常温型制气装置，在装入任何试剂之前先检查装置的气密性',
      },
      {
        id: 's3',
        label: '将燃着的木条平放在集气瓶口，观察到木条立即熄灭后盖好玻璃片并将集气瓶正放在桌面上',
      },
      {
        id: 's4',
        label: '将导气管伸入正立集气瓶的接近瓶底处，用向上排空气法持续收集二氧化碳',
      },
    ],
    correct_order: ['s2', 's1', 's4', 's3'],
    misconception_hint: '别加完酸才检查气密性。大理石遇酸马上产气，这时再拆开检查会损失气体。',
    solving_tip: '想想加酸后会马上冒气泡，哪些事必须在这之前做，木条又该什么时候用。',
    explanation: '① 先把装置接好并检查漏不漏气，否则加酸后气体会从缝隙跑掉。② 放入大理石后再加稀盐酸，让液面没过长颈漏斗下端，气体就不会从漏斗口跑掉。③ 让气体从集气瓶底部附近进入，最后在瓶口用燃着的木条验满。所以先查漏，再加药、收集，最后验满。',
    pitfall_summary: '别加完酸才检查气密性。大理石遇酸马上产气，这时再拆开检查会损失气体。',
    core_understanding: '长颈漏斗下端要浸在液面以下，用液体封住这个出口，气体才能沿导管进入集气瓶。',
    extension_tip: '导管伸到集气瓶底部附近有什么好处？（答：便于二氧化碳从下往上把空气排出去。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '实验室制取CO2唯一合理实验顺序为：连装置查气密性(s2)→先固后液装药(s1)→向上排空气收集(s4)→瓶口验满正放(s3)。',
    },
    verify: V,
  },
  {
    id: 'q.chem.carbon-oxides-co2-prep.8',
    topic_id: 'chem.carbon-oxides-co2-prep',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将左侧的碳单质或碳氧化物（及其核心性质）与右侧对应的典型用途进行一一配对：',
    left_items: [
      { id: 'l1', label: '金刚石（天然存在的最硬的物质之一）' },
      { id: 'l2', label: '石墨（质软有滑腻感且具有优良导电性）' },
      { id: 'l3', label: '一氧化碳（高温下能夺取金属氧化物中的氧）' },
      { id: 'l4', label: '干冰（固态二氧化碳，升华时吸收大量热）' },
    ],
    right_options: [
      { id: 'r3', label: '工业冶炼金属的气体还原剂' },
      { id: 'r1', label: '裁割玻璃的玻璃刀刀头与地质钻探钻头' },
      { id: 'r5', label: '医疗急救供呼吸与气焊助燃剂' },
      { id: 'r2', label: '制作铅笔芯与干电池电极芯' },
      { id: 'r4', label: '人工增雨制冷剂与舞台云雾制造' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r1' },
      { left_id: 'l2', right_id: 'r2' },
      { left_id: 'l3', right_id: 'r3' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint: '别因金刚石和石墨都只含碳元素就把用途互换。做刀头要硬，写字反而要容易留下痕迹。',
    solving_tip: '先问这件东西用来做什么，再找硬度、导电性、吸热或夺取氧的本领。',
    explanation: '① 划开玻璃需要很硬的刀头，所以配金刚石。石墨质软，容易留下笔迹，还能导电，所以配铅笔芯和电极。② 一氧化碳能夺走某些金属氧化物里的氧，让金属还原出来，所以配冶炼金属。③ 干冰升华时吸热，配人工增雨和舞台造雾。供人呼吸的是氧气，不配这四种物质。',
    pitfall_summary: '别因金刚石和石墨都只含碳元素就把用途互换。做刀头要硬，写字反而要容易留下痕迹。',
    core_understanding: '物质的性质决定了它适合做什么。同一种物质也能因为不同的性质有多种用途。',
    extension_tip: '石墨能做电极，是因为它摸起来滑吗？（答：不是，做电极主要用的是它能导电的性质。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '金刚石极硬对玻璃刀钻头(l1-r1)，石墨软且导电对铅笔芯电极(l2-r2)，CO还原性对冶炼金属(l3-r3)，干冰升华吸热对人工增雨(l4-r4)。',
    },
    verify: V,
  },
  {
    id: 'q.chem.carbon-oxides-co2-prep.9',
    topic_id: 'chem.carbon-oxides-co2-prep',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '某同学在实验室制取一瓶二氧化碳并完成检验与验满，写下了以下四步实验方案，请找出其中最早出现错误的一步并选择正确的修正方案：',
    steps: [
      {
        id: 's1',
        label: '步骤一（选择药品并检查装置）：选用块状石灰石与稀盐酸作反应物，连接好锥形瓶、长颈漏斗与导气管后先检查装置气密性。',
      },
      {
        id: 's2',
        label: '步骤二（加入药品）：先向锥形瓶中加入块状石灰石，塞紧双孔塞后再从长颈漏斗注入稀盐酸至浸没漏斗下端管口。',
      },
      {
        id: 's3',
        label: '步骤三（收集并检验气体）：因二氧化碳难溶于水且密度比空气小，采用排水法收集，并将气体通入紫色石蕊溶液中检验其是否为二氧化碳。',
      },
      {
        id: 's4',
        label: '步骤四（验满并存放）：收集一段时间后，将燃着的木条平放在正立集气瓶的瓶口，若木条立即熄灭则盖上玻璃片正放桌面。',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label: '二氧化碳难溶于水但密度比空气大，应保留排水法收集，只需将紫色石蕊溶液换为燃着的木条检验即可',
        misconception: '以为二氧化碳像氧气一样难溶，还把木条熄灭当成它独有的现象。',
      },
      {
        key: 'B',
        label: '二氧化碳能溶于水且密度比空气小，应改用向下排空气法收集，并通入澄清石灰水中检验',
        misconception: '记得要排空气，却误以为二氧化碳比空气轻，应该向下排空气。',
      },
      {
        key: 'C',
        label: '二氧化碳能溶于水且密度比空气大，应改用向上排空气法收集，并将气体通入澄清石灰水中观察是否变浑浊来检验',
      },
      {
        key: 'D',
        label: '应改用向上排空气法收集，但检验二氧化碳仍应通入紫色石蕊溶液，只要石蕊变红就证明一定是二氧化碳',
        misconception: '看到石蕊变红就认定是二氧化碳，没有想到别的酸性气体也能办到。',
      },
    ],
    correct_option: 'C',
    misconception_hint: '只把排水法改掉还不够。石蕊变红只能说明溶液呈酸性，不能单独认出二氧化碳。',
    solving_tip: '沿着装置想一遍气体怎样产生、怎样收集，再看用什么现象认出它。',
    explanation: '① 前两步先查漏，再放石灰石和加稀盐酸，没有问题。第 3 步把二氧化碳的溶解性和密度都说反了。② 它能溶于水，密度比空气大，通常用向上排空气法。A 仍说它难溶，B 却让空气向下排。③ D 中其他酸性气体也能使湿润的石蕊变红。本实验可把气体通入澄清石灰水，看是否变浑浊。最早错在第 3 步，选 C。',
    pitfall_summary: '只把排水法改掉还不够。石蕊变红只能说明溶液呈酸性，不能单独认出二氧化碳。',
    core_understanding: '收集要看气体能否溶于水、比空气轻还是重，检验则要选在本实验中能区分气体的反应。',
    extension_tip: '为什么不能把木条伸到瓶底验满？（答：瓶底先有二氧化碳，木条熄灭时上面可能还有空气。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '步骤s1、s2正确；s3收集方法与检验试剂均错，应改用向上排空气法收集并用澄清石灰水检验，故最早错在s3且选C。',
    },
    verify: V,
  },
  {
    id: 'q.chem.carbon-oxides-co2-prep.10',
    topic_id: 'chem.carbon-oxides-co2-prep',
    role: 'practice',
    question_type: 'choice',
    prompt: '课堂演示中，老师向装有燃着的蜡烛的烧杯里缓慢倒入二氧化碳，蜡烛熄灭了。这主要说明（  ）',
    options: [
      {
        key: 'A',
        label: '二氧化碳能使蜡烛的着火点升高',
        misconception: '把蜡烛周围气体的变化误当成了蜡烛着火点的变化。',
      },
      {
        key: 'B',
        label: '二氧化碳能和氧气反应，把氧气耗尽',
        misconception: '把二氧化碳排开空气误当成它与氧气发生反应。',
      },
      {
        key: 'C',
        label: '二氧化碳通常不支持燃烧',
      },
      {
        key: 'D',
        label: '二氧化碳能把蜡烛的温度降到室温',
        misconception: '只看到火焰熄灭，实验中并没有测量蜡烛的温度。',
      },
    ],
    correct_option: 'C',
    solving_tip: '想一想：蜡烛周围的空气被二氧化碳排开后，还能继续燃烧吗？',
    explanation:
      '①二氧化碳排开了蜡烛周围的空气，蜡烛得不到足够的氧气。②蜡烛在二氧化碳中熄灭，说明二氧化碳通常不支持燃烧，选C。③蜡烛熄灭不能证明二氧化碳过量，也不能用明火判断菜窖或深井是否安全。',
    pitfall_summary: '蜡烛没熄灭不代表人能安全进入。高浓度二氧化碳本身也会危害人体，明火还可能引燃可燃气体。',
    core_understanding: '二氧化碳通常既不能燃烧，也不支持燃烧。',
    extension_tip: '追问：能用蜡烛判断久未开启的菜窖是否安全吗？（答：不能。不要自行进入，应由专业人员通风并用仪器检测。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '九上第六单元课题2二氧化碳：二氧化碳通常不支持燃烧',
    },
    verify: V,
  },
  {
    id: 'q.chem.carbon-oxides-co2-prep.11',
    topic_id: 'chem.carbon-oxides-co2-prep',
    role: 'practice',
    question_type: 'true_false',
    prompt: '判断正误：向紫色石蕊溶液中通入二氧化碳，溶液变红；再把这支试管加热，溶液又变回紫色。这说明二氧化碳和水生成的碳酸不稳定，受热容易分解。',
    correct_boolean: true,
    solving_tip: '先想石蕊变红是谁造成的，再想加热后颜色变回来，说明那种物质发生了什么变化。',
    explanation:
      '①二氧化碳和水反应生成碳酸，碳酸能使紫色石蕊溶液变红。②加热时，碳酸分解成水和二氧化碳，二氧化碳从溶液中逸出。③溶液里没有了碳酸，石蕊就变回紫色。④所以这个现象说明碳酸不稳定，受热易分解，说法正确。',
    pitfall_summary: '容易以为是二氧化碳本身使石蕊变红。其实干燥的二氧化碳不能使石蕊变红，起作用的是它和水生成的碳酸。',
    core_understanding: '二氧化碳和水反应生成碳酸，碳酸又容易分解成二氧化碳和水，这两个反应方向相反。',
    extension_tip: '追问：打开汽水瓶盖时为什么会冒出很多气泡？（答：汽水中溶有二氧化碳，打开瓶盖压强变小，二氧化碳就跑出来了。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '九上第六单元课题2：CO2 + H2O = H2CO3 使紫色石蕊变红；H2CO3 不稳定，受热分解为 H2O 和 CO2，溶液恢复紫色',
    },
    verify: V,
  },
  {
    id: 'q.chem.carbon-oxides-co2-prep.12',
    topic_id: 'chem.carbon-oxides-co2-prep',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请把左侧的反应和右侧对应的生成物或现象配对。',
    left_items: [
      { id: 'l1', label: '碳在氧气充足时燃烧' },
      { id: 'l2', label: '碳在氧气不足时燃烧' },
      { id: 'l3', label: '一氧化碳在空气中燃烧' },
      { id: 'l4', label: '二氧化碳通入澄清石灰水' },
    ],
    right_options: [
      { id: 'r4', label: '生成白色的碳酸钙沉淀，石灰水变浑浊' },
      { id: 'r2', label: '生成一氧化碳' },
      { id: 'r5', label: '生成碳酸，溶液变成红色' },
      { id: 'r1', label: '生成二氧化碳' },
      { id: 'r3', label: '产生蓝色火焰，生成二氧化碳' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r1' },
      { left_id: 'l2', right_id: 'r2' },
      { left_id: 'l3', right_id: 'r3' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint: '碳燃烧的产物取决于氧气够不够；石灰水和石蕊溶液是两种不同的检验试剂。',
    solving_tip: '先区分前两个：氧气多时碳“吃饱”变成二氧化碳，氧气少时只能变成一氧化碳。',
    explanation:
      '①碳在氧气充足时完全燃烧，生成二氧化碳。②氧气不足时不完全燃烧，生成一氧化碳。③一氧化碳能燃烧，火焰是蓝色的，生成二氧化碳。④二氧化碳和石灰水中的氢氧化钙反应，生成不溶于水的碳酸钙，所以石灰水变浑浊。⑤“溶液变成红色”说的是二氧化碳通入紫色石蕊溶液，是干扰项。',
    pitfall_summary: '容易把“石灰水变浑浊”和“石蕊变红”混在一起。检验二氧化碳要用澄清石灰水。',
    core_understanding: '同样是碳和氧气反应，氧气多少不同，生成物就不同。这也是冬天用煤炉取暖要注意通风的原因。',
    extension_tip: '追问：冬天在密闭房间里用炭火取暖为什么危险？（答：氧气不足时炭燃烧会生成有毒的一氧化碳，可能使人中毒。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '九上第六单元：C + O2（充足）点燃生成 CO2；2C + O2（不足）点燃生成 2CO；CO 燃烧产生蓝色火焰生成 CO2；CO2 + Ca(OH)2 = CaCO3↓ + H2O',
    },
    verify: V,
  },

  // =========================================================================
  // Topic 2: chem.combustion-fuels-energy (12 questions)
  // =========================================================================
  {
    id: 'q.chem.combustion-fuels-energy.1',
    topic_id: 'chem.combustion-fuels-energy',
    role: 'primary',
    question_type: 'choice',
    prompt: '下列日常生活与消防中的灭火措施及其对应的灭火原理分析，完全正确的是（ ）',
    options: [
      {
        key: 'A',
        label: '木材着火时消防员用高压水枪喷水扑灭——水降低了木材的着火点',
        misconception: '觉得喷水后木头凉了，就是木头的着火点跟着降低了。',
      },
      {
        key: 'B',
        label: '炒菜时油锅中的食用油不慎起火，立即向热油锅中泼入大量冷水——降温并隔绝氧气',
        misconception: '想到水能扑灭木材的火，就觉得也能直接往着火的热油里泼。',
      },
      {
        key: 'C',
        label: '图书馆古籍档案或精密电子仪器失火，立即使用泡沫灭火器或泼水扑灭——清除可燃物',
        misconception: '把盖住燃烧物当成移走燃烧物，还以为古籍和仪器都能用水扑救。',
      },
      {
        key: 'D',
        label: '扑灭森林火灾时将大火蔓延路线前方的树木砍掉开辟防火隔离带——清除或隔离可燃物',
      },
    ],
    correct_option: 'D',
    solving_tip: '先看做法是否安全，再问它减少了燃料、隔开了空气，还是降低了温度。',
    explanation: '① A 中水带走热量，降低的是木材的温度，不是着火点。B 中往热油里泼水会让油飞溅，可能扩大火势。② C 中水或泡沫会损坏古籍和仪器，也没有移走可燃物。③ D 中隔离带上没有连续的树木可烧，能阻止火势蔓延，属于清除或隔离可燃物。所以选 D。',
    pitfall_summary: '别把所有火都当成木材着火。热油遇水可能飞溅，油锅着火不能用泼水的办法。',
    core_understanding: '灭火只要破坏一个燃烧条件就可以，但选择方法还要考虑燃烧的物质和周围环境。',
    extension_tip: '用锅盖盖住起火的油锅，主要改变了哪个条件？（答：隔开空气，使氧气得不到补充。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '着火点不可降低(A错)；热油锅泼水会飞溅(B错)；档案仪器失火用CO2灭火器(C错)；森林隔离带属清除可燃物(D对)。',
    },
    verify: V,
  },
  {
    id: 'q.chem.combustion-fuels-energy.2',
    topic_id: 'chem.combustion-fuels-energy',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '火力发电厂常将块状原煤粉碎成煤粉后喷入锅炉燃烧，发动机常将汽油雾化后喷入气缸燃烧，这两项技术措施都是通过增大燃料与空气（或氧气）的________，使燃料充分燃烧以提高能源利用率。',
    accepted_answers: ['接触面积', '接触的面积', '接触面', '接触面大小', '接触面积大小', '接触表面积', '接触的表面积', '有效接触面积', '总接触面积', '接触总面积', '接触面的面积'],
    placeholder: '填写表示面积的词语',
    misconception_hint: '磨碎或雾化并没有凭空增加氧气。改变的是同样多的燃料能和空气接触的面积。',
    solving_tip: '想象把一块煤掰开，原来藏在里面的部分现在能不能碰到空气。',
    explanation: '① 一块煤只有外面能直接接触空气。磨成粉后，许多原先在内部的部分也露出来了。② 一滴汽油分成许多小液滴，总质量没变，能接触空气的表面却变大了。③ 两种做法都让更多燃料同时接触氧气，帮助燃料烧得更充分，所以填“接触面积”。',
    pitfall_summary: '磨碎或雾化并没有凭空增加氧气。改变的是同样多的燃料能和空气接触的面积。',
    core_understanding: '氧气供应充足时，把燃料分散开能增大它与空气的接触面积，使燃烧更快、更充分。',
    extension_tip: '同样多的木柴，劈成细条为什么容易点着？（答：接触空气的总面积变大了。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '将固体煤块粉碎成煤粉、将液体汽油雾化喷燃，均通过增大可燃物与氧气的接触面积促进充分燃烧。',
    },
    verify: V,
  },
  {
    id: 'q.chem.combustion-fuels-energy.3',
    topic_id: 'chem.combustion-fuels-energy',
    role: 'practice',
    question_type: 'choice',
    prompt: '关于化学反应中的能量变化与易燃易爆安全知识，下列说法正确的是（ ）',
    options: [
      {
        key: 'A',
        label: '生石灰与水反应（$\\text{CaO} + \\text{H}_2\\text{O} = \\text{Ca(OH)}_2$）放出大量热，而碳与二氧化碳在高温下反应（$\\text{C} + \\text{CO}_2 \\xrightarrow{\\text{高温}} 2\\text{CO}$）吸收热量',
      },
      {
        key: 'B',
        label: '凡是需要点燃或加热才能发生的化学反应都属于吸热反应，常温就能发生的反应都属于放热反应',
        misconception: '看到反应前要加热，就以为反应进行时一定一直吸热。',
      },
      {
        key: 'C',
        label: '面粉和煤粉是固体粉末而非易燃气体，因此在面粉加工车间内无需张贴“严禁烟火”标志',
        misconception: '觉得只有可燃气体才有爆炸危险，没想到悬浮的面粉也能燃烧。',
      },
      {
        key: 'D',
        label: '夜间闻到厨房有浓烈天然气气味时，应立即开灯检查并打开电动排风扇将燃气抽到室外',
        misconception: '只想赶快照明和排气，忘了操作电器可能产生电火花。',
      },
    ],
    correct_option: 'A',
    solving_tip: '先分清反应开始要不要加热和反应时吸不吸热，再检查另外两项有没有引火危险。',
    explanation: '① 生石灰和水反应时放热，碳和二氧化碳在高温下反应吸热，A 对。② 木柴要先点燃，烧起来却放热，所以 B 不对。悬浮的可燃粉尘遇到火源可能爆炸，面粉车间也要禁火，C 不对。③ 燃气泄漏时开灯或开电扇可能产生电火花，D 的做法危险。所以选 A。',
    pitfall_summary: '需要点火说明开始时温度不够，不能据此断定整个反应要吸热。',
    core_understanding: '反应条件和反应中的能量变化是两件事。要判断放热还是吸热，得看反应本身的能量变化。',
    extension_tip: '怀疑室内燃气泄漏，能在室内开排风扇吗？（答：不能，要避免操作电器，撤到室外安全处求助。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'CaO+H2O=Ca(OH)2放热，C+CO2高温生成2CO吸热；面粉厂防粉尘爆炸严禁烟火；燃气泄漏严禁开电器开关，故选A。',
    },
    verify: V,
  },
  {
    id: 'q.chem.combustion-fuels-energy.4',
    topic_id: 'chem.combustion-fuels-energy',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '判断正误：煤、石油、天然气三大化石能源均属于不可再生能源；工业上将煤隔绝空气加强热分解（煤的干馏）属于化学变化，而利用石油中各成分沸点不同进行分离（石油的分馏）属于物理变化。',
    correct_boolean: true,
    misconception_hint: '干馏和分馏都有加热，不能因此当成同一类变化。看得到的东西是不是原来就有的。',
    solving_tip: '先看三种能源要经过多久才能形成，再问两种加工方法有没有生成新物质。',
    explanation: '① 煤、石油、天然气的形成要经过漫长的时间，短期内难以补充，都属于不可再生能源。② 煤隔绝空气加强热时会生成焦炭、煤焦油等新物质，这叫干馏，属于化学变化。③ 石油分馏是按沸点不同把原有成分分开，没有生成新物质，属于物理变化。三处说法都正确。',
    pitfall_summary: '干馏和分馏都有加热，不能因此当成同一类变化。看得到的东西是不是原来就有的。',
    core_understanding: '有新物质生成才是化学变化。分离混合物里已有的成分，即使要加热也可以只是物理变化。',
    extension_tip: '水蒸馏后得到蒸馏水，是化学变化吗？（答：不是，只是把水和原来的杂质分开。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '煤、石油、天然气均为不可再生化石能源；煤干馏有新物质生成属化学变化，石油分馏按沸点分离属物理变化，命题为真。',
    },
    verify: V,
  },
  {
    id: 'q.chem.combustion-fuels-energy.5',
    topic_id: 'chem.combustion-fuels-energy',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '关于甲烷燃烧产物检验、清洁氢能及燃烧条件实验探究，下列分析正确的有（ ）',
    options: [
      {
        key: 'A',
        label: '排除外来水和二氧化碳的影响后，甲烷在纯氧中燃烧使干冷烧杯内壁出现水雾，生成的气体能使澄清石灰水变浑浊。这说明甲烷含碳、氢元素',
      },
      {
        key: 'B',
        label: '氢气燃烧热值高，产物只有水（$2\\text{H}_2 + \\text{O}_2 \\xrightarrow{\\text{点燃}} 2\\text{H}_2\\text{O}$），在纯氧中燃烧不产生二氧化碳，是一种清洁燃料',
      },
      {
        key: 'C',
        label: '氢气和甲烷都是清洁或常用燃料，在实验室点燃前无需检验纯度即可直接点火燃烧',
        misconception: '以为清洁燃料就不会发生爆炸，忽略了可燃气体混入空气的危险。',
      },
      {
        key: 'D',
        label: '向 $80^\\circ\\text{C}$ 热水底部的白磷（着火点 $40^\\circ\\text{C}$）通入氧气后白磷在水中燃烧，证明只要同时满足燃烧三条件，水下也能燃烧',
      },
    ],
    correct_options: ['A', 'B', 'D'],
    misconception_hint: '检验出水和二氧化碳，不能就说燃料一定含氧。氧原子也可能来自参加反应的氧气。',
    solving_tip: '先从水和二氧化碳里找元素的来源，再看气体点燃前是否安全、白磷缺什么条件。',
    explanation: '① 排除外来水和二氧化碳后，甲烷在氧气中燃烧生成水和二氧化碳。氧气不含氢和碳，所以它们来自甲烷，A 对。② 氢气在氧气中燃烧生成水，不生成二氧化碳，B 对。氢气和甲烷混入空气后点燃可能爆炸，C 错。③ 热水中的白磷已达到着火点，补充氧气后能燃烧，D 对。选 A、B、D。',
    pitfall_summary: '检验出水和二氧化碳，不能就说燃料一定含氧。氧原子也可能来自参加反应的氧气。',
    core_understanding: '元素不会在化学反应中凭空出现。要判断燃料中有哪些元素，先排除其他反应物能提供的元素。',
    extension_tip: '只知道某燃料在纯氧中燃烧生成水，能断定燃料含氢吗？（答：能，氧气不含氢。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '甲烷燃烧产水雾和CO2证含C、H元素(A对)；氢能产物仅H2O无污染(B对)；可燃气体点燃前必验纯(C错)；水底白磷通氧达三条件可燃(D对)。',
    },
    verify: V,
  },
  {
    id: 'q.chem.combustion-fuels-energy.6',
    topic_id: 'chem.combustion-fuels-energy',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '天然气的主要成分是甲烷（$\\text{CH}_4$），其完全燃烧的化学方程式为 $\\text{CH}_4 + 2\\text{O}_2 \\xrightarrow{\\text{点燃}} \\text{CO}_2 + 2\\text{H}_2\\text{O}$。若完全燃烧 $32\\text{ g}$ 纯甲烷，理论上至少需要消耗氧气（$\\text{O}_2$）的质量是多少克？（相对原子质量：$\\text{H}-1$，$\\text{C}-12$，$\\text{O}-16$）',
    correct_value: '128',
    unit: 'g',
    input_hint: '直接输入纯数字，无需输入单位',
    solving_tip: '先圈出题目要求的是消耗的氧气，不是生成的二氧化碳，再找氧气前面的数。',
    explanation: '① 甲烷的相对分子质量为 12＋1×4＝16，氧气的为 16×2＝32。② 方程式中一个甲烷分子要和两个氧分子反应，质量比是 16∶（2×32）＝16∶64。③ 每 16 克甲烷要消耗 64 克氧气，32 克甲烷要消耗 32×64÷16＝128 克氧气，所以填 128。',
    pitfall_summary: '氧气右下角的 2 表示一个分子有两个氧原子。前面的 2 表示两个分子，这两个数都得用。',
    core_understanding: '用方程式算燃料完全燃烧需要多少氧气时，要按配平后的质量比换算，而不是直接比分子个数。',
    extension_tip: '完全燃烧 8 克甲烷需要多少克氧气？（答：8×64÷16＝32 克。）',
    math_check: {
      kind: 'rational_eval',
      expression: '32 * (2 * 16 * 2) / (12 + 1 * 4)',
      expected: '128',
    },
    verify: V,
  },
  {
    id: 'q.chem.combustion-fuels-energy.7',
    topic_id: 'chem.combustion-fuels-energy',
    role: 'practice',
    question_type: 'step_order',
    prompt: '根据老师的实验演示，请将“检验氢气纯度、点燃氢气并检验其燃烧产物”的四步操作按正确先后顺序排列：',
    items: [
      {
        id: 's1',
        label: '听到轻微的“噗”声确认氢气较纯后，在导气管尖嘴处点燃氢气',
      },
      {
        id: 's2',
        label: '用排水法收集一小试管氢气，用拇指堵住试管口，使试管口朝下移近酒精灯火焰',
      },
      {
        id: 's3',
        label: '在安静燃烧的氢气火焰上方罩一个干冷的小烧杯，观察烧杯内壁出现水雾',
      },
      {
        id: 's4',
        label: '移开堵住试管口的拇指点火听声音验纯（若发出尖锐爆鸣声则表明气体不纯，须先排尽空气，再用另一支试管取样检验）',
      },
    ],
    correct_order: ['s2', 's4', 's1', 's3'],
    misconception_hint: '不能直接在制气装置出口试着点火。气体若混有空气会有危险，必须先另取少量样品验纯。',
    solving_tip: '看老师的演示记录，分清什么时候只点燃取出的少量样品，什么时候才点燃导管口的气体。',
    explanation: '① 先收集一小试管氢气，堵住管口并保持管口朝下，避免较轻的氢气跑掉。② 再检验这份样品。尖锐的爆鸣声说明不纯，不能点燃导管口的气体，声音很小才说明氢气较纯。③ 验纯合格后再点燃导管口的氢气，最后用干冷烧杯观察水雾。顺序是取样、验纯、点燃、检验水。',
    pitfall_summary: '不能直接在制气装置出口试着点火。气体若混有空气会有危险，必须先另取少量样品验纯。',
    core_understanding: '验纯是在点燃前检查氢气里有没有混入过多空气。观察水雾则是在燃烧后检验产物。',
    extension_tip: '为什么观察水雾要用干燥的烧杯？（答：排除原来就有水的可能，才好判断水的来源。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '氢气验纯点燃并验产物的唯一安全顺序为：小试管取样堵口移近火焰(s2)→松指点火听音验纯(s4)→确认纯净后点燃(s1)→罩干冷烧杯验水雾(s3)。',
    },
    verify: V,
  },
  {
    id: 'q.chem.combustion-fuels-energy.8',
    topic_id: 'chem.combustion-fuels-energy',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将左侧的实验或生活操作与右侧对应的化学原理进行一一配对：',
    left_items: [
      { id: 'l1', label: '实验结束时用灯帽盖灭燃着的酒精灯' },
      { id: 'l2', label: '做完饭后及时关闭天然气管道总阀门' },
      { id: 'l3', label: '纸箱起火时向燃着的纸箱喷洒大量冷水' },
      { id: 'l4', label: '向块状生石灰（$\\text{CaO}$）中滴加适量水' },
    ],
    right_options: [
      { id: 'r4', label: '发生化合反应并放出大量的热' },
      { id: 'r2', label: '清除或隔离可燃物达到灭火目的' },
      { id: 'r5', label: '降低可燃物固有的着火点达到灭火目的' },
      { id: 'r1', label: '隔绝氧气（或空气）达到灭火目的' },
      { id: 'r3', label: '吸收热量使温度降到可燃物着火点以下灭火' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r1' },
      { left_id: 'l2', right_id: 'r2' },
      { left_id: 'l3', right_id: 'r3' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint: '盖灯帽和关燃气阀都能让火熄灭，但前者挡住的是空气，后者切断的是燃料。',
    solving_tip: '看每个动作直接改变了什么，最后一项要注意它说的是反应放热还是灭火。',
    explanation: '① 灯帽罩住火焰后空气得不到补充，所以配隔绝氧气。关燃气阀后没有新燃料送进来，所以配隔离可燃物。② 冷水从纸箱上带走热量，让温度降到着火点以下，不是把着火点降低。③ 生石灰和水生成氢氧化钙，两种物质生成一种，属于化合反应，所以最后一项配化合并放热。',
    pitfall_summary: '盖灯帽和关燃气阀都能让火熄灭，但前者挡住的是空气，后者切断的是燃料。',
    core_understanding: '判断灭火原理要看哪一个燃烧条件不再满足，不能只凭最后火灭了就说方法相同。',
    extension_tip: '给燃着的纸浇水，纸的着火点会跟着下降吗？（答：不会，下降的是纸的温度。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '灯帽盖灭隔绝氧气(l1-r1)，关燃气阀断可燃物(l2-r2)，喷冷水降温到着火点以下(l3-r3)，生石灰加水化合放热(l4-r4)，r5为科学性错误干扰项。',
    },
    verify: V,
  },
  {
    id: 'q.chem.combustion-fuels-energy.9',
    topic_id: 'chem.combustion-fuels-energy',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '某同学结合“铜片白磷红磷燃烧条件探究实验”整理了以下四步分析笔记，请找出其中最早出现错误的一步并选择正确的修正方案：',
    steps: [
      {
        id: 's1',
        label: '步骤一（观察现象）：在盛有 $80^\\circ\\text{C}$ 热水的烧杯口盖薄铜片，铜片两端分放白磷（着火点 $40^\\circ\\text{C}$）和红磷（着火点 $260^\\circ\\text{C}$），水底放一块白磷，仅铜片上的白磷燃烧。',
      },
      {
        id: 's2',
        label: '步骤二（第一组对照）：对比铜片上的白磷和热水底部的白磷，二者温度都达到了着火点，由此证明可燃物燃烧需要温度达到着火点。',
      },
      {
        id: 's3',
        label: '步骤三（补充验证）：用导管向 $80^\\circ\\text{C}$ 热水底部的白磷通入氧气后，水底白磷在水中燃烧，证实三个燃烧条件必须同时满足。',
      },
      {
        id: 's4',
        label: '步骤四（解释灭火方法）：燃烧需三条件缺一不可，灭火只需破坏其中一个条件即可，如油锅起火盖上锅盖利用了隔绝空气的原理。',
      },
    ],
    error_step_id: 's2',
    correction_options: [
      {
        key: 'A',
        label: '对比铜片上的白磷和热水底部的白磷，二者均为白磷且温度均已达到着火点，唯一变量是是否接触氧气，证明可燃物燃烧需要氧气（或空气）',
      },
      {
        key: 'B',
        label: '对比铜片上的白磷和热水底部的白磷，唯一变量是物质种类不同，证明燃烧必须有可燃物',
        misconception: '把放在不同位置的两块白磷当成了两种不同的物质。',
      },
      {
        key: 'C',
        label: '对比铜片上的白磷和热水底部的白磷，说明热水把水底白磷的着火点升高到了 $80^\\circ\\text{C}$ 以上使其不能燃烧',
        misconception: '看到水底的白磷没有烧起来，就猜是热水改变了它的着火点。',
      },
      {
        key: 'D',
        label: '对比铜片上的白磷和铜片上的红磷，唯一变量是红磷没有接触氧气，证明可燃物燃烧需要氧气',
        misconception: '看到红磷不燃烧就觉得它没接触空气，没注意它也在铜片上。',
      },
    ],
    correct_option: 'A',
    misconception_hint: '不能看到题目给出 80 ℃ 就认定在比较温度。两块白磷都够热，要找的是不同之处。',
    solving_tip: '把第 2 步拿来比较的两块白磷圈出来，再看它们在哪个条件上不同。',
    explanation: '① 第 1 步记录的现象正确。第 2 步比较的都是白磷，温度都达到了着火点，不能用这组对比说明温度的作用。② 一块接触空气，一块被水隔开，所以应当说明燃烧需要氧气。B 说两块物质不同，C 说热水升高了着火点，都不对。③ D 换成了铜片上的两种磷，而且它们都接触空气。最先错在第 2 步，选 A。',
    pitfall_summary: '不能看到题目给出 80 ℃ 就认定在比较温度。两块白磷都够热，要找的是不同之处。',
    core_understanding: '用对照实验说明一个条件的作用时，要让其他有关条件尽可能相同，比较改变这个条件后的现象。',
    extension_tip: '铜片上的红磷接触了空气，为什么没烧起来？（答：温度远没达到红磷约 260 ℃ 的着火点。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 's1正确；s2对比铜片白磷与水底白磷的唯一变量是是否接触氧气，应证明燃烧需要氧气而非温度达着火点，故最早错在s2且选A。',
    },
    verify: V,
  },
  {
    id: 'q.chem.combustion-fuels-energy.10',
    topic_id: 'chem.combustion-fuels-energy',
    role: 'practice',
    question_type: 'choice',
    prompt: '煤燃烧时会排放一些气体，它们溶于雨水后会形成酸雨。这些气体主要是（  ）',
    options: [
      {
        key: 'A',
        label: '二氧化碳',
        misconception: '知道二氧化碳溶于水生成碳酸，就以为它是形成酸雨的主要原因。',
      },
      {
        key: 'B',
        label: '一氧化碳',
        misconception: '把一氧化碳的毒性和酸雨混为一谈，一氧化碳难溶于水，不会形成酸雨。',
      },
      {
        key: 'C',
        label: '水蒸气',
        misconception: '以为雨水本身来自水蒸气，就把它当成了酸雨的来源。',
      },
      {
        key: 'D',
        label: '二氧化硫和二氧化氮',
      },
    ],
    correct_option: 'D',
    solving_tip: '想一想煤里除了碳，还含有哪些元素？它们燃烧后会生成什么？',
    explanation:
      '①煤中除了碳，还含有少量硫、氮等元素。②燃烧时，它们会生成二氧化硫、二氧化氮等气体。③这些气体溶于雨水后，会使雨水的酸性明显增强，形成酸雨，所以选D。④二氧化碳溶于水也会使雨水略显酸性，但正常雨水本来就有这一点酸性，它不是形成酸雨的主要原因。',
    pitfall_summary: '最容易选二氧化碳。要记住：二氧化碳主要和温室效应有关，酸雨主要是二氧化硫和二氧化氮造成的。',
    core_understanding: '化石燃料燃烧会带来环境问题。减少酸雨，可以使用脱硫煤、开发清洁能源。',
    extension_tip: '追问：酸雨有哪些危害？（答：会腐蚀建筑物和金属，破坏森林和农作物，使湖泊里的水变酸。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '九上第七单元课题2化石能源的合理利用：煤燃烧排放的二氧化硫、二氧化氮等溶于雨水会形成酸雨',
    },
    verify: V,
  },
  {
    id: 'q.chem.combustion-fuels-energy.11',
    topic_id: 'chem.combustion-fuels-energy',
    role: 'practice',
    question_type: 'true_false',
    prompt: '判断正误：家里的房间起火时，应该立即打开所有门窗通风，让烟雾尽快散出去。',
    correct_boolean: false,
    solving_tip: '用燃烧的三个条件想一想：打开门窗会让哪个条件变得更充足？',
    explanation:
      '①燃烧需要三个条件：可燃物、氧气（或空气）、温度达到着火点。②打开门窗会让大量新鲜空气涌进来，火得到更多氧气，会烧得更旺。③正确的做法是：火势小可以用灭火器灭火；火势大要拨打119，用湿毛巾捂住口鼻，弯腰低姿从安全通道撤离。④所以这种说法是错误的。',
    pitfall_summary: '容易只想到排烟，忘了门窗一开会给火“送氧气”，让火势扩大。',
    core_understanding: '灭火要破坏燃烧条件中的任意一个。逃生时用湿毛巾捂住口鼻，是为了减少吸入烟尘和有毒气体。',
    extension_tip: '追问：为什么逃生时要弯腰低姿前进？（答：热的烟雾和有毒气体会向上飘，靠近地面的空气相对较好。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '九上第七单元课题1燃料的燃烧：燃烧需要可燃物、氧气（或空气）、温度达到着火点；室内起火不宜立即打开门窗，以免空气流通使火势加剧',
    },
    verify: V,
  },
  {
    id: 'q.chem.combustion-fuels-energy.12',
    topic_id: 'chem.combustion-fuels-energy',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请把左侧的燃料或能源，和右侧对它最准确的描述配对。',
    left_items: [
      { id: 'l1', label: '氢气' },
      { id: 'l2', label: '乙醇' },
      { id: 'l3', label: '天然气' },
      { id: 'l4', label: '太阳能' },
    ],
    right_options: [
      { id: 'r3', label: '属于化石燃料，主要成分是甲烷' },
      { id: 'r5', label: '燃烧时产生大量二氧化硫，是形成酸雨的主要原因之一' },
      { id: 'r1', label: '燃烧产物只有水，但制取成本高、储存困难' },
      { id: 'r4', label: '不需要燃烧，可以直接转化为热能或电能' },
      { id: 'r2', label: '可以用高粱、玉米等发酵制得，属于可再生能源' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r1' },
      { left_id: 'l2', right_id: 'r2' },
      { left_id: 'l3', right_id: 'r3' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint: '有一个描述说的是煤，左边没有煤，它用不上。',
    solving_tip: '抓住每种能源最突出的特点：氢气的产物、乙醇的来源、天然气的成分、太阳能的利用方式。',
    explanation:
      '①氢气燃烧只生成水，最清洁，但目前制取成本高、储存困难，还没有广泛使用。②乙醇可以用粮食发酵、蒸馏得到，是可再生能源，可以和汽油混合作车用燃料。③天然气是化石燃料，主要成分是甲烷。④太阳能可以通过太阳能热水器、太阳能电池板直接利用，不需要燃烧。⑤产生大量二氧化硫说的是含硫较多的煤，是干扰项。',
    pitfall_summary: '容易把天然气也当成可再生能源。天然气和煤、石油一样，是要经过漫长年代才能形成的化石燃料。',
    core_understanding: '化石能源有限且会带来污染，所以要合理利用化石能源，同时开发太阳能、风能、氢能等新能源。',
    extension_tip: '追问：除了太阳能，你还能说出哪两种新能源？（答：如风能、地热能、潮汐能、核能、生物质能等。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '九上第七单元课题2：天然气主要成分为甲烷，属化石燃料；乙醇可由粮食发酵制得，属可再生能源；氢气燃烧产物只有水但制取储存困难；太阳能等为新能源',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'chem-u6-u7-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
