# RootTrace 知识图谱与题库数据规范 (`docs/data-spec.md`)

本规范定义 `data/` 目录下四个静态 JSON 文件的稳定结构、约束规则及生态互导约定。所有改动均由 `pnpm run verify:data`（源码见 `src/schema/`）在本地与 GitHub Actions CI 中强制校验。

---

## 1. 设计原则

1. **极简纯静态**：不依赖任何数据库或后端服务，下载仓库即可直接解析全图。
2. **`verify` 是一等字段**：审核状态直接随数据发布，绝不藏在外部项目管理工具中。
3. **语义化稳定 ID、永不复用**：采用 `<namespace>.<kebab-name>`（如 `frac.common-denominator`）。调整中文显示名只改 `name`，永不修改已有 ID，确保历史报告与外部引用永不失效。
4. **生态兼容与 Clean-Room 边界**：`topics.json` 与 `dependencies.json` 顶层均为标准 JSON 数组，兼容既有教育图谱生态（如 Marble 风格的 `topics + dependencies`）的导入导出；但本仓库严禁合入任何带 `NC`（非商业）限制的数据。

---

## 2. 文件清单与字段说明

### 2.1 `data/manifest.json` — 数据集版本信封

家长报告卡与错题反馈 Issue 均绑定 `data_version`，确保图谱迭代或单题回滚时历史报告可追溯。

```json
{
  "dataset_id": "roottrace-k12-multi-subject",
  "data_version": "0.2.0-beta",
  "updated_at": "2026-12-17",
  "license": "CC-BY-4.0",
  "chain_name": "中小学跨学段先修溯源图谱（数学 · 英语 · 物理 · 化学 · 生物 · 地理 · 历史）",
  "description": "数据集说明（由 scripts/build-dataset.ts 自动写入知识点与题目数量）"
}
```

### 2.2 `data/topics.json` — 细粒度知识点

**粒度黄金标准**：一个知识点 = 一次课内可单独讲清、可用 **2 道题**判定的最小教学单元（以“一线教师能否一句话说清掌握标准”为准）。

```json
{
  "id": "frac.common-denominator",
  "name": "异分母通分与大小比较",
  "grade": 5,
  "stage": "小学",
  "module": "fraction",
  "standard": "能找两个分母的最小公倍数进行通分，并比较异分母分数的大小",
  "curriculum_ref": "义务教育数学课程标准（2022年版）第三学段（5-6年级）· 数与运算...",
  "mastery": "独立用最小公倍数完成两个异分母分数的通分，准确比较大小且能说明分子随之倍增的理由",
  "anchor": true,
  "verify": {
    "status": "confirmed",
    "reviewer": "RootTrace 内容组（逐题确认）",
    "date": "2026-12-05"
  }
}
```

- `subject`：`math | english | physics | chemistry | biology | geography | history`；先修边不允许跨学科。
- `module`：数学 `num_dec_ops | fraction | rational | linear_eq | linear_func | quad_func_alg | geometry | stat_prob`，英语 `eng_foundation | eng_tense_voice | eng_clauses`，物理 `phy_mechanics | phy_electricity | phy_optics_waves | phy_thermal_energy`，化学 `chem_matter_micro | chem_elements_reactions | chem_metals_solutions | chem_acids_bases_society`，生物 `bio_cells_diversity | bio_plants_ecology | bio_human_health | bio_genetics_evolution`，地理 `geo_earth_maps | geo_world_general | geo_world_regions | geo_china`，历史 `hist_ancient_china | hist_modern_china | hist_contemporary_china | hist_world`，用于图谱分组与审核分批。
- `study_guide`（七步结构化微教案，`verify:data` 强制校验完整性与公式语法）：
  1. `concept_plain`：大白话原理（1 分钟讲透为什么）
  2. `core_rules`：2–4 条核心公式、语法模板或必背口诀
  3. `steps`：3–5 条标准做题步骤
  4. `worked_example`：原创例题示范（`problem`、`walkthrough` 分步讲解、`answer` 答案，不得与本节题目重复）
  5. `mistake_contrast`：错误与正确写法对比（`wrong` 常见错写 vs `correct` 正确写法 + `analysis` 错因点拨）
  6. `pitfall` & `parent_tip`：最容易踩的坑 & 家长陪练小妙招
  7. `quick_checks`：1–3 道自我检查快问快答（点击揭晓参考回答）
