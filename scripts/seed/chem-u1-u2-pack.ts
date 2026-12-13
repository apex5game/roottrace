import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 课程扩充教研组（双人核验）',
  date: '2026-12-10',
};

const TOPICS: Topic[] = [
  {
    id: 'chem.changes-and-lab-basics',
    subject: 'chemistry',
    name: '物质的变化性质与化学实验基本操作',
    grade: 9,
    stage: '初中',
    module: 'chem_matter_micro',
    standard:
      '化学课标（2022）物质的性质与应用、科学探究与化学实验：区分物理变化与化学变化、物理性质与化学性质，掌握固体与液体试剂取用、酒精灯加热、量筒读数及检查装置气密性等基本实验规范',
    curriculum_ref:
      '《义务教育化学课程标准（2022年版）》“物质的性质与应用”及“科学探究与化学实验”主题；人教版（2024）九年级化学上册绪论《化学使世界变得更加绚丽多彩》（P1–6）、第一单元《走进化学世界》课题1《物质的变化和性质》与课题2《化学实验与科学探究》（P7–28）',
    mastery:
      '能依据“是否有新物质生成”准确判断物理变化与化学变化，通过“易、能、会、可以”等词区分物质的性质与变化，并掌握试剂取用、酒精灯外焰加热、量筒平视读数与俯仰视误差分析及装置气密性检查规范',
    verify: V,
    study_guide: {
      concept_plain:
        '冰化成水，还是水。像这样没有生成新物质的变化叫物理变化。铁锅生锈时生成了铁锈，这种生成新物质的变化叫化学变化。学会分辨这两种变化，就能解释为什么同样是冒泡，背后的原因可能不同。做实验还要学会安全取用试剂、量取液体和加热。',
      core_rules: [
        '先分清是在说事情的经过，还是在说物质有什么特点。木炭正在燃烧是变化，木炭能燃烧说的是它的性质。',
        '取试剂时，不要用手摸、凑近闻或尝味道。倒液体时把瓶塞倒放，标签朝手心，瓶口紧挨试管口。',
        '读量筒时要放平量筒。水面中间低、两边高，叫凹液面，眼睛要和最低处一样高。',
        '用酒精灯加热时，要用火焰最外面的一层，叫外焰。用完要用灯帽盖灭。',
      ],
      steps: [
        '找出变化前后有哪些物质。别光看有没有发光、冒泡，还要看有没有生成新物质。',
        '判断一种性质是否要通过化学变化才能表现出来。需要的叫化学性质，不需要的叫物理性质。',
        '检查取用方法。块状固体要沿管壁慢慢滑下，粉末要送到管底，滴液时滴管要竖直悬在管口上方。',
        '检查装置的气密性，也就是看它漏不漏气。先把导管口浸入水中，再握住试管看有没有气泡，松手后看水是否进入导管。',
      ],
      pitfall:
        '水烧开时也有气泡，但水蒸气仍是水。不能一见气泡就说发生了化学变化。判断性质也别只找“能”字，比如“铜是红色的”没有“能”，说的仍是性质。',
      parent_tip:
        '问孩子：“食盐溶在水里，和天然气在灶上燃烧，哪个生成了新物质？”孩子能说出盐还在水里，天然气燃烧会生成水和二氧化碳，就说明懂了。再问“天然气能燃烧”说的是哪种性质，答化学性质就对了。',
      worked_example: {
        problem:
          '下面各句说的是物理变化、化学变化、物理性质还是化学性质？①冰雪融化了。②酒精容易挥发。③铁锅生锈了。④木炭具有可燃性，也就是能燃烧。',
        walkthrough: [
          '第一步：找出实际发生的事。①和③说的是已经发生的变化。②和④说的是酒精和木炭各有什么性质。',
          '第二步：看变化后有没有新物质。冰化成水，变的只是状态，所以①是物理变化。铁锅上多了铁锈，所以③是化学变化。',
          '第三步：看表现这种性质是否需要生成新物质。酒精挥发成蒸气还是酒精，所以②是物理性质。木炭要燃烧才能表现出可燃性，燃烧会生成新物质，所以④是化学性质。',
        ],
        answer: '①物理变化；②物理性质；③化学变化；④化学性质。',
      },
      mistake_contrast: {
        wrong: '我从上往下看，水面刚好对着8 mL刻度，实际量到的水比8 mL多。',
        correct: '从上往下看，读到8 mL时，实际量到的水还不到8 mL。',
        analysis:
          '从上往下看叫俯视。视线先经过靠近眼睛的刻度线，再斜向下到达水面最低处，所以读数偏大。把眼睛降低到与水面最低处一样高，就会发现水还没到8 mL刻度。',
      },
      quick_checks: [
        {
          question: '蜡烛燃烧时有蜡油流下，这里有哪两种变化？',
          answer:
            '石蜡受热变成液体，没有变成别的物质，是物理变化。石蜡蒸气燃烧生成水和二氧化碳，是化学变化。',
        },
        {
          question: '能把鼻子凑到瓶口闻试剂吗？',
          answer:
            '不能。只有老师确认可以闻时，才用手在瓶口轻轻扇动，让极少量气体飘进鼻孔，这叫扇闻法。',
        },
      ],
    },
  },
  {
    id: 'chem.air-oxygen-properties',
    subject: 'chemistry',
    name: '空气的成分、空气质量与氧气的性质',
    grade: 9,
    stage: '初中',
    module: 'chem_elements_reactions',
    standard:
      '化学课标（2022）物质的性质与应用：掌握红磷燃烧测定空气中氧气含量的原理与误差分析，知道空气各成分体积分数、用途及空气质量指数污染物，能区分纯净物与混合物，掌握硫、碳、铁与氧气反应的现象及化合反应与缓慢氧化',
    curriculum_ref:
      '《义务教育化学课程标准（2022年版）》“物质的性质与应用（身边的化学物质）”主题；人教版（2024）九年级化学上册第二单元《空气和氧气》课题1《我们周围的空气》与课题2《氧气》（P29–42）',
    mastery:
      '能解释红磷燃烧测定空气中氧气含量实验的操作细节、试剂替代禁忌与偏小偏大误差原因，熟记空气体积组成、用途及空气污染物（知道二氧化碳不计入空气质量指数），准确辨析纯净物与混合物、化合反应与缓慢氧化，并规范描述硫、碳、铁在氧气中燃烧的现象',
    verify: V,
    study_guide: {
      concept_plain:
        '空气里有好几种物质，所以空气是混合物。按体积算，氮气约占78%，氧气约占21%，其他成分合计约占1%。氧气能供给呼吸，还能帮助别的物质燃烧，这叫助燃性。利用红磷燃烧会消耗氧气这一点，我们可以估计空气中有多少氧气。',
      core_rules: [
        '只含一种物质的叫纯净物。例如液态氧只含氧气，而空气里的稀有气体有氦、氖等好几种。',
        '红磷燃烧消耗氧气，生成固体五氧化二磷。瓶子冷却后，外面的空气把水压进瓶里，进水量约为原来空气体积的五分之一。',
        '空气质量指数用来反映空气污染程度。课本列出的监测项目有二氧化硫、一氧化碳、二氧化氮、可吸入颗粒物、细颗粒物和臭氧。',
        '记录实验现象时，写看到或测到的情况。例如铁丝在氧气里燃烧时火星四射，留下黑色固体。',
      ],
      steps: [
        '看清题中说的是体积还是质量。氧气约占21%，是说每100份空气里约有21份体积是氧气。',
        '比较进水量和瓶内原有空气体积的五分之一。水进得少，查有没有空气漏进来；水进得多，查有没有热气先跑出去。',
        '分清燃烧是在空气里还是在氧气里。硫在空气里燃烧发出微弱的淡蓝色火焰，在氧气里则发出明亮的蓝紫色火焰。',
        '数一数有几种物质参加反应，生成了几种物质。两种或更多物质只生成一种物质，叫化合反应。物质与氧气发生的反应属于氧化反应。',
      ],
      pitfall:
        '别把助燃当成自己能燃烧。氧气能让木炭烧得更旺，燃料却是木炭。也别把红磷燃烧时的白烟写成白雾，烟是细小的固体颗粒，雾是小液滴。',
      parent_tip:
        '问孩子：“纯水冻成的冰放进纯水里，和洁净的空气相比，哪一个只含一种物质？”孩子能解释冰和水只是状态不同，而空气里至少有氮气和氧气，就答对了。',
      worked_example: {
        problem:
          '用红磷燃烧测空气中氧气的含量，发现进水量远不到瓶内原有空气体积的五分之一。请说出三种可能的原因。',
        walkthrough: [
          '第一步：想想瓶里的氧气有没有被充分消耗。红磷放得太少，氧气还剩不少，瓶里减少的气体就少了。',
          '第二步：看冷却时有没有空气从缝隙钻进瓶里。空气补了一部分空缺，外面的水就进得少了。',
          '第三步：看什么时候读的数。瓶子还热时，气体受热膨胀，这时就打开夹子读数，进水量会偏小。',
        ],
        answer:
          '可能是红磷不足、冷却时空气漏入，或没等瓶子冷却就打开夹子读数。',
      },
      mistake_contrast: {
        wrong: '我直接看到铁丝在氧气中燃烧生成了四氧化三铁。',
        correct: '铁丝在氧气中剧烈燃烧，火星四射，放出热量，生成黑色固体。',
        analysis:
          '眼睛能看出固体是黑色的，却不能只凭颜色认出它是什么。把“黑色固体”写在现象一栏，把“四氧化三铁”写在结论一栏。',
      },
      quick_checks: [
        {
          question: '硫和铁丝在氧气里燃烧时，瓶底的水能都换成细沙吗？',
          answer:
            '不能。硫燃烧时水能吸收部分二氧化硫，细沙做不到；铁丝燃烧时水是为了防止热的液滴使瓶底炸裂，可以换成细沙。',
        },
        {
          question: '霓虹灯里的稀有气体和食品袋里的氮气，各用到了什么性质？',
          answer:
            '稀有气体通电能发出不同颜色的光，用的是物理性质。氮气不容易与食品反应，用的是化学性质。',
        },
      ],
    },
  },
];

