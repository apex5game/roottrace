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
    subtitle: '小学四–六年级 → 初中七–八年级',
    heroPainPoint: '初中一次函数、解方程、全等几何老丢分？根源常常卡在小学的通分、移项变号或平行线导角。',
    recommendedEntryIds: [
      { id: 'func.intersection-application', label: '代数推荐起点：一次函数交点与方案应用（八年级）' },
      { id: 'eq.clear-denominator', label: '计算高频卡点：去分母解一元一次方程（七年级）' },
      { id: 'geo.congruent-triangles', label: '几何推荐起点：全等三角形性质与判定（八年级）' },
    ],
    accentClass: 'bg-teal-50 text-teal-900 border-teal-200',
    activeTabClass: 'bg-teal-800 text-white border-teal-800',
    modules: ['linear_func', 'linear_eq', 'rational', 'fraction', 'geometry'],
  },
  english: {
    name: '英语',
    subtitle: '小学四–六年级 → 初中七–九年级',
    heroPainPoint: '初中宾语从句、定语从句、现在完成时总选错？根源往往是小学没分清 be 动词与助动词 do，或疑问转陈述语序没搞懂。',
    recommendedEntryIds: [
      { id: 'eng.object-clause', label: '语法推荐起点：宾语从句三要素（九年级）' },
      { id: 'eng.relative-clause', label: '长难句起点：定语从句 who/which/that（九年级）' },
      { id: 'eng.present-perfect', label: '时态高频卡点：现在完成时与过去时辨析（八年级）' },
    ],
    accentClass: 'bg-indigo-50 text-indigo-900 border-indigo-200',
    activeTabClass: 'bg-indigo-800 text-white border-indigo-800',
    modules: ['eng_clauses', 'eng_tense_voice', 'eng_foundation'],
  },
  physics: {
    name: '物理',
    subtitle: '初中七–九年级（力学与电学双主线）',
    heroPainPoint: '初二压强浮力、初三欧姆定律电功率一做就懵？根源往往卡在面积体积单位换算、二力平衡或没认准串并联电路。',
    recommendedEntryIds: [
      { id: 'phy.buoyancy-archimedes', label: '八年级力学起点：阿基米德原理与浮沉条件' },
      { id: 'phy.electric-power', label: '九年级电学起点：电功率与灯泡亮暗分析' },
    ],
    accentClass: 'bg-amber-50 text-amber-900 border-amber-200',
    activeTabClass: 'bg-amber-800 text-white border-amber-800',
    modules: ['phy_mechanics', 'phy_electricity'],
  },
};

export const MODULE_META: Record<
  ChainModule,
  { title: string; stageLabel: string; badgeClass: string; subject: SubjectId }
> = {
  linear_func: {
    title: '坐标系与一次函数',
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
    title: '公倍数、分数运算与比和比例',
    stageLabel: '小学 · 五/六年级',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    subject: 'math',
  },
  geometry: {
    title: '几何图形：角度、平行线与全等三角形',
    stageLabel: '小学四年级 → 初中八年级',
    badgeClass: 'bg-purple-50 text-purple-800 border-purple-200',
    subject: 'math',
  },
  eng_clauses: {
    title: '三大从句与疑问转陈述语序',
    stageLabel: '初中 · 七–九年级',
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
    title: '代词、名词单复数、be/助动词与句型骨架',
    stageLabel: '小学 · 四–六年级',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    subject: 'english',
  },
  phy_mechanics: {
    title: '力学主线：单位换算 · 速度密度 · 平衡压强浮力',
    stageLabel: '初中 · 七/八年级',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    subject: 'physics',
  },
  phy_electricity: {
    title: '电学主线：串并联识别 · 变阻器 · 欧姆定律与电功率',
    stageLabel: '初中 · 九年级',
    badgeClass: 'bg-rose-50 text-rose-800 border-rose-200',
    subject: 'physics',
  },
};

export const QUESTION_TYPE_LABELS: Record<Question['question_type'], string> = {
  choice: '单选题',
  multi_choice: '多选辨析题',
  numeric_or_fraction: '计算填空题',
  fill_blank: '关键词/变形填空',
  true_false: '错题门诊判断题',
  step_order: '步骤/语序排序题',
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
