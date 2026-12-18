import type { Dependency } from '../../src/schema/index.ts';

// Keep the learning order and the ability to investigate an error. Neither of the two
// diagnostic items is sufficient to infer the predecessor in these disputed cases.
const limits: [string, string, string][] = [
  ['num.add-sub-within-100', 'num.multidigit-mul-div-1digit', '多位数笔算有时要进位或求余数。这两题只用到简单加减，不能判断两位数退位减法是否熟练。'],
  ['num.large-numbers-mul-2digit', 'num.div-2digit', '商是两位数时可以用两位数乘法验算。这两题试商只用到一位数乘法。'],
  ['num.div-2digit', 'num.decimals-meaning-ops', '小数除法可能要用两位数试商。这两题只考小数减法和乘法。'],
  ['num.int-ops-laws', 'num.decimals-meaning-ops', '小数混合运算要遵循运算顺序。这两题都只有一步，不能检查混合运算。'],
  ['num.decimals-meaning-ops', 'num.negative-numbers-intro', '遇到负小数时需要理解小数的大小。这两道温差和偏差题只用了整数。'],
  ['frac.add-sub-unlike', 'rat.mixed-ops', '括号内的分数可以先通分，也可以用分配律或小数来算。需要另测通分。'],
  ['geo.ordered-pairs-direction', 'func.coord-point', '坐标和数对都讲究先后顺序。读对坐标，仍不能说明会判断方向角和地图距离。'],
  ['func.coord-point', 'func.general-concept-graph', '读图需要坐标，但判断唯一对应和求取值范围也可以只看式子。'],
  ['func.general-concept-graph', 'func.concept-eval', '代入求值要分清输入和输出，但不一定需要判断唯一对应或求取值范围。'],
  ['eq.system-2var', 'func.find-formula', '代入两点可以列方程组，也可以直接用纵坐标之差除以横坐标之差求斜率。'],
  ['func.find-formula', 'func.intersection-application', '自己建立收费模型时要先求出函数式。这两题已给出函数式，只需比较费用或求交点。'],
];

export function applyProbeLimits(edges: Dependency[]): Dependency[] {
  for (const [from, to, reason] of limits) {
    const i = edges.findIndex((d) => d.from === from && d.to === to && d.strength === 'hard');
    if (i < 0) throw new Error(`Missing hard prerequisite: ${from} → ${to}`);
    edges[i] = { ...edges[i], dispute_note: reason, probe_only: true };
  }
  return edges;
}