const DEPENDENCIES: Dependency[] = [
  {
    from: 'chem.changes-and-lab-basics',
    to: 'chem.air-oxygen-properties',
    strength: 'soft',
    reason:
      '辨析空气中红磷燃烧测氧含量及硫、碳、铁在氧气中燃烧的现象与操作，必须先区分物理变化与化学变化并掌握酒精灯、集气瓶等基本实验规范',
    verify: V,
  },
];

const QUESTIONS: Question[] = [
  // =========================================================================
  // Topic 1: chem.changes-and-lab-basics (12 questions)
  // =========================================================================
  {
    id: 'q.chem.changes-and-lab-basics.1',
    topic_id: 'chem.changes-and-lab-basics',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '下面哪一组里的两件事都生成了新物质，属于化学变化？',
    options: [
      {
        key: 'A',
        label: '湿法炼铜（用铁从含铜的溶液中得到铜）与粮食酿酒',
      },
      {
        key: 'B',
        label: '活字排版与剪纸成花',
        misconception: '活字排成了文章，纸剪成了花，觉得它们都变成了新物质。',
      },
      {
        key: 'C',
        label: '海水晒盐与冰雪消融',
        misconception: '看见盐晶体出现，以为海水晒过以后才生成了盐。',
      },
      {
        key: 'D',
        label: '铁杵磨针与伐木制舟',
        misconception: '想到针和船都有新用途，误以为材料也变成了新物质。',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '先问每件事结束后多了什么物质。样子不同，不一定是物质变了。',
    explanation:
      '①湿法炼铜时，原来含铜的溶液与铁反应，生成金属铜。粮食酿酒时生成了酒精。②B中活字只是换了位置，纸只是换了形状。C中盐本来就在海水里，冰化成的水也不是新物质。③D中铁和木头只是被加工成了不同形状。只有A中两件事都生成了新物质，选A。',
    pitfall_summary:
      '看见晒盐后出现白色晶体，容易以为造出了盐。其实海水里本来就有盐。',
    core_understanding:
      '有新物质生成才是化学变化，只改变位置、形状或状态属于物理变化。',
    extension_tip:
      '把纸剪碎和把纸烧成灰，哪个有新物质生成？（答：纸烧成灰，灰就是新物质之一。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据课本第一单元课题1物理变化与化学变化的本质区别（有无新物质生成）核验，A项均生成新物质',
    },
    verify: V,
  },
  {
    id: 'q.chem.changes-and-lab-basics.2',
    topic_id: 'chem.changes-and-lab-basics',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '石蜡熔化后还是石蜡，石蜡燃烧却生成了水和二氧化碳。区分物理变化和化学变化，要看有没有________生成。（填课本用语）',
    accepted_answers: ['新物质', '新的物质', '其他物质', '其它物质', '别的物质', '不同的物质', '新的物质种类', '与原来不同的物质', '不同于原物质的物质'],
    placeholder: '填课本定义中的词语',
    misconception_hint: '想想石蜡熔化和燃烧后，各自还剩下什么。',
    solving_tip:
      '把石蜡熔化和燃烧后的物质各列出来，再和原来的石蜡比一比。',
    explanation:
      '①石蜡熔化只是从固态变成液态，仍是原来的石蜡，属于物理变化。②石蜡燃烧后有了水和二氧化碳，属于化学变化。③两种变化都可能受热，区别在于变化后有没有原来没有的物质。所以填“新物质”。',
    pitfall_summary:
      '水沸腾也会冒泡，但水蒸气还是水。别把冒泡当成生成了新物质的证明。',
    core_understanding:
      '判断变化的种类要比较变化前后物质的种类，不能只看有没有发光或放热。',
    extension_tip:
      '湿衣服晾干是化学变化吗？（答：不是，液态水变成水蒸气，没有生成新物质。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据人教版九年级化学上册P10-13课本定义核验：生成新物质的变化叫化学变化',
    },
    verify: V,
  },
  {
    id: 'q.chem.changes-and-lab-basics.3',
    topic_id: 'chem.changes-and-lab-basics',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '下面哪种取用试剂或使用酒精灯的做法是正确的？',
    options: [
      {
        key: 'A',
        label: '向燃着的酒精灯内直接添加酒精以延长加热时间',
        misconception: '怕酒精烧完耽误实验，觉得边烧边加更省事。',
      },
      {
        key: 'B',
        label: '向试管中倾倒液体试剂时，瓶塞倒放桌面、标签朝向手心',
      },
      {
        key: 'C',
        label: '把鼻孔直接凑到集气瓶口去闻未知气体的气味',
        misconception: '想闻得清楚些，没想到未知气体可能有害。',
      },
      {
        key: 'D',
        label: '实验结束后将剩余未用完的试剂倒回原试剂瓶以节约化学试剂',
        misconception: '觉得剩下的试剂看起来很干净，倒回去就不会浪费。',
      },
    ],
    correct_option: 'B',
    solving_tip:
      '先看看哪些做法可能引起火灾，再想试剂会不会沾上杂质。',
    explanation:
      '①A中灯还在燃烧，添加酒精可能引起火灾。C中气体成分不明，凑近闻可能吸入有害气体。②D把剩余试剂倒回去，可能污染整瓶试剂，应放进指定容器。③B把瓶塞倒放，塞进瓶内的一端就不会碰到桌面。标签朝手心也能避免液体滴到标签上，所以选B。',
    pitfall_summary:
      '剩余试剂看着干净，也可能混进了杂质。要放进指定容器，不能倒回原瓶。',
    core_understanding:
      '取用试剂既要防止人接触有害物质，也要避免把杂质带进试剂瓶。',
    extension_tip:
      '倒液体时瓶口为什么要紧挨试管口？（答：让液体顺利流进试管，减少洒到外面的机会。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据课本第一单元课题2液体试剂倾倒、酒精灯使用及剩余试剂处理规范判断，B正确',
    },
    verify: V,
  },
  {
    id: 'q.chem.changes-and-lab-basics.4',
    topic_id: 'chem.changes-and-lab-basics',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '判断正误：“铜在潮湿的空气中能生成铜绿”和“这支蜡烛里的石蜡刚才燃烧生成了水和二氧化碳”，说的都是化学性质。',
    correct_boolean: false,
    misconception_hint: '看看哪句话在说铜有什么特点，哪句在描述发生过的事。',
    solving_tip:
      '把两句话分别改成问句，看看是在问“能做什么”还是“发生了什么”。',
    explanation:
      '①第一句说铜能生成铜绿。要发生化学变化才能表现出这种特点，所以说的是化学性质。②第二句说石蜡刚才燃烧了，还说出了生成的物质，讲的是一次化学变化。③一句讲性质，一句讲变化，不能说两句都是化学性质，所以判断为错。',
    pitfall_summary:
      '两句话都提到了新物质，不代表都在讲性质。要看说的是能力还是一次经历。',
    core_understanding:
      '化学性质说的是物质能发生什么化学变化，化学变化说的是实际发生的过程。',
    extension_tip:
      '把第二句改成“石蜡能燃烧”，说的是什么？（答：说的是石蜡的化学性质。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '前句含“能”属化学性质，后句陈述燃烧反应过程属化学变化，故“都是化学性质”为假',
    },
    verify: V,
  },
  {
    id: 'q.chem.changes-and-lab-basics.5',
    topic_id: 'chem.changes-and-lab-basics',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '下列关于仪器使用和加热的说法，哪些正确？（多选）',
    options: [
      {
        key: 'A',
        label: '试管可以直接在酒精灯外焰上加热，而烧杯加热时需垫上陶土网使其受热均匀',
      },
      {
        key: 'B',
        label: '量筒既可以用来量度液体体积，也可以作为反应容器或直接放在酒精灯上加热',
        misconception: '觉得量筒和试管都是玻璃管，能装液体就能加热。',
      },
      {
        key: 'C',
        label: '使用胶头滴管向试管滴加少量液体时，应垂直悬空于试管口正上方，不能伸入试管内',
      },
      {
        key: 'D',
        label: '酒精灯熄灭时可用嘴吹灭，若不慎碰倒酒精灯在桌面起火应立即用水浇灭',
        misconception: '想到蜡烛能吹灭，就以为酒精灯也可以用嘴吹。',
      },
    ],
    correct_options: ['A', 'C'],
    misconception_hint: '先想量筒是用来做什么的，再看酒精灯该怎样熄灭。',
    solving_tip:
      '先分清哪种仪器用来量体积，再看滴管、酒精灯各该怎么用。',
    explanation:
      '①A中试管可以直接加热，烧杯要垫陶土网，让杯底受热均匀。B中量筒只能量体积，不能加热或用来做反应。②C中滴管竖直悬在管口上方，不碰管壁，能避免污染。③D中不能用嘴吹灯，要用灯帽盖灭。少量酒精洒在桌上着火，要用湿抹布盖灭，所以选A、C。',
    pitfall_summary:
      '别看量筒和试管都是玻璃做的，就把量筒也放到火上。量筒只用来量体积。',
    core_understanding:
      '加热要选能受热的仪器，滴液时要避免让滴管接触容器里的物质。',
    extension_tip:
      '刚加热过的试管能马上用冷水冲吗？（答：不能，热玻璃突然遇冷可能炸裂。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据2024版课本第一单元课题2（P14–25）常用仪器用途、附录Ⅰ（P183）烧杯加热及滴管规范核验，A、C正确',
    },
    verify: V,
  },
  {
    id: 'q.chem.changes-and-lab-basics.6',
    topic_id: 'chem.changes-and-lab-basics',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '量筒里有28 mL蒸馏水。把一部分水倒进容积为30 mL的空试管，恰好达到加热时允许的最大水量。没有水洒出，量筒放平后平视读数，还剩多少毫升水？',
    correct_value: '18',
    unit: 'mL',
    input_hint: '输入纯整数（无需输入单位 mL）',
    solving_tip:
      '先用试管的容积算出最多能加热多少水，再从原有水量中减去它。',
    explanation:
      '①加热时，液体最多占试管容积的三分之一。留出空间可以减少液体沸腾时溅出的可能。②试管容积是30 mL，最多倒入30÷3＝10（mL）水。③量筒原有28 mL水，倒出10 mL后，剩下28－10＝18（mL）。答案是18。',
    pitfall_summary:
      '算出10 mL别急着填。那是倒进试管的水量，题目问的是量筒里还剩多少。',
    core_understanding:
      '加热时液体不能超过试管容积的三分之一，这里的容积指试管能装满多少液体。',
    extension_tip:
      '如果改用容积为24 mL的试管，量筒里还剩多少水？（答：28－24÷3＝20毫升。）',
    math_check: {
      kind: 'rational_eval',
      expression: '28 - 30 / 3',
      expected: '18',
    },
    verify: V,
  },
  {
    id: 'q.chem.changes-and-lab-basics.7',
    topic_id: 'chem.changes-and-lab-basics',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '用手握住试管，检查带导管的单孔橡胶塞和试管连好后是否漏气。请把检查气密性的四步操作排好顺序。',
    items: [
      {
        id: 's1',
        label: '将导管远离橡胶塞的一端浸入盛有水的烧杯液面以下',
      },
      {
        id: 's2',
        label: '松开紧握试管的双手，观察到导管内形成一段稳定的水柱，确认气密性良好',
      },
      {
        id: 's3',
        label: '把导管口用水润湿后旋进单孔橡胶塞，再将橡胶塞旋紧在试管口连接好装置',
      },
      {
        id: 's4',
        label: '用双手掌心紧握试管外壁，观察到烧杯水中导管口有气泡冒出',
      },
    ],
    correct_order: ['s3', 's1', 's4', 's2'],
    misconception_hint: '如果先握热试管，部分空气可能在导管入水前就跑掉了。',
    solving_tip:
      '先想想要在哪里看到气泡。让空气受热之前，导管口就得放到水里。',
    explanation:
      '①先把导管、橡胶塞和试管连好，再把导管另一端浸入水中。②握住试管，里面的空气受热膨胀，从水下的导管口冒出气泡。③松手后空气变凉，水进入导管形成一段水柱。所以顺序是连接装置、导管入水、握住看气泡、松手看水柱。',
    pitfall_summary:
      '先握热试管再把导管放进水里，部分空气已经跑了，可能看不到明显的气泡。',
    core_understanding:
      '装置不漏气时，手掌使管内空气变热，空气就会从水下的导管口排出。',
    extension_tip:
      '握住试管没有看到气泡，能直接装试剂吗？（答：不能，先检查塞子是否塞紧，再重新检查。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据课本第一单元课题2“检查装置的气密性”标准实验步骤（连装置→导管入水→手握看气泡→松手看水柱）核验',
    },
    verify: V,
  },
  {
    id: 'q.chem.changes-and-lab-basics.8',
    topic_id: 'chem.changes-and-lab-basics',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '把每种不当操作和它可能直接造成的后果配对。有一项多余。',
    left_items: [
      { id: 'l1', label: '倾倒液体试剂时试剂瓶标签未朝向手心' },
      { id: 'l2', label: '读取量筒内现有液体体积时俯视凹液面最低处' },
      { id: 'l3', label: '实验完毕后直接用嘴吹灭燃着的酒精灯' },
      { id: 'l4', label: '把块状大理石直接丢进竖直立放的空试管中' },
    ],
    right_options: [
      { id: 'r3', label: '可能引起火灾' },
      { id: 'r5', label: '读出的体积数值比量筒内液体的真实体积偏小' },
      { id: 'r1', label: '流下的液体可能使标签上的字看不清' },
      { id: 'r4', label: '石块下落太快，可能砸破试管底部' },
      { id: 'r2', label: '读出的体积数值比量筒内液体的真实体积偏大' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r1' },
      { left_id: 'l2', right_id: 'r2' },
      { left_id: 'l3', right_id: 'r3' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint: '题目问的是现有水量的读数，不是按刻度量出来的实际水量。',
    solving_tip:
      '先把读数问题单独找出来，再看其他操作可能损坏什么或引起什么危险。',
    explanation:
      '①标签没朝手心，沿瓶壁流下的液体可能弄坏标签。俯视是从上往下看，会把已有液体的体积读大。②用嘴吹酒精灯可能引起火灾。大理石直接落到管底，可能砸破试管。③所以四项依次对应标签受损、读数偏大、失火和管底破裂。读数偏小对应仰视，不选。',
    pitfall_summary:
      '俯视时容易误选读数偏小。题中水量已经固定，视线斜向下时看到的刻度偏高。',
    core_understanding:
      '理解每个动作保护的对象就能判断后果，比如让石块慢慢滑下是为了保护试管底部。',
    extension_tip:
      '把大理石放进试管时，怎样避免砸破管底？（答：横放试管，用镊子把石块放在管口，再慢慢竖起试管。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据课本第一单元课题2倾倒液体、量筒俯视误差、酒精灯熄灭及块状固体取用规范逐一对应核验',
    },
    verify: V,
  },
  {
    id: 'q.chem.changes-and-lab-basics.9',
    topic_id: 'chem.changes-and-lab-basics',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '小明从细口瓶中量取8 mL蒸馏水，再倒进试管里加热。下面哪一步最先出错？选出能把这一步改对的做法。',
    steps: [
      {
        id: 's1',
        label: '选10 mL量筒，瓶塞倒放，标签朝手心，倒水至接近8 mL刻度。',
      },
      {
        id: 's2',
        label: '把滴管伸进量筒，贴着内壁滴水。从下往上看，水面最低处对准8 mL刻度就停。',
      },
      {
        id: 's3',
        label: '把水倒进外壁干燥的30 mL试管。从管底套上试管夹，夹在距管口约管长三分之一处。',
      },
      {
        id: 's4',
        label: '让试管与桌面成约45°角，管口不朝人。先均匀预热，再用酒精灯外焰固定加热。',
      },
    ],
    error_step_id: 's2',
    correction_options: [
      {
        key: 'A',
        label: '把量筒放平，滴管竖直悬在筒口上方滴水。平视水面最低处，到8 mL刻度就停。',
      },
      {
        key: 'B',
        label: '换100 mL量筒，一次倒到8 mL刻度，不用滴管。',
        misconception: '以为量筒越大越准，直接倒也能停在指定刻度。',
      },
      {
        key: 'C',
        label: '仍贴着内壁滴水，改为从上往下看，水面最低处对准8 mL刻度就停。',
        misconception: '以为贴着内壁更稳，从上往下看也比从下往上看准。',
      },
      {
        key: 'D',
        label: '仍从下往上看刻度，滴完把滴管平放或倒放在桌上。',
        misconception: '只顾让滴管不再滴液，以为倒过来放就行了。',
      },
    ],
    correct_option: 'A',
    misconception_hint: '看滴管有没有碰到量筒内壁，再看眼睛是不是和水面最低处一样高。',
    solving_tip:
      '按记录顺序看，先查量筒大小，再查滴管尖端和眼睛各在什么位置。',
    explanation:
      '①第一步用10 mL量筒量8 mL水合适。第二步最先出错，滴管碰到了内壁，读数时眼睛又太低。②B改用大量筒直接倒，很难控制水量。C仍贴壁，还改成俯视；D仍仰视，倒放滴管还会使液体流进胶帽。③滴管要竖直悬空，眼睛要与水面最低处一样高。两处都改对的是A，所以选第二步、A。',
    pitfall_summary:
      '只把仰视改成平视还不够。滴管碰到量筒内壁也可能沾上杂质，要悬空滴加。',
    core_understanding:
      '接近目标刻度时改用滴管逐滴加水，平视水面最低处，才能看准什么时候停。',
    extension_tip:
      '如果仰视时读到8 mL，实际水量是多少？（答：比8 mL多，因为仰视会把读数看小。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 's1、s3、s4均符合课本实验规范，s2中滴管伸入贴壁且仰视读数为最早错误步骤，A修正两处违规',
    },
    verify: V,
  },
  {
    id: 'q.chem.changes-and-lab-basics.10',
    topic_id: 'chem.changes-and-lab-basics',
    role: 'practice',
    question_type: 'choice',
    prompt: '实验要求在两支试管里分别取液体和粉末状固体试剂，没写具体用量。按课本的一般规则，怎样取合适？',
    options: [
      { key: 'A', label: '液体取半试管，固体刚好铺满管底', misconception: '觉得水杯装一半不算多，试管也可以照着装。' },
      { key: 'B', label: '液体取1～2 mL，固体取半试管', misconception: '觉得粉末之间有空隙，多装一些才够用。' },
      { key: 'C', label: '液体取1～2 mL，固体刚好铺满管底' },
      { key: 'D', label: '液体和固体都取试管容积的三分之一', misconception: '把加热液体时不能超过的量，当成了每次取试剂的用量。' },
    ],
    correct_option: 'C',
    solving_tip: '先看实验有没有写明用量。没有写时，液体和固体各有取法。',
    explanation: '①没有说明用量时，一般按最少量取试剂。液体取1～2 mL，A取半试管没有依据。②固体只要刚好铺满管底，B取半试管太多。③D说的三分之一是加热液体时的上限，不是取试剂的通用规定。两种用量都合适的是C。',
    pitfall_summary: '别把加热时的上限当成取用量。先看有没有指定用量，再分液体和固体。',
    core_understanding: '实验有规定就按规定取，没有说明用量时一般只取少量，避免浪费试剂。',
    extension_tip: '实验写明要量取4 mL水，还只取1～2 mL吗？（答：不，按要求量取4 mL。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '九上P16“实验室化学试剂取用规则”：未说明用量时，液体一般取1～2 mL，固体只需铺满试管底部。',
    },
    verify: V,
  },
  {
    id: 'q.chem.changes-and-lab-basics.11',
    topic_id: 'chem.changes-and-lab-basics',
    role: 'practice',
    question_type: 'true_false',
    prompt: '判断正误：洗过试管后，内壁看不见污迹，水却聚成一颗颗水滴。按课本的标准，这支试管已经洗干净了。',
    correct_boolean: false,
    misconception_hint: '除了看有没有污迹，还要看水在玻璃内壁上是怎样分布的。',
    solving_tip: '留意“一颗颗水滴”。试管内壁的水是均匀铺开，还是聚在几处？',
    explanation: '①试管里没有明显污迹，还不能说明已经洗净。有些残留物用眼睛不容易看出来。②按课本的标准，洗净后附在内壁上的水既不聚成水滴，也不成股流下。③题中的水聚成了一颗颗水滴，还需要继续清洗，所以判断为错。',
    pitfall_summary: '别把看不见污迹当成洗干净。倒出水后还要看看管壁上有没有一颗颗水滴。',
    core_understanding: '清洁的玻璃内壁能让水均匀铺开，观察水的分布就能帮助判断试管是否洗净。',
    extension_tip: '洗净的试管怎么放在试管架上？（答：把试管倒扣在试管架上，让水流出来。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '九上P21实验1-6：洗净的玻璃仪器内壁附着的水既不聚成水滴，也不成股流下。',
    },
    verify: V,
  },
  {
    id: 'q.chem.changes-and-lab-basics.12',
    topic_id: 'chem.changes-and-lab-basics',
    role: 'practice',
    question_type: 'step_order',
    prompt: '小林已经把少量碳酸钠粉末放在折好的纸槽里。怎样把粉末送进干燥的试管，并尽量不让它沾到管口或管壁？请排序。',
    items: [
      { id: 's2', label: '把装着粉末的纸槽小心地送到试管底部。' },
      { id: 's3', label: '把试管竖立起来，让粉末留在管底，再抽出纸槽。' },
      { id: 's1', label: '拿起空试管，把它横放。' },
    ],
    correct_order: ['s1', 's2', 's3'],
    misconception_hint: '如果从竖直的试管口直接往下倒，粉末可能会沾在哪里？',
    solving_tip: '先想粉末要落在哪里，再判断送纸槽时试管应该怎样拿。',
    explanation: '①粉末很容易沾在管壁上，不能一开始就把试管竖起来往里倒。先把空试管横放。②让纸槽托住粉末，把它小心地送到试管底部，这样粉末不必沿着管壁滑下。③最后把试管竖起来，再抽出纸槽。所以顺序是横放试管、送入纸槽、竖起试管。',
    pitfall_summary: '别把粉末当成石块，让它沿管壁滑下。用纸槽托到管底，能减少粉末沾在管壁上。',
    core_understanding: '取粉末时要让它到达管底再落下，纸槽在送入的过程中把粉末和管壁隔开了。',
    extension_tip: '没有纸槽，还可以用什么把粉末送到试管底部？（答：可以用干净的药匙。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '九上P16图1-13：先横放试管，用药匙或纸槽将粉末送至试管底部，再竖立试管。',
    },
    verify: V,
  },

  // =========================================================================
  // Topic 2: chem.air-oxygen-properties (12 questions)
  // =========================================================================
  {
    id: 'q.chem.air-oxygen-properties.1',
    topic_id: 'chem.air-oxygen-properties',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '关于空气及其成分，下面哪句话正确？',
    options: [
      {
        key: 'A',
        label: '空气中氮气的质量分数约为 $78\\%$，氧气的质量分数约为 $21\\%$',
        misconception: '记住了78%和21%，却以为称重也能得到这两个比例。',
      },
      {
        key: 'B',
        label: '空气中的二氧化碳含量过高会加剧温室效应，因此 $\\text{CO}_2$ 是计入空气质量指数的首要污染物',
        misconception: '听说二氧化碳会加剧温室效应，就以为它计入空气质量指数。',
      },
      {
        key: 'C',
        label: '洁净空气和空气中全部稀有气体的混合样品都是混合物。液氧和纯冰与纯水组成的样品都是纯净物',
      },
      {
        key: 'D',
        label: '氧气化学性质比较活泼且具有可燃性，在航天工业中常用作火箭的高能燃料',
        misconception: '知道火箭发射会用到氧气，便以为氧气就是燃料。',
      },
    ],
    correct_option: 'C',
    solving_tip:
      '先看百分数说的是体积还是质量，再数一数每份样品里有几种物质。',
    explanation:
      '①A把体积写成了质量。按体积算，氮气约占78%，氧气约占21%。②B把影响气候和计入空气质量指数当成了一回事，指数不计二氧化碳。D把帮助燃料燃烧的氧气当成了燃料。③C中空气和空气里的稀有气体各含多种物质。液氧只含氧气，纯冰和纯水放在一起也只有水，所以选C。',
    pitfall_summary:
      '别看见“混合”就选混合物。冰和水状态不同，但纯冰和纯水是同一种物质。',
    core_understanding:
      '只含一种物质的是纯净物，含两种或更多物质的是混合物，和外观看起来干不干净无关。',
    extension_tip:
      '一瓶只有氦气的气体是混合物吗？（答：不是，氦气是稀有气体中的一种，单独装瓶是纯净物。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据课本第二单元课题1（P31–37）空气体积分数、纯净物混合物辨析、AQI污染物及氧气用途核验，C正确',
    },
    verify: V,
  },
  {
    id: 'q.chem.air-oxygen-properties.2',
    topic_id: 'chem.air-oxygen-properties',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '细铁丝在氧气中燃烧时，炽热的液滴可能落到瓶底。课本演示在瓶底预先放一些水。若不用水，通常可以铺一层________。（填海滩上常见的细小颗粒状材料）',
    accepted_answers: ['细沙', '细砂', '沙子', '砂子', '沙', '砂', '细沙子', '细砂子', '细沙粒', '细砂粒', '沙粒', '砂粒', '干细沙', '干细砂', '干沙', '干砂', '干沙子', '干砂子', '细小的沙粒', '细小的砂粒', '海沙', '海砂', '干燥的细沙', '干燥的细砂', '石英砂', '石英沙'],
    placeholder: '填用于铺在瓶底的材料',
    misconception_hint: '题目要填的是能代替水、隔开热液滴和玻璃的固体材料。',
    solving_tip:
      '想想要让炽热的液滴落在哪里，才不会直接碰到玻璃瓶底。',
    explanation:
      '①铁丝在氧气里剧烈燃烧，火星四射，还会有温度很高的液滴落下。②如果液滴直接落在玻璃上，瓶底局部突然受热，可能炸裂。③课本用水保护瓶底，也可以用细小的沙粒铺成一层，隔开热液滴和玻璃。所以填“细沙”。',
    pitfall_summary:
      '别把瓶底的水理解成用来熄灭铁丝的。它要保护的是瓶底，所以也可以换成细沙。',
    core_understanding:
      '玻璃一小块地方突然受热就可能破裂，铺细沙可以避免热的液滴直接接触玻璃。',
    extension_tip:
      '硫在氧气中燃烧时也能用细沙替代瓶底的水吗？（答：不能，细沙不能像水那样吸收二氧化硫。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '九上P40实验2-4用水保护瓶底。铺细沙同样可以隔开炽热的液滴和玻璃。',
    },
    verify: V,
  },
  {
    id: 'q.chem.air-oxygen-properties.3',
    topic_id: 'chem.air-oxygen-properties',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '实验记录分为“现象”和“结论”两栏。下面哪一项能原样写进“现象”栏，而且描述正确？',
    options: [
      {
        key: 'A',
        label: '红磷在空气中燃烧，放出热量，产生大量五氧化二磷白色烟雾',
        misconception: '记得红磷燃烧生成什么，就把物质的名字也写进现象里。',
      },
      {
        key: 'B',
        label: '硫在空气中剧烈燃烧，发出明亮的蓝紫色火焰，放热并产生无色无臭气体',
        misconception: '记住了硫燃烧有蓝紫色火焰，却忘了这是在氧气里。',
      },
      {
        key: 'C',
        label: '铁丝在空气中剧烈燃烧，火星四射，放出大量的热并生成黑色四氧化三铁',
        misconception: '觉得空气里也有氧气，铁丝就会像在纯氧里一样燃烧。',
      },
      {
        key: 'D',
        label: '木炭在氧气中剧烈燃烧，发出白光，放出热量，生成能使澄清石灰水变浑浊的气体',
      },
    ],
    correct_option: 'D',
    solving_tip:
      '先看燃烧发生在空气里还是氧气里，再看哪些话是观察后推断出来的。',
    explanation:
      '①A中能看到的是白烟，看不出它叫五氧化二磷。B中硫在空气里发出微弱的淡蓝色火焰，生成的气体有刺激性气味。②C把铁丝在氧气里的表现写成了在空气里的表现，还直接写出了产物名称。③D中的白光、放热和石灰水变浑浊都能观察或测到，选D。',
    pitfall_summary:
      '看到黑色固体不能直接认定是四氧化三铁。把样子写在现象栏，把名称写在结论栏。',
    core_understanding:
      '实验现象是直接观察或测量到的情况，实验结论是根据这些情况分析得出的判断。',
    extension_tip:
      '“石灰水变浑浊”和“生成了二氧化碳”哪句是现象？（答：前一句是现象，后一句是结论。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据课本P31红磷燃烧及P39-40硫、木炭、铁丝燃烧现象规范与“现象不直呼产物名”原则核验，D正确',
    },
    verify: V,
  },
  {
    id: 'q.chem.air-oxygen-properties.4',
    topic_id: 'chem.air-oxygen-properties',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '判断正误：用红磷燃烧、观察进水量来估计空气中氧气的含量时，不能直接换成硫或木炭。它们燃烧会生成气体，若这些气体留在瓶内，就会影响测量。',
    correct_boolean: true,
    misconception_hint: '看一看反应后有没有新生成的气体留在瓶里。',
    solving_tip:
      '比较三种物质燃烧后留下的东西，看看有没有新的气体留在瓶里。',
    explanation:
      '①红磷燃烧消耗氧气，生成固体。瓶子冷却后，里面的气压降低，外面的空气把水压进瓶里。②硫燃烧生成二氧化硫，木炭充分燃烧生成二氧化碳，都是气体。③新生成的气体如果留在瓶里，就会使进水量偏少，不能直接替换红磷。所以判断为对。',
    pitfall_summary:
      '只看硫和木炭也能消耗氧气，就容易误选。还要看它们生成的气体会不会留在瓶里。',
    core_understanding:
      '用进水量估计消耗的氧气体积，前提是减少的气体没有被其他气体补上。',
    extension_tip:
      '能直接用课本实验里的细铁丝代替红磷吗？（答：不能，这种细铁丝在空气中加热只会红热，不能持续燃烧。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '九上P31、P39：红磷燃烧生成固体，硫和木炭燃烧生成的气体若留在瓶内，会影响进水量。',
    },
    verify: V,
  },
  {
    id: 'q.chem.air-oxygen-properties.5',
    topic_id: 'chem.air-oxygen-properties',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '下列关于化合反应、氧化反应和缓慢氧化的说法，哪些正确？（多选）',
    options: [
      {
        key: 'A',
        label: '按课本的文字表达式，红磷、硫、碳和铁分别在氧气中燃烧，都属于化合反应，也都属于氧化反应',
      },
      {
        key: 'B',
        label: '石蜡在氧气中燃烧生成水和二氧化碳，该反应属于氧化反应，但不属于化合反应',
      },
      {
        key: 'C',
        label: '凡是有氧气参加的氧化反应，都一定属于“由多种物质生成一种物质”的化合反应',
        misconception: '看到木炭、硫和铁丝的例子都符合，就以为所有氧化反应都只生成一种物质。',
      },
      {
        key: 'D',
        label: '细胞的呼吸作用、食物的腐烂、醋的酿造和农家肥的腐熟，都包含缓慢氧化',
      },
    ],
    correct_options: ['A', 'B', 'D'],
    misconception_hint: '化合反应要看生成了几种物质，氧化反应可以看是否有氧气参加。',
    solving_tip:
      '分别问两个问题：有没有氧气参加反应？反应后只生成了一种物质吗？',
    explanation:
      '①A中四种物质分别与氧气反应，各只生成一种物质，既是氧化反应又是化合反应。②B中石蜡燃烧有氧气参加，却生成了水和二氧化碳两种物质。这也说明C说的“一定”不对。③D中的氧化过程很慢，不像燃烧那样明显，属于缓慢氧化。所以选A、B、D。',
    pitfall_summary:
      '看到氧气就选化合反应，容易漏掉石蜡燃烧这个例子。还要数一数生成了几种物质。',
    core_understanding:
      '多种物质反应只生成一种物质叫化合反应，物质与氧气的反应属于氧化反应，两者可以重合。',
    extension_tip:
      '硫与氧气反应只生成二氧化硫，属于哪类反应？（答：既是化合反应，也是氧化反应。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据课本第二单元课题2（P41）化合反应定义、氧化反应交叉关系及缓慢氧化典型实例核验，A、B、D正确',
    },
    verify: V,
  },
  {
    id: 'q.chem.air-oxygen-properties.6',
    topic_id: 'chem.air-oxygen-properties',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '200 mL的集气瓶里有50 mL水，瓶口密封，接一支装有40 mL空气的注射器。先夹紧连接管，在瓶内用电热丝点燃足量红磷。熄灭并冷却到室温后松开夹子，活塞可自由移动。按瓶内氧气占空气体积的五分之一且全部耗尽计算。忽略固体和导管所占体积，活塞最后停在多少毫升刻度处？',
    correct_value: '10',
    unit: 'mL',
    input_hint: '输入最终活塞对准的刻度纯整数（无需输入单位 mL）',
    solving_tip:
      '圈出“先夹紧连接管”。红磷燃烧时，注射器里的空气能进瓶吗？',
    explanation:
      '①先扣除瓶里水的体积，瓶内有空气200－50＝150（mL）。连接管夹紧，注射器里的空气不参与反应。②瓶内氧气占五分之一，消耗的氧气体积为150÷5＝30（mL）。③冷却后松开夹子，外面的气压推动活塞，注射器内气体体积减少30 mL。最后读数为40－30＝10（mL），填10。',
    pitfall_summary:
      '30 mL是活塞移动前后读数的差，不是最后的刻度。要用起始读数减去它。',
    core_understanding:
      '反应时夹子把两边的空气隔开了，所以算消耗的氧气时只用瓶内的空气体积。',
    extension_tip:
      '如果注射器起初装有45 mL空气，其余条件不变呢？（答：仍减少30 mL，最后读数是15 mL。）',
    math_check: {
      kind: 'rational_eval',
      expression: '40 - (200 - 50) / 5',
      expected: '10',
    },
    verify: V,
  },
  {
    id: 'q.chem.air-oxygen-properties.7',
    topic_id: 'chem.air-oxygen-properties',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '按课本探究空气中氧气含量的方法，把用红磷测量的四步操作排好顺序。',
    items: [
      {
        id: 's1',
        label: '观察到红磷继续燃烧并产生大量白烟，待红磷熄灭后静置至集气瓶完全冷却至室温',
      },
      {
        id: 's2',
        label: '检查装置气密性，在集气瓶内加少量水并将水面上方空间分为5等份，用弹簧夹夹紧乳胶管',
      },
      {
        id: 's3',
        label: '打开弹簧夹，观察水沿导管进入集气瓶，按标记读出进水量占原来空气体积的几分之几',
      },
      {
        id: 's4',
        label: '在燃烧匙内放入足量红磷，用酒精灯点燃后迅速伸入集气瓶内并立即塞紧橡胶塞',
      },
    ],
    correct_order: ['s2', 's4', 's1', 's3'],
    misconception_hint: '红磷熄灭后，先看看瓶子是不是已经冷却到室温。',
    solving_tip:
      '想想哪一步要先防止气体跑掉，哪一步必须等瓶子不再发热才能做。',
    explanation:
      '①先检查装置是否漏气，给瓶内水面上方的空间做标记，再夹紧乳胶管。②点燃足量红磷，立刻伸入瓶内并塞紧。红磷燃烧产生白烟，熄灭后还要等瓶子冷却。③等到室温再打开夹子看进水量。所以依次是准备装置、点燃并塞紧、等待冷却、打开夹子读数。',
    pitfall_summary:
      '红磷熄灭不等于瓶子已经冷却。气体还热时就看进水量，读到的数可能偏小。',
    core_understanding:
      '让反应前后的温度相同，才能减少气体受热膨胀对测量结果的影响。',
    extension_tip:
      '为什么要把水面上方而不是整只瓶子分成五等份？（答：只有水面上方原来装的是空气。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据课本第二单元课题1图2-4（P31）测定空气里氧气的含量标准操作流程核验：s2→s4→s1→s3',
    },
    verify: V,
  },
  {
    id: 'q.chem.air-oxygen-properties.8',
    topic_id: 'chem.air-oxygen-properties',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '把两项燃烧实验和两种气体的用途分别与合适的说明配对。有一项多余。',
    left_items: [
      { id: 'l1', label: '硫在盛有氧气的集气瓶中燃烧（瓶底预先留少量水）' },
      { id: 'l2', label: '螺旋状细铁丝在氧气中燃烧（瓶底预先铺一层细沙）' },
      { id: 'l3', label: '将稀有气体充入灯管中制成五光十色的霓虹灯电光源' },
      { id: 'l4', label: '向食品包装袋里充入氮气，帮助食品保鲜' },
    ],
    right_options: [
      { id: 'r4', label: '气体在常温下不易与食品反应，还能减少食品与氧气接触' },
      { id: 'r1', label: '发出明亮蓝紫色火焰，瓶底水用于吸收有刺激性气味的污染气体' },
      { id: 'r5', label: '利用气体具有可燃性燃烧放热为工业焊接提供高温热源' },
      { id: 'r3', label: '利用气体在通电时能发出不同颜色的光这一物理性质' },
      { id: 'r2', label: '剧烈燃烧、火星四射并生成黑色固体，瓶底细沙防高温熔融物炸裂瓶底' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r1' },
      { left_id: 'l2', right_id: 'r2' },
      { left_id: 'l3', right_id: 'r3' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint: '想想灯管发光时有没有生成新物质，食品保鲜又为什么要减少接触氧气。',
    solving_tip:
      '先比较两次燃烧实验中瓶底有什么，再想灯管发光和食品保鲜各需要什么性质。',
    explanation:
      '①硫在氧气里燃烧发出蓝紫色火焰，水能吸收部分二氧化硫。铁丝燃烧时火星四射，细沙用来保护瓶底。②稀有气体通电能发出不同颜色的光。氮气不易与食品反应，还能减少食品与氧气接触。③所以依次配吸收气体、保护瓶底、通电发光和不易反应。没有一项用气体作燃料。',
    pitfall_summary:
      '别看两个瓶底都能放水就以为作用相同。要看防的是气体逸出，还是热液滴落到玻璃上。',
    core_understanding:
      '物质的性质决定它能用来做什么，例如氮气不容易发生反应，适合用来保护食品。',
    extension_tip:
      '稀有气体通电发光体现了什么性质？（答：没有生成新物质，体现的是物理性质。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据课本P33-35氮气与稀有气体性质用途及P39-40硫、铁丝在氧气中燃烧现象与瓶底措施判断',
    },
    verify: V,
  },
  {
    id: 'q.chem.air-oxygen-properties.9',
    topic_id: 'chem.air-oxygen-properties',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '下面是细铁丝在氧气中燃烧的实验记录。哪一步最先出错？选出能改正这一步的做法。',
    steps: [
      {
        id: 's1',
        label: '步骤一：取一根细铁丝用砂纸打磨除去表面铁锈与污物至光亮，将其盘成螺旋状并在下端系一根火柴',
      },
      {
        id: 's2',
        label: '步骤二：先在集气瓶底留少量水，再收集满氧气，防止炽热的液滴落下使瓶底炸裂',
      },
      {
        id: 's3',
        label: '步骤三：在空气中点燃火柴后，趁火柴火焰最旺时立即连同铁丝快速插到集气瓶底部引燃铁丝',
      },
      {
        id: 's4',
        label: '步骤四：若引燃成功，可观察到细铁丝剧烈燃烧、火星四射，放出大量的热，冷却后瓶底留下黑色固体',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label: '去掉下端火柴，改将细铁丝在酒精灯上烧至红热后伸入盛有普通空气的集气瓶中即可剧烈燃烧',
        misconception: '觉得铁丝已经烧红，空气里的氧气就足够让它剧烈燃烧。',
      },
      {
        key: 'B',
        label: '点燃火柴后应待火柴快燃尽时，再将铁丝由集气瓶口向下缓慢伸入盛满氧气的集气瓶中',
      },
      {
        key: 'C',
        label: '步骤二不留水，以免把火浇灭。仍趁火柴烧得最旺时迅速插到瓶底',
        misconception: '担心水会把火浇灭，就忘了水是用来保护瓶底的。',
      },
      {
        key: 'D',
        label: '仍趁火柴烧得最旺时插到瓶底，把第四步的现象改成“生成黑色的四氧化三铁固体”',
        misconception: '以为只要把产物名称写清楚就对了，没检查伸入铁丝的时间。',
      },
    ],
    correct_option: 'B',
    misconception_hint: '火柴也要消耗氧气。怎样既能引燃铁丝，又能少消耗瓶里的氧气？',
    solving_tip:
      '先看铁丝和瓶底是否准备好，再看火柴烧到什么时候才把铁丝伸进瓶里。',
    explanation:
      '①第一步把光亮的细铁丝盘成螺旋并系上火柴，第二步在瓶底留水保护玻璃，都正确。②第三步最先出错，火柴烧得正旺就伸进去会多消耗氧气。A换成空气不能让铁丝剧烈燃烧，C去掉水又失去了保护。③D没改时机，还把结论写成了现象。应等火柴快燃尽时再伸入氧气中，所以选第三步、B。',
    pitfall_summary:
      '担心火柴快灭时引不着铁丝，就把它过早伸进瓶里，反而让火柴多消耗了氧气。',
    core_understanding:
      '火柴用来引燃细铁丝，等它快燃尽时再伸入瓶内，能把更多氧气留给铁丝。',
    extension_tip:
      '如果等到火柴熄灭、铁丝也凉了再伸进去呢？（答：铁丝可能点不着，因为没有足够的热量。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据课本P40【实验2-4】标准操作“点燃火柴，待火柴快燃尽时，插入盛有氧气的集气瓶中”核验，s3最早出错',
    },
    verify: V,
  },
  {
    id: 'q.chem.air-oxygen-properties.10',
    topic_id: 'chem.air-oxygen-properties',
    role: 'practice',
    question_type: 'choice',
    prompt: '小雨要介绍氧气的物理性质，也就是不用发生化学变化就能表现出来的特点。下面哪句话可以写进介绍里？',
    options: [
      { key: 'A', label: '通常状况下，氧气是淡蓝色的气体', misconception: '记住了液态氧的颜色，以为气态氧也是这个颜色。' },
      { key: 'B', label: '室温下，氧气不易溶于水，但水里能溶有少量氧气' },
      { key: 'C', label: '标准状况下，同体积的氧气比空气轻得多', misconception: '觉得氧气是气体，就会比周围的空气轻。' },
      { key: 'D', label: '氧气变成液体后是无色的', misconception: '以为气态氧没有颜色，冷却成液体也不会有颜色。' },
    ],
    correct_option: 'B',
    solving_tip: '先分清说的是气态氧还是液态氧，再想“不易溶”是不是一点也不溶。',
    explanation: '①通常状况下氧气是无色气体，液态氧才是淡蓝色，所以A和D把颜色说反了。②标准状况下，同体积的氧气比空气略重，也就是密度略大，C不对。③室温下，1 L水只能溶解约30 mL氧气。能溶一些，但溶得不多，所以选B。',
    pitfall_summary: '别把“不易溶”读成“不溶”。鱼能从水中获得氧气，就是因为水里溶有少量氧气。',
    core_understanding: '说物质的颜色要看它处于什么状态，说它在水里能溶多少还要注意温度等条件。',
    extension_tip: '液态氧继续冷却变成固态氧后是什么颜色？（答：固态氧也是淡蓝色的。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '九上P38、P41：氧气通常无色，标准状况下密度比空气略大，不易溶于水，液氧呈淡蓝色。',
    },
    verify: V,
  },
  {
    id: 'q.chem.air-oxygen-properties.11',
    topic_id: 'chem.air-oxygen-properties',
    role: 'practice',
    question_type: 'true_false',
    prompt: '判断正误：老师把一根没有明火、还带有火星的木条伸进盛满氧气的集气瓶里，木条能重新燃烧起来。',
    correct_boolean: true,
    misconception_hint: '没有明火不等于已经冷透。留意木条上还有火星。',
    solving_tip: '先看木条上有没有火星，再比较瓶里和普通空气里哪边氧气更多。',
    explanation: '①木条虽然没有明火，但还有火星，说明局部温度仍然很高。②集气瓶里充满氧气，比普通空气里氧气的比例高，能让木条烧得更旺。③木条重新燃烧起来，课本把这个现象叫作复燃。题目描述的现象正确，所以判断为对。',
    pitfall_summary: '不要把带火星的木条看成冷木条。氧气能帮助燃烧，却不能让冷木条自己点着。',
    core_understanding: '带火星的木条在氧气里能复燃，说明氧气能支持燃烧，真正燃烧的是木条。',
    extension_tip: '如果换成已经冷透、没有火星的木条呢？（答：只把它放进氧气里，不会自己燃烧起来。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '九上P38实验2-1：带有火星的木条在氧气中能够复燃，说明氧气能支持燃烧。',
    },
    verify: V,
  },
  {
    id: 'q.chem.air-oxygen-properties.12',
    topic_id: 'chem.air-oxygen-properties',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '空气质量指数是根据几种污染物的浓度算出的数。请按课本的空气质量分级标准，把三天的指数和相应的空气质量类别配对。',
    left_items: [
      { id: 'l1', label: '星期一：50' },
      { id: 'l2', label: '星期二：100' },
      { id: 'l3', label: '星期三：101' },
    ],
    right_options: [
      { id: 'r3', label: '轻度污染' },
      { id: 'r1', label: '优' },
      { id: 'r2', label: '良' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r1' },
      { left_id: 'l2', right_id: 'r2' },
      { left_id: 'l3', right_id: 'r3' },
    ],
    misconception_hint: '注意两档之间从哪个数开始变级，特别是100和101。',
    solving_tip: '先把三天的数从小到大读一遍，再看50和100各是哪一档的最后一个数。',
    explanation: '①指数在0～50时，空气质量为优。星期一正好是50，还在这一档。②指数在51～100时为良，所以星期二的100仍然是良。③从101到150才是轻度污染。星期三是101，因此三天依次对应优、良、轻度污染。',
    pitfall_summary: '看到100容易以为已经是轻度污染。100仍属于良，到了101才换到下一档。',
    core_understanding: '空气质量指数越大，空气污染越严重。读日报时要看指数落在哪一段，才能确定类别。',
    extension_tip: '如果星期四的指数是51，空气质量还是优吗？（答：不是，51已经属于良。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '九上P36表2-1空气质量分级标准：指数0～50为优，51～100为良，101～150为轻度污染。',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'chem-u1-u2-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
