import type { VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedSliceExpansion } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'confirmed',
  reviewer: 'RootTrace 教研扩充组（逐题确认）',
  date: '2026-12-07',
};

const PROPOSITION_PRACTICE: VerifyMetadata = {
  status: 'unverified',
  notes: '七下 §7.3 自学补题，已由另一模型独立试做；内容组复核前不进入诊断或复测。',
};

export const SLICE_EXPANSION: SeedSliceExpansion = {
  sliceId: 'math-geo',
  topicIds: [
    'geo.angle-measure',
    'geo.area-triangle-quad',
    'geo.comp-supp-angles',
    'geo.parallel-lines',
    'geo.triangle-angles',
    'geo.congruent-triangles',
  ],
  enrichments: {
    // ==================== 1. geo.angle-measure ====================
    'q.geo.angle-measure.1': {
      solving_tip:
        '点 $O$ 在直线上。以 $O$ 为顶点的平角是 $180^\\circ$，从中减去已知角就能求出另一个角。',
      explanation:
        '①从点 $O$ 沿直线往两边看，两条射线方向相反，组成一个平角 $180^\\circ$。\n②从点 $O$ 引出的射线把平角分成两个角。一个角是 $65^\\circ$，另一个角的度数 $= 180^\\circ - 65^\\circ = 115^\\circ$。\n③把 $115^\\circ$ 和 $65^\\circ$ 加起来看看：$65^\\circ + 115^\\circ = 180^\\circ$，正好是一个平角。',
      pitfall_summary:
        '别把平角 $180^\\circ$ 记成直角 $90^\\circ$ 或周角 $360^\\circ$。算 $180 - 65$ 时，个位向十位借了数，十位要减 $1$，否则会算成 $125^\\circ$。',
      core_understanding:
        '把一个平角分成几个角，这几个角加起来还是 $180^\\circ$。初中学的“邻补角互补”说的就是两个角拼成一个平角。',
      extension_tip:
        '家长追问：“如果从直线上点 $O$ 引出两条射线，把平角分成三个角，其中两个角是 $40^\\circ$ 和 $90^\\circ$，第三个角是多少度？”（答：$180^\\circ - 40^\\circ - 90^\\circ = 50^\\circ$。）',
    },
    'q.geo.angle-measure.2': {
      solving_tip:
        '想象把角的两条边都画长一点。顶点处的开口变大了吗？',
      explanation:
        '①从同一点引出的两条射线组成一个角。角的大小看两边张开多少，不看边画得多长。\n②用放大 $3$ 倍的放大镜看，两条边看起来都变成原来的 $3$ 倍长，但开口没变。\n③把图放大复印后再量，角还是 $25^\\circ$，不是 $25^\\circ \\times 3 = 75^\\circ$。所以原说法错了。',
      pitfall_summary:
        '看到“放大 $3$ 倍”，容易跟着把角的度数也乘上这个数，算成 $25^\\circ \\times 3 = 75^\\circ$。图按比例放大，长度和面积会变，角度不变。',
      core_understanding:
        '两条边张开得越大，角就越大。把图按比例放大或缩小，角不变。到八、九年级学的“相似图形对应角相等”也是这个道理。',
      extension_tip:
        '家长追问：“黑板上老师画的直角边长 $30$ 厘米，你作业本上画的直角边长 $3$ 厘米，哪个直角更大？”（答：一样大，都是 $90^\\circ$。）',
    },
    'q.geo.angle-measure.3': {
      solving_tip:
        '把圆形钟面看成一个周角 $360^\\circ$：先算出相邻两个数字（一大格）是多少度，再数一数 $3$ 点整时分针和时针之间隔了几大格。',
      explanation:
        '①钟面一圈是周角 $360^\\circ$。从 $1$ 到 $12$ 这十二个数字把钟面平均分成 $12$ 大格，每格是 $360^\\circ \\div 12 = 30^\\circ$。\n②$3$ 点整，分针指向 $12$，时针指向 $3$。沿较短的一边数，两针相隔 $3$ 大格。\n③两针的夹角是 $30^\\circ \\times 3 = 90^\\circ$，是直角。另一边的角是 $360^\\circ - 90^\\circ = 270^\\circ$，所以选 D。',
      pitfall_summary:
        '如果把一大格记成 $20^\\circ$，就会算成 $20^\\circ \\times 3 = 60^\\circ$，误选 A。别把 $3$ 点整和 $6$ 点整（平角 $180^\\circ$）、$4$ 点整（钝角 $120^\\circ$）弄混。',
      core_understanding:
        '钟面一整圈是周角，每格 $360^\\circ \\div 12 = 30^\\circ$。整点时，沿较短的一边数出格数，再乘 $30^\\circ$ 就是夹角的度数。',
      extension_tip:
        '家长追问：“那钟面上 $9$ 点整和 $6$ 点整时，时针与分针所成的角分别是什么角、多少度？”（答：$9$ 点整隔 $3$ 大格是直角 $90^\\circ$；$6$ 点整成一直线是平角 $180^\\circ$。）',
    },
    'q.geo.angle-measure.4': {
      solving_tip:
        '钝角比直角 $90^\\circ$ 大，又比平角 $180^\\circ$ 小。刚好等于这两个角中的任何一个，都不算钝角。',
      explanation:
        '①钝角要比直角大、比平角小，也就是 $90^\\circ < \\text{钝角} < 180^\\circ$。两头的度数都不算。\n②A 的 $90^\\circ$ 是直角，C 的 $180^\\circ$ 是平角。把“大于”和“小于”看成可以取等号，就会误选这两项。\n③B 的 $135^\\circ$、D 的 $91^\\circ$（比直角大 $1^\\circ$）、E 的 $179^\\circ$（比平角小 $1^\\circ$）都在这个范围内。选 B、D、E。',
      pitfall_summary:
        '$179^\\circ$ 接近平角，$91^\\circ$ 接近直角，但它们都是钝角。刚好等于 $90^\\circ$ 或 $180^\\circ$ 就不是钝角，要看清这 $1^\\circ$ 的差别。',
      core_understanding:
        '把五种常见的角从小到大排一排：锐角（$<90^\\circ$）$<$ 直角（$=90^\\circ$）$<$ 钝角（$90^\\circ \\sim 180^\\circ$ 之间）$<$ 平角（$=180^\\circ$）$<$ 周角（$=360^\\circ$）。',
      extension_tip:
        '家长追问：“把两个锐角拼在一起，拼出来的角一定也是钝角吗？举个例子试试！”（答：不一定！比如 $20^\\circ + 30^\\circ = 50^\\circ$ 还是锐角，$45^\\circ + 45^\\circ = 90^\\circ$ 是直角。）',
    },
    'q.geo.angle-measure.5': {
      solving_tip:
        '围绕点 $O$ 转满一圈是周角 $360^\\circ$，不是半圈的平角 $180^\\circ$。',
      explanation:
        '①从点 $O$ 引出三条射线，把点 $O$ 周围的一整圈分成三个角。三个角合起来是一个周角 $360^\\circ$。\n②两个已知角是 $100^\\circ$ 和 $150^\\circ$，加起来是 $100^\\circ + 150^\\circ = 250^\\circ$。用一整圈的度数减去这个和，第三个角是 $360^\\circ - 250^\\circ = 110^\\circ$。\n③把三个角加起来：$100^\\circ + 150^\\circ + 110^\\circ = 360^\\circ$，正好绕点 $O$ 一圈。',
      pitfall_summary:
        '把周角当成平角，算到 $100^\\circ + 150^\\circ = 250^\\circ > 180^\\circ$ 就没法再减了。还要看清 $360 - 250 = 110$，别减错百位和十位。',
      core_understanding:
        '几个角绕同一点正好拼满一圈，加起来就是周角 $360^\\circ$，相当于 $2$ 个平角或 $4$ 个直角。',
      extension_tip:
        '家长追问：“如果从一点引出四条射线，把一个周角平均分成 $4$ 个相等的角，每个角是多少度、是什么角？”（答：$360^\\circ \\div 4 = 90^\\circ$，每个都是直角。）',
    },

    // ==================== 2. geo.area-triangle-quad ====================
    'q.geo.area-triangle-quad.1': {
      solving_tip:
        '先写出三角形面积公式 $S = \\text{底} \\times \\text{高} \\div 2$。最后的 $\\div 2$ 别漏了。',
      explanation:
        '①底是 $a = 10\\text{ cm}$，这条底边上的高是 $h = 6\\text{ cm}$。它们互相垂直。\n②两个这样的三角形能拼成底为 $10\\text{ cm}$、高为 $6\\text{ cm}$ 的平行四边形，面积是 $10 \\times 6 = 60\\text{ cm}^2$。一个三角形只占一半，面积 $S = 10 \\times 6 \\div 2 = 30\\text{ cm}^2$。\n③单位是平方厘米（$\\text{cm}^2$），选 C。D 的 $60\\text{ cm}^2$ 是忘了除以 $2$ 算出来的。',
      pitfall_summary:
        '算到 $10 \\times 6 = 60$ 就选 D，是把三角形当成了平行四边形，忘了除以 $2$。选 A 则是把底和高相加算成 $16$。',
      core_understanding:
        '两个完全一样的三角形可以拼成平行四边形。所以一个三角形的面积是等底等高的平行四边形面积的一半：$S_{\\triangle} = ah \\div 2$。',
      extension_tip:
        '家长追问：“与这个底 $10\\text{ cm}$、高 $6\\text{ cm}$ 的三角形等底等高的平行四边形，面积是多少？”（答：不用除以 $2$，直接是 $10 \\times 6 = 60\\text{ cm}^2$。）',
    },
    'q.geo.area-triangle-quad.2': {
      solving_tip:
        '求三角形的高或底，先把面积乘 $2$，再除以已知的底或高。',
      explanation:
        '①三角形面积是 $S = \\text{底} \\times \\text{高} \\div 2$。等式两边都乘 $2$，得到 $\\text{底} \\times \\text{高} = 2S = 24 \\times 2 = 48\\text{ cm}^2$。这也是和它等底等高的平行四边形的面积。\n②底长 $8\\text{ cm}$，用刚算出的乘积除以底，得到高 $h = 48 \\div 8 = 6\\text{ cm}$。\n③把底 $8\\text{ cm}$ 和高 $6\\text{ cm}$ 代回去：$8 \\times 6 \\div 2 = 24\\text{ cm}^2$，和题目给的面积一样。',
      pitfall_summary:
        '直接算 $24 \\div 8 = 3\\text{ cm}$，就漏了“面积 $\\times 2$”这一步。把 $3\\text{ cm}$ 代回 $8 \\times 3 \\div 2 = 12 \\neq 24$，看看面积还能不能对上。',
      core_understanding:
        '从 $S = \\frac{1}{2}ah$ 可以倒过来求高或底：$h = \\frac{2S}{a}$、$a = \\frac{2S}{h}$。两种算法都要先把面积加倍。',
      extension_tip:
        '家长追问：“如果一个三角形面积是 $30\\text{ cm}^2$，高是 $5\\text{ cm}$，它对应的底边长多少厘米？”（答：先乘 $2$ 得 $60$，再除以 $5$ 得 $12\\text{ cm}$。）',
    },
    'q.geo.area-triangle-quad.3': {
      solving_tip:
        '两条邻边分别是 $12\\text{ cm}$ 和 $8\\text{ cm}$，高是 $5\\text{ cm}$。先看这条高和哪条边垂直。',
      explanation:
        '①题目说“$12\\text{ cm}$ 这条底边上的高是 $5\\text{ cm}$”。所以 $5\\text{ cm}$ 的高要和 $12\\text{ cm}$ 的底一起用。\n②另一条边 $8\\text{ cm}$ 是斜着的。它和高能围出直角三角形，斜边 $8\\text{ cm} >$ 直角边 $5\\text{ cm}$。这条斜边不是与 $5\\text{ cm}$ 的高对应的底。\n③用底乘高，面积是 $S = \\text{底} \\times \\text{对应的高} = 12 \\times 5 = 60\\text{ cm}^2$。平行四边形的面积不用除以 $2$。',
      pitfall_summary:
        '底和高没配对，就会算成 $8 \\times 5 = 40\\text{ cm}^2$。把两条邻边相乘，会算成 $12 \\times 8 = 96\\text{ cm}^2$。如果套用三角形的公式，还会多除以 $2$，得到 $30\\text{ cm}^2$。',
      core_understanding:
        '平行四边形的面积是底 $\\times$ 这条底边上的高。高要和底垂直，不能随便拿两条邻边相乘。',
      extension_tip:
        '家长追问：“既然这个平行四边形面积算出来是 $60\\text{ cm}^2$，那另一条 $8\\text{ cm}$ 底边上对应的高是多少？”（答：$60 \\div 8 = 7.5\\text{ cm}$。）',
    },
    'q.geo.area-triangle-quad.4': {
      solving_tip:
        '不管是锐角、直角还是钝角三角形，先看底变没变，再看这条底边上的高变没变。',
      explanation:
        '①第一个三角形底 $6\\text{ cm}$、高 $4\\text{ cm}$，面积 $S_1 = 6 \\times 4 \\div 2 = 12\\text{ cm}^2$。第二个三角形底 $6\\text{ cm}$、高 $4\\text{ cm}$，面积 $S_2 = 6 \\times 4 \\div 2 = 12\\text{ cm}^2$。\n②让顶点沿着与底边平行的直线左右移动。三角形的形状和周长可能变，但底和高都没变。\n③算得 $S_1 = S_2 = 12\\text{ cm}^2$。只要等底等高，三角形的面积就相等，所以原说法正确。',
      pitfall_summary:
        '三角形看起来更斜、更长，不代表面积变大了。即使周长变了，只要底和高没变，面积就不变。',
      core_understanding:
        '等底等高的三角形面积相等，求阴影面积时常用这一点。反过来，面积相等的三角形不一定等底等高。',
      extension_tip:
        '家长追问：“反过来说，如果两个三角形面积都是 $12\\text{ cm}^2$，它们的底和高一定也分别是 $6\\text{ cm}$ 和 $4\\text{ cm}$ 吗？”（答：不一定，比如底 $8\\text{ cm}$、高 $3\\text{ cm}$ 面积也是 $12\\text{ cm}^2$。）',
    },
    'q.geo.area-triangle-quad.5': {
      solving_tip:
        '找出夹着直角的两条边。一条作底，另一条就是高，不用最长的斜边。',
      explanation:
        '①最长的边 $10\\text{ cm}$ 正对着直角，所以 $10\\text{ cm}$ 是斜边。剩下的 $6\\text{ cm}$ 和 $8\\text{ cm}$ 夹成 $90^\\circ$ 的直角。\n②这两条直角边互相垂直。用 $6\\text{ cm}$ 作底，$8\\text{ cm}$ 就是高，面积是 $S = 6 \\times 8 \\div 2 = 24\\text{ cm}^2$。\n③斜边 $10\\text{ cm}$ 和 $6\\text{ cm}$、$8\\text{ cm}$ 都不垂直，C（$40\\text{ cm}^2$）和 D（$30\\text{ cm}^2$）都把不垂直的两条边当成底和高。B（$48\\text{ cm}^2$）忘了除以 $2$，所以选 A。',
      pitfall_summary:
        '随便选两条边（如 $10$ 和 $8$，或 $10$ 和 $6$）相乘再除以 $2$，可能选到斜边。要用两条直角边相乘，算完 $6 \\times 8 = 48$ 还得除以 $2$。',
      core_understanding:
        '直角三角形的两条直角边互为底和高，所以 $S = \\frac{1}{2}ab$。换用斜边 $c$ 作底，面积不变，还能算出这条边上的高 $h = ab \\div c$。',
      extension_tip:
        '家长追问：“这个直角三角形面积是 $24\\text{ cm}^2$，如果反过来以斜边 $10\\text{ cm}$ 为底，斜边上的高是多少厘米？”（答：$24 \\times 2 \\div 10 = 4.8\\text{ cm}$。）',
    },

    // ==================== 3. geo.comp-supp-angles ====================
    'q.geo.comp-supp-angles.1': {
      solving_tip:
        '先按题目要求排好顺序。先用 $90^\\circ$ 减去这个角求余角，再用 $180^\\circ$ 减去这个角求补角。',
      explanation:
        '①$\\angle A$ 和它的余角拼成直角 $90^\\circ$。已知 $\\angle A = 35^\\circ$，所以余角 $= 90^\\circ - 35^\\circ = 55^\\circ$。\n②$\\angle A$ 和它的补角拼成平角 $180^\\circ$，所以补角 $= 180^\\circ - 35^\\circ = 145^\\circ$。\n③把它们分别加回去：$55^\\circ + 35^\\circ = 90^\\circ$、$145^\\circ + 35^\\circ = 180^\\circ$。同一个锐角的补角比余角大 $90^\\circ$，这里也有 $145^\\circ - 55^\\circ = 90^\\circ$。按先余角后补角的顺序，选 B。',
      pitfall_summary:
        '一是概念记反，把余角和补角颠倒选了 A；二是退位减法大意，把 $90 - 35$ 错算成 $65$ 选了 C；三是把补角和周角混淆，用 $360^\\circ - 35^\\circ = 325^\\circ$ 选了 D。',
      core_understanding:
        '两角相加是 $90^\\circ$ 就互余，相加是 $180^\\circ$ 就互补，不一定要挨在一起。对任意锐角 $\\alpha$，都有 $(180^\\circ - \\alpha) - (90^\\circ - \\alpha) = 90^\\circ$。',
      extension_tip:
        '家长追问：“如果一个角是 $110^\\circ$ 的钝角，它有补角吗？有余角吗？”（答：有补角，是 $180^\\circ - 110^\\circ = 70^\\circ$；但因为它已经超过 $90^\\circ$，所以在初中范围内没有余角。）',
    },
    'q.geo.comp-supp-angles.2': {
      solving_tip:
        '先设这个角为 $x^\\circ$，写出余角 $(90 - x)$、补角 $(180 - x)$，再看谁是谁的几倍。',
      explanation:
        '①设这个角是 $x^\\circ$。互余的两个角相加是 $90^\\circ$，互补的两个角相加是 $180^\\circ$，所以余角是 $(90 - x)^\\circ$，补角是 $(180 - x)^\\circ$。\n②补角是余角的 $3$ 倍。把表示余角的式子括起来一起乘 $3$，得到 $180 - x = 3(90 - x)$。\n③去括号得 $180 - x = 270 - 3x$，移项合并得 $3x - x = 270 - 180$，也就是 $2x = 90$，解得 $x = 45$。把结果代回去，$45^\\circ$ 的余角是 $90^\\circ - 45^\\circ = 45^\\circ$，补角是 $180^\\circ - 45^\\circ = 135^\\circ$，正好有 $135^\\circ = 3 \\times 45^\\circ$。',
      pitfall_summary:
        '列方程时最容易漏写括号写成 $180 - x = 3 \\times 90 - x$（导致 $-x$ 没乘 $3$），或者去括号时符号出错把 $3(90 - x)$ 展开成 $270 + 3x$。',
      core_understanding:
        '把余角写成 $90-x$，补角写成 $180-x$。再看题目说的是几倍、多几度还是少几度，就能列方程求角。',
      extension_tip:
        '家长追问：“如果改成‘一个角的补角是它的余角的 $4$ 倍’，这个角是多少度？”（答：$180 - x = 4(90 - x)$，解得 $3x = 180$，这个角是 $60^\\circ$。）',
    },
    'q.geo.comp-supp-angles.3': {
      solving_tip:
        '想象一把张开的剪刀。相对的两个角是对顶角，一样大，把它们的和平均分就行。',
      explanation:
        '①两条直线相交，正对着的两个角叫对顶角。它们的两边分别互为反向延长线，两个角相等。\n②这对对顶角的和是 $100^\\circ$。把 $100^\\circ$ 平均分成两份，每个角 $= 100^\\circ \\div 2 = 50^\\circ$。\n③这两个角都是 $50^\\circ$，与它们相邻的两个角都是 $180^\\circ - 50^\\circ = 130^\\circ$。四个角加起来是 $50^\\circ + 130^\\circ + 50^\\circ + 130^\\circ = 360^\\circ$，正好一圈。',
      pitfall_summary:
        '最容易把“一对对顶角”和“一对邻补角”搞混：邻补角之和固定是 $180^\\circ$，对顶角则是相等关系；也别误用 $180^\\circ - 100^\\circ = 80^\\circ$ 去算。',
      core_understanding:
        '两条直线交叉像剪刀。相对的两个角都和同一个角互补，所以对顶角相等。相邻的两个角拼成平角，和为 $180^\\circ$。',
      extension_tip:
        '家长追问：“在这道题同样的相交线里，另外那一对较大的对顶角，每个角是多少度？”（答：相邻角互补，$180^\\circ - 50^\\circ = 130^\\circ$。）',
    },
    'q.geo.comp-supp-angles.4': {
      solving_tip:
        '试着把这五步排好：设未知数 $\\to$ 写出余角和补角 $\\to$ 列方程 $\\to$ 去括号、移项求解 $\\to$ 把结果代回去检查。',
      explanation:
        '①先按 `c1` 设这个角为 $x^\\circ$，再用这个字母表示另外两个角。\n②在 `c2` 中，用 $x$ 表示余角和补角，分别是 $(90 - x)^\\circ$ 和 $(180 - x)^\\circ$。\n③看 `c3`，“补角比余角的 $3$ 倍少 $10^\\circ$”，就是把整个余角乘 $3$ 再减 $10$，所以 $180 - x = 3(90 - x) - 10$。\n④接着做 `c4` $\\to$ `c5`。去括号得 $180 - x = 270 - 3x - 10 = 260 - 3x$，移项合并得 $2x = 80$，解得 $x = 40$。把 $40^\\circ$ 代回去，余角是 $50^\\circ$，补角是 $140^\\circ$，正好有 $3 \\times 50^\\circ - 10^\\circ = 140^\\circ$。所以顺序是 `c1 -> c2 -> c3 -> c4 -> c5`。',
      pitfall_summary:
        '一是顺序颠倒，还没表示余角和补角就跳到列方程；二是把“比余角的 $3$ 倍少 $10^\\circ$”错列成 $+ 10$ 或写成 $3(90 - x - 10)$。',
      core_understanding:
        '遇到角度之间有倍数或相差几度的题，可以这样做：设未知数 $\\to$ 表示其他角 $\\to$ 列方程 $\\to$ 求解 $\\to$ 代回去检查。',
      extension_tip:
        '家长追问：“如果题目改成‘补角比余角的 $3$ 倍多 $10^\\circ$’，方程右边该怎么改？答案变成多少？”（答：右边改成 $3(90 - x) + 10$，解得 $2x = 100$，角是 $50^\\circ$。）',
    },
    'q.geo.comp-supp-angles.5': {
      solving_tip:
        '找出两次出现的 $\\angle 2$。把 $\\angle 1$ 和 $\\angle 3$ 都写成 $90^\\circ - \\angle 2$，看看两角是否相等。',
      explanation:
        '①$\\angle 1$ 与 $\\angle 2$ 互余，所以 $\\angle 1 + \\angle 2 = 90^\\circ$。把 $\\angle 2$ 移到右边，得到 $\\angle 1 = 90^\\circ - \\angle 2$。\n②$\\angle 3$ 也和 $\\angle 2$ 互余，所以 $\\angle 3 + \\angle 2 = 90^\\circ$。同样移项得到 $\\angle 3 = 90^\\circ - \\angle 2$。\n③$\\angle 1$ 和 $\\angle 3$ 都等于 $(90^\\circ - \\angle 2)$，所以 $\\angle 1 = \\angle 3$。例如取 $\\angle 2 = 25^\\circ$，算出来 $\\angle 1$ 和 $\\angle 3$ 都是 $65^\\circ$。这就是“同角的余角相等”，原说法正确。',
      pitfall_summary:
        '不少同学因为没看到图，误以为 $\\angle 1$ 和 $\\angle 3$ 必须挨在一起或者是对顶角才相等；其实只要共同和 $\\angle 2$ 凑 $90^\\circ$，不管位置在哪儿，度数必然相等。',
      core_understanding:
        '同一个角的余角相等，补角也相等。两个角一样大时，它们的余角也一样大，补角也是如此。遇到直角三角形或旋转图形，可以找找这样的角。',
      extension_tip:
        '家长追问：“把题目里的‘互余’全都换成‘互补’：$\\angle 1$ 与 $\\angle 2$ 互补，$\\angle 3$ 与 $\\angle 2$ 也互补，$\\angle 1$ 和 $\\angle 3$ 还相等吗？”（答：依然相等，都等于 $180^\\circ - \\angle 2$，即同角的补角相等！）',
    },

    // ==================== 4. geo.parallel-lines ====================
    'q.geo.parallel-lines.1': {
      solving_tip:
        '先看已知条件 $a \\parallel b$。再看位置，两个角摆成 $\\text{U}$ 形，是同旁内角，要用互补关系。',
      explanation:
        '①已知 $a \\parallel b$，截线是 $c$。这两个角在两条平行线之间，又在截线同一侧，像 $\\text{U}$ 形，是同旁内角。\n②两直线平行，同旁内角互补，也就是两个角加起来等于 $180^\\circ$。\n③一个角是 $70^\\circ$，另一个角 $= 180^\\circ - 70^\\circ = 110^\\circ$。加起来检查：$70^\\circ + 110^\\circ = 180^\\circ$，选 D。',
      pitfall_summary:
        '把同旁内角当成同位角，以为它们相等，会选 A（$70^\\circ$）。把互补 $180^\\circ$ 记成互余 $90^\\circ$，会选 B（$20^\\circ$）。',
      core_understanding:
        '两直线平行时，$\\text{F}$ 形的同位角相等，$\\text{Z}$ 形的内错角相等，$\\text{U}$ 形的同旁内角互补，和为 $180^\\circ$。',
      extension_tip:
        '家长追问：“如果保持 $a \\parallel b$ 不变，把题目里的‘一对同旁内角’改成‘一对内错角’，其中一个角是 $70^\\circ$，另一个角是多少度？”（答：内错角相等，也是 $70^\\circ$。）',
    },
    'q.geo.parallel-lines.2': {
      solving_tip:
        '试着画两条不平行的直线，再用第三条直线去截它们。看看同位角还相等吗？',
      explanation:
        '①$\\angle 1$ 和 $\\angle 2$ 是同位角，只说明它们的位置像 $\\text{F}$ 形。即使两条直线不平行，被第三条直线分别截出两个交点后，也有 $4$ 对同位角。\n②两直线平行，同位角才相等。这里不知道两条直线是否平行，不能直接写 $\\angle 1 = \\angle 2$。\n③试着画一个三角形 $\\triangle ABC$，把一边延长。两条不平行的边被第三边所截，形成的同位角一大一小。所以小刚的推理不成立。',
      pitfall_summary:
        '只记住“同位角相等、内错角相等”，容易漏掉前提。先看看题目有没有说两直线平行，或者能不能先证明它们平行。',
      core_understanding:
        '同位角、内错角、同旁内角都是按位置起的名字。两条被截的直线平行时，才能据此判断角相等或互补。',
      extension_tip:
        '家长追问：“那在没有给出平行的情况下，两条直线相交形成的‘对顶角’还一定相等吗？”（答：对顶角一定相等！对顶角相等只需要两条直线相交，不需要平行线前提。）',
    },
    'q.geo.parallel-lines.3': {
      solving_tip:
        '要判断 $l_1 \\parallel l_2$，得找两个交点上的角。一个角在 $l_1$ 上，另一个在 $l_2$ 上，还要有同一条截线 $l_3$。',
      explanation:
        '①A 是同位角相等（$\\text{F}$ 形），C 是内错角相等（$\\text{Z}$ 形），D 是同旁内角互补（$\\text{U}$ 形）。这三个条件只要有一个成立，就能判断 $l_1$ 和 $l_2$ 平行，即 $l_1 \\parallel l_2$。\n②B 的对顶角只涉及一条直线（比如 $l_1$）和截线 $l_3$。即使把另一条直线 $l_2$ 转个方向，对顶角还是相等，所以不能据此判断 $l_2$ 的方向。\n③能判断 $l_1 \\parallel l_2$ 的是 A、C、D。',
      pitfall_summary:
        'B 说“对顶角相等”，这句话没错。但题目问的是能不能据此判断 $l_1 \\parallel l_2$，只看一个交点还不够。',
      core_understanding:
        '用同一条截线比较两条直线的方向，要看两个交点上的角（$\\text{F}/\\text{Z}/\\text{U}$ 形）。只看一个交点，没法判断另一条直线的方向。',
      extension_tip:
        '家长追问：“如果题目加一条‘同旁内角相等’，能一定判定两直线平行吗？”（答：不能！比如一对同旁内角都是 $60^\\circ$，和是 $120^\\circ \\neq 180^\\circ$，两直线就不平行，除非两个角都是 $90^\\circ$。）',
    },
    'q.geo.parallel-lines.4': {
      solving_tip:
        '两个角分别用 $(3x-20)^\\circ$ 和 $(2x+10)^\\circ$ 表示。先按同位角相等列方程求出 $x$，再把 $x$ 代回去算角度。',
      explanation:
        '①已知 $a \\parallel b$，两直线平行，同位角相等。把表示这两个角的式子用等号连起来，得到 $3x - 20 = 2x + 10$。\n②要求 $x$，把 $2x$ 移到左边变成减，$-20$ 移到右边变成加，得到 $3x - 2x = 10 + 20$，合并后得 $x = 30$。\n③题目问的是角度。把 $x = 30$ 代回去，第一个角是 $(3 \\times 30 - 20)^\\circ = 70^\\circ$，第二个角是 $(2 \\times 30 + 10)^\\circ = 70^\\circ$。两个角一样大，选 B。',
      pitfall_summary:
        '算出 $x = 30$ 就选 A，是把角度和 $x$ 弄混了。选 D 则是误以为同位角互补，列成了 $(3x-20)+(2x+10)=180$。',
      core_understanding:
        '先看两个角是相等还是互补，列方程求出 $x$。再把 $x$ 代回去算角度，检查结果是否大于 $0^\\circ$。',
      extension_tip:
        '家长追问：“如果题干其他都不变，只把‘一对同位角’改成‘一对同旁内角’，方程该怎么列？$x$ 是多少？”（答：同旁内角互补，列 $(3x - 20) + (2x + 10) = 180$，解得 $5x = 190$，$x = 38$。）',
    },
    'q.geo.parallel-lines.5': {
      solving_tip:
        '先算一算 $\\angle 1 + \\angle 2$ 的和是不是 $180^\\circ$。同旁内角不需要相等。',
      explanation:
        '①直线 $a$、$b$ 被直线 $c$ 所截。$\\angle 1$ 与 $\\angle 2$ 在两条被截直线之间，又在截线同侧，像 $\\text{U}$ 形，是同旁内角。\n②这两个角加起来是 $\\angle 1 + \\angle 2 = 75^\\circ + 105^\\circ = 180^\\circ$。这两个角正好拼成一个平角，所以它们互补。\n③同旁内角互补，两直线平行。不必两个角相等，只要它们的和为 $180^\\circ$，就能判断 $a \\parallel b$。原说法正确。',
      pitfall_summary:
        '看到 $75^\\circ \\neq 105^\\circ$，别因为两角不相等就断定两直线不平行。同位角、内错角看是否相等，同旁内角看和是不是 $180^\\circ$。',
      core_understanding:
        '“同旁内角互补 $\\Leftrightarrow$ 两直线平行”可以从两个方向看。已知平行能得两角和为 $180^\\circ$（性质），反过来算出两角和为 $180^\\circ$ 就能证得平行（判定）。',
      extension_tip:
        '家长追问：“如果一对同旁内角分别是 $85^\\circ$ 和 $105^\\circ$，这两条被截直线平行吗？”（答：不平行！因为 $85^\\circ + 105^\\circ = 190^\\circ \\neq 180^\\circ$，不互补。）',
    },

    // ==================== 5. geo.triangle-angles ====================
    'q.geo.triangle-angles.1': {
      solving_tip:
        '要求外角 $\\angle ACD$，先看 $\\angle ACD$ 在顶点 $C$ 处。把和 $C$ 不相邻的两个内角 $\\angle A$、$\\angle B$ 加起来就行。',
      explanation:
        '①把 $BC$ 延长到点 $D$，$\\angle ACD$ 就是 $\\triangle ABC$ 在顶点 $C$ 处的外角。相邻的内角是 $\\angle ACB$，不相邻的两个内角是 $\\angle A$ 和 $\\angle B$。\n②外角等于与它不相邻的两个内角之和，所以 $\\angle ACD = \\angle A + \\angle B = 50^\\circ + 60^\\circ = 110^\\circ$。\n③也可以先算内角 $\\angle ACB = 180^\\circ - 50^\\circ - 60^\\circ = 70^\\circ$，再从平角中减去它，得到外角 $\\angle ACD = 180^\\circ - 70^\\circ = 110^\\circ$。两种算法结果相同，选 A。',
      pitfall_summary:
        '最常见失误是算到内角 $\\angle ACB = 70^\\circ$ 就停手选了 B，看漏题目问的是“外角 $\\angle ACD$”；或者只用 $180^\\circ$ 减了一个角得 $130^\\circ$ 选 C。',
      core_understanding:
        '为什么外角等于两个不相邻内角的和？因为 $\\angle ACB + (\\angle A + \\angle B) = 180^\\circ$，而且 $\\angle ACB + \\angle ACD = 180^\\circ$，两边都减去 $\\angle ACB$，就得到 $\\angle ACD = \\angle A + \\angle B$。',
      extension_tip:
        '家长追问：“三角形的一个外角，一定比与它不相邻的任意一个内角都大吗？”（答：一定！因为外角等于这两个正数内角之和，和一定大于其中任意一个加数。）',
    },
    'q.geo.triangle-angles.2': {
      solving_tip:
        '直角三角形里有一个角是 $90^\\circ$，剩下两个锐角加起来也是 $90^\\circ$。设较小的锐角为 $x^\\circ$，再列方程。',
      explanation:
        '①三角形内角和是 $180^\\circ$。减去一个 $90^\\circ$ 的直角，两个锐角加起来就是 $180^\\circ - 90^\\circ = 90^\\circ$。\n②设较小的锐角为 $x^\\circ$。另一个角比它大 $20^\\circ$，就是 $(x + 20)^\\circ$。两个锐角的和是 $90^\\circ$，所以 $x + (x + 20) = 90$。\n③去括号合并得 $2x + 20 = 90$，移项得 $2x = 70$，解得 $x = 35$。算一算，较小的角是 $35^\\circ$，较大的角是 $35^\\circ + 20^\\circ = 55^\\circ$，相差 $20^\\circ$，三个内角的和是 $35^\\circ + 55^\\circ + 90^\\circ = 180^\\circ$。',
      pitfall_summary:
        '如果忘了减去直角 $90^\\circ$，就会列成 $x + (x + 20) = 180$，算出 $80^\\circ$。还要看清问的是较小的锐角，算到 $(90 + 20) \\div 2 = 55^\\circ$ 得到的是较大的角。',
      core_understanding:
        '直角三角形的两个锐角互余，和是 $90^\\circ$。知道一个锐角，就用 $90^\\circ$ 减去它求另一个。',
      extension_tip:
        '家长追问：“如果一个直角三角形的两个锐角相等，每个锐角是多少度？这是什么三角形？”（答：$90^\\circ \\div 2 = 45^\\circ$，就是三角尺里的等腰直角三角形。）',
    },
    'q.geo.triangle-angles.3': {
      solving_tip:
        '三个内角的比是 $2 : 3 : 4$。把内角和 $= 180^\\circ$ 按这个比分，先求每份是多少度。',
      explanation:
        '①把 $\\triangle ABC$ 的三个内角按 $2 : 3 : 4$ 来分，一共 $2 + 3 + 4 = 9$（份）。这 $9$ 份合起来是内角和 $180^\\circ$，所以每份是 $180^\\circ \\div 9 = 20^\\circ$。\n②最大的角占 $4$ 份，度数是 $20^\\circ \\times 4 = 80^\\circ$。\n③另外两个角是 $20^\\circ \\times 2 = 40^\\circ$ 和 $20^\\circ \\times 3 = 60^\\circ$。把比 $40 : 60 : 80$ 的各项都除以 $20$，得到 $2 : 3 : 4$。三个角的和是 $40^\\circ + 60^\\circ + 80^\\circ = 180^\\circ$，所以最大角是 $80^\\circ$。',
      pitfall_summary:
        '常见失误是只求出每份 $20^\\circ$ 或最小角 $40^\\circ$ 就填上去，看漏“最大的内角”；或者误用周角 $360^\\circ$ 去按比例分配算成 $160^\\circ$。',
      core_understanding:
        '可以按比分配，也可以设每份为 $k^\\circ$，列出 $2k + 3k + 4k = 180$。两种方法用的都是三角形内角和 $180^\\circ$。',
      extension_tip:
        '家长追问：“如果另一个三角形三个内角之比是 $1 : 2 : 3$，它最大的角是多少度？是什么三角形？”（答：共 $6$ 份，每份 $30^\\circ$，最大角 $30^\\circ \\times 3 = 90^\\circ$，是直角三角形！）',
    },
    'q.geo.triangle-angles.4': {
      solving_tip:
        '三个角的度数都是正数。把它们加起来，看看是不是正好等于 $180^\\circ$。',
      explanation:
        '①不管是锐角、直角、钝角三角形，还是等边三角形，每个内角都要大于 $0^\\circ$，三个内角加起来都要等于 $180^\\circ$。\n②把每组的三个角加起来看看。\n• A 组：$50^\\circ + 60^\\circ + 80^\\circ = 190^\\circ > 180^\\circ$（多了 $10^\\circ$，不选）。\n• B 组：$30^\\circ + 60^\\circ + 90^\\circ = 180^\\circ$（能组成直角三角形）。\n• C 组：$120^\\circ + 30^\\circ + 30^\\circ = 180^\\circ$（能组成顶角是钝角的等腰三角形）。\n• D 组：$60^\\circ + 60^\\circ + 60^\\circ = 180^\\circ$（能组成等边三角形）。\n• E 组：$20^\\circ + 70^\\circ + 80^\\circ = 170^\\circ < 180^\\circ$（少了 $10^\\circ$，不选）。\n③能作为同一个三角形三个内角的是 B、C、D。',
      pitfall_summary:
        '一不小心口算失误把 $20 + 70 + 80 = 170$ 看成 $180$，或者误以为三角形里不能有 $120^\\circ$ 的钝角、三个角不能一样大而漏选 C、D。',
      core_understanding:
        '三角形内角和恒为 $180^\\circ$ 与形状大小无关；由此还能推出：一个三角形中最多只能有 $1$ 个直角或 $1$ 个钝角，至少有 $2$ 个锐角。',
      extension_tip:
        '家长追问：“一个三角形里能不能同时有两个直角，或者一个直角加一个钝角？为什么？”（答：不能！因为光这两个角加起来就已经达到或超过 $180^\\circ$ 了，第三个角就没度数了。）',
    },
    'q.geo.triangle-angles.5': {
      solving_tip:
        '已知外角 $\\angle ACD = 120^\\circ$，减去和它不相邻的内角 $\\angle A = 45^\\circ$，就能求出另一个不相邻的内角 $\\angle B$。',
      explanation:
        '①在 $\\triangle ABC$ 中，把 $BC$ 延长到点 $D$。顶点 $C$ 处的外角 $\\angle ACD$ 等于不相邻的两个内角 $\\angle A$ 和 $\\angle B$ 的和，也就是 $\\angle A + \\angle B = \\angle ACD$。\n②要求 $\\angle B$，把 $\\angle ACD = 120^\\circ$ 和 $\\angle A = 45^\\circ$ 代进去，得到 $45^\\circ + \\angle B = 120^\\circ$。移项相减，得 $\\angle B = 120^\\circ - 45^\\circ = 75^\\circ$。\n③还可以看直线 $BCD$ 上的平角。相邻的内角是 $\\angle ACB = 180^\\circ - 120^\\circ = 60^\\circ$，三个内角加起来是 $45^\\circ + 75^\\circ + 60^\\circ = 180^\\circ$，正好是一个平角。',
      pitfall_summary:
        '最容易把外角定理记混成加法算成 $120^\\circ + 45^\\circ = 165^\\circ$，或者误用 $180^\\circ - 120^\\circ = 60^\\circ$（这求出的是相邻内角 $\\angle ACB$，不是题目问的 $\\angle B$）。',
      core_understanding:
        '按外角定理 $\\angle \\text{外} = \\angle \\text{内}_1 + \\angle \\text{内}_2$，求外角要把两个不相邻的内角相加。反过来求其中一个内角，就用减法（$\\angle \\text{内}_2 = \\angle \\text{外} - \\angle \\text{内}_1$）。',
      extension_tip:
        '家长追问：“在这道题里，如果再问 $\\triangle ABC$ 的三个内角中哪个角最大，是哪个角、多少度？”（答：$\\angle A = 45^\\circ$，$\\angle B = 75^\\circ$，$\\angle ACB = 60^\\circ$，最大的是 $\\angle B = 75^\\circ$。）',
    },

    // ==================== 6. geo.congruent-triangles ====================
    'q.geo.congruent-triangles.1': {
      solving_tip:
        '已知 $AB = DE$、$BC = EF$。再找一组相等的边就能用 $\\text{SSS}$，找到相等的夹角就能用 $\\text{SAS}$。如果给的是一边的对角（$\\text{SSA}$），还不能确定全等。',
      explanation:
        '①在 $\\triangle ABC$ 中，$AB$ 和 $BC$ 交于点 $B$，夹角是 $\\angle B$。在 $\\triangle DEF$ 中，$DE$ 和 $EF$ 的夹角是 $\\angle E$。\n②看各项补上了什么条件。\n• 加上 A（$AC = DF$），三组边分别相等，用 $\\text{SSS}$ 能判定全等。\n• 加上 B（$\\angle B = \\angle E$）或 D（$\\angle B = \\angle E = 90^\\circ$），两组边和它们的夹角分别相等，用 $\\text{SAS}$ 能判定全等。\n• 加上 C（$\\angle A = \\angle D$），$\\angle A$ 不是 $AB$ 与 $BC$ 的夹角，而是 $BC$ 的对角。这是两边和其中一边的对角（$\\text{SSA}$）。\n③$\\text{SSA}$ 不能保证只画出一种三角形。以 $B$ 为圆心、$BC$ 为半径画弧，可能与射线 $AC$ 交于两点，得到的角一锐一钝。所以选 C。',
      pitfall_summary:
        '看到两边一角，别急着用 $\\text{SAS}$。先看 $AB$ 和 $BC$ 共有的字母 $B$，夹角是 $\\angle B$，不是 $\\angle A$ 或 $\\angle C$。',
      core_understanding:
        '用两边和夹角判定全等（$\\text{SAS}$），角要夹在这两边中间。如果给的是一边的对角（$\\text{SSA}$），一般不能判定全等。对角是直角时，可以考虑 $\\text{HL}$。',
      extension_tip:
        '不画图，只看线段名 $AC$ 和 $BC$，能说出夹角吗？（答：公共顶点是 $C$，夹角是 $\\angle C$。）',
    },
    'q.geo.congruent-triangles.2': {
      solving_tip:
        '看 $\\triangle ABC \\cong \\triangle DEF$ 中第 $1$、$2$、$3$ 个字母分别对应谁。再找出 $DF$ 对应 $\\triangle ABC$ 里的哪条边。',
      explanation:
        '①看 $\\triangle ABC \\cong \\triangle DEF$ 两边字母的顺序。右边第 $1$ 个字母 $D$ 对应左边第 $1$ 个字母 $A$，第 $3$ 个字母 $F$ 对应第 $3$ 个字母 $C$。所以 $DF$ 对应 $AC$，全等三角形对应边相等，得到 $DF = AC$。\n②要求 $\\triangle ABC$ 的边 $AC$，先看 $\\triangle ABC$ 的周长 $18$。已知 $AB = 5$、$BC = 7$，用周长减去这两条边的长，得 $AC = 18 - 5 - 7 = 6$。\n③所以 $DF = AC = 6$。再检查一下，$\\triangle DEF$ 的三边是 $DE = 5$、$EF = 7$、$DF = 6$，周长 $5 + 7 + 6 = 18$。较短两边之和也大于最长边：$5 + 6 > 7$。',
      pitfall_summary:
        '如果忽略字母顺序，就容易把 $DF$ 当成 $AB = 5$ 或 $BC = 7$。看 $\\cong$ 两边相同位置的字母：$AB \\leftrightarrow DE$，$BC \\leftrightarrow EF$，$AC \\leftrightarrow DF$。',
      core_understanding:
        '全等三角形的对应边相等，对应角相等，周长和面积也相等。对照全等符号两边的字母顺序，不看图也能找出对应的边和角。',
      extension_tip:
        '家长追问：“同样在这道题里，如果问你边 $EF$ 的长度是多少，你会怎么找？”（答：$E$、$F$ 是第 $2$、$3$ 个字母，对应第 $2$、$3$ 个字母 $B$、$C$，所以 $EF = BC = 7$。）',
    },
    'q.geo.congruent-triangles.3': {
      solving_tip:
        '先看能不能用 $\\text{SSS}$、$\\text{SAS}$、$\\text{ASA}$、$\\text{AAS}$。只给角的 $\\text{AAA}$ 和给出一边对角的 $\\text{SSA}$，一般都不能判定全等。',
      explanation:
        '①A 的 $\\text{SSS}$ 给了三边，B 的 $\\text{ASA}$ 给了两角和夹边，都能确定形状和大小。D 的 $\\text{AAS}$ 也行，因为内角和是 $180^\\circ$，两角分别相等，第三个角也相等，就能用 $\\text{ASA}$。\n②C 的 $\\text{AAA}$ 只比较角。老师的大号 $30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ 三角板和文具盒里的小号 $30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ 三角板，三个角分别相等，但大小不同，不能重合。\n③所以选 A、B、D。',
      pitfall_summary:
        '别把三个角分别相等（$\\text{AAA}$）和三条边分别相等（$\\text{SSS}$）混在一起。角只能确定形状，要确定大小，至少还要有 $1$ 组对应边相等。',
      core_understanding:
        '$\\text{AAA}$ 只能保证两个三角形“形状相同”（即九年级的相似三角形），必须至少加入一组对应边相等（$\\text{ASA}$ 或 $\\text{AAS}$），才能把缩放比例固定为 $1:1$ 从而全等。',
      extension_tip:
        '家长追问：“两个等边三角形，三个角全都是 $60^\\circ$，它们一定全等吗？还要补什么条件才全等？”（答：不一定全等，边长可能一个是 $3\\text{ cm}$、一个是 $5\\text{ cm}$；只需补充“边长相等”就全等了。）',
    },
    'q.geo.congruent-triangles.4': {
      solving_tip:
        '区分 $\\text{ASA}$ 和 $\\text{AAS}$ 只需要看“已知的那条边是不是夹在已知的两个角中间”：两个角 $\\angle A$、$\\angle C$ 的夹边是 $AC$，不是 $AB$！',
      explanation:
        '①在 $\\triangle ABC$ 中，$\\angle A$ 和 $\\angle C$ 的夹边是 $AC$。题目给的却是 $AB$，它正对着 $\\angle C$，是 $\\angle C$ 的对边。\n②在 $\\triangle DEF$ 中，$\\angle D$ 对应 $\\angle A$，$\\angle F$ 对应 $\\angle C$。已知边 $DE$ 也正对着 $\\angle F$，所以这组相等的角（$\\angle C = \\angle F$）的对边也相等。\n③两角分别相等，其中一组等角的对边也相等。这就是“角角边（$\\text{AAS}$）”，所以小雪的判定方法正确。',
      pitfall_summary:
        '看到两角一边就写 $\\text{ASA}$，会把 $\\text{AAS}$ 错写成 $\\text{ASA}$。先看这条边是不是夹边。如果是对边，得看它们是不是同一组等角的对边。',
      core_understanding:
        '两角和一条边分别相等时，边夹在两角之间就用 $\\text{ASA}$，边在其中一个角对面就用 $\\text{AAS}$。两种方法都要看准对应位置。',
      extension_tip:
        '家长追问：“如果把题目里的已知边 $AB = DE$ 换成 $AC = DF$，还能全等吗？这时候判定依据的字母该改成什么？”（答：能全等！因为 $AC$ 夹在 $\\angle A$ 和 $\\angle C$ 中间，依据就变成 $\\text{ASA}$ 了。）',
    },
    'q.geo.congruent-triangles.5': {
      solving_tip:
        '题目给了 $AB = AD$、$CB = CD$。再看看对角线 $AC$，它是不是两个三角形的公共边？',
      explanation:
        '①看分出来的两个三角形 $\\triangle ABC$ 和 $\\triangle ADC$。题目给了两组相等的边：$AB = AD$、$CB = CD$。\n②再看四边形 $ABCD$ 的对角线 $AC$。线段 $AC$ 既是 $\\triangle ABC$ 的边，也是 $\\triangle ADC$ 的边。它是公共边，所以 $AC = AC$。\n③现在有 $AB = AD$、$CB = CD$、$AC = AC$，三组边分别相等。不需要知道角度，用“三边分别相等（$\\text{SSS}$）”就能判定全等，选 B。',
      pitfall_summary:
        '只数题目写出来的等式，容易漏掉公共边，误选 D。选 A（把 $\\angle B = \\angle D$ 当成已知条件，用 $\\text{SAS}$）则是把图上看起来相等当成了真的相等。',
      core_understanding:
        '题目没写出来的条件，也能从图里找到。比如两个三角形共用一条边、共用一个角，或者两条直线相交形成相等的对顶角。',
      extension_tip:
        '家长追问：“既然用 $\\text{SSS}$ 证出了 $\\triangle ABC \\cong \\triangle ADC$，那对角线 $AC$ 会平分 $\\angle BAD$ 吗？为什么？”（答：会！因为全等三角形对应角相等，所以 $\\angle BAC = \\angle DAC$，即 $AC$ 平分 $\\angle BAD$。）',
    },
  },

  extraQuestions: [
    // ==================== 1. geo.angle-measure (.6, .7, .8, .9) ====================
    {
      id: 'q.geo.angle-measure.6',
      topic_id: 'geo.angle-measure',
      role: 'practice',
      question_type: 'choice',
      prompt:
        '钟面上 $8$ 点整时，时针指向 $8$、分针指向 $12$。此时时针和分针所成的较小的角是多少度？属于什么角？',
      options: [
        { key: 'A', label: '$120^\\circ$，钝角', math_value: '120' },
        {
          key: 'B',
          label: '$240^\\circ$，钝角',
          math_value: '240',
          misconception: '从另一边数，算出了 8 × 30° = 240°。题目要找较小的角。240° 已经超过平角 180°，也不是钝角',
        },
        {
          key: 'C',
          label: '$150^\\circ$，钝角',
          math_value: '150',
          misconception: '从 8 到 12 只有 4 大格，却多算成了 5 大格。7 点整才是 5 × 30° = 150°',
        },
        {
          key: 'D',
          label: '$80^\\circ$，锐角',
          math_value: '80',
          misconception: '以为钟面上一大格是 10°，又把数字 8 当成了格数，算成 8 × 10° = 80°',
        },
      ],
      correct_option: 'A',
      solving_tip:
        '钟面一圈 $360^\\circ$ 共 $12$ 大格，每大格 $30^\\circ$；遇到超过 $6$ 点的整点求“较小的角”，要顺着 $8 \\to 9 \\to 10 \\to 11 \\to 12$ 走近路数大格！',
      explanation:
        '①钟面一圈是 $360^\\circ$，$12$ 个数字把它平均分成 $12$ 大格。每格是 $360^\\circ \\div 12 = 30^\\circ$。\n②$8$ 点整，分针指向 $12$，时针指向 $8$。顺时针从 $8$ 数到 $12$ 有 $12 - 8 = 4$（大格），反过来数有 $8$ 大格。\n③较小的角 $= 4 \\times 30^\\circ = 120^\\circ$。用一圈减去较大的角也是 $360^\\circ - 8 \\times 30^\\circ = 120^\\circ$。因为 $120^\\circ$ 比直角 $90^\\circ$ 大、比平角 $180^\\circ$ 小，是钝角，所以选 A。',
      pitfall_summary:
        '看到 $8$ 点就算 $8 \\times 30^\\circ = 240^\\circ$，会误选 B。两针之间较小的角不会超过平角 $180^\\circ$。算出的角大于 $180^\\circ$，就用 $360^\\circ$ 减去它。',
      core_understanding:
        '圆周具有对称性，$8$ 点整（离 $12$ 差 $4$ 格）与 $4$ 点整（从 $12$ 走 $4$ 格）两针所成的较小夹角完全对称相等，都是 $4 \\times 30^\\circ = 120^\\circ$。',
      extension_tip:
        '家长追问：“那钟面上 $10$ 点整时，时针和分针所成的较小的角是多少度？和几点整的时候度数一样？”（答：差 $2$ 大格是 $60^\\circ$ 锐角，和 $2$ 点整度数一样！）',
      math_check: { kind: 'rational_eval', expression: '(12 - 8) * (360 / 12)', expected: '120' },
      verify: V,
    },
    {
      id: 'q.geo.angle-measure.7',
      topic_id: 'geo.angle-measure',
      role: 'practice',
      question_type: 'numeric_or_fraction',
      prompt:
        '点 $O$ 在一张长方形纸片的直边 $AB$ 上（$\\angle AOB = 180^\\circ$）。从点 $O$ 出发折出一条折痕 $OC$：把纸片上含射线 $OB$ 的那一部分沿 $OC$ 翻折过来，使射线 $OB$ 落到 $OB\'$ 的位置，且 $OB\'$ 恰好落在 $\\angle AOC$ 的内部。若 $\\angle AOB\' = 40^\\circ$，则 $\\angle COB\'$ 是多少度？',
      unit: '°',
      input_hint: '翻折前后的两个角大小完全相等，它们与余下的 40° 角合起来正好是直边上的平角 180°',
      correct_value: '70',
      solving_tip:
        '把纸折过去，角的大小没变。所以平角 $180^\\circ$ 里，折痕两边的角一样大。',
      explanation:
        '①把射线 $OB$ 沿折痕 $OC$ 折到 $OB\'$，折过去的部分和原来空出来的部分能完全重合。所以折痕两边的角相等，$\\angle BOC = \\angle COB\'$。\n②点 $O$ 在长方形的直边 $AB$ 上。从点 $O$ 出发，四条射线依次是 $OB \\to OC \\to OB\' \\to OA$。三个相邻的角刚好拼成一个平角 $\\angle AOB = 180^\\circ$，所以 $\\angle BOC + \\angle COB\' + \\angle AOB\' = 180^\\circ$。\n③减去剩下的 $40^\\circ$，两个相等的角加起来是 $180^\\circ - 40^\\circ = 140^\\circ$。平均分成两份，每个角是 $\\angle COB\' = 140^\\circ \\div 2 = 70^\\circ$。加起来检查，$70^\\circ + 70^\\circ + 40^\\circ = 180^\\circ$。',
      pitfall_summary:
        '只算 $180^\\circ - 40^\\circ = 140^\\circ$ 就停下来，是忘了虚线标出的角 $\\angle BOC$ 也占一份。两个角一样大，还要除以 $2$。',
      core_understanding:
        '折纸就像照镜子，折痕两边对应的角一样大。直边上的几个角又能拼成平角，所以有 $\\text{未折余角} + 2 \\times \\text{折叠角} = 180^\\circ$。',
      extension_tip:
        '家长追问：“反过来考你：拿一张纸同样沿着直边上一点折起一个角，如果量出折起来的 $\\angle COB\' = 65^\\circ$，那旁边剩下的 $\\angle AOB\'$ 是多少度？”（答：$180^\\circ - 65^\\circ \\times 2 = 50^\\circ$！）',
      math_check: { kind: 'rational_eval', expression: '(180 - 40) / 2', expected: '70' },
      verify: V,
    },
    {
      id: 'q.geo.angle-measure.8',
      topic_id: 'geo.angle-measure',
      role: 'practice',
      question_type: 'multi_choice',
      prompt:
        '用一副标准三角尺（一块三个角为 $30^\\circ$、$60^\\circ$、$90^\\circ$，另一块三个角为 $45^\\circ$、$45^\\circ$、$90^\\circ$），各选一个角顶点重合、一条边靠紧向外拼在一起（不重叠），可以直接拼出下列哪些度数的角？（多选）',
      options: [
        { key: 'A', label: '$75^\\circ$' },
        { key: 'B', label: '$105^\\circ$' },
        {
          key: 'C',
          label: '$115^\\circ$',
          misconception: '算 60° + 45° 时进位算错了，把 105° 算成了 115°。三角尺上的角都是 15° 的整数倍。115° 不能被 15 整除，所以拼不出',
        },
        { key: 'D', label: '$135^\\circ$' },
        {
          key: 'E',
          label: '$165^\\circ$',
          misconception: '以为 165° 是 15° 的倍数就能拼出来。可 90° + 45° + 30° 用了三个角，90° 和 30° 还取自同一块尺。题目只让每块尺各选一个角',
        },
      ],
      correct_options: ['A', 'B', 'D'],
      misconception_hint: '从 {30°, 60°, 90°} 和 {45°, 90°} 里各挑一个角相加。把能拼出的度数都写下来，再看选项。',
      solving_tip:
        '第一块尺上有 $\\{30^\\circ, 60^\\circ, 90^\\circ\\}$，第二块尺上有 $\\{45^\\circ, 90^\\circ\\}$。每块各选一个角相加，写下 6 个结果再比较。',
      explanation:
        '①每块三角尺各选一个角相加。第一块有 $30^\\circ$、$60^\\circ$、$90^\\circ$，第二块有 $45^\\circ$、$90^\\circ$。\n• 选第一块的 $30^\\circ$，可以拼出 $30^\\circ + 45^\\circ = 75^\\circ$，$30^\\circ + 90^\\circ = 120^\\circ$。\n• 选第一块的 $60^\\circ$，可以拼出 $60^\\circ + 45^\\circ = 105^\\circ$，$60^\\circ + 90^\\circ = 150^\\circ$。\n• 选第一块的 $90^\\circ$，可以拼出 $90^\\circ + 45^\\circ = 135^\\circ$，$90^\\circ + 90^\\circ = 180^\\circ$。\n②A（$75^\\circ$）、B（$105^\\circ$）、D（$135^\\circ$）都在上面六个结果里。C（$115^\\circ$）不能被 $15$ 整除，拼不出。E（$165^\\circ$）虽然是 $15^\\circ$ 的倍数，但不在这六个结果里。用 $90^\\circ + 45^\\circ + 30^\\circ$ 要拼三个角，而且 $90^\\circ$ 和 $30^\\circ$ 来自同一块尺，不符合要求。\n③所以选 A、B、D。',
      pitfall_summary:
        '一是只用“是不是 $15^\\circ$ 的倍数”来筛选，误选 $165^\\circ$（E）——它要同时用到同一块尺上的 $90^\\circ$ 和 $30^\\circ$，不符合拼法要求；二是口算 $60 + 45$ 时误算成 $115^\\circ$ 错选 C。',
      core_understanding:
        '三角尺上的角都是 $15^\\circ$ 的倍数。把角相加或重叠后相减（如 $45^\\circ - 30^\\circ = 15^\\circ$），结果还是 $15^\\circ$ 的整数倍。但不是所有 $15^\\circ$ 的倍数都能按要求拼出，还要逐个试。',
      extension_tip:
        '家长追问：“如果允许把两块三角尺叠在一起‘大角减掉小角’，能不能画出 $15^\\circ$ 的小锐角？怎么叠？”（答：能！用 $45^\\circ - 30^\\circ = 15^\\circ$，或者 $60^\\circ - 45^\\circ = 15^\\circ$。）',
      math_check: {
        kind: 'rule_verified',
        rule_note:
          'Pairwise sums from {30°, 60°, 90°} × {45°, 90°} are {75°, 105°, 120°, 135°, 150°, 180°}; thus 75° (A), 105° (B), 135° (D) are constructible while 115° (not a multiple of 15°) and 165° (would need 90° + 45° + 30°, two angles from the same set square) are not.',
      },
      verify: V,
    },
    {
      id: 'q.geo.angle-measure.9',
      topic_id: 'geo.angle-measure',
      role: 'practice',
      question_type: 'match_pairs',
      prompt:
        '请分别计算下列四个几何操作或钟面情境中所成角的度数并判断角的类别，将左侧情境与右侧对应的结果进行配对：',
      left_items: [
        { id: 'l1', label: '钟面上 $5$ 点整时，时针与分针所成的较小夹角' },
        { id: 'l2', label: '把一副三角尺的 $60^\\circ$ 角与 $45^\\circ$ 角同侧叠放（顶点与一条边重合），多出来的差角' },
        { id: 'l3', label: '从一个平角里剪去一个直角后，余下的那个角' },
        { id: 'l4', label: '把一张圆形纸片经过圆心连续对折 $3$ 次，折出的最小角' },
      ],
      right_options: [
        { id: 'r1', label: '$90^\\circ$（直角）' },
        { id: 'r2', label: '$45^\\circ$（锐角）' },
        { id: 'r3', label: '$150^\\circ$（钝角）' },
        { id: 'r4', label: '$60^\\circ$（锐角）' },
        { id: 'r5', label: '$15^\\circ$（锐角）' },
      ],
      correct_pairs: [
        { left_id: 'l1', right_id: 'r3' },
        { left_id: 'l2', right_id: 'r5' },
        { left_id: 'l3', right_id: 'r1' },
        { left_id: 'l4', right_id: 'r2' },
      ],
      misconception_hint: '圆形纸片连续对折 3 次，每次都把份数变成原来的两倍（2 → 4 → 8 份）。所以要除以 8，不是除以 6。',
      solving_tip:
        '钟面每大格是 $30^\\circ$，三角尺同侧叠放要相减。平角是 $180^\\circ$，圆形纸片一圈是 $360^\\circ$，每对折一次，份数就翻一倍。',
      explanation:
        '①`l1` 问 $5$ 点整的夹角。钟面一圈 $360^\\circ$，共 $12$ 大格，每格 $30^\\circ$。$5$ 点整，分针指 $12$、时针指 $5$，较短的一边隔 $5$ 大格，夹角是 $= 5 \\times 30^\\circ = 150^\\circ$。它大于 $90^\\circ$、小于 $180^\\circ$，是钝角，配 `r3`。\n②`l2` 中，$60^\\circ$ 和 $45^\\circ$ 这两个角顶点重合，一条边也重合。它们叠在同一侧，不重叠的部分就是两角之差 $60^\\circ - 45^\\circ = 15^\\circ$，是锐角，配 `r5`。\n③`l3` 中，$1$ 个平角是 $180^\\circ$，$1$ 个直角是 $90^\\circ$。相减得到 $180^\\circ - 90^\\circ = 90^\\circ$，还是直角，配 `r1`。\n④`l4` 要把圆纸片连续对折 $3$ 次。一圈是 $360^\\circ$，对折 $1$ 次分成 $2$ 份（$180^\\circ$），对折 $2$ 次分成 $4$ 份（$90^\\circ$）。对折 $3$ 次分成 $2 \\times 2 \\times 2 = 8$ 份，最小角是 $= 360^\\circ \\div 8 = 45^\\circ$，是锐角，配 `r2`。`r4` 的 $60^\\circ$ 是误算成 $360^\\circ \\div 6$ 得到的。',
      pitfall_summary:
        '`l4` 连续对折 $3$ 次，误以为分成 $3 \\times 2 = 6$ 份，就会算成 $360^\\circ \\div 6 = 60^\\circ$，选 `r4`。其实每对折一次，份数都要乘 $2$，最后有 $2 \\to 4 \\to 8$ 份。`l2` 同侧叠放要相减，不能加成 $105^\\circ$。',
      core_understanding:
        '算钟面、拼三角尺、折圆纸片时，可以先找熟悉的角。直角是 $90^\\circ$，平角是 $180^\\circ$，周角是 $360^\\circ$。',
      extension_tip:
        '家长追问：“如果把圆形纸片经过圆心只连续对折 $2$ 次，折出来的是多少度的什么角？对折 $4$ 次呢？”（答：对折 $2$ 次分成 $4$ 份，是 $360^\\circ \\div 4 = 90^\\circ$ 直角；对折 $4$ 次分成 $16$ 份，是 $45^\\circ \\div 2 = 22.5^\\circ$ 锐角。）',
      math_check: {
        kind: 'rule_verified',
        rule_note:
          'l1: 5*(360/12)=150° obtuse -> r3; l2: 60°-45°=15° acute -> r5; l3: 180°-90°=90° right -> r1; l4: 360°/(2^3)=45° acute -> r2; distractor r4 (60°) traps 360°/6.',
      },
      verify: V,
    },

    // ==================== 2. geo.area-triangle-quad (.6, .7, .8, .9) ====================
    {
      id: 'q.geo.area-triangle-quad.6',
      topic_id: 'geo.area-triangle-quad',
      role: 'practice',
      question_type: 'multi_choice',
      prompt:
        '用四根硬木条钉成一个长 $12\\text{ cm}$、宽 $8\\text{ cm}$ 的长方形木框。捏住一组对角将它拉斜成一个平行四边形后，测得 $12\\text{ cm}$ 这条底边上的高变成了 $6\\text{ cm}$。与原来的长方形相比，下列说法正确的有哪些？（多选）',
      options: [
        { key: 'A', label: '木框的周长保持 $40\\text{ cm}$ 不变' },
        {
          key: 'B',
          label: '木框围成的面积保持 $96\\text{ cm}^2$ 不变',
          misconception: '以为拉木框和剪拼纸片一样，面积不会变。拉斜后底还是 12 cm，高却从 8 cm 变成了 6 cm，面积就变小了',
        },
        { key: 'C', label: '木框围成的面积减少了 $24\\text{ cm}^2$' },
        { key: 'D', label: '四条木条本身的长度都没变，但平行四边形的高比原来的宽 $8\\text{ cm}$ 更短' },
      ],
      correct_options: ['A', 'C', 'D'],
      misconception_hint: '拉木框和剪拼纸片不一样。拉斜木框，四条边都没变长或变短，所以周长不变。可是高变小了，面积也就变小了。',
      solving_tip:
        '剪开纸片再拼，面积不变，周长可能变。拉斜木框时，四根木条没变长也没变短，周长不变，高却变短了。',
      explanation:
        '①拉动木框，木条没有弯曲，也没变长或变短。仍然是两根 $12\\text{ cm}$ 和两根 $8\\text{ cm}$，周长还是 $(12 + 8) \\times 2 = 40\\text{ cm}$，所以 A 对。\n②原来宽 $8\\text{ cm}$ 与长 $12\\text{ cm}$ 垂直，面积是 $12 \\times 8 = 96\\text{ cm}^2$。拉斜后，$8\\text{ cm}$ 的木条倾斜了。因为垂线段最短，底 $12\\text{ cm}$ 上的高缩短到 $6\\text{ cm}$，面积变成 $12 \\times 6 = 72\\text{ cm}^2$。所以 D 对，B 错。\n③原面积减去新面积，$96 - 72 = 24\\text{ cm}^2$，面积减少了 $24\\text{ cm}^2$，所以 C 对。选 A、C、D。',
      pitfall_summary:
        '把平行四边形沿高剪开再拼成长方形，面积不变。选 B 是把拉木框当成了剪纸拼图。拉斜木框，周长没变，面积却变小了。',
      core_understanding:
        '拉斜木框，四边长度不变 $\\Rightarrow$ 周长不变。因为垂线段最短，高 $h < \\text{原宽}$ $\\Rightarrow$ 面积变小。快压平时，高接近 $0$，面积也接近 $0$。',
      extension_tip:
        '家长追问：“如果反过来，把一个歪斜的平行四边形木框慢慢扶正变回长方形，它的周长和面积分别怎么变？”（答：周长依然不变，高变高了，所以面积变大！）',
      math_check: {
        kind: 'rule_verified',
        rule_note:
          'Perimeter stays 2*(12+8) = 40 cm (A, D true); original area = 12*8 = 96 cm², new area = 12*6 = 72 cm², decrease = 96 - 72 = 24 cm² (C true, B false).',
      },
      verify: V,
    },
    {
      id: 'q.geo.area-triangle-quad.7',
      topic_id: 'geo.area-triangle-quad',
      role: 'practice',
      question_type: 'numeric_or_fraction',
      prompt:
        '一个平行四边形相邻的两条边分别长 $15\\text{ cm}$ 和 $10\\text{ cm}$。已知 $15\\text{ cm}$ 这条底边上的高是 $6\\text{ cm}$，那么 $10\\text{ cm}$ 这条底边上的高是多少厘米？',
      unit: 'cm',
      input_hint: '同一个平行四边形不管选哪条边作底，算出的总面积都不变：先算出面积，再除以另一条底 10 cm',
      correct_value: '9',
      solving_tip:
        '换一条边作底，面积不变，所以 $S = \\text{底}_1 \\times \\text{高}_1 = \\text{底}_2 \\times \\text{高}_2$。先用 $15$ 和 $6$ 算出面积，再除以 $10$。',
      explanation:
        '①用 $15\\text{ cm}$ 作底，高是 $6\\text{ cm}$，所以面积是 $S = 15 \\times 6 = 90\\text{ cm}^2$。\n②换成邻边 $10\\text{ cm}$ 作底，面积还是 $90\\text{ cm}^2$。所以 $10\\text{ cm}$ 这条底边上的高是 $h_2 = 90 \\div 10 = 9\\text{ cm}$。\n③检查一下，$15 \\times 6 = 90$，$10 \\times 9 = 90$，底越长，对应的高越短。高 $9\\text{ cm}$ 比斜边 $15\\text{ cm}$ 短，高 $6\\text{ cm}$ 也比斜边 $10\\text{ cm}$ 短，都符合“垂线段最短”。',
      pitfall_summary:
        '直接算 $10 \\times 6 \\div 15 = 4\\text{ cm}$，是忘了 $6\\text{ cm}$ 是 $15\\text{ cm}$ 上的高。先算 $15 \\times 6 \\div 2 = 45\\text{ cm}^2$ 再算 $45 \\div 10 = 4.5\\text{ cm}$，则是套了三角形的公式。平行四边形的面积不用除以 $2$。',
      core_understanding:
        '换底前后的面积相等（$a_1 h_1 = a_2 h_2$），这种方法叫等积法。面积不变时，底和高成反比，底越长，高越短。以后求直角三角形斜边上的高，也可以这样算。',
      extension_tip:
        '家长追问：“观察一下这两组底和高：长底 $15\\text{ cm}$ 配的高是 $6\\text{ cm}$，短底 $10\\text{ cm}$ 配的高是 $9\\text{ cm}$，为什么底越短，对应的高反而越长？”（答：因为乘积即面积固定是 $90\\text{ cm}^2$，底变小，高就必须变大！）',
      math_check: { kind: 'rational_eval', expression: '15 * 6 / 10', expected: '9' },
      verify: V,
    },
    {
      id: 'q.geo.area-triangle-quad.8',
      topic_id: 'geo.area-triangle-quad',
      role: 'practice',
      question_type: 'choice',
      prompt:
        '在平行四边形 $ABCD$ 中，底边 $BC$ 长 $14\\text{ cm}$，$BC$ 边上的高是 $8\\text{ cm}$。点 $E$ 是对边 $AD$（线段 $AD$）上的任意一点，连接 $EB$、$EC$，把 $\\triangle EBC$ 涂成阴影。那么平行四边形内除阴影部分外的空白面积一共是多少？',
      options: [
        {
          key: 'A',
          label: '$112\\text{ cm}^2$',
          math_value: '112',
          misconception: '14 × 8 = 112 cm² 是整个平行四边形的总面积，还没有减去阴影三角形的面积',
        },
        {
          key: 'B',
          label: '$28\\text{ cm}^2$',
          math_value: '28',
          misconception: '算出阴影面积 56 cm² 后，又多除了一次 2。题目问的是左右两块空白合起来的面积',
        },
        {
          key: 'C',
          label: '$44\\text{ cm}^2$',
          math_value: '44',
          misconception: '把底和高当成长方形的长和宽，用 (14 + 8) × 2 = 44 算了周长。算平行四边形的面积要用底乘高',
        },
        { key: 'D', label: '$56\\text{ cm}^2$', math_value: '56' },
      ],
      correct_option: 'D',
      solving_tip:
        '不用分别求左右两块空白的面积。先看阴影 $\\triangle EBC$，它和平行四边形共用底边 $BC$，顶点 $E$ 在对边 $AD$ 上，底和高都相同。',
      explanation:
        '①平行四边形的底是 $BC = 14\\text{ cm}$，$BC$ 边上的高是 $8\\text{ cm}$，所以 $S_{\\text{平行四边形}} = 14 \\times 8 = 112\\text{ cm}^2$。\n②再看阴影部分 $\\triangle EBC$。$\\triangle EBC$ 的底是 $BC = 14\\text{ cm}$，点 $E$ 在对边 $AD$ 上。平行线 $AD$ 和 $BC$ 之间的距离处处相等，所以 $\\triangle EBC$ 在 $BC$ 边上的高也是 $8\\text{ cm}$。算得 $S_{\\triangle EBC} = 14 \\times 8 \\div 2 = 56\\text{ cm}^2$，正好占一半。\n③空白部分就是另一半，总面积 $= 112 - 56 = 56\\text{ cm}^2$，选 D。',
      pitfall_summary:
        '不知道点 $E$ 把 $AD$ 分成哪两段也能算。因为 $S_{\\text{左}}+S_{\\text{右}} = \\frac{1}{2}AE\\cdot h + \\frac{1}{2}ED\\cdot h = \\frac{1}{2}(AE+ED)h = \\frac{1}{2}AD\\cdot h = 56\\text{ cm}^2$，所以不用知道 $E$ 的具体位置。',
      core_understanding:
        '用平行四边形或长方形的一整条边作底，顶点在对边上移动，三角形的高不变。它的面积总是整个图形的一半，剩下的空白也占一半。',
      extension_tip:
        '家长追问：“如果把点 $E$ 从对边 $AD$ 的正中间滑到靠近点 $A$ 的地方，中间阴影三角形的面积和旁边两块空白面积的总和会变吗？”（答：都不会变！依然各是 $56\\text{ cm}^2$。）',
      math_check: { kind: 'rational_eval', expression: '14 * 8 - (14 * 8 / 2)', expected: '56' },
      verify: V,
    },
    {
      id: 'q.geo.area-triangle-quad.9',
      topic_id: 'geo.area-triangle-quad',
      role: 'practice',
      question_type: 'error_spot',
      prompt:
        '【分步找错】社区广场有一块组合绿地，由左侧一个平行四边形草坪和右侧一个直角三角形花圃无重叠拼接而成：平行四边形草坪相邻两条边分别长 $14\\text{ m}$ 和 $10\\text{ m}$，其中垂直于 $14\\text{ m}$ 底边的高是 $8\\text{ m}$；直角三角形花圃的三条边分别长 $9\\text{ m}$、$12\\text{ m}$ 和 $15\\text{ m}$（最长的 $15\\text{ m}$ 边与直角相对）。小琳计算组合绿地总面积的四步过程如下，请找出最早出错的一步并选出正确改法：',
      steps: [
        {
          id: 's1',
          label: '第一步（求平行四边形草坪面积）：高 $8\\text{ m}$ 垂直于 $14\\text{ m}$ 底边，排除不垂直的邻边 $10\\text{ m}$，得 $S_1 = 14 \\times 8 = 112\\text{ (m}^2\\text{)}$',
        },
        {
          id: 's2',
          label: '第二步（识别直角三角形花圃的底和高）：最长边 $15\\text{ m}$ 与直角相对，因此夹成直角的两条互相垂直的边分别是 $9\\text{ m}$ 和 $12\\text{ m}$',
        },
        {
          id: 's3',
          label: '第三步（求直角三角形花圃面积）：将两条互相垂直的直角边直接相乘，得 $S_2 = 9 \\times 12 = 108\\text{ (m}^2\\text{)}$',
        },
        {
          id: 's4',
          label: '第四步（求和算组合绿地总面积）：总面积 $S = S_1 + S_2 = 112 + 108 = 220\\text{ (m}^2\\text{)}$',
        },
      ],
      error_step_id: 's3',
      correction_options: [
        {
          key: 'A',
          label: '应改用斜边与直角边列式：$S_2 = 15 \\times 12 \\div 2 = 90\\text{ (m}^2\\text{)}$，总面积为 $202\\text{ m}^2$',
          math_value: '202',
          misconception: '虽然补上了除以 2，却错拿斜边 15 m 与直角边 12 m 相乘，这两条边并不互相垂直',
        },
        {
          key: 'B',
          label: '三角形面积必须除以 $2$，应改为 $S_2 = 9 \\times 12 \\div 2 = 54\\text{ (m}^2\\text{)}$，总面积改为 $112 + 54 = 166\\text{ (m}^2\\text{)}$',
          math_value: '166',
        },
        {
          key: 'C',
          label: '应改用斜边配短直角边列式：$S_2 = 15 \\times 9 \\div 2 = 67.5\\text{ (m}^2\\text{)}$，总面积为 $179.5\\text{ m}^2$',
          math_value: '179.5',
          misconception: '把斜边 15 m 当成了 9 m 这条底边上的高。它们不垂直，不能这样配',
        },
        {
          key: 'D',
          label: '草坪和花圃都要除以 $2$，还应将第一步改为 $S_1 = 14 \\times 8 \\div 2 = 56\\text{ (m}^2\\text{)}$，总面积为 $110\\text{ m}^2$',
          math_value: '110',
          misconception: '以为平行四边形也要像三角形一样除以 2。平行四边形的面积是 S = ah，底乘高就够了',
        },
      ],
      correct_option: 'B',
      misconception_hint: '把图形分开看。每一块的底和高都互相垂直吗？算三角形面积时除以 2 了吗？',
      solving_tip:
        '检查“平行四边形 $+$ 三角形”的面积时，先看底和高是否垂直。再看公式，平行四边形不用除以 $2$，三角形要除以 $2$。',
      explanation:
        '①`s1` 中，高 $8\\text{ m}$ 垂直于底 $14\\text{ m}$，而不是斜边 $10\\text{ m}$。算得 $S_1 = ah = 14 \\times 8 = 112\\text{ (m}^2\\text{)}$，这一步对。\n②`s2` 中，直角对面的 $15\\text{ m}$ 是斜边，$9\\text{ m}$ 和 $12\\text{ m}$ 互相垂直，能作底和高。这一步也对。\n③小琳从 `s3` 开始出错。直接写 $9 \\times 12 = 108\\text{ (m}^2\\text{)}$，就漏了公式 $S = ah \\div 2$ 中的 $\\div 2$，算成了长 $12\\text{ m}$、宽 $9\\text{ m}$ 的长方形面积。三角形面积应为 $S_2 = 9 \\times 12 \\div 2 = 54\\text{ (m}^2\\text{)}$，所以第四步的总面积应为 $112 + 54 = 166\\text{ (m}^2\\text{)}$，选 B。',
      pitfall_summary:
        '刚算完平行四边形，不用除以 $2$。接着算三角形时，容易忘了 $\\div 2$。也别两个图形都除以 $2$，那样就会误选 D。',
      core_understanding:
        '把组合图形分开看。每块都先找互相垂直的底和高，再看该用 $S_{\\text{平行四边形}} = ah$ 还是 $S_{\\triangle} = ah \\div 2$。',
      extension_tip:
        '家长追问：“在这块直角三角形花圃（面积 $54\\text{ m}^2$）里，如果园艺师想从直角顶点向最长的 $15\\text{ m}$ 斜边修一条垂直小路，这条小路长多少米？”（答：由三角形面积先乘 $2$ 再除以斜边，$54 \\times 2 \\div 15 = 108 \\div 15 = 7.2\\text{ m}$！）',
      math_check: { kind: 'rational_eval', expression: '14 * 8 + (9 * 12 / 2)', expected: '166' },
      verify: V,
    },

    // ==================== 3. geo.comp-supp-angles (.6, .7, .8, .9) ====================
    {
      id: 'q.geo.comp-supp-angles.6',
      topic_id: 'geo.comp-supp-angles',
      role: 'practice',
      question_type: 'numeric_or_fraction',
      prompt: '已知一个锐角的余角与这个锐角的补角之和等于 $160^\\circ$，求这个锐角的度数。',
      unit: '°',
      input_hint: '设这个锐角为 x°，分别用 (90 - x)° 和 (180 - x)° 表示它的余角和补角，再相加等于 160 列方程',
      correct_value: '55',
      solving_tip:
        '设锐角为 $x^\\circ$，余角是 $(90 - x)$，补角是 $(180 - x)$。把这两个式子加起来，让和等于 $160^\\circ$。',
      explanation:
        '①设这个锐角为 $x^\\circ$，其中 $0 < x < 90$。按互余和互补的定义，余角是 $(90 - x)^\\circ$，补角是 $(180 - x)^\\circ$。\n②题目说余角和补角的和是 $160^\\circ$。把两个式子加起来，得到 $(90 - x) + (180 - x) = 160$。\n③去掉括号，常数项合并成 $90 + 180 = 270$，含未知数的项合并成 $-x - x = -2x$，得到 $270 - 2x = 160$。移项得 $2x = 270 - 160 = 110$，解得 $x = 55$。代回去看，$55^\\circ$ 是锐角，余角是 $90^\\circ - 55^\\circ = 35^\\circ$，补角是 $180^\\circ - 55^\\circ = 125^\\circ$，相加得 $35^\\circ + 125^\\circ = 160^\\circ$，符合题意。',
      pitfall_summary:
        '一是合并 $(90 - x) + (180 - x)$ 时把 $-x - x$ 错当成相互抵消得 $0$（应该是 $-2x$）；二是移项时把 $270 - 2x = 160$ 错写成 $2x = 160 + 270$，解出 $x = 215$ 这种连锐角都不是的结果——解完一定要回头检查 $x$ 是否在 $0 \\sim 90$ 之间。',
      core_understanding:
        '不管题目问余角和补角的和、差还是倍数，先写出余角 $= 90 - x$、补角 $= 180 - x$，再按题意列一元一次方程。',
      extension_tip:
        '家长追问：“不用重新设 $x$，你能直接说出同一个锐角的‘补角减去余角’一定等于多少度吗？”（答：$(180 - x) - (90 - x) = 90^\\circ$，不管这个锐角是几度，它的补角永远比余角大 $90^\\circ$！）',
      math_check: { kind: 'linear_root', lhs: '(90 - x) + (180 - x)', rhs: '160', root: '55' },
      verify: V,
    },
    {
      id: 'q.geo.comp-supp-angles.7',
      topic_id: 'geo.comp-supp-angles',
      role: 'practice',
      question_type: 'choice',
      prompt:
        '直线 $AB$ 与直线 $CD$ 相交于点 $O$，$\\angle AOC = 52^\\circ$。过点 $O$ 在 $\\angle BOC$ 的内部引射线 $OE$，使 $OE \\perp AB$（即 $\\angle BOE = 90^\\circ$）。则 $\\angle COE$ 的度数是多少？',
      options: [
        {
          key: 'A',
          label: '$52^\\circ$',
          math_value: '52',
          misconception: '误把 ∠COE 当成了 ∠AOC 的对顶角；其实 ∠AOC 的对顶角是 ∠BOD = 52°，而不是 ∠COE',
        },
        { key: 'B', label: '$38^\\circ$', math_value: '38' },
        {
          key: 'C',
          label: '$48^\\circ$',
          math_value: '48',
          misconception: '算式 90° - 52° 列对了，但退位减法出错，十位忘了退 1 误算成 48°',
        },
        {
          key: 'D',
          label: '$128^\\circ$',
          math_value: '128',
          misconception: '只求出了邻补角 ∠BOC = 180° - 52° = 128°，漏掉了再减去直角 ∠BOE = 90° 这一步',
        },
      ],
      correct_option: 'B',
      solving_tip:
        '看到相交线加垂线“$OE \\perp AB$”，立刻在直线 $AB$ 同侧抓平角 $180^\\circ$ 或直角 $90^\\circ$：$\\angle AOC$、$\\angle COE$、$\\angle BOE$ 三个角在直线 $AB$ 同侧一字排开拼成 $180^\\circ$！',
      explanation:
        '①先求 $\\angle BOC$。点 $O$ 在直线 $AB$ 上，射线 $OC$ 把平角 $\\angle AOB$ 分成 $\\angle AOC$ 和 $\\angle BOC$。已知 $\\angle AOC = 52^\\circ$，所以 $\\angle BOC = 180^\\circ - 52^\\circ = 128^\\circ$。\n②再求 $\\angle COE$。射线 $OE$ 在 $\\angle BOC$ 内部，因为 $OE \\perp AB$，所以 $\\angle BOE = 90^\\circ$。减去这个直角，剩下 $\\angle COE = \\angle BOC - \\angle BOE = 128^\\circ - 90^\\circ = 38^\\circ$。\n③还可以看左边。因为 $OE \\perp AB$，所以 $\\angle AOE$ 也是 $90^\\circ$。射线 $OC$ 在 $\\angle AOE$ 内部，$\\angle AOC$ 与 $\\angle COE$ 互余，算得 $90^\\circ - 52^\\circ = 38^\\circ$。两种方法结果相同，选 B。',
      pitfall_summary:
        '不画图容易把对顶角 $\\angle BOD = 52^\\circ$ 当成 $\\angle COE$，误选 A。口算 $90 - 52$ 时要注意退位，别写成 $52 + 48 = 100 \\neq 90$，应是 $38$。',
      core_understanding:
        '直线上一点引垂线时，垂线两侧各形成一个 $90^\\circ$ 直角；直线上除了这个 $90^\\circ$ 以外的另外两个同侧相邻角，度数之和必然等于 $180^\\circ - 90^\\circ = 90^\\circ$（自动互余）。',
      extension_tip:
        '家长追问：“在这道题同样的图里，你能顺手算出 $\\angle DOE$（从射线 $OE$ 转到射线 $OD$ 的角）是多少度吗？”（答：对顶角 $\\angle BOD = \\angle AOC = 52^\\circ$，加上 $\\angle BOE = 90^\\circ$，共 $90^\\circ + 52^\\circ = 142^\\circ$；或用平角 $180^\\circ - \\angle COE = 180^\\circ - 38^\\circ = 142^\\circ$！）',
      math_check: { kind: 'rational_eval', expression: '(180 - 52) - 90', expected: '38' },
      verify: V,
    },
    {
      id: 'q.geo.comp-supp-angles.8',
      topic_id: 'geo.comp-supp-angles',
      role: 'practice',
      question_type: 'true_false',
      prompt:
        '【纠错】如果两个角互为补角（度数之和为 $180^\\circ$），那么这两个角一定是一个锐角和一个钝角。这个说法对吗？',
      correct_boolean: false,
      misconception_hint: '试试直角。如果一个角正好是 90°，它的补角是多少度？是什么角？',
      solving_tip:
        '题目说“一定”，不妨试试直角 $90^\\circ$。它的补角是锐角还是钝角，或者都不是？',
      explanation:
        '①如果一个角小于 $90^\\circ$，比如 $40^\\circ$，它的补角就是 $180^\\circ - 40^\\circ = 140^\\circ$，是钝角。这时确实是一锐一钝。\n②如果一个角正好是 $90^\\circ$，它的补角 $= 180^\\circ - 90^\\circ = 90^\\circ$，也是直角。两个直角相加是 $180^\\circ$，它们互补，却既不是锐角也不是钝角。\n③互补的两个角还可能都是直角。所以“一定是一个锐角和一个钝角”是错的。',
      pitfall_summary:
        '平常看到的补角常像 $35^\\circ$ 和 $145^\\circ$ 这样一锐一钝。但 $90^\\circ + 90^\\circ = 180^\\circ$ 也是互补的两个角。只要找到一个例外，就能说明“一定”不对。',
      core_understanding:
        '看 $0^\\circ \\sim 180^\\circ$ 范围内的角，以 $90^\\circ$ 为界。这里的补角可以是一个锐角 $+$ 一个钝角，也可以是一个直角 $+$ 一个直角。',
      extension_tip:
        '家长追问：“那把题目改成‘如果两个角互为余角（和为 $90^\\circ$），那么这两个角一定都是锐角’，这句话对不对？”（答：这句话是对的！因为两个正数角加起来才 $90^\\circ$，每一个角都必定小于 $90^\\circ$，所以一定都是锐角。）',
      math_check: {
        kind: 'rule_verified',
        rule_note:
          'Counterexample: 90° + 90° = 180°, so two right angles are supplementary while neither is acute or obtuse; hence the universal claim is false.',
      },
      verify: V,
    },
    {
      id: 'q.geo.comp-supp-angles.9',
      topic_id: 'geo.comp-supp-angles',
      role: 'practice',
      question_type: 'error_spot',
      prompt:
        '【分步找错】已知一个锐角 $\\angle A$ 的余角的 $3$ 倍比它的补角大 $22^\\circ$，求 $\\angle A$ 的度数。下面是小杰列方程求解的四步过程，请找出最早开始出错的那一步并选出正确的修改方案：',
      steps: [
        {
          id: 's1',
          label: '第一步（设未知数表余补角）：设 $\\angle A = x^\\circ$，则它的余角为 $(90 - x)^\\circ$，它的补角为 $(180 - x)^\\circ$',
        },
        {
          id: 's2',
          label: '第二步（翻译等量关系列方程）：由“余角的 $3$ 倍比补角大 $22^\\circ$”，列方程 $3(90 - x) - (180 - x) = 22$',
        },
        {
          id: 's3',
          label: '第三步（去括号并合并同类项）：去括号得 $270 - 3x - 180 - x = 22$，合并同类项得 $90 - 4x = 22$',
        },
        {
          id: 's4',
          label: '第四步（移项求解）：移项得 $4x = 90 - 22 = 68$，解得 $x = 17$，所以 $\\angle A = 17^\\circ$',
        },
      ],
      error_step_id: 's3',
      correction_options: [
        {
          key: 'A',
          label: '去括号应改为 $270 - 3x + 180 + x = 22$，合并得 $450 - 2x = 22$（解得 $\\angle A = 214^\\circ$）',
          math_value: '214',
          misconception: '把 -(180 - x) 去括号时误将括号里原本为正的 180 写成了 +180，算出的 214° 甚至不是锐角',
        },
        {
          key: 'B',
          label: '去括号改为 $270 - 3x - 180 + x = 22$，合并同类项仍为 $90 - 4x = 22$（解得 $\\angle A = 17^\\circ$）',
          math_value: '17',
          misconception: '去括号时符号改对了，但把 -3x + x 算成了 -4x。这里是加上一个 x，应该得到 -2x',
        },
        {
          key: 'C',
          label: '括号前是减号去括号要逐项变号，应改为 $270 - 3x - 180 + x = 22$，合并得 $90 - 2x = 22$（进而解得 $\\angle A = 34^\\circ$）',
          math_value: '34',
        },
        {
          key: 'D',
          label: '系数 $3$ 要乘遍整条方程，应改为 $270 - 3x - 180 + x = 66$，合并得 $90 - 2x = 66$（解得 $\\angle A = 12^\\circ$）',
          math_value: '12',
          misconception: '把第一个括号前的 3 也乘到了等号右边的 22 上。这个 3 只乘紧跟着的括号里的各项',
        },
      ],
      correct_option: 'C',
      misconception_hint: '看看“-(180 - x)”前面的减号。去掉括号时，180 和 -x 两项都要变号。',
      solving_tip:
        '先看 $- (180 - x)$ 的括号前面是不是减号。去括号时，里面的 $- x$ 要变成 $+ x$。',
      explanation:
        '①看 `s1` 和 `s2`。设 $\\angle A = x^\\circ$，余角是 $(90 - x)^\\circ$，补角是 $(180 - x)^\\circ$。余角的 $3$ 倍比补角大 $22^\\circ$，就是两者的差等于 $22$。把补角括起来，列出 $3(90 - x) - (180 - x) = 22$，前两步都对。\n②`s3` 去掉 $-(180 - x)$ 的括号时，前面有减号，括号里每一项都要变号。应该写成 $-180 + x$，小杰却漏改了第二项的符号，写成 $-180 - x$。\n③正确去括号后得 $270 - 3x - 180 + x = 22$，合并同类项得 $90 - 2x = 22$（注意 $-3x + x = -2x$）。移项得 $2x = 68$，解得 $x = 34$。$34^\\circ$ 的余角是 $56^\\circ$，它的 $3$ 倍为 $168^\\circ$，补角是 $146^\\circ$，正好有 $168^\\circ - 146^\\circ = 22^\\circ$。小杰算的 $17^\\circ$ 代回后却得到 $3 \\times 73^\\circ - 163^\\circ = 56^\\circ \\neq 22^\\circ$，所以选 C。',
      pitfall_summary:
        '错误的式子 $4x = 68$ 也能算出一个看起来合理的锐角 $17^\\circ$。所以算出整数还不够，要把结果代回去，看看余角和补角的关系对不对。',
      core_understanding:
        '减去补角 $(180 - x)$ 就是 $- 180 + x$。括号前是减号，括号里每一项都要变号。',
      extension_tip:
        '家长追问：“如果题目改成‘一个锐角的补角减去它的余角的 $2$ 倍等于 $40^\\circ$’，去括号后方程是什么？这个锐角是多少度？”（答：$(180 - x) - 2(90 - x) = 40$，去括号得 $180 - x - 180 + 2x = 40$，直接化简得 $x = 40^\\circ$！）',
      math_check: { kind: 'linear_root', lhs: '3 * (90 - x) - (180 - x)', rhs: '22', root: '34' },
      verify: V,
    },

    // ==================== 4. geo.parallel-lines (.6, .7, .8, .9) ====================
    {
      id: 'q.geo.parallel-lines.6',
      topic_id: 'geo.parallel-lines',
      role: 'practice',
      question_type: 'numeric_or_fraction',
      prompt:
        '在同一平面内，射线 $AB$ 与射线 $CD$ 平行且方向相同（均水平向右），点 $E$ 位于直线 $AB$ 与直线 $CD$ 之间的区域内，连接 $EA$、$EC$ 形成折线拐角 $\\angle AEC$。已知 $\\angle BAE = 38^\\circ$，$\\angle DCE = 47^\\circ$，求拐角 $\\angle AEC$ 的度数。',
      unit: '°',
      input_hint: '过中间拐点 E 作一条与 AB 平行的辅助线，把 ∠AEC 拆成上下两个内错角再相加',
      correct_value: '85',
      solving_tip:
        '在两条平行线之间看到 $\\text{M}$ 形的折线，可以过拐点 $E$ 画一条平行线。看看拐角被分成了哪两部分。',
      explanation:
        '①从点 $E$ 在 $\\angle AEC$ 内向左画水平射线 $EF \\parallel AB$。已知 $AB \\parallel CD$，平行于同一条直线的两条直线互相平行，所以 $EF \\parallel CD$。\n②上下各有一组 $\\text{Z}$ 形的内错角。\n• 上面因为 $EF \\parallel AB$，内错角相等，所以 $\\angle AEF = \\angle BAE = 38^\\circ$。\n• 下面因为 $EF \\parallel CD$，内错角相等，所以 $\\angle CEF = \\angle DCE = 47^\\circ$。\n③射线 $EF$ 把拐角分成这两部分，所以 $\\angle AEC = \\angle AEF + \\angle CEF = 38^\\circ + 47^\\circ = 85^\\circ$。开口向左的角正好等于上下两个开口向右的角之和。',
      pitfall_summary:
        '折线 $A\\text{-}E\\text{-}C$ 不是一条直线，不能把两端的角当成同旁内角，算成 $180^\\circ - 38^\\circ - 47^\\circ = 95^\\circ$。过拐点作平行线，就能分开算了。',
      core_understanding:
        '在这样的折线图中，过拐点作平行线，找相等的内错角。把这些角加起来，就能看出开口朝左的角之和 $=$ 开口朝右的角之和。',
      extension_tip:
        '家长追问：“如果在这个 $\\text{M}$ 形模型里，反过来告诉你中间拐角 $\\angle AEC = 100^\\circ$，上方 $\\angle BAE = 42^\\circ$，那下方 $\\angle DCE$ 是多少度？”（答：$100^\\circ - 42^\\circ = 58^\\circ$！）',
      math_check: { kind: 'rational_eval', expression: '38 + 47', expected: '85' },
      verify: V,
    },
    {
      id: 'q.geo.parallel-lines.7',
      topic_id: 'geo.parallel-lines',
      role: 'practice',
      question_type: 'choice',
      prompt:
        '直线 $a$、$b$ 被直线 $c$、$d$ 所截。某段推理过程如下：第一步，“因为直线 $c$ 截 $a$、$b$ 所得的内错角 $\\angle 1 = \\angle 2$，所以 $a \\parallel b$”；第二步，“因为 $a \\parallel b$，所以直线 $d$ 截 $a$、$b$ 所得的同位角 $\\angle 3 = \\angle 4$”。这两步推理所使用的几何依据依次是什么？',
      options: [
        {
          key: 'A',
          label: '第一步是平行线的性质，第二步是平行线的判定',
          misconception: '把推理的顺序记反了。用角的关系证明平行，叫判定。知道平行再去找角的关系，用的是性质',
        },
        {
          key: 'B',
          label: '两步都是平行线的性质',
          misconception: '第一步开始时还不知道 a∥b，是利用 ∠1 = ∠2 去证出平行，这属于“判定”而不是“性质”',
        },
        {
          key: 'C',
          label: '两步都是平行线的判定',
          misconception: '第二步已经知道 a∥b，用它推出 ∠3 = ∠4，所以用的是平行线的性质',
        },
        { key: 'D', label: '第一步是平行线的判定，第二步是平行线的性质' },
      ],
      correct_option: 'D',
      solving_tip:
        '看“所以”后面说什么。由角的关系推出两直线平行，用的是判定。已知两直线平行，再推出角相等或互补，用的是性质。',
      explanation:
        '①第一步从 $\\angle 1 = \\angle 2$ 推出 $a \\parallel b$。用的是“内错角相等，两直线平行”，这是在判定两直线平行。\n②第二步已经知道 $a \\parallel b$，要推出另一条截线上的 $\\angle 3 = \\angle 4$。用的是“两直线平行，同位角相等”，这是平行线的性质。\n③先用判定，再用性质，选 D。',
      pitfall_summary:
        '“两直线平行，内错角相等”和“内错角相等，两直线平行”很容易写反。前半句说的是已知条件，后半句才是要推出的结论。',
      core_understanding:
        '有两条截线时，先看截线 $c$ 上的角，用它们判定两直线平行。再看截线 $d$ 上的角，用平行线的性质求角度。',
      extension_tip:
        '家长追问：“看这句话：‘因为 $a \\parallel b$，所以同旁内角 $\\angle 5 + \\angle 6 = 180^\\circ$’，这是判定还是性质？能用一句话说出理由吗？”（答：用的是性质：“两直线平行，同旁内角互补”。）',
      math_check: {
        kind: 'rule_verified',
        rule_note:
          'Step 1 (angle equality ∠1=∠2 => parallelism a∥b) is parallel line determination (判定); Step 2 (parallelism a∥b => angle equality ∠3=∠4) is parallel line property (性质).',
      },
      verify: V,
    },
    {
      id: 'q.geo.parallel-lines.8',
      topic_id: 'geo.parallel-lines',
      role: 'practice',
      question_type: 'fill_blank',
      prompt:
        '两条直线 $l_1$、$l_2$ 被第三条直线 $l_3$ 所截：$\\angle 1$ 与 $\\angle 2$ 都位于被截直线 $l_1$、$l_2$ 的内部（之间），并且分别在截线 $l_3$ 的左右两侧，描出它们的两条边恰好组成英文字母“$\\text{Z}$”形。像这样位置关系的两个角叫作______。',
      accepted_answers: ['内错角'],
      placeholder: '填写三个字的角位置名称（如：对顶角）',
      misconception_hint: '这两个角都在两条被截直线之间，却分居截线两侧，描出来像字母 Z。想想它们叫什么角。',
      solving_tip:
        '先看两个角是不是都在两条被截直线之间，再看它们是不是分在截线两侧。用手指描一描，像不像 $\\text{Z}$ 形？',
      explanation:
        '①把位置分开看。\n• 两个角在直线 $l_1$、$l_2$ 之间，$\\Rightarrow$ 都在里面，不是一个在里一个在外的同位角（$\\text{F}$ 形）。\n• 它们在截线 $l_3$ 的左右两侧，$\\Rightarrow$ 位置交错，不是同侧的同旁内角（$\\text{U}$ 形）。\n②把 $\\angle 1$ 和 $\\angle 2$ 的边以及中间那段截线描出来，像字母 $\\text{Z}$，也可能像反写的 $\\text{Z}$ 或 $\\text{N}$。这两个角叫内错角。',
      pitfall_summary:
        '最容易混淆的是把“内错角（两侧交错，$\\text{Z}$ 形）”和“同旁内角（同侧内部，$\\text{U}$ 形）”叫串名字，或者多写错别字把“内错角”写成“内措角”。',
      core_understanding:
        '按位置记名字：同位角 $=$ 方位相同（$\\text{F}$），内错角 $=$ 在里面又交错（$\\text{Z}$），同旁内角 $=$ 在里面且在截线同侧（$\\text{U}$）。',
      extension_tip:
        '家长追问：“如果两个角也在被截直线 $l_1$、$l_2$ 的内部，但都在截线 $l_3$ 的同一侧（描出来像字母 $\\text{U}$），那它们叫什么角？”（答：叫同旁内角！）',
      math_check: {
        kind: 'rule_verified',
        rule_note:
          'Angles lying between the two intersected lines l1, l2 and on opposite sides of transversal l3 (forming a Z-shape) are defined as alternate interior angles (内错角).',
      },
      verify: V,
    },
    {
      id: 'q.geo.parallel-lines.9',
      topic_id: 'geo.parallel-lines',
      role: 'practice',
      question_type: 'match_pairs',
      prompt:
        '在同一平面内，下列四个独立情境中的被截直线均已满足互相平行。请根据平行线的性质，将左侧的已知条件与右侧 $\\angle \\alpha$ 的准确度数进行配对：',
      left_items: [
        { id: 'l1', label: '直线 $a \\parallel b$ 被直线 $c$ 所截，所得的一对内错角分别为 $64^\\circ$ 和 $\\angle \\alpha$' },
        { id: 'l2', label: '直线 $a \\parallel b$ 被直线 $c$ 所截，所得的一对同旁内角分别为 $64^\\circ$ 和 $\\angle \\alpha$' },
        { id: 'l3', label: '直线 $a \\parallel b$ 被直线 $c$ 所截，所得的一对同旁内角度数之比为 $1 : 3$，其中较小的角为 $\\angle \\alpha$' },
        {
          id: 'l4',
          label: '直线 $AB \\parallel CD$，截线 $EF$ 分别交 $AB$、$CD$ 于点 $E$、$F$，$\\angle BEF$ 与 $\\angle EFD$ 是一对同旁内角且 $\\angle BEF = 104^\\circ$，$FG$ 平分 $\\angle EFD$，记 $\\angle EFG = \\angle \\alpha$',
        },
      ],
      right_options: [
        { id: 'r1', label: '$\\angle \\alpha = 116^\\circ$' },
        { id: 'r2', label: '$\\angle \\alpha = 38^\\circ$' },
        { id: 'r3', label: '$\\angle \\alpha = 52^\\circ$' },
        { id: 'r4', label: '$\\angle \\alpha = 64^\\circ$' },
        { id: 'r5', label: '$\\angle \\alpha = 45^\\circ$' },
      ],
      correct_pairs: [
        { left_id: 'l1', right_id: 'r4' },
        { left_id: 'l2', right_id: 'r1' },
        { left_id: 'l3', right_id: 'r5' },
        { left_id: 'l4', right_id: 'r2' },
      ],
      misconception_hint: '两直线平行时，内错角相等，同旁内角互补（和为 180°）。看 l4，先用 180° 减去已知角，再想想角平分线为什么让我们除以 2。',
      solving_tip:
        '两直线平行时，内错角相等，同旁内角的和为 $180^\\circ$。遇到按比分配或角平分线，先用同旁内角的和 $180^\\circ$ 求角，再分。',
      explanation:
        '①`l1` 中，$a \\parallel b$，两直线平行，内错角相等，所以 $\\angle \\alpha = 64^\\circ$，配 `r4`。\n②`l2` 中，$a \\parallel b$，两直线平行，同旁内角的和是 $180^\\circ$，所以 $\\angle \\alpha = 180^\\circ - 64^\\circ = 116^\\circ$，配 `r1`。\n③`l3` 中，同旁内角的和是 $180^\\circ$。按 $1 : 3$ 分成 $1 + 3 = 4$ 份，较小的角占 $1$ 份，$\\angle \\alpha = 180^\\circ \\div 4 = 45^\\circ$，较大的角为 $135^\\circ$，配 `r5`。\n④`l4` 要一起看“平行线 $+$ 角平分线”。因为 $AB \\parallel CD$，同旁内角互补，先算 $\\angle EFD = 180^\\circ - \\angle BEF = 180^\\circ - 104^\\circ = 76^\\circ$。再看 $FG$ 平分 $\\angle EFD$，得到 $\\angle \\alpha = \\angle EFG = 76^\\circ \\div 2 = 38^\\circ$，配 `r2`。`r3` 的 $52^\\circ$ 是误以为同旁内角相等，直接算了 $104^\\circ \\div 2$。',
      pitfall_summary:
        '做 `l4` 时，如果忘了同旁内角互补，就会直接算 $104^\\circ \\div 2 = 52^\\circ$，误选 `r3`。做 `l3` 时，按 $1:3$ 分配时总份数是 $1 + 3 = 4$ 份（$180^\\circ \\div 4 = 45^\\circ$），别错除以 $3$ 算成 $60^\\circ$。',
      core_understanding:
        '遇到“平行线 $+$ 角平分线”或“平行线 $+$ 角度比”，都先看角的位置。哪些角相等？哪些角加起来是 $180^\\circ$？',
      extension_tip:
        '家长追问：“在 `l4` 的情境中，如果射线 $FG$ 向上延长交直线 $AB$ 于点 $G$（即点 $G$ 在直线 $AB$ 上），你能说出 $\\angle EGF$ 的度数吗？它和 $\\angle EFG$ 有什么关系？”（答：因为 $AB \\parallel CD$，内错角 $\\angle EGF = \\angle GFD = 38^\\circ$，所以 $\\angle EGF = \\angle EFG = 38^\\circ$。八年级还会学到：这样的三角形是等腰三角形。）',
      math_check: {
        kind: 'rule_verified',
        rule_note:
          'Given parallel lines: l1 alternate interior => α=64° (r4); l2 co-interior => α=180°-64°=116° (r1); l3 co-interior 1:3 => α=180°/4=45° (r5); l4 co-interior 180°-104°=76° bisected => α=38° (r2); distractor r3 (52°=104°/2).',
      },
      verify: V,
    },

    {
      id: 'q.geo.parallel-lines.10',
      topic_id: 'geo.parallel-lines',
      role: 'practice',
      question_type: 'match_pairs',
      prompt:
        '看这个命题：在同一平面内，如果两条不同的直线都垂直于同一条直线，那么这两条直线互相平行。把左边四项与右边的内容配起来。',
      left_items: [
        { id: 'l1', label: '这个命题的题设' },
        { id: 'l2', label: '这个命题的结论' },
        { id: 'l3', label: '要证明“满足题设，结论就一定成立”' },
        { id: 'l4', label: '要推翻“满足题设，结论就一定成立”' },
      ],
      right_options: [
        { id: 'r1', label: '找一个符合题设却不符合结论的例子' },
        { id: 'r2', label: '这两条直线互相平行' },
        { id: 'r3', label: '在同一平面内，两条不同的直线都垂直于同一条直线' },
        { id: 'r4', label: '从题设出发，用已知事实一步一步推出结论' },
      ],
      correct_pairs: [
        { left_id: 'l1', right_id: 'r3' },
        { left_id: 'l2', right_id: 'r2' },
        { left_id: 'l3', right_id: 'r4' },
        { left_id: 'l4', right_id: 'r1' },
      ],
      misconception_hint: '先分清已知什么、要推出什么。“同一平面内”也是题设的一部分。',
      solving_tip: '先圈出“如果”和“那么”。“同一平面内”交代了条件，要连同“如果”后面的内容一起读。',
      explanation:
        '①题设是先知道的条件：在同一平面内，两条不同直线都垂直于同一条直线。\n②结论是要推出的话：这两条直线互相平行。\n③要说明符合题设的情形都能得到结论，要给出推理。要推翻这样的说法，只需找到一个满足题设而结论不成立的例子。',
      pitfall_summary: '读到“互相平行”容易把它当作已知。这里它位于“那么”后面，是要推出的结论。',
      core_understanding: '题设说的是从哪里出发，结论说的是要证明什么。反例要满足题设，不能换条件。',
      extension_tip: '把“如果两个角互为邻补角，那么它们的和是 $180^\\circ$”分成题设和结论。（答：两个角互为邻补角是题设；两个角的和是 $180^\\circ$ 是结论。）',
      math_check: {
        kind: 'rule_verified',
        rule_note: '平面、不同直线、同垂一线是条件，互相平行是结论。论证全称结论用有效推理；反驳用满足题设而不满足结论的实例。',
      },
      verify: PROPOSITION_PRACTICE,
    },
    {
      id: 'q.geo.parallel-lines.11',
      topic_id: 'geo.parallel-lines',
      role: 'practice',
      question_type: 'error_spot',
      prompt: '有人说：“能被 $4$ 整除的正整数都能被 $6$ 整除。”小晴想找个例子检验这句话。请找出她最先出错的那一步，再选出正确的改法。',
      steps: [
        { id: 's1', label: '要找的反例应是一个能被 $4$ 整除、不能被 $6$ 整除的正整数。' },
        { id: 's2', label: '$20 = 4 \\times 5$，$20 = 6 \\times 3 + 2$，所以 $20$ 符合这个要求。' },
        { id: 's3', label: '还没查完所有正整数，所以不能确定原命题是假命题。' },
      ],
      error_step_id: 's3',
      correction_options: [
        {
          key: 'A',
          label: '一个符合题设的例子就能证明原命题为真。',
          misconception: '只检查了一种情况，就把它当成所有符合题设的情况。',
        },
        {
          key: 'B',
          label: '有一个符合题设却不符合结论的例子，就能判定原命题为假。',
        },
        {
          key: 'C',
          label: '必须找一个不能被 $4$ 整除的数，才能判定原命题为假。',
          misconception: '找的数不符合题设，不能用来检验这条命题。',
        },
      ],
      correct_option: 'B',
      misconception_hint: '看 $20$ 是否满足题设，再看它是否满足结论。两件事都要检查。',
      solving_tip: '题设说“能被 $4$ 整除”，结论说“能被 $6$ 整除”。先核对 $20$ 分别除以这两个数会怎样。',
      explanation:
        '①第一步没错：反例要能被 $4$ 整除，又不能被 $6$ 整除。\n②第二步也对：$20$ 除以 $4$ 得 $5$，除以 $6$ 余 $2$，所以 $20$ 就是一个反例。\n③第三步最先出错，选 B。一个反例就能推翻“都能”。A 把一个例子当成证明；C 的数不满足题设。',
      pitfall_summary: '不能被 $4$ 整除的数不在题目讨论的范围里。找反例时，先满足原条件，再让原结论不成立。',
      core_understanding: '证明“每个都这样”要说清为什么适用于所有符合条件的数；要推翻它，只需找到一个例外。',
      extension_tip: '把 $20$ 换成 $28$，还能当反例吗？（答：能。$28 = 4 \\times 7$，除以 $6$ 余 $4$。）',
      math_check: { kind: 'rational_eval', expression: '20 - 6 * 3', expected: '2' },
      verify: PROPOSITION_PRACTICE,
    },

    // ==================== 5. geo.triangle-angles (.6, .7, .8, .9) ====================
    {
      id: 'q.geo.triangle-angles.6',
      topic_id: 'geo.triangle-angles',
      role: 'practice',
      question_type: 'numeric_or_fraction',
      prompt:
        '在 $\\triangle ABC$ 中，$\\angle B = 46^\\circ$，$\\angle ACB = 74^\\circ$。$AD$ 是 $\\angle BAC$ 的平分线，交边 $BC$ 于点 $D$（点 $D$ 在线段 $BC$ 上）。求 $\\angle ADC$ 的度数。',
      unit: '°',
      input_hint: '先用 △ABC 内角和求出 ∠BAC，再由角平分线求出它的一半，最后用外角定理（或 △ACD 内角和）求 ∠ADC',
      correct_value: '76',
      solving_tip:
        '这道题可以按“内角和 $+$ 角平分线 $+$ 外角定理”的顺序来算。先在 $\\triangle ABC$ 中算出 $\\angle BAC$，取一半得到 $\\angle BAD$，再看 $\\angle ADC$ 是左边 $\\triangle ABD$ 的外角。',
      explanation:
        '①在大三角形 $\\triangle ABC$ 中先求 $\\angle BAC$。已知两个内角 $\\angle B = 46^\\circ$、$\\angle ACB = 74^\\circ$，从内角和 $180^\\circ$ 里减去它们，得到 $\\angle BAC = 180^\\circ - 46^\\circ - 74^\\circ = 60^\\circ$。\n②线段 $AD$ 平分 $\\angle BAC$，分出的两个角相等，所以 $\\angle BAD = \\angle CAD = 60^\\circ \\div 2 = 30^\\circ$。\n③再看左边的 $\\triangle ABD$。点 $D$ 在线段 $BC$ 上，$\\angle ADC$ 是 $\\triangle ABD$ 在顶点 $D$ 处的外角。它等于不相邻的两个内角之和，所以 $\\angle ADC = \\angle B + \\angle BAD = 46^\\circ + 30^\\circ = 76^\\circ$。\n④用右边的 $\\triangle ACD$ 检查，按内角和算得 $\\angle ADC = 180^\\circ - \\angle CAD - \\angle ACB = 180^\\circ - 30^\\circ - 74^\\circ = 76^\\circ$，结果相同。',
      pitfall_summary:
        '把角平分线 $AD$ 当成高 $AD \\perp BC$，就会直接猜 $90^\\circ$。还要记得把 $\\angle BAC = 60^\\circ$ 除以 $2$，不能拿 $46^\\circ + 60^\\circ = 106^\\circ$ 直接算。',
      core_understanding:
        '角平分线把大三角形分成两个小三角形，它们共用顶点 $D$。左边的外角正好是右边的内角，所以能从两边分别算一次，看看结果是否相同。',
      extension_tip:
        '家长追问：“在同一道题里，如果再从点 $A$ 向 $BC$ 边作高 $AE \\perp BC$（垂足为 $E$），你能算出高线 $AE$ 与角平分线 $AD$ 之间的夹角 $\\angle DAE$ 是多少度吗？”（答：在 $\\text{Rt}\\triangle ADE$ 中，$\\angle ADC = 76^\\circ$，两锐角互余，故 $\\angle DAE = 90^\\circ - 76^\\circ = 14^\\circ$！）',
      math_check: { kind: 'rational_eval', expression: '46 + (180 - 46 - 74) / 2', expected: '76' },
      verify: V,
    },
    {
      id: 'q.geo.triangle-angles.7',
      topic_id: 'geo.triangle-angles',
      role: 'practice',
      question_type: 'choice',
      prompt:
        '在 $\\text{Rt}\\triangle ABC$ 中，$\\angle ACB = 90^\\circ$，过直角顶点 $C$ 作斜边 $AB$ 上的高 $CD$，垂足为点 $D$（即 $CD \\perp AB$）。若 $\\angle A = 32^\\circ$，则 $\\angle BCD$ 的度数是多少？',
      options: [
        { key: 'A', label: '$32^\\circ$', math_value: '32' },
        {
          key: 'B',
          label: '$58^\\circ$',
          math_value: '58',
          misconception: '90° - 32° = 58° 求出的是 ∠ACD（或 ∠B），看混了高线 CD 左右两侧的两个角',
        },
        {
          key: 'C',
          label: '$45^\\circ$',
          math_value: '45',
          misconception: '把斜边上的高 CD 误当成了直角 ∠ACB 的角平分线（只有等腰直角三角形斜边上的高才平分直角）',
        },
        {
          key: 'D',
          label: '$148^\\circ$',
          math_value: '148',
          misconception: '把“余角”错当成“补角”，用 180° - 32° = 148°；但 ∠BCD 只是直角 ∠ACB 的一部分，必定小于 90°',
        },
      ],
      correct_option: 'A',
      solving_tip:
        '看看 $\\angle A$ 和 $\\angle BCD$，它们都能和 $\\angle ACD$ 拼成 $90^\\circ$。同角的余角相等，所以这两个角一样大。',
      explanation:
        '①因为 $CD \\perp AB$，左边的直角三角形 $\\text{Rt}\\triangle ACD$ 中两个锐角互余，$\\angle A + \\angle ACD = 90^\\circ$。大三角形的直角 $\\angle ACB = 90^\\circ$ 也被高分成两部分，$\\angle BCD + \\angle ACD = 90^\\circ$。所以 $\\angle BCD$ 和 $\\angle A$ 都是 $\\angle ACD$ 的余角。同角的余角相等，得到 $\\angle BCD = \\angle A = 32^\\circ$。\n②还可以先在大直角三角形 $\\text{Rt}\\triangle ABC$ 中求另一个锐角 $\\angle B = 90^\\circ - \\angle A = 90^\\circ - 32^\\circ = 58^\\circ$。再看右边的小直角三角形 $\\text{Rt}\\triangle BCD$，其中 $\\angle BDC = 90^\\circ$。两个锐角互余，算得 $\\angle BCD = 90^\\circ - \\angle B = 90^\\circ - 58^\\circ = 32^\\circ$，和前面一样，选 A。',
      pitfall_summary:
        '一是只做了一次互余减法算出 $90^\\circ - 32^\\circ = 58^\\circ$ 就急着选 B（那是 $\\angle ACD$ 和 $\\angle B$ 的度数）；二是凭直觉误以为高线 $CD$ 把 $90^\\circ$ 平分成两个 $45^\\circ$ 选 C。',
      core_understanding:
        '在直角三角形里画出斜边上的高，能找到两组相等的角：$\\angle BCD = \\angle A$、$\\angle ACD = \\angle B$。八年级求角、九年级用相似三角形证明射影定理时，都可以用到它们。',
      extension_tip:
        '家长追问：“还是这个双垂直图，如果不算具体度数，高线另一侧的 $\\angle ACD$ 永远等于原三角形里的哪一个内角？”（答：永远等于 $\\angle B$！因为它们都与 $\\angle BCD$ 互余，在这题里都是 $58^\\circ$。）',
      math_check: { kind: 'rational_eval', expression: '90 - (90 - 32)', expected: '32' },
      verify: V,
    },
    {
      id: 'q.geo.triangle-angles.8',
      topic_id: 'geo.triangle-angles',
      role: 'practice',
      question_type: 'true_false',
      prompt:
        '【推理辨析】在 $\\triangle ABC$ 中，如果其中两个内角的度数之和恰好等于第三个内角（即 $\\angle A + \\angle B = \\angle C$），那么这个 $\\triangle ABC$ 一定是直角三角形。这个说法对吗？',
      correct_boolean: true,
      misconception_hint: '写出三角形内角和 ∠A + ∠B + ∠C = 180°，把其中的“∠A + ∠B”整体替换成 ∠C，看看能解出 ∠C 等于多少度。',
      solving_tip:
        '不用猜 $\\angle A$ 和 $\\angle B$ 各是几度，可以直接这样算：把内角和式子 $\\angle A + \\angle B + \\angle C = 180^\\circ$ 里的 $(\\angle A + \\angle B)$ 整个换成 $\\angle C$！',
      explanation:
        '①在三角形 $\\triangle ABC$ 中，三个内角加起来满足 $\\angle A + \\angle B + \\angle C = 180^\\circ$。\n②已知 $\\angle A + \\angle B = \\angle C$，不用分别算出 $\\angle A$ 和 $\\angle B$。把内角和等式里的 $\\angle A + \\angle B$ 整个换成 $\\angle C$，得到 $\\angle C + \\angle C = 180^\\circ$，也就是 $2\\angle C = 180^\\circ$。\n③两边都除以 $2$，解得 $\\angle C = 90^\\circ$。不管 $\\angle A$、$\\angle B$ 分别是 $30^\\circ$ 和 $60^\\circ$，还是 $45^\\circ$ 和 $45^\\circ$，最大角 $\\angle C$ 都是 $90^\\circ$。有一个内角是 $90^\\circ$，就是直角三角形，所以原说法正确。',
      pitfall_summary:
        '算不出 $\\angle A$、$\\angle B$ 各是多少度，不代表条件不够。两个锐角的大小可以变，但最大角 $\\angle C$ 一定是 $90^\\circ$。',
      core_understanding:
        '这是直角三角形两锐角互余的逆定理：在 $\\triangle ABC$ 中，“$\\angle C = 90^\\circ$”$\\Leftrightarrow$“$\\angle A + \\angle B = 90^\\circ$”$\\Leftrightarrow$“$\\angle A + \\angle B = \\angle C$”（也等价于移项变形 $\\angle A = \\angle C - \\angle B$）。',
      extension_tip:
        '家长追问：“如果把条件改成‘两个内角之和小于第三个内角（$\\angle A + \\angle B < \\angle C$）’，你能推出 $\\angle C$ 比 $90^\\circ$ 大还是小？这是什么三角形？”（答：$2\\angle C > 180^\\circ$，所以 $\\angle C > 90^\\circ$，一定是钝角三角形！）',
      math_check: { kind: 'linear_root', lhs: 'x + x', rhs: '180', root: '90' },
      verify: V,
    },
    {
      id: 'q.geo.triangle-angles.9',
      topic_id: 'geo.triangle-angles',
      role: 'practice',
      question_type: 'error_spot',
      prompt:
        '【分步找错】在 $\\triangle ABC$ 中，点 $D$ 在边 $BC$ 的延长线上，$AE$ 平分 $\\angle BAC$ 交线段 $BC$ 于点 $E$。已知 $\\angle B = 42^\\circ$，外角 $\\angle ACD = 116^\\circ$，求 $\\angle AEC$ 的度数。下面是小宁的四步推导过程，请找出最早出错的一步并选出正确改法：',
      steps: [
        {
          id: 's1',
          label: '第一步（确认外角与邻角位置）：点 $D$ 在 $BC$ 延长线上，$\\angle ACD = 116^\\circ$ 是 $\\triangle ABC$ 在顶点 $C$ 处的外角，与它相邻的内角是 $\\angle ACB$',
        },
        {
          id: 's2',
          label: '第二步（求顶角 $\\angle BAC$）：利用外角与内角互补，算得 $\\angle BAC = 180^\\circ - \\angle ACD = 180^\\circ - 116^\\circ = 64^\\circ$',
        },
        {
          id: 's3',
          label: '第三步（由角平分线求半角）：因为 $AE$ 平分 $\\angle BAC$，所以 $\\angle BAE = \\angle BAC \\div 2 = 64^\\circ \\div 2 = 32^\\circ$',
        },
        {
          id: 's4',
          label: '第四步（在 $\\triangle ABE$ 中用外角求目标角）：$\\angle AEC$ 是 $\\triangle ABE$ 在点 $E$ 处的外角，故 $\\angle AEC = \\angle B + \\angle BAE = 42^\\circ + 32^\\circ = 74^\\circ$',
        },
      ],
      error_step_id: 's2',
      correction_options: [
        {
          key: 'A',
          label: '与 $\\angle ACD$ 互补的是 $\\angle ACB$ 而非 $\\angle BAC$；应由外角定理改为 $\\angle BAC = \\angle ACD - \\angle B = 116^\\circ - 42^\\circ = 74^\\circ$（进而得 $\\angle BAE = 37^\\circ$，$\\angle AEC = 79^\\circ$）',
          math_value: '79',
        },
        {
          key: 'B',
          label: '应直接用内角和减去 $\\angle B$：改为 $\\angle BAC = 180^\\circ - 42^\\circ = 138^\\circ$（进而得 $\\angle BAE = 69^\\circ$，$\\angle AEC = 111^\\circ$）',
          math_value: '111',
          misconception: '用三角形内角和 180° 求 ∠BAC 时只减去了 ∠B，漏减了第三个内角 ∠ACB = 64°',
        },
        {
          key: 'C',
          label: '应由外角定理相加求角：改为 $\\angle BAC = \\angle ACD + \\angle B = 116^\\circ + 42^\\circ = 158^\\circ$（进而得 $\\angle BAE = 79^\\circ$，$\\angle AEC = 121^\\circ$）',
          math_value: '121',
          misconception: '把外角定理 ∠ACD = ∠B + ∠BAC 移项时加减号弄反，求不相邻内角应做减法而不是加法',
        },
        {
          key: 'D',
          label: '应改用周角减去已知两角：$\\angle BAC = 360^\\circ - 116^\\circ - 42^\\circ = 202^\\circ$（进而得 $\\angle BAE = 101^\\circ$，$\\angle AEC = 143^\\circ$）',
          math_value: '143',
          misconception: '混淆了三角形内角和 180° 与周角 360°，三角形内角绝不可能超过 180°',
        },
      ],
      correct_option: 'A',
      misconception_hint: '在顶点 C 处拼成平角 180° 的是外角 ∠ACD 和紧挨着它的内角 ∠ACB，不是远在顶部的 ∠BAC！',
      solving_tip:
        '外角 $\\angle ACD$ 和哪个角互补，能凑成 $180^\\circ$？先找同顶点的 $\\angle ACB$。要求不相邻的 $\\angle BAC$，再用外角定理 $\\angle ACD - \\angle B$。',
      explanation:
        '①`s1` 中，点 $D$ 在 $BC$ 的延长线上，$\\angle ACD$ 是顶点 $C$ 处的外角。和它拼成平角 $BCD$ 的相邻内角是 $\\angle ACB$，这一步对。\n②`s2` 中，小宁算出的 $180^\\circ - 116^\\circ = 64^\\circ$ 是相邻内角 $\\angle ACB$ 的度数，不是顶角 $\\angle BAC$ 的度数。根据外角定理 $\\angle ACD = \\angle B + \\angle BAC$，顶角应为 $\\angle BAC = 116^\\circ - 42^\\circ = 74^\\circ$。\n③`s3` 和 `s4` 的方法没错。把 $\\angle BAC = 74^\\circ$ 代入得 $\\angle BAE = 74^\\circ \\div 2 = 37^\\circ$，再用 $\\triangle ABE$ 的外角定理得 $\\angle AEC = \\angle B + \\angle BAE = 42^\\circ + 37^\\circ = 79^\\circ$。用右边 $\\triangle AEC$ 的内角和检查：$180^\\circ - \\angle CAE - \\angle ACB = 180^\\circ - 37^\\circ - 64^\\circ = 79^\\circ$，结果相同，选 A。',
      pitfall_summary:
        '可能心里算的是 $180^\\circ - 116^\\circ = 64^\\circ$，写下来却成了 $\\angle BAC$。看看角名中间的字母，检查拼成平角的两个角是不是同一个顶点。',
      core_understanding:
        '这里用了两次外角定理。在大三角形 $\\triangle ABC$ 中，用减法求内角（$\\angle BAC = \\angle ACD - \\angle B$）。在左边的小三角形 $\\triangle ABE$ 中，用加法求外角（$\\angle AEC = \\angle B + \\angle BAE$）。',
      extension_tip:
        '家长追问：“在这道题正确的图里（$\\angle B = 42^\\circ$，$\\angle ACB = 64^\\circ$，$\\angle AEC = 79^\\circ$），你能算出左侧小三角形 $\\triangle ABE$ 中的内角 $\\angle AEB$ 是多少度吗？”（答：$\\angle AEB$ 与 $\\angle AEC$ 在直线 $BC$ 上互为邻补角，$180^\\circ - 79^\\circ = 101^\\circ$；验算：在 $\\triangle ABE$ 中，$\\angle BAE = 37^\\circ$，$180^\\circ - 42^\\circ - 37^\\circ = 101^\\circ$！）',
      math_check: { kind: 'rational_eval', expression: '42 + (116 - 42) / 2', expected: '79' },
      verify: V,
    },
    {
      id: 'q.geo.triangle-angles.10',
      topic_id: 'geo.triangle-angles',
      role: 'practice',
      question_type: 'numeric_or_fraction',
      prompt:
        '在 $\\triangle ABC$ 中，$AD$ 是 $BC$ 边上的中线，$BE$ 是 $\\triangle ABD$ 中 $AD$ 边上的中线。如果 $\\triangle ABC$ 的面积是 $24\\text{ cm}^2$，那么 $\\triangle ABE$ 的面积是多少平方厘米？',
      correct_value: '6',
      unit: 'cm²',
      input_hint: '直接填写数字，不用写单位',
      solving_tip: '中线把三角形分成两个面积相等的小三角形，因为它们底相等、高相同。这里要分两次。',
      explanation:
        '①$AD$ 是 $BC$ 边上的中线，所以 $BD = DC$。$\\triangle ABD$ 和 $\\triangle ACD$ 底相等，高都是点 $A$ 到 $BC$ 的距离，面积相等。\n②所以 $\\triangle ABD$ 的面积是 $24 \\div 2 = 12\\text{ cm}^2$。\n③$BE$ 是 $\\triangle ABD$ 中 $AD$ 边上的中线，所以 $AE = ED$。同样的道理，$\\triangle ABE$ 的面积是 $12 \\div 2 = 6\\text{ cm}^2$。',
      pitfall_summary: '只平分了一次就写 $12$；或者把中线和角平分线、高线弄混。每条中线只平分它所在的那个三角形。',
      core_understanding: '三角形的中线、高线和角平分线都是线段。中线连接顶点和对边的中点，能把面积平分。三条中线交于一点，这个点叫重心。',
      extension_tip: '再连接 $CE$，$\\triangle BCE$ 的面积是多少？（答：$\\triangle BDE$ 和 $\\triangle CDE$ 的面积都是 $6$，合起来是 $12\\text{ cm}^2$）',
      math_check: {
        kind: 'rational_eval',
        expression: '24 / 2 / 2',
        expected: '6',
      },
      verify: { status: 'confirmed', reviewer: 'RootTrace 内容组（逐题确认）', date: '2026-12-16' },
    },

    // ==================== 6. geo.congruent-triangles (.6, .7, .8, .9) ====================
    {
      id: 'q.geo.congruent-triangles.6',
      topic_id: 'geo.congruent-triangles',
      role: 'practice',
      question_type: 'choice',
      prompt:
        '已知 $\\triangle ABC \\cong \\triangle DFE$（对应顶点写在对应位置上）。若在 $\\triangle ABC$ 中，$\\angle A = 55^\\circ$，$\\angle B = 75^\\circ$，则 $\\triangle DFE$ 中 $\\angle E$ 的度数是多少？',
      options: [
        {
          key: 'A',
          label: '$130^\\circ$',
          math_value: '130',
          misconception: '只算出了 ∠A + ∠B = 55° + 75° = 130°，忘了还要用内角和 180° 去减才得到第三个角',
        },
        {
          key: 'B',
          label: '$75^\\circ$',
          math_value: '75',
          misconception: '凭字母表习惯默认 B 对应 E；但本题写的是 △ABC ≌ △DFE，第 2 个字母 B 对应的是 F（∠F = 75°），E 在第 3 位，对应 C',
        },
        { key: 'C', label: '$50^\\circ$', math_value: '50' },
        {
          key: 'D',
          label: '$60^\\circ$',
          math_value: '60',
          misconception: '对应关系找对了，但计算 55° + 75° 时个位进位后忘了加到十位，算成 120°，得 180° - 120° = 60°',
        },
      ],
      correct_option: 'C',
      solving_tip:
        '别按字母表顺序让 $B$ 对应 $E$。看 $\\triangle ABC \\cong \\triangle DFE$ 里第 $1$、$2$、$3$ 个字母各对应谁。第 $3$ 个字母 $E$ 对应第 $3$ 个字母 $C$，所以求 $\\angle E$ 就是求 $\\triangle ABC$ 的第三个内角 $\\angle C$。',
      explanation:
        '①按 $\\triangle ABC \\cong \\triangle DFE$ 两边的字母顺序看，第 $1$ 位 $A$ 对应 $D$，第 $2$ 位 $B$ 对应 $F$，第 $3$ 位 $C$ 对应 $E$。全等三角形对应角相等，所以 $\\angle E$ 等于 $\\angle C$。\n②在 $\\triangle ABC$ 中求 $\\angle C$。已知 $\\angle A = 55^\\circ$、$\\angle B = 75^\\circ$，先算和 $55^\\circ + 75^\\circ = 130^\\circ$，再从内角和里减去它，得到 $\\angle C = 180^\\circ - 130^\\circ = 50^\\circ$。\n③所以在 $\\triangle DFE$ 中，$\\angle E = \\angle C = 50^\\circ$。把 $\\triangle DFE$ 的三个内角 $\\angle D = \\angle A = 55^\\circ$、$\\angle F = \\angle B = 75^\\circ$、$\\angle E = 50^\\circ$ 加起来，得到 $55^\\circ + 75^\\circ + 50^\\circ = 180^\\circ$，选 C。',
      pitfall_summary:
        '按字母表顺序配成 $A$ 对 $D$、$B$ 对 $E$、$C$ 对 $F$，会把 $\\angle E$ 当成 $\\angle B$，误选 B。只算到 $55^\\circ + 75^\\circ = 130^\\circ$ 就停，会选 A。算 $55 + 75$ 时漏进位得到 $120$，再算 $180 - 120 = 60^\\circ$，会选 D。',
      core_understanding:
        '看 $\\cong$ 两边字母的位置找对应顶点，不按字母表顺序来配（本题 $\\angle A=\\angle D,\\angle B=\\angle F,\\angle C=\\angle E$）。知道两个内角，就能用内角和 $180^\\circ$ 算出第三个角，再找对应角，六个角就都知道了。',
      extension_tip:
        '家长追问：“还是 $\\triangle ABC \\cong \\triangle DFE$，边 $FE$ 对应 $\\triangle ABC$ 的哪条边？$\\angle F$ 又是多少度？”（答：$F$、$E$ 是第 $2$、$3$ 个字母，对应 $B$、$C$，所以 $FE = BC$；$\\angle F = \\angle B = 75^\\circ$。）',
      math_check: { kind: 'rational_eval', expression: '180 - 55 - 75', expected: '50' },
      verify: V,
    },
    {
      id: 'q.geo.congruent-triangles.7',
      topic_id: 'geo.congruent-triangles',
      role: 'practice',
      question_type: 'fill_blank',
      prompt:
        '在一般三角形中，“两边及其中一边的对角分别相等（$\\text{SSA}$）”不能判定全等；但在两个直角三角形 $\\text{Rt}\\triangle ABC$ 和 $\\text{Rt}\\triangle DEF$ 中，已知 $\\angle C = \\angle F = 90^\\circ$，若斜边 $AB = DE$ 且一条直角边 $AC = DF$，则这两个直角三角形一定全等。这一直角三角形专有的全等判定定理用两个大写英文字母简记为______。',
      accepted_answers: ['HL', 'H.L.', 'H-L', '斜边、直角边', '斜边直角边'],
      case_sensitive: false,
      placeholder: '填写两个大写英文字母（格式如：XY）',
      misconception_hint: '斜边（Hypotenuse）首字母是 H，直角边（Leg）首字母是 L；注意 90° 不是斜边与直角边的夹角，所以不能写成 SAS，也不能写无效的 SSA。',
      solving_tip:
        '已知的是直角 $90^\\circ$ $+$ 斜边 $+$ 一条直角边。直角不是这两边的夹角，不能用 $\\text{SAS}$。想想斜边（$\\text{H}$）和直角边（$\\text{L}$）的英文首字母。',
      explanation:
        '①这里不能用 $\\text{SAS}$。在 $\\text{Rt}\\triangle ABC$ 中，斜边 $AB$ 和直角边 $AC$ 的夹角是锐角 $\\angle A$。已知的直角 $\\angle C = 90^\\circ$ 正对斜边 $AB$，不是夹角。\n②一般不能用 $\\text{SSA}$ 判定全等。已知两边和其中一边的对角，可能画出两个不同的三角形。但对角为 $90^\\circ$ 时，从一点到直线只能作一条垂线。用勾股定理也能算出另外两条直角边相等，$BC = \\sqrt{AB^2 - AC^2} = \\sqrt{DE^2 - DF^2} = EF$，就能用 $\\text{SSS}$ 判定全等。\n③两个直角三角形的斜边（Hypotenuse）和一条直角边（Leg）分别相等，就能判定全等。简记为“斜边、直角边”或“$\\text{HL}$”。',
      pitfall_summary:
        '直角 $\\angle C$ 不在 $AB$ 和 $AC$ 中间，不能填 $\\text{SAS}$。也不能只看角不是夹角就填 $\\text{SSA}$。用 $\\text{HL}$ 之前，先确定两个三角形都是 $\\text{Rt}\\triangle$。',
      core_understanding:
        '直角三角形除了能用四种常见方法（$\\text{SSS}/\\text{SAS}/\\text{ASA}/\\text{AAS}$），还有第 $5$ 种方法 $\\text{HL}$。当已知边的对角为 $90^\\circ$ 时，$\\text{SSA}$ 中的两条边和这个角就能确定三角形。',
      extension_tip:
        '家长追问：“如果两个直角三角形 $\\angle C = \\angle F = 90^\\circ$，已知的是两条直角边分别相等（$AC = DF$，$BC = EF$），这时候判定全等的依据是 $\\text{HL}$ 还是 $\\text{SAS}$？”（答：是 $\\text{SAS}$！因为直角 $\\angle C$ 恰好夹在两条直角边中间，没有用到斜边。）',
      math_check: {
        kind: 'rule_verified',
        rule_note:
          'For right triangles with ∠C = ∠F = 90°, hypotenuse AB = DE and leg AC = DF guarantee congruence by the Hypotenuse-Leg (HL) theorem (unlike general SSA).',
      },
      verify: V,
    },
    {
      id: 'q.geo.congruent-triangles.8',
      topic_id: 'geo.congruent-triangles',
      role: 'practice',
      question_type: 'step_order',
      prompt:
        '在四边形 $ABCD$ 中（四个顶点按顺时针依次为 $A$、$B$、$C$、$D$），已知一组对边 $AB \\parallel CD$ 且 $AB = CD$，连接对角线 $AC$。求证：另一组对边 $AD \\parallel BC$。请将下列证明步骤按严谨的先后因果顺序排列：',
      items: [
        {
          id: 's3',
          label: '根据“两边及其夹角分别相等（SAS）”，判定 △ABC ≌ △CDA',
        },
        {
          id: 's1',
          label: '由已知 AB ∥ CD，根据“两直线平行，内错角相等”，证得 ∠BAC = ∠DCA',
        },
        {
          id: 's5',
          label: '由内错角 ∠DAC = ∠BCA，根据“内错角相等，两直线平行”，最终证得 AD ∥ BC',
        },
        {
          id: 's2',
          label: '在 △ABC 和 △CDA 中，把已知 AB = CD、已证夹角 ∠BAC = ∠DCA 与公共边 AC = CA 组合起来',
        },
        {
          id: 's4',
          label: '利用全等三角形的性质“对应角相等”，由 △ABC ≌ △CDA 得出 ∠DAC = ∠BCA',
        },
      ],
      correct_order: ['s1', 's2', 's3', 's4', 's5'],
      misconception_hint: '先用平行线的性质找夹角，再用两边和夹角（SAS）证明全等。找到另一对相等的内错角后，就能判断另一组对边平行。',
      solving_tip:
        '先从平行线找出相等的内错角 $\\to$ 再加上公共边，用 $\\text{SAS}$ 证明全等 $\\to$ 最后找另一对相等的内错角，证明另一组对边平行。',
      explanation:
        '①做 `s1` 时，已知 $AB = CD$ 和公共边 $AC = CA$，还差夹角。因为 $AB \\parallel CD$，内错角相等，所以 $\\angle BAC = \\angle DCA$。\n②在 `s2` 中，对照 $\\triangle ABC$ 和 $\\triangle CDA$，依次写出边 $AB = CD$、夹角 $\\angle BAC = \\angle DCA$ 和公共边 $AC = CA$。\n③到 `s3`，两边和夹角分别相等，就能用 $\\text{SAS}$ 判定 $\\triangle ABC \\cong \\triangle CDA$。\n④在 `s4` 中，根据 $\\triangle ABC \\cong \\triangle CDA$，对应角相等，得到另一对相等的内错角 $\\angle DAC = \\angle BCA$。\n⑤最后看 `s5`。$\\angle DAC$ 和 $\\angle BCA$ 是直线 $AD$、$BC$ 被 $AC$ 所截形成的内错角。内错角相等，两直线平行，所以 $AD \\parallel BC$。顺序是 `s1 -> s2 -> s3 -> s4 -> s5`。',
      pitfall_summary:
        '`s1` 中要先证明 $\\angle BAC = \\angle DCA$，才能做 `s2`、`s3`。别把两对内错角弄混，$\\angle BAC = \\angle DCA$ 对应已知的上下两边 $AB \\parallel CD$，$\\angle DAC = \\angle BCA$ 对应要证明平行的左右两边 $AD \\parallel BC$。',
      core_understanding:
        '这就证明了八年级下册的定理：一组对边平行且相等的四边形是平行四边形。先由平行找夹角，再用公共边和 $\\text{SAS}$ 证全等，最后判断另一组对边平行。',
      extension_tip:
        '家长追问：“在这道题证出 $\\triangle ABC \\cong \\triangle CDA$ 之后，除了能证出 $AD \\parallel BC$，还能顺便得出边 $AD$ 和边 $BC$ 有什么数量关系？”（答：由全等三角形对应边相等，直接得出 $AD = BC$！）',
      math_check: {
        kind: 'rule_verified',
        rule_note:
          'Strict causal proof chain: AB∥CD => ∠BAC=∠DCA (s1) -> assemble AB=CD, ∠BAC=∠DCA, AC=CA (s2) -> SAS yields △ABC≌△CDA (s3) -> CPCTC yields ∠DAC=∠BCA (s4) -> alternate interior angles yield AD∥BC (s5).',
      },
      verify: V,
    },
    {
      id: 'q.geo.congruent-triangles.9',
      topic_id: 'geo.congruent-triangles',
      role: 'practice',
      question_type: 'match_pairs',
      prompt:
        '请先挖掘每个几何情境中的隐含条件（公共角、对顶角、公共边或垂直直角），再将左侧的四组三角形条件与右侧对应的全等判定结论进行配对：',
      left_items: [
        {
          id: 'l1',
          label: '在 $\\triangle ABC$ 和 $\\triangle ADE$ 中，$\\angle A$ 是它们的公共角（$\\angle BAC = \\angle DAE$），已知 $AB = AD$，$AC = AE$，判定 $\\triangle ABC \\cong \\triangle ADE$',
        },
        {
          id: 'l2',
          label: '线段 $AD$ 与线段 $BC$ 相交于点 $O$，连接 $AB$、$CD$，已知 $\\angle A = \\angle D$，$OB = OC$，判定 $\\triangle AOB \\cong \\triangle DOC$',
        },
        {
          id: 'l3',
          label: '点 $P$ 在 $\\angle MON$ 内部，$PA \\perp OM$ 于点 $A$，$PB \\perp ON$ 于点 $B$（$\\angle PAO = \\angle PBO = 90^\\circ$），连接 $OP$，已知 $PA = PB$，判定 $\\text{Rt}\\triangle PAO \\cong \\text{Rt}\\triangle PBO$',
        },
        {
          id: 'l4',
          label: '在 $\\triangle ABC$ 和 $\\triangle ABD$ 中，$AB$ 是公共边，已知 $AC = AD$，$\\angle ABC = \\angle ABD = 40^\\circ$，判断 $\\triangle ABC$ 与 $\\triangle ABD$ 是否一定全等',
        },
      ],
      right_options: [
        { id: 'r1', label: '由 $\\text{AAS}$（角角边）判定全等' },
        { id: 'r2', label: '属于 $\\text{SSA}$（边边对角），不能保证全等' },
        { id: 'r3', label: '由 $\\text{SAS}$（边角边）判定全等' },
        { id: 'r4', label: '由 $\\text{ASA}$（角边角）判定全等' },
        { id: 'r5', label: '由 $\\text{HL}$（斜边、直角边）判定全等' },
      ],
      correct_pairs: [
        { left_id: 'l1', right_id: 'r3' },
        { left_id: 'l2', right_id: 'r1' },
        { left_id: 'l3', right_id: 'r5' },
        { left_id: 'l4', right_id: 'r2' },
      ],
      misconception_hint: '看清边和角的位置。l2 中，OB 是 ∠A 的对边，两角的夹边是 OA，所以不能用 ASA。l4 中，AB 和 AC 的夹角是 ∠BAC，不是给出的 40° 角。',
      solving_tip:
        '①找一找图里的公共角、对顶角和公共边，看看能不能凑齐三个条件。②数一数，是两边一角，还是两角一边？③再看角或边是不是夹在中间。夹在中间可以用 $\\text{SAS}/\\text{ASA}$，否则看能否用 $\\text{AAS}$ 或直角三角形的 $\\text{HL}$。',
      explanation:
        '①`l1` 中，已知 $AB = AD$、$AC = AE$。公共角 $\\angle BAC = \\angle DAE$ 的顶点是 $A$，正好夹在两条已知边中间。两边及其夹角分别相等，用 $\\text{SAS}$ 判定全等，配 `r3`。\n②`l2` 中，对顶角 $\\angle AOB = \\angle DOC$，加上 $\\angle A = \\angle D$，共有两组角相等。已知边 $OB = OC$ 不是夹边，夹边应为 $OA$ 与 $OD$。它们分别是 $\\angle A$ 与 $\\angle D$ 的对边，所以用 $\\text{AAS}$，配 `r1`，不能选 `r4` 的 $\\text{ASA}$。\n③`l3` 中，$\\text{Rt}\\triangle PAO$ 与 $\\text{Rt}\\triangle PBO$ 的公共边 $OP = OP$ 正对着直角，是斜边。再看直角边 $PA = PB$，符合“斜边、直角边（$\\text{HL}$）”，配 `r5`。\n④`l4` 中，公共边 $AB = AB$ 和已知边 $AC = AD$ 的夹角是 $\\angle BAC$ 与 $\\angle BAD$。题目给的 $\\angle ABC = \\angle ABD = 40^\\circ$ 却是 $AC$、$AD$ 的对角，而且是锐角，不是直角。这是 $\\text{SSA}$，不能确定唯一的三角形，配 `r2`。',
      pitfall_summary:
        '`l2` 里有两角一边，但别急着选 `r4`（$\\text{ASA}$）。$\\angle A$ 和 $\\angle AOB$ 夹着的是 $OA$，不是 $OB$。`l3` 中，误把 $90^\\circ$ 当成斜边 $OP$ 和直角边 $PA$ 的夹角，就会错选 $\\text{SAS}$。',
      core_understanding:
        '先看图中有没有公共角、对顶角、公共斜边或其他公共边。可以按这个顺序检查：题目给的条件 $+$ 图里找出的条件 $+$ 边和角是不是夹在中间。',
      extension_tip:
        '家长追问：“在 `l2`（线段 $AD$、$BC$ 相交于 $O$，已知 $\\angle A = \\angle D$）中，如果想改用 `r4` 的 $\\text{ASA}$ 来判定 $\\triangle AOB \\cong \\triangle DOC$，应该把条件 $OB = OC$ 换成哪两条边相等？”（答：换成两角的夹边 $OA = OD$！）',
      math_check: {
        kind: 'rule_verified',
        rule_note:
          'l1: AB=AD, included common ∠A, AC=AE => SAS (r3); l2: ∠A=∠D, vertical ∠AOB=∠DOC, opposite side OB=OC => AAS (r1); l3: ∠PAO=∠PBO=90°, common hypotenuse OP, leg PA=PB => HL (r5); l4: common AB, AC=AD, opposite acute 40° angle => SSA invalid (r2); distractor r4 is ASA.',
      },
      verify: V,
    },
  ],
};
