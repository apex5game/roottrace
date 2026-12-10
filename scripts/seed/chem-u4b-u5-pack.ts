import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 课程扩充教研组（双人核验）',
  date: '2026-12-10',
};

export const TOPICS: Topic[] = [
  {
    id: 'chem.valence-chemical-formulas',
    subject: 'chemistry',
    name: '化学式、化合价与物质组成的定量计算',
    grade: 9,
    stage: '初中',
    module: 'chem_matter_micro',
    standard:
      '能用化学式表示常见纯净物的组成，区分化学符号周围数字的含义，掌握常见元素与原子团的化合价规则并能相互推算，能依据化学式计算相对分子质量、各元素质量比及某元素的质量分数',
    curriculum_ref:
      '《义务教育化学课程标准（2022年版）》“物质的组成与结构”主题；人教版九年级化学上册第四单元《自然界的水》课题3《物质组成的表示》（P96–106）',
    mastery:
      '能准确说出化学式的宏微观四层含义与四处数字意义，熟练运用化合价代数和为零规则书写含原子团的化学式或反推未知元素化合价，并能零失误完成相对分子质量、元素质量比和元素质量分数三类定量计算',
    study_guide: {
      concept_plain:
        '化学式是用元素符号和数字组合来表示纯净物组成的式子。看到一个像 $\\text{H}_2\\text{O}$ 这样的化学式，既要从宏观读出“什么物质、由哪些元素组成”，也要从微观读出“一个分子及其原子构成”。不同元素化合时原子个数不是随意拼凑的，而是由元素的“化合价”决定：单质中化合价为 $0$，化合物中正负化合价代数和必为 $0$。掌握了化学式与相对原子质量，就能进一步算出相对分子质量、各元素质量比和某元素的质量分数。',
      core_rules: [
        '化学式四层含义与四处数字：由分子构成的物质化学式兼具宏观（物质、元素组成）和微观（$1$ 个分子、分子原子构成）四层含义，但化学式前一旦加上大于 $1$ 的数字就只剩微观含义；需严格区分前面粒子数、右下角原子数、右上角离子电荷（如 $\\text{SO}_4^{2-}$）和正上方化合价（如 $\\overset{+2}{\\text{Mg}}$）。',
        '化合价两大铁律与五大原子团：单质中元素化合价一律为 $0$；化合物中各元素正负化合价代数和必为 $0$。必背五大原子团整体化合价：氢氧根 $\\text{OH}^-$（$-1$）、硝酸根 $\\text{NO}_3^-$（$-1$）、硫酸根 $\\text{SO}_4^{2-}$（$-2$）、碳酸根 $\\text{CO}_3^{2-}$（$-2$）、铵根 $\\text{NH}_4^+$（$+1$）。',
        '十字交叉写化学式口诀：正价左、负价右，正上方标价求绝对值最简比，交叉写在右下角（数字 $1$ 省略，原子团个数大于 $1$ 时必须加圆括号，如 $\\text{Ca(OH)}_2$、$\\text{Al}_2(\\text{SO}_4)_3$），最后检验代数和是否为 $0$。',
        '物质组成三大计算公式：相对分子质量 $M_r$ 等于各元素“相对原子质量 $\\times$ 原子个数”之和（单位为 $1$，省略不写）；各元素质量比等于各元素“相对原子质量 $\\times$ 原子个数”之比；某元素质量分数 $= \\frac{\\text{该元素相对原子质量} \\times \\text{原子个数}}{\\text{相对分子质量}} \\times 100\\%$。',
      ],
      steps: [
        '第一步（辨符号位置定含义）：先看化学式前面是否有大于 $1$ 的系数——无系数才能谈宏观物质与元素组成，再按“前粒子、右下角原子、右上角电荷、正上方化合价”逐一对号入座。',
        '第二步（用代数和为零写式或求价）：写化学式时先标正负价再约简交叉、给多于 $1$ 个的原子团套括号；求未知元素化合价时设其为 $x$，列“$\\sum(\\text{化合价} \\times \\text{角标}) = 0$”一元一次方程求解。',
        '第三步（拆清原子总个数算 $M_r$）：遇到带圆括号或同一元素分散在两处的化学式（如 $\\text{CO(NH}_2)_2$、$\\text{NH}_4\\text{NO}_3$），先把括号外角标乘进括号内每一原子，汇总各元素总原子个数再求相对分子质量。',
        '第四步（按质量贡献算比值与百分含量）：求元素质量比时必须用“相对原子质量 $\\times$ 原子个数”作比并化为最简整数比；求质量分数时核对分子与分母是否对应同一分子式后再乘 $100\\%$。',
      ],
      pitfall:
        '三大高频失分点：① 把化学式右下角的“原子个数比”直接当成“元素质量比”（例如把 $\\text{H}_2\\text{O}$ 中氢氧质量比误写成 $2:1$，实际应为 $2:16=1:8$）；② 含原子团的化学式中原子团个数大于 $1$ 却漏加括号（把 $\\text{Ca(OH)}_2$ 误写成 $\\text{CaOH}_2$），或算 $M_r$ 时括号外角标只乘了最后一个原子；③ 给相对分子质量误加宏观质量单位“$\\text{g}$”。',
      parent_tip:
        '家长可以在纸上写下水的化学式 $\\text{H}_2\\text{O}$，花 1 分钟问孩子两个小问题：“氢和氧右下角个数比是 $2:1$，为什么质量比却是 $1:8$？”以及“如果前面变成 $2\\text{H}_2\\text{O}$，还能表示宏观的水这种物质吗？”孩子能答清这两点，宏微观和定量概念就过关了。',
      worked_example: {
        problem:
          '农业上常用的高效氮肥尿素的化学式为 $\\text{CO(NH}_2)_2$（已知相对原子质量：$\\text{H}-1$，$\\text{C}-12$，$\\text{N}-14$，$\\text{O}-16$）。请计算：（1）尿素的相对分子质量；（2）尿素中碳、氧、氮、氢元素的质量比；（3）尿素中氮元素的质量分数（精确到 $0.1\\%$）。',
        walkthrough: [
          '先拆清 $1$ 个 $\\text{CO(NH}_2)_2$ 分子中各原子总数：括号外角标 $2$ 乘进括号内，含 $\\text{C}$ 原子 $1$ 个、$\\text{O}$ 原子 $1$ 个、$\\text{N}$ 原子 $1 \\times 2 = 2$ 个、$\\text{H}$ 原子 $2 \\times 2 = 4$ 个，故 $M_r[\\text{CO(NH}_2)_2] = 12 + 16 + (14 + 1 \\times 2) \\times 2 = 60$。',
          '再求各元素质量比（用相对原子质量乘各自原子总个数）：$m(\\text{C}):m(\\text{O}):m(\\text{N}):m(\\text{H}) = (12 \\times 1):(16 \\times 1):(14 \\times 2):(1 \\times 4) = 12:16:28:4 = 3:4:7:1$。',
          '最后求氮元素质量分数：$w(\\text{N}) = \\frac{14 \\times 2}{60} \\times 100\\% = \\frac{28}{60} \\times 100\\% \\approx 46.7\\%$。',
        ],
        answer: '（1）相对分子质量为 $60$；（2）碳、氧、氮、氢元素质量比为 $3:4:7:1$；（3）氮元素质量分数约为 $46.7\\%$。',
      },
      mistake_contrast: {
        wrong:
          '在二氧化硫（$\\text{SO}_2$）中，硫原子与氧原子个数比为 $1:2$，所以硫元素与氧元素的质量比为 $1:2$；氢氧化钙中钙显 $+2$ 价、氢氧根显 $-1$ 价，化学式写作 $\\text{CaOH}_2$。',
        correct:
          '$\\text{SO}_2$ 中硫、氧元素质量比为 $(32 \\times 1):(16 \\times 2) = 32:32 = 1:1$；氢氧化钙中氢氧根原子团有 $2$ 个，必须用圆括号括起来写作 $\\text{Ca(OH)}_2$。',
        analysis:
          '前一处错误混淆了微观原子个数比与宏观元素质量比，忽视了单个硫原子质量是单个氧原子的 $2$ 倍；后一处错误漏加原子团圆括号，$\\text{CaOH}_2$ 会被读成 $1$ 个氧原子和 $2$ 个氢原子，不再表示 $2$ 个 $\\text{OH}^-$。',
      },
      quick_checks: [
        {
          question: '氧气（$\\text{O}_2$）和水（$\\text{H}_2\\text{O}$）中，氧元素的化合价分别是多少？为什么不同？',
          answer:
            '$\\text{O}_2$ 是单质，元素不与其他元素化合，氧元素化合价为 $0$；$\\text{H}_2\\text{O}$ 是化合物，氢显 $+1$ 价，由正负化合价代数和为 $0$ 可知氧元素显 $-2$ 价。',
        },
        {
          question: '硝酸铵（$\\text{NH}_4\\text{NO}_3$）分子里出现了两次 $\\text{N}$，算氮元素质量分数时分子应该乘 $1$ 还是乘 $2$？',
          answer:
            '必须乘 $2$！因为 $1$ 个 $\\text{NH}_4\\text{NO}_3$ 分子对应的铵根和硝酸根中各含 $1$ 个氮原子，共含 $2$ 个氮原子，分子应列为 $14 \\times 2 = 28$。',
        },
      ],
    },
    anchor: true,
    verify: V,
  },
  {
    id: 'chem.mass-conservation-equations',
    subject: 'chemistry',
    name: '质量守恒定律与化学方程式书写计算',
    grade: 9,
    stage: '初中',
    module: 'chem_elements_reactions',
    standard:
      '通过实验认识质量守恒定律并能从微观原子角度解释其本质，掌握化学方程式的书写原则、配平方法及三重意义，能利用化学方程式进行纯反应物与生成物之间的定量比例计算',
    curriculum_ref:
      '《义务教育化学课程标准（2022年版）》“化学反应与质量守恒”主题；人教版九年级化学上册第五单元《化学反应的定量关系》课题1《质量守恒定律》、课题2《化学方程式》（P109–126）',
    mastery:
      '能准确辨析质量守恒定律的适用条件与实验密闭要求，熟练运用原子守恒推未知化学式并配平方程式，规范标注反应条件及气体或沉淀符号，能严格按“设、写、找、列、求、答”步骤完成方程式定量计算',
    study_guide: {
      concept_plain:
        '化学反应看起来物质变了样，但从微观上看，只是分子拆成原子、原子重新组合成新分子的过程，原子的种类、数目和质量一个也没少。因此，真正参加化学反应的各物质质量总和，一定等于反应后生成的各物质质量总和，这就是质量守恒定律。用化学式把这个守恒过程写出来并配平，就是化学方程式；利用各物质“相对分子质量乘化学计量数”的固定质量比，就能由已知反应物质量精准算出生成物质量。',
      core_rules: [
        '质量守恒定律三条边界：① 只适用于化学变化（冰融化等物理变化不适用）；② 只统计真正“参加反应”的物质质量（过量未反应的剩余物不计入）；③ 有气体参加或生成的实验必须在密闭容器中进行，否则气体进出会导致天平读数变化。',
        '化学反应的微观“六不变、两必变、两可能变”：反应前后原子的种类、数目、质量，元素的种类、质量以及物质总质量六个一定不变；物质的种类、分子的种类两个一定改变；分子的总数目、元素的化合价两个可能改变。',
        '化学方程式书写原则与标注铁律：以客观事实为基础（绝不能为配平而篡改化学式右下角数字）、遵守质量守恒定律配平；注明点燃、加热（$\\Delta$）、通电、催化剂等条件；遵循“无气生气标 $\\uparrow$，溶液中无固生固标 $\\downarrow$”（若反应物中已有气体或固体则一律不标）。',
        '化学方程式定量计算黄金法则：设未知量不带单位（如“设生成氧气的质量为 $x$”）；各物质之间的理论质量比等于“化学计量数 $\\times$ 相对分子质量”之比；代入比例式的已知量必须是纯净物的实际质量且带单位。',
      ],
      steps: [
        '第一步（设未知量）：规范写出“解：设……的质量为 $x$”，注意未知数 $x$ 本身已代表带单位的物理量，后面严禁写成“$x\\text{ g}$”。',
        '第二步（写并配平方程式）：写出正确的反应物和生成物化学式，用最小公倍数法或奇数配偶法配平化学计量数，补齐反应条件与必要的 $\\uparrow$ 或 $\\downarrow$ 符号。',
        '第三步（标相对质量与实际质量）：在相关化学式正下方第一行算出“化学计量数 $\\times$ 相对分子质量”（切勿漏乘前面的计量数！），第二行对齐写好带单位的已知纯净物质量与未知量 $x$。',
        '第四步（列比例式求解作答）：按“上下成比、左右相等”列出比例式，解出带单位的 $x$ 数值，核对量纲合理后写出简明答语。',
      ],
      pitfall:
        '四大常见丢分陷阱：① 误把化学计量数之比直接当成各物质的质量比；② 列比例式时漏乘化学式前面的化学计量数（例如 $2\\text{KMnO}_4$ 只算 $158$ 而忘了乘 $2$ 得 $316$）；③ 反应物中本来就有氧气或固体参与（如 $\\text{C} + \\text{O}_2 \\xrightarrow{\\text{点燃}} \\text{CO}_2$、$\\text{Fe} + \\text{CuSO}_4 = \\text{FeSO}_4 + \\text{Cu}$），却画蛇添足在生成物后标 $\\uparrow$ 或 $\\downarrow$；④ 设未知数时多写了单位“$\\text{g}$”。',
      parent_tip:
        '家长可以拿“蜡烛越烧越短、镁条烧完灰烬反而比原镁条更重”这两个生活与实验现象问孩子：“一轻一重是不是违背了质量守恒定律？”如果孩子能立刻指出空气中的氧气参加了反应、生成的气体飘散到了空气中，说明孩子真正吃透了守恒本质。',
      worked_example: {
        problem:
          '实验室通过电解水制取氧气，若完全分解 $36\\text{ g}$ 水，理论上可生成氧气多少克？（已知相对原子质量：$\\text{H}-1$，$\\text{O}-16$）',
        walkthrough: [
          '设未知量并写配平方程式：解：设理论上可生成氧气的质量为 $x$（不带单位）。通电分解水的化学方程式为 $2\\text{H}_2\\text{O} \\xrightarrow{\\text{通电}} 2\\text{H}_2\\uparrow + \\text{O}_2\\uparrow$。',
          '计算相对质量并与已知量对齐：$2\\text{H}_2\\text{O}$ 对应的相对质量为 $2 \\times (1 \\times 2 + 16) = 36$，$\\text{O}_2$ 对应的相对质量为 $1 \\times (16 \\times 2) = 32$；对应下方分别标出 $36\\text{ g}$ 与 $x$。',
          '列比例式求解作答：列式 $\\frac{36}{32} = \\frac{36\\text{ g}}{x}$，解得 $x = 32\\text{ g}$。答：理论上可生成氧气 $32\\text{ g}$。',
        ],
        answer: '$32\\text{ g}$',
      },
      mistake_contrast: {
        wrong:
          '解：设生成氧气的质量为 $x\\text{ g}$。在 $2\\text{H}_2\\text{O} \\xrightarrow{\\text{通电}} 2\\text{H}_2\\uparrow + \\text{O}_2\\uparrow$ 下标水相对分子质量 $18$、氧气 $32$，列式 $\\frac{18}{32} = \\frac{36\\text{ g}}{x\\text{ g}}$，解得 $x = 64$。',
        correct:
          '解：设生成氧气的质量为 $x$。在 $2\\text{H}_2\\text{O}$ 下标 $2 \\times 18 = 36$、$\\text{O}_2$ 下标 $32$，列式 $\\frac{36}{32} = \\frac{36\\text{ g}}{x}$，解得 $x = 32\\text{ g}$。',
        analysis:
          '错解同时犯了两个典型规范错误：一是设未知数时多写了单位“$\\text{g}$”；二是漏乘 $\\text{H}_2\\text{O}$ 前面的化学计量数 $2$，导致算出的生成氧气质量（$64\\text{ g}$）甚至超过了反应物水的总质量（$36\\text{ g}$），明显违背质量守恒！',
      },
      quick_checks: [
        {
          question: '为什么在敞口烧杯中做碳酸钠粉末与稀盐酸反应实验，反应后天平不平衡，难道该反应不遵守质量守恒定律吗？',
          answer:
            '仍然严格遵守质量守恒定律！天平失衡是因为反应生成的二氧化碳气体逸散到了空气中未被称量；若改在密闭容器中实验，反应前后天平始终平衡。',
        },
        {
          question: '碳在氧气中燃烧生成二氧化碳（$\\text{C} + \\text{O}_2 \\xrightarrow{\\text{点燃}} \\text{CO}_2$），为什么 $\\text{CO}_2$ 后面不能标气体符号“$\\uparrow$”？',
          answer:
            '因为气体符号“$\\uparrow$”只在“反应物中没有气体、而生成物中有气体”时才标注；该反应的反应物中已经有氧气（$\\text{O}_2$）参与，因此生成的 $\\text{CO}_2$ 不能标“$\\uparrow$”。',
        },
      ],
    },
    anchor: true,
    verify: V,
  },
];

