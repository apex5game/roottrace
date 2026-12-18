import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'confirmed',
  reviewer: 'RootTrace 课程扩充教研组（逐题确认）',
  date: '2026-12-10',
};

export const TOPICS: Topic[] = [
  {
    id: 'bio.hormones-infectious-immunity',
    subject: 'biology',
    name: '激素调节、传染病预防与免疫健康生活',
    grade: 8,
    stage: '初中',
    module: 'bio_human_health',
    standard:
      '结合实例说明内分泌系统通过激素参与生命活动调节，区分传染病流行的三个基本环节与三项预防措施，辨析非特异性免疫与特异性免疫及免疫规划原理，掌握安全用药、心肺复苏与血管止血急救方法及健康生活方式',
    curriculum_ref:
      '《义务教育生物学课程标准（2022年版）》主题五“人体生理与健康”：内分泌系统与激素调节、传染病与免疫规划、用药急救与健康生活（人教版（2024）生物学八年级上册第四单元《人体生理与健康（二）》第六章第4节《激素调节》P27–32、第七章《健康地生活》P33–73）',
    mastery:
      '能区分外分泌腺与无导管的内分泌腺（含胰腺双重属性），准确辨析生长激素、甲状腺激素与胰岛素分泌异常症及胰岛素注射原因；能精准匹配传染病三个环节与三项预防措施、人体三道防线与两类免疫及抗原抗体概念，掌握OTC标识、抗生素适用范围、30:2心肺复苏及动静脉止血位置',
    verify: V,
    study_guide: {
      concept_plain: '跑步前还没迈步，心跳怎么就快了？神经系统在指挥身体，激素也在帮忙。激素是随血液送到身体各处、调节生命活动的物质。面对流感，我们既可以减少接触病毒的机会，也可以靠免疫系统抵抗病毒。学会区分这两种办法，就知道为什么接种疫苗后还要注意通风。',
      core_rules: [
        '内分泌腺没有导管，分泌的激素直接进入附近的毛细血管。垂体分泌的生长激素促进生长，胰岛分泌的胰岛素能降低血糖。',
        '能散播病原体的人或动物叫传染源，病原体是引起传染病的病毒、细菌等。隔离患者是控制传染源，通风是切断传播途径，接种疫苗是保护易感人群。',
        '皮肤和黏膜是第一道防线，体液中的杀菌物质和吞噬细胞是第二道。它们生来就能对付多种病原体，叫非特异性免疫。',
        '第三道防线主要由免疫器官和免疫细胞组成。能刺激人体产生抗体的物质叫抗原，抗体是能与相应抗原结合的特殊蛋白质。'
      ],
      steps: [
        '看激素从哪里来、起什么作用。比如胰岛素不足时，血糖可能升高。',
        '找出谁在散播病原体、通过什么传开、谁容易感染，再看预防措施针对哪一处。',
        '分清防御作用是否专门针对某种病原体。接种疫苗后逐渐形成的这种专门防御叫特异性免疫。',
        '看清药品说明书上的用途和用量。遇到紧急情况，先确保现场安全，及时拨打120求助。'
      ],
      pitfall: '别把疫苗当成现成的抗体。接种麻疹疫苗是让身体学会自己产生相应抗体。发热也不等于细菌感染，不能自行服用抗生素来治流感。',
      parent_tip: '一起看课本里的药盒图片。请孩子找出 OTC 标志，再找找用法用量和有效期写在哪里。OTC 表示非处方药，使用时也要遵照说明书。',
      worked_example: {
        problem: '学校发现甲流病例后，安排患病同学居家隔离，课间开窗通风，还提醒大家按建议接种流感疫苗。这三项措施各有什么用？青霉素能直接杀死甲流病毒吗？',
        walkthrough: [
          '第一步：找出病毒从哪里来。患病同学能散播病毒，让患病同学居家隔离就是控制传染源。',
          '第二步：看病毒怎样传开。开窗让室内外空气流通，减少空气中的病毒，属于切断传播途径。',
          '第三步：看谁得到了保护。接种疫苗能帮助容易感染的人建立特异性免疫。青霉素能对付某些细菌，不能杀死流感病毒。'
        ],
        answer: '依次是控制传染源、切断传播途径、保护易感人群。青霉素不能直接杀死甲流病毒。'
      },
      mistake_contrast: {
        wrong: '清理积水是控制登革热的传染源，因为蚊子会传病。',
        correct: '清理积水能减少伊蚊繁殖，属于切断传播途径。',
        analysis: '登革热患者可以成为传染源，伊蚊是传播病毒的媒介。判断时想一想，清理积水减少的是患者，还是传播病毒的蚊子？'
      },
      quick_checks: [
        { question: '为什么跑步前心跳加快不只是激素的作用？', answer: '神经系统也参与调节，还能促使肾上腺分泌肾上腺素。' },
        { question: '按规定的程序有计划、有组织地接种疫苗，叫什么？', answer: '叫免疫规划，目的是提高人群对相应传染病的免疫水平。' }
      ]
    },
  },
  {
    id: 'bio.ecosystem-foodchain-biosphere',
    subject: 'biology',
    name: '生物与环境、生态系统结构功能与生态安全',
    grade: 8,
    stage: '初中',
    module: 'bio_plants_ecology',
    standard:
      '识别影响生物生活的非生物因素与生物因素并说明生物与环境的相互作用，阐明生态系统的组成成分、食物链和食物网中的物质循环与能量流动规律及有毒物质富集效应，理解生态系统的自我调节能力限度、生物圈范围与维护国家生态安全的意义',
    curriculum_ref:
      '《义务教育生物学课程标准（2022年版）》学习主题（三）“生物与环境”：生态因素、生态系统结构功能与生物圈、生态安全（人教版（2024）生物学八年级上册第五单元《生物与环境》第一章《生态系统》P74–103、第二章《生态安全》P104–120）',
    mastery:
      '能准确判断光、温度、水等非生物因素及捕食、竞争等生物关系，辨析生态系统完整定义的生物与非生物两部分；严格按四大铁律书写并计数食物链，解释能量单向递减与有毒物质沿食物链逐级富集规律，比较不同生态系统的自我调节能力，掌握生物圈范围、“地球之肾/之肺”称号及生态安全措施',
    verify: V,
    study_guide: {
      concept_plain: '池塘里只有鱼和水草就够了吗？鱼要呼吸，水草需要光，池底还有分解枯叶的微生物。在一定范围内，生物和环境相互作用形成的整体叫生态系统。弄清这些联系，才能解释为什么池水受污染，连岸边捕鱼的鸟也可能受害。',
      core_rules: [
        '阳光、温度等是非生物因素，其他生物是生物因素。环境影响生物，生物也能改变环境，例如大树能给地面遮阴。',
        '绿色植物能制造有机物，是生产者。取食其他生物的动物是消费者，把遗体中的有机物分解成无机物的细菌和真菌等是分解者。',
        '食物链表示吃与被吃的关系，如草→兔→鹰。箭头指向吃的一方，多条食物链相互交错就组成食物网。',
        '能量沿食物链逐级减少，某些难分解、难排出的污染物却能逐级积累。生物体内这类物质的浓度沿食物链升高，叫生物富集。'
      ],
      steps: [
        '圈出题目给的范围，检查有没有把生物和它们生活的环境都算进去。',
        '找出能自己制造有机物的生产者，再按谁吃谁画箭头。',
        '沿箭头一直画到题中没有其他动物吃它为止。遇到分岔，每条路都要走一遍。',
        '看清要比较的是每一级获得的总能量，还是某种污染物在体内的浓度。'
      ],
      pitfall: '不要把阳光写在食物链开头。它能提供能量，却不是被吃的生物。也不能由总能量多推出个体一定多，一棵树就能养活许多昆虫。',
      parent_tip: '请孩子给青草、羊、狼排个顺序，边画箭头边说“谁被谁吃”。青草→羊→狼，箭头指向吃它的生物。阳光提供能量，腐生细菌分解残体，它们都不写进这条捕食食物链。',
      worked_example: {
        problem: '稻田里，稗草和水稻争夺阳光和水。蝗虫吃水稻，青蛙吃蝗虫，蛇吃青蛙。两种植物是什么关系？写出这条食物链。如果青蛙突然减少，短期内蝗虫数量可能怎样变化？',
        walkthrough: [
          '第一步：看两种植物需要什么。它们都要争夺有限的阳光和水，彼此是竞争关系。',
          '第二步：从能制造有机物的水稻开始。蝗虫吃水稻，箭头就从水稻指向蝗虫，再接上青蛙和蛇。',
          '第三步：找出谁吃蝗虫。青蛙减少后，被吃掉的蝗虫可能减少。其他条件不变时，短期内蝗虫可能增多。'
        ],
        answer: '稗草和水稻相互竞争。食物链是水稻→蝗虫→青蛙→蛇。短期内蝗虫可能增多。'
      },
      mistake_contrast: {
        wrong: '稻田里所有的生物合起来就是这个生态系统。',
        correct: '还要包括阳光、水、空气和土壤等非生物部分。',
        analysis: '“所有生物”听起来很全，却没有包括环境。想一想没有水和阳光，水稻还能不能正常生长，就知道少算了什么。'
      },
      quick_checks: [
        { question: '地球上最大的生态系统是什么？', answer: '生物圈，也就是地球上所有生物和它们生存环境的总和。' },
        { question: '森林能自己调节，能不能一直砍树？', answer: '不能。生态系统的自我调节能力有限，过度砍伐会破坏生态平衡。' }
      ]
    },
  },
];

