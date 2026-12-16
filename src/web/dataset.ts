import rawManifest from '../../data/manifest.json';
import rawTopics from 'virtual:rt-topics';
import rawDependencies from '../../data/dependencies.json';
import {
  ALL_SUBJECT_IDS,
  type ChainModule,
  type Dependency,
  type Manifest,
  type Question,
  type RootTraceDataset,
  type SubjectId,
  type Topic,
  type VerifyStatus,
} from '../schema/index.ts';
import { getLoadedQuestions, getStudyGuide } from './questionBank.ts';

/**
 * Topics arrive without their lessons; `study_guide` reads through to the lazily loaded chunk of
 * the topic's subject, so it is undefined until that subject has been loaded (see questionBank.ts).
 * Topic objects stay the same references, so memoized lookups keep working after a load.
 */
const TOPICS: Topic[] = rawTopics.map((t) =>
  Object.defineProperty(t, 'study_guide', {
    get: () => getStudyGuide(t.id),
    enumerable: true,
    configurable: true,
  }),
);

/**
 * Graph data is bundled statically; `questions` and each topic's `study_guide` only hold the
 * subjects loaded so far (see questionBank.ts). Load the needed subjects before handing DATASET
 * to the engine.
 */
export const DATASET: RootTraceDataset = {
  manifest: rawManifest as Manifest,
  topics: TOPICS,
  dependencies: rawDependencies as Dependency[],
  get questions() {
    return getLoadedQuestions();
  },
};

/** Subjects of every topic in the entry's backward prerequisite cone (hard + soft edges). */
export function subjectsForDiagnosis(entryTopicId: string): SubjectId[] {
  const subjectOf = new Map(DATASET.topics.map((t) => [t.id, t.subject]));
  const incoming = new Map<string, string[]>();
  for (const d of DATASET.dependencies) {
    incoming.set(d.to, [...(incoming.get(d.to) ?? []), d.from]);
  }
  const seen = new Set<string>();
  const queue = [entryTopicId];
  while (queue.length > 0) {
    const id = queue.pop()!;
    if (seen.has(id)) continue;
    seen.add(id);
    queue.push(...(incoming.get(id) ?? []));
  }
  const subjects = new Set<SubjectId>();
  for (const id of seen) {
    const s = subjectOf.get(id);
    if (s) subjects.add(s);
  }
  return [...subjects];
}

export const VISIBLE_SUBJECT_IDS: SubjectId[] = ALL_SUBJECT_IDS.filter((subId) =>
  DATASET.topics.some((t) => t.subject === subId),
);

export const REPO_GITHUB_URL = 'https://github.com/apex5game/roottrace';

export const SUBJECT_META: Record<
  SubjectId,
  {
    name: string;
    subtitle: string;
    heroPainPoint: string;
    recommendedEntryIds: Array<{ id: string; label: string }>;
    accentClass: string;
    activeTabClass: string;
    modules: ChainModule[];
  }
