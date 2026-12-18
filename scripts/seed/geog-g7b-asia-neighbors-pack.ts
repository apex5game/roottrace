import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'confirmed',
  reviewer: 'RootTrace 课程扩充教研组（逐题确认）',
  date: '2026-12-10',
};

const TOPICS: Topic[] = [
  {
    id: 'geog.asia-environment-human',
    subject: 'geography',
    name: '我们生活的大洲——亚洲的自然与人文环境',
    grade: 7,
    stage: '初中',
    module: 'geo_world_regions',
    standard:
      '认识大洲：运用地图描述亚洲的半球位置、经纬度位置和海陆位置，归纳亚洲地势地形、放射状水系与三大气候特征，说明亚洲人口分布与经济发展区域差异',
    curriculum_ref:
      '《义务教育地理课程标准（2022年版）》认识区域·认识大洲（七年级）；人教版（2024审定版）七年级地理下册第七章《我们生活的大洲——亚洲》第一节《自然环境》、第二节《人文环境》（P1–18）',
    mastery:
      '能从半球、海陆、经纬度三维度描述亚洲地理位置并辨析“跨纬度最广”与“跨经度最广”，能根据“中部高、四周低”地势推导放射状河流流向，掌握亚洲三大气候特征（缺温带海洋性气候和热带草原气候）及季风旱涝成因，理解亚洲人口最多与经济发展的不平衡性',
    study_guide: {
      concept_plain: '看亚洲地图，为什么有的大河向北流，有的却向南流？地势就是地面高低起伏的情况。亚洲中部高，四周低，许多大河就从中部向不同方向流去。再看看各地的气温和降水，还能解释为什么有些平原住的人特别多。',
      core_rules: [
        '亚洲绝大部分在东半球和北半球。北面是北冰洋，东面是太平洋，南面是印度洋。',
        '从中部向四周散开的样子叫放射状。亚洲许多大河这样分布，但也有河流不到海边就消失在沙漠里。',
        '亚洲气候多样，温带大陆性气候分布最广，内陆许多地方冬冷夏热、降水少。东部和南部季风明显，风向随季节改变。',
        '亚洲人口最多，各地人口却有疏有密。东部和南部不少平原适合种田，村镇密集，各国经济发展水平也不一样。',
      ],
      steps: [
        '找出赤道和包围亚洲的三个大洋，说说亚洲在哪里。',
        '对照地形图的颜色和图例，比较中部与四周的海拔。',
        '沿着河流从源头往下走，看看最后有没有流进海洋。',
        '比较气候图和人口图，找找哪些人口稠密区夏季雨水充足。',
      ],
      pitfall: '看到亚洲东西距离最长，容易以为跨的经度也最广。越靠近极点，经线靠得越近，跨过许多条经线也不一定走得远。',
      parent_tip: '把碗倒扣在桌上，手指从碗顶向不同方向滑下。再翻开亚洲地形图，问“为什么有的大河向东流，有的向南流？”亚洲地势中间高、四周低，河水会顺着不同的坡往低处流。',
      worked_example: {
        problem: '沿北纬30°从西往东看亚洲大陆，地面大致先低、后高、再低。只凭这条记录，能说亚洲北部比中部低吗？还要怎样看？',
        walkthrough: [
          '第一步：找出观察的方向。沿同一条纬线走，能比较的是东西方向的高低。',
          '第二步：看记录能说明什么。先低、后高、再低，说明沿线中段比东西两端高。',
          '第三步：换个方向再看。沿一条穿过中部高原的经线向北看，比较高原与北部平原的海拔。',
        ],
        answer: '不能。还要看南北方向的地形，才能比较中部和北部的高低。',
      },
      mistake_contrast: {
        wrong: '亚洲东部夏天多雨，整个亚洲一定都很湿润。',
        correct: '亚洲东部不少地方夏季多雨，内陆却有大片干旱地区。',
        analysis: '靠海的地方容易得到海上吹来的水汽。内陆离海远，还有高山阻挡，不能拿沿海一地代表全洲。',
      },
      quick_checks: [
        { question: '亚洲南部的岛屿都在赤道以北吗？', answer: '不是，赤道穿过马来群岛，部分岛屿在南半球。' },
        { question: '夏季风带来的雨水越多越好吗？', answer: '不是。适量的雨水有利于作物生长，短时间内雨水过多却容易造成洪涝。' },
      ],
    },
    verify: V,
  },
  {
    id: 'geog.neighbors-jp-sea-in-ru',
    subject: 'geography',
    name: '我们邻近的地区和国家（日本 · 东南亚 · 印度 · 俄罗斯）',
    grade: 7,
    stage: '初中',
    module: 'geo_world_regions',
    standard:
      '认识地区与国家：运用地图说明东南亚“十字路口”位置与山河城市分布规律，对比分析日本、印度、俄罗斯的自然环境特征及其对工农业布局、交通运输和社会文化的影响',
    curriculum_ref:
      '《义务教育地理课程标准（2022年版）》认识区域·认识地区与认识国家（七年级）；人教版（2024审定版）七年级地理下册第八章《我们邻近的地区和国家》第一至四节《日本》《东南亚》《印度》《俄罗斯》（P19–56）',
    mastery:
      '掌握日本多火山地震的板块成因与太平洋沿岸工业分布规律，理解东南亚马六甲海峡咽喉地位、中南半岛“山河相间、纵列分布”与沿河设城原因及热带作物，掌握印度三大地形区、西南季风旱涝与服务外包产业，掌握俄罗斯欧洲国家属性、四大地形区、重工业优势及南部山区铁路与北流大河航运特点',
    study_guide: {
      concept_plain: '日本工厂为什么喜欢靠着港口建？俄罗斯的油气又是怎样送到远处的？学这一章，要把地图上的山河、港口和人们的工作放在一起看。原料从哪里来，产品送到哪里去，都会影响工厂的位置。',
      core_rules: [
        '日本是岛国，许多原料靠进口。太平洋和濑户内海沿岸港口多，方便船只装卸货物。',
        '东南亚连接亚洲与大洋洲，也连接太平洋和印度洋。中南半岛上山脉和河流交替排列，大致都沿南北方向延伸。',
        '印度的雨季主要在6至9月。西南季风从印度洋带来雨水，来得太迟或退得太早，农田就可能缺水。',
        '俄罗斯矿产丰富，钢铁、机械等重工业发达。铁路西部密、东部疏，管道能连续输送石油和天然气。',
      ],
      steps: [
        '找到国家或地区，看看它靠海还是深入内陆。',
        '查看地形和气候，想一想哪些地方方便种地、建城或修路。',
        '找出原料产地和产品的买主，再看看用什么方式运输方便。',
      ],
      pitfall: '看到俄罗斯北部有大片平原，容易觉得铁路应该修在北部。还要看冬天有多冷、地面是否长期冻结，以及有多少人和货物需要运输。',
      parent_tip: '在地图上找一座日本海港，想象一批原料到港后加工成产品，再装船出口。问“工厂靠近港口，哪两段路能省下来？”原料进厂和产品出厂都可以少走一段陆路。',
      worked_example: {
        problem: '日本的一家钢铁厂要从国外运进铁矿石。俄罗斯的一家钢铁厂附近就有铁矿。两家厂各自靠近哪里能少运一段矿石？',
        walkthrough: [
          '第一步：想想矿石有多重。炼钢要用很多铁矿石，长距离搬运要花不少钱。',
          '第二步：找日本工厂接收矿石的地方。矿石由海船运来，工厂靠近港口就能少用汽车或火车转运。',
          '第三步：看俄罗斯这家厂的条件。附近有矿山，厂址靠近矿山就能缩短原料运输距离。',
        ],
        answer: '日本这家厂适合靠近海港，俄罗斯这家厂适合靠近铁矿。两家厂都能少花运费。',
      },
      mistake_contrast: {
        wrong: '印度有大片稻田，各地应该都种水稻。',
        correct: '印度降水较多的地方多种水稻，比较干燥的地方也种小麦。',
        analysis: '水稻需水多，小麦相对耐旱。先看当地有多少雨水，再考虑种什么。',
      },
      quick_checks: [
        { question: '日本为什么常有地震？', answer: '日本在板块交界地带。组成地球表层的巨大岩块在这里相互挤压，容易发生地震。' },
        { question: '曼谷这样的沿河城市有什么便利？', answer: '沿河平原方便建房修路，河水还可以用于灌溉和运输。' },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  {
    from: 'geog.earth-latlon-hemispheres',
    to: 'geog.asia-environment-human',
    strength: 'hard',
    reason:
      '从半球位置、经纬度位置和海陆位置三个维度描述亚洲地理位置并辨析“跨纬度最广”与“跨经度最广”，直接应用经纬网与半球判读方法',
    verify: V,
  },
  {
    from: 'geog.maps-contour-topography',
    to: 'geog.asia-environment-human',
    strength: 'soft',
    reason:
      '通过亚洲地形图与地形剖面图归纳“中部高、四周低”地势并推导河流呈放射状流向周边海洋，依赖地形图判读与地势决定流向原理',
    verify: V,
  },
  {
    from: 'geog.weather-climate-types',
    to: 'geog.asia-environment-human',
    strength: 'soft',
    reason:
      '分析亚洲气候复杂多样、大陆性分布广和季风气候显著三大特征及其旱涝成因，必须先掌握世界气候类型分布与影响因素',
    verify: V,
  },
  {
    from: 'geog.continents-oceans-plates',
    to: 'geog.neighbors-jp-sea-in-ru',
    strength: 'soft',
    reason:
      '解释日本多火山地震的板块交界成因及马六甲海峡沟通太平洋与印度洋的咽喉地位，直接调用六大板块构造与大洲大洋格局知识',
    verify: V,
  },
  {
    from: 'geog.asia-environment-human',
    to: 'geog.neighbors-jp-sea-in-ru',
    strength: 'soft',
    reason:
      '剖析东南亚与印度热带季风旱雨季对农业的影响以及俄罗斯地形气候对河流航运和铁路选线的制约，是亚洲区域地理综合分析方法的具体应用',
    verify: V,
  },
];

const QUESTIONS: Question[] = [
  // ==================== Topic 1: geog.asia-environment-human ====================
  {
    id: 'q.geog.asia-environment-human.1',
    topic_id: 'geog.asia-environment-human',
    role: 'primary',
    question_type: 'choice',
    prompt: '关于亚洲地理位置和“世界第一大洲”依据的叙述，完全正确的一项是（ ）',
    options: [
      {
        key: 'A',
        label: '亚洲占据亚欧大陆大部，东、南、西三面依次濒临太平洋、印度洋和大西洋',
        misconception: '把整个亚欧大陆西边的大西洋也算到了亚洲西边。',
      },
      {
        key: 'B',
        label: '亚洲绝大部分位于东半球和北半球，是世界上面积最大、跨纬度最广、东西距离和南北距离都最长的大洲',
      },
      {
        key: 'C',
        label: '亚洲东西距离居七大洲之首，因此也是世界上跨经度最广的大洲',
        misconception: '以为每隔一度经度，地面上的距离都一样远。',
      },
      {
        key: 'D',
        label: '亚洲大致位于 $81^\\circ\\text{N}$ 至 $11^\\circ\\text{N}$ 之间，全部位于北半球，跨寒、温、热三带',
        misconception: '只看了亚洲大陆，漏掉了赤道以南的岛屿。',
      },
    ],
    correct_option: 'B',
    solving_tip: '先找赤道和亚洲西边的欧洲，再分清距离和经度。',
    explanation: '①亚洲西边与欧洲相连，并不直接临大西洋，A不对。赤道穿过马来群岛，亚洲有些岛屿在南半球，D不对。②所有经线都在南极点相交，跨经度最广的是南极洲，C不对。③亚洲绝大部分在东半球和北半球，面积最大，跨纬度最广，南北和东西距离也都最长，选B。',
    pitfall_summary: '经线越靠近极点越密。别把东西走得最远当成跨过的经度最多。',
    core_understanding: '描述大洲的位置，要看它在哪些半球、靠哪些海洋，还要看经纬度范围。',
    extension_tip: '亚洲北面和南面各临哪个大洋？（答：北临北冰洋，南临印度洋。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '依据人教版七下第七章第一节：亚洲绝大部分在东半球北半球，约81°N~11°S，面积最大、跨纬度最广、南北和东西距离最长，跨经度最广为南极洲',
    },
    verify: V,
  },
  {
    id: 'q.geog.asia-environment-human.2',
    topic_id: 'geog.asia-environment-human',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '亚洲地势起伏很大，整体呈现“中部高、四周低”的特征；受地势影响，发源于中部山地、高原的众多长河呈______状流向周边的海洋。',
    accepted_answers: ['放射', '放射状', '放射狀'],
    placeholder: '请填写2个字的水系分布形态词',
    misconception_hint: '别把箭头画反。向心状是往中间聚，这里是从中间往外散。',
    solving_tip: '想象水从高原往低处流，试着给几条大河画箭头。',
    explanation: '①亚洲中部有青藏高原等高地，四周有不少较低的平原。②从中部出发，有的河流向北，有的向东，还有的向南，箭头指向不同的海洋。③这些箭头像从中心向四周射出的光线，这种分布叫放射状，所以填“放射”。',
    pitfall_summary: '别把箭头画反。向心状是往中间聚，这里是从中间往外散。',
    core_understanding: '河水通常从高处流向低处，许多河流的流向能反映一片地区的地势。',
    extension_tip: '如果河流从四周流向中间的湖，哪里地势低？（答：中间的湖附近低。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '依据人教版七下第七章第一节：亚洲地势中部高、四周低，大河多发源于中部山地高原，呈放射状流向周边的海洋',
    },
    verify: V,
  },
  {
    id: 'q.geog.asia-environment-human.3',
    topic_id: 'geog.asia-environment-human',
    role: 'practice',
    question_type: 'choice',
    prompt: '结合亚洲气候类型分布规律，下列关于亚洲气候特征及其影响的判断，正确的是（ ）',
    options: [
      {
        key: 'A',
        label: '亚洲跨寒、温、热三带且地形复杂，拥有世界上所有的气候类型',
        misconception: '觉得亚洲面积最大，世界上各种气候肯定都有。',
      },
      {
        key: 'B',
        label: '亚洲分布面积最广的气候类型是夏季高温多雨、冬季寒冷干燥的温带季风气候',
        misconception: '自己熟悉东亚的季风，就以为它在亚洲占地最广。',
      },
      {
        key: 'C',
        label: '亚洲西部直接濒临大西洋，常年受盛行西风影响，广泛分布着温带海洋性气候',
        misconception: '把欧洲西部靠近大西洋的条件套在了亚洲西部。',
      },
      {
        key: 'D',
        label: '亚洲东部和南部季风气候显著，雨热同期利于农作物生长，但夏季风强弱不稳定易引发旱涝灾害',
      },
    ],
    correct_option: 'D',
    solving_tip: '先分清哪种气候占地最广，哪里季风最明显。',
    explanation: '①亚洲气候类型多，但课本地图上没有大片温带海洋性气候，A不对。亚洲西面也不直接临大西洋，C不对。②分布最广的是温带大陆性气候，不是B说的温带季风气候。③东部和南部夏季热、雨水多，利于庄稼生长，但雨水过多或过少也会受灾，选D。',
    pitfall_summary: '东部季风很明显，不等于全洲都这样。别漏看面积广大的内陆地区。',
    core_understanding: '季风区的高温期和多雨期大致重合，叫雨热同期，能同时给作物提供热量和水分。',
    extension_tip: '亚洲哪种气候冬夏温差大，又广布在内陆？（答：温带大陆性气候。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '依据人教版七下第七章第一节：亚洲气候复杂多样（缺温带海洋性气候与热带草原气候）、温带大陆性气候分布最广、东部南部季风显著易发旱涝',
    },
    verify: V,
  },
  {
    id: 'q.geog.asia-environment-human.4',
    topic_id: 'geog.asia-environment-human',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '判断正误：亚洲是世界上人口最多、经济总体规模较大的大洲，因此亚洲绝大多数国家都属于发达国家，各地区经济发展水平较为均衡。',
    correct_boolean: false,
    misconception_hint: '只举日本和韩国两个例子，不能说明全亚洲多数国家都发达。',
    solving_tip: '把全洲经济总量和各国居民的平均水平分开看。',
    explanation: '①亚洲人口居各大洲之首，许多国家的经济规模加在一起很大。②但各国情况不同。日本、韩国是发达国家，亚洲大多数国家仍是发展中国家。③总量大不能说明每个国家都富裕，更不能说各地发展均衡，所以这句话错了。',
    pitfall_summary: '只举日本和韩国两个例子，不能说明全亚洲多数国家都发达。',
    core_understanding: '比较经济发展水平，除了看总量，还要看平均每人有多少，以及不同国家之间的差别。',
    extension_tip: '两个国家经济总量相同，哪个人均数更高？（答：人口较少的那个国家。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '依据人教版七下第七章第二节人文环境：亚洲人口最多，绝大多数属发展中国家（仅日本、韩国等少数发达国家），各国经济发展极不平衡',
    },
    verify: V,
  },
  {
    id: 'q.geog.asia-environment-human.5',
    topic_id: 'geog.asia-environment-human',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '亚洲地域辽阔，按照地理方位分为东亚、东南亚、南亚、西亚、中亚、北亚六个地理分区。下列关于各分区自然环境与地域文化、水系特征的叙述，正确的有（ ）',
    options: [
      {
        key: 'A',
        label: '中亚的锡尔河和阿姆河水量丰沛，自西向东横穿大陆最终注入太平洋',
        misconception: '以为河流只要足够长，就一定能穿过大陆流到海边。',
      },
      {
        key: 'B',
        label: '北亚的鄂毕河、叶尼塞河、勒拿河均顺地势自南向北流，最终注入北冰洋',
      },
      {
        key: 'C',
        label: '西亚的沙漠地区炎热干燥，传统贝都因人居住帐篷、身着宽大袍子过游牧生活',
      },
      {
        key: 'D',
        label: '东南亚许多地方气候湿热，传统聚落常见通风防潮的双层木楼或竹楼（高脚屋）',
      },
    ],
    correct_options: ['B', 'C', 'D'],
    misconception_hint: '别看见大河就认为它一定流入海洋。先在图上沿河找到下游。',
    solving_tip: '先看河水最后流到哪里，再想衣服和住房怎样适应天气。',
    explanation: '①中亚的锡尔河、阿姆河都不流入海洋，A不对。北亚三条大河大致向北流入北冰洋，B对。②西亚沙漠地区干热，宽袍能遮阳，帐篷方便搬迁，C对。③东南亚许多地方湿热，把住人的楼层架高有利于通风防潮，D也对。选B、C、D。',
    pitfall_summary: '别看见大河就认为它一定流入海洋。先在图上沿河找到下游。',
    core_understanding: '不流入海洋的河叫内流河。干旱内陆的一些河会注入湖泊或消失在沙漠中。',
    extension_tip: '为什么游牧家庭搬家时带帐篷很方便？（答：帐篷容易拆装，能跟着牲畜转移。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '依据人教版七下第七章：北亚三河北流入北冰洋；锡尔河阿姆河为流向咸海一带的内流河；西亚贝都因人住帐篷穿宽袍；东南亚湿热住双层木楼或竹楼',
    },
    verify: V,
  },
  {
    id: 'q.geog.asia-environment-human.6',
    topic_id: 'geog.asia-environment-human',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '读亚洲经纬度范围数据：亚洲最北端至南部岛屿大致位于 $81^\\circ\\text{N}$ 向南至 $11^\\circ\\text{S}$ 的范围内。据此计算，亚洲南北跨越的纬度范围约为多少度？',
    correct_value: '92',
    unit: '度',
    input_hint: '请直接输入纯整数（无需输入“°”或“度”）',
    solving_tip: '先看两个纬度后面的字母，判断它们在不在赤道同一侧。',
    explanation: '①N表示北纬，S表示南纬。北纬81°和南纬11°分处赤道两侧。②从北端到赤道跨81°，再从赤道向南还要跨11°。③把两段加起来，81°＋11°＝92°。所以亚洲南北大约跨92°纬度，填92。',
    pitfall_summary: '直接用81减11会少算一段。先画出赤道，再看两个位置在哪一侧。',
    core_understanding: '两地分处赤道两侧，纬度差用度数相加；在赤道同一侧，就用大数减小数。',
    extension_tip: '北纬81°到北纬11°跨多少度？（答：同在北半球，81°－11°＝70°。）',
    math_check: {
      kind: 'rational_eval',
      expression: '81 + 11',
      expected: '92',
    },
    verify: V,
  },
  {
    id: 'q.geog.asia-environment-human.7',
    topic_id: 'geog.asia-environment-human',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '某地理研学小组沿亚洲东南部岛屿至东部大陆沿海，从赤道附近一路向北考察到中高纬度沿海。请按自南向北的空间先后顺序排列沿途依次经历的气候类型：',
    items: [
      { id: 's3', label: '我国秦岭—淮河以南的长江中下游沿海：夏季高温多雨、冬季温和少雨的亚热带季风气候' },
      { id: 's1', label: '赤道横穿的马来群岛大部分地区：终年高温多雨的热带雨林气候' },
      { id: 's4', label: '我国华北、东北至俄罗斯远东沿海：夏季高温多雨、冬季寒冷干燥的温带季风气候' },
      { id: 's2', label: '中南半岛及菲律宾群岛北部一带：全年高温、一年分旱雨两季的热带季风气候' },
    ],
    correct_order: ['s1', 's2', 's3', 's4'],
    misconception_hint: '只看夏季高温多雨，很难分清三种季风气候。再看冬季冷不冷。',
    solving_tip: '先找赤道附近的岛屿，再比较各地冬天的气温。',
    explanation: '①赤道附近的马来群岛大部分地区全年高温多雨，是热带雨林气候。②往北到中南半岛，全年仍热，但有旱季和雨季，是热带季风气候。③再往北，冬天先变得温和，后来变得寒冷。所以最后依次是亚热带季风气候、温带季风气候。',
    pitfall_summary: '只看夏季高温多雨，很难分清三种季风气候。再看冬季冷不冷。',
    core_understanding: '在亚洲东部沿海从低纬度往高纬度走，得到的太阳热量总体减少，冬天越来越冷。',
    extension_tip: '华北和长江中下游哪一带冬季更冷？（答：纬度较高的华北更冷。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '依据人教版七下第七章亚洲气候类型分布图：东南部至东部沿海自南向北依次为热带雨林气候→热带季风气候→亚热带季风气候→温带季风气候',
    },
    verify: V,
  },
  {
    id: 'q.geog.asia-environment-human.8',
    topic_id: 'geog.asia-environment-human',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将下列亚洲著名河流与其总体流向及最终归宿一一对应起来：',
    left_items: [
      { id: 'l1', label: '叶尼塞河' },
      { id: 'l2', label: '长江' },
      { id: 'l3', label: '恒河' },
      { id: 'l4', label: '阿姆河' },
    ],
    right_options: [
      { id: 'r1', label: '自西向东流，注入太平洋' },
      { id: 'r2', label: '自南向北流，注入北冰洋' },
      { id: 'r3', label: '流向咸海一带，不流入海洋（内流河）' },
      { id: 'r4', label: '自西北向东南流，注入印度洋（孟加拉湾）' },
      { id: 'r5', label: '自东向西流，直接注入大西洋' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r2' },
      { left_id: 'l2', right_id: 'r1' },
      { left_id: 'l3', right_id: 'r4' },
      { left_id: 'l4', right_id: 'r3' },
    ],
    misconception_hint: '孟加拉湾不是另一个大洋。找出海湾开口朝向哪里，就能判断它属于哪个洋。',
    solving_tip: '先找出不入海的那条河，再按河口所在的方向配对。',
    explanation: '①阿姆河在中亚内陆，流向咸海一带，不流入海洋。②叶尼塞河往北流，注入北冰洋。长江往东流，经过东海汇入太平洋。③恒河流经南亚，最后流入孟加拉湾，属于印度洋。没有一条要配大西洋。',
    pitfall_summary: '孟加拉湾不是另一个大洋。找出海湾开口朝向哪里，就能判断它属于哪个洋。',
    core_understanding: '一条河属于哪个大洋的水系，要看河水最终流向哪个大洋，而不能只看源头。',
    extension_tip: '湄公河从东南亚流入南海，最终属于哪个洋的水系？（答：太平洋。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '依据人教版七下第七章亚洲地形与水系分布：叶尼塞河北入北冰洋，长江东入太平洋，恒河南入印度洋，阿姆河为流向咸海一带的内流河',
    },
    verify: V,
  },
  {
    id: 'q.geog.asia-environment-human.9',
    topic_id: 'geog.asia-environment-human',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '小华同学在整理“亚洲东部和南部旱涝灾害频发的原因”推导链时写下了四步结论，请找出其中最早出现地理逻辑错误的一步并选择正确的修正方案：',
    steps: [
      {
        id: 's1',
        label:
          '第一步：亚洲背靠世界最大的大陆（亚欧大陆），东临世界最大的大洋（太平洋），南临印度洋，海陆热力性质差异极为显著。',
      },
      {
        id: 's2',
        label: '第二步：显著的海陆热力性质差异，使亚洲东部和南部成为世界上季风气候最典型、最强盛的地区。',
      },
      {
        id: 's3',
        label: '第三步：给亚洲东部和南部带来丰沛降水的主要是发源于蒙古—西伯利亚内陆的冬季风，风向以偏北风为主。',
      },
      {
        id: 's4',
        label:
          '第四步：由于带来降水的季风强弱年际变化大、进退早晚不稳定，势力过强易引发洪涝灾害，势力偏弱则易导致干旱灾害。',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label: '应将第三步修改为：给亚洲东部和南部带来丰沛降水的主要是常年吹拂的盛行西风，源自大西洋暖湿气流',
        misconception: '记得欧洲西部的雨水来自大西洋，就以为亚洲也一样。',
      },
      {
        key: 'B',
        label: '应将第三步修改为：冬季风源自太平洋和印度洋，性质寒冷湿润，因此亚洲季风区主要在冬季发生洪涝灾害',
        misconception: '觉得冬季风吹得强，就一定能从海上带来很多水汽。',
      },
      {
        key: 'C',
        label: '应将第三步修改为：给亚洲东部和南部带来丰沛降水的主要是发源于太平洋和印度洋的夏季风（偏南风），性质温暖湿润',
      },
      {
        key: 'D',
        label: '应将第三步修改为：亚洲东部和南部全年受赤道低气压带控制，对流雨强度不均导致旱涝灾害频发',
        misconception: '以为南亚全年都热，风向就不会随季节改变。',
      },
    ],
    correct_option: 'C',
    misconception_hint: '风力大不一定雨就多。要先看风经过海洋还是从干燥的内陆吹来。',
    solving_tip: '先想雨水来自哪里，再比较冬季风和夏季风是从哪里吹来的。',
    explanation: '①陆地和海洋升温、降温的快慢不同，亚洲东部和南部季风明显，前两步没错。②第三步最先出错。带来大量水汽的是从太平洋和印度洋吹来的夏季风，冬季风多从内陆吹来。③A错在大西洋，B把冬夏颠倒，D说全年风向不变也不对。第四步说雨水多少影响旱涝，改第三步选C。',
    pitfall_summary: '风力大不一定雨就多。要先看风经过海洋还是从干燥的内陆吹来。',
    core_understanding: '夏季风每年来得有早有晚，带来的雨量也不同，庄稼可能遇上干旱或洪涝。',
    extension_tip: '某地雨季比往年短很多，农田可能遇到什么问题？（答：雨水不足，容易受旱。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '依据人教版七下第七章第一节：亚洲东部和南部降水主要由来自太平洋、印度洋的温暖湿润夏季风（偏南风）带来，夏季风强弱不稳易致旱涝',
    },
    verify: V,
  },
  {
    id: 'q.geog.asia-environment-human.10',
    topic_id: 'geog.asia-environment-human',
    role: 'practice',
    question_type: 'choice',
    prompt: '亚洲有许多“世界之最”。下面属于亚洲的是（  ）',
    options: [
      { key: 'A', label: '世界最高峰珠穆朗玛峰和陆地最低点死海' },
      {
        key: 'B',
        label: '世界最长的河流尼罗河',
        misconception: '尼罗河在非洲，不在亚洲。亚洲最长的河是长江。',
      },
      {
        key: 'C',
        label: '世界面积最大的平原亚马孙平原',
        misconception: '亚马孙平原在南美洲的巴西，不在亚洲。',
      },
      {
        key: 'D',
        label: '世界最大的岛屿格陵兰岛',
        misconception: '格陵兰岛在北美洲东北部，不在亚洲。',
      },
    ],
    correct_option: 'A',
    solving_tip: '逐个想一想每个地名在哪个大洲，只有一个选项全部在亚洲。',
    explanation:
      '①珠穆朗玛峰在我国和尼泊尔交界处，是世界最高峰；死海在西亚，是陆地最低的地方。两者都在亚洲，A正确。②尼罗河在非洲，B错。③亚马孙平原在南美洲，C错。④格陵兰岛在北美洲，D错。亚洲地势起伏很大，最高点和最低点都在这里。',
    pitfall_summary: '“世界之最”很多，要记清楚它们分别在哪个大洲，不要张冠李戴。',
    core_understanding: '亚洲地势起伏大，中部高、四周低，世界最高峰和陆地最低点都在亚洲。',
    extension_tip: '追问：人为什么能轻松浮在死海水面上？（答：死海的水含盐量很高，浮力很大。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版（2024）七下第七章《我们生活的大洲——亚洲》：珠穆朗玛峰为世界最高峰，死海为陆地最低点，均在亚洲；尼罗河在非洲，亚马孙平原在南美洲，格陵兰岛在北美洲',
    },
    verify: V,
  },
  {
    id: 'q.geog.asia-environment-human.11',
    topic_id: 'geog.asia-environment-human',
    role: 'practice',
    question_type: 'true_false',
    prompt: '判断正误：亚洲是世界上人口最多的大洲，中国和印度都是人口超过14亿的国家。',
    correct_boolean: true,
    solving_tip: '回忆世界人口最多的大洲，以及人口最多的两个国家。',
    explanation:
      '①亚洲面积最大，人口也最多，约占世界人口的六成。②世界上人口最多的两个国家都在亚洲，就是中国和印度。③它们的人口都超过了14亿。④所以这句话是正确的。人口多既带来丰富的劳动力，也带来资源和环境的压力。',
    pitfall_summary: '亚洲人口多，但不同地区人口密度差别很大：东部、南部稠密，北部、中部和西部稀疏。',
    core_understanding: '亚洲是世界人口最多的大洲，人口主要分布在东部和南部的平原地区。',
    extension_tip: '追问：亚洲北部人口为什么很稀少？（答：纬度高，气候寒冷，不适合很多人居住。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版（2024）七下第七章亚洲人文环境：亚洲为世界人口最多的大洲，中国、印度人口均超过14亿',
    },
    verify: V,
  },
  {
    id: 'q.geog.asia-environment-human.12',
    topic_id: 'geog.asia-environment-human',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '亚洲分为六个地区。请把下面的地区和位于该地区的国家配对。',
    left_items: [
      { id: 'l1', label: '东亚' },
      { id: 'l2', label: '东南亚' },
      { id: 'l3', label: '南亚' },
      { id: 'l4', label: '西亚' },
    ],
    right_options: [
      { id: 'r4', label: '沙特阿拉伯' },
      { id: 'r1', label: '蒙古' },
      { id: 'r5', label: '埃及' },
      { id: 'r3', label: '印度' },
      { id: 'r2', label: '泰国' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r1' },
      { left_id: 'l2', right_id: 'r2' },
      { left_id: 'l3', right_id: 'r3' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint: '埃及大部分领土在非洲，不属于亚洲的这四个地区，是干扰项。',
    solving_tip: '先在亚洲地图上找到这几个国家，再看它们在亚洲的哪个方向。',
    explanation:
      '①蒙古在我国北边，和中国、日本、朝鲜、韩国一样属于东亚（l1配r1）。②泰国在中南半岛，属于东南亚（l2配r2）。③印度在南亚，是南亚面积最大的国家（l3配r3）。④沙特阿拉伯在阿拉伯半岛，属于西亚（l4配r4）。⑤埃及大部分在非洲，不选。',
    pitfall_summary: '蒙古在我国北边，但它属于东亚，不属于北亚。北亚指的是俄罗斯的亚洲部分。',
    core_understanding: '亚洲按方位分为东亚、东南亚、南亚、西亚、中亚和北亚六个地区。',
    extension_tip: '追问：中国属于亚洲的哪个地区？（答：东亚。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版（2024）七下第七章亚洲分区：蒙古属东亚，泰国属东南亚，印度属南亚，沙特阿拉伯属西亚；埃及主体在非洲',
    },
    verify: V,
  },

  // ==================== Topic 2: geog.neighbors-jp-sea-in-ru ====================
  {
    id: 'q.geog.neighbors-jp-sea-in-ru.1',
    topic_id: 'geog.neighbors-jp-sea-in-ru',
    role: 'primary',
    question_type: 'choice',
    prompt: '日本现代工业高度集中分布在太平洋沿岸和濑户内海沿岸的狭长地带，形成这一空间格局的最主要原因是（ ）',
    options: [
      {
        key: 'A',
        label: '太平洋沿岸平原辽阔且煤、铁、石油等矿产资源储量丰富，便于就近开采原料',
        misconception: '觉得工厂既然这么集中，旁边一定有许多煤矿和铁矿。',
      },
      {
        key: 'B',
        label: '太平洋沿岸远离板块交界带，地壳稳定，几乎不会受到火山和地震灾害威胁',
        misconception: '觉得工厂敢建在海边，就说明这里没有地震。',
      },
      {
        key: 'C',
        label: '日本矿产资源贫乏、国内市场狭小，沿海多优良港湾，海运便利，便于进口原料燃料和出口工业制成品',
      },
      {
        key: 'D',
        label: '日本内陆地区终年严寒、永久冻土广布，完全不适宜人类居住和修建工厂铁路',
        misconception: '把日本内陆的山地想成了西伯利亚的大片冻土区。',
      },
    ],
    correct_option: 'C',
    solving_tip: '先想日本的工厂从哪里买原料，又怎样把产品卖到国外。',
    explanation: '①日本许多工业原料和燃料要进口，不是A说的沿海矿产丰富。②日本靠近板块交界地带，沿海也可能发生地震，B不对。内陆多山，但并非处处长年冰冻，D不对。③沿海港湾多，海船能送来原料，再运走工业品，选C。',
    pitfall_summary: '把工厂多当成矿山多，容易选错。先查原料是当地开采还是从国外运来。',
    core_understanding: '原料进口和产品出口都靠海运的工厂，建在港口附近可以减少陆上转运。',
    extension_tip: '进口铁矿石的船靠港后，哪种厂最方便就近取料？（答：港口旁的钢铁厂。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '依据人教版七下第八章第一节日本：矿产贫乏、国内市场狭小，海岸线曲折多优良港湾，进口原料燃料出口工业品，工业集中于太平洋沿岸和濑户内海沿岸',
    },
    verify: V,
  },
  {
    id: 'q.geog.neighbors-jp-sea-in-ru.2',
    topic_id: 'geog.neighbors-jp-sea-in-ru',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt: '东南亚位于亚洲与大洋洲、太平洋与印度洋之间，是重要的“十字路口”。马来半岛和苏门答腊岛之间的______海峡，是欧洲、非洲经印度洋前往东亚许多港口的重要通道，被日本称为“海上生命线”。',
    accepted_answers: ['马六甲', '马六甲海峡', '馬六甲', '馬六甲海峽', 'Malacca', 'Strait of Malacca', 'Malacca Strait'],
    placeholder: '请填写海峡名称',
    misconception_hint: '别把白令海峡写在这里。白令海峡在亚洲与北美洲之间，不在东南亚。',
    solving_tip: '在地图上找马来半岛和苏门答腊岛，看两者之间的水道。',
    explanation: '①海峡是夹在陆地之间、沟通两片海域的狭窄水道。②马来半岛在这条水道的东北侧，苏门答腊岛在西南侧。船从印度洋驶向东亚，常从这里经过。③两者之间是马六甲海峡，题目已写出“海峡”，填“马六甲”。',
    pitfall_summary: '别把白令海峡写在这里。白令海峡在亚洲与北美洲之间，不在东南亚。',
    core_understanding: '东南亚位于两大洲和两大洋之间，马六甲海峡是连接印度洋与太平洋的重要通道。',
    extension_tip: '这条海峡东北侧是哪座半岛？（答：马来半岛，不是印度半岛。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '依据人教版七下第八章第二节东南亚：位于马来半岛和苏门答腊岛之间的马六甲海峡是连接太平洋与印度洋的重要海上通道',
    },
    verify: V,
  },
  {
    id: 'q.geog.neighbors-jp-sea-in-ru.3',
    topic_id: 'geog.neighbors-jp-sea-in-ru',
    role: 'practice',
    question_type: 'choice',
    prompt: '关于印度的地形格局、气候与粮食生产以及现代服务业发展的叙述，正确的是（ ）',
    options: [
      {
        key: 'A',
        label: '印度以热带季风气候为主，每年 6～9 月盛行来自印度洋的西南季风，因季风进退和强弱反常易发生水旱灾害',
      },
      {
        key: 'B',
        label: '印度地形自北向南依次为喜马拉雅山脉、德干高原和恒河平原三大地形区',
        misconception: '只记得印度有一片高原，就把它放在了平原北边。',
      },
      {
        key: 'C',
        label: '印度全国各地降水量均匀充沛，全国只种植喜湿水稻，完全不种植耐旱小麦',
        misconception: '以为季风能带来雨水，印度各地就都一样湿润。',
      },
      {
        key: 'D',
        label: '印度服务外包产业发达，被称为“世界办公室”，其软件外包产业的发源地是首都新德里',
        misconception: '知道新德里是首都，就觉得软件行业也最早从那里兴起。',
      },
    ],
    correct_option: 'A',
    solving_tip: '先找印度雨季的风从哪里吹来，再对照地形和城市。',
    explanation: '①印度6至9月盛行西南季风，从印度洋带来降水。雨季长短、雨量多少不稳定，容易发生旱涝，A对。②北部是喜马拉雅山，中部是恒河平原，南部是德干高原，B把后两处颠倒了。③印度也种小麦，C不对。软件外包产业发源于班加罗尔，不是新德里，D不对。选A。',
    pitfall_summary: '别把首都当作所有行业的起点。新德里是首都，班加罗尔以软件业闻名。',
    core_understanding: '服务外包是把一部分工作交给外面的专业团队来做，比如请印度团队开发软件。',
    extension_tip: '西南季风来得早、退得晚，雨量又大，要防什么？（答：河水上涨引起的洪涝。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '依据人教版七下第八章第三节印度：北中南为喜马拉雅山—恒河平原—德干高原；6-9月西南季风带来降水易致水旱；水稻小麦并重；软件外包发源地为班加罗尔',
    },
    verify: V,
  },
  {
    id: 'q.geog.neighbors-jp-sea-in-ru.4',
    topic_id: 'geog.neighbors-jp-sea-in-ru',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '判断正误：俄罗斯领土虽然亚洲部分面积约占全国的四分之三，但其首都莫斯科以及全国大部分人口、经济和文化中心都集中在欧洲部分，因此俄罗斯是传统的欧洲国家；同时依托丰富的矿产资源，其重工业和核工业、航空航天工业发达，而消费品制造业发展相对滞后。',
    correct_boolean: true,
    misconception_hint: '不能只看哪边领土大就判断国家属于哪一洲，还要看人口和重要城市。',
    solving_tip: '分开看领土面积、人口分布和主要工业，不要只看国界。',
    explanation: '①俄罗斯跨亚洲和欧洲，亚洲部分面积更大，莫斯科却位于欧洲部分。②俄罗斯大部分人口也住在欧洲部分，许多经济和文化中心都在这里，所以传统上把它看作欧洲国家。③俄罗斯矿产丰富，重工业发达，日常消费品制造业相对较弱。题中说法正确。',
    pitfall_summary: '不能只看哪边领土大就判断国家属于哪一洲，还要看人口和重要城市。',
    core_understanding: '一个地区面积大，人口未必多。西伯利亚冬季严寒漫长，很多地方人烟稀少。',
    extension_tip: '俄罗斯的工业都一样发达吗？（答：不是，重工业比日常消费品制造业发达。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '依据人教版七下第八章第四节俄罗斯：首都莫斯科及大部分人口、许多经济中心在欧洲部分，属传统欧洲国家；自然资源丰富自给，重工业核工业航空航天发达，消费品制造业相对滞后',
    },
    verify: V,
  },
  {
    id: 'q.geog.neighbors-jp-sea-in-ru.5',
    topic_id: 'geog.neighbors-jp-sea-in-ru',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '关于东南亚地形水系、城市分布与热带农业生产的叙述，正确的有（ ）',
    options: [
      {
        key: 'A',
        label: '中南半岛地势北高南低，具有“山河相间、纵列分布”的地形特征，大河多自北向南流',
      },
      {
        key: 'B',
        label: '中南半岛的大城市（如河内、金边、万象、曼谷、仰光）主要分布在河流沿岸及河口三角洲',
      },
      {
        key: 'C',
        label: '东南亚气候温凉干旱、草原广布，粮食作物以耐寒春小麦为主，不产热带经济作物',
        misconception: '觉得半岛上山地多，气候就该凉爽，适合种春小麦。',
      },
      {
        key: 'D',
        label: '东南亚湿热的气候条件使其成为世界重要的稻米产区，也是天然橡胶、棕榈油、椰子和蕉麻纤维的最大产地',
      },
    ],
    correct_options: ['A', 'B', 'D'],
    misconception_hint: '别把河口和沿河混为一谈。万象在湄公河沿岸，并不在河口。',
    solving_tip: '先看山脉和河流往哪个方向延伸，再看当地的气温和雨水。',
    explanation: '①中南半岛北高南低，山脉和大河一条隔着一条向南延伸，A对。②大河沿岸和河口泥沙堆成的三角洲地势平坦、水源充足，大城市多，B对。③东南亚大部分地区湿热，适合水稻和橡胶树等生长，并非温凉干旱，C错、D对。选A、B、D。',
    pitfall_summary: '别把河口和沿河混为一谈。万象在湄公河沿岸，并不在河口。',
    core_understanding: '河流可以供水和通航，还能带来泥沙形成平地，所以许多城市沿河发展。',
    extension_tip: '城市靠近河流也有什么不便？（答：洪水来时，低洼地段容易被淹。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '依据人教版七下第八章第二节东南亚：中南半岛山河相间纵列分布，大城市主要在河流沿岸及河口三角洲；湿热气候盛产水稻及天然橡胶、棕榈油、椰子、蕉麻',
    },
    verify: V,
  },
  {
    id: 'q.geog.neighbors-jp-sea-in-ru.6',
    topic_id: 'geog.neighbors-jp-sea-in-ru',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '在比例尺为 $1:20\\,000\\,000$（即图上 $1$ 厘米代表实地距离 $200$ 千米）的东南亚航运略图上，量得马六甲海峡两端出入口之间的图上距离约为 $5.4$ 厘米。据此计算，该海峡两端的实地距离约为多少千米？',
    correct_value: '1080',
    unit: '千米',
    input_hint: '请直接输入纯整数（无需输入单位“千米”）',
    solving_tip: '题目已把比例尺换成千米，先看每厘米代表多远。',
    explanation: '①图上1厘米相当于实地200千米，要求的是实地距离。②量得5.4厘米，相当于5.4个200千米。用5.4×200＝1080，得到约1080千米。③反过来验算，1080÷200＝5.4，正好是图上量出的厘米数，填1080。',
    pitfall_summary: '题里已经把厘米换成千米，不要算完又除一次。写出每厘米代表的千米数再乘。',
    core_understanding: '比例尺相同，图上距离是原来的几倍，表示的实地距离也是原来的几倍。',
    extension_tip: '同一幅图上两港相距3厘米，实地有多远？（答：3×200＝600千米。）',
    math_check: {
      kind: 'rational_eval',
      expression: '5.4 * (20000000 / 100000)',
      expected: '1080',
    },
    verify: V,
  },
  {
    id: 'q.geog.neighbors-jp-sea-in-ru.7',
    topic_id: 'geog.neighbors-jp-sea-in-ru',
    role: 'practice',
    question_type: 'step_order',
    prompt: '如果沿纬线方向自西向东横穿俄罗斯全境，请将俄罗斯自西向东依次分布的四大地形区按空间先后顺序排列：',
    items: [
      { id: 's3', label: '叶尼塞河与勒拿河之间：中西伯利亚高原' },
      { id: 's1', label: '乌拉尔山脉以西（欧洲部分）：东欧平原' },
      { id: 's4', label: '勒拿河以东直至太平洋沿岸：东西伯利亚山地' },
      { id: 's2', label: '乌拉尔山脉与叶尼塞河之间：西西伯利亚平原' },
    ],
    correct_order: ['s1', 's2', 's3', 's4'],
    misconception_hint: '“西西伯利亚”里的“西”只说它在西伯利亚西部。它还在东欧平原以东。',
    solving_tip: '从俄罗斯欧洲部分出发，先找乌拉尔山，再找两条大河。',
    explanation: '①乌拉尔山脉以西是东欧平原，越过山脉到叶尼塞河之间是西西伯利亚平原。②继续向东，叶尼塞河与勒拿河之间是中西伯利亚高原。③勒拿河以东是东西伯利亚山地。所以先后经过两片平原、一片高原，最后到山地。',
    pitfall_summary: '“西西伯利亚”里的“西”只说它在西伯利亚西部。它还在东欧平原以东。',
    core_understanding: '乌拉尔山脉、叶尼塞河和勒拿河从西往东排列，可以用来区分俄罗斯四大地形区。',
    extension_tip: '越过叶尼塞河向东走，先到哪个地形区？（答：中西伯利亚高原。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '依据人教版七下第八章第四节俄罗斯地形图与表格：自西向东依次为东欧平原—西西伯利亚平原—中西伯利亚高原—东西伯利亚山地',
    },
    verify: V,
  },
  {
    id: 'q.geog.neighbors-jp-sea-in-ru.8',
    topic_id: 'geog.neighbors-jp-sea-in-ru',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将我国邻近地区和国家的代表性城市或岛屿与其核心地理特征一一对应起来：',
    left_items: [
      { id: 'l1', label: '班加罗尔（印度）' },
      { id: 'l2', label: '曼谷（泰国）' },
      { id: 'l3', label: '莫斯科（俄罗斯）' },
      { id: 'l4', label: '本州岛（日本）' },
    ],
    right_options: [
      { id: 'r1', label: '位于昭披耶河（湄南河）河口三角洲，是中南半岛典型的沿河分布首都' },
      { id: 'r2', label: '日本四大岛中面积最大、人口及太平洋沿岸工业城市最集中的主岛' },
      { id: 'r3', label: '印度软件外包产业的发源地，支撑印度赢得“世界办公室”称号' },
      { id: 'r4', label: '位于东欧平原中部，是俄罗斯首都及欧洲部分放射状铁路网的中心' },
      { id: 'r5', label: '位于北冰洋沿岸，是俄罗斯北部的海港' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r1' },
      { left_id: 'l3', right_id: 'r4' },
      { left_id: 'l4', right_id: 'r2' },
    ],
    misconception_hint: '两座首都都很重要，但一座以沿河位置提示，一座以铁路网提示。别只看“首都”。',
    solving_tip: '先分出唯一的岛屿，再把另外三座城市放回各自的国家。',
    explanation: '①本州岛是日本最大的岛屿，东京就在岛上。班加罗尔在印度，是软件外包产业的发源地。②泰国的曼谷在昭披耶河三角洲，俄罗斯的莫斯科在东欧平原，是铁路网的中心。③这样四处都配好了，没有一处是北冰洋沿岸的港口。',
    pitfall_summary: '两座首都都很重要，但一座以沿河位置提示，一座以铁路网提示。别只看“首都”。',
    core_understanding: '找城市可以看附近的河流、交通线和主要产业，找岛屿可以比较位置和面积。',
    extension_tip: '日本首都东京在哪一座大岛上？（答：日本面积最大的本州岛。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '依据人教版七下第八章第1-4节：班加罗尔为印度软件外包发源地，曼谷临昭披耶河，莫斯科在东欧平原为放射铁路中心，本州岛为日本最大岛',
    },
    verify: V,
  },
  {
    id: 'q.geog.neighbors-jp-sea-in-ru.9',
    topic_id: 'geog.neighbors-jp-sea-in-ru',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '小明在总结“俄罗斯铁路与内河航运分布成因”时写下了四步分析，请找出其中最早出现地理事实与因果错误的一步，并选出正确的修正方案：',
    steps: [
      {
        id: 's1',
        label:
          '第一步：俄罗斯铁路分布欧洲部分密集、亚洲部分稀疏，欧洲部分形成以莫斯科为中心的放射状铁路网，横跨亚欧的西伯利亚大铁路被称为“亚欧大陆桥”。',
      },
      {
        id: 's2',
        label:
          '第二步：亚洲部分的鄂毕河、叶尼塞河、勒拿河水量丰富，由于所处纬度低终年不结冰且流向与俄罗斯东西向客货流方向一致，因此内河航运价值极高。',
      },
      {
        id: 's3',
        label:
          '第三步：西伯利亚北部纬度高、气候严寒漫长，冻土层深厚且人口稀少，在北部平原冻土区修建铁路难度大、经济效益低。',
      },
      {
        id: 's4',
        label:
          '第四步：综合自然与人文条件，西伯利亚大铁路选择沿着纬度较低气温较高、矿产资源丰富且人口城市较集中的南部山区修建。',
      },
    ],
    error_step_id: 's2',
    correction_options: [
      {
        key: 'A',
        label: '应将第二步修改为：鄂毕河、叶尼塞河、勒拿河均位于欧洲东欧平原，因流经热带沙漠水量干涸而航运价值低',
        misconception: '听说俄罗斯是欧洲国家，就把境内的大河都放在欧洲。',
      },
      {
        key: 'B',
        label:
          '应将第二步修改为：鄂毕河、叶尼塞河、勒拿河所处纬度高、冬季寒冷漫长导致结冰期长，且自南向北流向与俄罗斯东西向客货流方向不一致，航运价值较低',
      },
      {
        key: 'C',
        label: '应将第二步修改为：西伯利亚三大河全部自西向东注入太平洋，因全程穿过高山峡谷落差过大而无法通航',
        misconception: '以为俄罗斯国土东西很长，河流也都该向东流。',
      },
      {
        key: 'D',
        label: '应将第二步修改为：俄罗斯全年高温多雨，三大河因夏季台风洪涝频繁而放弃水运改走公路运输',
        misconception: '把夏天部分地区有洪水当成俄罗斯全年高温多雨。',
      },
    ],
    correct_option: 'B',
    misconception_hint: '河水多不一定方便运输。还要看一年能通航多久，船行方向是否适合运货。',
    solving_tip: '先看西伯利亚冬天有多长，再比较河水和货物的去向。',
    explanation: '①俄罗斯铁路西密东疏，欧洲部分有许多铁路从莫斯科向外延伸，第一步没错。②第二步最先出错。三条河在亚洲北部，结冰期长，又大致向北流，和东西向运输不一致。③A把河流放到欧洲，C把河口放在太平洋，D把严寒说成炎热。南部较暖、人口较多，后两步合理，选B。',
    pitfall_summary: '河水多不一定方便运输。还要看一年能通航多久，船行方向是否适合运货。',
    core_understanding: '铁路选线既要看地面是否容易施工，也要看沿途有多少城市、矿山和乘客。',
    extension_tip: '为什么西伯利亚南部对货运的需求较大？（答：矿产多，城市和人口也比较集中。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '依据人教版七下第八章第四节俄罗斯交通：西伯利亚北流大河纬度高结冰期长且流向与东西客货流方向不一致，航运价值低；大铁路沿南部山区修建',
    },
    verify: V,
  },
  {
    id: 'q.geog.neighbors-jp-sea-in-ru.10',
    topic_id: 'geog.neighbors-jp-sea-in-ru',
    role: 'practice',
    question_type: 'choice',
    prompt: '日本是一个多火山、地震的国家。主要原因是（  ）',
    options: [
      {
        key: 'A',
        label: '国土面积小，山地多',
        misconception: '面积大小和山地多少不是火山、地震多的原因，关键要看是否在板块交界处。',
      },
      {
        key: 'B',
        label: '气候温和湿润，降水多',
        misconception: '降水多可能引发滑坡、泥石流，但火山和地震是地壳运动造成的，和气候无关。',
      },
      {
        key: 'C',
        label: '四面环海，岛屿多',
        misconception: '四面环海的国家不一定多地震，比如澳大利亚就很少。',
      },
      { key: 'D', label: '位于亚欧板块和太平洋板块的交界处' },
    ],
    correct_option: 'D',
    solving_tip: '火山和地震是地壳运动造成的。想想日本在板块分布图上的位置。',
    explanation:
      '①火山和地震多发生在板块交界的地方，那里地壳很活跃。②日本正好在亚欧板块和太平洋板块的交界处，属于环太平洋火山地震带，D正确。③国土小、气候湿润都不是火山地震多的原因，A、B错。④四面环海也不是原因，澳大利亚四面环海却很少地震，C错。',
    pitfall_summary: '判断一个地方地震多不多，看的是板块位置，不是靠不靠海、山多不多。',
    core_understanding: '日本位于板块交界处，多火山、地震；日本人重视防震，房屋多采用抗震设计。',
    extension_tip: '追问：日本著名的火山叫什么？（答：富士山。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版（2024）七下第八章第一节《日本》：日本位于亚欧板块与太平洋板块交界处，多火山地震',
    },
    verify: V,
  },
  {
    id: 'q.geog.neighbors-jp-sea-in-ru.11',
    topic_id: 'geog.neighbors-jp-sea-in-ru',
    role: 'practice',
    question_type: 'true_false',
    prompt: '判断正误：俄罗斯是世界上面积最大的国家，领土横跨亚洲和欧洲两个大洲。',
    correct_boolean: true,
    solving_tip: '在世界地图上找到俄罗斯，看看乌拉尔山脉东西两边分别属于哪个大洲。',
    explanation:
      '①俄罗斯领土面积约1700万平方千米，是世界上面积最大的国家。②乌拉尔山脉是亚洲和欧洲的分界线之一。③俄罗斯在乌拉尔山脉以西的部分属于欧洲，以东的部分属于亚洲。④所以俄罗斯地跨亚欧两洲，这句话是正确的。',
    pitfall_summary: '俄罗斯的亚洲部分面积更大，但首都和大部分人口在欧洲部分。',
    core_understanding: '俄罗斯是世界面积最大的国家，地跨亚欧两洲，以乌拉尔山脉为界分为欧洲部分和亚洲部分。',
    extension_tip: '追问：俄罗斯的首都是哪座城市，在哪个大洲？（答：莫斯科，在欧洲部分。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版（2024）七下第八章第四节《俄罗斯》：俄罗斯是世界面积最大的国家，地跨亚欧两洲',
    },
    verify: V,
  },
  {
    id: 'q.geog.neighbors-jp-sea-in-ru.12',
    topic_id: 'geog.neighbors-jp-sea-in-ru',
    role: 'practice',
    question_type: 'step_order',
    prompt: '从印度北部边境出发，一路向南走到印度半岛南端的海边。请按先后顺序排列经过的地方。',
    items: [
      { id: 's1', label: '德干高原，地势较高，面积广大' },
      { id: 's2', label: '喜马拉雅山脉，山高雪多' },
      { id: 's3', label: '印度半岛南端，面对印度洋' },
      { id: 's4', label: '恒河平原，地势低平，人口稠密' },
    ],
    correct_order: ['s2', 's4', 's1', 's3'],
    misconception_hint: '恒河平原在中部，德干高原在南部，不要把顺序排反。',
    solving_tip: '记住印度地形“北部山地、中部平原、南部高原”。',
    explanation:
      '①印度北部边境是高大的喜马拉雅山脉（s2）。②向南走下山，进入地势低平的恒河平原，这里人口稠密，农业发达（s4）。③继续向南，到达面积广大的德干高原（s1）。④最后到达印度半岛南端，面对印度洋（s3）。顺序是 s2→s4→s1→s3。',
    pitfall_summary: '恒河平原和德干高原的位置容易记反。恒河从北边的山地流出，所以平原在北，高原在南。',
    core_understanding: '印度地形大致分为三部分：北部是喜马拉雅山地，中部是恒河平原，南部是德干高原。',
    extension_tip: '追问：恒河平原为什么人口稠密？（答：地势平坦，土壤肥沃，水源充足，适合发展农业。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版（2024）七下第八章第三节《印度》：印度地形自北向南为喜马拉雅山地、恒河平原、德干高原',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'geog-g7b-asia-neighbors-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
