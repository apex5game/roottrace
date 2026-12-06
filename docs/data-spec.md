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

家长报告卡与教师审核回执均绑定 `data_version`，确保图谱迭代或单题回滚时历史报告可追溯。

```json
{
  "dataset_id": "roottrace-k12-multi-subject",
  "data_version": "0.0.2-beta",
  "updated_at": "2026-12-06",
  "license": "CC-BY-4.0",
  "chain_name": "中小学跨学段先修溯源图谱（数学 · 英语 · 物理）",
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
    "status": "teacher_signed",
    "reviewer": "王老师（小学高段数学）",
    "date": "2026-12-05"
  }
}
```

- `subject`：`math | english | physics`；先修边不允许跨学科。
- `module`：数学 `fraction | rational | linear_eq | linear_func | geometry`，英语 `eng_foundation | eng_tense_voice | eng_clauses`，物理 `phy_mechanics | phy_electricity`，用于图谱分组与每次 `<= 15` 点的审核分批。
- `study_guide`（可选但强烈建议）：`concept_plain`（大白话原理）、`steps`（2–5 条做题步骤）、`pitfall`（易错坑）、`parent_tip`（家长陪练提示）。
- `anchor`（可选布尔值）：标记长链路中适合作为拓扑折半探查锚点的里程碑节点。
- `verify.status`：`unverified | blind_solved | teacher_signed`。当状态非 `unverified` 时，`reviewer` 与 `date` (`YYYY-MM-DD`) 为必填项！

### 2.3 `data/dependencies.json` — 有向先修边

```json
{
  "from": "frac.common-denominator",
  "to": "frac.add-sub-unlike",
  "strength": "hard",
  "reason": "异分母分数分数单位不同，不会通分则异分母加减法完全无从下手",
  "verify": {
    "status": "teacher_signed",
    "reviewer": "王老师（小学高段数学）",
    "date": "2026-12-05"
  }
}
```

- **`strength` 严格区分**：
  - `hard`（硬性先修）：不掌握 `from` 则 `to` 几乎无法学会，且**掌握 `to` 的两道诊断题必然实质性调用 `from` 的能力**（剪枝健全性不变量：引擎只沿 `hard` 边向上剪枝！）。
  - `soft`（辅助先修）：有帮助但可绕行，诊断引擎绝不跨 `soft` 边做掌握剪枝，对 `soft` 边仅作辅助排查提示、不做根源定论。
- **`reason` 强制必填**：没有教学理由（少于 6 个字符）的边一律被 CI 拦截，不许合并。
- **`dispute_note`**（可选）：当多位审核教师对 `hard / soft` 存在分歧时，按规范默认降为 `soft` 并在该字段记录分歧原因。

### 2.4 `data/questions.json` — 原创诊断题与自动验算断言

每个进入诊断的节点至少配备 **2 道已核验原创题**：`role: "primary"`（探查题）与 `role: "confirm"`（确认题）。其余题目使用 `role: "practice"`（举一反三练习题），在精讲中心展示，其中第一道会作为报告卡里的“学完验收题”。当前题库每节配 5 道（primary + confirm + 3 道 practice）。

支持六类题型（选项与排序卡片按编写顺序原样展示，不在运行时随机打乱）：
1. `choice`：3–5 个选项，错误干扰项建议附带 `misconception`（命中典型错因，直接呈现在家长报告卡中）；正确项应在 A–D 间均匀分布。
2. `multi_choice`：4–5 个选项，2–4 个正确项，必须全部选对才算对。
3. `numeric_or_fraction`：结构化整数/分数/有限小数输入；`require_simplified`（默认 `true`）时必须写成最简分数。
4. `fill_blank`：关键词/词形填空，比对时去首尾空格、合并连续空格，默认不区分大小写；`accepted_answers` 应列出所有合理写法。
5. `true_false`：错题门诊判断题，“对 / 错”两类答案应大致平衡。
6. `step_order`：3–6 张卡片排序（解题步骤或英语词序），`items` 必须以打乱的顺序编写。

支持三类内置声明式高清矢量配图（`diagram`）：
- `fraction_bar`：等分面积条（用于分数意义、通分对比）
- `number_line`：数轴刻度与标点（用于正负数、负分数定位）
- `cartesian_plot`：平面直角坐标系、直线与交点（用于坐标、一次函数图像与交点应用）

强制附带机器数学断言（`math_check`）：
- `rational_eval`：精确有理数四则表达式核验
- `linear_root`：一元一次方程精确有理数代根与非退化性核验
- `linear_func_eval`：一次函数斜率截距多点精确核验
- `order_compare`：有理数/分数精确大小关系核验
- `rule_verified`：仅用于无法数值化的语法/概念题，`rule_note` 必须写明判定规则

对可计算的题目，断言应从题目数据真实算出答案（如 `expression: '(3/4)*(8/9)'`），而不是把答案原样抿一遍。

本地校验命令：`pnpm exec tsx scripts/build-dataset.ts --check`（只校验种子文件，不写 `data/`）→ `pnpm run build:data` → `pnpm run verify:data`（同时输出答案分布统计与 `ANSWER_PATTERN` 警告）。
