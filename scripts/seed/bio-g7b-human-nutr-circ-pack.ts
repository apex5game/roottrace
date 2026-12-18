import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'confirmed',
  reviewer: 'RootTrace 课程扩充教研组（逐题确认）',
  date: '2026-12-10',
};

const TOPICS: Topic[] = [
  {
    id: 'bio.human-reproduction-nutrition',
    subject: 'biology',
    name: '人的生殖发育与人体的营养消化吸收',
    grade: 7,
    stage: '初中',
    module: 'bio_human_health',
    standard:
      '生物学课标（2022）人体生理与健康：描述人生殖系统的组成、受精与胚胎发育过程及青春期发育特点；说出人体需要的主要营养物质，描述消化系统的组成及食物消化和营养物质吸收的过程，关注合理营养与食品安全',
    curriculum_ref:
      '《义务教育生物学课程标准（2022年版）》主题五“人体生理与健康”；人教版七年级生物学下册第四单元第一章《人的生殖和发育》（P56–69）与第二章《人体的营养》（P70–91）',
    mastery:
      '能准确区分男女主要生殖器官及受精、胚胎发育场所与胎盘物质交换机制，掌握六类营养物质功能与缺乏症、口腔馒头探究实验、三大有机物消化曲线及小肠适于消化和吸收的结构特点',
    study_guide: {
      concept_plain: '人从一个受精卵开始发育，到了青春期，身高和体重往往增长很快。长身体的原料从哪儿来？比如吃下的鸡蛋，其中的蛋白质要先分解，身体才能吸收利用。',
      core_rules: [
        '睾丸产生精子，卵巢产生卵细胞。两种细胞通常在输卵管结合，形成受精卵。',
        '胚胎在子宫内继续发育。胎儿通过脐带和胎盘从母体获得氧和营养物质，也把废物交给母体。',
        '青春期生殖器官迅速发育。睾丸和卵巢还分泌性激素，影响长胡须等第二性征的出现。',
        '消化就是把食物分解成身体能吸收的物质。营养物质穿过消化道壁进入体内，才叫吸收。',
      ],
      steps: [
        '分清题目在问哪个阶段。受精看输卵管，胚胎继续发育看子宫。',
        '找出食物里有哪些营养物质。米饭富含淀粉，鱼肉富含蛋白质。',
        '沿着口腔、胃、小肠往下找。淀粉、蛋白质和脂肪分别从这三处开始消化。',
        '看看小肠内壁。内壁有许多皱襞，皱襞上还有细小的突起叫小肠绒毛，都能增大吸收面积。',
      ],
      pitfall: '胆汁能把脂肪变成小油滴，不代表它能分解脂肪。油滴虽小，仍是脂肪。还要靠胰液和肠液里的消化酶把脂肪分解。',
      parent_tip: '吃饭时问“把米饭嚼碎，就已经吸收了吗？”嚼碎只是把食物变小。淀粉还要被消化成葡萄糖，葡萄糖穿过小肠壁进入血液，才算被吸收。',
      worked_example: {
        problem: '小宁午餐吃了米饭、牛肉和胡萝卜。米饭里的淀粉和牛肉里的蛋白质从哪里开始消化，最后变成什么？胡萝卜素能转化成哪种有助于预防夜盲症的维生素？这种维生素要先消化吗？',
        walkthrough: [
          '第一步：米饭在嘴里嚼久了会有甜味。唾液里的淀粉酶能把部分淀粉分解成麦芽糖，淀粉最终在小肠分解成葡萄糖。',
          '第二步：牛肉里的蛋白质要到胃里才开始分解。到了小肠，消化酶会把它进一步分解成氨基酸。',
          '第三步：夜盲症就是在暗处看不清。胡萝卜素在体内可转化成维生素A，能帮助预防夜盲症。维生素A可以直接吸收。',
        ],
        answer: '淀粉从口腔开始消化，最终变成葡萄糖。蛋白质从胃开始消化，最终变成氨基酸。维生素A不用先消化。',
      },
      mistake_contrast: {
        wrong: '食物在胃里变成了糊，就已经被身体吸收了。',
        correct: '食物变成糊还在消化道里，大部分营养物质在小肠被吸收。',
        analysis: '变成糊只说明食物的样子变了。要判断有没有吸收，就看营养物质有没有穿过消化道壁。',
      },
      quick_checks: [
        { question: '卵细胞是子宫产生的吗？', answer: '不是，卵细胞由卵巢产生。子宫是胚胎和胎儿发育的场所。' },
        { question: '小肠绒毛的壁很薄，有什么好处？', answer: '绒毛壁只有一层细胞，葡萄糖等营养物质容易穿过去。' },
      ],
    },
    verify: V,
  },
  {
    id: 'bio.human-respiration-circulation',
    subject: 'biology',
    name: '人体的呼吸与体内物质的血液循环运输',
    grade: 7,
    stage: '初中',
    module: 'bio_human_health',
    standard:
      '生物学课标（2022）人体生理与健康：描述呼吸系统的组成及肺与外界、肺泡与血液的气体交换过程；描述血液成分与功能、三种血管和心脏的结构特点，概述体循环和肺循环途径及安全输血原则',
    curriculum_ref:
      '《义务教育生物学课程标准（2022年版）》主题五“人体生理与健康”；人教版七年级生物学下册第四单元第三章《人体的呼吸》（P92–102）与第四章《人体内物质的运输》（P103–123）',
    mastery:
      '能解释呼吸道处理作用与吸气呼气气压机制、肺泡气体扩散规律，辨析血浆与三种血细胞（仅白细胞有核）、动脉静脉毛细血管特点，熟练推导心脏四腔瓣膜流向、体循环与肺循环血液成分变化及静脉给药路径',
    study_guide: {
      concept_plain: '跑步时，呼吸和心跳都会加快。肺把吸进来的氧交给血液，心脏再把血液送到肌肉等处。细胞产生的二氧化碳也要靠血液送回肺，随呼气排出。',
      core_rules: [
        '胸廓就是肋骨等围成的框架。吸气时，胸廓扩大，肺跟着扩张，肺内气压低于外界，空气就进来了。',
        '肺里有许多小气囊，叫肺泡。氧从肺泡进入血液，二氧化碳从血液进入肺泡。',
        '动脉把血送离心脏，静脉把血送回心脏。动脉血含氧较多，静脉血含氧较少，不能只看血管名称。',
        '血液在心脏和肺之间往返叫肺循环，在心脏和全身其他部位之间往返叫体循环。两条路线同时运转。',
      ],
      steps: [
        '找出血液从哪里出发。心房接收静脉送回的血，心室把血送入动脉。',
        '沿右心室往下找。血液经肺动脉去肺，得到氧后，经肺静脉回到左心房。',
        '从左心室接着走。血液经主动脉送往全身，再经静脉回到右心房。',
        '检查血流方向。心脏里的瓣膜像单向门，防止血从心室倒流回心房，也防止血从动脉倒流回心室。',
      ],
      pitfall: '肺动脉里流的不是动脉血。它从右心室出来，里面的血还没到肺里补充氧，所以是静脉血。',
      parent_tip: '请孩子画一颗心和一对肺，画一条从心脏去肺的箭头，再画一条返回的箭头。问“哪边的血液里氧更多？”血液在肺里得到氧，回到心脏时含氧更多。',
      worked_example: {
        problem: '一滴血从左心室出发，经过正在跑步的小腿肌肉，再回到右心房。这一路上，氧和二氧化碳分别往哪里走？哪种血细胞负责运输大部分氧？',
        walkthrough: [
          '第一步：左心室把含氧较多的血送入主动脉。血液沿着动脉流到小腿肌肉周围的毛细血管，也就是最细的血管。',
          '第二步：肌肉细胞活动时消耗氧。红细胞里的血红蛋白能携带氧，到了含氧少的地方又容易放出氧。',
          '第三步：氧从血液进入肌肉细胞。细胞产生的二氧化碳进入血液，血液沿静脉流回右心房。',
        ],
        answer: '氧从血液进入肌肉细胞，二氧化碳往相反方向走。红细胞运输大部分氧。',
      },
      mistake_contrast: {
        wrong: '先把空气吸进来，肺才撑大。',
        correct: '吸气时胸廓先扩大，带动肺扩张，空气才进入肺。',
        analysis: '给气球吹气时，是空气把气球撑大。人体吸气不同，先要靠呼吸肌收缩来扩大胸廓。',
      },
      quick_checks: [
        { question: '血液从肺回来，先进哪个心房？', answer: '肺静脉把血送回左心房。' },
        { question: '左心室的壁为什么比右心室厚？', answer: '左心室要把血送往全身，需要更大的力量。右心室只需把血送到肺。' },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  {
    from: 'bio.cell-structure-life',
    to: 'bio.human-reproduction-nutrition',
    strength: 'soft',
    reason:
      '理解人体消化吸收糖类、脂肪、蛋白质、水和无机盐是为了供给全身细胞生活所需物质与能量，与细胞的生活规律相呼应',
    verify: V,
  },
  {
    from: 'bio.cell-division-hierarchy',
    to: 'bio.human-reproduction-nutrition',
    strength: 'soft',
    reason:
      '理解受精卵经细胞分裂分化发育成胚胎，以及口腔、胃、小肠、肝脏等器官组成消化系统协同工作，以人体四大组织与系统层次为前提',
    verify: V,
  },
  {
    from: 'bio.transpiration-photosynthesis-respiration',
    to: 'bio.human-respiration-circulation',
    strength: 'soft',
    reason:
      '人体呼吸系统吸入并由血液运输到全身组织细胞的氧气，最终在线粒体中参与呼吸作用分解有机物释放生命活动所需能量',
    verify: V,
  },
  {
    from: 'bio.human-reproduction-nutrition',
    to: 'bio.human-respiration-circulation',
    strength: 'soft',
    reason:
      '小肠绒毛毛细血管吸收的葡萄糖、氨基酸等营养物质必须汇入血液循环系统，才能输送到全身各组织器官被利用',
    verify: V,
  },
];

const QUESTIONS: Question[] = [
  // =========================================================================
  // Topic 1: bio.human-reproduction-nutrition (q.bio.human-reproduction-nutrition.1 ~ .9)
  // =========================================================================
  {
    id: 'q.bio.human-reproduction-nutrition.1',
    topic_id: 'bio.human-reproduction-nutrition',
    role: 'primary',
    question_type: 'choice',
    prompt: '关于人的生殖、胚胎发育及青春期发育特点，下列叙述正确的是（  ）',
    options: [
      {
        key: 'A',
        label: '精子由睾丸产生，卵细胞由子宫产生，精子和卵细胞在子宫内结合形成受精卵',
        misconception: '以为胎儿住在子宫，卵细胞也在那里产生并受精。',
      },
      {
        key: 'B',
        label: '受精卵在输卵管内形成并开始细胞分裂，胎儿在子宫内通过胎盘和脐带与母体进行物质交换',
      },
      {
        key: 'C',
        label: '卵巢只能产生卵细胞，女性第二性征的出现和维持与卵巢分泌的激素无关',
        misconception: '只记得卵巢产生卵细胞，没想到它也会分泌激素。',
      },
      {
        key: 'D',
        label: '身高突增是青春期的显著特点，进入青春期后脑细胞数量成倍激增但心肺功能保持不变',
        misconception: '觉得青春期只是长个子、长脑细胞，心肺不会变化。',
      },
    ],
    correct_option: 'B',
    solving_tip: '先把产生卵细胞、受精和胚胎发育这三件事分开看。',
    explanation: '①卵巢产生卵细胞，还能分泌雌激素，影响女性第二性征的出现。A把卵巢的工作交给了子宫，C漏掉了分泌激素。②精子和卵细胞通常在输卵管结合，受精卵随即开始分裂。后来胎儿通过胎盘和脐带与母体交换物质。③青春期心肺功能也会增强，D不对。所以选B。',
    pitfall_summary: '不要因为胎儿在子宫里发育，就把受精地点也写成子宫。',
    core_understanding: '受精卵通常在输卵管形成，胚胎随后移到子宫内继续发育。',
    extension_tip: '胎儿需要的氧从哪里来？（答：来自母体，经胎盘和脐带送给胎儿。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版七下第一章：卵巢产卵分泌雌激素，输卵管受精，子宫育胎靠胎盘脐带交换，青春期心肺神经功能增强',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-reproduction-nutrition.2',
    topic_id: 'bio.human-reproduction-nutrition',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '人体最大的消化腺是肝脏，它分泌的______储存在胆囊中，经导管流入小肠；该消化液中不含任何消化酶，但能将脂肪乳化成微小的颗粒，从而增大脂肪与消化酶的接触面积。',
    accepted_answers: ['胆汁'],
    placeholder: '请填写一种消化液名称',
    misconception_hint: '空格要填一种液体，不是储存这种液体的器官。',
    solving_tip: '先找出分泌这种液体的器官，再看它对脂肪有什么作用。',
    explanation: '①题目要填的是一种消化液。肝脏分泌胆汁，胆囊先把它储存起来，需要时再通过导管送到小肠。②胆汁能把大油滴分散成小油滴，这叫乳化。油滴变小，能接触消化酶的表面积就增大了。③既由肝脏分泌，又能乳化脂肪，所以填“胆汁”。',
    pitfall_summary: '别看见“胆囊”就填器官名。胆囊装的是胆汁，肝脏才负责分泌。',
    core_understanding: '胆汁不含消化酶，但能把脂肪分散开，让消化酶更容易起作用。',
    extension_tip: '小油滴已经变成甘油了吗？（答：没有，乳化后的小油滴仍然是脂肪。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版七下第二章第二节：肝脏分泌胆汁，胆汁不含消化酶，对脂肪起乳化作用',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-reproduction-nutrition.3',
    topic_id: 'bio.human-reproduction-nutrition',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '在探究“馒头在口腔中的变化”实验中，某小组设置了3支试管：①号加馒头碎屑+$2\\text{ mL}$唾液并充分搅拌；②号加馒头碎屑+$2\\text{ mL}$清水并充分搅拌；③号加等量馒头块+$2\\text{ mL}$唾液不搅拌。将3支试管同时放入$37^\\circ\\text{C}$温水中保温10分钟后，各滴加2滴碘液摇匀。下列分析正确的是（  ）',
    options: [
      {
        key: 'A',
        label: '滴加碘液后，①号试管变蓝、②号试管不变蓝，证明唾液能将麦芽糖合成淀粉',
        misconception: '知道淀粉遇碘会变蓝，却把唾液淀粉酶的作用方向记反了，以为加唾液会生成淀粉。',
      },
      {
        key: 'B',
        label: '若将温水换成$0^\\circ\\text{C}$冰水或$100^\\circ\\text{C}$沸水，①号试管滴加碘液后依然不变蓝',
        misconception: '以为只要有唾液，温度怎么变都不影响消化。',
      },
      {
        key: 'C',
        label: '①号与③号形成对照，实验变量是唾液的有无，用于探究唾液对淀粉的化学性消化',
        misconception: '只注意到馒头形状不同，没看见两管都加了唾液。',
      },
      {
        key: 'D',
        label: '①号基本不变蓝、②号变蓝、③号部分变蓝，说明口腔内淀粉消化需要唾液淀粉酶与牙齿咀嚼、舌搅拌共同配合',
      },
    ],
    correct_option: 'D',
    solving_tip: '先看哪两管只差有没有唾液，再用碘液检查淀粉还剩多少。',
    explanation: '①淀粉遇碘变蓝。①有唾液，淀粉被分解，蓝色很浅或不变蓝。②加清水会变蓝，A把结果说反了。②低温会减慢消化，沸水会使唾液淀粉酶失去作用，B不对。①和③都有唾液，C也不对。③③的馒头块没搅拌，内部还有淀粉，部分会变蓝。切碎、搅拌能帮助唾液发挥作用，选D。',
    pitfall_summary: '别把蓝色当成消化成功。碘液检出的是还没被分解的淀粉。',
    core_understanding: '嚼碎和搅拌能让淀粉更充分地接触唾液，唾液淀粉酶再把淀粉分解成麦芽糖。',
    extension_tip: '想只看唾液的作用，该比较哪两管？（答：①和②，其他条件相同，只有唾液换成了清水。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版七下第二章探究实验：$37^\\circ\\text{C}$下唾液淀粉酶分解淀粉为麦芽糖，滴碘液①不变蓝、②变蓝、③部分变蓝',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-reproduction-nutrition.4',
    topic_id: 'bio.human-reproduction-nutrition',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '判断正误：小肠内含有肠液、胰液和胆汁等多种消化液，这既是小肠适于消化食物的结构特点，也是小肠适于吸收营养物质的直接原因。',
    correct_boolean: false,
    misconception_hint: '先分清把淀粉变成葡萄糖和让葡萄糖进入血液这两件事。',
    solving_tip: '分别问两句：什么帮助分解食物？什么方便营养物质穿过肠壁？',
    explanation: '①小肠里有多种消化液，能帮助分解食物。这解释的是小肠为什么适于消化。②吸收要让营养物质穿过肠壁。皱襞和绒毛增大了接触面积，绒毛壁很薄，也方便物质通过。③消化能为吸收做准备，但消化液多不是方便物质穿过肠壁的直接原因，所以判断为错。',
    pitfall_summary: '别把帮助消化的条件直接当成吸收的条件。看题目说的是分解还是穿过肠壁。',
    core_understanding: '大分子分解成小分子是消化，小分子穿过消化道壁进入体内才是吸收。',
    extension_tip: '小肠绒毛里的毛细血管壁很薄有什么好处？（答：葡萄糖等容易穿过管壁进入血液。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版七下第二章第二节：多种消化液仅与小肠消化功能相适应，与小肠吸收功能无关，命题为假',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-reproduction-nutrition.5',
    topic_id: 'bio.human-reproduction-nutrition',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '（多选）关于食物中的六类营养物质、合理营养与食品安全，下列做法或解释科学合理的是（  ）',
    options: [
      {
        key: 'A',
        label: '给佝偻病患儿补钙的同时应适量补充维生素D或常晒太阳，因为维生素D能促进人体对钙的吸收',
      },
      {
        key: 'B',
        label: '青少年生长发育快，每日应只吃高蛋白肉类和油脂，无需摄入谷薯类和新鲜果蔬',
        misconception: '觉得长身体需要蛋白质，吃肉就能代替所有其他食物。',
      },
      {
        key: 'C',
        label: '合理营养要求按“平衡膳食宝塔”均衡进食，早、中、晚餐的能量摄入比例一般宜控制在$30\\%$、$40\\%$、$30\\%$左右',
      },
      {
        key: 'D',
        label: '不吃发芽的马铃薯和有毒野生蘑菇，购买预包装食品时仔细查看生产日期、保质期及食品生产许可标志',
      },
    ],
    correct_options: ['A', 'C', 'D'],
    misconception_hint: '留意“只吃”两个字，再想一想膳食宝塔里还有哪些食物。',
    solving_tip: '先看每种食物能提供什么，再检查三餐安排和食品安全。',
    explanation: '①维生素D能帮助吸收钙，所以A有道理。只吃肉和油脂会缺少其他营养，B不合理。②三餐都要吃，早、中、晚餐提供的能量可分别约占全天的三成、四成、三成，C合理。③发芽的马铃薯和毒蘑菇不能吃，买食品还要看包装信息，D也合理。选A、C、D。',
    pitfall_summary: '不要把多吃些富含蛋白质的食物理解成只吃肉。主食和果蔬也不可少。',
    core_understanding: '合理营养既要让食物种类齐全，又要让各种食物的量适合身体需要。',
    extension_tip: '一顿饭只吃米饭和鸡肉，可以再加什么？（答：比如加一份青菜，补充维生素和膳食纤维。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版七下第二章第一、三节：维D促钙吸收，早中晚餐能量比30%:40%:30%，发芽马铃薯有毒禁食',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-reproduction-nutrition.6',
    topic_id: 'bio.human-reproduction-nutrition',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '在课本“测定某种食物中的能量”探究实验中，已知$1\\text{ mL}$水温度每升高$1^\\circ\\text{C}$需要吸收$4.2\\text{ J}$的热量。某小组在锥形瓶中加入$30\\text{ mL}$水，测得加热前初始水温为$20^\\circ\\text{C}$；将一粒干燥花生种子点燃给锥形瓶加热，待花生燃尽后水温最高升至$70^\\circ\\text{C}$。按此实验数据计算，锥形瓶中的水共吸收了多少焦（$\\text{J}$）的热量？',
    correct_value: '6300',
    unit: 'J',
    input_hint: '请输入纯整数（不带单位）',
    solving_tip: '先用最高水温减去原来的水温，算出水温实际升高了多少。',
    explanation: '①水温从20℃升到70℃，升高了70－20＝50℃。②每毫升水升高1℃要吸收4.2焦。30毫升水每升高1℃，就要吸收30×4.2＝126焦。③水温一共升高了50℃，所以水吸收了126×50＝6300焦。题目要填的是6300。',
    pitfall_summary: '直接乘70会多算。70℃是最后的水温，升高的只有50℃。',
    core_understanding: '水吸收的热量跟水量和升高的温度有关，花生放出的热量还有一部分散到了周围。',
    extension_tip: '还是30毫升水，只升高10℃呢？（答：吸收30×4.2×10＝1260焦的热量。）',
    math_check: {
      kind: 'rational_eval',
      expression: '30 * (70 - 20) * 42 / 10',
      expected: '6300',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-reproduction-nutrition.7',
    topic_id: 'bio.human-reproduction-nutrition',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '人吃下一份含有淀粉、蛋白质和脂肪的三明治后，请按照营养物质沿着消化道由上到下依次被消化并最终吸收进入血液的先后顺序排列下列生理过程：',
    items: [
      {
        id: 's1',
        label: '食管与胃：食物经咽和食管进入胃，胃腺分泌的胃液对蛋白质进行初步化学性消化',
      },
      {
        id: 's2',
        label: '小肠绒毛吸收：葡萄糖、氨基酸等小分子穿过仅一层上皮细胞的小肠绒毛壁和毛细血管壁进入血液',
      },
      {
        id: 's3',
        label: '口腔初步消化：牙齿咀嚼和舌搅拌配合唾液淀粉酶，将部分淀粉初步分解为麦芽糖',
      },
      {
        id: 's4',
        label: '小肠腔内彻底消化：胆汁先将脂肪乳化为微滴，肠液和胰液再将三大有机物彻底分解为葡萄糖、氨基酸、甘油和脂肪酸',
      },
    ],
    correct_order: ['s3', 's1', 's4', 's2'],
    misconception_hint: '分解出小分子在前，这些小分子穿过小肠绒毛壁在后。',
    solving_tip: '先把食物经过的器官排好，再把小肠里的消化和吸收分开。',
    explanation: '①在口腔里，唾液淀粉酶把部分淀粉分解成麦芽糖。食物经过咽和食管到胃，蛋白质才开始消化。②食物接着进入小肠。胆汁帮助分散脂肪，胰液和肠液中的消化酶继续分解食物。③葡萄糖等小分子才能穿过绒毛壁进入血液。顺序是口腔、食管与胃、小肠内消化、小肠绒毛吸收。',
    pitfall_summary: '小肠在两张卡片上都出现了。先分解出葡萄糖，再谈这种葡萄糖被吸收。',
    core_understanding: '同一口食物里的不同成分可以从不同部位开始消化，生成的小分子主要在小肠被吸收。',
    extension_tip: '胃里刚开始消化蛋白质时，淀粉已经经历了什么？（答：部分淀粉已在口腔里变成麦芽糖。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '消化吸收先后逻辑唯一：口腔初解淀粉(s3)→胃初解蛋白(s1)→小肠腔内彻底消化(s4)→小肠绒毛穿壁吸收(s2)',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-reproduction-nutrition.8',
    topic_id: 'bio.human-reproduction-nutrition',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将下列人体长期缺乏的营养物质与对应的典型缺乏症准确配对：',
    left_items: [
      { id: 'l1', label: '饮食中长期缺乏维生素A（或胡萝卜素）' },
      { id: 'l2', label: '长期不吃新鲜蔬菜水果，缺乏维生素C' },
      { id: 'l3', label: '体内缺乏含铁的无机盐' },
      { id: 'l4', label: '饮食中长期缺乏含碘的无机盐' },
    ],
    right_options: [
      { id: 'r1', label: '坏血病、牙龈易出血且机体抵抗力下降' },
      { id: 'r2', label: '夜盲症、皮肤干燥' },
      { id: 'r3', label: '地方性甲状腺肿（俗称大脖子病）' },
      { id: 'r4', label: '缺铁性贫血（乏力、头晕、面色苍白）' },
      { id: 'r5', label: '儿童佝偻病或中老年人骨质疏松症' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r2' },
      { left_id: 'l2', right_id: 'r1' },
      { left_id: 'l3', right_id: 'r4' },
      { left_id: 'l4', right_id: 'r3' },
    ],
    misconception_hint: '先看哪里出了问题。夜间看不清和牙龈容易出血不是同一种缺乏症。',
    solving_tip: '先找夜间视力、牙龈、血红蛋白和甲状腺各跟哪种营养物质有关。',
    explanation: '①缺维生素A会影响在暗处看东西的能力，对应夜盲症。缺维生素C会引起坏血病，牙龈容易出血。②铁是血红蛋白的重要成分，缺铁可能引起贫血。碘是制造甲状腺激素的原料，缺碘可能引起甲状腺肿。③所以依次配夜盲症、坏血病、缺铁性贫血、地方性甲状腺肿。',
    pitfall_summary: '坏血病和贫血都有“血”字。前者想维生素C，后者若是缺铁性贫血就找铁。',
    core_understanding: '不同营养物质有不同的作用，长期缺少其中一种，身体相应的功能就可能受影响。',
    extension_tip: '儿童佝偻病可能和缺少哪种维生素有关？（答：维生素D，它能促进钙的吸收。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版七下第二章第一节表1、表2：缺维A夜盲症，缺维C坏血病，缺铁贫血，缺碘地方性甲状腺肿',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-reproduction-nutrition.9',
    topic_id: 'bio.human-reproduction-nutrition',
    role: 'practice',
    question_type: 'error_spot',
    prompt: '读图题：一张曲线图表示三大有机物经过消化道时“还没被消化的百分比”。消化道各段依次是A口腔、B咽和食管、C胃、D小肠、E大肠。曲线X从A段开始下降，曲线Y从C段开始下降，曲线Z到D段才开始下降，三条曲线都在D段降到0。某同学写了4步推理，请找出最早出错的一步，并选出正确的改法：',
    steps: [
      {
        id: 's1',
        label: '第1步：曲线X在A（口腔）最早开始下降，说明X代表淀粉，在唾液淀粉酶作用下初步分解为麦芽糖。',
      },
      {
        id: 's2',
        label: '第2步：曲线Y在A、B段保持水平，进入C（胃）才开始下降，说明Y代表蛋白质，在胃液作用下被初步消化。',
      },
      {
        id: 's3',
        label: '第3步：曲线Z直到D（小肠）才开始下降，说明Z代表脂肪，它先被肝脏分泌的胆汁中的脂肪酶化学分解为甘油，再由肠液分解为脂肪酸。',
      },
      {
        id: 's4',
        label: '第4步：X、Y、Z三条曲线都在D（小肠）降至0，证明三大有机物都在小肠被彻底消化，小肠是消化的主要场所。',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label: '第3步应改为：曲线Z代表脂肪，先被肝脏分泌的胆汁（不含消化酶）乳化为脂肪微滴，再由肠液和胰液中的消化酶分解为甘油和脂肪酸',
      },
      {
        key: 'B',
        label: '第3步应改为：曲线Z代表脂肪，先在胃内被胃液乳化为脂肪微滴，再在小肠被胆汁中的酶分解',
        misconception: '以为胃能搅拌食物就能代替胆汁，还以为胆汁里有酶。',
      },
      {
        key: 'C',
        label: '第3步应改为：曲线Z代表蛋白质，在D（小肠）被胆汁中的蛋白酶彻底分解为氨基酸',
        misconception: '以为小肠能消化蛋白质，蛋白质就一定从小肠才开始消化。',
      },
      {
        key: 'D',
        label: '第3步应改为：曲线Z代表维生素，在小肠内被肠液和胰液彻底分解为甘油和脂肪酸后才能被吸收',
        misconception: '把所有营养物质都当成脂肪，以为它们消化后的产物一样。',
      },
    ],
    correct_option: 'A',
    misconception_hint: '第3步要分别检查两件事：Z是什么，胆汁能不能把它分解。',
    solving_tip: '先找每条曲线从哪里开始下降，再查分解脂肪靠的是哪种消化液。',
    explanation: '①曲线下降说明这种物质开始被消化。口腔先消化淀粉，胃先消化蛋白质，前两步都对。②到小肠才开始下降的是脂肪。第3步说胆汁含脂肪酶，可胆汁不含消化酶，只能把脂肪分散成小滴。③胰液和肠液里的酶才把脂肪分解成甘油和脂肪酸。因此最早错在第3步，选A。',
    pitfall_summary: '油滴变小看起来很像被分解。想想小油滴是不是仍然属于脂肪。',
    core_understanding: '曲线开始下降的位置告诉我们消化从哪儿开始，降到零表示图中这种物质已被消化完。',
    extension_tip: '维生素也要先分解成甘油和脂肪酸吗？（答：不用。维生素可以直接吸收，脂肪才需要这样分解。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '消化曲线标准判读：A口腔消淀粉，C胃消蛋白，D小肠胆汁无酶乳化脂肪、肠液胰液分解脂肪为甘油和脂肪酸',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-reproduction-nutrition.10',
    topic_id: 'bio.human-reproduction-nutrition',
    role: 'practice',
    question_type: 'choice',
    prompt: '人体进行各项生命活动所需要的能量，主要来自食物中的哪一类营养物质？（  ）',
    options: [
      {
        key: 'A',
        label: '脂肪',
        misconception: '知道同样质量的脂肪放出的能量更多，就以为它是主要能源。其实脂肪主要作为备用能源储存起来。',
      },
      {
        key: 'B',
        label: '糖类',
      },
      {
        key: 'C',
        label: '蛋白质',
        misconception: '蛋白质也能提供能量，但它主要用来构成细胞、修补身体，不是主要能源。',
      },
      {
        key: 'D',
        label: '维生素',
        misconception: '知道维生素对身体很重要，就以为它也提供能量，其实维生素不提供能量。',
      },
    ],
    correct_option: 'B',
    solving_tip: '想一想我们每天吃得最多的米饭、面条、馒头，主要含什么营养物质？',
    explanation:
      '①糖类是人体最重要的供能物质，人体进行生命活动所需的能量主要由糖类提供。米饭、面条里的淀粉就属于糖类。②脂肪也能供能，但一般储存在体内，作为备用能源。③蛋白质是建造和修复身体的重要原料，也能提供一部分能量。④维生素不参与构成细胞，也不提供能量。所以选B。',
    pitfall_summary: '“放能多”不等于“主要能源”。脂肪放能多，却是备用能源；糖类才是平时主要的能量来源。',
    core_understanding: '糖类、脂肪、蛋白质都能为人体提供能量，其中糖类是主要的供能物质，脂肪是备用能源。',
    extension_tip: '追问：为什么长跑前适当吃些含淀粉的食物有好处？（答：淀粉消化后变成葡萄糖，能及时为身体提供能量。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '七下第四单元第二章第1节食物中的营养物质：糖类是主要供能物质，脂肪是备用能源，蛋白质是建造和修复身体的重要原料，维生素不提供能量',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-reproduction-nutrition.11',
    topic_id: 'bio.human-reproduction-nutrition',
    role: 'practice',
    question_type: 'true_false',
    prompt: '判断正误：食物中的水、无机盐和维生素，不需要经过消化，就可以被人体直接吸收。',
    correct_boolean: true,
    solving_tip: '想一想哪些营养物质的分子本来就很小，不用再分解。',
    explanation:
      '①淀粉、蛋白质、脂肪的分子很大，要在消化道里被分解成葡萄糖、氨基酸、甘油和脂肪酸等小分子，才能被吸收。②水、无机盐和维生素的分子比较小，不需要消化，可以直接被吸收。③所以说法正确。',
    pitfall_summary: '容易以为所有营养物质都要先消化。只有大分子的淀粉、蛋白质和脂肪才需要消化。',
    core_understanding: '消化就是把大分子变成能被吸收的小分子；本来就是小分子的物质可以直接吸收。',
    extension_tip: '追问：淀粉最终被消化成什么才能被吸收？（答：葡萄糖。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '七下第四单元第二章第2节消化和吸收：水、无机盐和维生素不经消化可直接被吸收，淀粉、蛋白质、脂肪需分解为小分子后才能被吸收',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-reproduction-nutrition.12',
    topic_id: 'bio.human-reproduction-nutrition',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '消化道的不同部位，吸收能力不一样。请把左侧的部位和右侧对它吸收功能的描述配对。',
    left_items: [
      { id: 'l1', label: '口腔和食管' },
      { id: 'l2', label: '胃' },
      { id: 'l3', label: '小肠' },
      { id: 'l4', label: '大肠' },
    ],
    right_options: [
      { id: 'r3', label: '吸收大部分营养物质，是吸收的主要场所' },
      { id: 'r5', label: '把淀粉初步分解成麦芽糖' },
      { id: 'r1', label: '基本上没有吸收功能' },
      { id: 'r4', label: '吸收少量的水、无机盐和部分维生素' },
      { id: 'r2', label: '吸收少量的水、无机盐和酒精' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r1' },
      { left_id: 'l2', right_id: 'r2' },
      { left_id: 'l3', right_id: 'r3' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint: '有一项说的是“消化”而不是“吸收”。',
    solving_tip: '先找出最重要的吸收场所，再区分胃和大肠：胃能吸收酒精，大肠能吸收部分维生素。',
    explanation:
      '①口腔和食管基本上没有吸收功能。②胃能吸收少量的水、无机盐和酒精，所以喝酒后酒精很快进入血液。③小肠很长，内表面有许多皱襞和小肠绒毛，是吸收的主要场所。④大肠能吸收少量的水、无机盐和部分维生素。⑤“把淀粉初步分解成麦芽糖”是口腔里的消化作用，不是吸收，是干扰项。',
    pitfall_summary: '容易把“消化”和“吸收”混为一谈。消化是把食物分解，吸收是营养物质进入血液。',
    core_understanding: '小肠既是消化的主要场所，也是吸收的主要场所；胃和大肠只能吸收少量物质。',
    extension_tip: '追问：小肠有哪些特点适于吸收？（答：很长，内表面有皱襞和绒毛，绒毛壁和毛细血管壁都只有一层细胞。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '七下第四单元第二章第2节：口腔、咽、食管基本无吸收功能；胃吸收少量水、无机盐和酒精；小肠是吸收主要场所；大肠吸收少量水、无机盐和部分维生素',
    },
    verify: V,
  },

  // =========================================================================
  // Topic 2: bio.human-respiration-circulation (q.bio.human-respiration-circulation.1 ~ .9)
  // =========================================================================
  {
    id: 'q.bio.human-respiration-circulation.1',
    topic_id: 'bio.human-respiration-circulation',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '在模拟膈肌运动的玻璃钟罩实验中，玻璃钟罩模拟胸廓、Y形玻璃管模拟气管和支气管、气球模拟肺、底部橡皮膜模拟膈。结合人体呼吸系统结构与气体交换原理，下列叙述正确的是（  ）',
    options: [
      {
        key: 'A',
        label: '呼吸道能使到达肺部的气体温暖、湿润、清洁，因此在沙尘暴或有毒烟雾环境中也无需防护',
        misconception: '以为鼻子能挡住灰尘，就能挡住所有有害物质。',
      },
      {
        key: 'B',
        label: '喉是食物和气体的共同通道，吞咽食物时会厌软骨抬起打开喉口以防止食物呛入食管',
        misconception: '把咽和喉当成一处，觉得吞咽时要打开喉口让食物通过。',
      },
      {
        key: 'C',
        label: '手向下拉橡皮膜模拟膈肌收缩、膈顶部下降，此时胸廓容积扩大，肺内气压小于外界大气压，气球扩张表示吸气',
      },
      {
        key: 'D',
        label: '肺泡与血液之间的气体交换依靠呼吸运动完成，全身各处氧气浓度最高、$\\text{CO}_2$浓度最低的部位是组织细胞',
        misconception: '把吸气和氧进入血液当成同一件事，还以为用氧多的地方存氧也多。',
      },
    ],
    correct_option: 'C',
    solving_tip: '先把橡皮膜当作膈，想象下拉时钟罩里留给气球的空间怎么变。',
    explanation: '①呼吸道清洁空气的能力有限，遇到沙尘仍要防护，A不对。食物和空气都经过咽，吞咽时会厌软骨盖住喉口，B不对。②下拉橡皮膜相当于膈肌收缩，膈顶下降。胸廓扩大，肺内气压下降，空气进入肺。③肺泡和血液间靠气体扩散交换氧和二氧化碳，组织细胞还要耗氧，D不对。选C。',
    pitfall_summary: '别把膈顶下降想成挤压肺。膈在肺下方，往下移会给肺腾出空间。',
    core_understanding: '呼吸运动让空气进出肺，氧和二氧化碳则靠扩散从含量高的地方移向含量低的地方。',
    extension_tip: '把橡皮膜向上推会怎样？（答：气球回缩，空气排出，相当于人体呼气。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版七下第三章：咽为食气共同通道，下拉橡皮膜模拟膈肌收缩下降、肺内气压小于大气压吸气，组织细胞氧最低',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-respiration-circulation.2',
    topic_id: 'bio.human-respiration-circulation',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '医生给小腿伤口发炎的患者在手背“青筋”（静脉）处滴注消炎药物时，药物随血液经上腔静脉最先流回心脏四个腔中的______，随后必须先走完肺循环再经体循环才能到达小腿患处。',
    accepted_answers: ['右心房'],
    placeholder: '请填写心脏的一个腔名称',
    misconception_hint: '看上腔静脉直接通向哪里，别跳过心房写成心室。',
    solving_tip: '先沿着上腔静脉找它接到哪个心房，不用从小腿往回猜。',
    explanation: '①手背的静脉把血送向心脏。药物随血液经过手臂的静脉，最后汇入上腔静脉。②上腔静脉直接连着右心房。药物进了右心房，才会跟着血液进入右心室。③去肺和去小腿都是后面的事，题目问最先到达的心腔，所以填“右心房”。',
    pitfall_summary: '别因为用左手输液就写左心房。两只手的静脉血都经上腔静脉回心。',
    core_understanding: '上腔静脉和下腔静脉分别收集身体上部和下部的血液，都通向右心房。',
    extension_tip: '从脚背静脉进入的药物先到哪一腔？（答：经下腔静脉先到右心房。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版七下第四章第三节：体循环终点为上下腔静脉→右心房，静脉注射药物最先到达右心房',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-respiration-circulation.3',
    topic_id: 'bio.human-respiration-circulation',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '将加入抗凝剂的新鲜人体血液静置一段时间后会出现明显分层现象。结合血液成分功能与安全输血原则，下列说法正确的是（  ）',
    options: [
      {
        key: 'A',
        label: '上层淡黄色半透明液体是血浆，中间薄层里的白细胞是唯一有细胞核的血细胞，可提取DNA做亲子鉴定',
      },
      {
        key: 'B',
        label: '下层深红色部分是成熟的红细胞，其细胞核内富含血红蛋白，红细胞过少会引起急性炎症',
        misconception: '觉得红细胞颜色深是因为有细胞核，还把贫血和炎症弄混了。',
      },
      {
        key: 'C',
        label: '血小板形状规则且具有细胞核，主要功能是运载血细胞、运输人体所需的营养物质和体内产生的废物',
        misconception: '把名字里带“板”的血小板想成载着其他血细胞的小船。',
      },
      {
        key: 'D',
        label: '抢救因车祸大量失血的A型血伤员时，应优先大量输入O型血而不必遵循输同型血原则',
        misconception: '听过O型血能应急，就以为大量输血也该先选O型血。',
      },
    ],
    correct_option: 'A',
    solving_tip: '先认清上层液体和中间薄层，再找哪种血细胞有细胞核。',
    explanation: '①上层是血浆，中间薄层有白细胞和血小板。白细胞有细胞核，可以从中提取核内的DNA。②成熟红细胞没有细胞核，过少可能引起贫血，B不对。血小板没有细胞核，主要帮助止血，C说的运输工作是血浆的。③输血以同型血为原则，不能优先大量输入O型血，D不对。选A。',
    pitfall_summary: '不要把血红蛋白放进细胞核。成熟红细胞虽没有细胞核，却含有丰富的血红蛋白。',
    core_understanding: '血浆运送血细胞和溶在其中的物质，红细胞主要运氧，白细胞参与防御，血小板帮助止血。',
    extension_tip: '身体有炎症时，哪种血细胞的数量可能增多？（答：白细胞，其中一些能吞噬病菌。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版七下第四章第一节：上层血浆下层红细胞中间白细胞血小板，仅白细胞有细胞核，安全输血以输同型血为原则',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-respiration-circulation.4',
    topic_id: 'bio.human-respiration-circulation',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '判断正误：在肺循环中，与右心室相连的肺动脉内流动的是静脉血，经过肺部毛细血管网气体交换后，流回左心房的肺静脉内流动的是动脉血。',
    correct_boolean: true,
    misconception_hint: '先给血管标上流向，再标出血液在肺部得到氧的位置。',
    solving_tip: '先看血液去肺还是从肺回来，再判断它有没有得到氧。',
    explanation: '①右心室把含氧较少的静脉血送往肺。血液离开心脏，走的是肺动脉。②到了肺泡外的毛细血管，氧从肺泡进入血液，血液就变成含氧较多的动脉血。③这些血液沿肺静脉流回左心房。两条血管和里面的血液都说对了，判断为对。',
    pitfall_summary: '别把动脉和动脉血当成一回事。血管看流向，血液看含氧多少。',
    core_understanding: '肺循环让血液在肺部获得氧、排出二氧化碳，再把含氧较多的血送回心脏。',
    extension_tip: '主动脉和肺静脉里流的是同一种血吗？（答：是，两者里流的都是含氧较多的动脉血。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版七下第四章第三节：肺循环中肺动脉流静脉血，经肺泡气体交换后肺静脉流动脉血，命题为真',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-respiration-circulation.5',
    topic_id: 'bio.human-respiration-circulation',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '（多选）关于人体内三种血管以及肺泡与毛细血管适于物质交换的结构特点，下列说法正确的是（  ）',
    options: [
      {
        key: 'A',
        label: '毛细血管管径极细，只允许红细胞单行通过，管壁仅由一层扁平上皮细胞构成，管内血流速度最慢',
      },
      {
        key: 'B',
        label: '四肢静脉的内表面通常具有防止血液倒流的静脉瓣，手臂上的“青筋”以及医院抽血、输液扎针的血管都是静脉',
      },
      {
        key: 'C',
        label: '动脉管壁较薄、弹性小、管内血流速度慢，功能是将全身各处的血液送回心脏',
        misconception: '记得静脉能把血送回心脏，却把这组特点写到了动脉上。',
      },
      {
        key: 'D',
        label: '肺泡数量多，外面包绕着丰富的毛细血管，肺泡壁和毛细血管壁都很薄（仅一层上皮细胞），有利于气体交换',
      },
    ],
    correct_options: ['A', 'B', 'D'],
    misconception_hint: '把C里的流向画成箭头，看它说的是动脉还是静脉。',
    solving_tip: '先看血管里红细胞怎样通过，再看管壁厚薄和血流方向。',
    explanation: '①毛细血管细到红细胞只能单行通过，管壁薄，血流慢，方便交换物质，A对。②四肢静脉里的静脉瓣能防止血液倒流，手臂上的青筋是静脉，B对。动脉把血送离心脏，管壁较厚，弹性大，C说反了。③肺泡多，周围的毛细血管也多，两层壁都很薄，方便气体交换，D对。选A、B、D。',
    pitfall_summary: '青筋不是肌腱，也不是动脉。它是能透过皮肤看见的浅表静脉。',
    core_understanding: '交换物质要有足够的时间和较短的距离，毛细血管里血流慢、管壁薄，正好满足这两点。',
    extension_tip: '肺泡里的氧进入血液要穿过哪两层壁？（答：先穿过肺泡壁，再穿过毛细血管壁。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版七下第三章第二节、第四章第二节：毛细血管红细胞单行通过，四肢静脉有静脉瓣，肺泡壁毛细血管壁一层细胞',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-respiration-circulation.6',
    topic_id: 'bio.human-respiration-circulation',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '心脏昼夜不停地搏动推动血液循环。生理学上用“每分输出量”（即一侧心室每分钟射出的总血量，等于心率与每次收缩射血量的乘积）衡量心脏工作能力。若某健康成年人安静状态下心率为$75$次/分，左心室每次收缩向主动脉射出的血量（每搏输出量）为$70\\text{ mL}$，则此人安静状态下左心室的每分输出量是多少毫升（$\\text{mL}$）？',
    correct_value: '5250',
    unit: 'mL',
    input_hint: '请输入纯整数（不带单位）',
    solving_tip: '先圈出每分钟跳几次、每次送出多少血，再看题目问哪一侧。',
    explanation: '①心率是心脏每分钟跳动的次数。这里心率为每分钟75次，也就是左心室一分钟收缩75次。②每次收缩送出70毫升血，75次就送出75×70＝5250毫升。③题目只问左心室每分钟送出的血量，不用再加上右心室的，所以填5250。',
    pitfall_summary: '别看心脏有两个心室就乘2。这里算的是左心室一分钟送出的血量。',
    core_understanding: '每分输出量指一侧心室每分钟送出的血量，等于每分钟收缩次数乘每次送出的血量。',
    extension_tip: '如果心率为每分钟80次，每次仍送出70毫升呢？（答：80×70＝5600毫升。）',
    math_check: {
      kind: 'rational_eval',
      expression: '75 * 70',
      expected: '5250',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-respiration-circulation.7',
    topic_id: 'bio.human-respiration-circulation',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '人体在平静吸气时，呼吸肌收缩引发一系列连锁物理变化最终使外界空气进入肺泡。请按严格的因果先后顺序排列下列吸气过程：',
    items: [
      {
        id: 's1',
        label: '肺随之扩张，肺容积增大导致肺内气压降低并小于外界大气压',
      },
      {
        id: 's2',
        label: '肋间肌和膈肌同时收缩，肋骨向上向外运动、膈顶部下降',
      },
      {
        id: 's3',
        label: '外界气体在气压差推动下经鼻、咽、喉、气管、支气管进入肺泡',
      },
      {
        id: 's4',
        label: '胸廓的前后径、左右径和上下径均增大，胸廓容积扩大',
      },
    ],
    correct_order: ['s2', 's4', 's1', 's3'],
    misconception_hint: '先问肋骨和膈是谁带动的，再看气压怎样改变。',
    solving_tip: '先找能主动收缩的肌肉，再想胸廓和肺会跟着怎样变化。',
    explanation: '①平静吸气时，肋间肌和膈肌收缩，肋骨向上向外移动，膈顶下降。②这样胸廓向各方向扩大，肺跟着扩张，肺里的气压就会降到外界气压以下。③空气从气压高的地方流向气压低的地方。所以先是肌肉收缩，再是胸廓扩大、肺扩张降压，最后是空气进入肺。',
    pitfall_summary: '别把空气进入肺排在最前面。先有肺内外的气压差，才有空气流入。',
    core_understanding: '胸廓大小的改变带动肺扩张或回缩，肺内外的气压差决定空气流向。',
    extension_tip: '平静呼气时，肺内气压和外界相比怎样？（答：空气流出时，肺内气压高于外界。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版七下第三章第二节：吸气因果链唯一为呼吸肌收缩膈顶下降(s2)→胸廓扩大(s4)→肺扩张肺内压小于大气压(s1)→气体入肺(s3)',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-respiration-circulation.8',
    topic_id: 'bio.human-respiration-circulation',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将心脏与血液循环中的关键结构同其对应的解剖特征及生理功能准确配对：',
    left_items: [
      { id: 'l1', label: '左心室' },
      { id: 'l2', label: '肺动脉' },
      { id: 'l3', label: '肺静脉' },
      { id: 'l4', label: '房室瓣与动脉瓣' },
    ],
    right_options: [
      { id: 'r1', label: '连接右心室与肺部毛细血管网，管内流动着含氧较少的静脉血' },
      { id: 'r2', label: '心脏四腔中心肌壁最厚，收缩时将动脉血泵入主动脉送往全身' },
      { id: 'r3', label: '连接肺部毛细血管网与左心房，管内流动着含氧丰富的动脉血' },
      { id: 'r4', label: '定时单向开闭，保证血液只能按“心房→心室→动脉”流动而不倒流' },
      { id: 'r5', label: '连接上、下腔静脉，心肌壁最薄，负责接收全身回流的鲜红动脉血' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r2' },
      { left_id: 'l2', right_id: 'r1' },
      { left_id: 'l3', right_id: 'r3' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint: '上、下腔静脉送回的是含氧较少的血，不是鲜红的动脉血。',
    solving_tip: '先找把血送到全身的心室，再给去肺和回心的血管分别画箭头。',
    explanation: '①左心室把血送到全身，需要的力量大，所以壁最厚。②肺动脉把含氧少的血从右心室送去肺，肺静脉把含氧多的血送回左心房。③房室瓣和动脉瓣像单向门，能防止血液倒流。依次配壁最厚、送血去肺、送血回左心房、防止倒流。',
    pitfall_summary: '别按血管名字猜含氧多少。看它在肺泡换气之前还是之后。',
    core_understanding: '心室的壁能收缩，把血推出去。心脏里的瓣膜能保证血液沿一个方向流动。',
    extension_tip: '右心室收缩把血送到肺动脉时，右侧房室瓣开着吗？（答：关闭，防止血液倒流回右心房。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版七下第四章第三节：左心室壁最厚连主动脉，肺动脉连右心室流静脉血，肺静脉连左心房流动脉血，瓣膜防倒流',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-respiration-circulation.9',
    topic_id: 'bio.human-respiration-circulation',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '某患者因膝关节炎在手背静脉滴注消炎药，某同学按血流方向推导了药液从手背到达膝关节患处的4步循环路径，请找出最早出错的一步并选出正确的修正方案：',
    steps: [
      {
        id: 's1',
        label: '第1步：药液从手背静脉进入血液后，经上腔静脉最先流回心脏的右心房，再穿过房室瓣进入右心室。',
      },
      {
        id: 's2',
        label: '第2步：右心室收缩将含药血液泵入肺静脉，流经肺部毛细血管网时动脉血变成静脉血，随后经肺动脉流回左心房。',
      },
      {
        id: 's3',
        label: '第3步：左心房内的含药动脉血穿过房室瓣进入心肌壁最厚的左心室，至此药液第2次经过心脏。',
      },
      {
        id: 's4',
        label: '第4步：左心室收缩将含药动脉血泵入主动脉，经各级动脉最终送达膝关节毛细血管处发挥消炎作用。',
      },
    ],
    error_step_id: 's2',
    correction_options: [
      {
        key: 'A',
        label: '第2步应改为：右心室将含药血液直接泵入主动脉，无需经过肺部即可直接流回左心房',
        misconception: '以为去膝关节可以抄近路，从右心室直接进主动脉。',
      },
      {
        key: 'B',
        label: '第2步应改为：右心室收缩将含药静脉血泵入肺动脉，流经肺部毛细血管网时静脉血变成动脉血，随后经肺静脉流回左心房',
      },
      {
        key: 'C',
        label: '第2步应改为：右心室收缩将含药血液泵入肺动脉，流经肺部毛细血管网时动脉血变成静脉血，随后经肺静脉流回右心房',
        misconception: '记住了两条肺血管的名字，却把肺里得到氧想成失去氧。',
      },
      {
        key: 'D',
        label: '第2步应改为：右心室收缩将含药血液泵入上、下腔静脉，经肺部换气后由肺动脉直接流回左心室',
        misconception: '把送血回心的腔静脉当成了心室的出口。',
      },
    ],
    correct_option: 'B',
    misconception_hint: '核对血液从哪里去肺、在肺里怎样变化、从哪里回心。',
    solving_tip: '从手背一路跟着血走，重点看右心室的出口和左心房的入口。',
    explanation: '①手背静脉里的药物随血经上腔静脉回到右心房，再到右心室，第1步对。②第2步把肺动脉和肺静脉写反了。离开右心室走肺动脉，在肺里得到氧，静脉血变成动脉血。③血液随后经肺静脉流回左心房。最早错在第2步，血管、血液变化和回到的心房都写对的是B。',
    pitfall_summary: '别只改两条血管的名字。还要检查在哪儿得到氧，最后回哪个心房。',
    core_understanding: '从手臂回来的血先进入右心，再经过肺到左心，才能从主动脉流向膝关节。',
    extension_tip: '如果只问药物第一次到达肺部毛细血管，已经过哪些心腔？（答：右心房和右心室。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '肺循环标准路径：右心室(静脉血)→肺动脉→肺部毛细血管网(静脉血变动脉血)→肺静脉→左心房',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-respiration-circulation.10',
    topic_id: 'bio.human-respiration-circulation',
    role: 'practice',
    question_type: 'choice',
    prompt: '中医“切脉”时，手指按在病人手腕外侧的桡骨附近，能感到一下一下的跳动。这里按的血管是（  ）',
    options: [
      {
        key: 'A',
        label: '静脉',
        misconception: '把手背上看得见的“青筋”和手腕处的脉搏弄混了，静脉里血流平缓，摸不到明显跳动。',
      },
      {
        key: 'B',
        label: '毛细血管',
        misconception: '毛细血管极细，分布在组织里，手指根本摸不到。',
      },
      {
        key: 'C',
        label: '动脉',
      },
      {
        key: 'D',
        label: '神经',
        misconception: '以为跳动是神经在传递信号，其实脉搏是血管壁随心跳扩张和回缩。',
      },
    ],
    correct_option: 'C',
    solving_tip: '想一想：哪种血管离心脏“近”，会随着心脏一下一下地跳动？',
    explanation:
      '①心脏收缩时，把血液射入动脉，动脉壁随之扩张；心脏舒张时，动脉壁又弹回。②动脉随心跳一张一缩，这种跳动叫脉搏，所以脉搏的次数和心跳次数相同。③切脉时按的是桡动脉，所以选C。④静脉血流比较平缓，毛细血管摸不到，神经不是血管。',
    pitfall_summary: '容易以为看得见的“青筋”就是能摸到脉搏的血管。“青筋”是静脉，摸脉搏要找动脉。',
    core_understanding: '动脉管壁厚、弹性大，血流速度快，会随心脏的收缩和舒张而产生脉搏。',
    extension_tip: '追问：一个人的心率是每分钟75次，他的脉搏是每分钟多少次？（答：也是75次。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '七下第四单元第四章血流的管道—血管：动脉管壁厚、弹性大，随心脏收缩舒张产生脉搏，中医切脉按的是桡动脉；脉率与心率相同',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-respiration-circulation.11',
    topic_id: 'bio.human-respiration-circulation',
    role: 'practice',
    question_type: 'true_false',
    prompt: '判断正误：人呼出的气体中，二氧化碳的含量比氧气的含量还要多。',
    correct_boolean: false,
    solving_tip: '回想课本里吸入气体和呼出气体成分的比较表：呼出气里氧气大约还剩多少？',
    explanation:
      '①人吸入的空气中，氧气约占21%，二氧化碳约占0.03%。②呼出的气体中，氧气减少到约16%，二氧化碳增加到约4%。③虽然二氧化碳增多了，但呼出气中氧气仍然比二氧化碳多得多。④所以说法错误。',
    pitfall_summary: '容易以为呼出的气体主要是二氧化碳。实际上呼出气体中含量最多的仍是氮气，氧气也比二氧化碳多。',
    core_understanding: '人体只利用了吸入氧气中的一部分，组织细胞产生的二氧化碳随呼气排出，所以呼出气体中氧气减少、二氧化碳增多。',
    extension_tip: '追问：为什么人工呼吸时，施救者呼出的气体还能帮助病人？（答：呼出的气体中仍含有约16%的氧气。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '七下第四单元第三章人体的呼吸：吸入气体氧气约21%、二氧化碳约0.03%，呼出气体氧气约16%、二氧化碳约4%',
    },
    verify: V,
  },
  {
    id: 'q.bio.human-respiration-circulation.12',
    topic_id: 'bio.human-respiration-circulation',
    role: 'practice',
    question_type: 'error_spot',
    prompt: '小军整理了血液中三种血细胞的笔记。请找出最先出错的一条，并选出正确的改法。',
    steps: [
      { id: 's1', label: '第一条：血液由血浆和血细胞组成，血细胞包括红细胞、白细胞和血小板。' },
      { id: 's2', label: '第二条：红细胞里富含血红蛋白，能运输氧。红细胞或血红蛋白过少会引起贫血。' },
      { id: 's3', label: '第三条：白细胞能吞噬病菌。身体某处发炎时，血液中的白细胞数量会明显减少。' },
      { id: 's4', label: '第四条：血小板能止血，并加速血液凝固。' },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label: '第二条应改为：红细胞的主要功能是吞噬病菌',
        misconception: '把红细胞和白细胞的功能弄反了。',
      },
      {
        key: 'B',
        label: '第三条应改为：身体某处发炎时，血液中的白细胞数量会增多',
      },
      {
        key: 'C',
        label: '第四条应改为：血小板能运输二氧化碳',
        misconception: '把运输气体的功能安到了血小板身上。',
      },
      {
        key: 'D',
        label: '第一条应改为：血细胞只有红细胞一种',
        misconception: '因为血液是红色的，就以为里面只有红细胞。',
      },
    ],
    correct_option: 'B',
    solving_tip: '想一想白细胞的工作是什么。身体里有病菌时，它们应该变多还是变少？',
    explanation:
      '①第一、二条正确：血液由血浆和血细胞组成；红细胞含血红蛋白，运输氧，过少会贫血。②第三条：白细胞能吞噬病菌，对人体有防御和保护作用。身体发炎时，白细胞会增多，去消灭病菌。笔记写成“减少”，是最先出错的一条。③第四条：血小板能止血和加速凝血，正确。所以选B。',
    pitfall_summary: '容易把“发炎”和“抵抗力下降”联系起来，以为白细胞减少。实际上发炎时白细胞增多，验血时这是判断炎症的依据之一。',
    core_understanding: '三种血细胞分工明确：红细胞运氧，白细胞防御，血小板止血凝血。',
    extension_tip: '追问：医生常通过验血判断是否有炎症，主要看哪种血细胞的数量？（答：白细胞。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '七下第四单元第四章流动的组织—血液：红细胞含血红蛋白运输氧，过少致贫血；白细胞吞噬病菌，有炎症时数量增多；血小板止血和加速凝血',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'bio-g7b-human-nutr-circ-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
