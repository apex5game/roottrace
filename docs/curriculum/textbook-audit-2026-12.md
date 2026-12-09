# 对照课本核查报告（2026-12）

> 核查对象：`data/topics.json` 中 125 个知识点（数学 61 · 英语 34 · 物理 30）及 250 条先修边（注：首轮初查为统计概率拆分前的 124 讲 · 249 条边 · 1116 题，第二轮拆分并经双盲二次核验后定版为 125 讲 · 250 条边 · 1125 题）。
> 核查依据：本地 `课本/` 中人教版小学数学 1～6 年级、初中数学 7～9 年级、初中物理 8～9 年级、初中英语 7～9 年级的**目录页原文**（PDF 文字层提取；无文字层的册次渲染成图片后逐页查看）。
> 本报告只列出“亲眼在目录中核实过”的结论；无法核实的地方单独标注。

---

## 一、本次已修改的内容

### 1.1 题目与答案

对全部 1125 道题与 125 份七步教案执行双盲独立求解与二次交叉复核，核对答案键（单选 / 多选 / 填空 / 判断 / 排序 / 配对 / 找错 / 计算八种题型）、几何存在性、物理量级与语法规范，已完成全部二次核验勘误。

### 1.2 文案润色（已写入 `scripts/seed/*.ts`，并重新生成 `data/*.json`）

| 范围 | 处理方式 |
| :--- | :--- |
| 全部题目与解析 | 去掉“铁律、秒杀、门诊、千万、满分、王牌、铁证、雷区、红线、杀手、神器、终极、万能、彻底通透”等夸张或行话，约 1400 处；改写少数以偏概全的“永远……”说法 |
| 题干标签 | 【错题门诊】→【纠错】/【判断正误】，【病句门诊】→【病句辨析】，【分步找错门诊】→【分步找错】 |
| 79 讲的“家长提示” | 逐条重写：说清楚家长具体做什么、怎样判断孩子懂了；不再出现“彻底通透”“绝不会再掉坑”之类的说法 |
| 64 讲的“原理讲解” | 逐条重写为短句、平实表述，术语首次出现时给出解释，删除“魔法 e”“福尔摩斯断案”“等距 Buff”等比喻性标签 |
| 网页界面栏目名 | “核心公式与必背口诀”→“核心公式与规则”；“正误对比门诊”→“错误写法与正确写法对比”；“费曼自检快问快答”→“自我检查”；“判断题（错题门诊）”→“判断题” |

### 1.3 教材出处（`curriculum_ref`）勘误（47 条，已修改）

以下为对照目录确认有误或不准确、已改正的主要条目：

| 知识点 | 原写法（问题） | 课本实际 |
| :--- | :--- | :--- |
| `num.decimals-meaning-ops` | 五上（2024）“第1、3单元”小数乘法、小数除法 | 五上（2024）第**二**单元《小数乘法》、第三单元《小数除法》；第一单元是《观察简单组合体》 |
| `num.letters-percent` | 五上《用字母表示数》、六上《百分数（一）》 | 五上（2024）第五单元《用字母表示数和数量关系》；六上（2024）第五单元《百分数》 |
| `num.classic-models-chicken-tree` | 五上第七单元《数学广角——植树问题》 | 2024 版五上目录中**已无**植树问题单元（第七单元为《可能性》）；已注明“作为经典建模保留” |
| `stat.variance-boxplot-prob` | “九年级上册 随机事件的概率” | 2024 版九上为第 25～30 章（一元二次方程、二次函数、反比例函数、旋转、圆、直线与圆），**不含概率**；课本库中暂无对应新版册次 |
| `alg.vieta-quad-modeling` | “26.3 二次函数与实际问题” | 26.3 是《二次函数与一元二次方程》，实际问题在 **26.4《实际问题与二次函数》** |
| `geo.symmetry-perp-bisector` | 15.1～15.2《轴对称与线段的垂直平分线》 | 15.1《图形的轴对称》、15.2《画轴对称的图形》 |
| `geo.polygon-parallelogram` | 21.1《多边形》 | 21.1《四边形及多边形》 |
| `geo.similar-triangles`、`geo.trig-right-triangle` | 未说明版本 | 课本库中九年级下册仍是 **2013 审定版**（第 26～29 章），已注明 |
| `eng.used-to-habit-contrast` | “九年级上册 Unit 1 及九年级下册 Unit 5 语法焦点：used to” | 9 上 Unit 1 语法是“一般过去时与现在完成时对比”，9 下 Unit 5 是“时态复习”；used to 只出现在 **7 下 Unit 7、8 下 Unit 6 的词汇表**，没有语法专章 |
| `eng.formal-it-structures` | “Formal subject and object It” | 9 上 Unit 2 语法原文为 “It is / was … (of / for sb.) to do / It is / was … that …” |
| `eng.indefinite-pronouns` | 八上 Unit 1、**九上 Unit 8** | 九上 Unit 8 是主谓一致，与不定代词无关，已删去 |
| 英语 15 个原先只写“课标”的知识点 | 无具体单元 | 已按目录补上册次与单元（如被动语态 9 上 U5–U6、定语从句 9 上 U7、宾语从句 9 上 U3–U4、现在完成时 8 下 U7–U8、过去进行时 8 下 U5） |

