# 一次函数试点复核记录

2026-12-17 · v0.2.0-beta 候选版 · 独立模型盲解与 AI 逐题复核已导入入库（32 题），可继续追加人工复核

从 `func.intersection-application` 沿必会关系回溯，共覆盖 31 讲、49 条边。小学 25 条、初中 24 条已分组独立核对。先修边全部保留排查顺序，其中 11 条禁止跨边推断掌握。正式题库现为 2,323 题，试点 31 讲双位置平行题已全部配齐。

## 优先处理的三条路径

1. 一次函数与方程的两题均给出函数式。会求交点的学生仍可能不会从两个点求出函数式。建议在需要确认时单测待定系数法，避免一路推断到方程组与通分。
2. 有理数混合运算第一题可先用分配律，第二题可转成小数。只看这两题不能确认异分母分数加减，建议直接抽查通分过程。
3. 生活中的负数两题都只用整数。答对这两题后，不再经小数四则推断两位数除法的掌握情况。

## 49 条先修关系

每行对照后续讲的探查题（.1）和确认题（.2）。把后续讲 ID 加上前缀 `q.` 和题号即可在题库中定位。

- **保留 15 条**。两题涉及前置能力的核心部分，建议保留回溯顺序，仍须区分推断和直接验证。
- **限推 25 条**。只有一题实质依赖该能力，或两题只覆盖前置讲的一部分。建议保留查找线索，涉及历史薄弱点时直接复测。
- **初审复议 9 条**。另有 2 条在独立复核时发现可以绕开。两轮意见取并集，共 11 条标为 `probe_only`，详见[逐条处置依据](../../scripts/seed/math-probe-limits.ts)。其余 38 条维持原规则。“保留”只允许间接推断，不构成独立复测通过。

若把独立复核建议降级的 9 条边一起改为 `soft`，全库单薄弱点模拟组合会从 1,495 减到 1,190。单独降级入口到待定系数法这一条关系就会使全部 30 个前置点退出该入口的优先排查范围。因此保留追查路径。遇到不能推断的关系时，跳过的节点列为未测。另有独立可推断路径的，仍允许沿该路径推断。