> = {
  math: {
    name: '数学',
    subtitle: '小学一–六年级 → 初中七–九年级',
    heroPainPoint: '初中二次函数、分式方程、圆与三角函数老丢分？根源常常卡在小学的小数运算律、通分比例、移项变号或平行线全等导角。',
    recommendedEntryIds: [
      { id: 'alg.vieta-quad-modeling', label: '初三代数建模：韦达定理与二次函数利润最值（九年级）' },
      { id: 'geo.trig-right-triangle', label: '初三几何压轴：锐角三角函数与解直角三角形（九年级）' },
      { id: 'geo.circle-chord-tangent', label: '圆与切线起点：垂径定理、圆周角与扇形面积（九年级）' },
      { id: 'alg.rational-expr-eq', label: '八年级高频卡点：分式通分、分式方程与验根（八年级）' },
    ],
    accentClass: 'bg-teal-50 text-teal-900 border-teal-200',
    activeTabClass: 'bg-teal-800 text-white border-teal-800',
    modules: [
      'quad_func_alg',
      'linear_func',
      'linear_eq',
      'rational',
      'fraction',
      'num_dec_ops',
      'geometry',
      'stat_prob',
    ],
  },
  english: {
    name: '英语',
    subtitle: '小学三–六年级 → 初中七–九年级',
    heroPainPoint: '初中宾语从句、定语从句、现在完成时、主谓一致总选错？根源往往是小学没分清自然拼读音素、be 动词与助动词 do，或疑问转陈述语序没搞懂。',
    recommendedEntryIds: [
      { id: 'eng.object-clause', label: '语法推荐起点：宾语从句三要素（九年级）' },
      { id: 'eng.relative-clause', label: '长难句起点：定语从句 who/which/that（九年级）' },
      { id: 'eng.subject-verb-agreement', label: '中考高频易错：主谓一致就近/就远/意义原则（九年级）' },
      { id: 'eng.result-purpose-clauses', label: '八年级核心句式：so/such...that 与 too...to（八年级）' },
    ],
    accentClass: 'bg-indigo-50 text-indigo-900 border-indigo-200',
    activeTabClass: 'bg-indigo-800 text-white border-indigo-800',
    modules: ['eng_clauses', 'eng_tense_voice', 'eng_foundation'],
  },
  physics: {
    name: '物理',
    subtitle: '初中八–九年级（力学 · 电学 · 声光 · 热学）',
    heroPainPoint: '初二凸透镜压强浮力、初三比热容欧姆定律电功率一做就懵？根源往往卡在常用物理量单位换算、刻度尺温度计读数、二力平衡或没认准串并联电路。',
    recommendedEntryIds: [
      { id: 'phy.convex-lens-eye', label: '八上头号难点：凸透镜成像规律与视力矫正（八年级）' },
      { id: 'phy.lever-pulley-efficiency', label: '八下力学终点：杠杆力臂、滑轮组与机械效率（八年级）' },
      { id: 'phy.heat-engine-efficiency', label: '九年级热学综合：四冲程热机、热值与热效率（九年级）' },
      { id: 'phy.va-experiment-bulb-curve', label: '九年级电学实验：伏安法测小灯泡与电路查故障（九年级）' },
    ],
    accentClass: 'bg-amber-50 text-amber-900 border-amber-200',
    activeTabClass: 'bg-amber-800 text-white border-amber-800',
    modules: ['phy_mechanics', 'phy_electricity', 'phy_thermal_energy', 'phy_optics_waves'],
  },
  chemistry: {
    name: '化学',
    subtitle: '初中九年级（微观构成 · 方程式 · 金属溶液 · 酸碱盐）',
    heroPainPoint: '初三酸碱盐复分解除杂、金属滤液滤渣、溶解度曲线和化学方程式计算总丢分？根源往往是化合价与化学式没写准、分子原子离子没分清或实验基本操作不熟。',
    recommendedEntryIds: [
      { id: 'chem.salts-metathesis-fertilizers', label: '九下压轴难点：常见盐、复分解反应与离子除杂（九年级）' },
      { id: 'chem.metals-activity-series', label: '金属高频卡点：金属活动性顺序与滤液滤渣分析（九年级）' },
      { id: 'chem.solutions-solubility-percent', label: '溶液综合诊断：溶解度曲线与溶质质量分数配制（九年级）' },
      { id: 'chem.mass-conservation-equations', label: '九上核心基石：质量守恒定律与化学方程式计算（九年级）' },
    ],
    accentClass: 'bg-cyan-50 text-cyan-900 border-cyan-200',
    activeTabClass: 'bg-cyan-800 text-white border-cyan-800',
    modules: [
      'chem_acids_bases_society',
      'chem_metals_solutions',
      'chem_elements_reactions',
      'chem_matter_micro',
    ],
  },
  biology: {
    name: '生物',
    subtitle: '初中七–八年级（细胞类群 · 植物生态 · 人体生理 · 遗传进化）',
    heroPainPoint: '血液循环路径、尿的形成、反射弧神经调节或孟德尔显隐性遗传题总混淆？根源常常卡在动植物细胞结构功能、组织器官层次、光合呼吸实质或染色体传递规律。',
    recommendedEntryIds: [
      { id: 'bio.genes-inheritance-mendel', label: '八下遗传核心：基因显隐性遗传与性别决定（八年级）' },
      { id: 'bio.ecosystem-foodchain-biosphere', label: '八上生态高频：食物链书写、能量流动与生物富集（八年级）' },
      { id: 'bio.human-excretion-urinary', label: '七下生理难点：肾单位滤过重吸收与血液循环（七年级）' },
      { id: 'bio.transpiration-photosynthesis-respiration', label: '七下植物主干：蒸腾、光合作用与呼吸作用实验（七年级）' },
    ],
    accentClass: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    activeTabClass: 'bg-emerald-800 text-white border-emerald-800',
    modules: [
      'bio_genetics_evolution',
      'bio_human_health',
      'bio_plants_ecology',
      'bio_cells_diversity',
    ],
  },
  geography: {
    name: '地理',
    subtitle: '初中七–八年级（地球地图 · 世界地理 · 中国地理与四大区域）',
    heroPainPoint: '中国四大地理区域、季风气候河流和世界区域综合题不会读图分析？根源往往是七上经纬网半球划分、地球公转节气、等高线地形图或气候柱状曲线图判读没过关。',
    recommendedEntryIds: [
      { id: 'geog.china-divide-north', label: '八下区域核心：秦岭—淮河分界线与北方地区（八年级）' },
      { id: 'geog.china-terrain-climate-rivers', label: '八上总论基石：中国三级阶梯地形、气候与长江黄河（八年级）' },
      { id: 'geog.weather-climate-types', label: '七上高频难点：气温降水分布与世界气候类型判读（七年级）' },
      { id: 'geog.maps-contour-topography', label: '读图基本功：比例尺定向与等高线地形图判读（七年级）' },
    ],
    accentClass: 'bg-sky-50 text-sky-900 border-sky-200',
    activeTabClass: 'bg-sky-800 text-white border-sky-800',
    modules: ['geo_china', 'geo_world_regions', 'geo_world_general', 'geo_earth_maps'],
  },
  history: {
    name: '历史',
    subtitle: '初中七–九年级（中国古代史 · 中国近现代史 · 世界历史）',
    heroPainPoint: '材料题时空错位、分不清制度演变与改革性质、中外历史联系不上？顺着时代因果链往回查，就能定位是哪一段朝代制度、近代条约探索或世界革命脉络出了断档。',
    recommendedEntryIds: [
      { id: 'hist.xinhai-mayfourth-ccp-birth', label: '八上近代转折：辛亥革命、五四运动与中共诞生（八年级）' },
      { id: 'hist.reform-opening-socialism-road', label: '八下现代主线：十一届三中全会与改革开放进程（八年级）' },
      { id: 'hist.ming-qing-consolidation', label: '七下古代收官：明清君主专制强化与边疆治理脉络（七年级）' },
      { id: 'hist.world-wars-interwar-order', label: '九下世界变局：两次世界大战、十月革命与罗斯福新政（九年级）' },
    ],
    accentClass: 'bg-rose-50 text-rose-900 border-rose-200',
    activeTabClass: 'bg-rose-800 text-white border-rose-800',
    modules: [
      'hist_world',
      'hist_contemporary_china',
      'hist_modern_china',
      'hist_ancient_china',
    ],
  },
};