> 先修边方向核查：250 条边中，没有一条是“高年级指向低年级”的逆序边。

---

## 二、年级与顺序

### 2.1 已完成（2026-12 第二轮）

- **统计与概率拆分**：原 `stat.variance-boxplot-prob`（G9，一讲同时包含八下数据分析和概率）拆成两讲：
  - `stat.data-analysis`（G8）《数据的分析：加权平均数、中位数、方差与箱线图》——保留原 6 道统计题，新增 3 道（加权平均数确认题、方差步骤排序题、方差找错题）；
  - `stat.probability`（G9）《概率初步：随机事件、列表法与树状图》——保留原 3 道概率题，新增 6 道（石头剪刀布、随机事件辨析、频率估计概率、两枚硬币判断、树状图步骤排序、概率配对）；
  - 先修边：`stat.avg-bar-line-pie → stat.data-analysis`（必会）、`frac.mul-div → stat.probability`（必会）、`stat.data-analysis → stat.probability`（辅助）。
  - 全库变为 125 讲 · 250 条先修边 · 1125 题。浏览器中保存的、指向旧知识点的“进行中诊断”会在打开网页时自动清除（已生成的报告不受影响）。
- **名称简化**：第四节所列 10 个知识点名称已全部改为建议名称。

### 2.2 建议调整（未修改，待确认）

| 知识点 | 问题 | 建议 |
| :--- | :--- | :--- |
| `alg.quad-radicals-pure`（G8）与 `alg.radicals-quadratic-eq`（G9） | 两讲都有“二次根式化简”，内容重复 | G9 一讲去掉二次根式部分，专讲一元二次方程的解法与判别式 |
| `eng.used-to-habit-contrast`（G9） | 课本在 7 下、8 下就出现 used to / be used to | 可改为 G8，或保留 G9 作为综合辨析（当前也说得通） |
| `stat.avg-bar-line-pie`（G6） | 2024 版六上目录中没有独立的《扇形统计图》单元 | 需翻阅 2024 版六上《百分数》单元内部确认扇形图是否并入；若已删去，年级可改为 G5 |
| `frac.ratio-proportion`（G6） | 2024 版六上目录中没有独立的《比》单元（六下有《比例》） | 同上，需翻阅六上《分数除法》单元确认“比”的位置 |

---

## 三、缺口清单与 P0/P1 补齐进展（2026-12-09 第三轮扩展：125 讲 → 145 讲 · 1,125 题 → 1,305 题）

优先级：**P0** 必补（核心且是后续内容的先修）；**P1** 建议补；**P2** 可选。

> **2026-12-09 更新**：下表所列**全部 P0 与 P1 缺口（小学数学 +10 讲 · 初中数学 +5 讲 · 初中英语 +3 讲 · 初中物理 +2 讲，共 +20 讲 · +64 条先修边 · +180 题）**已对照 `课本/` 真实电子教材目录与语法/实验正文，通过 10 个独立扩展包（`scripts/seed/*-pack.ts`）全量补齐并通过自动化核验；全库规模达 **145 讲（数学 76 · 英语 37 · 物理 32）· 314 条先修边 · 1,305 道八题型深度精讲题**。仅余 P2 可选拓展项留待后续按需增补。

### 3.1 小学数学（P0 + P1 共 10 讲已全部补齐）