export const DEPENDENCIES: Dependency[] = [
  {
    from: 'bio.microbes-classification',
    to: 'bio.hormones-infectious-immunity',
    strength: 'soft',
    reason:
      '辨析传染病的病原体（细菌、真菌、病毒、寄生虫）并理解抗生素为何只能杀灭细菌而对病毒性流感无效，必须先掌握细菌与病毒的结构差异',
    verify: V,
  },
  {
    from: 'bio.human-respiration-circulation',
    to: 'bio.hormones-infectious-immunity',
    strength: 'soft',
    reason:
      '理解激素直接进入毛细血管随血液输送、白细胞吞噬病菌防御，以及动脉出血按近心端、静脉出血按远心端止血，直接依赖血液成分与血管血流方向知识',
    verify: V,
  },
  {
    from: 'bio.sensory-nervous-movement',
    to: 'bio.hormones-infectious-immunity',
    strength: 'soft',
    reason:
      '人体的各项生命活动主要受到神经系统的调节，同时也受到激素调节的影响，神经与激素共同维持内环境协调',
    verify: V,
  },
  {
    from: 'bio.microbes-classification',
    to: 'bio.ecosystem-foodchain-biosphere',
    strength: 'soft',
    reason:
      '理解腐生细菌和真菌在生态系统中扮演分解者角色，将动植物遗体分解成二氧化碳、水和无机盐归还环境，依赖微生物营养方式知识',
    verify: V,
  },
  {
    from: 'bio.transpiration-photosynthesis-respiration',
    to: 'bio.ecosystem-foodchain-biosphere',
    strength: 'soft',
    reason:
      '绿色植物作为生产者通过光合作用将太阳能固定在有机物中并维持碳氧平衡，是整个生态系统物质循环与能量流动的起点',
    verify: V,
  },
];