| 前置讲 | 后续讲 | 初审建议 | 最终处置 | 作答依据或反例 |
| --- | --- | --- | --- | --- |
| `num.add-sub-within-100` | `num.mul-table-div-remainder` | 限推 | 保留 | .1 要算 56 加 7，.2 可直接从 5 的乘法口诀取商。 |
| `num.add-sub-within-100` | `num.within-10000-add-sub` | 保留 | 保留 | 两题竖式都要做个位与十位的进退位。 |
| `num.mul-table-div-remainder` | `num.multidigit-mul-div-1digit` | 保留 | 保留 | 乘法进位和逐位试商都用到表内乘除。 |
| `num.within-10000-add-sub` | `num.multidigit-mul-div-1digit` | 限推 | 保留 | 208 乘 7 与 624 除 6 只涉及局部进位，不检验万以内数的整体读写。 |
| `num.add-sub-within-100` | `num.multidigit-mul-div-1digit` | 限推 | 仅排查 | 部分位可以口算，不能替代两位数混合加减。 |
| `num.mul-table-div-remainder` | `frac.intro-fractions-decimals` | 限推 | 保留 | 只有 .2 求 18 的三分之二需要乘除，.1 用图即可。 |
| `num.add-sub-within-100` | `frac.intro-fractions-decimals` | 限推 | 保留 | .1 可直接数剩下的格子，.2 可用乘除。 |
| `num.multidigit-mul-div-1digit` | `num.large-numbers-mul-2digit` | 限推 | 保留 | .1 拆分 26 后用到一位数乘法，.2 只读写数。 |
| `num.within-10000-add-sub` | `num.large-numbers-mul-2digit` | 限推 | 保留 | .1 可累加部分积，.2 只需辨别数位。 |
| `num.large-numbers-mul-2digit` | `num.div-2digit` | 复议 | 仅排查 | 两题都可用除数乘一位数试商，不用万以上数或三位数乘两位数。 |
| `num.multidigit-mul-div-1digit` | `num.div-2digit` | 限推 | 保留 | 试商时可以用一位数乘法，但未直接考查一位数除法。 |
| `num.multidigit-mul-div-1digit` | `num.int-ops-laws` | 限推 | 保留 | .1 用到乘除，.2 可直接凑成 100 乘 38。 |
| `num.div-2digit` | `num.decimals-meaning-ops` | 复议 | 仅排查 | 两题仅考小数减法与乘法，完全不涉及除数是两位数的除法。 |
| `num.int-ops-laws` | `num.decimals-meaning-ops` | 复议 | 仅排查 | 两题都只有一次运算，不涉及运算顺序或运算律。 |
| `frac.intro-fractions-decimals` | `num.decimals-meaning-ops` | 保留 | 保留 | 两题均要理解小数数位和小数点。 |
| `frac.intro-fractions-decimals` | `frac.meaning` | 保留 | 保留 | 看图表示部分与均分牛奶都涉及分数的初步意义。 |
| `frac.factors-lcm` | `frac.basic-property-simplify` | 限推 | 保留 | .1 只做等倍扩分，.2 可连续约分而不先求最大公因数。 |
| `frac.meaning` | `frac.basic-property-simplify` | 限推 | 保留 | 两题可用同乘同除规则，不必解释分数与除法的关系。 |
| `frac.basic-property-simplify` | `frac.common-denominator` | 保留 | 保留 | 两题通分都要求分子分母按相同比例扩大。 |
| `frac.factors-lcm` | `frac.common-denominator` | 限推 | 保留 | .1 已给公分母 18，只有 .2 要自己找 24。 |
| `frac.common-denominator` | `frac.add-sub-unlike` | 保留 | 保留 | 两题均需在同一分数单位下加减，仍可用交叉乘法绕过最小公倍数。 |
| `geo.angle-measure` | `geo.ordered-pairs-direction` | 限推 | 保留 | .1 要理解偏角，.2 实际只需将路程相加后乘比例。 |
| `frac.basic-property-simplify` | `frac.mul-div` | 保留 | 保留 | 两题的最简结果都需要约分。 |
| `frac.meaning` | `frac.mul-div` | 限推 | 保留 | 按分数乘除法则可以直接计算，不能确认能解释平均分的含义。 |
| `num.decimals-meaning-ops` | `num.negative-numbers-intro` | 复议 | 仅排查 | 净含量偏差与温差的输入全为整数，不需小数四则。 |
| `num.negative-numbers-intro` | `rat.number-line-sign` | 保留 | 保留 | 读负数中点和向左移动都要识别负方向。 |
| `frac.meaning` | `rat.number-line-sign` | 限推 | 保留 | .1 可以答小数，.2 涉及分数长度。 |
| `rat.number-line-sign` | `rat.add-sub` | 限推 | 保留 | 负号和相反数会用到，两题都可脱离数轴。 |
| `rat.number-line-sign` | `rat.mul-div` | 限推 | 保留 | 两题都处理正负号，均未测试数轴定位。 |
| `frac.mul-div` | `rat.mul-div` | 保留 | 保留 | .1 需要分数除法，.2 需要分数乘法。 |
| `rat.add-sub` | `rat.mixed-ops` | 保留 | 保留 | 展开后做有理数加减，.2 还涉及减去负数。 |
| `rat.mul-div` | `rat.mixed-ops` | 保留 | 保留 | 两题分别涉及负数乘法和分数除法。 |
| `frac.add-sub-unlike` | `rat.mixed-ops` | 复议 | 仅排查 | .1 用分配律拆开，.2 除法后可直接用小数作答，无须异分母通分。 |
| `rat.add-sub` | `eq.alg-expr-combine` | 保留 | 保留 | 两题都要正确处理括号外减号与系数的加减。 |
| `eq.alg-expr-combine` | `eq.transpose-solve` | 保留 | 保留 | 两题移项后都须合并同类项。 |
| `rat.mul-div` | `eq.transpose-solve` | 限推 | 保留 | 两题可统一移到正系数一侧，不必处理负数除负数或分数除法。 |
| `rat.number-line-sign` | `func.coord-point` | 限推 | 保留 | .1 依赖正负方向，.2 直接令横坐标为零即可。 |
| `geo.ordered-pairs-direction` | `func.coord-point` | 限推 | 仅排查 | 坐标有序性相关，但两题都不需要方向角和地图距离。 |
| `eq.alg-expr-combine` | `eq.system-2var` | 保留 | 保留 | 两题消元都涉及合并同类项。 |
| `eq.transpose-solve` | `eq.system-2var` | 限推 | 保留 | 消元后仅剩 3x=12 或 4k=4，可口算，不检验带括号移项。 |
| `func.coord-point` | `func.general-concept-graph` | 复议 | 仅排查 | 唯一对应和定义域都可以纯代数判断，无须读取点坐标。 |
| `func.general-concept-graph` | `func.concept-eval` | 复议 | 仅排查 | 两题分别是代入和解方程，均不要求理解唯一对应和定义域。 |
| `eq.transpose-solve` | `func.concept-eval` | 限推 | 保留 | 只有 .2 需要解一元一次方程。 |
| `rat.mixed-ops` | `func.concept-eval` | 限推 | 保留 | .1 需要带符号的分数代入，.2 可先移项再解。 |
| `func.concept-eval` | `func.graph-properties` | 限推 | 保留 | .1 可直接读图，.2 可令函数值为零。 |
| `func.coord-point` | `func.graph-properties` | 保留 | 保留 | 看图判断性质与识别横轴交点都依赖坐标意义。 |
| `func.graph-properties` | `func.find-formula` | 限推 | 保留 | 两题可直接代点求斜率，不必判断单调性。 |
| `eq.system-2var` | `func.find-formula` | 复议 | 仅排查 | .1 已有纵截距，.2 用两点的纵差除横差即可，均可绕开方程组。 |
| `func.find-formula` | `func.intersection-application` | 复议 | 仅排查 | 两题均给出函数式，只要求等或求交点，不能验证独立建立解析式。 |