export const MODULE_META: Record<
  ChainModule,
  { title: string; shortTitle: string; stageLabel: string; badgeClass: string; subject: SubjectId }
> = {
  quad_func_alg: {
    title: '因式分解、分式、二次方程与二次函数',
    shortTitle: '二次方程函数',
    stageLabel: '初中 · 八/九年级',
    badgeClass: 'bg-cyan-50 text-cyan-800 border-cyan-200',
    subject: 'math',
  },
  linear_func: {
    title: '坐标系、函数的概念与一次函数',
    shortTitle: '坐标与一次函数',
    stageLabel: '初中 · 七/八年级',
    badgeClass: 'bg-teal-50 text-teal-800 border-teal-200',
    subject: 'math',
  },
  linear_eq: {
    title: '一次方程、方程组与不等式',
    shortTitle: '方程与不等式',
    stageLabel: '初中 · 七年级',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
    subject: 'math',
  },
  rational: {
    title: '有理数、数轴与整式加减',
    shortTitle: '有理数与整式',
    stageLabel: '初中 · 七年级',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    subject: 'math',
  },
  fraction: {
    title: '分数初步与运算、公倍数、比和正反比例',
    shortTitle: '分数与比例',
    stageLabel: '小学 · 三–六年级',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    subject: 'math',
  },
  num_dec_ops: {
    title: '整数小数四则与运算律、常见量、因数质数、负数与百分数',
    shortTitle: '数与四则运算',
    stageLabel: '小学 · 一–六年级',
    badgeClass: 'bg-lime-50 text-lime-800 border-lime-200',
    subject: 'math',
  },
  geometry: {
    title: '几何图形：运动与位置、平行全等、四边形、旋转与圆、三视图',
    shortTitle: '几何图形',
    stageLabel: '小学三年级 → 初中九年级',
    badgeClass: 'bg-purple-50 text-purple-800 border-purple-200',
    subject: 'math',
  },
  stat_prob: {
    title: '统计调查与直方图、方差箱线图与树状图概率',
    shortTitle: '统计与概率',
    stageLabel: '小学六年级 → 初中九年级',
    badgeClass: 'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200',
    subject: 'math',
  },
  eng_clauses: {
    title: '三大从句、It 形式主语从句与句子类型综合',
    shortTitle: '复合句与从句',
    stageLabel: '初中 · 七–九年级',
    badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    subject: 'english',
  },
  eng_tense_voice: {
    title: '核心时态、被动语态与非谓语动词',
    shortTitle: '时态与语态',
    stageLabel: '小学五年级 → 初中九年级',
    badgeClass: 'bg-blue-50 text-blue-800 border-blue-200',
    subject: 'english',
  },
  eng_foundation: {
    title: '代词、名词单复数、be/助动词、句型骨架与比较等级',
    shortTitle: '词法与句型',
    stageLabel: '小学三年级 → 初中九年级',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    subject: 'english',
  },
  phy_mechanics: {
    title: '力学主线：单位测量 · 力与牛顿第一定律 · 压强浮力 · 功与滑轮效率',
    shortTitle: '测量与力学',
    stageLabel: '初中 · 八年级',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    subject: 'physics',
  },
  phy_electricity: {
    title: '电磁与现代物理：电荷电路 · 欧姆电功率 · 电磁感应与核能',
    shortTitle: '电学与电磁',
    stageLabel: '初中 · 九年级',
    badgeClass: 'bg-rose-50 text-rose-800 border-rose-200',
    subject: 'physics',
  },
  phy_thermal_energy: {
    title: '热学与内能：物态变化 · 分子动理论与比热容 · 热机效率',
    shortTitle: '物态与热学',
    stageLabel: '初中 · 八/九年级',
    badgeClass: 'bg-orange-50 text-orange-800 border-orange-200',
    subject: 'physics',
  },
  phy_optics_waves: {
    title: '声光与透镜：声现象三特性 · 光的反射折射 · 凸透镜与视力',
    shortTitle: '声光与透镜',
    stageLabel: '初中 · 八年级',
    badgeClass: 'bg-violet-50 text-violet-800 border-violet-200',
    subject: 'physics',
  },
  chem_matter_micro: {
    title: '物质变化与实验基本功 · 分子原子离子 · 元素与化学式化合价',
    shortTitle: '微观与化学式',
    stageLabel: '初中 · 九年级上册',
    badgeClass: 'bg-cyan-50 text-cyan-800 border-cyan-200',
    subject: 'chemistry',
  },
  chem_elements_reactions: {
    title: '空气氧气 · 水的净化电解 · 质量守恒与方程式 · 碳氧化物与燃烧能源',
    shortTitle: '氧气水与方程式',
    stageLabel: '初中 · 九年级上册',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
    subject: 'chemistry',
  },
  chem_metals_solutions: {
    title: '金属材料、活动性顺序与炼铁防锈 · 溶液溶解度与溶质质量分数',
    shortTitle: '金属与溶液',
    stageLabel: '初中 · 九年级下册',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    subject: 'chemistry',
  },
  chem_acids_bases_society: {
    title: '常见的酸碱与中和反应 · 常见盐与复分解化肥 · 化学健康与可持续发展',
    shortTitle: '酸碱盐与社会',
    stageLabel: '初中 · 九年级下册',
    badgeClass: 'bg-teal-50 text-teal-800 border-teal-200',
    subject: 'chemistry',
  },
  bio_cells_diversity: {
    title: '显微镜与动植物细胞 · 结构层次 · 植物动物微生物类群与分类',
    shortTitle: '细胞与生物类群',
    stageLabel: '初中 · 七年级上册',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    subject: 'biology',
  },
  bio_plants_ecology: {
    title: '被子植物的一生 · 蒸腾光合呼吸作用 · 生态系统食物链与生态安全',
    shortTitle: '植物与生态',
    stageLabel: '初中 · 七年级下册 / 八年级上册',
    badgeClass: 'bg-lime-50 text-lime-800 border-lime-200',
    subject: 'biology',
  },
  bio_human_health: {
    title: '人体营养呼吸血液循环与泌尿 · 眼耳神经运动与激素 · 传染病与免疫急救',
    shortTitle: '人体生理与健康',
    stageLabel: '初中 · 七年级下册 / 八年级上册',
    badgeClass: 'bg-rose-50 text-rose-800 border-rose-200',
    subject: 'biology',
  },
  bio_genetics_evolution: {
    title: '无性与有性生殖 · 基因显隐性遗传与性别决定 · 自然选择与生物多样性',
    shortTitle: '生殖遗传与进化',
    stageLabel: '初中 · 八年级下册',
    badgeClass: 'bg-violet-50 text-violet-800 border-violet-200',
    subject: 'biology',
  },
  geo_earth_maps: {
    title: '地球宇宙环境与经纬网 · 地球自转公转节气 · 地图与等高线地形图',
    shortTitle: '地球与地图',
    stageLabel: '初中 · 七年级上册',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
    subject: 'geography',
  },
  geo_world_general: {
    title: '大洲大洋与板块运动 · 天气气温降水与世界气候 · 人口城乡文化与发展',
    shortTitle: '世界地理总论',
    stageLabel: '初中 · 七年级上册',
    badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    subject: 'geography',
  },
  geo_world_regions: {
    title: '亚洲地理方法 · 邻近国家 · 西亚欧洲非洲澳大利亚 · 美巴与极地',
    shortTitle: '世界地理分区',
    stageLabel: '初中 · 七年级下册',
    badgeClass: 'bg-cyan-50 text-cyan-800 border-cyan-200',
    subject: 'geography',
  },
  geo_china: {
    title: '中国疆域人口 · 地形气候长江黄河 · 资源经济美丽中国 · 四大地理区域',
    shortTitle: '中国地理',
    stageLabel: '初中 · 八年级上/下册',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    subject: 'geography',
  },
  hist_ancient_china: {
    title: '中国古代史：史前夏商周 · 秦汉丝路 · 魏晋交融 · 隋唐盛世 · 宋元明清',
    shortTitle: '中国古代史',
    stageLabel: '初中 · 七年级上/下册',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    subject: 'history',
  },
  hist_modern_china: {
    title: '中国近代史：列强侵华与早期现代化 · 辛亥五四中共诞生 · 井冈山长征抗战解放',
    shortTitle: '中国近代史',
    stageLabel: '初中 · 八年级上册',
    badgeClass: 'bg-rose-50 text-rose-800 border-rose-200',
    subject: 'history',
  },
  hist_contemporary_china: {
    title: '中国现代史：新中国成立与社会主义制度 · 改革开放 · 中国特色社会主义新时代',
    shortTitle: '中国现代史',
    stageLabel: '初中 · 八年级下册',
    badgeClass: 'bg-red-50 text-red-800 border-red-200',
    subject: 'history',
  },
  hist_world: {
    title: '世界历史：古代亚非欧 · 近代文艺复兴与资产阶级革命 · 工业革命与两次大战后格局',
    shortTitle: '世界历史',
    stageLabel: '初中 · 九年级上/下册',
    badgeClass: 'bg-purple-50 text-purple-800 border-purple-200',
    subject: 'history',
  },
};