| 优先级 | 章节（2024 / 2022 版目录） | 状态与对应新增节点 ID |
| :---: | :--- | :--- |
| P0 | 一上～二下：20 以内加减法、100 以内加减法（口算、笔算） | ✅ 已补齐：`num.add-sub-within-100`（G1，`math-prim-g12-base-pack.ts`；2024 版一下已含两位数笔算加减） |
| P0 | 二上～二下：表内乘法、表内除法、有余数的除法 | ✅ 已补齐：`num.mul-table-div-remainder`（G2，`math-prim-g12-base-pack.ts`） |
| P0 | 三上、三下：多位数乘一位数、除数是一位数的除法 | ✅ 已补齐：`num.multidigit-mul-div-1digit`（G3，`math-prim-g34-multidigit-pack.ts`） |
| P0 | 四上：万以上数的认识（亿以内与亿以上）、多位数乘两位数 | ✅ 已补齐：`num.large-numbers-mul-2digit`（G4，`math-prim-g34-multidigit-pack.ts`） |
| P1 | 三上：分数的初步认识；三下：小数的初步认识 | ✅ 已补齐：`frac.intro-fractions-decimals`（G3，`math-prim-g3-units-frac-pack.ts`） |
| P1 | 二上：厘米和米；三上：毫米、分米和千米与质量单位；二下：认识时间；三下：年、月、日 | ✅ 已补齐：`num.units-length-mass-time`（G3，`math-prim-g3-units-frac-pack.ts`；图谱暂不设跨学科边，未直连物理 `phy.unit-conversion`） |
| P1 | 三下：生活中的运动现象；四下、五上：图形的运动（对称、平移、旋转） | ✅ 已补齐：`geo.motion-sym-trans-rot`（G5，`math-prim-g56-motion-pos-pack.ts`） |
| P1 | 六上：确定位置（数对与方向距离） | ✅ 已补齐：`geo.ordered-pairs-direction`（G6，`math-prim-g56-motion-pos-pack.ts`） |
| P1 | 六上：生活中的负数（六下：负数） | ✅ 已补齐：`num.negative-numbers-intro`（G6，`math-prim-g6-neg-prop-pack.ts`） |
| P1 | 六下：比例（正比例、反比例、比例尺、图形放大与缩小） | ✅ 已补齐：`frac.direct-inverse-proportion`（G6，`math-prim-g6-neg-prop-pack.ts`） |
| P2 | 三上、四下、五下：观察物体；五上：可能性；五下：找次品；六下：鸽巢问题 | 待后续按需选补（其中四上加法模型与乘法模型已融入 `num.large-numbers-mul-2digit`） |

> 注意：2024 版四上目录中没有《除数是两位数的除法》（旧版在四上）；新版四下尚未进入课本库，无法确认其位置。

### 3.2 初中数学（P0 + P1 共 5 讲已全部补齐）

| 优先级 | 章节 | 状态与对应新增节点 ID |
| :---: | :--- | :--- |
| P0 | 九上第二十八章《旋转》（图形的旋转、中心对称、关于原点对称坐标） | ✅ 已补齐：`geo.rotation-central-symmetry`（G9，`math-mid9-rot-circle-pack.ts`） |
| P0 | 八下第二十二章《函数》（函数的概念、自变量取值范围与函数图象） | ✅ 已补齐：`func.general-concept-graph`（G8，`math-mid78-stat-func-pack.ts`） |
| P1 | 七下第十二章《数据的收集、整理与描述》（统计调查、直方图） | ✅ 已补齐：`stat.survey-histogram`（G7，`math-mid78-stat-func-pack.ts`） |
| P1 | 九下第二十九章《投影与视图》（2013 审定版：平行/中心投影、三视图） | ✅ 已补齐：`geo.projection-three-views`（G9，`math-mid9-projection-views-pack.ts`） |
| P1 | 九上 30.1 切线长定理、30.2《三角形的内切圆》、30.3《正多边形与圆》 | ✅ 已补齐：`geo.incircle-regular-polygon`（G9，`math-mid9-rot-circle-pack.ts`） |
| P2 | 七下 7.3《定义、命题、定理》、7.4《平移》；八上 13.2《与三角形有关的线段》（中线、高、角平分线）；七下 10.4《三元一次方程组的解法》；九下 27.3《位似》 | 待后续按需选补 |

### 3.3 初中英语（对照 2024 版各单元 Grammar 栏，P0 + P1 共 3 讲已全部补齐）