- `anchor`（可选布尔值）：标记长链路中适合作为拓扑折半探查锚点的里程碑节点。
- `verify.status`：`unverified | confirmed`。`confirmed` 表示答案、干扰项、解析与讲义已逐题确认，只有它能进入诊断；此时 `reviewer` 与 `date` (`YYYY-MM-DD`) 为必填项。`unverified` 是只过了程序检查的草稿，可用 `notes` 说明还差什么。详见 [`review-and-feedback.md`](./review-and-feedback.md)。

### 2.3 `data/dependencies.json` — 有向先修边

```json
{
  "from": "frac.common-denominator",
  "to": "frac.add-sub-unlike",
  "strength": "hard",
  "reason": "异分母分数分数单位不同，不会通分则异分母加减法完全无从下手",
  "verify": {
    "status": "confirmed",
    "reviewer": "RootTrace 内容组（逐题确认）",
    "date": "2026-12-05"
  }
}
```

- **`strength` 严格区分**：
  - `hard`（优先排查的前置基础）用于安排回溯顺序。默认要求两道诊断题均实质调用该前置能力。若后续题可以绕开该能力，须单独标明推断限制。
  - `probe_only: true` 表示这条边只能引导排查。沿此边跳过的知识点记录为 `skipped`，在报告的 `skippedTopicIds` 中列出。只有存在另一条完全由允许推断的必会边构成的路径时，才可以间接推断。用户复测时，跳过的旧薄弱点归入“这次没测到”。
  - `soft`（辅助先修）：有帮助但可绕行，诊断引擎绝不跨 `soft` 边做掌握剪枝，对 `soft` 边仅作辅助排查提示、不做根源定论。
- **`reason` 强制必填**：没有教学理由（少于 6 个字符）的边一律被 CI 拦截，不许合并。
- **`dispute_note`**（可选）记录教学理由与实际题面之间的差异。若关系只用于辅助提示，改为 `soft`。若需要保留查错顺序但不能推断掌握，保留 `hard` 并加 `probe_only`。

### 2.4 `data/questions.json` — 原创诊断题与自动验算断言

每个进入诊断的节点至少配备 **2 道已核验原创题**：`role: "primary"`（探查题）与 `role: "confirm"`（确认题）。其余题目使用 `role: "practice"`（举一反三练习题），在精讲中心展示，已确认的练习题中，本次没做过的可用于报告卡里的补学验收。当前题库数学、英语、物理每节基础配置为 **9 道题**（`primary` + `confirm` + 7 道多角度 `practice`），化学、生物、地理、历史每节 **12 道题**（再加 3 道 `practice`，编号 `.10`–`.12`），另有 5 道覆盖补题与 32 道一次函数复测平行题，全库七科 229 讲，包含 2,323 道已确认题及 7 道不参与诊断或复测的自学草稿（包括另列的两道地理等高线图题，不计入基础包 12 题上限），每道题均包含五维精讲字段：
- `solving_tip`：审题破题口（拿到题第一眼抓哪个关键词/信号词、如何切入）
- `explanation`：分步详细推导与代回验算/巧解步骤（支持多行 `① / ② / ③` 排版与 KaTeX 公式）
- `pitfall_summary`：高频易错排雷（点破典型错法及规避动作；单选/多选题还会同步展示各干扰项的 `misconception`）
- `core_understanding`：底层核心理解（算理/语法/物理规律本质与跨年级前后衔接）
- `extension_tip`：举一反三与家长追问检验（微变式思考题及简明参考答案）

可选字段 `correct_feedback` 用在答对后的提示里，只说界面实际检查了什么。要在纸上完成的部分，提示下一步，不把纸上作图记作在线评分。

可选字段 `diagnostic_parallel_of`（`"primary"` 或 `"confirm"`）：标在某道 `practice` 题上，表示它与本节的探查题（或确认题）**考同一个核心能力、作答形式相近、难度相同或更低**（不加拔高、超纲或额外概念）。孩子再次诊断同一节、原来的两道题已经做过时，引擎优先换用这两道“平行题”，而不是更难的练习题；报告卡里的验收题则尽量避开它们，留给复测。每节每个位置最多一道；须已确认、不能是判断题；没有合格的练习题时留空（引擎退回按“没做过的题优先、按编号顺序”轮换）。已有练习的平行题标记维护在 `scripts/seed/diagnostic-parallels.ts`。一次函数候选题在 `scripts/seed/math-linear-parallels.ts` 中直接声明位置，只有逐题确认后才由构建脚本合并。