export const QUESTIONS: Question[] = [
  // ==================== Topic 1: bio.hormones-infectious-immunity ====================
  {
    id: 'q.bio.hormones-infectious-immunity.1',
    topic_id: 'bio.hormones-infectious-immunity',
    role: 'primary',
    question_type: 'choice',
    prompt: '下列关于人体内分泌腺及激素调节异常症的叙述，完全正确的一项是（ ）',
    options: [
      { key: 'A', label: '内分泌腺具有导管，其分泌的激素经导管排入消化道后再进入血液循环发挥作用', misconception: '以为所有腺体都像唾液腺一样有导管。' },
      { key: 'B', label: '幼年时垂体分泌的生长激素不足，可能使人长大后身材矮小，但智力发育正常' },
      { key: 'C', label: '饮水和食物中长期缺碘会导致甲状腺激素合成过多，从而引发地方性甲状腺肿（俗称大脖子病）', misconception: '看到甲状腺肿大就以为它制造的激素也多。' },
      {
        key: 'D',
        label: '当短跑运动员在起跑线等待发令枪响时心跳加速、面红耳赤，这只受肾上腺素调节，与神经系统无关',
        misconception: '想到紧张时会分泌肾上腺素，就忘了神经也在调节。'
      }
    ],
    correct_option: 'B',
    solving_tip: '先看腺体有没有导管，再看哪种激素能促进身体长高。',
    explanation: '①内分泌腺没有导管，激素能进入血液，所以A不对。垂体分泌的生长激素不足会影响长高，不一定影响智力。②碘是合成甲状腺激素的原料，缺碘可能造成合成不足，C说反了。③紧张时神经系统也参与调节心跳，D漏掉了它。所以选B。',
    pitfall_summary: '身材矮小有多种原因，不能只凭身高判断缺哪种激素。',
    core_understanding: '激素随血液运输，不同激素调节的生命活动不完全相同。',
    extension_tip: '汗腺有导管吗？（答：有，汗液经导管排到皮肤表面。）',
    math_check: { kind: 'rule_verified', rule_note: '依据人教版八上第六章第4节激素调节：幼年生长激素不足患侏儒症且智力正常，内分泌腺无导管' },
    verify: V
  },
  {
    id: 'q.bio.hormones-infectious-immunity.2',
    topic_id: 'bio.hormones-infectious-immunity',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt: '按免疫规划接种乙肝疫苗后，人体会产生相应的抗体。疫苗中起这种刺激作用的成分相当于______。（填“抗原”或“抗体”）',
    accepted_answers: [ '抗原' ],
    placeholder: '请填写“抗原”或“抗体”',
    misconception_hint: '别看到“抵抗病毒”就填抗体，要看问的是刺激物还是身体的产物。',
    solving_tip: '先分清接种时送进身体的是什么，之后身体又制造了什么。',
    explanation: '①免疫规划是按规定的程序有计划、有组织地进行预防接种。②乙肝疫苗中的特定成分能刺激人体产生相应的抗体，这种刺激物叫抗原。③抗体是人体受刺激后产生的特殊蛋白质。题目问的是刺激物，所以填“抗原”。',
    pitfall_summary: '别看到“抵抗病毒”就填抗体，要看问的是刺激物还是身体的产物。',
    core_understanding: '抗原能引起免疫反应，抗体能与相应的抗原结合。',
    extension_tip: '接种乙肝疫苗能代替麻疹疫苗吗？（答：不能，两者针对的病原体不同。）',
    math_check: { kind: 'rule_verified', rule_note: '八上第七章第二节：乙肝疫苗中的抗原能刺激人体产生相应抗体。' },
    verify: V
  },
  {
    id: 'q.bio.hormones-infectious-immunity.3',
    topic_id: 'bio.hormones-infectious-immunity',
    role: 'practice',
    question_type: 'choice',
    prompt: '下列关于传染病预防、安全用药及探究“酒精对水蚤心率的影响”实验的说法，正确的是（ ）',
    options: [
      { key: 'A', label: '非洲猪瘟流行期间对患病生猪进行无害化扑杀处理，该措施在预防传染病中属于切断传播途径', misconception: '觉得不让病毒传开就都叫切断传播途径。' },
      {
        key: 'B',
        label: '药盒上印有“OTC”标识的药品属于处方药，必须凭执业医师或执业助理医师开的处方才可购买服用',
        misconception: '把药盒上的英文标志当成了需要处方的提醒。'
      },
      {
        key: 'C',
        label: '在“探究酒精对水蚤心率的影响”实验中，只用 1 只水蚤依次测完清水和各浓度酒精即可，无需重复取平均值',
        misconception: '觉得一直用同一只水蚤就能消除所有偶然影响。'
      },
      { key: 'D', label: '酒精浓度较高时，水蚤的心率可能下降，甚至停止心跳' }
    ],
    correct_option: 'D',
    solving_tip: '先想患病生猪能不能传病，再看实验能不能只做一次。',
    explanation: '①患病生猪能散播病原体，处理病猪是控制传染源，A分类不对。OTC是非处方药的标志，B说反了。②只用一只水蚤，结果可能受个体差异影响，C不可靠。③较高浓度的酒精会抑制水蚤的心跳，严重时心跳会停止，所以选D。',
    pitfall_summary: '同一只水蚤连续接触几种溶液，前一次处理还可能影响后一次。',
    core_understanding: '比较不同浓度酒精的影响，要用多只情况相近的水蚤重复实验。',
    extension_tip: '清水组有什么用？（答：用来比较没有酒精时水蚤的心率。）',
    math_check: { kind: 'rule_verified', rule_note: '八上第七章：较高浓度的酒精可抑制水蚤心跳；OTC表示非处方药。' },
    verify: V
  },
  {
    id: 'q.bio.hormones-infectious-immunity.4',
    topic_id: 'bio.hormones-infectious-immunity',
    role: 'practice',
    question_type: 'true_false',
    prompt: '一位同学说：“疟原虫和传播疟疾的按蚊都是传染源。得了流感，吃头孢类抗生素就能直接杀死流感病毒。”这两句话都对吗？',
    correct_boolean: false,
    misconception_hint: '会传播病原体不等于就是传染源，要分清患者和传播媒介。',
    solving_tip: '把引起疾病的生物和传播它的动物分开，再看药物对谁有效。',
    explanation: '①疟原虫能引起疟疾，是病原体。按蚊叮咬时可以传播疟原虫，是传播媒介。②能散播疟原虫的疟疾患者才是这里的传染源。③头孢类抗生素能对付某些细菌，却不能杀死流感病毒。两句话都不对，所以判断为错。',
    pitfall_summary: '会传播病原体不等于就是传染源，要分清患者和传播媒介。',
    core_understanding: '病原体有不同种类，针对细菌的药物不能直接治疗病毒感染。',
    extension_tip: '清理积水减少蚊子繁殖属于哪类措施？（答：切断传播途径。）',
    math_check: { kind: 'rule_verified', rule_note: '疟原虫为病原体、按蚊为传播媒介（非传染源），头孢类抗生素对流感病毒无效，命题为假' },
    verify: V
  },
  {
    id: 'q.bio.hormones-infectious-immunity.5',
    topic_id: 'bio.hormones-infectious-immunity',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '下列关于人体腺体功能、三道免疫防线及外伤出血急救的叙述中，科学正确的有哪些？（多选）',
    options: [
      { key: 'A', label: '胰腺既具有通过导管分泌胰液的外分泌部，又具有无导管、直接将胰岛素分泌入毛细血管的内分泌部（胰岛）' },
      {
        key: 'B',
        label: '幼年时期甲状腺激素分泌严重不足会导致侏儒症，患者身材矮小但智力发育完全正常',
        misconception: '只记住两种激素不足都会影响长高，没分清对智力发育的影响。'
      },
      { key: 'C', label: '呼吸道黏膜上纤毛清扫异物属于第一道防线，血液中吞噬细胞吞噬病菌属于第二道防线，两者均属非特异性免疫' },
      { key: 'D', label: '小腿外伤时若鲜红色血液从伤口喷射而出，说明动脉血管出血，应立即按压伤口的近心端止血并拨打 120' }
    ],
    correct_options: [ 'A', 'C', 'D' ],
    misconception_hint: '两种激素不足都可能影响身高，别漏看题目对智力发育的描述。',
    solving_tip: '先分别追踪胰液和胰岛素的去向，再看各道防线在哪里起作用。',
    explanation: '①胰液经导管进入小肠，胰岛素进入血液，A对。幼年严重缺乏甲状腺激素还会影响智力发育，B不对。②黏膜上的纤毛和血液中的吞噬细胞分别属于第一、二道防线，都能抵抗多种病原体，C对。③动脉把血送离心脏，按课本要压迫靠近心脏的一端并呼救，D对。选A、C、D。',
    pitfall_summary: '两种激素不足都可能影响身高，别漏看题目对智力发育的描述。',
    core_understanding: '同一个器官可以有不同的分泌功能，胰液和胰岛素走的路就不同。',
    extension_tip: '血液里的吞噬细胞能对付多种病菌吗？（答：能，属于非特异性免疫。）',
    math_check: { kind: 'rule_verified', rule_note: 'A胰腺双重腺体、C一二道防线非特异性免疫、D动脉近心端止血均正确；B呆小病误写为侏儒症错误' },
    verify: V
  },
  {
    id: 'q.bio.hormones-infectious-immunity.6',
    topic_id: 'bio.hormones-infectious-immunity',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt: '在成人心肺复苏模拟训练中，每轮做30次胸外按压，再做2次人工呼吸。一名同学完成了3轮，共按压90次。一共做了多少次人工呼吸？',
    correct_value: '6',
    unit: '次',
    input_hint: '请输入纯整数，无需填写单位',
    solving_tip: '先用按压总次数算出做了几轮，再看每轮要吹气几次。',
    explanation: '①按题目给的训练要求，每按压30次，接着做2次人工呼吸，这才是一轮。②用按压总次数除以每轮的按压次数，90÷30＝3，正好完成3轮。③每轮做2次人工呼吸，3×2＝6，所以共做6次。',
    pitfall_summary: '别把3轮直接当成3次人工呼吸，每轮还要乘以2。',
    core_understanding: '按压与人工呼吸的次数比是30∶2，计算时两种次数要对应同样多的轮数。',
    extension_tip: '在模拟人上按相同比例练习5轮，共按压几次？（答：5×30＝150次。）',
    math_check: { kind: 'rational_eval', expression: '(90 / 30) * 2', expected: '6' },
    verify: V
  },
  {
    id: 'q.bio.hormones-infectious-immunity.7',
    topic_id: 'bio.hormones-infectious-immunity',
    role: 'practice',
    question_type: 'step_order',
    prompt: '请将健康儿童按免疫规划接种麻疹疫苗后，体内建立特异性免疫并抵御日后麻疹病毒入侵的四个生理阶段按时间先后排序：',
    items: [
      { id: 's1', label: '疫苗抗原被清除后，人体保留产生该特定抗体的记忆能力，获得针对麻疹病毒的特异性免疫力' },
      { id: 's2', label: '医护人员给儿童接种含减毒麻疹病毒的疫苗' },
      { id: 's3', label: '日后再次接触麻疹病毒时，身体能更快地产生大量相应抗体，降低发病风险' },
      { id: 's4', label: '疫苗作为抗原刺激人体第三道防线的淋巴细胞，促使其增殖并产生专门针对麻疹病毒的特定抗体' }
    ],
    correct_order: [ 's2', 's4', 's1', 's3' ],
    misconception_hint: '疫苗用的是减毒病毒，别把接种和以后接触致病病毒当成同一次。',
    solving_tip: '先找到接种那一步，把第一次产生抗体和以后再次反应分开。',
    explanation: '①接种疫苗后，疫苗里的抗原刺激淋巴细胞，人体开始产生相应的抗体。②抗原被清除后，身体还能记住怎样对付这种病毒。③以后再遇到麻疹病毒，身体能更快作出反应。所以先接种，再产生抗体，接着保留记忆，最后是再次抵抗病毒。',
    pitfall_summary: '疫苗用的是减毒病毒，别把接种和以后接触致病病毒当成同一次。',
    core_understanding: '特异性免疫能记住特定抗原，再次遇到时通常反应更快。',
    extension_tip: '接种后是不是一定不会得麻疹？（答：不是，接种能降低发病风险。）',
    math_check: { kind: 'rule_verified', rule_note: '免疫规划时序唯一：接种疫苗输入抗原(s2)→刺激淋巴细胞产抗体(s4)→保留特异性免疫能力(s1)→日后真病毒入侵快速清除(s3)' },
    verify: V
  },
  {
    id: 'q.bio.hormones-infectious-immunity.8',
    topic_id: 'bio.hormones-infectious-immunity',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请把每种情况和相应的预防措施或疾病配对。',
    left_items: [
      { id: 'l1', label: '将有传染性的肺结核患者隔离治疗' },
      { id: 'l2', label: '餐饮具严格高温消毒，并在夏秋季清理积水消灭蚊蝇' },
      { id: 'l3', label: '组织社区老年人积极参加体育锻炼并按时接种流感疫苗' },
      { id: 'l4', label: '婴幼儿时期甲状腺激素分泌严重不足导致的生长发育障碍' }
    ],
    right_options: [
      { id: 'r1', label: '切断传播途径' },
      { id: 'r2', label: '呆小病' },
      { id: 'r3', label: '控制传染源' },
      { id: 'r4', label: '侏儒症' },
      { id: 'r5', label: '保护易感人群' }
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r1' },
      { left_id: 'l3', right_id: 'r5' },
      { left_id: 'l4', right_id: 'r2' }
    ],
    misconception_hint: '不要看到“医院”就选保护易感人群，先看隔离的是谁。',
    solving_tip: '先看措施针对患者、传播环境还是容易感染的人，再看缺少哪种激素。',
    explanation: '①隔离能传病的患者，是控制传染源。消毒餐具和灭蚊是为了阻断传播，属于切断传播途径。②锻炼和接种疫苗都是为了增强抵抗力，属于保护易感人群。③幼年严重缺乏甲状腺激素会影响身体和智力发育，配呆小病。侏儒症对应的是幼年生长激素不足。',
    pitfall_summary: '不要看到“医院”就选保护易感人群，先看隔离的是谁。',
    core_understanding: '预防措施按它直接作用的对象分类，不是按采取措施的地点分类。',
    extension_tip: '给易感儿童接种麻疹疫苗属于哪一类？（答：保护易感人群。）',
    math_check: { kind: 'rule_verified', rule_note: '隔离病人→控制传染源，消毒灭蚊蝇→切断传播途径，锻炼打疫苗→保护易感人群，幼年缺甲状腺激素→呆小病' },
    verify: V
  },
  {
    id: 'q.bio.hormones-infectious-immunity.9',
    topic_id: 'bio.hormones-infectious-immunity',
    role: 'practice',
    question_type: 'error_spot',
    prompt: '医生确认王爷爷的胰岛素分泌不足，开了胰岛素注射液。王爷爷修剪花木时又划伤了前臂。小华写的笔记最先错在哪一步？应该怎样改？',
    steps: [
      { id: 's1', label: '第一步：胰岛没有导管，分泌的胰岛素能进入血液。' },
      { id: 's2', label: '第二步：把医生开的胰岛素注射液改为口服，也能起到同样的降血糖作用。' },
      { id: 's3', label: '第三步：皮肤受伤后，体液中的杀菌物质和吞噬细胞能抵抗病菌，属于第二道防线。' },
      { id: 's4', label: '第四步：如果伤口大量出血，应立即呼救，请人拨打120，并用干净的敷料压迫伤口止血。' }
    ],
    error_step_id: 's2',
    correction_options: [
      { key: 'A', label: '应将步骤二改为：糖尿病是甲状腺激素分泌不足引起的，王爷爷每天多吃海带补碘即可降低血糖', misconception: '以为所有激素分泌不足都能靠补碘解决。' },
      { key: 'B', label: '应将步骤二改为：口服胰岛素胶囊的同时再加服阿莫西林等抗生素，就能保护胰岛素不被胃液破坏', misconception: '以为抗生素能阻止消化酶分解蛋白质。' },
      { key: 'C', label: '应将步骤二改为：胰岛素由胰腺通过导管排入小肠才能降血糖，因此必须空腹大量饮水冲服胰岛素片剂', misconception: '以为胰腺分泌的东西都要先进入小肠。' },
      { key: 'D', label: '胰岛素是蛋白质，口服会被消化。应按医嘱使用胰岛素注射液' }
    ],
    correct_option: 'D',
    misconception_hint: '不能因为药名相同就自行改用法，药物进入身体的方式很重要。',
    solving_tip: '先看医生开的药是什么剂型，再想蛋白质进入消化道会怎样。',
    explanation: '①胰岛没有导管，胰岛素可以进入血液，第一步对。②第二步就错了。胰岛素是蛋白质，口服后会被消化酶分解，不能把注射液改成口服。③A补碘不能代替胰岛素，B的抗生素不能防止蛋白质被消化，C把胰岛素当成了胰液。应遵医嘱注射，选D。',
    pitfall_summary: '不能因为药名相同就自行改用法，药物进入身体的方式很重要。',
    core_understanding: '蛋白质在消化道内会被分解，胰岛素注射液口服不能达到预期效果。',
    extension_tip: '胰腺分泌的哪种液体会经导管进入小肠？（答：帮助消化食物的胰液。）',
    math_check: { kind: 'rule_verified', rule_note: '八上第六章第四节：胰岛素是蛋白质，注射液不能改为口服，第二步应选D纠正。' },
    verify: V
  },
  {
    id: 'q.bio.hormones-infectious-immunity.10',
    topic_id: 'bio.hormones-infectious-immunity',
    role: 'practice',
    question_type: 'choice',
    prompt: '学校制作预防艾滋病的宣传栏。下面哪种情况可能传播艾滋病病毒（HIV）？',
    options: [
      { key: 'A', label: '和感染者握手', misconception: '担心握手时病毒能直接穿过完好的皮肤。' },
      { key: 'B', label: '和感染者在同一张桌子上吃饭', misconception: '以为所有传染病都能通过一起吃饭传播。' },
      { key: 'C', label: '被刚叮咬过感染者的蚊子叮咬', misconception: '想到蚊子会吸血，就以为它也能传播HIV。' },
      { key: 'D', label: '与感染者共用未经消毒、沾有血液的注射针具' }
    ],
    correct_option: 'D',
    math_check: { kind: 'rule_verified', rule_note: '八上第七章第二节：HIV可经血液、性接触和母婴途径传播，握手、共餐和蚊虫叮咬不传播HIV。' },
    verify: V,
    solving_tip: '先找有没有可能把带病毒的血液直接带进另一人体内。',
    explanation: '①HIV可通过血液、性接触和母婴途径传播。A握手和B同桌吃饭都是普通日常接触，不传播HIV。②蚊虫叮咬也不会传播HIV，所以C不对。③共用未消毒的针具可能把带病毒的血液带进另一人体内，属于血液传播，选D。',
    pitfall_summary: '不要因为蚊子能传播疟疾，就认为所有传染病都能通过蚊子传播。',
    core_understanding: '不同病原体的传播途径不同，普通的学习和生活接触不会传播HIV。',
    extension_tip: '和感染者一起上课会传播HIV吗？（答：不会，可以正常相处。）'
  },
  {
    id: 'q.bio.hormones-infectious-immunity.11',
    topic_id: 'bio.hormones-infectious-immunity',
    role: 'practice',
    question_type: 'true_false',
    prompt: '有人接触花粉后会打喷嚏、流鼻涕。若医生确认这是花粉过敏，就说明免疫反应过强也可能让人不舒服。',
    correct_boolean: true,
    math_check: { kind: 'rule_verified', rule_note: '八上第七章第二节：免疫防御功能过强可能引起过敏反应。' },
    verify: V,
    solving_tip: '先看医生确认的是花粉过敏，还是病原体引起的感染。',
    explanation: '①免疫系统能帮助人体抵抗病原体，但并不是反应越强越好。②有些人接触花粉后，身体对花粉产生过强的免疫反应，就可能出现打喷嚏、流鼻涕等症状。③医生已确认这是花粉过敏，说明免疫反应过强也会让人不适，判断为对。',
    pitfall_summary: '打喷嚏不一定就是感冒，同样的症状可能有不同原因。',
    core_understanding: '过敏反应说明免疫功能需要保持适度，反应过强也可能伤害身体。',
    extension_tip: '已知对某种花粉过敏，怎样减少发作机会？（答：尽量避免接触这种花粉。）'
  },
  {
    id: 'q.bio.hormones-infectious-immunity.12',
    topic_id: 'bio.hormones-infectious-immunity',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '把同学的表现与它最直接反映的健康方面配对。',
    left_items: [
      { id: 'l0', label: '体检时心肺功能良好' },
      { id: 'l1', label: '考试失利后能逐渐平复心情' },
      { id: 'l2', label: '转学后能和新同学分工合作' }
    ],
    right_options: [ { id: 'r0', label: '社会适应' }, { id: 'r1', label: '身体健康' }, { id: 'r2', label: '心理健康' } ],
    correct_pairs: [
      { left_id: 'l0', right_id: 'r1' },
      { left_id: 'l1', right_id: 'r2' },
      { left_id: 'l2', right_id: 'r0' }
    ],
    math_check: { kind: 'rule_verified', rule_note: '八上第七章第四节：健康包括身体、心理和社会适应方面的良好状态。' },
    verify: V,
    solving_tip: '看每个例子重点说的是器官功能、个人情绪，还是与别人相处。',
    explanation: '①心肺功能好，说明心脏和肺工作正常，最直接反映身体健康。②考试失利后能调整情绪，反映的是心理健康。③到了新班级能和同学合作，说明能适应新环境，配社会适应。三项依次是身体健康、心理健康和社会适应。',
    pitfall_summary: '与同学合作时心情也可能很好，但题目强调的是怎样融入集体。',
    core_understanding: '健康不只是没有疾病，还要看心理状态和适应社会生活的情况。',
    extension_tip: '能用合适的方法缓解紧张，主要反映哪方面？（答：心理健康。）'
  },
  // ==================== Topic 2: bio.ecosystem-foodchain-biosphere ====================
  {
    id: 'q.bio.ecosystem-foodchain-biosphere.1',
    topic_id: 'bio.ecosystem-foodchain-biosphere',
    role: 'primary',
    question_type: 'choice',
    prompt: '自然界中生物与环境时刻相互作用。下列诗句或俗语所蕴含的生态学原理，对应完全正确的一项是（ ）',
    options: [
      { key: 'A', label: '“近水楼台先得月，向阳花木易为春”——主要体现了非生物因素“水分”对花木生长发育的影响', misconception: '看到前半句有水，就以为后半句也在说水。' },
      { key: 'B', label: '“种豆南山下，草盛豆苗稀”——体现了杂草与豆苗之间相互配合、彼此有利的“合作关系”', misconception: '觉得两种植物长在一起就是在互相帮助。' },
      { key: 'C', label: '“大树底下好乘凉”和“千里之堤，溃于蚁穴”都说明生物能改变环境' },
      { key: 'D', label: '“人间四月芳菲尽，山寺桃花始盛开”——主要体现了高海拔山区“土壤肥力”差异导致桃花晚开', misconception: '觉得花开得晚是因为山上缺少肥料。' }
    ],
    correct_option: 'C',
    solving_tip: '先找出哪一方发生了变化，再看是生物还是环境让它改变。',
    explanation: '①A中“向阳”指的是光照，不是水分。B中杂草和豆苗要争夺阳光、水等资源，是竞争而不是合作。②大树遮阴使树下凉快，蚂蚁筑穴使堤坝变得不牢固，都是生物改变环境。③山上气温较低，桃花开得晚，D错在归因于土壤肥力。所以选C。',
    pitfall_summary: '别只盯着诗里的“水”字，要看描写花木的那一句说了什么。',
    core_understanding: '环境能影响生物的生长，生物的活动也会反过来改变环境。',
    extension_tip: '树根把岩石缝撑大，谁改变了谁？（答：生物改变了环境。）',
    math_check: { kind: 'rule_verified', rule_note: '依据人教版八上第五单元第一章：向阳为光、草豆为竞争、山寺桃花为温度，大树乘凉与蚁穴溃堤均为生物影响环境' },
    verify: V
  },
  {
    id: 'q.bio.ecosystem-foodchain-biosphere.2',
    topic_id: 'bio.ecosystem-foodchain-biosphere',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt: '在生态系统中，不同生物之间由于吃与被吃的关系而形成的链状结构叫作食物链。按照食物链书写规则，任何一条捕食食物链（如“草 → 兔 → 鹰”）的起点都必须是生态系统生物部分中的________（请填“生产者”“消费者”或“分解者”）。',
    accepted_answers: [ '生产者' ],
    placeholder: '请填写“生产者”“消费者”或“分解者”',
    misconception_hint: '阳光是草制造有机物时用到的能量来源，却不是食物链中的生物。',
    solving_tip: '先看草、兔、鹰中谁能利用阳光自己制造有机物。',
    explanation: '①兔吃草，鹰吃兔。沿着食物链往前找，最先为它们提供有机物的是草。②草能利用光能制造有机物，这样的生物叫生产者。兔和鹰要吃其他生物，属于消费者。③分解者主要分解遗体等，不是这条捕食食物链的起点，所以填“生产者”。',
    pitfall_summary: '阳光是草制造有机物时用到的能量来源，却不是食物链中的生物。',
    core_understanding: '课本中的捕食食物链从生产者开始，箭头指向取食它的消费者。',
    extension_tip: '池塘里水草被螺吃，螺又被鸭吃，起点是谁？（答：水草。）',
    math_check: { kind: 'rule_verified', rule_note: '依据人教版八上第五单元第一章生态系统的结构和功能：捕食食物链的起点必须是生产者' },
    verify: V
  },
  {
    id: 'q.bio.ecosystem-foodchain-biosphere.3',
    topic_id: 'bio.ecosystem-foodchain-biosphere',
    role: 'practice',
    question_type: 'choice',
    prompt: '下列四个研究对象中，能够构成一个完整生态系统的是（ ）',
    options: [
      { key: 'A', label: '内置清水、河泥、水草、小鱼且密封后放置在散射光下的透明生态瓶' },
      { key: 'B', label: '长白山自然保护区森林里生长的全部乔木、灌木、野生动物以及土壤微生物', misconception: '觉得把各种生物都数全了就等于整个森林。' },
      { key: 'C', label: '鄱阳湖湿地水域中栖息的全部鲤鱼、鲫鱼、鲢鱼等各种鱼类种群', misconception: '觉得湖里的鱼种类足够多就能自成一个系统。' },
      { key: 'D', label: '冬季大棚里刚经过高温彻底灭菌处理后的纯净营养液、空气和充足阳光', misconception: '以为具备生长条件就等于已经有生物在生活。' }
    ],
    correct_option: 'A',
    solving_tip: '先看有没有生物，再检查阳光、水等生活条件是否也算在内。',
    explanation: '①生态系统是一定范围内生物和环境组成的整体。A有水草、小鱼、河泥里的微生物，还有光和水。②B只列出了森林中的生物，C更只算了湖里的鱼，二者都没包括非生物环境。③D只有处理过的营养液、空气和阳光，缺少生物。所以选A。',
    pitfall_summary: '生物再多也不能代替环境，密封的瓶子却仍能透进光。',
    core_understanding: '判断是不是生态系统，看生物和生活环境有没有一起算进去，不看面积大小。',
    extension_tip: '一片树林里的全部鸟能组成生态系统吗？（答：不能，缺少其他生物和环境。）',
    math_check: { kind: 'rule_verified', rule_note: '生态瓶含水草(生产者)、小鱼(消费者)、河泥微生物(分解者)及水/空气/散射光(非生物部分)，构成完整生态系统' },
    verify: V
  },
  {
    id: 'q.bio.ecosystem-foodchain-biosphere.4',
    topic_id: 'bio.ecosystem-foodchain-biosphere',
    role: 'practice',
    question_type: 'true_false',
    prompt: '湖中有一条食物链：浮游植物→小鱼→大鱼→鱼鹰。沿这条食物链，每一级获得的总能量逐级减少。若有难分解、难排出且能沿这条食物链逐级富集的汞污染物，鱼鹰体内这种物质的浓度反而最高。对吗？',
    correct_boolean: true,
    misconception_hint: '别把一级生物获得的总能量和一只动物体内的污染物浓度混在一起。',
    solving_tip: '先分清要比较的两个量，一个是总能量，一个是污染物浓度。',
    explanation: '①生物要消耗能量维持生活，并非所有能量都传给下一层，所以鱼鹰这一级获得的总能量最少。②题中的汞污染物不易排出，鱼鹰吃下许多大鱼，污染物会在体内积累。③它沿食物链逐级富集，鱼鹰体内的浓度最高。两个判断都成立，所以选对。',
    pitfall_summary: '别把一级生物获得的总能量和一只动物体内的污染物浓度混在一起。',
    core_understanding: '能量传递时逐级减少，某些难排出的污染物却可以沿食物链逐级富集。',
    extension_tip: '小鱼和大鱼相比，哪一级获得的总能量更多？（答：小鱼这一级。）',
    math_check: { kind: 'rule_verified', rule_note: '能量沿食物链单向流动逐级递减（鱼鹰能量最少），重金属汞沿食物链逐级富集（鱼鹰体内汞浓度最高），命题为真' },
    verify: V
  },
  {
    id: 'q.bio.ecosystem-foodchain-biosphere.5',
    topic_id: 'bio.ecosystem-foodchain-biosphere',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '下列关于生物圈、生态系统自我调节能力及维护国家生态安全的叙述中，科学正确的有哪些？（多选）',
    options: [
      { key: 'A', label: '生物圈包括大气圈的底部、整个水圈和岩石圈的表面，是地球上最大的生态系统' },
      { key: 'B', label: '与种植单一作物的农田相比，天然森林通常生物种类更多，食物网更复杂，自我调节能力更强' },
      {
        key: 'C',
        label: '只要生态系统营养结构足够复杂，其自我调节能力就是无限的，人类大规模毁林开荒也不会破坏其生态平衡',
        misconception: '觉得森林能从小干扰中恢复，就一定能承受大规模砍伐。'
      },
      { key: 'D', label: '拒绝随意放生巴西龟、福寿螺等外来入侵物种，积极推进退耕还林还草，均是维护国家生态安全的重要举措' }
    ],
    correct_options: [ 'A', 'B', 'D' ],
    misconception_hint: '“比较强”不等于“无限强”，要看干扰有没有超过系统能承受的程度。',
    solving_tip: '先看生物圈的范围，再想自我调节能力强是不是就没有限度。',
    explanation: '①生物圈包括大气圈底部、整个水圈和岩石圈表面，是最大的生态系统，A对。②天然森林食物网通常比单一作物的农田复杂，调节能力较强，B对。但过度砍伐也会破坏森林，C错。③不随意放生外来入侵物种、退耕还林还草都能保护生态安全，D对。选A、B、D。',
    pitfall_summary: '“比较强”不等于“无限强”，要看干扰有没有超过系统能承受的程度。',
    core_understanding: '食物网越复杂，一种食物减少时往往越容易找到替代，系统通常更稳定。',
    extension_tip: '把外来的宠物龟放进池塘一定是好事吗？（答：不是，可能威胁本地生物。）',
    math_check: { kind: 'rule_verified', rule_note: 'A生物圈范围、B森林调节能力强于农田、D防外来入侵与退耕还林均正确；C调节能力无限错误' },
    verify: V
  },
  {
    id: 'q.bio.ecosystem-foodchain-biosphere.6',
    topic_id: 'bio.ecosystem-foodchain-biosphere',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt: '草原上有阳光、青草、动物和分解遗体的细菌、真菌。食草昆虫、田鼠和野兔只吃青草。青蛙只吃食草昆虫，蛇吃青蛙和田鼠，猫头鹰吃田鼠、野兔和蛇。只考虑这些取食关系，从生产者到最末一级消费者，共有多少条完整的食物链？',
    correct_value: '4',
    unit: '条',
    input_hint: '请输入纯整数，无需填写单位',
    solving_tip: '从青草出发，按第一个吃草的动物分组，分别数到猫头鹰。',
    explanation: '①从青草经过食草昆虫，只能接着走青蛙→蛇→猫头鹰，有1条。②经过田鼠，可以直接到猫头鹰，也可以先到蛇再到猫头鹰，有2条。③经过野兔只能到猫头鹰，有1条。合计1＋2＋1＝4，所以共有4条。',
    pitfall_summary: '别在蛇那里停下，题中还有猫头鹰吃蛇，这条路没有走完。',
    core_understanding: '数食物链时，只要中间经过的生物不同，即使起点和终点一样也要分开数。',
    extension_tip: '如果猫头鹰不再吃田鼠，其他关系不变，还剩几条？（答：4－1＝3条。）',
    math_check: { kind: 'rational_eval', expression: '1 + 2 + 1', expected: '4' },
    verify: V
  },
  {
    id: 'q.bio.ecosystem-foodchain-biosphere.7',
    topic_id: 'bio.ecosystem-foodchain-biosphere',
    role: 'practice',
    question_type: 'step_order',
    prompt: '湖水中的一种汞污染物很难分解，也不容易排出。请按它从水中进入生物体，再沿食物链逐级富集的顺序排列。',
    items: [
      { id: 's1', label: '小型鱼虾吃下大量浮游植物，体内的汞逐渐积累' },
      { id: 's2', label: '鱼鹰长期捕食大型鱼，体内的汞浓度在这条食物链中最高' },
      { id: 's3', label: '含汞废水流入湖泊，浮游植物从水中吸收少量汞' },
      { id: 's4', label: '大型鱼吃下许多小型鱼虾，体内的汞浓度进一步升高' }
    ],
    correct_order: [ 's3', 's1', 's4', 's2' ],
    misconception_hint: '不要把污染发生的先后和浓度从高到低的顺序弄反，先找汞的来源。',
    solving_tip: '找出谁先从水里吸收汞，再沿着谁吃谁的顺序往后排。',
    explanation: '①含汞废水进入湖泊后，浮游植物先从水中吸收少量汞。②小型鱼虾吃浮游植物，大型鱼再吃小型鱼虾。汞不容易排出，会在取食过程中逐步积累。③最后鱼鹰吃大型鱼。因此顺序是浮游植物、小型鱼虾、大型鱼、鱼鹰。',
    pitfall_summary: '不要把污染发生的先后和浓度从高到低的顺序弄反，先找汞的来源。',
    core_understanding: '捕食者不断吃下带有污染物的食物，难排出的污染物就可能在它体内积累。',
    extension_tip: '把鱼鹰换成吃大型鱼的另一种鸟，汞能传给它吗？（答：能，随食物进入体内。）',
    math_check: { kind: 'rule_verified', rule_note: '生物富集严格沿食物链营养级递增：水体入浮游植物(s3)→小型鱼虾(s1)→大型肉食鱼(s4)→鱼鹰最高富集(s2)' },
    verify: V
  },
  {
    id: 'q.bio.ecosystem-foodchain-biosphere.8',
    topic_id: 'bio.ecosystem-foodchain-biosphere',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请把每个例子和它说明的道理或对应的生态系统称号配对。',
    left_items: [
      { id: 'l1', label: '“人间四月芳菲尽，山寺桃花始盛开”' },
      { id: 'l2', label: '蚯蚓在土壤中钻行取食，使板结的土壤变得疏松透气、肥力提升' },
      { id: 'l3', label: '沼泽等湿地生态系统能降解污染物、净化水质并蓄洪抗旱' },
      { id: 'l4', label: '森林生态系统能涵养水源、保持水土、防风固沙并吸收二氧化碳释放氧气' }
    ],
    right_options: [
      { id: 'r1', label: '有“地球之肾”之称' },
      { id: 'r2', label: '温度影响植物开花的时间' },
      { id: 'r3', label: '植物间的寄生关系影响花期' },
      { id: 'r4', label: '生物能改变周围的环境' },
      { id: 'r5', label: '有“绿色水库”和“地球之肺”之称' }
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r2' },
      { left_id: 'l2', right_id: 'r4' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r5' }
    ],
    misconception_hint: '看到花开得晚先比较两地的气温，不能凭空加上寄生关系。',
    solving_tip: '先看前两个例子中谁影响谁，再把两个称号和它们的作用联系起来。',
    explanation: '①山上气温较低，桃花开得较晚，配温度影响花期，诗中没提寄生。②蚯蚓钻行让土壤疏松，配生物改变环境。③湿地能净化水质，像肾脏一样，配“地球之肾”。森林能涵养水源，又能通过光合作用释放氧气，配“绿色水库”和“地球之肺”。',
    pitfall_summary: '看到花开得晚先比较两地的气温，不能凭空加上寄生关系。',
    core_understanding: '一个例子里既有生物又有环境时，要看哪一方是原因，哪一方发生了变化。',
    extension_tip: '植物蒸腾使周围空气更湿润，属于哪种影响？（答：生物影响环境。）',
    math_check: { kind: 'rule_verified', rule_note: '山寺桃花→温度非生物因素，蚯蚓松土→生物影响环境，湿地→地球之肾，森林→绿色水库与地球之肺' },
    verify: V
  },
  {
    id: 'q.bio.ecosystem-foodchain-biosphere.9',
    topic_id: 'bio.ecosystem-foodchain-biosphere',
    role: 'practice',
    question_type: 'error_spot',
    prompt: '某生物兴趣小组考察校园荷花池生态系统后，写下了四步调查分析报告。请找出其中最早出现科学错误的一步，并选出正确的修正方案：',
    steps: [
      { id: 's1', label: '步骤一：校园荷花池生态系统既包括荷花、水绵、小虾、鲫鱼、黑鱼和淤泥微生物等生物部分，也包括阳光、池水、空气和底泥等非生物部分。' },
      { id: 's2', label: '步骤二：荷花和水绵能利用光能制造有机物属于生产者；小虾、鲫鱼和黑鱼属于消费者；池底淤泥中的腐生细菌和真菌属于分解者。' },
      { id: 's3', label: '步骤三：已知小虾吃水绵、鲫鱼吃小虾、黑鱼吃鲫鱼，由此可写出一条完整的食物链：阳光 → 水绵 → 小虾 → 鲫鱼 → 黑鱼 → 腐生细菌。' },
      { id: 's4', label: '步骤四：若一种污染物能沿这条食物链逐级富集，黑鱼体内这种物质的浓度最高。' }
    ],
    error_step_id: 's3',
    correction_options: [
      { key: 'A', label: '反转箭头，写成黑鱼→鲫鱼→小虾→水绵', misconception: '习惯从捕食者说起，就把箭头指向食物。' },
      { key: 'B', label: '应删去非生物部分“阳光”和分解者“腐生细菌”，将食物链正确改写为：水绵 → 小虾 → 鲫鱼 → 黑鱼' },
      {
        key: 'C',
        label: '只需删去开头的“阳光”即可，必须保留末尾的“腐生细菌”，改写为：水绵 → 小虾 → 鲫鱼 → 黑鱼 → 腐生细菌',
        misconception: '想到细菌会分解死鱼，就把它也当成捕食者。'
      },
      {
        key: 'D',
        label: '只需删去末尾的“腐生细菌”即可，必须保留开头的“阳光”作为起点，改写为：阳光 → 水绵 → 小虾 → 鲫鱼 → 黑鱼',
        misconception: '知道水绵要用阳光，就把阳光当成水绵的食物。'
      }
    ],
    correct_option: 'B',
    misconception_hint: '列出池塘里有什么和写食物链是两件事，食物链不必把所有成分写上。',
    solving_tip: '读到每一步时，先分清是在列池塘的组成，还是在写谁吃谁。',
    explanation: '①第一步列出生物和非生物部分，第二步按怎样获得营养划分角色，都正确。②第三步把阳光和腐生细菌也写进了捕食食物链。阳光不是生物，腐生细菌是分解者。③A反转了箭头，C留下细菌，D留下阳光。应写水绵→小虾→鲫鱼→黑鱼，选B。',
    pitfall_summary: '列出池塘里有什么和写食物链是两件事，食物链不必把所有成分写上。',
    core_understanding: '捕食食物链只表示生产者和消费者之间的取食联系，不包括分解遗体的过程。',
    extension_tip: '若鲫鱼也直接吃水绵，还能写出哪条链？（答：水绵→鲫鱼→黑鱼。）',
    math_check: { kind: 'rule_verified', rule_note: 's1、s2、s4均科学准确；s3食物链混入了非生物部分阳光和分解者腐生细菌，修正为水绵→小虾→鲫鱼→黑鱼(B)' },
    verify: V
  },
  {
    id: 'q.bio.ecosystem-foodchain-biosphere.10',
    topic_id: 'bio.ecosystem-foodchain-biosphere',
    role: 'practice',
    question_type: 'choice',
    prompt: '想探究光照对鼠妇分布的影响。把同一个盒子分成左右两半，温度相同，鼠妇能自由爬动。两边应该怎样布置？',
    options: [
      { key: 'A', label: '一边明亮，一边阴暗，两边的土同样湿润' },
      { key: 'B', label: '一边明亮干燥，一边阴暗湿润', misconception: '知道鼠妇喜欢阴暗潮湿，就同时改变了两个条件。' },
      { key: 'C', label: '两边同样明亮，一边土干，一边土湿', misconception: '只想到鼠妇怕干，忘了题目研究的是光照。' },
      { key: 'D', label: '两边同样阴暗，土也同样湿润', misconception: '觉得两边都适合鼠妇生活，就能看出它的选择。' }
    ],
    correct_option: 'A',
    math_check: { kind: 'rule_verified', rule_note: '八上P78–79探究非生物因素的影响：研究光照要设置明暗对照，保持土壤湿度等其他条件相同。' },
    verify: V,
    solving_tip: '先说出想研究的条件，再让盒子两边只有这个条件不同。',
    explanation: '①研究光照，要让一边明亮、一边阴暗。C两边都亮，D两边都暗，都不能比较明暗的影响。②B除了明暗不同，土的干湿也不同，无法判断鼠妇到底受哪个条件影响。③A两边土同样湿润，只有明暗不同，所以选A。',
    pitfall_summary: '别为了让结果更明显就同时改变两个条件，那样反而说不清原因。',
    core_understanding: '做对照实验时，只让要研究的条件不同，其他可能影响结果的条件尽量相同。',
    extension_tip: '如果改研究湿度，要让两边的光照怎样？（答：保持相同。）'
  },
  {
    id: 'q.bio.ecosystem-foodchain-biosphere.11',
    topic_id: 'bio.ecosystem-foodchain-biosphere',
    role: 'practice',
    question_type: 'true_false',
    prompt: '落叶分解后，一些物质又能被植物利用。因此，生态系统中的能量也能像物质一样反复循环。',
    correct_boolean: false,
    math_check: { kind: 'rule_verified', rule_note: '八上P87：物质可在生物与环境之间循环，能量单向流动，部分以热能形式散失。' },
    verify: V,
    solving_tip: '分别追踪落叶中的物质和能量，看它们能不能都回到植物体内再利用。',
    explanation: '①落叶被分解后，产生的无机盐可以回到土壤里，再被根吸收。②分解者也要维持生活，利用有机物时有一部分能量以热的形式散失。③这些热不能像无机盐那样被根吸收再用于光合作用。物质能循环，能量却是单向流动的，所以判断为错。',
    pitfall_summary: '不要因为物质和能量都能沿食物链传递，就认为它们都能循环。',
    core_understanding: '物质可以在生物与环境之间反复利用，生态系统却需要不断得到新的能量。',
    extension_tip: '森林不断获得的新能量主要来自哪里？（答：来自太阳光。）'
  },
  {
    id: 'q.bio.ecosystem-foodchain-biosphere.12',
    topic_id: 'bio.ecosystem-foodchain-biosphere',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '把每种生物的特点和它在相应环境中最直接的好处配对。',
    left_items: [ { id: 'l0', label: '海豹皮下脂肪厚' }, { id: 'l1', label: '仙人掌的叶变成刺' }, { id: 'l2', label: '骆驼刺的根能深入地下' } ],
    right_options: [
      { id: 'r0', label: '吸收深层土壤里的水' },
      { id: 'r1', label: '减少叶片散失的水分' },
      { id: 'r2', label: '减少身体向冷水散失的热量' }
    ],
    correct_pairs: [
      { left_id: 'l0', right_id: 'r2' },
      { left_id: 'l1', right_id: 'r1' },
      { left_id: 'l2', right_id: 'r0' }
    ],
    math_check: { kind: 'rule_verified', rule_note: '八上P80生物适应环境的实例：厚脂肪层能保温，刺状叶减少蒸腾，深根有利于吸水。' },
    verify: V,
    solving_tip: '先想每种生物面临的是寒冷还是干旱，再分清吸水和减少失水。',
    explanation: '①海豹生活的水很冷，厚厚的皮下脂肪能减少热量散失。②仙人掌的叶变成刺，散失水分的面积变小，能减少失水。③骆驼刺的根伸得深，能吸到深层土壤里的水。所以依次配减少散热、减少叶片失水、吸收深层水。',
    pitfall_summary: '同样是适应干旱，根伸得深是为了多吸水，叶变成刺则能少失水。',
    core_understanding: '生物的结构特点常与生活环境相适应，不同结构能用不同方式解决缺水问题。',
    extension_tip: '骆驼排尿很少，对沙漠生活有什么好处？（答：能减少体内水分流失。）'
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'bio-g8a-health-eco-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