| 优先级 | 单元与语法 | 状态与对应新增节点 ID |
| :---: | :--- | :--- |
| P0 | 九下 Unit 1：Simple, compound, and complex sentences（简单句、并列句、复合句） | ✅ 已补齐：`eng.sentence-types-synthesis`（G9，`english-mid79-freq-sent-pack.ts`） |
| P1 | 七下 Unit 3：Adverbs of frequency（频度副词） & Unit 4：Alternative questions（选择疑问句） | ✅ 已补齐：`eng.adverbs-freq-alt-questions`（G7，`english-mid79-freq-sent-pack.ts`） |
| P1 | 九上 Unit 2：It is / was … that …（形式主语 It 引导的 that 主语从句） | ✅ 已补齐：`eng.it-that-subject-clauses`（G9，`english-mid79-freq-sent-pack.ts`） |
| P2 | 8 上 Unit 8：Zero conditional（零条件句） | 待后续按需选补 |

### 3.4 初中物理（2024 版 22 章，P1 共 2 讲已全部补齐）

各章主干均已覆盖：

| 优先级 | 节 | 状态与对应新增节点 ID |
| :---: | :--- | :--- |
| P1 | 八下 8.1《牛顿第一定律》（阻力影响实验、牛顿第一定律、惯性辨析） | ✅ 已补齐：`phy.newton-first-law-inertia`（G8，`physics-mech8b-force-newton1-pack.ts`） |
| P1 | 八下 7.1《力》、7.2《弹力》（力的作用效果与三要素、相互性、弹力与弹簧测力计） | ✅ 已补齐：`phy.force-effects-spring-scale`（G8，`physics-mech8b-force-newton1-pack.ts`） |
| P2 | 八上 1.4《速度的测量》、5.2《生活中的透镜》、6.4《密度的应用》；九全 16.1《电压》、18.1《电能 电功》 | 散见于题目，可选拓展 |

---

## 四、知识点名称简化（已完成）

以下名称过长或带有“三维辨析”“金字塔”等标签，家长不易看懂，已改为右列名称：

| 知识点 | 原名称 | 新名称 |
| :--- | :--- | :--- |
| `num.classic-models-chicken-tree` | 经典数学广角建模：鸡兔同笼假设法与植树间隔问题 | 鸡兔同笼与植树问题 |
| `eng.prepositions-time-place` | 时间介词金字塔（at/on/in 含具体某天早中晚）与空间方位/穿过介词辨析 | 时间介词与方位介词 |
| `eng.used-to-habit-contrast` | used to do（过去常常）句式与 be used to doing / be used to do 三种结构辨析 | used to 与 be used to |
| `eng.indefinite-pronouns` | 复合不定代词（形容词后置与单数谓语）及 both/neither/either/all/none 范围矩阵 | 不定代词 |
| `eng.reflexive-pronouns` | 反身代词八大拼写规则（-self/-selves）与高频句法搭配 | 反身代词 |
| `eng.modals-inference-polite` | 情态动词表推测三梯度（must / might·could / can't）与委婉交际应答 | 情态动词表推测 |
| `eng.phonics-vowels-combos` | 自然拼读核心：五大元音开闭音节与高频字母组合（th/wh/ea/oo/ow）辨音 | 自然拼读：元音与字母组合 |
| `geo.symmetry-perp-bisector` | 轴对称（坐标对称）、垂直平分线与角平分线性质及将军饮马最值 | 轴对称、垂直平分线与角平分线 |
| `phy.va-experiment-bulb-curve` | 电学核心实验：探究电流与电阻关系（换电阻移滑片）及伏安法测小灯泡非线性曲线与排障 | 电学实验：电流与电阻、伏安法 |
| `phy.length-time-relativity` | 刻度尺估读、秒表天平量筒读数误差与参照物运动相对性 | 测量读数与运动的相对性 |

---

## 五、核查方法与局限

- **有文字层、直接提取目录**：初中数学 7 上～8 下与 9 下、初中物理 3 册、初中英语 7 上～8 下、小学数学 4 下与 5 下、6 下。
- **无文字层或目录排版无法提取、渲染成图片后查看**：初中数学 9 上、初中英语 9 上与 9 下、小学数学 1 上～4 上、5 上、6 上。
- **未核查**：小学英语四套教材（PEP、新起点、精通、大同）共 32 册的单元目录；高中教材。小学英语相关知识点的 PEP 出处仍沿用原写法。
- **课本库版本缺口**：2024 新版九年级下册数学、四年级下册以后的部分小学数学新版尚未进入课本库，涉及这些册次的结论已在表中标注。
- `docs/curriculum/alignment-and-gaps.md` 等旧文档中“九年级上册含概率”“used to 为九年级语法焦点”等说法与课本不符，以本报告为准。