export const DEPENDENCIES: Dependency[] = [
  {
    from: 'chem.molecules-atoms-ions',
    to: 'chem.valence-chemical-formulas',
    strength: 'hard',
    reason: '理解化学式的微观分子原子构成含义及计算相对分子质量，以分子原子概念和相对原子质量为直接基础',
    verify: V,
  },
  {
    from: 'chem.elements-periodic-intro',
    to: 'chem.valence-chemical-formulas',
    strength: 'hard',
    reason: '正确书写单质和化合物的化学式并判断元素组成，必须熟练掌握常见元素符号及其宏微观意义',
    verify: V,
  },
  {
    from: 'chem.molecules-atoms-ions',
    to: 'chem.mass-conservation-equations',
    strength: 'hard',
    reason: '质量守恒定律的微观根源是化学反应前后原子的种类、数目和质量均保持不变',
    verify: V,
  },
  {
    from: 'chem.valence-chemical-formulas',
    to: 'chem.mass-conservation-equations',
    strength: 'hard',
    reason: '配平化学方程式和根据化学方程式列质量比例式计算，前提是能准确写出化学式并算对相对分子质量与化学计量数的乘积',
    verify: V,
  },
];

export const QUESTIONS: Question[] = [
  // ==================== Topic 1: chem.valence-chemical-formulas ====================
  {
    id: 'q.chem.valence-chemical-formulas.1',
    topic_id: 'chem.valence-chemical-formulas',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '高铁酸钾（$\\text{K}_2\\text{FeO}_4$）是一种集氧化、吸附、杀菌于一体的新型高效净水剂。已知其中钾元素显 $+1$ 价、氧元素显 $-2$ 价，则高铁酸钾中铁元素的化合价为（ ）',
    options: [
      {
        key: 'A',
        label: '$+2$',
        misconception: '死记亚铁化合物中铁显+2价，未依据化合物正负化合价代数和为0列式推算',
      },
      {
        key: 'B',
        label: '$+6$',
      },
      {
        key: 'C',
        label: '$+3$',
        misconception: '机械套用氧化铁中常见的+3价，忽略了铁是变价元素、在不同物质中化合价不同',
      },
      {
        key: 'D',
        label: '$+7$',
        misconception: '列方程时漏乘钾元素右下角的角标2，误按 (+1) + x + (-2)×4 = 0 算得 +7',
      },
    ],
    correct_option: 'B',
    solving_tip: '紧抓“化合物中各元素正负化合价代数和为 $0$”，给每个元素的化合价乘上它右下角的原子个数后相加令其等于 $0$。',
    explanation:
      '① 标出已知元素化合价与角标：在 $\\text{K}_2\\text{FeO}_4$ 中，$\\text{K}$ 为 $+1$ 价（角标为 $2$），$\\text{O}$ 为 $-2$ 价（角标为 $4$），设 $\\text{Fe}$ 的化合价为 $x$（角标为 $1$）。② 根据化合物中各元素正负化合价代数和为 $0$ 列方程：$(+1) \\times 2 + x \\times 1 + (-2) \\times 4 = 0$。③ 化简求解：$2 + x - 8 = 0$，解得 $x = +6$（化合价的正号不可省略），故选 B。',
    pitfall_summary: '切忌凭印象盲猜铁元素只显 $+2$ 或 $+3$ 价，也不要漏乘钾原子右下角的数字 $2$。',
    core_understanding: '固定价态元素（如 $\\text{K}$ 显 $+1$、$\\text{O}$ 通常显 $-2$）是推算变价元素化合价的标尺，代数和归零是唯一判据。',
    extension_tip: '变式追问：自来水消毒剂二氧化氯（$\\text{ClO}_2$）中氯元素的化合价是多少？（答案：$+4$ 价）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '化合价代数和核验：(+1)*2 + (+6)*1 + (-2)*4 = 2 + 6 - 8 = 0',
    },
    verify: V,
  },
  {
    id: 'q.chem.valence-chemical-formulas.2',
    topic_id: 'chem.valence-chemical-formulas',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '已知铝元素显 $+3$ 价，硫酸根原子团（$\\text{SO}_4^{2-}$）整体显 $-2$ 价。请用元素符号、圆括号和普通数字写出硫酸铝的化学式（书写格式示例：氢氧化钙写作 `Ca(OH)2`）：______',
    accepted_answers: ['Al2(SO4)3'],
    case_sensitive: true,
    placeholder: '例如 Ca(OH)2',
    misconception_hint: '注意正价元素写在左、负价原子团写在右；当硫酸根原子团个数大于 1 时必须用圆括号把 SO4 括起来！',
    solving_tip: '按“正价左、负价右，绝对值约简交叉定角标”操作，并特别检查原子团个数是否大于 $1$ 以决定是否加圆括号。',
    explanation:
      '① 排顺序标化合价：正价铝元素 $\\text{Al}$（$+3$）写左边，负价硫酸根原子团 $\\text{SO}_4$（$-2$）写右边。② 十字交叉定个数：化合价绝对值 $3$ 与 $2$ 已是最简整数比，交叉后得 $\\text{Al}$ 原子个数为 $2$、$\\text{SO}_4$ 原子团个数为 $3$。③ 规范加括号并验算：因硫酸根个数为 $3 > 1$，必须给 $\\text{SO}_4$ 加圆括号后标角标 $3$，且 $(+3) \\times 2 + (-2) \\times 3 = 0$，故化学式写作 `Al2(SO4)3`。',
    pitfall_summary: '最易漏掉圆括号写成 `Al2SO43`，或颠倒交叉数字写成 `Al3(SO4)2`，写完务必做一次代数和归零验算。',
    core_understanding: '原子团在化学反应和组成中常作为一个整体起作用，当其个数大于 $1$ 时加圆括号才能准确表达整体倍数。',
    extension_tip: '变式追问：铵根（$\\text{NH}_4^+$，显 $+1$ 价）与硫酸根（$\\text{SO}_4^{2-}$，显 $-2$ 价）组成的硫酸铵化学式怎么写？（答案：`(NH4)2SO4`）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '十字交叉核验：Al(+3)*2 + SO4(-2)*3 = +6 - 6 = 0，硫酸根个数3>1需加括号得 Al2(SO4)3',
    },
    verify: V,
  },
  {
    id: 'q.chem.valence-chemical-formulas.3',
    topic_id: 'chem.valence-chemical-formulas',
    role: 'practice',
    question_type: 'choice',
    prompt: '关于化学式“$\\text{CO}_2$”与符号“$2\\text{CO}_2$”的意义，下列说法正确的是（ ）',
    options: [
      {
        key: 'A',
        label: '$\\text{CO}_2$ 表示二氧化碳由 $1$ 个碳原子和 $2$ 个氧原子构成',
        misconception: '混淆宏观物质与微观分子层次，宏观物质只能讲由元素组成，单个分子才能讲由几个原子构成',
      },
      {
        key: 'B',
        label: '$\\text{CO}_2$ 表示 $1$ 个二氧化碳分子中含有 $1$ 个氧分子',
        misconception: '把化学式中的“O2”部分误认作含有独立的氧分子，化合物分子中只含原子不含单质分子',
      },
      {
        key: 'C',
        label: '$2\\text{CO}_2$ 既能表示宏观的二氧化碳物质，又能表示 $2$ 个二氧化碳分子',
        misconception: '忽略了化学式前面加上大于1的化学计量数后失去一切宏观意义，仅表示微观分子个数',
      },
      {
        key: 'D',
        label: '$\\text{CO}_2$ 宏观上表示二氧化碳由碳元素和氧元素组成，微观上可表示 $1$ 个二氧化碳分子',
      },
    ],
    correct_option: 'D',
    solving_tip: '牢记“宏观对宏观（物质—元素组成，不讲个数），微观对微观（分子—原子构成，要讲个数）；前加数字只剩微观”。',
    explanation:
      '① 审查宏观表述：宏观上 $\\text{CO}_2$ 表示二氧化碳这种物质，以及二氧化碳由碳元素和氧元素组成（元素只讲种类不讲个数，A 项把宏观物质与原子个数混搭，错误）。② 审查微观分子构成：$1$ 个 $\\text{CO}_2$ 分子由 $1$ 个碳原子和 $2$ 个氧原子构成，并不含氧分子（B 项错误）。③ 审查前面带系数的符号：$2\\text{CO}_2$ 前面有数字 $2$，只表示微观的“$2$ 个二氧化碳分子”，不再具有宏观含义（C 项错误，D 项完全正确）。',
    pitfall_summary: '凡是看到“某物质由若干个原子构成”或“某分子由某元素组成”都是典型的宏微观错位表述。',
    core_understanding: '化学式是连接宏观物质世界与微观粒子世界的桥梁，叙述时必须保持“物质—元素”和“分子—原子”两条轨道不串线。',
    extension_tip: '变式追问：符号“$3\\text{SO}_4^{2-}$”中的“$3$”、“$4$”、“$2-$”分别表示什么？（答案：$3$ 个硫酸根离子；每个离子含 $4$ 个氧原子；带 $2$ 个单位负电荷）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '化学式四层含义核验：无前导系数时兼具宏观2义与微观2义，有大于1前导系数时仅表微观分子数',
    },
    verify: V,
  },
  {
    id: 'q.chem.valence-chemical-formulas.4',
    topic_id: 'chem.valence-chemical-formulas',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '判断正误：由水的化学式 $\\text{H}_2\\text{O}$ 可知，水中氢元素与氧元素的质量比为 $2:1$。（已知相对原子质量：$\\text{H}-1$，$\\text{O}-16$）',
    correct_boolean: false,
    misconception_hint: '化学式右下角的数字之比是微观“原子个数比”，算“元素质量比”必须乘上各自的相对原子质量！',
    solving_tip: '读题先圈出问的是“原子个数比”还是“元素质量比”——只要问质量比，绝对不能直接照抄右下角角标之比。',
    explanation:
      '① 区分两个易混比值：$\\text{H}_2\\text{O}$ 右下角数字之比 $2:1$，指的是 $1$ 个水分子中氢原子与氧原子的“原子个数比”。② 套用元素质量比公式计算：水中氢元素与氧元素的质量比 $= (1 \\times 2) : (16 \\times 1) = 2 : 16 = 1 : 8$。③ 对比判定：原命题把原子个数比 $2:1$ 误当成了元素质量比 $1:8$，因此该说法错误（`false`）。',
    pitfall_summary: '氢原子虽然个数有 $2$ 个，但每个氧原子的质量是氢原子的 $16$ 倍，所以水中氧元素质量反而占大头。',
    core_understanding: '元素的宏观质量比由“单个原子的相对质量”和“原子个数”共同决定，两者缺一不可。',
    extension_tip: '变式追问：二氧化碳（$\\text{CO}_2$）中碳元素与氧元素的质量比是多少？（已知 $\\text{C}-12$，$\\text{O}-16$；答案：$12:(16\\times 2)=3:8$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '水中氢氧质量比为 (1*2):(16*1) = 1:8 != 2:1，原判断为假',
    },
    verify: V,
  },
  {
    id: 'q.chem.valence-chemical-formulas.5',
    topic_id: 'chem.valence-chemical-formulas',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '下列关于常见元素与原子团化合价的分析中，正确的有（ ）',
    options: [
      {
        key: 'A',
        label: '氧气（$\\text{O}_2$）、铜片（$\\text{Cu}$）等单质中，元素的化合价均为 $0$',
      },
      {
        key: 'B',
        label: '碳酸根（$\\text{CO}_3^{2-}$）和硝酸根（$\\text{NO}_3^-$）的整体化合价均为 $-2$ 价',
        misconception: '记混了硝酸根的化合价：原子团整体化合价与离子所带电荷一致，硝酸根（$\\text{NO}_3^-$）带 1 个单位负电荷，整体显 -1 价而非 -2 价',
      },
      {
        key: 'C',
        label: '硝酸铵（$\\text{NH}_4\\text{NO}_3$）中铵根显 $+1$ 价、硝酸根显 $-1$ 价，两处氮元素化合价分别为 $-3$ 价和 $+5$ 价',
      },
      {
        key: 'D',
        label: '氢氧化钠（$\\text{NaOH}$）中钠显 $+1$ 价、氢氧根整体显 $-1$ 价，正负化合价代数和为 $0$',
      },
    ],
    correct_options: ['A', 'C', 'D'],
    misconception_hint: '注意原子团整体化合价在数值和正负号上与该离子所带电荷完全一致：硝酸根带 1 个单位负电荷，显 -1 价而非 -2 价！',
    solving_tip: '利用“单质为零、化合物代数和为零、原子团化合价等于离子所带电荷数”三条准则逐项核验。',
    explanation:
      '① 核验 A 项：单质中元素未与其他元素发生化合，规定单质中元素化合价一律为 $0$，A 正确。② 核验 B 项：碳酸根 $\\text{CO}_3^{2-}$ 显 $-2$ 价，而硝酸根 $\\text{NO}_3^-$ 只带 $1$ 个单位负电荷，整体显 $-1$ 价，故 B 错误。③ 核验 C、D 项：$\\text{NH}_4^+$ 中设 $\\text{N}$ 为 $x$，则 $x + (+1) \\times 4 = +1 \\Rightarrow x = -3$；$\\text{NO}_3^-$ 中设 $\\text{N}$ 为 $y$，则 $y + (-2) \\times 3 = -1 \\Rightarrow y = +5$，同一化合物不同原子团中同种元素可显不同价态，C 正确；$\\text{NaOH}$ 中 $(+1) + (-1) = 0$，D 正确。故选 A、C、D。',
    pitfall_summary: '五大原子团中 $\\text{OH}^-$、$\\text{NO}_3^-$ 均为 $-1$ 价，$\\text{SO}_4^{2-}$、$\\text{CO}_3^{2-}$ 均为 $-2$ 价，$\\text{NH}_4^+$ 为 $+1$ 价，切勿混淆 $-1$ 与 $-2$。',
    core_understanding: '原子团的整体化合价是其内部各原子化合价的代数和，数值上恰好等于该原子团离子右上角标注的电荷数。',
    extension_tip: '变式追问：根据硫酸根（$\\text{SO}_4^{2-}$）整体显 $-2$ 价、氧显 $-2$ 价，算出其中硫元素的化合价是多少？（答案：$+6$ 价）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'NH4+中N为-3价，NO3-整体-1价且N为+5价，单质0价，NaOH代数和0，ACD正确',
    },
    verify: V,
  },
  {
    id: 'q.chem.valence-chemical-formulas.6',
    topic_id: 'chem.valence-chemical-formulas',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '赤铁矿的主要成分是氧化铁（$\\text{Fe}_2\\text{O}_3$）。已知相对原子质量：$\\text{Fe}-56$，$\\text{O}-16$，请计算氧化铁中铁元素的质量分数（只需填写百分号前的纯数字）。',
    correct_value: '70',
    unit: '%',
    input_hint: '填写纯数字，如 70（无需输入 %）',
    solving_tip: '先算出 $\\text{Fe}_2\\text{O}_3$ 的相对分子质量作分母，再用“$2$ 个铁原子的相对质量之和”作分子相除乘 $100\\%$。',
    explanation:
      '① 计算氧化铁（$\\text{Fe}_2\\text{O}_3$）的相对分子质量：$M_r(\\text{Fe}_2\\text{O}_3) = 56 \\times 2 + 16 \\times 3 = 112 + 48 = 160$。② 确定分子中铁元素的总相对质量：$1$ 个 $\\text{Fe}_2\\text{O}_3$ 中含 $2$ 个 $\\text{Fe}$ 原子，相对质量之和为 $56 \\times 2 = 112$。③ 代入元素质量分数公式：$w(\\text{Fe}) = \\frac{112}{160} \\times 100\\% = 0.7 \\times 100\\% = 70\\%$，故百分号前填 `70`。',
    pitfall_summary: '切忌在分子上只写 $1$ 个铁原子的 $56$ 而漏乘右下角的角标 $2$（否则会误算成 $35\\%$）。',
    core_understanding: '纯净物中某元素的质量分数是定值，等于该元素在化学式中的总相对质量占整个相对分子质量的百分比。',
    extension_tip: '变式追问：若有 $200\\text{ t}$ 纯氧化铁，其中含铁元素的质量是多少吨？（答案：$200\\text{ t} \\times 70\\% = 140\\text{ t}$）',
    math_check: {
      kind: 'rational_eval',
      expression: '(56 * 2 * 100) / (56 * 2 + 16 * 3)',
      expected: '70',
    },
    verify: V,
  },
  {
    id: 'q.chem.valence-chemical-formulas.7',
    topic_id: 'chem.valence-chemical-formulas',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '请将用“十字交叉法”书写硫酸铁（已知铁元素显 $+3$ 价，硫酸根原子团显 $-2$ 价）化学式的操作步骤按正确先后顺序排列：',
    items: [
      {
        id: 's1',
        label: '规范加括号并标角标：因硫酸根个数为 $3$（大于 $1$），给 $\\text{SO}_4$ 套上圆括号后标角标，写成 $\\text{Fe}_2(\\text{SO}_4)_3$',
      },
      {
        id: 's2',
        label: '排定符号顺序并标价：把正价铁元素 $\\text{Fe}$ 写在左边、负价硫酸根 $\\text{SO}_4$ 写在右边，在正上方分别标出 $+3$ 和 $-2$',
      },
      {
        id: 's3',
        label: '代数和归零复核：检验 $(+3) \\times 2 + (-2) \\times 3 = 0$，确认化合物正负化合价代数和为 $0$',
      },
      {
        id: 's4',
        label: '取绝对值约简并交叉：求化合价绝对值 $3$ 与 $2$ 的最简整数比，交叉得出铁原子个数为 $2$、硫酸根个数为 $3$',
      },
    ],
    correct_order: ['s2', 's4', 's1', 's3'],
    misconception_hint: '必须先写出正负组成符号并标出化合价，才能约简交叉定出个数，接着规范加括号写出化学式，最后做代数和为零检验。',
    solving_tip: '按照“先排正负标价 $\\rightarrow$ 再约简交叉定数 $\\rightarrow$ 规范套括号落笔 $\\rightarrow$ 最后代数和验算”四步闭环排序。',
    explanation:
      '① 起点（`s2`）：写化合物化学式遵循“正左负右”，先排好 $\\text{Fe}$ 与 $\\text{SO}_4$ 并在正上方标明 $+3$ 与 $-2$。② 推算角标（`s4`）：将化合价绝对值 $3$ 和 $2$ 化简后交叉，确定需要 $2$ 个 $\\text{Fe}$ 和 $3$ 个 $\\text{SO}_4$。③ 落笔成式（`s1`）：因为原子团个数 $3 > 1$，加圆括号写出 $\\text{Fe}_2(\\text{SO}_4)_3$；④ 终局验算（`s3`）：算 $(+3) \\times 2 + (-2) \\times 3 = 0$ 确保无误。正确顺序为 `s2 -> s4 -> s1 -> s3`。',
    pitfall_summary: '如果遇到像氧化镁（$\\overset{+2}{\\text{Mg}}$ 与 $\\overset{-2}{\\text{O}}$）这样绝对值可约分的，必须在第 2 步先约简成 $1:1$ 再交叉，不能写成 $\\text{Mg}_2\\text{O}_2$。',
    core_understanding: '十字交叉法的数学本质是求正负化合价绝对值的最小公倍数，从而一次性配出代数和为零的最简原子个数比。',
    extension_tip: '变式追问：若把铁换成 $+2$ 价的亚铁离子与 $-2$ 价硫酸根结合，硫酸亚铁化学式需要加括号吗？（答案：约简后 $1:1$，写作 $\\text{FeSO}_4$，不加括号）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '十字交叉法标准四步流程：排序标价(s2) -> 约简交叉(s4) -> 套括号写式(s1) -> 归零验算(s3)',
    },
    verify: V,
  },
  {
    id: 'q.chem.valence-chemical-formulas.8',
    topic_id: 'chem.valence-chemical-formulas',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将左侧化学符号中数字“$2$”所在的不同位置，与右侧对应的准确化学含义一一配对：',
    left_items: [
      { id: 'l1', label: '$2\\text{H}_2\\text{O}$ 中最前面的数字“$2$”' },
      { id: 'l2', label: '$\\text{H}_2\\text{O}$ 中 $\\text{H}$ 右下角的数字“$2$”' },
      { id: 'l3', label: '$\\text{Mg}^{2+}$ 中右上角的数字“$2$”' },
      { id: 'l4', label: '$\\overset{+2}{\\text{Mg}}\\text{O}$ 中 $\\text{Mg}$ 正上方的“$+2$”' },
    ],
    right_options: [
      { id: 'r1', label: '表示 $1$ 个水分子中含有 $2$ 个氢原子' },
      { id: 'r2', label: '表示氧化镁中镁元素的化合价为 $+2$ 价' },
      { id: 'r3', label: '表示 $2$ 个水分子' },
      { id: 'r4', label: '表示水中含有 $1$ 个氢分子' },
      { id: 'r5', label: '表示 $1$ 个镁离子带 $2$ 个单位的正电荷' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r1' },
      { left_id: 'l3', right_id: 'r5' },
      { left_id: 'l4', right_id: 'r2' },
    ],
    misconception_hint: '牢记方位口诀：“前面粒子数、右下原子数、右上离子电荷（数字在前正负在后）、正上元素化合价（正负在前数字在后）”。',
    solving_tip: '盯紧数字相对于元素符号的四个方位（前、右下、右上、正上），并注意右上角 `2+` 与正上方 `+2` 的符号顺序差异。',
    explanation:
      '① `l1` 位于化学式最前面，是化学计量数，表示微观分子个数即“$2$ 个水分子”（配 `r3`）。② `l2` 位于元素符号右下角，表示 $1$ 个分子中所含该原子的个数即“$1$ 个水分子中含 $2$ 个氢原子”（配 `r1`，注意水是纯净物不含氢分子，`r4` 为干扰项）。③ `l3` 位于右上角（`2+` 数字在前），表示“$1$ 个镁离子带 $2$ 个单位正电荷”（配 `r5`）；`l4` 位于正上方（`+2` 符号在前），表示“氧化镁中镁元素化合价为 $+2$ 价”（配 `r2`）。',
    pitfall_summary: '写离子符号电荷时是“数前号后”（$\\text{Mg}^{2+}$），标化合价时是“号前数后”（$\\overset{+2}{\\text{Mg}}$），且数字为 $1$ 时离子省略 $1$ 而化合价不能省。',
    core_understanding: '化学符号周围四个方位的数字各司其职，精准浓缩了粒子数目、分子内部结构、电荷状态和元素化合能力四类信息。',
    extension_tip: '变式追问：符号“$2\\text{O}^{2-}$”中两个“$2$”含义分别是什么？（答案：前面 $2$ 表示 $2$ 个氧离子；右上 $2-$ 表示每个氧离子带 $2$ 个单位负电荷）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '四处数字方位一一对应：前计量数(l1-r3)、右下角标(l2-r1)、右上电荷(l3-r5)、正上化合价(l4-r2)',
    },
    verify: V,
  },
  {
    id: 'q.chem.valence-chemical-formulas.9',
    topic_id: 'chem.valence-chemical-formulas',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '某同学计算熟石灰［氢氧化钙，$\\text{Ca(OH)}_2$］的相对分子质量及其中氧元素的质量分数（已知相对原子质量：$\\text{H}-1$，$\\text{O}-16$，$\\text{Ca}-40$），演算步骤如下。请找出**最早出错**的一步并选择正确的修正方案：',
    steps: [
      {
        id: 's1',
        label: '第 1 步：查出各元素相对原子质量 $\\text{Ca}=40$、$\\text{O}=16$、$\\text{H}=1$，识别化学式 $\\text{Ca(OH)}_2$ 中含氢氧根原子团',
      },
      {
        id: 's2',
        label: '第 2 步：列式计算相对分子质量 $M_r[\\text{Ca(OH)}_2] = 40 + 16 + 1 \\times 2 = 58$',
      },
      {
        id: 's3',
        label: '第 3 步：代入氧元素质量分数公式 $w(\\text{O}) = \\frac{16 \\times 2}{58} \\times 100\\%$',
      },
      {
        id: 's4',
        label: '第 4 步：计算得出氧元素质量分数 $w(\\text{O}) \\approx 55.2\\%$',
      },
    ],
    error_step_id: 's2',
    correction_options: [
      {
        key: 'A',
        label: '应将第 2 步改为 $M_r[\\text{Ca(OH)}_2] = 40 \\times (16 + 1) \\times 2 = 1360$',
        misconception: '把不同元素相对原子质量之间的加法求和关系误写成了乘法连乘关系',
      },
      {
        key: 'B',
        label: '应将第 2 步改为 $M_r[\\text{Ca(OH)}_2] = (40 + 16 + 1) \\times 2 = 114$',
        misconception: '误把圆括号外的角标2扩大作用到了括号外的钙原子上，钙原子只有1个',
      },
      {
        key: 'C',
        label: '应将第 2 步改为 $M_r[\\text{Ca(OH)}_2] = 40 + (16 + 1) \\times 2 = 74$（随之求得 $w(\\text{O}) = \\frac{32}{74} \\times 100\\% \\approx 43.2\\%$）',
      },
      {
        key: 'D',
        label: '应将第 2 步改为 $M_r[\\text{Ca(OH)}_2] = 40 + 16 \\times 2 + 1 \\times 2 = 74\\text{ g}$',
        misconception: '虽然数值74算对了，但给相对分子质量误加了宏观质量单位“g”（相对分子质量单位是1，省略不写）',
      },
    ],
    correct_option: 'C',
    misconception_hint: '圆括号右下角的角标 2 表示有 2 个完整的 OH 原子团，括号内的 O 和 H 都必须乘 2，且相对分子质量不能带单位“g”！',
    solving_tip: '遇到带圆括号的化学式计算 $M_r$ 时，严格用“括号内各原子相对原子质量先求和、再整体乘括号外角标”。',
    explanation:
      '① 定位最早出错步：第 1 步数据准确；第 2 步（`s2`）在计算 $\\text{Ca(OH)}_2$ 的相对分子质量时，漏加括号写成 $40 + 16 + 1 \\times 2 = 58$，导致括号外的角标 $2$ 只乘了 $\\text{H}$ 而漏乘了 $\\text{O}$，这是最早出错的一步。② 正确列式：括号内 $(\\text{OH})$ 的相对质量之和为 $16 + 1 = 17$，乘角标 $2$ 再加 $\\text{Ca}$ 的 $40$，得 $M_r = 40 + (16 + 1) \\times 2 = 74$（相对分子质量单位为“$1$”，不写“$\\text{g}$”，排除 D）。③ 联动修正结果：$w(\\text{O}) = \\frac{16 \\times 2}{74} \\times 100\\% \\approx 43.2\\%$，故选 C。',
    pitfall_summary: '算带括号化学式的 $M_r$ 时，最稳妥的写法是照抄化学式里的圆括号：写成 $40 + (16 + 1) \\times 2$，绝不会漏乘。',
    core_understanding: '化学式中的圆括号与数学代数式中的括号遵循同一分配律：$(A + B)_n$ 中 $A$ 和 $B$ 的原子个数均为 $n$。',
    extension_tip: '变式追问：用同样方法算一算硝酸钙［$\\text{Ca(NO}_3)_2$］的相对分子质量是多少？（已知 $\\text{N}-14$，$\\text{O}-16$，$\\text{Ca}-40$；答案：$40 + (14 + 16 \\times 3) \\times 2 = 164$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'Mr[Ca(OH)2] = 40 + (16 + 1) * 2 = 74，s2漏加括号算成58为最早错误步，C修正无误',
    },
    verify: V,
  },

  // ==================== Topic 2: chem.mass-conservation-equations ====================
  {
    id: 'q.chem.mass-conservation-equations.1',
    topic_id: 'chem.mass-conservation-equations',
    role: 'primary',
    question_type: 'choice',
    prompt: '下列关于质量守恒定律的理解与实验现象解释中，正确的是（ ）',
    options: [
      {
        key: 'A',
        label: '$10\\text{ g}$ 冰受热完全融化成 $10\\text{ g}$ 液态水，前后质量相等，可用质量守恒定律解释',
        misconception: '把物理变化套用到质量守恒定律上，忽略了质量守恒定律仅适用于化学变化',
      },
      {
        key: 'B',
        label: '$3\\text{ g}$ 碳与 $10\\text{ g}$ 氧气在密闭容器中充分反应后，一定生成 $13\\text{ g}$ 二氧化碳',
        misconception: '把未参加反应的过量氧气也直接计入生成物，3 g碳最多消耗8 g氧气生成11 g二氧化碳，剩余2 g氧气不计入',
      },
      {
        key: 'C',
        label: '镁条在空气中燃烧后收集到的白色固体质量大于原镁条质量，是因为空气中的氧气参加了反应，仍遵守质量守恒定律',
      },
      {
        key: 'D',
        label: '碳酸钠粉末与稀盐酸在敞口烧杯中反应后天平失衡，说明有气体生成的反应不遵守质量守恒定律',
        misconception: '因敞口容器中二氧化碳气体逸散未被称量而误判守恒失效，一切化学反应均严格遵守质量守恒定律',
      },
    ],
    correct_option: 'C',
    solving_tip: '紧扣定律三大关键词“化学变化”、“参加反应（剩余物不算）”、“所有反应物与生成物（含无形的空气和逸出气体）”。',
    explanation:
      '① 辨析适用范围（A 项）：冰融化成水没有生成新物质，属于物理变化，不在质量守恒定律讨论范围内，A 错误。② 辨析“参加反应”（B 项）：由 $\\text{C} + \\text{O}_2 \\xrightarrow{\\text{点燃}} \\text{CO}_2$ 知碳与氧气按 $12:32=3:8$ 的质量比反应，$3\\text{ g}$ 碳只与 $8\\text{ g}$ 氧气反应生成 $11\\text{ g}$ $\\text{CO}_2$，剩余 $2\\text{ g}$ 氧气未参加反应，B 错误。③ 辨析气体进出（C、D 项）：镁条燃烧结合了空气中的氧气，满足 $m(\\text{Mg}) + m(\\text{O}_2) = m(\\text{MgO})$，故固体变重，C 正确；敞口烧杯中 $\\text{CO}_2$ 逸出才使天平偏转，反应本身仍严格遵守质量守恒，D 错误。',
    pitfall_summary: '切勿被“质量加和直接相加得生成物”迷惑，遇到两种反应物给定量时要先想一想是否有某一种过量剩余。',
    core_understanding: '质量守恒定律的账本必须把气态反应物（如 $\\text{O}_2$）和气态生成物（如 $\\text{CO}_2$）全部算齐，且只算真正发生化学转化的那部分质量。',
    extension_tip: '变式追问：若将 $4\\text{ g}$ 氢气与 $40\\text{ g}$ 氧气点燃充分反应，生成水的质量是多少克？（已知 $\\text{H}-1$，$\\text{O}-16$；答案：按 $1:8$ 消耗 $32\\text{ g}$ 氧气，生成 $36\\text{ g}$ 水）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'C+O2=CO2质量比3:8:11，3g碳耗8g氧生11g二氧化碳；2Mg+O2=2MgO结合氧气变重遵守守恒，C正确',
    },
    verify: V,
  },
  {
    id: 'q.chem.mass-conservation-equations.2',
    topic_id: 'chem.mass-conservation-equations',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '我国运载火箭曾采用偏二甲肼与四氧化二氮作推进剂，反应的化学方程式为 $\\text{C}_2\\text{H}_8\\text{N}_2 + 2\\text{N}_2\\text{O}_4 \\xrightarrow{\\text{点燃}} 3\\text{N}_2 + 2\\text{CO}_2 + 4\\text{X}$。根据质量守恒定律推断，$\\text{X}$ 的化学式为______（用普通元素符号和数字书写，例如 `CO2`）。',
    accepted_answers: ['H2O'],
    case_sensitive: true,
    placeholder: '例如 CO2',
    misconception_hint: '逐一统计等号左右两边 C、H、N、O 四种原子的总个数（别忘了把化学式前面的计量数乘上右下角角标），最后别忘除以 X 前面的系数 4！',
    solving_tip: '列一张“反应前 vs 反应后（除 $4\\text{X}$ 外）”原子个数清单，求出 $4\\text{X}$ 共缺多少个原子，再除以系数 $4$ 即得 $1$ 个 $\\text{X}$ 的化学式。',
    explanation:
      '① 统计反应前各原子总数：$\\text{C}$ 有 $2$ 个，$\\text{H}$ 有 $8$ 个，$\\text{N}$ 有 $2 + 2 \\times 2 = 6$ 个，$\\text{O}$ 有 $2 \\times 4 = 8$ 个。② 统计反应后已知生成物（$3\\text{N}_2 + 2\\text{CO}_2$）中的原子总数：$\\text{N}$ 有 $3 \\times 2 = 6$ 个，$\\text{C}$ 有 $2 \\times 1 = 2$ 个，$\\text{O}$ 有 $2 \\times 2 = 4$ 个，$\\text{H}$ 有 $0$ 个。③ 作差除以 $\\text{X}$ 前计量数 $4$：由反应前后原子种类和数目不变知，$4\\text{X}$ 中共含 $8$ 个 $\\text{H}$ 原子和 $8 - 4 = 4$ 个 $\\text{O}$ 原子，两边同除以 $4$，得 $1$ 个 $\\text{X}$ 分子含 $2$ 个 $\\text{H}$ 原子和 $1$ 个 $\\text{O}$ 原子，故 $\\text{X}$ 的化学式为 `H2O`。',
    pitfall_summary: '最易在算出差值“$8$ 个 $\\text{H}$、$4$ 个 $\\text{O}$”后忘了除以 $\\text{X}$ 前面的计量数 $4$ 而误填 `H8O4`。',
    core_understanding: '化学方程式就是一张严格的“原子收支平衡表”，左边投入多少个某原子，右边所有生成物加起来就必须产出多少个该原子。',
    extension_tip: '变式追问：某物质在纯氧中完全燃烧只生成 $\\text{CO}_2$ 和 $\\text{H}_2\\text{O}$，关于该物质的元素组成能得出什么结论？（答案：一定含碳、氢元素，可能含氧元素）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '原子守恒核验：左C2 H8 N6 O8，右已知C2 N6 O4，差H8 O4除以系数4得X=H2O',
    },
    verify: V,
  },
  {
    id: 'q.chem.mass-conservation-equations.3',
    topic_id: 'chem.mass-conservation-equations',
    role: 'practice',
    question_type: 'choice',
    prompt: '下列化学方程式的书写中，化学式、配平、反应条件及气体或沉淀符号完全正确的是（ ）',
    options: [
      {
        key: 'A',
        label: '$2\\text{H}_2\\text{O}_2 \\xrightarrow{\\text{MnO}_2} 2\\text{H}_2\\text{O} + \\text{O}_2\\uparrow$',
      },
      {
        key: 'B',
        label: '$\\text{S} + \\text{O}_2\\uparrow \\xrightarrow{\\text{点燃}} \\text{SO}_2\\uparrow$',
        misconception: '反应物本身不能标气体符号“↑”，且反应物中已有氧气参与，生成物二氧化硫后也不能标“↑”',
      },
      {
        key: 'C',
        label: '$\\text{Mg} + \\text{O}_2 \\xrightarrow{\\text{点燃}} \\text{MgO}_2$',
        misconception: '违背客观事实与化合价规则（Mg为+2、O为-2），为强行凑平氧原子而篡改生成物化学式为 MgO2',
      },
      {
        key: 'D',
        label: '$\\text{Fe} + \\text{CuSO}_4 = \\text{FeSO}_4 + \\text{Cu}\\downarrow$',
        misconception: '反应物中已有固体铁参加反应，置换生成的固体铜后不能标注沉淀符号“↓”',
      },
    ],
    correct_option: 'A',
    solving_tip: '按“一查化学式合不合化合价、二查左右原子配没配平、三查条件对不对、四查无气生气才标 $\\uparrow$、无固生固才标 $\\downarrow$”四步排雷。',
    explanation:
      '① 检查 A 项：过氧化氢在二氧化锰催化下分解为水和氧气，左右均含 $4$ 个 $\\text{H}$ 原子和 $4$ 个 $\\text{O}$ 原子；反应物中无气体、生成物有气体 $\\text{O}_2$，标注 $\\uparrow$ 完全规范，A 正确。② 检查 B、D 项符号误用：$\\text{S} + \\text{O}_2 \\xrightarrow{\\text{点燃}} \\text{SO}_2$ 反应物已有气体 $\\text{O}_2$，两端均不标 $\\uparrow$（B 错）；$\\text{Fe} + \\text{CuSO}_4 = \\text{FeSO}_4 + \\text{Cu}$ 反应物已有固体 $\\text{Fe}$，生成的 $\\text{Cu}$ 不标 $\\downarrow$（D 错）。③ 检查 C 项化学式：氧化镁化学式必为 $\\text{MgO}$，正确写法是 $2\\text{Mg} + \\text{O}_2 \\xrightarrow{\\text{点燃}} 2\\text{MgO}$（C 错）。',
    pitfall_summary: '配平时只允许改动化学式**前面**的化学计量数，绝对不允许改动化学式**右下角**的小数字！',
    core_understanding: '化学方程式第一原则是“尊重客观事实”（化学式和条件真实准确），第二原则才是“遵守质量守恒”（配平计量数）。',
    extension_tip: '变式追问：请写出铁丝在氧气中燃烧的正确化学方程式。（答案：$3\\text{Fe} + 2\\text{O}_2 \\xrightarrow{\\text{点燃}} \\text{Fe}_3\\text{O}_4$，生成物不是 $\\text{Fe}_2\\text{O}_3$ 且不标 $\\downarrow$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '2H2O2 =MnO2=> 2H2O + O2↑ 左右4H、4O配平，无气生气标↑，催化剂条件准确，A正确',
    },
    verify: V,
  },
  {
    id: 'q.chem.mass-conservation-equations.4',
    topic_id: 'chem.mass-conservation-equations',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '判断正误：在一切化学反应前后，原子的种类、数目和质量一定不变，分子的种类一定改变，而分子的总数目可能改变也可能不变。',
    correct_boolean: true,
    misconception_hint: '回忆化学反应的微观实质“六不变、两必变、两可能变”：可通过具体方程式验证分子总数有时不变（如 C+O2=CO2）、有时改变（如 2H2+O2=2H2O）！',
    solving_tip: '对照“原子层次全不变、新物质对应新分子必改变、分子总个数看方程式两边计量数之和是否相等”逐句核验。',
    explanation:
      '① 核验原子层次：化学变化中原子是最小粒子，只是重新组合，故原子的种类、数目和质量一定不变。② 核验分子种类：化学变化必然生成新物质，对于由分子构成的物质，分子种类一定发生改变。③ 核验分子总数目：例如 $\\text{H}_2 + \\text{Cl}_2 \\xrightarrow{\\text{点燃}} 2\\text{HCl}$ 反应前后分子数之比为 $(1+1):2 = 2:2$（不变），而 $2\\text{H}_2 + \\text{O}_2 \\xrightarrow{\\text{点燃}} 2\\text{H}_2\\text{O}$ 反应前后分子数之比为 $(2+1):2 = 3:2$（改变），故分子总数目可能改变也可能不变。原说法完全正确（`true`）。',
    pitfall_summary: '很多同学误以为“质量守恒就意味着分子总个数也守恒”，其实分子被拆散重组后，总个数完全可以增减。',
    core_understanding: '原子种类、数目、质量“三不变”是宏观物质总质量不变和元素种类、质量不变的唯一微观根源。',
    extension_tip: '变式追问：化学反应前后“元素的化合价”属于一定不变、一定改变还是可能改变？（答案：可能改变，例如有单质参加或生成的反应化合价一定变，部分无单质反应不变）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '微观实质核验：原子种类/数目/质量必不变，分子种类必变，分子总数可能变也可能不变，判断为真',
    },
    verify: V,
  },
  {
    id: 'q.chem.mass-conservation-equations.5',
    topic_id: 'chem.mass-conservation-equations',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '对于化学方程式 $2\\text{H}_2 + \\text{O}_2 \\xrightarrow{\\text{点燃}} 2\\text{H}_2\\text{O}$（已知相对原子质量：$\\text{H}-1$，$\\text{O}-16$），下列从宏观、微观和定量角度的解读中正确的有（ ）',
    options: [
      {
        key: 'A',
        label: '质的方面：表示氢气和氧气在点燃条件下反应生成水',
      },
      {
        key: 'B',
        label: '微观粒子方面：每 $2$ 个氢分子与 $1$ 个氧分子反应，生成 $2$ 个水分子',
      },
      {
        key: 'C',
        label: '宏观质量方面：每 $2\\text{ g}$ 氢气与 $1\\text{ g}$ 氧气完全反应生成 $2\\text{ g}$ 水',
        misconception: '错把化学式前面的化学计量数之比（微观分子个数比 2:1:2）直接当成了宏观物质的质量比（实际质量比应为 1:8:9）',
      },
      {
        key: 'D',
        label: '宏观质量方面：参加反应的氢气、氧气与生成水的质量比为 $1:8:9$',
      },
    ],
    correct_options: ['A', 'B', 'D'],
    misconception_hint: '化学式前面的计量数之比 2:1:2 是微观“分子个数比”，绝不是宏观“物质质量比”（2 g + 1 g 甚至都不等于 2 g）！',
    solving_tip: '读化学方程式时，把“$+$”读作“和/与”，把箭头或等号读作“生成”；读微观粒子数看前面计量数，读质量比必须用“计量数 $\\times M_r$”。',
    explanation:
      '① 核验质的含义（A 项）：直接读出反应物氢气、氧气，反应条件点燃，生成物水，A 正确。② 核验微观含义（B 项）：化学计量数之比 $2:1:2$ 即为微观分子个数比，每 $2$ 个 $\\text{H}_2$ 分子与 $1$ 个 $\\text{O}_2$ 分子反应生成 $2$ 个 $\\text{H}_2\\text{O}$ 分子，B 正确。③ 核验宏观质量含义（C、D 项）：各物质质量比为 $[2 \\times (1 \\times 2)] : [1 \\times (16 \\times 2)] : [2 \\times (1 \\times 2 + 16)] = 4 : 32 : 36 = 1 : 8 : 9$，C 项错把计量数比 $2:1:2$ 当成克数比，D 项正确。故选 A、B、D。',
    pitfall_summary: '检验宏观质量比读得对不对有一个秒杀法：反应物各质量份数之和必须恰好等于生成物各质量份数之和（如 $1 + 8 = 9$，而 $2 + 1 \\neq 2$）。',
    core_understanding: '同一条化学方程式同时承载了“什么物质反应（定性）”、“几个粒子碰撞（微观）”和“按什么质量比例转化（宏观定量）”三重信息。',
    extension_tip: '变式追问：在 $\\text{C} + \\text{O}_2 \\xrightarrow{\\text{点燃}} \\text{CO}_2$ 中，碳、氧气、二氧化碳的分子（原子）个数比与质量比分别是多少？（答案：粒子数比 $1:1:1$，质量比 $12:32:44 = 3:8:11$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '2H2+O2=2H2O 分子数比2:1:2，质量比(2*2):32:(2*18)=4:32:36=1:8:9，ABD正确',
    },
    verify: V,
  },
  {
    id: 'q.chem.mass-conservation-equations.6',
    topic_id: 'chem.mass-conservation-equations',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '实验室用过氧化氢溶液和二氧化锰制取氧气（反应方程式：$2\\text{H}_2\\text{O}_2 \\xrightarrow{\\text{MnO}_2} 2\\text{H}_2\\text{O} + \\text{O}_2\\uparrow$）。若溶液中含有的 $34\\text{ g}$ 过氧化氢（$\\text{H}_2\\text{O}_2$）完全分解，理论上可制得氧气多少克？（已知相对原子质量：$\\text{H}-1$，$\\text{O}-16$）',
    correct_value: '16',
    unit: 'g',
    input_hint: '填写纯数字，如 16（无需输入单位 g）',
    solving_tip: '先算出 $2\\text{H}_2\\text{O}_2$ 的相对质量（千万别忘把 $\\text{H}_2\\text{O}_2$ 的相对分子质量 $34$ 乘前面的化学计量数 $2$！）与 $\\text{O}_2$ 的相对质量 $32$，再列比例式求解。',
    explanation:
      '① 设理论上可制得氧气的质量为 $x$。② 计算方程式中相关物质的相对质量：$\\text{H}_2\\text{O}_2$ 的相对分子质量为 $1 \\times 2 + 16 \\times 2 = 34$，乘化学计量数 $2$ 得 $2 \\times 34 = 68$；$\\text{O}_2$ 的相对分子质量为 $16 \\times 2 = 32$，乘化学计量数 $1$ 得 $32$。③ 对齐实际质量列比例式：$\\frac{68}{32} = \\frac{34\\text{ g}}{x}$，解得 $x = \\frac{32 \\times 34\\text{ g}}{68} = 16\\text{ g}$，故填 `16`。',
    pitfall_summary: '如果漏乘 $\\text{H}_2\\text{O}_2$ 前面的计量数 $2$，会误算成 $32\\text{ g}$ 氧气（只剩 $2\\text{ g}$ 水，氢元素都不够分了）！',
    core_understanding: '化学方程式中任意两种纯净物实际反应或生成的质量比，严格等于它们“化学计量数 $\\times$ 相对分子质量”的理论比值。',
    extension_tip: '变式追问：上述反应在生成 $16\\text{ g}$ 氧气的同时，生成了多少克水？（答案：由质量守恒定律知生成水 $34\\text{ g} - 16\\text{ g} = 18\\text{ g}$）',
    math_check: {
      kind: 'rational_eval',
      expression: '(34 * (16 * 2)) / (2 * (1 * 2 + 16 * 2))',
      expected: '16',
    },
    verify: V,
  },
  {
    id: 'q.chem.mass-conservation-equations.7',
    topic_id: 'chem.mass-conservation-equations',
    role: 'practice',
    question_type: 'step_order',
    prompt: '请将利用化学方程式进行已知反应物求生成物定量计算的规范书写步骤按先后顺序排列：',
    items: [
      {
        id: 's1',
        label: '标出相关物质的质量关系：在相关化学式正下方第一行写出“化学计量数 $\\times$ 相对分子质量”，第二行对齐写出带单位的已知量与 $x$',
      },
      {
        id: 's2',
        label: '列比例式求解并作答：按理论质量比等于实际质量比列出比例方程，求出带单位的 $x$ 值并写出简明答语',
      },
      {
        id: 's3',
        label: '设未知量：规范写出“解：设……的质量为 $x$”（未知数 $x$ 后面不带任何质量单位）',
      },
      {
        id: 's4',
        label: '写出并配平化学方程式：准确写出反应物与生成物化学式，配平化学计量数并注明反应条件及气体或沉淀符号',
      },
    ],
    correct_order: ['s3', 's4', 's1', 's2'],
    misconception_hint: '牢记教科书标准解题流程“设 -> 写 -> 找（标质量关系）-> 列、求、答”，没写配平方程式之前无法在化学式正下方对齐标注质量关系！',
    solving_tip: '回想解答题卷面从上到下的书写顺序：开头“解：设……”，紧接着一行是配平的化学方程式，方程式正下方两行标数据，最后列比例式求解作答。',
    explanation:
      '① 第一步（`s3`）：开篇设未知量，注意“设某物质质量为 $x$”绝不带单位。② 第二步（`s4`）：写出完整的、已配平的化学方程式（这是后续计算计量数乘积的唯一依据）。③ 第三步（`s1`）：在方程式中已知物和待求物正下方分两行对齐写出理论相对质量（计量数 $\\times M_r$）和实际质量（带单位）及 $x$。④ 第四步（`s2`）：列比例方程解出带单位的结果并作答。正确顺序为 `s3 -> s4 -> s1 -> s2`。',
    pitfall_summary: '卷面扣分最多的两处格式细节：一是开头设“$x\\text{ g}$”，二是在方程式未配平的情况下就急着往下标相对分子质量。',
    core_understanding: '标准解题格式把化学守恒关系（方程式与相对质量行）和实际测量数据（已知质量行）上下垂直对齐，能最大程度杜绝张冠李戴和漏乘系数。',
    extension_tip: '变式追问：如果题目给的是“含杂质 $20\\%$ 的石灰石 $100\\text{ g}$”，能把 $100\\text{ g}$ 直接标在 $\\text{CaCO}_3$ 正下方列比例式吗？（答案：不能，必须先换算成纯碳酸钙质量 $100\\text{ g} \\times 80\\% = 80\\text{ g}$ 再代入）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '方程式计算标准流程：设未知量(s3) -> 写配平方程式(s4) -> 标相对与实际质量(s1) -> 列式求答(s2)',
    },
    verify: V,
  },
  {
    id: 'q.chem.mass-conservation-equations.8',
    topic_id: 'chem.mass-conservation-equations',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请将左侧探究质量守恒定律的四个典型实验情境，与右侧对应的实验现象或科学分析一一配对：',
    left_items: [
      { id: 'l1', label: '在塞有带小气球玻璃导管的密闭锥形瓶中加热铜粉' },
      { id: 'l2', label: '敞口烧杯中碳酸钠粉末与稀盐酸混合反应后天平指针偏转' },
      { id: 'l3', label: '镁条在空气中燃烧后称得白色固体质量比原镁条重' },
      { id: 'l4', label: '铁钉浸入硫酸铜溶液中，敞口烧杯反应前后天平仍保持平衡' },
    ],
    right_options: [
      { id: 'r1', label: '生成的二氧化碳气体逸散到空气中未被称量，验证定律时应改用密闭容器' },
      { id: 'r2', label: '无气体参加或生成，在敞口容器中也能直接测出反应前后总质量相等' },
      { id: 'r3', label: '红色固体变黑，小气球先鼓起后瘪下，既构成密闭体系又缓冲瓶内压强变化' },
      { id: 'r4', label: '说明该化学反应违背了质量守恒定律，反应后原子的总质量减少' },
      { id: 'r5', label: '空气中的氧气作为反应物化合进了氧化镁固体中（若白烟逸散过多也可能偏轻）' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r1' },
      { left_id: 'l3', right_id: 'r5' },
      { left_id: 'l4', right_id: 'r2' },
    ],
    misconception_hint: '判断实验能否在敞口容器中直接验证质量守恒，核心只看一条：反应物和生成物中有没有气体！',
    solving_tip: '写出每个实验背后的反应物与生成物状态，重点追踪是否有氧气被吸进来、是否有二氧化碳跑出去，以及气球在受热冷却中的缓冲作用。',
    explanation:
      '① `l1` 铜粉加热生成黑色氧化铜（$2\\text{Cu} + \\text{O}_2 \\xrightarrow{\\Delta} 2\\text{CuO}$），瓶内气体受热膨胀使气球先鼓起，冷却且氧气消耗后气压减小使气球瘪下，气球起密封与缓冲作用（配 `r3`）。② `l2` 碳酸钠与盐酸生成 $\\text{CO}_2$ 气体逸出导致敞口天平偏转，必须改在密闭容器中验证（配 `r1`，`r4` 声称违背守恒定律为典型错误干扰项）。③ `l3` 镁燃烧结合空气中 $\\text{O}_2$ 生成 $\\text{MgO}$ 使固体增重（配 `r5`）；`l4` $\\text{Fe} + \\text{CuSO}_4 = \\text{FeSO}_4 + \\text{Cu}$ 全程无气体进出，敞口也平衡（配 `r2`）。',
    pitfall_summary: '在密闭锥形瓶加热铜粉实验中，必须等锥形瓶完全冷却到室温、气球瘪下后再放回天平称量，否则鼓起的气球受空气浮力会使读数偏小！',
    core_understanding: '实验验证质量守恒定律的成败关键在于“封闭系统边界”——只要不让任何反应物偷偷进来、也不让任何生成物偷偷溜走，天平必然平衡。',
    extension_tip: '变式追问：铁钉浸入硫酸铜溶液中，除了天平保持平衡外，还能观察到什么明显现象？（答案：铁钉表面覆盖一层紫红色固体，溶液由蓝色逐渐变为浅绿色）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '实验现象核验：铜粉密闭加热(l1-r3)、碳酸钠盐酸逸气(l2-r1)、镁燃合氧增重(l3-r5)、铁与硫酸铜无气敞口平衡(l4-r2)',
    },
    verify: V,
  },
  {
    id: 'q.chem.mass-conservation-equations.9',
    topic_id: 'chem.mass-conservation-equations',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '实验室加热分解 $31.6\\text{ g}$ 高锰酸钾制取氧气（已知相对原子质量：$\\text{O}-16$，$\\text{K}-39$，$\\text{Mn}-55$），某同学求可制得氧气质量的解题过程如下。请找出**最早出错**的一步并选出正确的修正方案：',
    steps: [
      {
        id: 's1',
        label: '第 1 步：解：设完全分解 $31.6\\text{ g}$ 高锰酸钾可制得氧气的质量为 $x$。',
      },
      {
        id: 's2',
        label: '第 2 步：写出配平的化学方程式：$2\\text{KMnO}_4 \\xrightarrow{\\Delta} \\text{K}_2\\text{MnO}_4 + \\text{MnO}_2 + \\text{O}_2\\uparrow$',
      },
      {
        id: 's3',
        label: '第 3 步：算出 $M_r(\\text{KMnO}_4)=158$、$M_r(\\text{O}_2)=32$，在 $2\\text{KMnO}_4$ 下标 $158$ 与 $31.6\\text{ g}$，在 $\\text{O}_2$ 下标 $32$ 与 $x$，列式 $\\frac{158}{32} = \\frac{31.6\\text{ g}}{x}$',
      },
      {
        id: 's4',
        label: '第 4 步：解得 $x = 6.4\\text{ g}$，答：可制得氧气 $6.4\\text{ g}$。',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label: '应将第 3 步比例式改为 $\\frac{2}{1} = \\frac{31.6\\text{ g}}{x}$，直接用化学计量数之比求解',
        misconception: '把微观分子（化学式）计量数之比2:1直接当作宏观物质质量比列式，完全丢掉了相对分子质量',
      },
      {
        key: 'B',
        label: '应在相对分子质量后补上单位“$\\text{g}$”，改为 $\\frac{158\\text{ g}}{32\\text{ g}} = \\frac{31.6\\text{ g}}{x}$',
        misconception: '既没有补乘高锰酸钾前面的化学计量数2，又误给无量纲的相对分子质量加上了宏观单位“g”',
      },
      {
        key: 'C',
        label: '应给高锰酸钾和氧气的相对分子质量同时乘 $2$，改为 $\\frac{316}{64} = \\frac{31.6\\text{ g}}{x}$',
        misconception: '方程式中氧气前面的化学计量数是1而不是2，盲目给氧气也乘2会导致比例依旧翻倍出错',
      },
      {
        key: 'D',
        label: '$2\\text{KMnO}_4$ 正下方的相对质量必须乘化学计量数 $2$（即 $2 \\times 158 = 316$），正确比例式为 $\\frac{316}{32} = \\frac{31.6\\text{ g}}{x}$（解得 $x = 3.2\\text{ g}$）',
      },
    ],
    correct_option: 'D',
    misconception_hint: '方程式配平出来的化学计量数不是摆设！标在化学式正下方第一行的理论质量必须是“化学计量数 × 相对分子质量”！',
    solving_tip: '逐行核对“设（无单位？）$\\rightarrow$ 写（配平、条件、符号？）$\\rightarrow$ 标（$M_r$ 乘前面计量数了吗？）”，一眼锁定漏乘计量数的步骤。',
    explanation:
      '① 逐行排查前两步：第 1 步设未知量 $x$ 未带单位，格式规范；第 2 步方程式 $2\\text{KMnO}_4 \\xrightarrow{\\Delta} \\text{K}_2\\text{MnO}_4 + \\text{MnO}_2 + \\text{O}_2\\uparrow$ 化学式、配平、加热条件与气体符号全部正确。② 定位最早错误步（`s3`）：$\\text{KMnO}_4$ 的相对分子质量为 $39 + 55 + 16 \\times 4 = 158$，但方程式中 $\\text{KMnO}_4$ 前面的化学计量数是 $2$，必须用 $2 \\times 158 = 316$ 与 $\\text{O}_2$ 的 $1 \\times 32 = 32$ 作比，第 3 步漏乘了 $2$。③ 修正求解：列式 $\\frac{316}{32} = \\frac{31.6\\text{ g}}{x}$，解得 $x = 3.2\\text{ g}$，故选 D。',
    pitfall_summary: '写完配平方程式后，养成顺手把化学计量数圈出来的习惯，往正下方抄写相对质量时见圈必乘！',
    core_understanding: '每 $2$ 份高锰酸钾分解才产出 $1$ 份氧气，因此理论质量比必须是 $2 M_r(\\text{KMnO}_4) : 1 M_r(\\text{O}_2) = 316 : 32$。',
    extension_tip: '变式追问：若实验室需要用该方法制取 $1.6\\text{ g}$ 氧气，至少需要加热分解多少克高锰酸钾？（答案：$15.8\\text{ g}$）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '2*Mr(KMnO4)=2*(39+55+64)=316，Mr(O2)=32，31.6*32/316=3.2g，s3漏乘系数2为最早错误步',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'chem-u4b-u5-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