## 32 个空缺的候选题

探查位缺 11 题，确认位缺 21 题。下表第三列为原有练习和未采用的理由。第四列链接到[候选题源码](../../scripts/seed/math-linear-parallels.ts)中的题号。运行 `pnpm run review:math` 生成本机 `.tmp/linear-math-review.html`，可盲解、查看图示和解析、对照原题、导出逐题审核意见。记录只保存在当前页面，关闭前请先导出。

候选题的数值、选项及表达已根据第一轮意见调整。第二轮分别盲解第 1–16 题和第 17–32 题，答案全部一致。随后订正第 16 题通分说明，将第 29 题重复的错误关系替换为绝对值方程。在 x = 1 时，新选项 B 仍有两个解 3 和 −3，正确项仍为 D。

候选题通过程序验算、公式渲染、可读性和判分测试，并已由 `Codex（AI 逐题复核）` 按分批复核流程导入生成数据（见[审核清单](../../scripts/seed/math-linear-approvals.json)）。正式题库中试点 31 讲现均可换出一对未见的同能力题（全库共 121 讲双位置齐全）。

| 序号 | 对应原题 | 未沿用的练习与原因 | 候选题号 |
| ---: | --- | --- | --- |
| 1 | `q.num.add-sub-within-100.2` | .8 同时匹配多个关系，负担更重 | `q.num.add-sub-within-100.10` |
| 2 | `q.num.mul-table-div-remainder.1` | .9 额外要求反求除数和订错 | `q.num.mul-table-div-remainder.10` |
| 3 | `q.num.mul-table-div-remainder.2` | .3 还要识别周期并累计数量 | `q.num.mul-table-div-remainder.11` |
| 4 | `q.num.multidigit-mul-div-1digit.1` | .9 考订错而非独立竖式计算 | `q.num.multidigit-mul-div-1digit.10` |
| 5 | `q.num.multidigit-mul-div-1digit.2` | .5 只判断商的位数，不考中间补零 | `q.num.multidigit-mul-div-1digit.11` |
| 6 | `q.frac.intro-fractions-decimals.1` | .9 要定位并订正同分母运算错误 | `q.frac.intro-fractions-decimals.10` |
| 7 | `q.frac.intro-fractions-decimals.2` | .8 混合多个分数和小数考点 | `q.frac.intro-fractions-decimals.11` |
| 8 | `q.num.large-numbers-mul-2digit.2` | .3 另考近似数和两端取值 | `q.num.large-numbers-mul-2digit.10` |
| 9 | `q.geo.angle-measure.2` | .3 考钟面角，未考角的大小与边长无关 | `q.geo.angle-measure.10` |
| 10 | `q.num.int-ops-laws.1` | .7 是排序题，可利用已给步骤 | `q.num.int-ops-laws.10` |
| 11 | `q.num.decimals-meaning-ops.1` | .3 需要求商和剩余量 | `q.num.decimals-meaning-ops.10` |
| 12 | `q.num.decimals-meaning-ops.2` | .7 给出步骤，不能检验独立定小数点 | `q.num.decimals-meaning-ops.11` |
| 13 | `q.frac.meaning.2` | .9 额外要求辨别分率和具体量 | `q.frac.meaning.10` |
| 14 | `q.frac.factors-lcm.2` | .7 需要先识别最大公因数模型 | `q.frac.factors-lcm.10` |
| 15 | `q.frac.basic-property-simplify.1` | .4 要把加法转成倍数，难度更高 | `q.frac.basic-property-simplify.10` |
| 16 | `q.frac.common-denominator.2` | .9 要在多步中定位错误 | `q.frac.common-denominator.10` |
| 17 | `q.frac.add-sub-unlike.2` | .7 已提供运算步骤 | `q.frac.add-sub-unlike.10` |
| 18 | `q.geo.ordered-pairs-direction.1` | .7 考画图步骤，未考反方向 | `q.geo.ordered-pairs-direction.10` |
| 19 | `q.geo.ordered-pairs-direction.2` | .7 额外要求作图与反向换算 | `q.geo.ordered-pairs-direction.11` |
| 20 | `q.frac.mul-div.1` | .4 先要建立单位时间产量模型 | `q.frac.mul-div.10` |
| 21 | `q.frac.mul-div.2` | .6 多考一步乘法分配律 | `q.frac.mul-div.11` |
| 22 | `q.num.negative-numbers-intro.2` | .3 同时考中点和分数位移 | `q.num.negative-numbers-intro.10` |
| 23 | `q.rat.number-line-sign.1` | .6 增加折叠情境，跨度更大 | `q.rat.number-line-sign.10` |
| 24 | `q.rat.number-line-sign.2` | .9 同时考多重符号与相反数 | `q.rat.number-line-sign.11` |
| 25 | `q.rat.mixed-ops.2` | .4 新增乘方运算 | `q.rat.mixed-ops.10` |
| 26 | `q.eq.alg-expr-combine.2` | .6 考整体代入，未要求先去括号 | `q.eq.alg-expr-combine.11` |
| 27 | `q.eq.system-2var.1` | .6 需要先配平系数再消元 | `q.eq.system-2var.10` |
| 28 | `q.eq.system-2var.2` | .3 增加建模和回代 | `q.eq.system-2var.11` |
| 29 | `q.func.general-concept-graph.1` | .3 考分段图象读数，未考唯一对应 | `q.func.general-concept-graph.10` |
| 30 | `q.func.general-concept-graph.2` | .8 需判断四个式子的范围 | `q.func.general-concept-graph.11` |
| 31 | `q.func.graph-properties.2` | .7 还要求纵截距和三角形面积 | `q.func.graph-properties.10` |
| 32 | `q.func.find-formula.2` | .4 还要建立情境模型和求截距 | `q.func.find-formula.10` |

