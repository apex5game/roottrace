import rawManifest from '../../data/manifest.json';
import rawTopics from '../../data/topics.json';
import rawDependencies from '../../data/dependencies.json';
import rawQuestions from '../../data/questions.json';
import {
  type ChainModule,
  type Dependency,
  type Manifest,
  type Question,
  type RootTraceDataset,
  type SubjectId,
  type Topic,
  type VerifyStatus,
} from '../schema/index.ts';

export const DATASET: RootTraceDataset = {
  manifest: rawManifest as Manifest,
  topics: rawTopics as Topic[],
  dependencies: rawDependencies as Dependency[],
  questions: rawQuestions as Question[],
};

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
    subtitle: '小学三/四–六年级 → 初中七–九年级',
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
    subtitle: '初中八–九年级（力学 · 电学 · 声光 · 热学全覆盖）',
    heroPainPoint: '初二凸透镜压强浮力、初三比热容欧姆定律电功率一做就懵？根源往往卡在常用物理量单位换算、刻度尺温度计读数、二力平衡或没认准串并联电路。',
    recommendedEntryIds: [
      { id: 'phy.convex-lens-eye', label: '八上头号难点：凸透镜成像规律与视力矫正（八年级）' },
      { id: 'phy.lever-pulley-efficiency', label: '八下力学终点：杠杆力臂、滑轮组与机械效率（八年级）' },
      { id: 'phy.heat-engine-efficiency', label: '九年级热学综合：四冲程热机、热值与热效率（九年级）' },
      { id: 'phy.va-experiment-bulb-curve', label: '九年级电学实验：伏安法测小灯泡与电路排障（九年级）' },
    ],
    accentClass: 'bg-amber-50 text-amber-900 border-amber-200',
    activeTabClass: 'bg-amber-800 text-white border-amber-800',
    modules: ['phy_mechanics', 'phy_electricity', 'phy_thermal_energy', 'phy_optics_waves'],
  },
};

export const MODULE_META: Record<
  ChainModule,
  { title: string; stageLabel: string; badgeClass: string; subject: SubjectId }
> = {
  quad_func_alg: {
    title: '因式分解、分式、二次方程与二次函数',
    stageLabel: '初中 · 八/九年级',
    badgeClass: 'bg-cyan-50 text-cyan-800 border-cyan-200',
    subject: 'math',
  },
  linear_func: {
    title: '坐标系、函数的概念与一次函数',
    stageLabel: '初中 · 七/八年级',
    badgeClass: 'bg-teal-50 text-teal-800 border-teal-200',
    subject: 'math',
  },
  linear_eq: {
    title: '一次方程、方程组与不等式',
    stageLabel: '初中 · 七年级',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
    subject: 'math',
  },
  rational: {
    title: '有理数、数轴与整式加减',
    stageLabel: '初中 · 七年级',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    subject: 'math',
  },
  fraction: {
    title: '分数初步与运算、公倍数、比和正反比例',
    stageLabel: '小学 · 三–六年级',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    subject: 'math',
  },
  num_dec_ops: {
    title: '整数小数四则与运算律、常见量、因数质数、负数与百分数',
    stageLabel: '小学 · 一–六年级',
    badgeClass: 'bg-lime-50 text-lime-800 border-lime-200',
    subject: 'math',
  },
  geometry: {
    title: '几何图形：运动与位置、平行全等、四边形、旋转与圆、三视图',
    stageLabel: '小学三年级 → 初中九年级',
    badgeClass: 'bg-purple-50 text-purple-800 border-purple-200',
    subject: 'math',
  },
  stat_prob: {
    title: '统计调查与直方图、方差箱线图与树状图概率',
    stageLabel: '小学六年级 → 初中九年级',
    badgeClass: 'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200',
    subject: 'math',
  },
  eng_clauses: {
    title: '三大从句、It 形式主语从句与句子类型综合',
    stageLabel: '小学五年级 → 初中九年级',
    badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    subject: 'english',
  },
  eng_tense_voice: {
    title: '核心时态、被动语态与非谓语动词',
    stageLabel: '小学五年级 → 初中九年级',
    badgeClass: 'bg-blue-50 text-blue-800 border-blue-200',
    subject: 'english',
  },
  eng_foundation: {
    title: '代词、名词单复数、be/助动词、句型骨架与比较等级',
    stageLabel: '小学四年级 → 初中九年级',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    subject: 'english',
  },
  phy_mechanics: {
    title: '力学主线：单位测量 · 力与牛顿第一定律 · 压强浮力 · 功与滑轮效率',
    stageLabel: '初中 · 八年级',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    subject: 'physics',
  },
  phy_electricity: {
    title: '电磁与现代物理：电荷电路 · 欧姆电功率 · 电磁感应与核能',
    stageLabel: '初中 · 九年级',
    badgeClass: 'bg-rose-50 text-rose-800 border-rose-200',
    subject: 'physics',
  },
  phy_thermal_energy: {
    title: '热学与内能：物态变化 · 分子动理论与比热容 · 热机效率',
    stageLabel: '初中 · 八/九年级',
    badgeClass: 'bg-orange-50 text-orange-800 border-orange-200',
    subject: 'physics',
  },
  phy_optics_waves: {
    title: '声光与透镜：声现象三特性 · 光的反射折射 · 凸透镜与视力',
    stageLabel: '初中 · 八年级',
    badgeClass: 'bg-violet-50 text-violet-800 border-violet-200',
    subject: 'physics',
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
  teacher_signed: {
    label: '一线老师已审定把关',
    shortLabel: '老师已把关',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-300',
    dotColor: '#059669',
  },
  blind_solved: {
    label: '答案与解析已双人核验',
    shortLabel: '已核验题目',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-300',
    dotColor: '#0284c7',
  },
  unverified: {
    label: '编写整理中（暂不用于测试）',
    shortLabel: '整理中',
    badgeClass: 'bg-slate-100 text-slate-600 border-slate-300',
    dotColor: '#94a3b8',
  },
};

export function buildQuestionFeedbackIssueUrl(questionId: string, dataVersion: string): string {
  const title = encodeURIComponent(`[题目反馈] ${questionId} (v${dataVersion})`);
  const body = encodeURIComponent(
    `### 题目编号\n\`${questionId}\`（版本：\`v${dataVersion}\`）\n\n### 反馈类型\n- [ ] 题干表述不够好懂\n- [ ] 图形或公式显示问题\n- [ ] 答案或解析建议优化\n\n### 具体说明\n（请勿填写任何孩子的姓名、学校等个人信息）\n`,
  );
  return `${REPO_GITHUB_URL}/issues/new?title=${title}&body=${body}`;
}

export function buildReviewReceiptIssueUrl(
  batchTitle: string,
  reviewerName: string,
  markdownSummary: string,
): string {
  const title = encodeURIComponent(`[教师审题回执] ${batchTitle} — ${reviewerName || '热心老师'}`);
  const trimmedBody =
    markdownSummary.length > 1800
      ? `${markdownSummary.slice(0, 1800)}\n\n...（完整内容请粘贴下方复制的审题记录）`
      : markdownSummary;
  const body = encodeURIComponent(trimmedBody);
  return `${REPO_GITHUB_URL}/issues/new?title=${title}&body=${body}`;
}