export const QUESTION_TYPE_LABELS: Record<Question['question_type'], string> = {
  choice: '单选题',
  multi_choice: '多选题',
  numeric_or_fraction: '计算填空题',
  fill_blank: '填空题',
  true_false: '判断题',
  step_order: '排序题',
  match_pairs: '配对题',
  error_spot: '分步找错题',
};

export const VERIFY_STATUS_META: Record<
  VerifyStatus,
  { label: string; shortLabel: string; badgeClass: string; dotColor: string }
> = {
  confirmed: {
    label: '答案与解析已逐题确认',
    shortLabel: '已确认',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-300',
    dotColor: '#059669',
  },
  unverified: {
    label: '编写整理中（逐题确认后才用于测试）',
    shortLabel: '整理中',
    badgeClass: 'bg-slate-100 text-slate-600 border-slate-300',
    dotColor: '#94a3b8',
  },
};

const NO_PERSONAL_INFO = '（请不要填写孩子的姓名、学校等个人信息）';

function issueUrl(title: string, body: string): string {
  return `${REPO_GITHUB_URL}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
}

/** 错题反馈 for one question: opens a pre-filled GitHub issue. */
export function buildQuestionFeedbackIssueUrl(questionId: string, dataVersion: string): string {
  return issueUrl(
    `[错题反馈] ${questionId} (v${dataVersion})`,
    `### 题目编号\n\`${questionId}\`（版本：\`v${dataVersion}\`）\n\n### 哪里不对\n- [ ] 答案错了\n- [ ] 解析有错或讲不通\n- [ ] 题干有歧义、看不懂\n- [ ] 图形或公式显示有问题\n\n### 具体说明\n${NO_PERSONAL_INFO}\n`,
  );
}

/** 错题反馈 for a lesson: its study guide or its prerequisite links. */
export function buildTopicFeedbackIssueUrl(topicId: string, topicName: string, dataVersion: string): string {
  return issueUrl(
    `[讲义反馈] ${topicName}（${topicId}，v${dataVersion}）`,
    `### 知识点\n${topicName}（\`${topicId}\`，版本：\`v${dataVersion}\`）\n\n### 哪里不对\n- [ ] 讲义内容有错或讲不通\n- [ ] 前置基础连线不合理\n- [ ] 年级或教材出处不对\n\n### 具体说明\n${NO_PERSONAL_INFO}\n`,
  );
}

/** Any other problem or suggestion. */
export function buildGeneralFeedbackIssueUrl(dataVersion: string): string {
  return issueUrl(
    `[反馈] (v${dataVersion})`,
    `### 想反馈什么\n\n### 具体说明\n${NO_PERSONAL_INFO}\n`,
  );
}
