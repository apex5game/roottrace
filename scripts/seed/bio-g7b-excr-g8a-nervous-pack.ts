import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'confirmed',
  reviewer: 'RootTrace 课程扩充教研组（逐题确认）',
  date: '2026-12-10',
};

const TOPICS: Topic[] = [
  {
    id: 'bio.human-excretion-urinary',
    subject: 'biology',
    name: '人体内废物的排出（泌尿系统与尿的形成）',
    grade: 7,
    stage: '初中',
    module: 'bio_human_health',
    standard:
      '义务教育生物学课程标准（2022年版）主题五“人体生理与健康”：描述泌尿系统的构成和功能，初步形成结构与功能相适应的观念；学会根据尿常规化验的主要结果初步判断身体的健康状况',
    curriculum_ref:
      '《义务教育生物学课程标准（2022年版）》第五主题“人体生理与健康”（人教版（2024）七年级下册第四单元第五章《人体内废物的排出》P124–134）',
    mastery:
      '能准确区分排泄的三条途径与排遗，说明泌尿系统四器官及肾单位三部分的结构功能，掌握肾小球滤过与肾小管重吸收两大步骤，并能根据血浆、原尿、尿液成分表鉴别样品及定位肾小球或肾小管病变',
    study_guide: {
      concept_plain: '呼气、出汗和排尿都能帮身体排出废物。人体排出尿素、二氧化碳以及多余的水和无机盐等，叫排泄。肾脏形成尿液时，先从血液里滤出一部分物质，再把身体需要的许多物质收回来。',
      core_rules: [
        '呼气能排出二氧化碳和水，汗液和尿液都能带走水、无机盐和尿素。排便排出的是食物残渣，不算排泄。',
        '肾单位是肾脏里形成尿液的基本单位。它包括一团毛细血管叫肾小球、包住它的肾小囊和连接小囊的肾小管。',
        '肾小球和肾小囊内壁起滤过作用，像筛子一样留下血细胞和大分子蛋白质。滤进囊里的液体叫原尿。',
        '肾小管把原尿里全部的葡萄糖、大部分水和部分无机盐收回血液，这叫重吸收。剩下的液体就是尿液。',
      ],
      steps: [
        '找出血液的去向。血液从入球小动脉流进肾小球，再从出球小动脉流出。',
        '比较等量的血浆和原尿。血浆是血液中的液体部分，所含蛋白质比原尿多得多。',
        '比较健康人的原尿和尿液。原尿里有葡萄糖，尿液里通常检测不到葡萄糖。',
        '顺着尿液往下找。尿液经输尿管到膀胱暂存，再经尿道排出。',
      ],
      pitfall: '不要把肾小管当成输尿管。肾小管在肾脏里，能收回有用的物质。输尿管在肾脏和膀胱之间，负责运送尿液。',
      parent_tip: '问“肾脏一直在形成尿液，我们为什么不用一直上厕所？”请孩子在图上顺着输尿管找到膀胱。膀胱能暂时储存尿液，积到一定量后再排出。',
      worked_example: {
        problem: '小宁画了一张图，把进入肾小球的一个葡萄糖分子画到了肾小囊里，接着又画到了尿道里。按健康人的正常情况，前半段和后半段分别该怎么画？',
        walkthrough: [
          '第一步：看葡萄糖能不能进入肾小囊。葡萄糖分子小，能随水一起滤进囊里，成为原尿的一部分。',
          '第二步：沿着原尿往下看。原尿流进肾小管后，其中的葡萄糖会被肾小管重新吸收。',
          '第三步：找出葡萄糖回到哪里。肾小管周围有许多毛细血管，葡萄糖会回到这些血管里的血液中。',
        ],
        answer: '前半段可以保留。后半段应画成葡萄糖从肾小管回到周围毛细血管的血液中。',
      },
      mistake_contrast: {
        wrong: '血液流过肾小球后，就变成了静脉血。',
        correct: '出球小动脉里流的仍是含氧较多的动脉血。',
        analysis: '肾小球的主要工作是滤过，血液在这里没有失去很多氧。接下来血液还会流过肾小管周围的毛细血管，给肾脏细胞供氧。',
      },
      quick_checks: [
        { question: '原尿里有尿素吗？', answer: '有。尿素能从血浆滤入肾小囊，后来又随尿液排出。' },
        { question: '正常情况下，红细胞能进入原尿吗？', answer: '不能。红细胞比较大，通常会留在血管里。' },
      ],
    },
    verify: V,
  },
  {
    id: 'bio.sensory-nervous-movement',
    subject: 'biology',
    name: '眼耳感知、神经调节与运动系统配合',
    grade: 8,
    stage: '初中',
    module: 'bio_human_health',
    standard:
      '义务教育生物学课程标准（2022年版）主题五“人体生理与健康”：描述眼和耳的结构与功能，阐明视觉和听觉的形成过程及近视预防；描述神经系统的构成与反射弧功能；说明骨、关节和肌肉协调配合产生运动',
    curriculum_ref:
      '《义务教育生物学课程标准（2022年版）》第五主题“人体生理与健康”（人教版（2024）八年级上册第四单元（二）第六章《人体生命活动的调节》第1～3节《人体对外界环境的感知》《神经调节》《神经系统支配下的运动》P1–26）',
    mastery:
      '掌握眼球与耳的结构、感受器位置、视觉与听觉形成路径及近视凹透镜矫正原理；掌握脑的三部分功能、神经元结构、反射弧五环节损伤判定及条件与非条件反射区分；能说明关节结构、骨骼肌附着规则与屈伸肘肌肉配合机制',
    study_guide: {
      concept_plain: '看见球飞来，伸手去接，眼睛、神经和肌肉都要参与。眼睛接收光的刺激，大脑让我们看见球。神经系统还会指挥肌肉收缩，拉动骨，手臂就动起来了。',
      core_rules: [
        '视网膜是眼球里能感光的一层薄膜。物像落在视网膜上，视觉却是在大脑皮层形成的。',
        '耳里的鼓膜随声波振动，听小骨把振动传到内耳。耳蜗里的感觉细胞受到刺激后产生神经冲动，也就是沿神经传递的信号。',
        '人体通过神经系统对刺激作出有规律的反应，叫反射。碰到烫的东西马上缩手是生来就有的反射。',
        '骨骼肌是能牵动骨的肌肉。它收缩时拉动骨绕关节转动，另一组肌肉要配合。',
      ],
      steps: [
        '找出刺激来自哪里。光刺激眼睛里的感光细胞，声音引起的振动刺激耳蜗里的感觉细胞。',
        '顺着信号找去向。传入神经把信号送到脑或脊髓里的神经中枢，也就是处理信息的地方。',
        '看指令传给了谁。传出神经把指令送到肌肉等处，引起相应的动作。',
        '判断反应要不要学习。生来就有的叫非条件反射，通过学习形成的叫条件反射。',
      ],
      pitfall: '别把眼睛成像当成看见了，也别把鼓膜振动当成听见了。眼和耳收到刺激后，还要把信号传到大脑皮层，才会形成相应的感觉。',
      parent_tip: '慢慢弯起手臂，用另一只手摸摸上臂前侧。问“哪里变紧了？前臂绕着哪里转？”上臂前侧的肌肉收缩，拉着前臂绕肘关节转动。',
      worked_example: {
        problem: '乒乓球运动员盯着由远飞近的球，屈肘挥拍。眼内的晶状体怎样调节？哪两块肌肉配合屈肘？熟练接球是哪类反射？谁帮助维持平衡？',
        walkthrough: [
          '第一步：看球从哪里飞来。球越来越近，眼内能改变弯曲程度的晶状体变得更凸。大脑皮层接到眼睛传来的信号，形成视觉。',
          '第二步：看屈肘动作。上臂前侧的肱二头肌收缩，后侧的肱三头肌舒张，前臂就能弯回来。',
          '第三步：想想熟练接球是不是生来就会。这要反复练习，属于条件反射。小脑帮助协调动作，维持身体平衡。',
        ],
        answer: '晶状体曲度变大。肱二头肌收缩，肱三头肌舒张。熟练接球属于条件反射，小脑帮助维持平衡。',
      },
      mistake_contrast: {
        wrong: '胳膊伸直时，肱二头肌把前臂推开。',
        correct: '主动伸肘时，肱三头肌收缩，肱二头肌舒张。',
        analysis: '肌肉收缩只能拉动骨，不能把骨推回去。要往相反方向运动，就需要另一组肌肉来拉。',
      },
      quick_checks: [
        { question: '从亮处进暗处，瞳孔怎么变？', answer: '瞳孔是虹膜中央的小孔。到了暗处它会变大，让更多光线进入眼内。' },
        { question: '缩手反射要等大脑先感觉到痛吗？', answer: '不用。脊髓就能先发出缩手的指令，痛觉在大脑皮层形成。' },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  {
    from: 'bio.human-respiration-circulation',
    to: 'bio.human-excretion-urinary',
    strength: 'soft',
    reason:
      '理解血液经入球小动脉流入肾小球滤过、再经出球小动脉流过肾小管周围毛细血管完成重吸收与氧气消耗（动脉血变静脉血），必须先掌握毛细血管物质交换与体循环规律',
    verify: V,
  },
  {
    from: 'bio.cell-division-hierarchy',
    to: 'bio.sensory-nervous-movement',
    strength: 'soft',
    reason:
      '理解神经元作为神经组织基本单位，以及一块完整的骨骼肌包含肌腹（肌肉组织）、肌腱（结缔组织）、神经和血管故属于“器官”，依赖组织与器官层次概念',
    verify: V,
  },
  {
    from: 'bio.human-respiration-circulation',
    to: 'bio.sensory-nervous-movement',
    strength: 'soft',
    reason:
      '骨骼肌收缩牵拉骨绕关节完成运动不仅受神经系统支配，还需要消化、呼吸、循环系统协调配合向肌细胞供应营养物质与氧气',
    verify: V,
  },
];

const QUESTIONS: Question[] = [
  // ==================== Topic 1: bio.human-excretion-urinary ====================
  {
    id: 'q.bio.human-excretion-urinary.1',
    topic_id: 'bio.human-excretion-urinary',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '人体在生命活动过程中需要不断排出代谢废物以维持内环境稳定。下列关于排泄途径、泌尿系统组成及功能的叙述，完全正确的是（  ）',
    options: [
      {
        key: 'A',
        label: '呼气、排汗、排尿和排便（排出食物残渣）都属于人体排泄的主要途径',
        misconception: '看到东西从身体里排出来，就觉得都可以叫排泄。',
      },
      {
        key: 'B',
        label: '泌尿系统由肾脏、输尿管、膀胱和尿道组成，其中肾脏是形成尿液的器官',
      },
      {
        key: 'C',
        label: '膀胱是形成并贮存尿液的器官，因此尿液的形成和排出都是间歇进行的',
        misconception: '因为憋尿时能感觉到膀胱变满，就以为膀胱也能造尿。',
      },
      {
        key: 'D',
        label: '皮肤汗腺排出的汗液中只含有水分和无机盐，完全不含尿素等代谢废物',
        misconception: '发现汗干后衣服上有盐渍，就以为汗里只有盐和水。',
      },
    ],
    correct_option: 'B',
    solving_tip: '先把形成尿液、输送尿液、贮存尿液和排出尿液分给四个器官。',
    explanation: '①呼气、排汗和排尿都能排出身体产生的废物。排便排出食物残渣，A把它也算进去了。②肾脏不断形成尿液，输尿管把尿液送到膀胱暂存，再由尿道排出。膀胱不形成尿液，C不对。③汗液除了水和无机盐，还有少量尿素，D不对。四个器官和肾脏作用都说对的是B。',
    pitfall_summary: '别把能存尿的地方当成造尿的地方。先有肾脏形成尿液，才有膀胱贮存尿液。',
    core_understanding: '尿液的形成是连续的，膀胱能暂时贮存尿液，所以人可以隔一段时间排一次尿。',
    extension_tip: '输尿管和尿道哪一条直接通向体外？（答：尿道。输尿管连接肾脏和膀胱。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据人教版七下第五章排泄三途径定义及泌尿系统四器官功能核验，B项唯一正确',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-excretion-urinary.2',
    topic_id: 'bio.human-excretion-urinary',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '当肾小囊中的原尿流经肾单位的______时，其中全部的葡萄糖、大部分的水和部分无机盐会被重新吸收回包绕在其外面的毛细血管中，剩下的液体形成尿液。',
    accepted_answers: ['肾小管'],
    placeholder: '填写肾单位的一个结构名称（3个字）',
    misconception_hint: '这时原尿已经形成，要找的是它接下来经过的结构。',
    solving_tip: '先找原尿离开肾小囊后流到哪里，再看哪一段能把葡萄糖收回去。',
    explanation: '①肾小球和肾小囊内壁把血浆里的一部分水和小分子滤进囊里，这时形成的是原尿。②原尿接着流入肾小管。肾小管把全部葡萄糖、大部分水和部分无机盐收回到周围的毛细血管里。③题目问的是完成这种重吸收的结构，所以填“肾小管”。',
    pitfall_summary: '不要填输尿管。输尿管只是运送尿液，题目要找肾单位里面的结构。',
    core_understanding: '重吸收就是把已经进入原尿的有用物质重新收回血液，主要由肾小管完成。',
    extension_tip: '肾小管会把原尿里的水全部收回吗？（答：不会，只收回大部分水，尿液里还有水。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据课本尿的形成第二步“肾小管的重吸收作用”定义核验，唯一标准术语为肾小管',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-excretion-urinary.3',
    topic_id: 'bio.human-excretion-urinary',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '某患者因身体浮肿就医，尿常规化验报告显示其尿液中含有较多的红细胞和大分子蛋白质，而葡萄糖含量为 $0$。据此推断，该患者肾单位中最可能发生病变的结构是（  ）',
    options: [
      {
        key: 'A',
        label: '肾小管的重吸收功能减弱',
        misconception: '以为肾小管平时也要把红细胞从原尿里收回来。',
      },
      {
        key: 'B',
        label: '输尿管管壁黏膜输送尿液受阻',
        misconception: '觉得尿路不通就会让血液里的大分子通过肾小球。',
      },
      {
        key: 'C',
        label: '膀胱暂时贮存尿液的容量减小',
        misconception: '以为膀胱装不下尿，红细胞就会从血管里漏进来。',
      },
      {
        key: 'D',
        label: '肾小球发生炎症导致通透性异常增大',
      },
    ],
    correct_option: 'D',
    solving_tip: '先圈出红细胞和大分子蛋白质，想想它们通常在哪一步被挡住。',
    explanation: '①正常情况下，红细胞和大分子蛋白质很难通过肾小球和肾小囊内壁，通常留在血液里。②如果这里受损，原来过不去的成分就可能进入原尿。A说的重吸收减弱不能解释红细胞是怎么进去的。③B影响尿液输送，C影响贮存，都不能解释这两种成分一起出现。最可能的是D。',
    pitfall_summary: '别只看尿里没有葡萄糖。这里最值得注意的是本该留在血液里的大分子和细胞。',
    core_understanding: '肾小球和肾小囊内壁起滤过作用，受损时可能让本应留在血液里的成分漏过去。',
    extension_tip: '单凭一次尿检就能确定病因吗？（答：不能，这些变化只是线索，还需要医生进一步检查。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据课本血尿与蛋白尿病理分析核验：血细胞和大分子蛋白质漏出定位为肾小球通透性增大',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-excretion-urinary.4',
    topic_id: 'bio.human-excretion-urinary',
    role: 'practice',
    question_type: 'true_false',
    prompt: '判断正误：人体呼出二氧化碳、出汗、排尿，以及从肛门排出食物残渣（排便），这四种方式都属于排泄。',
    correct_boolean: false,
    misconception_hint: '比较呼出的二氧化碳和排出的食物残渣，它们的来源一样吗？',
    solving_tip: '先看排出去的是什么，特别留意食物残渣有没有被人体吸收。',
    explanation: '①细胞活动会产生二氧化碳和尿素。身体排出这些废物以及多余的水和无机盐，叫排泄。②呼气能排出二氧化碳，排汗和排尿都能排出水、无机盐和尿素，这三种都算排泄。③食物残渣没有被消化吸收，排出它们叫排遗，不属于排泄。所以判断为错。',
    pitfall_summary: '不能只看是不是排到体外。先分清排出的是食物残渣还是身体产生的废物。',
    core_understanding: '排泄和排遗的区别在于排出物的来源，没被吸收的食物残渣经排遗离开身体。',
    extension_tip: '冬天呼气在玻璃上留下小水珠，说明什么？（答：呼气除了排出二氧化碳，还会带走一些水。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据人教版七下第五章排泄与排遗概念辨析核验，排便属于排遗而非排泄，命题为假',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-excretion-urinary.5',
    topic_id: 'bio.human-excretion-urinary',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '下列关于肾单位的结构特点、血液流动规律及尿液形成量的说法中，正确的有（  ）',
    options: [
      {
        key: 'A',
        label: '与流入肾脏的肾动脉相比，流出肾脏的肾静脉血液中尿素含量明显减少、氧气含量明显增多',
        misconception: '把清除尿素当成给血液补氧，觉得流出肾脏的血含氧更多。',
      },
      {
        key: 'B',
        label: '每个肾脏大约由 $100$ 万个肾单位构成，肾单位由肾小球、肾小囊和肾小管组成',
      },
      {
        key: 'C',
        label: '肾小球是一个毛细血管球，它两端连接的入球小动脉和出球小动脉内流的都是动脉血',
      },
      {
        key: 'D',
        label: '健康成年人一昼夜形成原尿约 $180\\text{ L}$，最终排尿仅约 $1.5\\text{ L}$，主要归功于肾小管的重吸收作用',
      },
    ],
    correct_options: ['B', 'C', 'D'],
    misconception_hint: '别漏看A里关于氧气的后半句话。肾脏本身也需要氧气。',
    solving_tip: '先分清流出肾小球和流出整个肾脏，再比较两处血液里的氧。',
    explanation: '①每个肾脏约有一百万个肾单位，每个都包括肾小球、肾小囊和肾小管，B对。②肾小球两端的小动脉都流动脉血，C对。但肾脏细胞也耗氧，所以肾静脉里的氧会减少，A不对。③每天约180升原尿中大部分水被肾小管收回，尿液只剩约1.5升，D对。选B、C、D。',
    pitfall_summary: '出球小动脉还在肾脏里，不是肾静脉。血还要再给肾脏细胞送氧。',
    core_understanding: '肾脏能从血液中清除部分尿素，自己工作也要用氧，所以流出肾脏的血液里两者都会减少。',
    extension_tip: '肾静脉里的二氧化碳通常比肾动脉多还是少？（答：多，肾脏细胞活动会产生二氧化碳。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据课本肾单位组成、血管血液性质及原尿终尿定量数据核验，B、C、D三项正确',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-excretion-urinary.6',
    topic_id: 'bio.human-excretion-urinary',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '下表为某健康人肾单位相关部位三种液体的化验数据（单位：$\\text{g}/100\\text{ mL}$）：样品甲（蛋白质 $8.0$、葡萄糖 $0.1$、尿素 $0.03$）；样品乙（蛋白质 $0.03$、葡萄糖 $0.1$、尿素 $0.03$）；样品丙（蛋白质 $0$、葡萄糖 $0$、尿素 $1.8$）。请先判断哪种样品是原尿、哪种样品是尿液，再计算该健康人尿液中的尿素浓度是原尿中尿素浓度的多少倍？',
    correct_value: '60',
    unit: '倍',
    input_hint: '输入纯整数（如 50）',
    solving_tip: '先用蛋白质和葡萄糖找出两种液体，再比较同样体积里有多少尿素。',
    explanation: '①甲的蛋白质最多，是血浆。乙只有少量蛋白质，还有葡萄糖，是原尿。丙测不到葡萄糖，尿素浓度高，是尿液。②每100毫升尿液有1.8克尿素，每100毫升原尿有0.03克尿素。③求尿液浓度是原尿的几倍，用1.8÷0.03＝180÷3＝60，所以填60。',
    pitfall_summary: '别把倍数算反。题目问尿液是原尿的几倍，要把尿液的数放在前面。',
    core_understanding: '大量水被肾小管收回后，剩下的液体里尿素浓度升高，并不代表尿素总量增加了。',
    extension_tip: '按表中数据，200毫升尿液里有多少尿素？（答：1.8×2＝3.6克。）',
    math_check: {
      kind: 'rational_eval',
      expression: '180 / 3',
      expected: '60',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-excretion-urinary.7',
    topic_id: 'bio.human-excretion-urinary',
    role: 'practice',
    question_type: 'step_order',
    prompt: '请将人体血液进入肾脏后形成原尿、浓缩为尿液并最终排出体外的四个连续生理阶段按先后顺序排列：',
    items: [
      {
        id: 's1',
        label: '肾小球和肾小囊内壁发挥滤过作用，水、无机盐、葡萄糖和尿素滤入肾小囊形成原尿',
      },
      {
        id: 's2',
        label: '尿液经输尿管输送至膀胱暂时贮存，贮存到一定量后经尿道排出体外',
      },
      {
        id: 's3',
        label: '含代谢废物的动脉血经肾动脉和入球小动脉流入肾小球毛细血管网',
      },
      {
        id: 's4',
        label: '原尿流经肾小管，全部葡萄糖、大部分水和部分无机盐被重吸收回血液，剩余液体形成尿液',
      },
    ],
    correct_order: ['s3', 's1', 's4', 's2'],
    misconception_hint: '先有原尿才谈得上重吸收，先形成尿液才谈得上贮存。',
    solving_tip: '先把血液流到肾小球放在开头，再顺着滤出的液体往下找。',
    explanation: '①血液先经肾动脉的分支和入球小动脉进入肾小球。部分水和小分子通过滤过进入肾小囊，形成原尿。②原尿流过肾小管，有用的物质被重新吸收，余下的液体成为尿液。③尿液再经输尿管到膀胱，最后经尿道排出。所以依次是血液流入、滤过、重吸收、贮存和排出。',
    pitfall_summary: '别把原尿直接送进膀胱。原尿要先流过肾小管，经过重吸收才形成尿液。',
    core_understanding: '尿液的形成要经过滤过和重吸收，输尿管、膀胱和尿道负责接下来的输送、贮存和排出。',
    extension_tip: '肾小球里的血液也会全部进入肾小囊吗？（答：不会，血细胞等沿出球小动脉离开。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据血液入肾→滤过成原尿→重吸收成尿液→输尿管膀胱尿道排出的解剖生理顺序核验唯一',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-excretion-urinary.8',
    topic_id: 'bio.human-excretion-urinary',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将左侧的临床检验现象或生理结构特征，与右侧对应的泌尿系统结构或病理原因一一配对：',
    left_items: [
      { id: 'l1', label: '尿检发现红细胞和大分子蛋白质（血尿、蛋白尿）' },
      { id: 'l2', label: '胰岛素分泌正常，但尿液中持续检出葡萄糖' },
      { id: 'l3', label: '尿的形成连续不断，但排尿却是间歇进行的' },
      { id: 'l4', label: '两端均连接小动脉、内部流动脉血的毛细血管球' },
    ],
    right_options: [
      { id: 'r1', label: '肾小管的重吸收功能发生障碍' },
      { id: 'r2', label: '肾小球（连入球小动脉与出球小动脉）' },
      { id: 'r3', label: '肾小球发生病变，滤过膜通透性异常增大' },
      { id: 'r4', label: '输尿管通过滤过作用将原尿浓缩为终尿' },
      { id: 'r5', label: '膀胱能够暂时贮存一定量的尿液' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r1' },
      { left_id: 'l3', right_id: 'r5' },
      { left_id: 'l4', right_id: 'r2' },
    ],
    misconception_hint: '先判断异常出在滤过还是重吸收，再找对应的结构。',
    solving_tip: '把四条线索分开看：哪些东西漏过去了，哪些没收回来，哪里能存尿，哪里接小动脉？',
    explanation: '①尿中出现红细胞和大分子蛋白质，可能是肾小球滤过出了问题。血糖正常但尿中仍有葡萄糖，要考虑肾小管没能充分收回葡萄糖。②膀胱能存尿，所以排尿有间隔。两端连着小动脉的毛细血管球就是肾小球。③依次配肾小球滤过异常、肾小管重吸收障碍、膀胱贮尿、肾小球。',
    pitfall_summary: '别一看到尿糖就认定肾小管有病。还要看血糖是否过高，题目已说明血糖正常。',
    core_understanding: '肾小球决定哪些成分能滤进原尿，肾小管再从原尿中收回葡萄糖等有用的物质。',
    extension_tip: '输尿管也能把葡萄糖收回血液吗？（答：不能，它负责把已经形成的尿液送到膀胱。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据泌尿系统各器官生理功能及肾小球、肾小管病理定位核验，四组配对唯一无歧义',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-excretion-urinary.9',
    topic_id: 'bio.human-excretion-urinary',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '某同学在复习“血液流经肾单位形成尿液的过程”时写下了以下四步总结，其中有一处出现了科学性错误。请找出最早出错的一步并选出正确的修改方案：',
    steps: [
      {
        id: 's1',
        label: '第一步：肾动脉进入肾脏后逐级分支形成入球小动脉，将含氧丰富且含尿素的动脉血送入肾小球。',
      },
      {
        id: 's2',
        label: '第二步：血液流经肾小球时，除血细胞和大分子蛋白质外，部分水、无机盐、葡萄糖和尿素滤入肾小囊形成原尿。',
      },
      {
        id: 's3',
        label: '第三步：由于肾小球是毛细血管球，血液在此处消耗大量氧气完成气体交换，因此流出肾小球的出球小动脉里流的是静脉血。',
      },
      {
        id: 's4',
        label: '第四步：原尿流经肾小管时，全部葡萄糖、大部分水和部分无机盐被重吸收回肾小管外的毛细血管，剩余液体成为尿液。',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label: '将第一步改为“入球小动脉将含氧较少的静脉血送入肾小球”',
        misconception: '以为血液里有尿素就一定是含氧少的静脉血。',
      },
      {
        key: 'B',
        label: '将第二步改为“大分子蛋白质和葡萄糖一起滤入肾小囊形成原尿”',
        misconception: '以为蛋白质和葡萄糖都能溶在血浆里，就都能滤出去。',
      },
      {
        key: 'C',
        label: '将第三步改为“肾小球主要起滤过作用而不发生显著气体交换，因此出球小动脉里流的仍然是动脉血”',
      },
      {
        key: 'D',
        label: '将第四步改为“原尿流经肾小管时，只有部分葡萄糖和少量水被重吸收回血液”',
        misconception: '觉得尿液里有水又有尿素，葡萄糖应该也只收回一部分。',
      },
    ],
    correct_option: 'C',
    misconception_hint: '注意出球小动脉和肾静脉是两条不同的血管。',
    solving_tip: '先比较两处毛细血管的任务：肾小球在做什么，肾小管周围又在做什么？',
    explanation: '①肾动脉把含氧较多的血送到肾脏。部分水和小分子滤进肾小囊，血细胞等留在血管里，前两步对。②肾小球主要起滤过作用，血液在这里没有失去大量氧。第3步把出球小动脉里的血说成静脉血，错了。③这里流的仍是动脉血。第4步对重吸收的说明也正确，所以改第3步，选C。',
    pitfall_summary: '别见到毛细血管就写动脉血变成静脉血。先看血液在这里有没有失去大量氧。',
    core_understanding: '血液离开肾小球后还会流到肾小管周围，给肾脏细胞送氧，最后经肾静脉流出。',
    extension_tip: '入球和出球小动脉里的血都有红细胞吗？（答：都有，正常情况下红细胞不会滤入肾小囊。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据课本肾单位血液循环特点核验：入球小动脉、肾小球、出球小动脉均流动脉血，s3为唯一错误步骤',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-excretion-urinary.10',
    topic_id: 'bio.human-excretion-urinary',
    role: 'practice',
    question_type: 'choice',
    prompt: '尿素是人体产生的一种废物。下列途径中，能把尿素排出体外的是（  ）',
    options: [
      {
        key: 'A',
        label: '呼气和排尿',
        misconception: '以为所有废物都能从肺排出，其实呼气主要排出二氧化碳和少量水。',
      },
      {
        key: 'B',
        label: '排便和排汗',
        misconception: '把排便当成了排出代谢废物，其实粪便主要是没消化的食物残渣。',
      },
      {
        key: 'C',
        label: '只有排尿',
        misconception: '忘了汗液里也含有少量尿素。',
      },
      {
        key: 'D',
        label: '排尿和排汗',
      },
    ],
    correct_option: 'D',
    solving_tip: '把三条排泄途径和它们排出的物质对一对：呼气排什么？排汗排什么？排尿排什么？',
    explanation:
      '①人体排泄有三条途径。②呼气主要排出二氧化碳和少量水。③皮肤通过出汗，排出部分水、少量无机盐和尿素。④泌尿系统通过排尿，排出大部分水、无机盐和尿素。⑤所以能排出尿素的是排尿和排汗，选D。排便排出的是食物残渣，不属于排泄。',
    pitfall_summary: '容易把排便当成排泄。粪便里主要是没有被消化吸收的食物残渣，它们从没进入过细胞，不是代谢废物。',
    core_understanding: '排泄是把细胞代谢产生的废物排出体外，主要途径是排尿，其次是排汗和呼气。',
    extension_tip: '追问：夏天出汗多时，尿量会怎样变化？（答：会减少，因为较多的水已经随汗液排出了。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '七下第四单元第五章：排泄途径为呼气（二氧化碳和少量水）、排汗（部分水、少量无机盐和尿素）、排尿（大部分水、无机盐和尿素）；排便排出食物残渣不属于排泄',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-excretion-urinary.11',
    topic_id: 'bio.human-excretion-urinary',
    role: 'practice',
    question_type: 'true_false',
    prompt: '判断正误：排尿不仅能排出废物，还能调节体内水和无机盐的平衡，维持组织细胞的正常生理功能。',
    correct_boolean: true,
    solving_tip: '想一想喝水多和喝水少时，尿量有什么不同。这说明排尿还起什么作用？',
    explanation:
      '①排尿能把尿素等废物排出体外。②喝水多时尿量增多，喝水少时尿量减少，说明排尿还能调节体内水和无机盐的含量。③体内水和无机盐保持平衡，组织细胞才能正常工作。④所以说法正确。',
    pitfall_summary: '容易只记得排尿是排废物，忽略了它调节水和无机盐平衡的作用。',
    core_understanding: '人体每天要适量喝水，这样既能排出废物，又能维持体内水和无机盐的平衡。',
    extension_tip: '追问：为什么不能经常憋尿？（答：憋尿会使膀胱过度扩张，影响膀胱和肾脏的健康，应及时排尿。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '七下第四单元第五章：排尿能排出废物，还能调节体内水和无机盐的平衡，维持组织细胞的正常生理功能',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-excretion-urinary.12',
    topic_id: 'bio.human-excretion-urinary',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请把左侧泌尿系统的器官和右侧它的主要功能配对。',
    left_items: [
      { id: 'l1', label: '肾脏' },
      { id: 'l2', label: '输尿管' },
      { id: 'l3', label: '膀胱' },
      { id: 'l4', label: '尿道' },
    ],
    right_options: [
      { id: 'r3', label: '暂时贮存尿液' },
      { id: 'r5', label: '吸收营养物质' },
      { id: 'r1', label: '形成尿液' },
      { id: 'r4', label: '把尿液排出体外' },
      { id: 'r2', label: '把尿液从肾脏输送到膀胱' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r1' },
      { left_id: 'l2', right_id: 'r2' },
      { left_id: 'l3', right_id: 'r3' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint: '泌尿系统的四个器官都和尿液有关，有一项不是泌尿系统的功能。',
    solving_tip: '顺着尿液走的路线想：在哪里形成？经过哪里？存在哪里？从哪里出去？',
    explanation:
      '①肾脏是形成尿液的器官。②输尿管把肾脏形成的尿液输送到膀胱。③膀胱暂时贮存尿液，存到一定量时产生尿意。④尿道把尿液排出体外。⑤“吸收营养物质”是小肠的功能，是干扰项。',
    pitfall_summary: '容易以为膀胱能形成尿液。尿液是在肾脏中形成的，膀胱只负责暂时贮存。',
    core_understanding: '尿液在肾脏中连续不断地形成，因为有膀胱暂时贮存，排尿才是间歇进行的。',
    extension_tip: '追问：尿液排出的路线是什么？（答：肾脏→输尿管→膀胱→尿道→体外。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '七下第四单元第五章：泌尿系统由肾脏（形成尿液）、输尿管（输送尿液）、膀胱（暂时贮存尿液）、尿道（排出尿液）组成',
    },
    verify: V,
  },

  // ==================== Topic 2: bio.sensory-nervous-movement ====================
  {
    id: 'q.bio.sensory-nervous-movement.1',
    topic_id: 'bio.sensory-nervous-movement',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '课间远眺护眼时，某同学先低头看清手腕上的手表，随后抬头望向远处的绿树；傍晚放学从明亮的教室走进较暗的走廊。下列关于这一过程中眼球调节与视觉形成的叙述，正确的是（  ）',
    options: [
      {
        key: 'A',
        label: '低头看近处手表时，睫状体舒张使晶状体曲度变小，物像落在视网膜上并直接产生视觉',
        misconception: '把看近当成看远，还以为物像落到视网膜上就等于看见了。',
      },
      {
        key: 'B',
        label: '从明亮教室走进较暗走廊时，虹膜调节瞳孔由小变大，以减少进入眼内的光线量',
        misconception: '知道暗处瞳孔变大，却以为开口越大进光越少。',
      },
      {
        key: 'C',
        label: '晶状体能通过改变曲度调节眼球的折光能力，视网膜上的感光细胞感受光刺激，最终在大脑皮层特定区域形成视觉',
      },
      {
        key: 'D',
        label: '若长期近距离用眼导致晶状体曲度过大，远处物像会落在视网膜后方形成近视，需配凸透镜矫正',
        misconception: '把近视和远视的成像位置、矫正镜片一起记反了。',
      },
    ],
    correct_option: 'C',
    solving_tip: '把看近看远、调节进光量和形成视觉分成三件事来看。',
    explanation: '①看近处时晶状体变得更凸，视网膜上形成物像，但不在这里形成视觉，A不对。②暗处瞳孔变大是为了多进光，B说反了。近视时远处的物像落在视网膜前方，要用凹透镜矫正，D不对。③晶状体能折射光线，视网膜感受光的刺激，大脑皮层形成视觉，所以选C。',
    pitfall_summary: '别把形成物像和形成视觉混在一起。前者在眼睛里，后者在大脑里。',
    core_understanding: '晶状体改变弯曲程度，帮助眼睛看清远近不同的物体。瞳孔大小决定进光量。',
    extension_tip: '从较暗的走廊走进明亮的教室，瞳孔怎么变？（答：瞳孔缩小，减少进入眼内的光线。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据人教版八上第六章第一节眼球结构、视觉形成与近视矫正原理核验，C项唯一正确',
    },
    verify: V,
  },
  {
    id: 'q.bio.sensory-nervous-movement.2',
    topic_id: 'bio.sensory-nervous-movement',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '青少年若长期近距离看书或使用电子屏幕，容易造成晶状体曲度过大且不易恢复原大小，或眼球前后径过长，使远处物体反射来的光线聚焦在视网膜前方而看不清远处物体。这种近视眼需要佩戴______透镜加以矫正。',
    accepted_answers: ['凹', '凹透镜'],
    placeholder: '填写“凹”或“凸”',
    misconception_hint: '已经会聚得太早，需要先让光线分散一点。',
    solving_tip: '先找远处的物像落在视网膜哪一边，再想光线是不是过早会聚。',
    explanation: '①近视眼看远处时，光线在到达视网膜之前就已经会聚了，所以远处的物体看不清。②要让光线晚一点会聚，可以先让它们稍微分散一些。凹透镜就有这种作用。③戴上合适的凹透镜，远处物体的像就能落在视网膜上。空格填“凹”。',
    pitfall_summary: '不要因为晶状体太凸就选凸透镜。再用凸透镜只会让光线更早会聚。',
    core_understanding: '凹透镜能使光线分散，可以帮助近视眼把远处物体的像从视网膜前方移到视网膜上。',
    extension_tip: '近视眼看远处时，物像是在视网膜后方吗？（答：不是，在视网膜前方。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据八上课本近视成因与矫正规范核验：近视像落视网膜前方，佩戴凹透镜矫正',
    },
    verify: V,
  },
  {
    id: 'q.bio.sensory-nervous-movement.3',
    topic_id: 'bio.sensory-nervous-movement',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '下列关于反射弧五环节、神经损伤表现以及“吃梅、望梅、谈梅”三类唾液分泌反射的分析，完全正确的是（  ）',
    options: [
      {
        key: 'A',
        label: '“吃梅止渴”属于生来就有的非条件反射，而“谈梅止渴”是与人类特有语言中枢有关的条件反射',
      },
      {
        key: 'B',
        label: '反射弧中带有神经节的是传出神经，神经冲动传导方向为“效应器→传出神经→神经中枢→传入神经→感受器”',
        misconception: '觉得指令是从肌肉发出的，就把整个信号传递方向倒了过来。',
      },
      {
        key: 'C',
        label: '若某患者手部缩手反射的传出神经受损，用针刺其指尖时，该患者既不能缩手也感觉不到疼痛',
        misconception: '以为不能缩手就一定感觉不到痛，没分清两条神经的作用。',
      },
      {
        key: 'D',
        label: '小狗经过训练能听懂主人喊口令作揖，说明小狗的大脑皮层也具有对语言文字含义作出反应的语言中枢',
        misconception: '看到小狗听口令做动作，就觉得它也能像人一样理解语言文字。',
      },
    ],
    correct_option: 'A',
    solving_tip: '先想嘴里真的吃到梅子和只听人说起梅子，身体接到的刺激一样吗？',
    explanation: '①酸味直接引起唾液分泌是非条件反射。听懂“酸梅”后分泌唾液要靠学习，属于条件反射。②信号从感受器经传入神经到中枢，再经传出神经到效应器，B说反了。仅传出神经受损仍能感觉痛，C不对。③小狗能把声音和动作联系起来，不代表它有人的语言中枢，D不对。选A。',
    pitfall_summary: '不要看最后都流口水就当成同一种反射。要比较引起反应的刺激和学习经历。',
    core_understanding: '生来就有的反射不用学习，条件反射需要后天形成。对语言文字含义作出反应是人类特有的。',
    extension_tip: '吃过酸梅后，以后只看到酸梅就分泌唾液，属于哪类反射？（答：条件反射。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据八上课本第22页吃梅、望梅、谈梅反射分类及反射弧损伤机理核验，A项唯一正确',
    },
    verify: V,
  },
  {
    id: 'q.bio.sensory-nervous-movement.4',
    topic_id: 'bio.sensory-nervous-movement',
    role: 'practice',
    question_type: 'true_false',
    prompt: '判断正误：一块骨骼肌两端的肌腱要跨过关节，附着在不同的骨上。屈肘端起水杯时，肱二头肌收缩、肱三头肌舒张。在这个动作中，骨起杠杆作用，关节起支点作用，骨骼肌提供动力。',
    correct_boolean: true,
    misconception_hint: '可以比划一下屈肘动作，看看转动的是哪里，支点又在哪里。',
    solving_tip: '先想肌肉两端拉住哪两块骨，再看屈肘时上臂哪一侧在用力。',
    explanation: '①肌腱是骨骼肌两端连接骨的部分。参与屈肘的肌肉跨过肘关节，才能拉动不同的骨。②端杯屈肘时，肱二头肌收缩，肱三头肌舒张，前臂向上转动。③骨像杠杆，关节是转动的支点，肌肉收缩提供拉力。三处都说对了，判断为对。',
    pitfall_summary: '别以为两块肌肉同时使劲才弯得动。屈肘时要看哪一块收缩、哪一块舒张。',
    core_understanding: '骨骼肌收缩能拉动骨绕关节运动，完成相反的动作通常需要不同的肌肉配合。',
    extension_tip: '如果肌肉两端都连在同一块骨上，能拉动前臂屈肘吗？（答：不能，它没有跨过肘关节。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据八上第六章第三节骨骼肌附着原则、屈肘肌肉配合及骨-关节-肌肉力学角色核验，全句为真',
    },
    verify: V,
  },
  {
    id: 'q.bio.sensory-nervous-movement.5',
    topic_id: 'bio.sensory-nervous-movement',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '下列关于科学用耳、神经元结构以及关节与肌肉运动配合的说法中，正确的有（  ）',
    options: [
      {
        key: 'A',
        label: '遇到巨大声响时迅速张口，或闭嘴同时双手堵耳，目的是保持鼓膜内外气压平衡，防止震破鼓膜',
      },
      {
        key: 'B',
        label: '关节头和关节窝表面的关节软骨以及关节腔内的滑液增强了关节的灵活性，关节囊及韧带增强了牢固性',
      },
      {
        key: 'C',
        label: '神经元又叫神经细胞，是神经系统结构和功能的基本单位，由胞体和突起两部分组成',
      },
      {
        key: 'D',
        label: '立正姿势双手自然下垂放松时，上臂的肱二头肌和肱三头肌都处于紧张收缩状态',
        misconception: '把空手自然下垂想成了提重物，以为两块肌肉都要绷紧。',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    misconception_hint: '想想空手放松和提着重物时，上臂用力的程度一样吗？',
    solving_tip: '逐句想想鼓膜两边的气压、关节怎样转动、神经细胞长什么样。',
    explanation: '①按课本的护耳方法，遇到巨大声响时张口，或闭嘴同时堵耳，有助于保护鼓膜，A对。②软骨和滑液减少摩擦，关节囊和韧带使关节牢固，B对。神经元就是神经细胞，由胞体和突起组成，C对。③手臂放松下垂时，两块肌肉都比较放松，并非都紧张收缩，D错。选A、B、C。',
    pitfall_summary: '手臂向下不一定是在用力。先看是自然放松，还是手里提着重物。',
    core_understanding: '关节既要牢固又要灵活，包在外面的关节囊和韧带能加固，光滑的软骨和滑液能减少摩擦。',
    extension_tip: '神经元的细胞核在哪一部分？（答：在胞体里，也就是神经细胞较大的主体部分。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据八上课本护耳原理、关节结构功能、神经元定义及自然下垂肌肉舒张核验，A、B、C正确',
    },
    verify: V,
  },
  {
    id: 'q.bio.sensory-nervous-movement.6',
    topic_id: 'bio.sensory-nervous-movement',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '在课本“测定反应速度”探究实验中，测试者捏住直尺上端，受试者将拇指和食指对准直尺 $0\\text{ cm}$ 刻度线（不接触直尺），一看到直尺下落就立即夹住（该过程属于大脑皮层参与的条件反射）。为减小偶然误差，某同学在专注状态下连续重复测试 $3$ 次，夹住处的刻度值分别为 $14\\text{ cm}$、$16\\text{ cm}$ 和 $18\\text{ cm}$。该同学这组测试的平均刻度值是多少 $\\text{cm}$？',
    correct_value: '16',
    unit: 'cm',
    input_hint: '输入纯整数（如 15）',
    solving_tip: '先看三次读数用的单位是否相同，再看题目要平均值还是最小值。',
    explanation: '①三次夹住直尺时的读数分别是14、16和18厘米，都用厘米作单位，可以直接相加。②三次读数的和是14＋16＋18＝48厘米。要算平均值，就用总和除以测试次数。③48÷3＝16厘米，结果在14和18之间，所以填16。',
    pitfall_summary: '别直接拿最小的14当答案。那是反应最快的一次，不是三次的平均读数。',
    core_understanding: '同样从零刻度开始，夹住时读数越小，反应越快。多测几次取平均值能减小偶然误差的影响。',
    extension_tip: '另一个小组读到12、15、18厘米，平均值是多少？（答：45÷3＝15厘米。）',
    math_check: {
      kind: 'rational_eval',
      expression: '(14 + 16 + 18) / 3',
      expected: '16',
    },
    verify: V,
  },
  {
    id: 'q.bio.sensory-nervous-movement.7',
    topic_id: 'bio.sensory-nervous-movement',
    role: 'practice',
    question_type: 'step_order',
    prompt: '请将外界物体反射的光线进入眼球并最终在人脑中形成清晰视觉的四个步骤按先后顺序排列：',
    items: [
      {
        id: 's1',
        label: '光线落在视网膜上形成倒立、缩小的物像，视网膜上的感光细胞接受刺激产生神经冲动',
      },
      {
        id: 's2',
        label: '外界物体反射来的光线依次穿过无色透明的角膜、房水，并由瞳孔进入眼球内部',
      },
      {
        id: 's3',
        label: '神经冲动沿着视神经传导至大脑皮层的特定区域（视觉中枢），处理后形成视觉',
      },
      {
        id: 's4',
        label: '光线再通过晶状体和玻璃体，晶状体可通过改变曲度帮助光线会聚在视网膜上',
      },
    ],
    correct_order: ['s2', 's4', 's1', 's3'],
    misconception_hint: '看卡片说的是光线还是神经冲动。两者在视网膜这里接上了。',
    solving_tip: '先跟着光线走到视网膜，再跟着神经信号走到大脑皮层。',
    explanation: '①光线先穿过透明的角膜和房水，从瞳孔进入眼球内部。②经过晶状体和玻璃体后，光线会聚，在视网膜上形成物像。感光细胞受到光的刺激，产生神经冲动。③视神经把信号送到大脑皮层，才形成视觉。所以顺序是光线进入、会聚、视网膜成像并产生信号、大脑形成视觉。',
    pitfall_summary: '不要把视神经看成一根导光管。沿着视神经传到大脑的是信号，不是光线。',
    core_understanding: '眼睛先把光的刺激变成神经信号，大脑皮层接收并处理这些信号后形成视觉。',
    extension_tip: '视网膜能成像，但视神经不能传递信号，还能正常看见吗？（答：不能，大脑收不到相应的信号。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据2024新教材八上第六章第一节眼球成像光路（角膜→房水→瞳孔→晶状体→玻璃体→视网膜→视神经→大脑）核验顺序唯一',
    },
    verify: V,
  },
  {
    id: 'q.bio.sensory-nervous-movement.8',
    topic_id: 'bio.sensory-nervous-movement',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将左侧的生命现象或生理功能描述，与右侧对应的神经系统或感觉器官结构一一配对：',
    left_items: [
      { id: 'l1', label: '醉酒者走路东倒西歪、动作不协调、难以维持身体平衡' },
      { id: 'l2', label: '调节心跳、呼吸、血压等人体基本生命活动的“生命中枢”' },
      { id: 'l3', label: '阅读感人至深的文字小说时情不自禁流下眼泪' },
      { id: 'l4', label: '接收听小骨传来的机械振动并产生神经冲动的听觉感受器' },
    ],
    right_options: [
      { id: 'r1', label: '脑干' },
      { id: 'r2', label: '耳蜗（内含对声波敏感的感觉细胞）' },
      { id: 'r3', label: '鼓膜（直接产生听觉并调节身体平衡）' },
      { id: 'r4', label: '小脑（受酒精麻痹导致平衡协调能力下降）' },
      { id: 'r5', label: '大脑皮层（人类特有的语言中枢参与）' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r4' },
      { left_id: 'l2', right_id: 'r1' },
      { left_id: 'l3', right_id: 'r5' },
      { left_id: 'l4', right_id: 'r2' },
    ],
    misconception_hint: '要找的是能产生神经冲动的感觉细胞，不是最先随声波振动的薄膜。',
    solving_tip: '先把身体平衡、心跳呼吸、读懂文字和接收声音这四件事分开。',
    explanation: '①小脑协调运动、维持平衡，受到酒精影响后人可能走不稳。脑干里有调节心跳、呼吸等活动的中枢。②读懂文字需要大脑皮层的语言中枢参与。耳蜗里有感觉细胞，受到振动刺激能产生神经冲动。③所以依次配小脑、脑干、大脑皮层、耳蜗。鼓膜能振动，却不能直接产生听觉。',
    pitfall_summary: '别把鼓膜和耳蜗弄反。鼓膜随声音振动，耳蜗里的感觉细胞才把振动变成信号。',
    core_understanding: '脑的不同部分各有分工。感觉器官接收刺激，感觉最终在大脑皮层形成。',
    extension_tip: '听觉最后在耳蜗里形成吗？（答：不是，信号传到大脑皮层的相应区域才形成听觉。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据八上课本大脑、小脑、脑干功能分工及耳蜗听觉感受器定义核验，四组配对唯一准确',
    },
    verify: V,
  },
  {
    id: 'q.bio.sensory-nervous-movement.9',
    topic_id: 'bio.sensory-nervous-movement',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '某同学在分析“手指不小心被玫瑰刺扎到时的缩手反射与痛觉形成过程”时写下了以下四步推导，其中有一处出现了逻辑与生理事实错误。请找出最早出错的一步并选出正确的修改方案：',
    steps: [
      {
        id: 's1',
        label: '第一步：手指皮肤中的感受器受到玫瑰刺刺激产生神经冲动，经带有神经节的传入神经传向脊髓中的缩手反射神经中枢。',
      },
      {
        id: 's2',
        label: '第二步：脊髓灰质中的神经中枢一方面将指令经传出神经传向手臂相关肌肉（效应器），另一方面通过脊髓白质将神经冲动上行传向大脑皮层。',
      },
      {
        id: 's3',
        label: '第三步：因为缩手动作必须先等大脑皮层产生痛觉后再下达指令才能执行，所以人会先感觉到手指疼痛、随后才把手缩回来。',
      },
      {
        id: 's4',
        label: '第四步：假如有另一位患者仅传出神经受损而其他结构完好，针刺手指时冲动仍能上传到大脑皮层，因此该患者有痛觉但不能完成缩手反射。',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label: '将第一步改为“缩手反射的神经中枢不在脊髓，而直接位于脑干的生命中枢内”',
        misconception: '以为只要是生来就有的反射，都归脑干控制。',
      },
      {
        key: 'B',
        label: '将第三步改为“缩手反射中枢在脊髓、传导路径短，冲动上传至大脑皮层产生痛觉路径较长，因此实际是先缩手、后感到痛”',
      },
      {
        key: 'C',
        label: '将第三步改为“痛觉是在手指皮肤感受器处直接产生的，因此感到痛和缩手同时发生”',
        misconception: '觉得手指疼就表示痛觉一定是在手指皮肤里形成的。',
      },
      {
        key: 'D',
        label: '将第四步改为“仅传出神经受损时，患者能迅速缩手但感觉不到疼痛”',
        misconception: '把传出神经当成向大脑报告疼痛的神经了。',
      },
    ],
    correct_option: 'B',
    misconception_hint: '缩手指令可以从脊髓直接传出，不必等到大脑先形成痛觉。',
    solving_tip: '先找发出缩手指令的位置，再找形成痛觉的位置，看两件事谁需要等谁。',
    explanation: '①手指受到刺激，信号经传入神经到达脊髓。脊髓既能发出缩手指令，也能把信号传向大脑，前两步对。②缩手不用等大脑先感觉到痛。信号从脊髓到手臂肌肉走的路较短，痛觉要等信号到达大脑皮层才形成。③所以通常先缩手，后感觉到痛。最早错在第3步，选B。',
    pitfall_summary: '手指是受到刺激的地方，不是形成痛觉的地方。分清这两处就知道为什么有先后。',
    core_understanding: '缩手反射的神经中枢在脊髓，痛觉在大脑皮层形成，两件事不必等大脑先下令才能发生。',
    extension_tip: '如果只是通向肌肉的传出神经受损，还能感觉到痛吗？（答：能，传向大脑的信号没有中断。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据八上课本缩手反射与痛觉形成传导路径长短对比核验：非条件反射中枢在脊髓，先缩手后感到痛，s3为唯一错误步',
    },
    verify: V,
  },
  {
    id: 'q.bio.sensory-nervous-movement.10',
    topic_id: 'bio.sensory-nervous-movement',
    role: 'practice',
    question_type: 'choice',
    prompt: '人体的神经系统由脑、脊髓和它们发出的神经组成。其中构成中枢神经系统的是（  ）',
    options: [
      {
        key: 'A',
        label: '脑和脊髓',
      },
      {
        key: 'B',
        label: '脑和脑神经',
        misconception: '把从脑发出的神经也算进了中枢，其实脑神经属于周围神经系统。',
      },
      {
        key: 'C',
        label: '脊髓和脊神经',
        misconception: '把从脊髓发出的神经也算进了中枢，其实脊神经属于周围神经系统。',
      },
      {
        key: 'D',
        label: '脑神经和脊神经',
        misconception: '把周围神经系统当成了中枢神经系统，正好弄反了。',
      },
    ],
    correct_option: 'A',
    solving_tip: '“中枢”就是“指挥中心”。想一想：哪些部分负责发出指令，哪些部分负责传递信息？',
    explanation:
      '①神经系统分为中枢神经系统和周围神经系统两部分。②脑和脊髓是神经系统的中枢部分，叫中枢神经系统，所以选A。③从脑发出的脑神经和从脊髓发出的脊神经，分布到全身各处，叫周围神经系统，负责传递信息。④B、C、D都把神经当成了中枢。',
    pitfall_summary: '容易把“脑神经”和“脑”当成一回事。脑是中枢，脑神经是从脑发出、通向身体各处的“电线”。',
    core_understanding: '中枢神经系统负责分析和处理信息、发出指令，周围神经系统负责在中枢和身体各部分之间传递信息。',
    extension_tip: '追问：脑包括哪三部分？（答：大脑、小脑和脑干。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '八上第四单元第六章第2节：神经系统由脑、脊髓和它们发出的神经组成，脑和脊髓是中枢神经系统，脑神经和脊神经是周围神经系统',
    },
    verify: V,
  },
  {
    id: 'q.bio.sensory-nervous-movement.11',
    topic_id: 'bio.sensory-nervous-movement',
    role: 'practice',
    question_type: 'fill_blank',
    prompt: '神经调节的基本方式是________，它是指人体通过神经系统，对外界或内部的各种刺激所发生的有规律的反应。',
    accepted_answers: ['反射'],
    placeholder: '填两个字',
    misconception_hint: '缩手、眨眼、望梅止渴，都属于这种方式。',
    solving_tip: '想一想“缩手”“眨眼”这类现象，在课本里统一叫什么。',
    explanation:
      '①人体通过神经系统，对外界或内部的刺激作出有规律的反应，这叫反射。②反射是神经调节的基本方式。③完成反射的结构叫反射弧，包括感受器、传入神经、神经中枢、传出神经和效应器。所以填“反射”。',
    pitfall_summary: '容易把“反射”和“反射弧”混用。反射是一种反应，反射弧是完成反射的结构。',
    core_understanding: '反射弧任何一个环节受损，反射都不能完成。反射分为生来就有的非条件反射和后天形成的条件反射。',
    extension_tip: '追问：含羞草被碰后叶片合拢，属于反射吗？（答：不属于。含羞草没有神经系统，这是应激性。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '八上第四单元第六章第2节神经调节：神经调节的基本方式是反射，完成反射的结构基础是反射弧',
    },
    verify: V,
  },
  {
    id: 'q.bio.sensory-nervous-movement.12',
    topic_id: 'bio.sensory-nervous-movement',
    role: 'practice',
    question_type: 'step_order',
    prompt: '屈肘时，运动是怎样完成的？请把下面的过程按先后顺序排列。',
    items: [
      { id: 's3', label: '骨骼肌收缩，牵动它所附着的骨' },
      { id: 's1', label: '骨骼肌受到神经传来的刺激' },
      { id: 's4', label: '骨绕着关节活动，完成屈肘动作' },
      { id: 's2', label: '骨骼肌产生收缩' },
    ],
    correct_order: ['s1', 's2', 's3', 's4'],
    solving_tip: '记住“谁指挥谁”：神经指挥肌肉，肌肉拉动骨，骨绕关节转。',
    explanation:
      '①运动不是骨骼肌自己“想动就动”，而是先受到神经传来的刺激（s1）。②骨骼肌接受刺激后收缩（s2）。③收缩的骨骼肌牵动它附着的骨（s3）。④骨绕着关节活动，于是完成了屈肘动作（s4）。在这个过程中，骨像杠杆，关节像支点，骨骼肌提供动力。',
    pitfall_summary: '容易以为运动只靠运动系统。实际上运动要在神经系统的支配下完成，还需要消化、呼吸、循环等系统提供能量。',
    core_understanding: '人体的运动是在神经系统的支配和其他系统的配合下，由骨、关节和骨骼肌共同完成的。',
    extension_tip: '追问：伸肘时，肱二头肌和肱三头肌分别处于什么状态？（答：肱三头肌收缩，肱二头肌舒张。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '八上第四单元第六章第3节神经系统支配下的运动：骨骼肌受神经传来的刺激收缩，牵动骨绕关节活动，产生运动',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'bio-g7b-excr-g8a-nervous-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