复测报告中的 `verifiedPairTopicIds` 记录本机未见、分别覆盖探查和确认两个位置、正常用时且两题都答对的知识点。普通练习、重复题或缺少该字段的旧报告均不能证明独立复测通过。报告对比快照 `comparison` 可选，分为直接通过、间接推断、证据有限、仍需练习和未覆盖。验收进度单独保存。

`previouslySeenIds` 记录诊断范围内此前已见的题号，`remediationProgress` 每一步的 `attemptedQuestionIds` 保存验收中实际提交过的题号。切换到尚未作答的题不计入已见。备份导入时合并这些题号和报告作答题号，重复导入不会累加次数。旧备份缺失的浏览和练习记录无法追溯。版本不一致或生成时间在未来的报告只展示历史内容，不参与新旧比较。

支持八类防瞎猜互动题型（选项、配对项与排序卡片按编写顺序原样展示，不在运行时随机打乱）：
1. `choice`：3–5 个选项，错误干扰项须附带 `misconception`（命中典型错因，直接呈现在家长报告卡中）；正确项应在 A–D 间均匀分布。
2. `multi_choice`：4–5 个选项，2–4 个正确项，必须全部选对才算对。
3. `numeric_or_fraction`：结构化整数/分数/有限小数输入；`require_simplified`（默认 `true`）时必须写成最简分数。
4. `fill_blank`：关键词/词形填空，比对时执行 Unicode NFKC 全半角统一、直弯撇号/斜底不等号/箭头归一化、去首尾空格与外层成对引号/书名号、合并连续空格及运算符/`%` 两侧去空格，默认不区分大小写；`accepted_answers` 应列出所有合理写法。
5. `true_false`：判断正误题，“对 / 错”两类答案应大致平衡。
6. `step_order`：3–6 张卡片排序（解题步骤或英语词序），`items` 必须以打乱的顺序编写。
7. `match_pairs`：概念/公式/条件一对一配对题（3–5 个 `left_items` 匹配 3–6 个 `right_options`），`right_options` 必须打乱顺序编写，支持额外干扰项。
8. `error_spot`：分步找错题（展示 3–5 步推导过程 `steps`，先定位最先出错的 `error_step_id`，再从 3–4 个 `correction_options` 中选出正确订正写法，每个错误订正项均附专属 `misconception`）。

支持内置声明式矢量配图（`diagram`）：
- `fraction_bar`：等分面积条（用于分数意义、通分对比）
- `number_line`：数轴刻度与标点（用于正负数、负分数定位）
- `cartesian_plot`：平面直角坐标系、直线与交点（用于坐标、一次函数图像与交点应用）
- `metric_ruler`：3–6 厘米的尺和与毫米刻线对齐的物体；`start_mm`、`end_mm` 使用同一坐标，`0 ≤ start_mm < end_mm ≤ 10 × max_cm`。读屏提供整厘米标号及其后的小格数，不提供计算后的数值。
- `contour_bends`：三条互不交叉的局部等高线与甲点；`elevations_m` 表示从左到右的等距单调标高，`bends_to` 表示弯向。读屏提供标高和弯向，不提供地形判定。

强制附带机器数学断言（`math_check`）：
- `rational_eval`：精确有理数四则表达式核验
- `linear_root`：一元一次方程精确有理数代根与非退化性核验
- `linear_func_eval`：一次函数斜率截距多点精确核验
- `order_compare`：有理数/分数精确大小关系核验
- `rule_verified`：仅用于无法数值化的语法/概念题，`rule_note` 必须写明判定规则

对可计算的题目，断言应从题目数据真实算出答案（如 `expression: '(3/4)*(8/9)'`），而不是把答案原样抿一遍。

本地校验命令：`pnpm exec tsx scripts/build-dataset.ts --check`（只校验种子文件，不写 `data/`）→ `pnpm run build:data` → `pnpm run verify:data`（同时输出答案分布统计与 `ANSWER_PATTERN` 警告）。