<details>
<summary>独立作答后展开核对参考答案</summary>

| 序号 | 参考答案 |
| ---: | --- |
| 1 | C，53 − 17 = 36（颗） |
| 2 | 53 |
| 3 | B，7 枚 |
| 4 | 1224 |
| 5 | D，206 |
| 6 | 3/8 |
| 7 | C，18 盆 |
| 8 | B，203070050，二亿零三百零七万零五十 |
| 9 | 38 |
| 10 | 18 |
| 11 | 12.43 |
| 12 | C，0.02 |
| 13 | 5/8 |
| 14 | 4 |
| 15 | D，24 |
| 16 | 14 |
| 17 | 17/24 |
| 18 | B，南偏东 40°，300 米 |
| 19 | 600 |
| 20 | A，$\frac12$ |
| 21 | 1/3 |
| 22 | 13 |
| 23 | C，$-3.5$ |
| 24 | -9/2 |
| 25 | 0 |
| 26 | 1 |
| 27 | B，5 |
| 28 | 3 |
| 29 | D，$y=2x+1$ |
| 30 | A，$x\ge-4$ 且 $x\ne1$ |
| 31 | 8 |
| 32 | -3/4 |

</details>

## 复核记录

独立盲解由不同子代理分组完成。依照[出题规范第三关](../question-authoring-guide.md)，候选源码保留 `unverified`。按[分批复核流程](../review-and-feedback.md#一次函数试点的分批复核)导出并校验通过后，题目才在生成数据中获得 `confirmed` 状态。后续人工复核若发现争议，可移除清单对应条目使其退出正式诊断。

| 日期 | 复核人或小组 | 边或题号 | 独立解答与差异 | 保留、修改或退回 | 关联变更 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-17 | Codex（AI 逐题复核） | 全部 32 道候选题 | 独立盲解、题面与选项复查、解析核算一致 | 全部通过并导入清单 | `scripts/seed/math-linear-approvals.json` |

调整图谱后需重新统计必会祖先、复跑全量单薄弱点组合及“通分和数对同时薄弱”的反例。若图谱改变导致组合数变化，列出新增和移除的路径及教学依据。
