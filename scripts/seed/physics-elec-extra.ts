import type { Question, QuestionDeepExplanation, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedSliceExpansion } from './validate-slice.ts';

const V_EXTRA: VerifyMetadata = {
  status: 'confirmed',
  reviewer: 'RootTrace 物理教研扩充组（逐题确认）',
  date: '2026-12-07',
};

const ENRICHMENTS: Record<string, QuestionDeepExplanation> = {
  // ==================== 1. phy.circuit-series-parallel ====================
  'q.phy.circuit-series-parallel.1': {
    solving_tip:
      '关掉电视机后，灯和空调还能工作吗？想想电流还能从哪里通过。',
    explanation:
      '①关掉电视机，电视机这条路就断了。吸顶灯和空调却都能照常工作。\n' +
      '②串联只有一条路，一处断开就都停了。并联有不同的支路，一条支路断开不影响其余支路。\n' +
      '③按 A 或 B 的接法，关掉电视机，至少吸顶灯也会灭。家里的用电器都并联在 $220\\text{ V}$ 电源两端，选 C。',
    pitfall_summary:
      '同时开着不等于串联。B 让两件用电器串在一起，关掉一件，另一件也没法工作。',
    core_understanding:
      '串联时，电流要依次经过各个用电器。并联时，各支路能独立工作，家里的插座和用电器就是这样接的。',
    extension_tip:
      '家里卫生间的照明灯和换气扇，只开灯不开换气扇也能正常照明，它们之间是串联还是并联？（答：并联，因为两者能独立工作、互不影响。）',
  },
  'q.phy.circuit-series-parallel.2': {
    solving_tip:
      '电流表的电阻很小。想一想，用导线直接连通电源两极会怎样？',
    explanation:
      '①为了尽量不影响原来的电流，电流表的内阻很小，接近 $0\\text{ }\\Omega$，可以把它看成一根导线。\n' +
      '②不经过用电器，直接把电流表接在电源两极，就会造成电源短路。\n' +
      '③由 $I = \\dfrac{U}{R}$ 可知，电压 $U$ 一定，总电阻 $R$ 接近 $0$ 时，电流会很大。指针可能被打弯，电流表和电源都可能损坏，所以题中的做法是错的。',
    pitfall_summary:
      '不能照搬电压表的接法。电压表内阻很大，量程合适时可以直接测电源电压。电流表内阻很小，这样接会短路。',
    core_understanding:
      '电流表要串联，让被测电流流过它。电压表要并联，把两个接线柱分别接到被测部分的两端。',
    extension_tip:
      '如果把这题里的电流表换成电压表（量程合适），不经过任何用电器直接接在一节新干电池的正、负极上，电表会烧坏吗？读数大约是多少？（答：不会烧坏，读数约为 $1.5\\text{ V}$。）',
  },
  'q.phy.circuit-series-parallel.3': {
    solving_tip:
      '看导线连的是灯泡两端还是电源两极。电流绕过这只灯后，还需要经过另一只灯吗？',
    explanation:
      '①看 $L_1$。导线接在 $L_1$ 两端，电阻几乎为 $0$。电流几乎都从导线绕过 $L_1$，通过 $L_1$ 的电流可以忽略，所以 $L_1$ 熄灭。\n' +
      '②电流绕过 $L_1$ 后，还要经过 $L_2$ 才能回到电源负极。电源没有短路，不会像 A 说的那样烧坏电池。\n' +
      '③再看 $L_2$。原来两灯分担电压，$L_1$ 被短接后，总电阻变小，电流变大。电池电压全部加在 $L_2$ 两端，$L_2$ 的实际功率变大，$L_2$ 更亮，选 B。',
    pitfall_summary:
      '选 A 是把灯泡短路当成了电源短路。只有电流能沿导线绕过所有用电器回到电源，才会造成电源短路。',
    core_understanding:
      '两灯串联时，用导线把一只灯短接，这只灯就灭了。另一只灯两端的电压升高，电流增大，灯会更亮。',
    extension_tip:
      '如果 $L_1$ 和 $L_2$ 原来是并联在电池两端，这时拿一根导线直接连在 $L_1$ 两端，那 $L_2$ 还会变得更亮吗？（答：不会。并联时短接任一支路就等于直接短接了电源两极，两灯都会熄灭且会烧坏电池。）',
  },
  'q.phy.circuit-series-parallel.4': {
    solving_tip:
      '电压表内阻很大，串入电路就近似断路。先看电流有多大，再看电源电压主要分给了谁。',
    explanation:
      '①电压表内阻通常有数千欧以上，灯泡只有几欧到十几欧。把电压表串在 $L_1$ 和 $L_2$ 之间，电流几乎为 $0$。两灯都不亮，电压表也不会被大电流烧坏，排除 B、C。\n' +
      '②顺着电压表的两根引线看，分别经过 $L_1$、$L_2$ 完好的灯丝和导线，就能连到电源正、负极。\n' +
      '③串联时电阻越大，分得的电压越大。两灯分到的电压几乎为 $0$，电压表读数接近电源电压，选 A。',
    pitfall_summary:
      '选 D 是以为灯不亮，电压表就读 $0$。灯不亮只说明电流很小，这时电源电压几乎都加在电压表上。',
    core_understanding:
      '电压表串入这个电路后，电流几乎为 $0$，电流表看不出读数。灯不亮，电表和电源不会烧坏，电压表读数接近电源电压。',
    extension_tip:
      '如果在做‘伏安法测小灯泡电阻’实验时，不小心把电流表和电压表的位置互换了（电压表串在干路、电流表并在灯泡两端），闭合开关后灯泡亮不亮？哪只表安全？（答：因为电压表串在干路使总电流几乎为 $0$，灯泡不亮，两只表都不会烧坏，且电压表示数接近电源电压。）',
  },
  'q.phy.circuit-series-parallel.5': {
    solving_tip:
      '灯一起亮、一起灭，能说明它们串联吗？想一想，一只灯的灯丝断了，别的灯还能不能亮。',
    explanation:
      '①A 中冰箱和电视机能各自开关，是并联。B 中的路灯和 D 中的日光灯虽然同时亮灭，但坏了一盏，其余照常亮。它们也是并联，只是总开关装在干路上。\n' +
      '②C 中老式彩灯断一只就全灭，电流只有一条路，是串联。E 中楼道灯要天黑又有声音才亮，光控、声控两个开关必须都闭合，所以两开关与灯串联。\n' +
      '③并联的是 A、B、D。',
    pitfall_summary:
      '以为一个开关控制多盏灯就是串联，会漏选 B 和 D。并联电路的干路开关也能同时控制所有灯。',
    core_understanding:
      '分辨两盏灯的接法，要看断开一盏后另一盏能不能亮。两个开关都闭合灯才亮，是开关串联。任意一个闭合就亮，是开关并联。',
    extension_tip:
      '汽车车头左右两只大灯，拨一下灯光杆两只大灯同时亮起。如果左大灯撞坏不亮了，右大灯依然亮着，这两只车大灯是串联还是并联？（答：并联，灯光开关装在干路上。）',
  },

  // ==================== 2. phy.current-voltage-rules ====================
  'q.phy.current-voltage-rules.1': {
    solving_tip:
      '先看两灯怎么接，再比电流。$L_1$ 很亮、$L_2$ 较暗，能改变它们串联的接法吗？',
    explanation:
      '①$L_1$ 和 $L_2$ 串联。电流从电源正极出发，经过 $L_1$、$L_2$ 回到负极，中间没有岔路。\n' +
      '②串联电路各处的电流相等。无论灯泡规格和位置怎样，都有 $I_1 = I_2$。\n' +
      '③电流相等，由 $P = I^2 R$ 可知，$L_1$ 更亮是因为 $L_1$ 的灯丝电阻比 $L_2$ 大，分得的电压比 $L_2$ 多，实际功率更大。并不是通过 $L_1$ 的电流更大，选 A。',
    pitfall_summary:
      'B 把更亮当成了电流更大。C 把串联当成并联，D 以为先经过的灯泡会消耗一部分电流。灯泡消耗的是电能，电荷不会在灯丝里消失或堆积。',
    core_understanding:
      '串联电路各处电流相等（$I = I_1 = I_2$）。灯泡的亮暗看实际功率 $P_{\\text{实}} = U_{\\text{实}} I_{\\text{实}}$，电流相同时，电阻大的灯分得的电压大，灯更亮。',
    extension_tip:
      '如果把这道题里串联的 $L_1$ 和 $L_2$ 互相交换一下左右安装位置，闭合开关后，原本很亮的 $L_1$ 会变暗吗？两灯电流还相等吗？（答：$L_1$ 依然一样亮，两灯电流依然相等，与前后顺序无关。）',
  },
  'q.phy.current-voltage-rules.2': {
    solving_tip:
      '电源总电压是 $U_{\\text{总}} = 6\\text{ V}$，$R_1$ 两端的电压是 $U_1 = 2.4\\text{ V}$。两灯或两电阻串联时，求 $R_2$ 两端的电压 $U_2$，用总电压减去已知的那一部分。',
    explanation:
      '①电路连接方式为电阻 $R_1$ 与 $R_2$ 串联，已知电源总电压 $U_{\\text{总}} = 6\\text{ V}$，电压表测出 $R_1$ 两端的分压为 $U_1 = 2.4\\text{ V}$。\n' +
      '②因为串联电路总电压等于各部分电路两端电压之和，即 $U_{\\text{总}} = U_1 + U_2$，移项做减法可得 $R_2$ 两端电压 $U_2 = U_{\\text{总}} - U_1 = 6\\text{ V} - 2.4\\text{ V} = 3.6\\text{ V}$。\n' +
      '③把 $U_1 = 2.4\\text{ V}$ 和 $U_2 = 3.6\\text{ V}$ 加起来，$2.4\\text{ V} + 3.6\\text{ V} = 6.0\\text{ V} = U_{\\text{总}}$，正好等于电源电压，所以填 $3.6$。',
    pitfall_summary:
      '一是把串并联电压规律记混，误以为 $R_2$ 两端也是 $6\\text{ V}$ 或 $2.4\\text{ V}$。二是口算小数退位减法大意，把 $6 - 2.4$ 错算成 $4.4$ 或 $4.6$（把 $6$ 写成 $6.0$ 列竖式就能避免）。',
    core_understanding:
      '串联时，各处电流相等，各段电压相加等于总电压（$U_{\\text{总}} = U_1 + U_2$）。并联时，各支路电压相等，电流相加等于干路电流。',
    extension_tip:
      '在这道题里，$R_1$ 分到 $2.4\\text{ V}$，$R_2$ 分到 $3.6\\text{ V}$，不用算具体欧姆数，你能直接判断出 $R_1$ 和 $R_2$ 哪个电阻更大吗？（答：$R_2$ 更大，因为串联电路电流相等，谁的电阻大谁分到的电压就多。）',
  },
  'q.phy.current-voltage-rules.3': {
    solving_tip:
      '先分清干路和支路。干路电流 $I_{\\text{干}} = 0.9\\text{ A}$ 是总和，支路电流 $I_1 = 0.4\\text{ A}$ 只是其中一部分，求另一部分要用减法。',
    explanation:
      '①两个电阻并联接入电路，干路电流表的示数代表汇合后的总电流 $I_{\\text{干}} = 0.9\\text{ A}$，第一条支路分得的电流为 $I_1 = 0.4\\text{ A}$。\n' +
      '②并联电路中干路总电流等于各条支路电流之和，即 $I_{\\text{干}} = I_1 + I_2$，移项变形得第二条支路电流 $I_2 = I_{\\text{干}} - I_1 = 0.9\\text{ A} - 0.4\\text{ A} = 0.5\\text{ A}$。\n' +
      '③任何一条支路的电流都必须小于干路总电流（$0.5\\text{ A} < 0.9\\text{ A}$），且两条支路电流相加 $0.4\\text{ A} + 0.5\\text{ A} = 0.9\\text{ A}$ 恰好还原干路电流，所以填 $0.5$。',
    pitfall_summary:
      '直接相加得到 $0.9 + 0.4 = 1.3\\text{ A}$，就把总电流也当成了支路电流。两条支路都通电时，干路电流比任何一条支路的电流都大。',
    core_understanding:
      '并联电路电流规律就像主河道分成两条支流再汇合：主河道流量等于两条支流流量之和（$I_{\\text{干}} = I_1 + I_2$），任何一条支流的流量都小于主河道总流量。',
    extension_tip:
      '在这道并联题中，第一条支路电流是 $0.4\\text{ A}$，第二条支路电流是 $0.5\\text{ A}$，哪一条支路上的电阻更小？（答：第二条支路的电阻更小，因为并联各支路电压相等，电流大的那条路阻碍更小。）',
  },
  'q.phy.current-voltage-rules.4': {
    solving_tip:
      '两灯并联在 $3\\text{ V}$ 的电源两端。先看每只灯的两个接线柱分别连在哪里，不要凭亮暗猜电压。',
    explanation:
      '①两只灯泡并联在 $3\\text{ V}$ 的电源两端，意味着每只灯泡的左、右两个接线柱都直接通过导线连在电源的正、负两极上（忽略导线极小电阻）。\n' +
      '②并联时各支路电压都等于电源电压，即 $U_1 = U_2 = U_{\\text{源}} = 3\\text{ V}$。不管灯亮还是暗，两端电压都是 $3\\text{ V}$。\n' +
      '③两灯电阻不同。在同样的 $3\\text{ V}$ 电压下，较暗的灯电阻较大，电流较小，实际功率 $P = UI$ 也较小。小刚说得对。',
    pitfall_summary:
      '以为暗灯的电压不到 $3\\text{ V}$，或者两灯各分 $1.5\\text{ V}$，都是把并联当成了串联。并联时每盏灯都接在电源两端。',
    core_understanding:
      '两灯一亮一暗，串联时电流相等，亮灯两端电压大。并联时电压相等，通过亮灯的电流大。',
    extension_tip:
      '家里客厅 $100\\text{ W}$ 很亮的吸顶灯，和插在墙上插座里只有 $5\\text{ W}$、很暗的小夜灯，它们两端的电压分别是多少伏？（答：都是 $220\\text{ V}$，因为家用电器都是并联的。）',
  },
  'q.phy.current-voltage-rules.5': {
    solving_tip:
      '写出总电压和两个电压表 $V_1$、$V_2$ 分别测的电压。把两表读数相加，中间的 $R_2$ 算了几次？',
    explanation:
      '①因为 $R_1$、$R_2$、$R_3$ 串联在 $12\\text{ V}$ 电源两端，所以总电压 $U_1 + U_2 + U_3 = 12\\text{ V}$。电压表 $V_1$ 跨接测 $R_1$ 和 $R_2$ 的总电压，得 $U_1 + U_2 = 8\\text{ V}$。电压表 $V_2$ 跨接测 $R_2$ 和 $R_3$ 的总电压，得 $U_2 + U_3 = 7\\text{ V}$。\n' +
      '②要找中间的 $U_2$，先把 $V_1$ 和 $V_2$ 两式相加，得 $(U_1 + U_2) + (U_2 + U_3) = U_1 + 2U_2 + U_3 = 8\\text{ V} + 7\\text{ V} = 15\\text{ V}$。再减去总电压 $(U_1 + U_2 + U_3 = 12\\text{ V})$，就能消去 $U_1$ 和 $U_3$，得到 $U_2 = 15\\text{ V} - 12\\text{ V} = 3\\text{ V}$。\n' +
      '③另外两段的电压分别是 $U_1 = 8\\text{ V} - 3\\text{ V} = 5\\text{ V}$，$U_3 = 7\\text{ V} - 3\\text{ V} = 4\\text{ V}$。三段合起来 $5\\text{ V} + 3\\text{ V} + 4\\text{ V} = 12\\text{ V}$，和总电压、两表读数都对得上，所以填 $3$。',
    pitfall_summary:
      '用总电压 $12\\text{ V} - 8\\text{ V} = 4\\text{ V}$ 算出 $U_3$ 后，别直接填 $4$。题目问的是中间那段 $R_2$，要看清所求的是 $U_2$。',
    core_understanding:
      '两表合起来测了三个串联电阻，中间的 $R_2$ 算了两次。所以两表读数相加再减去总电压，就是中间的电压，即 $U_{\\text{重叠}} = U_{V1} + U_{V2} - U_{\\text{总}}$。',
    extension_tip:
      '还是这三个串联电阻，我们已经算出 $U_1 = 5\\text{ V}$、$U_2 = 3\\text{ V}$、$U_3 = 4\\text{ V}$，那这三个电阻的阻值之比 $R_1 : R_2 : R_3$ 是多少？（答：$5 : 3 : 4$，串联电路电压比等于电阻比。）',
  },

  // ==================== 3. phy.resistance-rheostat ====================
  'q.phy.resistance-rheostat.1': {
    solving_tip:
      '电阻丝的阻值是 $20\\text{ }\\Omega$。断开开关后电压和电流都变为 $0$，电阻丝的材料、长度和粗细变了吗？',
    explanation:
      '①这段电阻丝的阻值是 $20\\text{ }\\Omega$。加 $6\\text{ V}$ 电压时电流为 $0.3\\text{ A}$，说的是它通电时的情况。\n' +
      '②电阻是导体本身的性质，跟材料、长度、横截面积和温度有关，不是通电后才有的。\n' +
      '③开关断开，电压和电流都变为 $0$。电阻丝的材料、长短、粗细和温度不变，阻值仍是 $20\\text{ }\\Omega$。排除 A、B、D，选 C。',
    pitfall_summary:
      '电压和电流都变为 $0$，不表示电阻也变成 A 中的 $0\\text{ }\\Omega$。B 把开关断开当成电阻丝的电阻变得无穷大。D 以为电压减小，电阻就减小。温度不变时，$20\\text{ }\\Omega$ 的定值电阻不接线也还是 $20\\text{ }\\Omega$。',
    core_understanding:
      '水不放上天平，密度也还是 $1\\text{ g/cm}^3$。同样，一段 $20\\text{ }\\Omega$ 的电阻丝，只要材料、长度、横截面积和温度不变，阻值就是 $20\\text{ }\\Omega$。',
    extension_tip:
      '如果把这段 $20\\text{ }\\Omega$ 电阻丝两端的电压从 $6\\text{ V}$ 调低到 $3\\text{ V}$（忽略温度影响），它的电阻会变成 $10\\text{ }\\Omega$ 还是保持 $20\\text{ }\\Omega$ 不变？（答：保持 $20\\text{ }\\Omega$ 不变，电压改变只会改变通过它的电流，不会改变导体自身的电阻。）',
  },
  'q.phy.resistance-rheostat.2': {
    solving_tip:
      '下接线柱接在左端 $A$。用手指按住 $A$，看看滑片 $P$ 移到最右端 $B$ 时，离 $A$ 是最远还是最近。',
    explanation:
      '①下方接左端 $A$，电流从 $A$ 流到滑片 $P$，再经过电阻几乎为 $0$ 的金属杆流出。右边的 $PB$ 段没有电流，只有左边的 $AP$ 段接入电路。\n' +
      '②看最右端 $B$。滑片 $P$ 移到 $B$ 时，离下接线柱 $A$ 最远。接入的 $AP$ 段是整根电阻丝，阻值最大。\n' +
      '③串联电路总电阻最大时，由 $I = \\dfrac{U}{R_{\\text{总}}}$ 可知闭合开关瞬间的电流最小，能有效防止电流过大烧坏电流表、小灯泡或电源，故正确答案为 B。',
    pitfall_summary:
      '一是误选 C 以为跟上方金属杆长度有关（上方金属杆粗且短，电阻视为 $0$，接左上还是右上对阻值毫无影响）。二是误选 A 把最远端当成阻值为 $0$。',
    core_understanding:
      '变阻器接线时一上一下。滑片离接入的下接线柱越远，接入的电阻就越大。闭合开关前把滑片放在最远端，可以保护电路。',
    extension_tip:
      '在这道题的接法（下接左端 $A$）下，闭合开关后把滑片从最右端 $B$ 慢慢往左滑向 $A$，电路里的电流表示数会变大还是变小？（答：滑片靠近下接线柱 $A$，接入电阻变小，电流表示数会变大。）',
  },
  'q.phy.resistance-rheostat.3': {
    solving_tip:
      '两根镍铬合金丝的材料、长度和温度都相同。甲比乙粗，哪根对电流的阻碍更小？',
    explanation:
      '①甲、乙两根导线均为镍铬合金（材料相同），长度 $L$ 相同，所处温度也相同，唯一变量是横截面积 $S_{\\text{甲}} > S_{\\text{乙}}$。\n' +
      '②材料、长度和温度相同时，导线越粗，横截面积就越大，对电流的阻碍越小，电阻也越小。\n' +
      '③甲比乙粗，所以甲的电阻更小，即 $R_{\\text{甲}} < R_{\\text{乙}}$。A 把大小关系说反了，B 忽略了粗细的差别，C 以为必须通电才能比较。选 D。',
    pitfall_summary:
      '选 A 是以为导线越粗电阻越大，选 C 是以为不通电就比不了。想想粗管子更容易通水，同样长的同种导线也是越粗电阻越小。',
    core_understanding:
      '温度相同时，铜比同样长、同样粗的镍铬合金更容易导电。其他条件不变，导线越长，电阻越大（$R$ 与 $L$ 成正比）。导线越粗，电阻越小（$R$ 与 $S$ 成反比）。',
    extension_tip:
      '如果甲和乙改成粗细（横截面积）完全相同的镍铬合金丝，甲的长度是 $1\\text{ m}$，乙的长度是 $0.5\\text{ m}$，谁的电阻更大？（答：甲的电阻更大，且 $R_{\\text{甲}}$ 是 $R_{\\text{乙}}$ 的 $2$ 倍。）',
  },
  'q.phy.resistance-rheostat.4': {
    solving_tip:
      '先想怎样让灯变暗，再看滑片往哪儿移：灯变暗 $\\rightarrow$ 电流变小 $\\rightarrow$ 电阻变大 $\\rightarrow$ 滑片远离接入的下接线柱。',
    explanation:
      '①题目要求使串联的小灯泡变暗，说明电路中的电流必须变小，总电阻必须变大，因此滑动变阻器连入电路的阻值需要变大。\n' +
      '②题干明确给出接入电路的下方接线柱是右端的 $B$ 柱（上方接哪个柱不影响），所以当前接入电路的有效电阻丝是滑片 $P$ 到右端 $B$ 之间的 $PB$ 段。\n' +
      '③要让 $PB$ 段电阻丝变长、阻值变大，滑片 $P$ 就必须远离右端的 $B$ 柱，也就是向左端的 $A$ 端移动，所以填 A。',
    pitfall_summary:
      '下方接左端 $A$ 时，向右滑才会让电阻变大。这题接的是右端 $B$，如果还照原来的方向滑，就会误填 B。',
    core_understanding:
      '可以按这个顺序想：灯要变亮还是变暗 $\\rightarrow$ 电流怎样变 $\\rightarrow$ 电阻怎样变 $\\rightarrow$ 滑片往哪边移。要增大电阻就远离接入的下接线柱，反之就靠近它。',
    extension_tip:
      '保持这道题下方接右端 $B$ 不变，如果想让小灯泡变得更亮，滑片 $P$ 应该向哪一端移动？（答：向 $B$ 端移动，靠近下接线柱 $B$ 使接入电阻变小、电流变大。）',
  },
  'q.phy.resistance-rheostat.5': {
    solving_tip:
      '电阻丝对折拧在一起，总体积不变。除了长度变短，两股合起来是不是也变粗了？',
    explanation:
      '①第 $1$ 次减半是因为长度变短。原来的电阻 $R = 16\\text{ }\\Omega$，对折后每段长度是原来的 $\\dfrac{1}{2}$。同种材料、粗细不变，电阻与长度成正比，所以每段的电阻为 $16\\text{ }\\Omega \\times \\dfrac{1}{2} = 8\\text{ }\\Omega$。\n' +
      '②第 $2$ 次减半是因为两股合在一起，横截面积变成原来的 $2$ 倍。长度相同时，电阻与横截面积成反比，所以电阻又减半，得到 $8\\text{ }\\Omega \\times \\dfrac{1}{2} = 4\\text{ }\\Omega$。\n' +
      '③也可以看成两段 $8\\text{ }\\Omega$ 的电阻丝并联。两个相同的电阻并联，总电阻减半，即 $R_{\\text{并}} = \\dfrac{8\\text{ }\\Omega}{2} = 4\\text{ }\\Omega$。两种算法结果相同，选 A。',
    pitfall_summary:
      '选 B（$8\\text{ }\\Omega$）只考虑了长度减半，忘了横截面积变成原来的 $2$ 倍，还要再除以 $2$。剪断只取一半是 $8\\text{ }\\Omega$，对折并在一起是 $4\\text{ }\\Omega$。',
    core_understanding:
      '导线的总体积 $V = L \\cdot S$ 不变。长度变成原来的 $k$ 倍，横截面积就变成原来的 $\\dfrac{1}{k}$，电阻变成原来的 $k^2$ 倍。对折时 $k = \\dfrac{1}{2}$，新电阻是原来的 $\\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{4}$。',
    extension_tip:
      '如果把一根 $27\\text{ }\\Omega$ 的均匀电阻丝平均折成三段，三股并排拧成一根粗导线使用，它的电阻会变成多少欧？（答：长度变为 $\\dfrac{1}{3}$、横截面积变为 $3$ 倍，电阻变为原来的 $\\dfrac{1}{9}$，即 $27 \\div 9 = 3\\text{ }\\Omega$。）',
  },

  // ==================== 4. phy.ohms-law ====================
  'q.phy.ohms-law.1': {
    solving_tip:
      '两电阻串联在 $9\\text{ V}$ 电源上，总电压 $9\\text{ V}$ 不能直接除以 $20\\text{ }\\Omega$。先求总电阻 $R_{\\text{总}}$ $\\rightarrow$ 算电流 $I$ $\\rightarrow$ 用 $U_2 = I R_2$ 求分压。',
    explanation:
      '①两只定值电阻依次串联，总电阻等于两分电阻之和，即 $R_{\\text{总}} = R_1 + R_2 = 10\\text{ }\\Omega + 20\\text{ }\\Omega = 30\\text{ }\\Omega$。\n' +
      '②已知电源总电压 $U_{\\text{总}} = 9\\text{ V}$，则电路电流 $I = \\dfrac{U_{\\text{总}}}{R_{\\text{总}}} = \\dfrac{9\\text{ V}}{30\\text{ }\\Omega} = 0.3\\text{ A}$，串联电路中电流处处相等，故通过 $R_2$ 的电流 $I_2 = I = 0.3\\text{ A}$。\n' +
      '③把电流和 $R_2$ 的阻值相乘，得 $U_2 = I_2 \\cdot R_2 = 0.3\\text{ A} \\times 20\\text{ }\\Omega = 6\\text{ V}$。\n' +
      '④也可以按电阻比分电压，$U_1 : U_2 = R_1 : R_2 = 10 : 20 = 1 : 2$。把 $9\\text{ V}$ 分成 $1 + 2 = 3$ 份，$R_2$ 占 $2$ 份，电压是 $9\\text{ V} \\times \\dfrac{2}{3} = 6\\text{ V}$。另一个电阻 $R_1$ 分得 $3\\text{ V}$，合起来 $3 + 6 = 9\\text{ V}$，所以填 $6$。',
    pitfall_summary:
      '算出电流 $0.3\\text{ A}$ 后，乘 $R_1 = 10\\text{ }\\Omega$ 会误填 $3$，那是 $U_1$。直接算 $9 \\div 20$ 则把总电压当成了分电压。串联时大电阻分到的电压更大，可以用 $20\\text{ }\\Omega > 10\\text{ }\\Omega \\Rightarrow U_2 > 4.5\\text{ V}$ 检查。',
    core_understanding:
      '求串联电阻两端的电压，可以先求电流，按 $R_{\\text{总}} \\rightarrow I \\rightarrow U_2 = I R_2$ 算。也可以直接按电阻的比例分电压，用 $U_2 = \\dfrac{R_2}{R_1 + R_2} U_{\\text{总}}$。',
    extension_tip:
      '如果保持 $R_1 = 10\\text{ }\\Omega$ 和 $R_2 = 20\\text{ }\\Omega$ 串联不变，测得 $R_1$ 两端的电压变成了 $4\\text{ V}$，那此时的电源总电压是多少伏？（答：由 $U_1 : U_2 = 1 : 2$ 得 $U_2 = 8\\text{ V}$，电源总电压为 $4 + 8 = 12\\text{ V}$。）',
  },
  'q.phy.ohms-law.2': {
    solving_tip:
      '看 $U_2 = I R_2$ 时，$I$ 变小而 $R_2$ 变大，不能直接判断乘积怎么变。先看定值电阻 $R_1$ 两端的电压表 $V_1$，再用总电压不变判断 $V_2$。',
    explanation:
      '①滑片移动使 $R_2$ 接入阻值变大 $\\Rightarrow$ 串联总电阻 $R_{\\text{总}} = R_1 + R_2$ 随之变大 $\\Rightarrow$ 电源电压 $U_{\\text{源}}$ 恒定不变，由 $I = \\dfrac{U_{\\text{源}}}{R_{\\text{总}}}$ 可知电路电流 $I$ 变小。\n' +
      '②看电压表 $V_1$。定值电阻 $R_1$ 不变，电流 $I$ 变小，由 $U_1 = I \\cdot R_1$ 可知 $V_1$ 的示数变小。\n' +
      '③再看 $V_2$。串联时 $U_1 + U_2 = U_{\\text{源}}$，总电压不变，$U_1$ 变小，$U_2 = U_{\\text{源}} - U_1$ 就变大。所以 $V_1$ 变小、$V_2$ 变大，选 B。',
    pitfall_summary:
      '选 A 是以为电流变小，$V_1$ 和 $V_2$ 的读数也都变小。两表读数之和等于电源电压，和不变，一个变小，另一个就会变大。',
    core_understanding:
      '①按电阻、电流、电压的顺序想：$R_{\\text{滑}} \\uparrow \\Rightarrow R_{\\text{总}} \\uparrow \\Rightarrow I \\downarrow \\Rightarrow U_{\\text{定}} = I R_{\\text{定}} \\downarrow \\Rightarrow U_{\\text{滑}} = U_{\\text{源}} - U_{\\text{定}} \\uparrow$。②也可以看分压。变阻器的阻值变大，它分到的电压就变大，定值电阻分到的电压就变小。',
    extension_tip:
      '在这道题里，假如移动滑片后 $V_1$ 的读数从 $4\\text{ V}$ 降到了 $2.5\\text{ V}$（减小了 $1.5\\text{ V}$），那 $V_2$ 的读数会增大多少伏？（答：也恰好增大 $1.5\\text{ V}$，因为两表之和等于恒定的电源电压，减小量严格等于增大量。）',
  },
  'q.phy.ohms-law.3': {
    solving_tip:
      '两条支路的电压都是 $6\\text{ V}$。分别用 $I = \\dfrac{U}{R}$ 算出各支路电流，再相加。',
    explanation:
      '①电阻 $R_1$ 与 $R_2$ 并联接在 $6\\text{ V}$ 的电源两端，根据并联电路各支路电压相等的规律，可得 $U_1 = U_2 = U_{\\text{源}} = 6\\text{ V}$。\n' +
      '②通过第一条支路 $R_1$ 的电流 $I_1 = \\dfrac{U_1}{R_1} = \\dfrac{6\\text{ V}}{15\\text{ }\\Omega} = 0.4\\text{ A}$。通过第二条支路 $R_2$ 的电流 $I_2 = \\dfrac{U_2}{R_2} = \\dfrac{6\\text{ V}}{30\\text{ }\\Omega} = 0.2\\text{ A}$。\n' +
      '③并联干路电流等于各支路电流之和，即 $I_{\\text{干}} = I_1 + I_2 = 0.4\\text{ A} + 0.2\\text{ A} = 0.6\\text{ A}$。\n' +
      '④并联总电阻 $R_{\\text{并}} = \\dfrac{R_1 R_2}{R_1 + R_2} = \\dfrac{15 \\times 30}{15 + 30}\\text{ }\\Omega = 10\\text{ }\\Omega$，干路总电流 $I_{\\text{干}} = \\dfrac{6\\text{ V}}{10\\text{ }\\Omega} = 0.6\\text{ A}$，两种解法结果完全一致，所以填 $0.6$。',
    pitfall_summary:
      '一不小心看漏“并联”当成串联，把总电阻算成 $15 + 30 = 45\\text{ }\\Omega$。记住并联总电阻“越并越小，比最小的那只支路电阻还要小”（$10\\text{ }\\Omega < 15\\text{ }\\Omega$），干路总电流一定比任意单条支路电流都大。',
    core_understanding:
      '并联时可以先算各支路电流再相加，$I_{\\text{干}} = \\dfrac{U}{R_1} + \\dfrac{U}{R_2}$。这样不用先求并联总电阻，还可以检查电流比是否等于电阻的反比（$R_1 : R_2 = 1 : 2 \\Rightarrow I_1 : I_2 = 2 : 1$）。',
    extension_tip:
      '如果在这题电路中把 $R_2$ 所在的支路开关断开，只留 $R_1 = 15\\text{ }\\Omega$ 接在 $6\\text{ V}$ 电源上，干路电流会从 $0.6\\text{ A}$ 变成多少安？（答：变成 $0.4\\text{ A}$，因为 $R_1$ 支路不受影响，只是少了 $R_2$ 支路的 $0.2\\text{ A}$。）',
  },
  'q.phy.ohms-law.4': {
    solving_tip:
      '两次用的是同一个定值电阻，阻值 $R$ 不变。先用第一组数据求 $R$，再算新电压下的电流。',
    explanation:
      '①当 $U = 3\\text{ V}$ 时 $I = 0.3\\text{ A}$，由欧姆定律变形得 $R = \\dfrac{U}{I} = \\dfrac{3\\text{ V}}{0.3\\text{ A}} = 10\\text{ }\\Omega$。\n' +
      '②定值电阻的阻值由其本身性质决定，不随两端电压增大而改变，电压变为 $U\' = 4.5\\text{ V}$ 时仍有 $R = 10\\text{ }\\Omega$。\n' +
      '③把新电压除以电阻，得到 $I\' = \\dfrac{U\'}{R} = \\dfrac{4.5\\text{ V}}{10\\text{ }\\Omega} = 0.45\\text{ A}$。\n' +
      '④电阻一定时，通过导体的电流与两端电压成正比，电压变为原来的 $\\dfrac{4.5\\text{ V}}{3\\text{ V}} = 1.5$ 倍，电流也同步变为 $0.3\\text{ A} \\times 1.5 = 0.45\\text{ A}$，所以填 $0.45$。',
    pitfall_summary:
      '审题要特别留神“增大到 $4.5\\text{ V}$”与“增大了 $4.5\\text{ V}$”的一字之差。本题是“增大到 $4.5\\text{ V}$”，即新电压就是 $4.5\\text{ V}$。若误当成“增大了”算成 $3 + 4.5 = 7.5\\text{ V}$ 就会得出错误答案 $0.75$。',
    core_understanding:
      '电阻 $R$ 不变时，电流 $I$ 与电压 $U$ 成正比（$\\dfrac{I_1}{I_2} = \\dfrac{U_1}{U_2}$），所以 $I\\text{-}U$ 图像是经过原点的直线。',
    extension_tip:
      '还是这只 $10\\text{ }\\Omega$ 的定值电阻，如果想让通过它的电流达到 $0.6\\text{ A}$，它两端需要加多大的电压？（答：$U = I R = 0.6\\text{ A} \\times 10\\text{ }\\Omega = 6\\text{ V}$。）',
  },
  'q.phy.ohms-law.5': {
    solving_tip:
      '看清分子 $6\\text{ V}$ 是哪一段的电压，分母 $10\\text{ }\\Omega$ 又是哪一段的电阻。它们对应同一段电路吗？',
    explanation:
      '①题中的 $6\\text{ V}$ 是 $R_1$ 和 $R_2$ 串联后的总电压 $U_{\\text{总}}$，而 $10\\text{ }\\Omega$ 只是 $R_1$ 的电阻。小明用 $U_{\\text{总}}$ 除以 $R_1$，电压和电阻不对应，所以算错了。\n' +
      '②串联总电阻 $R_{\\text{总}} = R_1 + R_2 = 10\\text{ }\\Omega + 20\\text{ }\\Omega = 30\\text{ }\\Omega$，串联电路总电流 $I = \\dfrac{U_{\\text{总}}}{R_{\\text{总}}} = \\dfrac{6\\text{ V}}{30\\text{ }\\Omega} = 0.2\\text{ A}$，即通过 $R_1$ 的真实电流 $I_1 = 0.2\\text{ A}$。\n' +
      '③此时 $R_1$ 分得 $U_1 = I_1 R_1 = 0.2\\text{ A} \\times 10\\text{ }\\Omega = 2\\text{ V}$，另有 $4\\text{ V}$ 分给 $R_2$。用同一段的电压和电阻算，$\\dfrac{U_1}{R_1} = \\dfrac{2\\text{ V}}{10\\text{ }\\Omega} = 0.2\\text{ A}$，结果一致。',
    pitfall_summary:
      '写公式时带上下标，写 $I_1 = \\dfrac{U_1}{R_1}$ 而不是只写 $I = \\dfrac{U}{R}$。这样就能看出 $U_1$ 还不知道，不能拿 $6\\text{ V}$ 代替。',
    core_understanding:
      '使用 $I = \\dfrac{U}{R}$ 时，电压、电流和电阻要对应同一段电路、同一时刻。不能用串联总电压除以其中一只电阻，也不能把开关通断前后的数据混用。',
    extension_tip:
      '如果把题干中的‘串联’改成‘并联’在 $6\\text{ V}$ 电源两端，那小明算的 $I_1 = \\dfrac{6\\text{ V}}{10\\text{ }\\Omega} = 0.6\\text{ A}$ 对不对？（答：那就对了。因为并联时各支路电压等于电源电压，$U_1$ 就是 $6\\text{ V}$，下标完全配对。）',
  },

  // ==================== 5. phy.electric-power ====================
  'q.phy.electric-power.1': {
    solving_tip:
      '先根据灯泡铭牌用 $R = \\dfrac{U_{\\text{额}}^2}{P_{\\text{额}}}$ 算两灯的电阻。串联时电流相等，用 $P_{\\text{实}} = I^2 R$ 比较实际功率。',
    explanation:
      '①甲灯电阻 $R_{\\text{甲}} = \\dfrac{U_{\\text{额甲}}^2}{P_{\\text{额甲}}} = \\dfrac{(6\\text{ V})^2}{6\\text{ W}} = 6\\text{ }\\Omega$。乙灯电阻 $R_{\\text{乙}} = \\dfrac{U_{\\text{额乙}}^2}{P_{\\text{额乙}}} = \\dfrac{(6\\text{ V})^2}{3\\text{ W}} = 12\\text{ }\\Omega$（额定电压相同时，额定功率小的乙灯电阻反而更大）。\n' +
      '②两灯串联在 $6\\text{ V}$ 电源上，总电阻 $R_{\\text{总}} = 6\\text{ }\\Omega + 12\\text{ }\\Omega = 18\\text{ }\\Omega$，串联电流 $I = \\dfrac{6\\text{ V}}{18\\text{ }\\Omega} = \\dfrac{1}{3}\\text{ A}$。甲灯实际功率 $P_{\\text{甲实}} = I^2 R_{\\text{甲}} = \\left(\\dfrac{1}{3}\\text{ A}\\right)^2 \\times 6\\text{ }\\Omega = \\dfrac{2}{3}\\text{ W} \\approx 0.67\\text{ W}$，乙灯实际功率 $P_{\\text{乙实}} = I^2 R_{\\text{乙}} = \\left(\\dfrac{1}{3}\\text{ A}\\right)^2 \\times 12\\text{ }\\Omega = \\dfrac{4}{3}\\text{ W} \\approx 1.33\\text{ W}$。\n' +
      '③灯泡亮暗只取决于实际功率，因为 $P_{\\text{乙实}} > P_{\\text{甲实}}$（乙灯实际功率是甲灯的 $2$ 倍），所以乙灯（$3\\text{ W}$）更亮，所以选 C。',
    pitfall_summary:
      '选 A 是只看了铭牌上的瓦数。家里的灯并联在 $220\\text{ V}$ 电源上，通常都在额定电压下工作。改成串联后电流相同，额定功率较小的灯电阻更大，反而更亮。',
    core_understanding:
      '灯泡亮不亮要看实际功率 $P_{\\text{实}}$。先用 $R = \\dfrac{U_{\\text{额}}^2}{P_{\\text{额}}}$ 求电阻。串联时电流相等，用 $P = I^2 R$，电阻大的灯亮。并联时电压相等，用 $P = \\dfrac{U^2}{R}$，电阻小的灯亮。',
    extension_tip:
      '如果家里把一只‘$220\\text{ V } 100\\text{ W}$’和一只‘$220\\text{ V } 25\\text{ W}$’的白炽灯串联后接进 $220\\text{ V}$ 家庭电路，哪只灯会更亮？它的实际功率大概是另一只的几倍？（答：$25\\text{ W}$ 的那只灯电阻是 $100\\text{ W}$ 灯的 $4$ 倍，串联时 $25\\text{ W}$ 的灯更亮，实际功率是另一只的 $4$ 倍。）',
  },
  'q.phy.electric-power.2': {
    solving_tip:
      '铭牌上写着“$220\\text{ V } 100\\text{ W}$”，实际电压却降到了 $110\\text{ V}$。功率会减半变成 $50\\text{ W}$ 吗？灯丝电阻 $R$ 不变，注意 $P = \\dfrac{U^2}{R}$ 中电压的平方。',
    explanation:
      '①已知额定电压 $U_{\\text{额}} = 220\\text{ V}$、额定功率 $P_{\\text{额}} = 100\\text{ W}$，由电功率变形公式得灯丝电阻 $R = \\dfrac{U_{\\text{额}}^2}{P_{\\text{额}}} = \\dfrac{(220\\text{ V})^2}{100\\text{ W}} = \\dfrac{48400}{100}\\text{ }\\Omega = 484\\text{ }\\Omega$。\n' +
      '②当两端实际电压降为 $U_{\\text{实}} = 110\\text{ V}$ 时，由于灯丝电阻仍为 $484\\text{ }\\Omega$ 不变，实际电功率为 $P_{\\text{实}} = \\dfrac{U_{\\text{实}}^2}{R} = \\dfrac{(110\\text{ V})^2}{484\\text{ }\\Omega} = \\dfrac{12100}{484}\\text{ W} = 25\\text{ W}$。\n' +
      '③灯丝电阻 $R$ 不变，功率比等于电压比的平方，即 $\\dfrac{P_{\\text{实}}}{P_{\\text{额}}} = \\left(\\dfrac{U_{\\text{实}}}{U_{\\text{额}}}\\right)^2 = \\left(\\dfrac{110\\text{ V}}{220\\text{ V}}\\right)^2 = \\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{4}$。所以 $P_{\\text{实}} = 100\\text{ W} \\times \\dfrac{1}{4} = 25\\text{ W}$，和前面算的一样，填 $25$。',
    pitfall_summary:
      '填 $50$ 是以为电压减半，功率就减半。电压变为原来的 $\\dfrac{1}{2}$，由 $I = \\dfrac{U}{R}$ 知电流也变为原来的 $\\dfrac{1}{2}$。功率 $P = U I$ 里有两个 $\\dfrac{1}{2}$ 相乘，所以变为原来的 $\\dfrac{1}{4}$。',
    core_understanding:
      '纯电阻用电器的阻值 $R$ 不变时，功率与电压的平方成正比，即 $\\dfrac{P_{\\text{实}}}{P_{\\text{额}}} = \\left(\\dfrac{U_{\\text{实}}}{U_{\\text{额}}}\\right)^2$。比较 $110\\text{ V}$ 与 $220\\text{ V}$、$3\\text{ V}$ 与 $6\\text{ V}$ 时，先算电压比，再平方。',
    extension_tip:
      '如果把一只标有‘$220\\text{ V } 800\\text{ W}$’的电炉丝（电阻不变）误接到了 $110\\text{ V}$ 的电源上，它的实际发热功率是多少瓦？（答：电压减半，功率变为 $\\dfrac{1}{4}$，即 $800\\text{ W} \\div 4 = 200\\text{ W}$。）',
  },
  'q.phy.electric-power.3': {
    solving_tip:
      '题目要算千瓦时（$\\text{kW}\\cdot\\text{h}$，也叫度），不用先乘 $3600$ 秒算焦耳。把功率换成千瓦（$\\text{kW}$），时间用小时（$\\text{h}$），再相乘。',
    explanation:
      '①电热水壶在额定状态下正常工作时，实际功率就等于额定功率，将其换算成千瓦得 $P = 1500\\text{ W} = \\dfrac{1500}{1000}\\text{ kW} = 1.5\\text{ kW}$。工作时间直接选用题干给出的小时数 $t = 0.4\\text{ h}$（不要混用括号里的 $24$ 分钟）。\n' +
      '②$W = P \\cdot t = 1.5\\text{ kW} \\times 0.4\\text{ h} = 0.6\\text{ kW}\\cdot\\text{h}$，也就是消耗了 $0.6$ 度电。\n' +
      '③再换一种单位检查。先算焦耳数 $W = 1500\\text{ W} \\times (24 \\times 60\\text{ s}) = 1500 \\times 1440\\text{ J} = 2.16 \\times 10^6\\text{ J}$，按 $1\\text{ kW}\\cdot\\text{h} = 3.6 \\times 10^6\\text{ J}$ 换回千瓦时得到 $\\dfrac{2.16 \\times 10^6}{3.6 \\times 10^6} = 0.6\\text{ kW}\\cdot\\text{h}$，结果相同，填 $0.6$。',
    pitfall_summary:
      '①要把 $1500\\text{ W}$ 除以 $1000$ 换成 $\\text{kW}$，不然会算成 $1500 \\times 0.4 = 600$。烧一壶水用 $600$ 度电就太多了。②也不能拿 $1.5\\text{ kW}$ 直接乘 $24$ 分钟得到 $36$，千瓦要配小时。',
    core_understanding:
      '用 $W = P t$ 时，功率和时间的单位要配套。①算焦耳用 $W(\\text{J}) = P(\\text{W}) \\times t(\\text{s})$。②算度数用 $W(\\text{kW}\\cdot\\text{h}) = P(\\text{kW}) \\times t(\\text{h})$。两者的换算关系是 $1\\text{ kW}\\cdot\\text{h} = 3.6 \\times 10^6\\text{ J}$。',
    extension_tip:
      '一台额定功率为 $100\\text{ W}$（即 $0.1\\text{ kW}$）的液晶电视机，连续正常开机工作 $10$ 小时，正好消耗几度电？（答：$0.1\\text{ kW} \\times 10\\text{ h} = 1\\text{ kW}\\cdot\\text{h}$，正好 $1$ 度电。）',
  },
  'q.phy.electric-power.4': {
    solving_tip:
      '①实际转数除以每度电的转数（$\\dfrac{150}{3000}$），就是用电量（$\\text{kW}\\cdot\\text{h}$）。②把时间换成小时（$\\dfrac{2}{60}\\text{ h}$），用电量除以时间得到千瓦数，再乘 $1000$ 换成瓦（$\\text{W}$）。',
    explanation:
      '①“$3000\\text{ r/(kW}\\cdot\\text{h)}$”表示每消耗 $1\\text{ kW}\\cdot\\text{h}$ 电能，转盘就转 $3000$ 转。实际转了 $150$ 转，所以消耗的电能是 $W = \\dfrac{150}{3000}\\text{ kW}\\cdot\\text{h} = 0.05\\text{ kW}\\cdot\\text{h}$。\n' +
      '②把分钟换成小时，得到 $t = 2\\text{ min} = \\dfrac{2}{60}\\text{ h} = \\dfrac{1}{30}\\text{ h}$。\n' +
      '③用电能除以时间，算出功率并换成瓦，$P = \\dfrac{W}{t} = \\dfrac{0.05\\text{ kW}\\cdot\\text{h}}{\\frac{1}{30}\\text{ h}} = 0.05 \\times 30\\text{ kW} = 1.5\\text{ kW} = 1500\\text{ W}$。\n' +
      '④也可以用焦耳和秒计算，$W = 0.05 \\times 3.6 \\times 10^6\\text{ J} = 1.8 \\times 10^5\\text{ J}$，$t = 2 \\times 60\\text{ s} = 120\\text{ s}$，$P = \\dfrac{1.8 \\times 10^5\\text{ J}}{120\\text{ s}} = 1500\\text{ W}$。家用电热水壶的功率在 $1500\\text{ W}$ 左右很常见，所以填 $1500$。',
    pitfall_summary:
      '①算出 $1.5\\text{ kW}$ 后要换成 $\\text{W}$，不能直接填 $1.5$。②要把 $2\\text{ min}$ 除以 $60$ 换成小时，不能直接算 $0.05 \\div 2$。③用实际转数除以每度电的转数，不要写反成 $3000 \\div 150$。',
    core_understanding:
      '电能表可能标转数 $\\text{r/(kW}\\cdot\\text{h)}$，也可能标脉冲数 $\\text{imp/(kW}\\cdot\\text{h)}$。先算用电量 $W = \\dfrac{n}{N}\\text{ kW}\\cdot\\text{h}$，再算功率 $P(\\text{kW}) = \\dfrac{W(\\text{kW}\\cdot\\text{h})}{t(\\text{h})}$。算出 $\\text{kW}$ 后乘 $1000$ 就得到 $\\text{W}$。',
    extension_tip:
      '如果还是小芳家这只标有‘$3000\\text{ r/(kW}\\cdot\\text{h)}$’的电能表，只开一台实际功率为 $1000\\text{ W}$（$1\\text{ kW}$）的电吹风工作 $6\\text{ min}$（即 $0.1\\text{ h}$），转盘会转多少转？（答：消耗 $1\\text{ kW} \\times 0.1\\text{ h} = 0.1\\text{ kW}\\cdot\\text{h}$，转盘转 $0.1 \\times 3000 = 300$ 转。）',
  },
  'q.phy.electric-power.5': {
    solving_tip:
      '看下一步要用哪个量：读铭牌 $\\rightarrow$ 求灯丝电阻 $R$ $\\rightarrow$ 代入实际电压求功率 $\\rightarrow$ 用电压比检查。',
    explanation:
      '①从铭牌“$6\\text{ V } 3\\text{ W}$”读出额定电压 $U_{\\text{额}} = 6\\text{ V}$ 和额定功率 $P_{\\text{额}} = 3\\text{ W}$，所以先做 e1。\n' +
      '②忽略温度影响，灯丝电阻不变。用 e2 算出电阻 $R = \\dfrac{U_{\\text{额}}^2}{P_{\\text{额}}} = \\dfrac{(6\\text{ V})^2}{3\\text{ W}} = 12\\text{ }\\Omega$。\n' +
      '③接到 $U_{\\text{实}} = 3\\text{ V}$ 的电源上，用 e3 算实际功率 $P_{\\text{实}} = \\dfrac{U_{\\text{实}}^2}{R} = \\dfrac{(3\\text{ V})^2}{12\\text{ }\\Omega} = 0.75\\text{ W}$。\n' +
      '④用 e4 检查。实际电压 $3\\text{ V}$ 是额定电压 $6\\text{ V}$ 的一半，实际功率应是额定功率的 $\\dfrac{1}{4}$，即 $3\\text{ W} \\times \\dfrac{1}{4} = 0.75\\text{ W}$。顺序为 e1 $\\rightarrow$ e2 $\\rightarrow$ e3 $\\rightarrow$ e4。',
    pitfall_summary:
      'e3 不能排在 e2 前面。还没算出电阻是 $12\\text{ }\\Omega$，就不能直接除以 $12\\text{ }\\Omega$。也别用额定电流 $I_{\\text{额}} = 0.5\\text{ A}$ 乘实际电压 $3\\text{ V}$，错算成 $1.5\\text{ W}$。电压变了，电流也会变。',
    core_understanding:
      '忽略温度影响时，可以这样算：铭牌（$U_{\\text{额}}, P_{\\text{额}}$）$\\xrightarrow{R = U_{\\text{额}}^2 / P_{\\text{额}}}$ 电阻 $R$ $\\xrightarrow{P_{\\text{实}} = U_{\\text{实}}^2 / R}$ 实际功率 $P_{\\text{实}}$。额定值和灯丝电阻 $R$ 不变，实际电流、实际功率会随电压变化。',
    extension_tip:
      '如果把这只‘$6\\text{ V } 3\\text{ W}$’（电阻 $12\\text{ }\\Omega$）的小灯泡与一个 $6\\text{ }\\Omega$ 的定值电阻串联后接在 $9\\text{ V}$ 电源上，这只小灯泡能正常发光吗？（答：总电阻 $12 + 6 = 18\\text{ }\\Omega$，电流 $9 \\div 18 = 0.5\\text{ A}$，灯泡分压 $0.5 \\times 12 = 6\\text{ V} = U_{\\text{额}}$，恰好能正常发光。）',
  },
};

const EXTRA_QUESTIONS: Question[] = [
  // ==================== 1. phy.circuit-series-parallel (.6, .7, .8, .9) ====================
  {
    id: 'q.phy.circuit-series-parallel.6',
    topic_id: 'phy.circuit-series-parallel',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '在电源电压恒为 $4.5\\text{ V}$ 的串联电路中，定值电阻 $R_1$、小灯泡 $L$、电流表 $A$ 和开关 $S$ 依次串联，电压表 $V$ 并联在小灯泡 $L$ 的两端。闭合开关 $S$ 后，发现小灯泡 $L$ 不发光，电流表 $A$ 的示数为 $0$，而电压表 $V$ 的示数接近 $4.5\\text{ V}$。若电路中只有一处元件发生故障，该故障是？',
    options: [
      { key: 'A', label: '小灯泡 $L$ 发生断路（如灯丝烧断）' },
      {
        key: 'B',
        label: '小灯泡 $L$ 发生短路',
        misconception: '若小灯泡 L 短路，L 两端相当于一段导线，并联在它两端的电压表示数应为 0，且电路通过 R1 仍有较大电流，电流表会有明显示数。',
      },
      {
        key: 'C',
        label: '定值电阻 $R_1$ 发生断路',
        misconception: '如果 R1 断路，电压表就有一端连不到电源，读数也会变成 0。',
      },
      {
        key: 'D',
        label: '定值电阻 $R_1$ 发生短路',
        misconception: '若 R1 短路，4.5 V 电源电压全部加在完好的小灯泡 L 上，电流表会有示数且小灯泡会发光（甚至过亮烧坏）。',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '①电流表读 $0$，先考虑断路。若有明显读数，再看哪里短路了。②电压表读数接近电源电压时，先检查它两端接的元件是否断路。',
    explanation:
      '①电流表读 $0$。如果像 B、D 那样发生局部短路，电路里仍有电流。现在读数为 $0$，灯也不亮，说明电路有断路。\n' +
      '②电压表读数接近 $4.5\\text{ V}$，说明它的接线柱能经过定值电阻 $R_1$、电流表 $A$ 和开关 $S$ 连到电源两极。所以 $R_1$ 没断路，排除 C。\n' +
      '③如果 $L$ 的灯丝断了，电流就只能经过内阻很大的电压表。电流几乎为 $0$，电压表读数接近电源电压 $4.5\\text{ V}$，与题意相符。所以 $L$ 断路，选 A。',
    pitfall_summary:
      '别把 $L$ 断路和 $L$ 短路看反。短路时灯泡两端相当于导线，电压为 $0$。灯丝断开时，电压表串进电路，读数接近电源电压。',
    core_understanding:
      '电压表接在 $L$ 两端，只有一处故障时，可以这样看。①$A$ 无示数、$V$ 接近电源电压 $\\Rightarrow$ $L$ 断路。②$A$ 和 $V$ 都无示数 $\\Rightarrow$ 其余部分（如 $R_1$、电流表或开关）断路。③$A$ 有示数、$V$ 无示数 $\\Rightarrow$ $L$ 短路。',
    extension_tip:
      '还是这个电路，闭合开关后电流表有明显读数，小灯泡 $L$ 却不亮，电压表读数变成了 $0\\text{ V}$。这回是哪里出了故障？（答：小灯泡 $L$ 发生了局部短路。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'Series fault diagnosis: I = 0 implies open circuit; V across L reading ~4.5 V (source voltage) proves outer path via R1 and A to battery poles is intact, so L itself is open-circuited.',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.phy.circuit-series-parallel.7',
    topic_id: 'phy.circuit-series-parallel',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '宾馆客房门口有一个插房卡取电的卡槽，它相当于一个开关：拔出房卡时，房间里的电灯、电视机和空调都不能工作；插入房卡后，这些用电器又可以各自单独开关、互不影响。那么，房卡卡槽这个开关与房间里的电视机之间是____联的。（填“串”或“并”）',
    accepted_answers: ['串', '串联', '串联的', '是串联', '是串联的', '串连'],
    placeholder: '填“串”或“并”',
    misconception_hint:
      '拔出房卡，电视机就断电。想想流过电视机的电流是否必须经过卡槽开关。',
    solving_tip:
      '问的是卡槽开关和电视机，不是电灯和电视机。拔卡后，哪几条支路会断电？',
    explanation:
      '①插卡后电灯、电视机、空调可以各自单独开关、互不影响，说明它们彼此并联，分别位于不同的支路上。\n' +
      '②拔卡后所有用电器都停了，说明卡槽开关能切断所有支路的电流。它装在干路上，是房间的总开关。\n' +
      '③电视机支路的电流也要经过卡槽开关。开关断开，电视机就没有电流。只看电视机这条路，开关和电视机串联，填“串”。',
    pitfall_summary:
      '填“并”是想到了房间里的用电器彼此并联。卡槽开关却装在干路上，流过电视机的电流必须经过它。',
    core_understanding:
      '干路开关控制所有支路，支路开关只控制本支路。判断用电器之间的接法，还要看它们能不能独立工作。',
    extension_tip:
      '房间里的床头灯有自己的开关，断开床头灯开关，电视机还能继续工作吗？为什么？（答：能。床头灯开关只装在床头灯所在的支路上，只控制床头灯，不影响并联在另一条支路上的电视机。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'A switch that cuts power to every appliance must lie on the trunk line; the TV branch current must pass through it, so the card-slot switch and the TV are in series (answer: 串).',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.phy.circuit-series-parallel.8',
    topic_id: 'phy.circuit-series-parallel',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '面对一张画有电源、闭合开关、两只灯泡 $L_1$ 和 $L_2$、电流表 $A$ 以及电压表 $V$ 的复杂电路图，运用“去表法”规范识别电路连接方式及电表测量对象时，正确的操作顺序是：',
    items: [
      {
        id: 'c3',
        label: '根据电流路径条数定连接：只有一条路径依次穿过两灯为串联；出现分叉分别穿过两灯再汇合为并联',
      },
      {
        id: 'c1',
        label: '先去表简化电路：把内阻极大的电压表 V 当作断路暂时擦掉，把内阻极小的电流表 A 当作导线连直',
      },
      {
        id: 'c4',
        label: '把电表原位放回：电流表串在哪条路就测谁的电流；电压表两脚抱住不含电源的哪段用电器就测谁的电压',
      },
      {
        id: 'c2',
        label: '在简化图上描电流：从电源正极出发，顺着闭合开关、导线和灯泡，描出回到电源负极的所有流通路径',
      },
    ],
    correct_order: ['c1', 'c2', 'c3', 'c4'],
    misconception_hint: '电压表内阻很大，几乎没有电流通过。画电流经过的路线时，不要把它当成一条普通支路。',
    solving_tip:
      '先在图上暂时去掉电表 $\\rightarrow$ 画出电流怎么走 $\\rightarrow$ 判断串并联 $\\rightarrow$ 放回电表，看各测什么。',
    explanation:
      '①先做 c1。把电压表看成断路，暂时擦掉，把电流表看成导线，直接连起来。\n' +
      '②再做 c2。从电源正极出发，画出电流经过哪些元件回到负极。\n' +
      '③接着做 c3。电流依次通过两灯就是串联，分两路经过两灯再汇合就是并联。\n' +
      '④最后做 c4，放回电表。看电流表串在哪条路，再看电压表接在哪一段的两端，找不含电源的那段。顺序是 c1 $\\rightarrow$ c2 $\\rightarrow$ c3 $\\rightarrow$ c4。',
    pitfall_summary:
      '最常见的失误是跳过 c1 直接在原图描电流（把 c2 排在第一），结果顺着电压表也描出一条分支，把原本纯正的串联电路误判成了并联电路。',
    core_understanding:
      '理想电压表电阻无穷大，电流过不去。理想电流表电阻为零，可以当作导线。先这样简化电路图，再放回电表看测量对象。',
    extension_tip:
      '还原电压表时，如果发现电压表左右两根引线一头接在 $L_1$ 和电源正极之间，另一头接在 $L_1$ 和 $L_2$ 之间（两灯串联），它测的是 $L_1$ 还是 $L_2$ 的电压？（答：测 $L_1$ 的电压，因为电压表两脚之间不含电源的那一侧只抱住了 $L_1$。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'Standard meter-removal workflow: c1 (remove V as open, A as wire) -> c2 (trace current paths + to -) -> c3 (classify series vs parallel) -> c4 (restore meters to identify measured targets).',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.phy.circuit-series-parallel.9',
    topic_id: 'phy.circuit-series-parallel',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '生活中的智能控制电路都是通过开关与用电器的串、并联及局部短接实现的。请将左侧四种生活控制需求与右侧正确的电路连接设计方案（电源电压均合适）一一配对：',
    left_items: [
      {
        id: 'l1',
        label: '击剑裁判电路：甲方击中（$S_1$ 闭合）或乙方击中（$S_2$ 闭合），只要任一方击中，指示灯 $L$ 即亮起',
      },
      {
        id: 'l2',
        label: '电动车安全启动电路：必须打开电源锁（$S_1$ 闭合）且同时捏住刹车（$S_2$ 闭合），电动机 $M$ 才工作',
      },
      {
        id: 'l3',
        label: '车门未关提醒电路：车门关紧压下开关（$S$ 闭合）时提醒灯 $L$ 熄灭；车门未关好开关弹开（$S$ 断开）时提醒灯 $L$ 发光',
      },
      {
        id: 'l4',
        label: '浴室照明与换气电路：总开关 $S_1$ 断开时全部断电；$S_1$ 闭合后照明灯 $L$ 即亮，换气扇 $M$ 由 $S_2$ 单独控制',
      },
    ],
    right_options: [
      {
        id: 'r1',
        label: '保护电阻 $R_0$ 与灯 $L$ 串联接入电源，开关 $S$ 直接并联在灯 $L$ 两端',
      },
      {
        id: 'r2',
        label: '总开关 $S_1$ 接在干路上，灯 $L$ 单独为一条支路，开关 $S_2$ 与换气扇 $M$ 串联在另一条并联支路上',
      },
      {
        id: 'r3',
        label: '开关 $S_1$、开关 $S_2$ 与电动机 $M$ 依次串联在同一条无分支电路中',
      },
      {
        id: 'r4',
        label: '开关 $S$ 直接并联在电源正、负两极之间，再与灯 $L$ 并联',
      },
      {
        id: 'r5',
        label: '开关 $S_1$ 与开关 $S_2$ 并联后，再整体与指示灯 $L$ 串联接入电源',
      },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r5' },
      { left_id: 'l2', right_id: 'r3' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r2' },
    ],
    misconception_hint:
      '任一开关闭合灯就亮，两开关并联。都闭合才亮，两开关串联。如果开关闭合灯反而灭，要看灯是否被短接，干路上有没有保护电阻。',
    solving_tip:
      '①任一闭合就通，开关并联。②都闭合才通，开关串联。③闭合后灯灭，看看灯是否被短接，有没有串联保护电阻 $R_0$。④总开关在干路，各自的开关在支路。',
    explanation:
      '①击剑时甲或乙击中都能接通指示灯（l1 $\\rightarrow$ r5）。所以 $S_1$ 和 $S_2$ 并联，再与灯 $L$ 串联。\n' +
      '②电动车要同时满足两个条件才能启动（l2 $\\rightarrow$ r3）。任一开关断开都要切断电流，所以 $S_1$、$S_2$ 与电动机 $M$ 串联。\n' +
      '③关上车门，开关闭合，灯反而灭了（l3 $\\rightarrow$ r1）。开关 $S$ 并联在灯 $L$ 两端，闭合 $S$ 时电流绕过 $L$。串联的保护电阻 $R_0$ 能防止电源短路，r4 少了它，可能烧坏电源。\n' +
      '④浴室里（l4 $\\rightarrow$ r2），$S_1$ 断开就全断电，说明 $S_1$ 在干路。$S_1$ 闭合后灯亮，换气扇由 $S_2$ 单独控制，所以灯和换气扇并联，$S_2$ 只串在换气扇支路上。',
    pitfall_summary:
      'l3 选 r4 是只看到了闭合开关能让灯灭。要是少了串联的保护电阻 $R_0$，闭合开关就直接连通电源两极，造成短路。',
    core_understanding:
      '①任一开关闭合即可 $=$ 并联。②都要闭合 $=$ 串联。③闭合灯灭、断开灯亮 $=$ 开关并在灯两端，干路串联保护电阻 $R_0$。④既能一起控制又能分别控制 $=$ 干路总开关 $+$ 各支路开关。',
    extension_tip:
      '商场自动扶梯有‘急停按钮’：扶梯上下两端各有一个急停开关，只要按下任意一端使该处开关断开，扶梯电机就立刻停转。这两个急停开关是串联还是并联？（答：串联。只要断开任一处整条电路就断电停机。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'Circuit design logic: OR gate (l1) = parallel switches S1||S2 in series with L (r5); AND gate (l2) = S1, S2, M in series (r3); inverted door alarm (l3) = R0 in series with L and S across L for safe local short (r1, whereas r4 shorts battery); trunk + branch control (l4) = S1 on trunk, L branch parallel to S2+M branch (r2).',
    },
    verify: V_EXTRA,
  },

  // ==================== 2. phy.current-voltage-rules (.6, .7, .8, .9) ====================
  {
    id: 'q.phy.current-voltage-rules.6',
    topic_id: 'phy.current-voltage-rules',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '在探究串联电路电压规律的实验中，灯泡 $L_1$ 与 $L_2$ 串联在电源两端，电路连接无误。所用的两只电压表都是实验室常用的双量程电压表（$0\\sim 3\\text{ V}$ 和 $0\\sim 15\\text{ V}$）：电压表 $V_1$ 并联在电源两端测总电压，电压表 $V_2$ 并联在灯泡 $L_2$ 两端测 $L_2$ 两端的电压。闭合开关后两灯均发光，发现 $V_1$ 和 $V_2$ 的指针偏转角度完全相同，且 $V_2$ 的示数为 $1.8\\text{ V}$。此时灯泡 $L_1$ 两端的电压是多少伏？',
    unit: 'V',
    input_hint: '只填数字，可填整数或小数',
    correct_value: '7.2',
    solving_tip:
      '两表指针偏转角度一样，但总电压比分电压大，所以 $V_1$ 用 $0\\sim 15\\text{ V}$ 大量程，$V_2$ 用 $0\\sim 3\\text{ V}$ 小量程。同一刻度的大量程读数是小量程的 $5$ 倍。',
    explanation:
      '①在串联电路中，总电压 $U_{\\text{总}} = U_1 + U_2 > U_2$。既然测总电压的 $V_1$ 与测 $L_2$ 分压的 $V_2$ 指针偏转角度相同，说明 $V_1$ 选的一定是 $0\\sim 15\\text{ V}$ 大量程，$V_2$ 选的是 $0\\sim 3\\text{ V}$ 小量程。\n' +
      '②两种量程的读数相差一个倍数，倍数是 $5 : 1$。大量程满偏 $15\\text{ V}$，每小格 $0.5\\text{ V}$。小量程满偏 $3\\text{ V}$，每小格 $0.1\\text{ V}$。同一刻度的读数相差 $\\dfrac{15}{3} = 5$ 倍，已知 $U_2 = 1.8\\text{ V}$，所以总电压 $U_{\\text{总}} = 5 \\times 1.8\\text{ V} = 9\\text{ V}$。\n' +
      '③求 $L_1$ 两端的电压，得 $U_1 = U_{\\text{总}} - U_2 = 9\\text{ V} - 1.8\\text{ V} = 7.2\\text{ V}$。检查分压比 $U_1 : U_2 = 7.2 : 1.8 = 4 : 1$，且 $7.2\\text{ V} + 1.8\\text{ V} = 9\\text{ V}$，正好是 $1.8\\text{ V}$ 的 $5$ 倍，所以填 $7.2$。',
    pitfall_summary:
      '①大量程读数 $9\\text{ V}$ 是总电压，不能直接填 $9$。减去 $L_2$ 的 $1.8\\text{ V}$，才是 $L_1$ 的电压。②不要把量程比记成 $10$ 倍或 $3$ 倍，实际是 $15 \\div 3 = 5$ 倍。',
    core_understanding:
      '这两种电表同一刻度的读数比都是 $5$。电压表 $0\\sim 15\\text{ V}$ 与 $0\\sim 3\\text{ V}$ 的比是 $5 : 1$，电流表 $0\\sim 3\\text{ A}$ 与 $0\\sim 0.6\\text{ A}$ 的比也是 $5 : 1$。总量是其中一部分的 $5$ 倍，另一部分就是它的 $5 - 1 = 4$ 倍。',
    extension_tip:
      '在这道题里，不用算具体伏数，你能直接说出灯泡 $L_1$ 两端电压 $U_1$ 与灯泡 $L_2$ 两端电压 $U_2$ 的比值 $U_1 : U_2$ 是几比几吗？（答：$4 : 1$，不要答成 $5 : 1$，因为 $5$ 份是总电压，$L_2$ 占 $1$ 份，$L_1$ 就占剩下的 $4$ 份。）',
    math_check: {
      kind: 'rational_eval',
      expression: '1.8 * (15 / 3) - 1.8',
      expected: '36/5',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.phy.current-voltage-rules.7',
    topic_id: 'phy.current-voltage-rules',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '小华探究“串联电路中电压的规律”：他把两只规格相同的小灯泡 $L_1$、$L_2$ 串联接在电源上，测得 $L_1$ 两端电压 $U_1 = 1.5\\text{ V}$、$L_2$ 两端电压 $U_2 = 1.5\\text{ V}$、电源两端总电压 $U = 3\\text{ V}$，于是得出结论：“串联电路中各部分电路两端的电压相等，且总电压等于各部分电压之和。”对小华的探究过程，下列评价或改进最合理的是？',
    options: [
      {
        key: 'A',
        label: '数据与结论完全吻合，结论正确，无需改进',
        misconception: '只凭一组数据、且用的是两只相同规格的灯泡，“各部分电压相等”只是规格相同造成的巧合，结论具有偶然性，不是普遍规律。',
      },
      {
        key: 'B',
        label: '应把电压表换成 $0\\sim 15\\text{ V}$ 的大量程重新测量',
        misconception: '3 V 以内的电压用 0~3 V 小量程测量更精确，换大量程只会让读数更粗略，与结论是否具有普遍性无关。',
      },
      {
        key: 'C',
        label: '应换用规格不同的小灯泡多次实验；“各部分电压相等”这一结论不具有普遍性',
      },
      {
        key: 'D',
        label: '应把两只灯泡改成并联再测一次，看结论是否相同',
        misconception: '本实验探究的是串联电路的电压规律，改成并联就换了研究对象，并联的数据不能用来检验串联电路的结论。',
      },
    ],
    correct_option: 'C',
    solving_tip:
      '评价探究实验先追问两句：“数据有几组？器材是不是特殊的？”只测了一组数据、又恰好用了两只相同规格的灯泡，得出的“相等”很可能只是巧合，要换器材、多做几次再下结论。',
    explanation:
      '①两只灯泡规格相同、电阻相同，串联时分得的电压必然相等，所以 $U_1 = U_2$ 只是这次器材特殊造成的特例，并不能说明所有串联电路都如此。\n' +
      '②要得出普遍规律，必须换用不同规格的灯泡进行多次实验、获得多组数据。例如换用不同规格的灯泡后可能测得 $U_1 = 1.0\\text{ V}$、$U_2 = 2.0\\text{ V}$、$U = 3.0\\text{ V}$，此时 $U_1 \\neq U_2$，但仍满足 $U = U_1 + U_2$。\n' +
      '③A 忽视了偶然性。B 换大量程反而降低精度，与结论可靠性无关。D 改成并联就换了研究对象。故最合理的是 C。',
    pitfall_summary:
      '最容易被“数据与结论完全吻合”迷惑而选 A。记住：结论要靠多组、不同规格器材的数据来支撑。串联电路中普遍成立的是“总电压等于各部分电压之和”，“各部分电压相等”只在两灯规格相同时才成立。',
    core_understanding:
      '物理探究中归纳规律的通用要求：换用不同规格的器材、进行多次实验、得到多组数据，才能避免偶然性、得出普遍规律。串联电路普遍成立的是 $U = U_1 + U_2$，而 $U_1 = U_2$ 只是特例。',
    extension_tip:
      '如果小华换用两只不同规格的灯泡后，测得 $L_1$ 两端电压为 $1.2\\text{ V}$、总电压仍为 $3\\text{ V}$，那么 $L_2$ 两端的电压是多少伏？（答：$U_2 = 3\\text{ V} - 1.2\\text{ V} = 1.8\\text{ V}$，两灯电压不相等，但仍满足总电压等于各部分电压之和。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'Inductive experiment design: a single data set taken with two identical lamps cannot establish U1 = U2 as a general law; lamps of different specifications and repeated trials are required (option C). U = U1 + U2 is the general series rule.',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.phy.current-voltage-rules.8',
    topic_id: 'phy.current-voltage-rules',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '一个封闭的电路暗盒表面只露出两只正在发光的小灯泡 $L_1$ 和 $L_2$（盒内仅有电源、导线和闭合开关）。为了判断这两只灯泡是串联还是并联，某同学提出了以下五种检验推断，其中一定正确的有哪些？（多选）',
    options: [
      { key: 'A', label: '若用电流表测得通过两灯的电流不相等（$I_1 \\neq I_2$），则两灯一定不是串联' },
      {
        key: 'B',
        label: '若用电流表测得通过两灯的电流相等（$I_1 = I_2$），则两灯一定是串联',
        misconception: '只想到串联时电流相等。要是 L1 和 L2 规格相同，并联时电流也相等。',
      },
      { key: 'C', label: '若用电压表测得两灯两端的电压不相等（$U_1 \\neq U_2$），则两灯一定不是并联' },
      {
        key: 'D',
        label: '若用电压表测得两灯两端的电压相等（$U_1 = U_2$），则两灯一定是并联',
        misconception: '只想到并联时电压相等。要是 L1 和 L2 规格相同，串联时平分总电压，电压也相等。',
      },
      { key: 'E', label: '若从灯座上拧下灯泡 $L_1$，观察到灯泡 $L_2$ 依然继续发光，则两灯一定是并联' },
    ],
    correct_options: ['A', 'C', 'E'],
    misconception_hint: '想想两只规格相同的灯泡。串联时电压相等吗？并联时电流相等吗？',
    solving_tip:
      '先看电流或电压不相等时能排除哪种接法。如果相等，再想想两只灯泡规格相同的情况。',
    explanation:
      '①串联时电流相等，测得 $I_1 \\neq I_2$ 就只能是并联，A 对。如果 $I_1 = I_2$，也可能是两只同规格的灯泡并联，所以 B 错。\n' +
      '②并联时电压相等，测得 $U_1 \\neq U_2$ 就只能是串联，C 对。如果 $U_1 = U_2$，也可能是两只同规格的灯泡串联，所以 D 错。\n' +
      '③拧下 $L_1$，让 $L_1$ 断路，$L_2$ 仍能亮，说明两灯各有一条通路，是并联，E 对。选 A、C、E。',
    pitfall_summary:
      '串联时有 $\\Rightarrow I_1 = I_2$，不能反过来说 $I_1 = I_2 \\Rightarrow$ 串联，B 就错在这里。并联时有 $\\Rightarrow U_1 = U_2$，也不能反过来说 $U_1 = U_2 \\Rightarrow$ 并联，所以 D 错。',
    core_understanding:
      '两灯的电流不等，只能是并联。电压不等，只能是串联。电流和电压都相等时，可以想想拧下一只，另一只还能不能亮。',
    extension_tip:
      '如果不用拧灯泡，只准测数据，当你测出通过两灯的电流相等（$I_1 = I_2 = 0.3\\text{ A}$）时，再补测哪一个位置的电流，就能百分百确定它们是串联还是并联？（答：补测电源出口处的干路总电流。若总电流也是 $0.3\\text{ A}$ 则是串联，若总电流是 $0.6\\text{ A}$ 则是并联。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'Logical contrapositives in 2-lamp black box: I1 != I2 => not series (A); U1 != U2 => not parallel (C); removing L1 leaves L2 lit => independent branches => parallel (E). Identical lamps defeat B and D.',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.phy.current-voltage-rules.9',
    topic_id: 'phy.current-voltage-rules',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '某串联实验电路按顺时针方向依次连接成单一闭合回路：电源正极 $\\rightarrow$ 开关 $S$ $\\rightarrow$ 灯泡 $L_1$ $\\rightarrow$ 节点 $a$ $\\rightarrow$ 灯泡 $L_2$ $\\rightarrow$ 电流表 $A$ $\\rightarrow$ 节点 $b$ $\\rightarrow$ 电源负极。电源由 $4$ 节每节电压恒为 $1.5\\text{ V}$ 的新干电池串联组成；电压表 $V$ 画在电路图最左侧，其两根引线分别接在节点 $a$ 和节点 $b$ 上（即节点 $a$、$b$ 之间的左半圈包含电源、开关 $S$ 和 $L_1$，右半圈只包含 $L_2$ 和电流表 $A$）。闭合开关 $S$ 后两灯均发光，测得电流表 $A$ 示数为 $0.3\\text{ A}$，电压表 $V$ 示数为 $2.5\\text{ V}$。小宇求“通过 $L_1$ 的电流 $I_1$ 和 $L_1$ 两端电压 $U_1$”的四步推导如下，请找出他第一步出错的位置并选出正确改法：',
    steps: [
      {
        id: 's1',
        label: '第一步（求串联电池组总电压）：$4$ 节 $1.5\\text{ V}$ 新干电池串联，电源总电压等于各节电池电压之和，即 $U_{\\text{总}} = 4 \\times 1.5\\text{ V} = 6\\text{ V}$。',
      },
      {
        id: 's2',
        label: '第二步（求通过 $L_1$ 的电流）：去表后闭合回路只有唯一一条电流路径，$L_1$ 与 $L_2$ 串联，由串联电路电流处处相等得 $I_1 = I_A = 0.3\\text{ A}$。',
      },
      {
        id: 's3',
        label: '第三步（判电压表测量对象并定出 $U_1$）：因电压表 $V$ 画在电路图左侧且紧挨左半圈的 $L_1$，判定电压表测的是 $L_1$ 两端的电压，得 $U_1 = 2.5\\text{ V}$。',
      },
      {
        id: 's4',
        label: '第四步（求另一灯分压并核对）：由串联分压关系算得 $L_2$ 两端电压 $U_2 = U_{\\text{总}} - U_1 = 6\\text{ V} - 2.5\\text{ V} = 3.5\\text{ V}$，汇总得 $I_1 = 0.3\\text{ A}$、$U_1 = 2.5\\text{ V}$。',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label: '节点 $a$、$b$ 左半圈包含电源和 $L_1$，电压表示数应为两者之和，故应改算为 $U_1 = 6\\text{ V} + 2.5\\text{ V} = 8.5\\text{ V}$',
        math_value: '8.5',
        misconception: '误把左半圈电源电压与灯泡分压直接相加。串联电路中任一部分电路两端的分压都必须小于电源总电压 6 V。',
      },
      {
        key: 'B',
        label: '应看节点 $a$、$b$ 间不含电源的右半圈（电流表相当于导线不分压），故电压表实测 $L_2$ 电压 $U_2 = 2.5\\text{ V}$，进而得 $U_1 = U_{\\text{总}} - U_2 = 6\\text{ V} - 2.5\\text{ V} = 3.5\\text{ V}$',
        math_value: '3.5',
      },
      {
        key: 'C',
        label: '右半圈包含 $L_2$ 和电流表 $A$ 两个元件平分 $2.5\\text{ V}$，故 $U_2 = 1.25\\text{ V}$，应改算为 $U_1 = 6\\text{ V} - 1.25\\text{ V} = 4.75\\text{ V}$',
        math_value: '4.75',
        misconception: '误以为电流表也会分走一半电压。电流表内阻极小相当于裸导线，两端电压几乎为 0，2.5 V 全部是 L2 两端的电压。',
      },
      {
        key: 'D',
        label: '两只灯泡串联接入电路必定平分电源总电压，电压表读数存在误差，应直接改算为 $U_1 = 6\\text{ V} \\div 2 = 3\\text{ V}$',
        math_value: '3',
        misconception: '误把“两灯规格相同时分压相等”的特例当成串联普遍规律。规格不同的灯泡串联时分得的电压并不相等。',
      },
    ],
    correct_option: 'B',
    misconception_hint:
      '电压表画在左边，不一定测左边的灯。看 a、b 之间哪一边不含电源。',
    solving_tip:
      '找出电压表接的两个点 $a$、$b$。沿不含电源的那一边走，看看经过了哪只灯。',
    explanation:
      '①s1、s2 都对。$4$ 节 $1.5\\text{ V}$ 干电池串联，总电压 $U_{\\text{总}} = 4 \\times 1.5\\text{ V} = 6\\text{ V}$。暂时去掉电压表，两灯串联，电流相等，所以 $I_1 = I_A = 0.3\\text{ A}$。\n' +
      '②s3 第一次出错。电压表画得离 $L_1$ 近，不等于测 $L_1$。从 $a$ 到 $b$，左边有电源和 $L_1$，右边只有灯泡 $L_2$ 和电流表 $A$。电流表可以看成导线，所以测的是 $L_2$ 两端的电压，即 $U_2 = 2.5\\text{ V}$。\n' +
      '③用总电压减去已知电压，得 $U_1 = U_{\\text{总}} - U_2 = 6\\text{ V} - 2.5\\text{ V} = 3.5\\text{ V}$。检查一下，$3.5\\text{ V} + 2.5\\text{ V} = 6\\text{ V}$。左边电源电压 $6\\text{ V}$ 减去 $L_1$ 分得的 $3.5\\text{ V}$，也等于 $a$、$b$ 间的电压 $2.5\\text{ V}$。所以 s3 错，改法选 B。',
    pitfall_summary:
      '测右侧灯泡 $L_2$ 的电压表也能画在左边，跨过电源和 $L_1$。别看电表离谁近，要看导线接到哪两个点 $a$、$b$。',
    core_understanding:
      '电压表的接线柱把单回路分成两段。有电源的一段要算 $U_{\\text{总}} - U_{\\text{他}}$。看不含电源的一段，把电流表当导线，剩下的就是电压表测的用电器。',
    extension_tip:
      '在这道题里，我们已经知道通过两灯的电流都是 $0.3\\text{ A}$，且 $L_1$ 分得 $3.5\\text{ V}$、$L_2$ 分得 $2.5\\text{ V}$，哪只灯泡发光更亮？（答：$L_1$ 更亮。因为两灯电流相等，$L_1$ 分得的电压更大，实际功率 $P = UI$ 更大。）',
    math_check: {
      kind: 'rational_eval',
      expression: '4 * 1.5 - 2.5',
      expected: '7/2',
    },
    verify: V_EXTRA,
  },

  // ==================== 3. phy.resistance-rheostat (.6, .7, .8, .9) ====================
  {
    id: 'q.phy.resistance-rheostat.6',
    topic_id: 'phy.resistance-rheostat',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '一根粗细均匀的金属电阻丝，在常温下的电阻为 $9\\text{ }\\Omega$。现用拉丝机将这根金属丝均匀拉长到原来长度的 $2$ 倍（拉伸前后金属丝的总体积和温度均保持不变），拉长后这根金属丝的电阻变为多少欧？',
    unit: 'Ω',
    input_hint: '只填数字',
    correct_value: '36',
    solving_tip:
      '金属丝均匀拉长到原来的 $2$ 倍，就像拉面条。长度变为 $2$ 倍，横截面积会缩小为原来的 $\\dfrac{1}{2}$，两种变化都会使电阻变大。',
    explanation:
      '①第 $1$ 次增大是因为长度变了。拉长后长度 $L\' = 2L$，先假设粗细不变，材料和温度相同时电阻与长度成正比，长度翻倍，电阻变为 $9\\text{ }\\Omega \\times 2 = 18\\text{ }\\Omega$。\n' +
      '②第 $2$ 次增大是因为导线变细了。体积 $V = L \\cdot S$ 不变，长度变为 $L\' = 2L$，横截面积减半，即 $S\' = \\dfrac{V}{2L} = \\dfrac{1}{2} S$。电阻与横截面积成反比，所以还要乘 $2$，得到 $18\\text{ }\\Omega \\times 2 = 36\\text{ }\\Omega$。\n' +
      '③总体积不变时，均匀拉长到 $n$ 倍，新电阻 $R\' = n^2 R = 2^2 \\times 9\\text{ }\\Omega = 4 \\times 9\\text{ }\\Omega = 36\\text{ }\\Omega$，完全正确，所以填 $36$。',
    pitfall_summary:
      '如果得到 $18$，多半只考虑了长度变为 $2$ 倍，算出 $9 \\times 2 = 18\\text{ }\\Omega$。横截面积也减半，还要再乘 $2$。接上同样长的一段，粗细不变，电阻为 $18\\text{ }\\Omega$。拉长到 $2$ 倍，线变细了，电阻为 $36\\text{ }\\Omega$。',
    core_understanding:
      '原电阻为 $R$，体积不变。①均匀拉长到 $n$ 倍，长度 $\\times n$、横截面积 $\\times \\dfrac{1}{n}$，电阻 $\\Rightarrow R\' = n^2 R$。②折成 $n$ 股拧在一起，长度 $\\times \\dfrac{1}{n}$、横截面积 $\\times n$，电阻 $\\Rightarrow R\' = \\dfrac{1}{n^2} R$。',
    extension_tip:
      '如果把一根原电阻为 $5\\text{ }\\Omega$ 的均匀金属丝，均匀拉长到原来长度的 $3$ 倍（体积和温度不变），拉长后的电阻是多少欧？（答：长度变 $3$ 倍、横截面积变 $\\dfrac{1}{3}$，电阻变为 $3^2 = 9$ 倍，即 $5 \\times 9 = 45\\text{ }\\Omega$。）',
    math_check: {
      kind: 'rational_eval',
      expression: '9 * 2 / (1 / 2)',
      expected: '36',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.phy.resistance-rheostat.7',
    topic_id: 'phy.resistance-rheostat',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【纠错】小宇做“用滑动变阻器改变小灯泡亮度”实验时，把标有“$20\\text{ }\\Omega\\quad 1\\text{ A}$”的滑动变阻器下方电阻丝两端的两个接线柱 $A$、$B$ 同时接入了串联电路（上方金属杆两端的接线柱 $C$、$D$ 均悬空未接）。小宇认为：“闭合开关后，只要左右移动滑片 $P$，小灯泡的亮度就会随之明显改变。”他的判断对吗？',
    correct_boolean: false,
    misconception_hint: '顺着电流走一遍：电流从左下角 A 进去，因为上方 C、D 全悬空没接导线，电流能从滑片 P 出去吗？它只能一路走到底从右下角 B 出去。',
    solving_tip:
      '两个上接线柱都没接线，电流能从滑片 $P$ 流出去吗？用铅笔描出电流走过的那段电阻丝。',
    explanation:
      '①导线只接了下方电阻丝两端的 $A$ 和 $B$，上方金属杆的 $C$、$D$ 都没接线。电流从 $A$ 流入后不能经滑片 $P$ 和上方金属杆流出。它只能走完整根 $AB$ 电阻丝，再从 $B$ 流出。\n' +
      '②此时滑动变阻器相当于一个阻值恒为最大阻值 $20\\text{ }\\Omega$ 的“定值电阻”，无论把滑片 $P$ 向左移还是向右移，接入电路的电阻丝长度始终是整根 $AB$（恒为 $20\\text{ }\\Omega$）。\n' +
      '③电路总电阻和电流保持恒定不变（且电流较小），小灯泡会一直较暗且亮度完全不随滑片移动而改变，因此小宇的判断错误（判断为错）。',
    pitfall_summary:
      '很多同学以为只要滑动变阻器连进了电路、手去推滑片，电阻就一定会变。记住滑动变阻器有 $6$ 种两柱组合：只有 $4$ 种“一上一下”能变阻。“同接两下”变成最大定值电阻（灯暗且不变），“同接两上”变成一根裸导线（灯亮且不变）。',
    core_understanding:
      '同接下两柱（$A, B$），整根电阻丝接入，灯暗。同接上两柱（$C, D$），只接入金属杆，灯亮。两种接法都不能调亮度，要调亮度得一上一下。',
    extension_tip:
      '在这道题里，小宇只用拆掉接在 $B$ 柱上的那根导线，把它改接到上方 $C$ 柱上（变成接 $A$ 和 $C$），这时把滑片往左移向 $A$，小灯泡会变亮还是变暗？（答：滑片靠近下接线柱 $A$，接入电阻变小、电流变大，小灯泡会变亮。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'Connecting both bottom terminals A and B of a 20 Ω rheostat puts the entire fixed 20 Ω resistance wire permanently in series; moving wiper P has zero effect on resistance or brightness. Statement is false.',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.phy.resistance-rheostat.8',
    topic_id: 'phy.resistance-rheostat',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '在“用滑动变阻器改变小灯泡亮度”的实验中，要求闭合开关后通过移动滑片 $P$ 使小灯泡由暗逐渐变亮。请把下列操作步骤排成规范、安全的先后顺序：',
    items: [
      {
        id: 'r3',
        label: '闭合开关，观察电流表是否有示数、小灯泡是否微微发光，确认电路连接正常',
      },
      {
        id: 'r5',
        label: '实验结束，先断开开关，再拆除导线、整理器材',
      },
      {
        id: 'r1',
        label: '断开开关，按“一上一下”的方式把滑动变阻器与小灯泡、电流表串联接入电路',
      },
      {
        id: 'r4',
        label: '缓慢移动滑片，使它逐渐靠近下方所接的接线柱，观察小灯泡由暗变亮，同时注意电流不超过电流表量程和变阻器允许通过的最大电流',
      },
      {
        id: 'r2',
        label: '闭合开关前，把滑片 P 移到离下方所接接线柱最远的一端，使变阻器接入电路的阻值最大',
      },
    ],
    correct_order: ['r1', 'r2', 'r3', 'r4', 'r5'],
    misconception_hint:
      '安全操作有两道“保险”：接线和拆线时开关都必须断开。闭合开关前滑片必须先放在阻值最大处，闭合后再逐渐减小阻值让灯变亮。',
    solving_tip:
      '先断开开关接线，把变阻器调到最大阻值，再闭合开关检查、调节。拆线前也要先断开开关。',
    explanation:
      '①先做 r1。断开开关，一上一下选两个接线柱，把变阻器串入电路，才能调节电阻。\n' +
      '②接好线才知道哪一端离下接线柱最远。把滑片移到这一端，使阻值最大，所以 r2 在 r1 之后、闭合开关之前。\n' +
      '③做 r3，闭合开关。看电流表有没有示数、灯是否微亮，检查有没有断路或短路。\n' +
      '④做 r4，让滑片逐渐靠近下接线柱。接入的电阻丝变短，电阻变小，电流变大，灯变亮。注意电流不要超过允许值。\n' +
      '⑤最后做 r5，先断开开关再拆线，避免带电操作。顺序是 r1 $\\rightarrow$ r2 $\\rightarrow$ r3 $\\rightarrow$ r4 $\\rightarrow$ r5。',
    pitfall_summary:
      '常见错序有三种：一是把 r2 排到 r3 之后（闭合开关后才去调最大阻值，闭合瞬间电流可能过大烧坏灯泡或电表）。二是把 r2 排到 r1 之前（还没接线，不知道哪一端离下接线柱最远）。三是先拆导线再断开开关，带电拆线容易造成短路。',
    core_understanding:
      '滑动变阻器的两大作用是“保护电路”和“改变电流”：保护靠闭合开关前把阻值调到最大，调节靠滑片靠近或远离下接线柱。整个实验遵循“断开接线—最大阻值—闭合检查—逐步调节—断开拆线”的安全流程。',
    extension_tip:
      '如果滑动变阻器下方接的是右端的 $B$ 接线柱，闭合开关前滑片应放在哪一端？要让灯变亮，滑片又该往哪边移？（答：闭合前放在最左端 $A$ 处，离 $B$ 最远、阻值最大。要让灯变亮，滑片应向右即向 $B$ 端移动。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'Safe rheostat procedure: wire with switch open using one-upper-one-lower terminals (r1) -> set wiper to maximum resistance before closing (r2) -> close and check meters (r3) -> gradually reduce resistance to brighten lamp within current limits (r4) -> open switch before dismantling (r5).',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.phy.resistance-rheostat.9',
    topic_id: 'phy.resistance-rheostat',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '实验室有两根常温下阻值均为 $12\\text{ }\\Omega$ 的粗细均匀镍铬合金丝，以及一个铭牌标有“$20\\text{ }\\Omega\\quad 1\\text{ A}$”、电阻丝粗细均匀的滑动变阻器（下方电阻丝左端为 $A$、右端为 $B$，上方金属杆左端为 $C$、右端为 $D$）。忽略温度对电阻的影响，请将左侧四种操作与右侧最终连入电路的阻值一一配对：',
    left_items: [
      {
        id: 'l1',
        label: '将第一根 $12\\text{ }\\Omega$ 合金丝从正中间剪断，只取其中单股半根接入电路',
      },
      {
        id: 'l2',
        label: '将第二根 $12\\text{ }\\Omega$ 合金丝不剪断，仅把它两端的电压由 $4\\text{ V}$ 调高到 $8\\text{ V}$',
      },
      {
        id: 'l3',
        label: '将该滑动变阻器只接上方金属杆两端接线柱 $C$、$D$（$A$、$B$ 悬空），滑片置于正中央',
      },
      {
        id: 'l4',
        label: '将该滑动变阻器接“左上 $C$、右下 $B$”两柱，滑片 $P$ 置于距左端 $A$ 为全长 $\\dfrac{1}{4}$ 处（距右端 $B$ 为全长 $\\dfrac{3}{4}$ 处）',
      },
    ],
    right_options: [
      {
        id: 'r1',
        label: '$15\\text{ }\\Omega$',
      },
      {
        id: 'r2',
        label: '近似为 $0\\text{ }\\Omega$',
      },
      {
        id: 'r3',
        label: '$5\\text{ }\\Omega$',
      },
      {
        id: 'r4',
        label: '$12\\text{ }\\Omega$',
      },
      {
        id: 'r5',
        label: '$6\\text{ }\\Omega$',
      },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r5' },
      { left_id: 'l2', right_id: 'r4' },
      { left_id: 'l3', right_id: 'r2' },
      { left_id: 'l4', right_id: 'r1' },
    ],
    misconception_hint:
      '只取半根，粗细不变，和对折拧在一起不同。电压翻倍，定值电阻不变。接左上 C、右下 B 时，要从右下的 B 量到滑片。',
    solving_tip:
      '看合金丝的材料、长短、粗细有没有变。再看变阻器接线，同接上面两柱就像一根导线，一上一下就看滑片到下接线柱那一段。',
    explanation:
      '①只取半根（l1 $\\rightarrow$ r5），材料和横截面积没变，长度变为原来的 $\\dfrac{1}{2}$，电阻减半为 $12\\text{ }\\Omega \\times \\dfrac{1}{2} = 6\\text{ }\\Omega$。\n' +
      '②只改变电压（l2 $\\rightarrow$ r4），电压从 $4\\text{ V}$ 升到 $8\\text{ V}$，电流也翻倍，但电阻仍是 $12\\text{ }\\Omega$。\n' +
      '③同接上方的 $C$、$D$（l3 $\\rightarrow$ r2），电流只经过金属杆，不经过电阻丝。无论滑片在哪儿，接入的阻值都接近 $0\\text{ }\\Omega$。\n' +
      '④接左上 $C$、右下 $B$（l4 $\\rightarrow$ r1），电流经过滑片 $P$ 到下接线柱 $B$ 的 $PB$ 段。这段占全长的 $\\dfrac{3}{4}$，所以阻值为 $20\\text{ }\\Omega \\times \\dfrac{3}{4} = 15\\text{ }\\Omega$。算出 $5\\text{ }\\Omega$ 是看成了左边的 $AP$ 段。',
    pitfall_summary:
      'l4 配成 r3（$5\\text{ }\\Omega$），可能是看见左上 $C$ 和距左端 $\\dfrac{1}{4}$，就算了 $20\\text{ }\\Omega \\times \\dfrac{1}{4} = 5\\text{ }\\Omega$。电流实际经过的是滑片到右下柱 $B$ 的 $\\dfrac{3}{4}$ 段。',
    core_understanding:
      '①只调电压或断电，$\\Rightarrow R$ 不变。②剪下 $\\dfrac{1}{n}$ 单股，电阻为 $\\Rightarrow \\dfrac{1}{n}R$。对折成 $n$ 股拧在一起，电阻为 $\\Rightarrow \\dfrac{1}{n^2}R$。③均匀变阻器一上一下接时 $\\Rightarrow R_{\\text{入}} = \\dfrac{L_{P\\text{下}}}{L_{\\text{总}}} R_{\\max}$，同接上方时 $= 0$，同接下方时 $= R_{\\max}$。',
    extension_tip:
      '如果把 l4 中滑动变阻器的接法改成‘右上 $D$、左下 $A$’，滑片位置保持不动（仍距左端 $A$ 为全长 $\\dfrac{1}{4}$ 处），此时接入电路的电阻变成多少欧？（答：下方变成了左端 $A$，有效段变成 $AP$ 段占 $\\dfrac{1}{4}$，阻值就变成 $20\\text{ }\\Omega \\times \\dfrac{1}{4} = 5\\text{ }\\Omega$ 了。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'Quantitative resistance matching: l1 half-length single strand = 12 * 1/2 = 6 Ω (r5); l2 doubling U from 4 V to 8 V leaves intrinsic R = 12 Ω (r4); l3 upper bar C-D = ~0 Ω (r2); l4 C-B uses lower terminal B segment = 3/4 * 20 = 15 Ω (r1), while 5 Ω (r3) is the AP-segment distractor.',
    },
    verify: V_EXTRA,
  },

  // ==================== 4. phy.ohms-law (.6, .7, .8, .9) ====================
  {
    id: 'q.phy.ohms-law.6',
    topic_id: 'phy.ohms-law',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '如图所示是甲、乙两个定值电阻的 $I\\text{-}U$ 关系图像，其中横轴 $x$ 表示电压 $U$（单位：$\\text{V}$），纵轴 $y$ 表示电流 $I$（单位：$\\text{A}$）。甲的图线经过原点和点 $A(4, 2)$，乙的图线经过原点和点 $B(4, 1)$。现将甲、乙两个定值电阻并联后接在电压恒为 $3\\text{ V}$ 的电源两端，下列判断正确的是？',
    diagram: {
      kind: 'cartesian_plot',
      caption: '定值电阻甲、乙的 I-U 关系图像（横轴 x 为电压 U/V，纵轴 y 为电流 I/A）',
      xRange: [0, 6],
      yRange: [0, 3],
      lines: [
        { slope: 0.5, intercept: 0, label: '甲', color: 'teal' },
        { slope: 0.25, intercept: 0, label: '乙', color: 'indigo' },
      ],
      points: [
        { x: 4, y: 2, label: 'A(4,2) 甲', showCoords: true },
        { x: 4, y: 1, label: 'B(4,1) 乙', showCoords: true },
      ],
    },
    options: [
      {
        key: 'A',
        label: '甲的电阻大于乙的电阻（$R_{\\text{甲}} = 4\\text{ }\\Omega$，$R_{\\text{乙}} = 2\\text{ }\\Omega$）',
        misconception: '把 U-I 图像“图线越陡电阻越大”的经验错套到本题的 I-U 图像上（或把两条图线张冠李戴）：U = 4 V 时甲电流 2 A 更大，R甲 = 4 V ÷ 2 A = 2 Ω 更小，R乙 = 4 V ÷ 1 A = 4 Ω 更大。',
      },
      {
        key: 'B',
        label: '并联时甲、乙两支路电流之比为 $I_{\\text{甲}} : I_{\\text{乙}} = 2 : 1$，干路总电流为 $2.25\\text{ A}$',
      },
      {
        key: 'C',
        label: '并联时甲、乙两支路电流之比为 $I_{\\text{甲}} : I_{\\text{乙}} = 1 : 2$，干路总电流为 $2.25\\text{ A}$',
        misconception: '把“并联分流与电阻成反比”记反成了正比。并联电压相等，阻值更小的甲电阻（2 Ω）通过的电流应是乙（4 Ω）的 2 倍，即 2 : 1。',
      },
      {
        key: 'D',
        label: '并联在 $3\\text{ V}$ 电源两端时，干路总电流为 $0.5\\text{ A}$',
        misconception: '误按串联总电阻 R串 = 2 + 4 = 6 Ω 计算总电流（3 V ÷ 6 Ω = 0.5 A），题目明确将甲、乙并联接在 3 V 电源上。',
      },
    ],
    correct_option: 'B',
    solving_tip:
      '先看横轴电压 $U$、纵轴电流 $I$，这是 $I\\text{-}U$ 图像。读出 $A(4, 2)$ 和 $B(4, 1)$ 两点的数据，用 $R = \\dfrac{U}{I}$ 算两个电阻。',
    explanation:
      '①横轴是电压 $U$，纵轴是电流 $I$。甲图线上的点 $A(4, 2)$ 表示 $U_{\\text{甲0}} = 4\\text{ V}$、$I_{\\text{甲0}} = 2\\text{ A}$，所以甲的电阻 $R_{\\text{甲}} = \\dfrac{4\\text{ V}}{2\\text{ A}} = 2\\text{ }\\Omega$。乙图线上的点 $B(4, 1)$ 表示 $U_{\\text{乙0}} = 4\\text{ V}$、$I_{\\text{乙0}} = 1\\text{ A}$，所以乙的电阻 $R_{\\text{乙}} = \\dfrac{4\\text{ V}}{1\\text{ A}} = 4\\text{ }\\Omega$。甲的电阻较小，A 把大小看反了。\n' +
      '②并联在 $3\\text{ V}$ 的电源上，两支路电压都是 $3\\text{ V}$，所以 $I_{\\text{甲}} = \\dfrac{3\\text{ V}}{2\\text{ }\\Omega} = 1.5\\text{ A}$，$I_{\\text{乙}} = \\dfrac{3\\text{ V}}{4\\text{ }\\Omega} = 0.75\\text{ A}$。电阻小的支路电流大，电流比为 $I_{\\text{甲}} : I_{\\text{乙}} = 1.5 : 0.75 = 2 : 1 = R_{\\text{乙}} : R_{\\text{甲}}$，C 把比写反了。\n' +
      '③两支路电流相加，得到 $I_{\\text{干}} = I_{\\text{甲}} + I_{\\text{乙}} = 1.5\\text{ A} + 0.75\\text{ A} = 2.25\\text{ A}$。D 按串联算了总电阻，所以不对。选 B。',
    pitfall_summary:
      '在 $U\\text{-}I$ 图中，纵轴 $U$、横轴 $I$，线越陡电阻越大。这题是 $I\\text{-}U$ 图，纵轴 $I$、横轴 $U$，线越陡，同一电压下电流越大，电阻越小。分不清时，读一组数据代入 $R = \\dfrac{U}{I}$ 计算。',
    core_understanding:
      '读 $I\\text{-}U$ 或 $U\\text{-}I$ 图像的规则：“找格点 $\\rightarrow$ 看清哪个坐标是 $U$、哪个是 $I$ $\\rightarrow$ 用 $R = \\dfrac{U}{I}$ 算出具体欧姆值”。并联分流满足 $I_1 : I_2 = R_2 : R_1$（电阻小的支路流过大电流）。',
    extension_tip:
      '如果把图中的甲电阻（$2\\text{ }\\Omega$）和乙电阻（$4\\text{ }\\Omega$）改成串联，当电路中的电流为 $1\\text{ A}$ 时，电源的总电压是多少伏？（答：串联总电阻 $2 + 4 = 6\\text{ }\\Omega$，总电压 $U = 1\\text{ A} \\times 6\\text{ }\\Omega = 6\\text{ V}$，也可从图上读出 $I=1\\text{ A}$ 时甲需 $2\\text{ V}$、乙需 $4\\text{ V}$，相加得 $6\\text{ V}$。）',
    math_check: {
      kind: 'rational_eval',
      expression: '3 / (4 / 2) + 3 / (4 / 1)',
      expected: '9/4',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.phy.ohms-law.7',
    topic_id: 'phy.ohms-law',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '在串联电路安全范围测定实验中，电源电压恒为 $6\\text{ V}$，定值电阻 $R_1 = 10\\text{ }\\Omega$ 与铭牌标有“$20\\text{ }\\Omega\\quad 1\\text{ A}$”的滑动变阻器 $R_2$ 串联。电流表串联在电路中，所选量程为 $0\\sim 0.6\\text{ A}$；电压表并联在定值电阻 $R_1$ 的两端，所选量程为 $0\\sim 3\\text{ V}$。闭合开关后，在保证所有电表和元件都不超量程损坏的前提下，滑动变阻器 $R_2$ 连入电路的最小阻值是多少欧？',
    unit: 'Ω',
    input_hint: '只填数字',
    correct_value: '10',
    solving_tip:
      '变阻器阻值越小，电流越大。分别算出电流表、变阻器和定值电阻两端的电压表允许的最大电流，看看哪个最小。',
    explanation:
      '①先看三个元件各允许多大的电流。\n' +
      '  · 电流表量程限制：$I_{\\text{表max}} = 0.6\\text{ A}$；\n' +
      '  · 滑动变阻器铭牌限制：$I_{\\text{滑max}} = 1\\text{ A}$；\n' +
      '  · 定值电阻 $R_1$ 两端电压表量程（$0\\sim 3\\text{ V}$）折算电流限制：当 $U_{1\\max} = 3\\text{ V}$ 时，$I_{V\\max} = \\dfrac{U_{1\\max}}{R_1} = \\dfrac{3\\text{ V}}{10\\text{ }\\Omega} = 0.3\\text{ A}$；\n' +
      '②比较 $0.6\\text{ A}$、$1\\text{ A}$ 和 $0.3\\text{ A}$。电流一旦超过 $0.3\\text{ A}$，电压表读数就会超过 $3\\text{ V}$，可能损坏。所以最大安全电流是 $I_{\\max} = 0.3\\text{ A}$。\n' +
      '③此时电路最小总电阻 $R_{\\text{总min}} = \\dfrac{U}{I_{\\max}} = \\dfrac{6\\text{ V}}{0.3\\text{ A}} = 20\\text{ }\\Omega$，故 $R_{2\\min} = R_{\\text{总min}} - R_1 = 20\\text{ }\\Omega - 10\\text{ }\\Omega = 10\\text{ }\\Omega$。分压验算：$R_1 = R_2 = 10\\text{ }\\Omega$ 时各分 $3\\text{ V}$，电压表恰好满偏、电流表 $0.3\\text{ A}$ 安全，所以填 $10$。',
    pitfall_summary:
      '只看电流表量程 $0.6\\text{ A}$，会算出最小总电阻 $6\\text{ V} \\div 0.6\\text{ A} = 10\\text{ }\\Omega$，减去 $R_1 = 10\\text{ }\\Omega$ 后误以为能调到 $0\\text{ }\\Omega$。但当 $R_2 = 0\\text{ }\\Omega$ 时，$6\\text{ V}$ 全加在 $R_1$ 上，超过了电压表的量程 $0\\sim 3\\text{ V}$。',
    core_understanding:
      '求最小阻值时，比较电流表量程、变阻器允许电流和定值电阻两端电压表的最大读数 $\\div R_1$。取三者中最小的作为 $I_{\\max}$。求最大阻值时，要看变阻器两端的电压表会不会超量程。',
    extension_tip:
      '如果把这题里 $0\\sim 3\\text{ V}$ 的电压表改接到滑动变阻器 $R_2$ 的两端（其余条件全不变），那这只电压表限制的是滑动变阻器的最大阻值还是最小阻值？最大不能超过多少欧？（答：限制最大阻值。因为 $R_2$ 越大分压越多，当 $U_{2\\max} = 3\\text{ V}$ 时，$U_1 = 6 - 3 = 3\\text{ V}$，由串联等压等阻得 $R_{2\\max} = 10\\text{ }\\Omega$。）',
    math_check: {
      kind: 'rational_eval',
      expression: '6 / (3 / 10) - 10',
      expected: '10',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.phy.ohms-law.8',
    topic_id: 'phy.ohms-law',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '将定值电阻 $R_1 = 12\\text{ }\\Omega$ 与 $R_2 = 36\\text{ }\\Omega$ 并联接在同一个恒压电源两端。闭合开关后，通过 $R_1$ 与 $R_2$ 的电流之比 $I_1 : I_2 =$ ____。（请填最简整数比）',
    accepted_answers: ['3:1', '3：1', '3 : 1', '3∶1', '3 ∶ 1', '3比1', '3 比 1'],
    placeholder: '填最简整数比，如 2:5',
    misconception_hint: '并联各支路两端电压相等。同一个电压下，电阻只有 12 Ω 的小阻碍支路，和电阻高达 36 Ω 的大阻碍支路，哪条路流过的电流更大？',
    solving_tip:
      '并联时两支路电压相等（$U_1 = U_2 = U$），由 $I = \\dfrac{U}{R}$ 可知，电流与电阻成反比（$I_1 : I_2 = R_2 : R_1$）。可以假设电源电压为 $36\\text{ V}$，算一遍检查。',
    explanation:
      '①因为定值电阻 $R_1$ 与 $R_2$ 并联接在同一个恒压电源两端，所以两条支路两端的电压严格相等，即 $U_1 = U_2 = U$。分别代入欧姆定律可得支路电流之比 $I_1 : I_2 = \\dfrac{U}{R_1} : \\dfrac{U}{R_2} = \\dfrac{1}{R_1} : \\dfrac{1}{R_2} = R_2 : R_1$（并联支路电流与电阻成反比）。\n' +
      '②$I_1 : I_2 = 36\\text{ }\\Omega : 12\\text{ }\\Omega = 3 : 1$。\n' +
      '③不妨假设电源电压取 $12$ 和 $36$ 的最小公倍数 $U = 36\\text{ V}$，则第一支路电流 $I_1 = \\dfrac{36\\text{ V}}{12\\text{ }\\Omega} = 3\\text{ A}$，第二支路电流 $I_2 = \\dfrac{36\\text{ V}}{36\\text{ }\\Omega} = 1\\text{ A}$，直观看出 $I_1 : I_2 = 3 : 1$，绝不会写反成 $1 : 3$，所以填 3:1。',
    pitfall_summary:
      '把串联分压关系（$U_1 : U_2 = R_1 : R_2 = 1 : 3$）用在这里，就会错写成 $1:3$。$R_1 = 12\\text{ }\\Omega$ 的电阻小，电流 $I_1$ 应该比 $R_2 = 36\\text{ }\\Omega$ 的电流 $I_2$ 大，所以比的前项要大些。',
    core_understanding:
      '①串联时电流相等，电压比等于电阻比：$I_1 : I_2 = 1 : 1$，$U_1 : U_2 = R_1 : R_2$。②并联时电压相等，电流比等于电阻的反比：$U_1 : U_2 = 1 : 1$，$I_1 : I_2 = R_2 : R_1$。怕记反，可以取两电阻值的公倍数作电压，算一算电流。',
    extension_tip:
      '在这道并联题里，通过 $R_1$ 的支路电流 $I_1$ 与干路总电流 $I_{\\text{干}}$ 的最简整数比 $I_1 : I_{\\text{干}}$ 是多少？（答：$I_1$ 占 $3$ 份，$I_2$ 占 $1$ 份，干路总电流占 $3 + 1 = 4$ 份，所以 $I_1 : I_{\\text{干}} = 3 : 4$。）',
    math_check: {
      kind: 'rational_eval',
      expression: '36 / 12',
      expected: '3',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.phy.ohms-law.9',
    topic_id: 'phy.ohms-law',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '在用“开关通断法”测未知定值电阻 $R_2$ 的实验中，电源电压保持恒定不变：定值电阻 $R_1 = 15\\text{ }\\Omega$、未知定值电阻 $R_2$、电流表 $A$ 和干路开关 $S_1$ 依次串联成闭合回路，另有一只开关 $S_2$ 直接并联在 $R_2$ 的两端。实验记录了前后两个状态的数据：① 先同时闭合 $S_1$ 和 $S_2$，电流表 $A$ 的示数为 $0.8\\text{ A}$；② 保持 $S_1$ 闭合、再断开 $S_2$，电流表 $A$ 的示数变为 $0.3\\text{ A}$。小航据此求未知电阻 $R_2$ 阻值（及状态②下两电阻分压比）的四步推导如下，请找出他第一步出错的位置并选出正确改法：',
    steps: [
      {
        id: 's1',
        label: '第一步（分析状态①电路）：$S_1$、$S_2$ 均闭合时，未知电阻 $R_2$ 被闭合的开关 $S_2$ 局部短接，电路中只有 $R_1 = 15\\text{ }\\Omega$ 单独工作，通过 $R_1$ 的电流 $I = 0.8\\text{ A}$。',
      },
      {
        id: 's2',
        label: '第二步（求恒定电源电压）：对状态①的电路应用欧姆定律，求得电源总电压 $U = I R_1 = 0.8\\text{ A} \\times 15\\text{ }\\Omega = 12\\text{ V}$（开关切换前后电源电压恒为 $12\\text{ V}$）。',
      },
      {
        id: 's3',
        label: '第三步（由状态②数据求 $R_2$）：断开 $S_2$ 后 $R_2$ 接入电路，电流变为 $I\' = 0.3\\text{ A}$，直接用电源电压除以该电流得 $R_2 = \\dfrac{U}{I\'} = \\dfrac{12\\text{ V}}{0.3\\text{ A}} = 40\\text{ }\\Omega$。',
      },
      {
        id: 's4',
        label: '第四步（求状态②下的串联分压比）：串联电路分压与电阻成正比，故断开 $S_2$ 后两电阻电压之比 $U_1\' : U_2\' = R_1 : R_2 = 15 : 40 = 3 : 8$。',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label: '应先求开关断开前后的电流变化量 $\\Delta I = 0.8\\text{ A} - 0.3\\text{ A} = 0.5\\text{ A}$，再算 $R_2 = \\dfrac{12\\text{ V}}{0.5\\text{ A}} = 24\\text{ }\\Omega$',
        math_value: '24',
        misconception: '把串联电路中短接电阻当成了并联支路通断。两次的电流差 ΔI 不是流过未知电阻的电流。',
      },
      {
        key: 'B',
        label: '状态②求出的 $40\\text{ }\\Omega$ 与 $R_1$ 相加才是 $R_2$，应改算为 $R_2 = 40\\text{ }\\Omega + 15\\text{ }\\Omega = 55\\text{ }\\Omega$',
        math_value: '55',
        misconception: '串联总电阻移项加减颠倒：串联电路 R总 = R1 + R2 = 40 Ω，求分电阻 R2 必须从总电阻中减去 R1，而不是再加上 R1。',
      },
      {
        key: 'C',
        label: '状态②为 $R_1$ 与 $R_2$ 串联，$\\dfrac{U}{I\'} = \\dfrac{12\\text{ V}}{0.3\\text{ A}} = 40\\text{ }\\Omega$ 求得的是串联总电阻 $R_{\\text{总}}$，应减去 $R_1$ 得 $R_2 = 40\\text{ }\\Omega - 15\\text{ }\\Omega = 25\\text{ }\\Omega$',
        math_value: '25',
      },
      {
        key: 'D',
        label: '断开 $S_2$ 后两电阻平分 $12\\text{ V}$ 总电压，即 $U_2\' = 6\\text{ V}$，应改算为 $R_2 = \\dfrac{6\\text{ V}}{0.3\\text{ A}} = 20\\text{ }\\Omega$',
        math_value: '20',
        misconception: '凭空假设串联两电阻平分电源电压。状态②中 U1′ = 0.3 A × 15 Ω = 4.5 V，R2 实际分得的电压是 12 V − 4.5 V = 7.5 V。',
      },
    ],
    correct_option: 'C',
    misconception_hint:
      '断开 S2 后 R1 和 R2 串联。第三步用总电压 12 V 除以串联电流 0.3 A，算出的 40 Ω 是谁的电阻？',
    solving_tip:
      '状态①求出电源总电压 $U$，它在开关切换前后不变。状态②中 $R_1$ 和 $R_2$ 串联，总电压除以总电流得到总电阻 $R_{\\text{总}}$。',
    explanation:
      '①s1、s2 都对。状态①闭合 $S_1$、$S_2$，$R_2$ 被 $S_2$ 短接，只有 $R_1 = 15\\text{ }\\Omega$ 接入。电源总电压 $U = I R_1 = 0.8\\text{ A} \\times 15\\text{ }\\Omega = 12\\text{ V}$，之后保持不变。\n' +
      '②s3 出错了。状态②断开 $S_2$ 后，$R_1$ 和 $R_2$ 串联，分担 $12\\text{ V}$ 的总电压。小航用总电压 $U = 12\\text{ V}$ 除以电流 $I\' = 0.3\\text{ A}$，算出的 $40\\text{ }\\Omega$ 是总电阻 $R_{\\text{总}} = R_1 + R_2$，不是 $R_2$。\n' +
      '③减去已知电阻，得到 $R_2 = R_{\\text{总}} - R_1 = 40\\text{ }\\Omega - 15\\text{ }\\Omega = 25\\text{ }\\Omega$，状态②的分压比也要改为 $15 : 25 = 3 : 5$。再按电压检查，$U_1\' = 0.3\\text{ A} \\times 15\\text{ }\\Omega = 4.5\\text{ V}$，$U_2\' = 12\\text{ V} - 4.5\\text{ V} = 7.5\\text{ V}$，$R_2 = \\dfrac{7.5\\text{ V}}{0.3\\text{ A}} = 25\\text{ }\\Omega$，结果一致。所以 s3 错，选 C。',
    pitfall_summary:
      '算出总电阻 $40\\text{ }\\Omega$ 后，还要减去 $R_1$。A 把 $0.8\\text{ A} - 0.3\\text{ A} = 0.5\\text{ A}$ 当成了 $R_2$ 的电流。并联时多接通一条支路，电流差 $\\Delta I$ 才是新支路电流。这里是串联，不能用总电压除以 $\\Delta I$。',
    core_understanding:
      '只有电流表时，先看开关改变了什么。①串联时，开关短接一个电阻，本题用 $U = I_1 R_1 = I_2(R_1 + R_2) \\Rightarrow R_2 = \\dfrac{U}{I_2} - R_1$。②并联时，开关控制一条支路，用 $I_{\\text{支2}} = \\Delta I = I_{\\text{干}} - I_{\\text{支1}} \\Rightarrow R_2 = \\dfrac{U}{\\Delta I}$。',
    extension_tip:
      '把电路改成并联。$R_1 = 15\\text{ }\\Omega$ 在一条支路，$S_2$ 和未知电阻 $R_2$ 串联在另一条支路。断开 $S_2$ 时，干路电流表的读数为 $0.4\\text{ A}$。闭合 $S_2$ 后变为 $0.6\\text{ A}$。这回可以用电流差求 $R_2$ 了吗？$R_2$ 是多少欧？（答：这回是并联，可以用电流差。电源电压 $U = 0.4 \\times 15 = 6\\text{ V}$，$I_2 = 0.6 - 0.4 = 0.2\\text{ A}$，所以 $R_2 = 6 \\div 0.2 = 30\\text{ }\\Omega$。）',
    math_check: {
      kind: 'rational_eval',
      expression: '(0.8 * 15) / 0.3 - 15',
      expected: '25',
    },
    verify: V_EXTRA,
  },

  // ==================== 5. phy.electric-power (.6, .7, .8, .9) ====================
  {
    id: 'q.phy.electric-power.6',
    topic_id: 'phy.electric-power',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '现有甲灯标有“$6\\text{ V}\\quad 6\\text{ W}$”，乙灯标有“$12\\text{ V}\\quad 6\\text{ W}$”（忽略灯丝电阻随温度的变化）。若将甲、乙两只灯泡串联后接在一个可调电压的电源两端，在保证两只灯泡都不超过额定值而损坏的前提下，电源两端允许调节到的最大总电压是多少？',
    options: [
      {
        key: 'A',
        label: '$18\\text{ V}$',
        math_value: '18',
        misconception: '误把两只灯泡的额定电压直接相加（6 V + 12 V = 18 V）。两灯电阻之比为 6 Ω : 24 Ω = 1 : 4，总电压为 18 V 时乙灯会分得 14.4 V，超过其额定电压 12 V 而烧坏。',
      },
      {
        key: 'B',
        label: '$30\\text{ V}$',
        math_value: '30',
        misconception: '误按甲灯较大的额定电流 1 A 乘总电阻 30 Ω 来算总电压（1 A × 30 Ω = 30 V），此时额定电流仅 0.5 A 的乙灯早已被大电流烧断。',
      },
      {
        key: 'C',
        label: '$6\\text{ V}$',
        math_value: '6',
        misconception: '把并联时“取较小额定电压”的规律错套到串联上。串联时两灯共同分担总电压，总电压为 6 V 时电流只有 0.2 A，远未达到安全上限。',
      },
      {
        key: 'D',
        label: '$15\\text{ V}$',
        math_value: '15',
      },
    ],
    correct_option: 'D',
    solving_tip:
      '由铭牌求出两灯的额定电流和电阻。串联时取较小的额定电流作为最大电流 $I_{\\max}$，再乘总电阻，不能直接把额定电压相加。',
    explanation:
      '①根据两灯的铭牌，分别计算额定电流和电阻。\n' +
      '  · 甲灯（$6\\text{ V } 6\\text{ W}$）：$I_{\\text{额甲}} = \\dfrac{P_{\\text{额甲}}}{U_{\\text{额甲}}} = \\dfrac{6\\text{ W}}{6\\text{ V}} = 1\\text{ A}$，电阻 $R_{\\text{甲}} = \\dfrac{U_{\\text{额甲}}^2}{P_{\\text{额甲}}} = \\dfrac{(6\\text{ V})^2}{6\\text{ W}} = 6\\text{ }\\Omega$；\n' +
      '  · 乙灯（$12\\text{ V } 6\\text{ W}$）：$I_{\\text{额乙}} = \\dfrac{P_{\\text{额乙}}}{U_{\\text{额乙}}} = \\dfrac{6\\text{ W}}{12\\text{ V}} = 0.5\\text{ A}$，电阻 $R_{\\text{乙}} = \\dfrac{U_{\\text{额乙}}^2}{P_{\\text{额乙}}} = \\dfrac{(12\\text{ V})^2}{6\\text{ W}} = 24\\text{ }\\Omega$；\n' +
      '②串联时通过两灯的电流相等。乙灯允许的电流更小，不能像 B 那样用甲灯的额定电流。最大安全电流是 $I_{\\max} = I_{\\text{额乙}} = 0.5\\text{ A}$，此时只有乙灯正常发光。\n' +
      '③串联总电阻 $R_{\\text{总}} = 6\\text{ }\\Omega + 24\\text{ }\\Omega = 30\\text{ }\\Omega$，最大总电压 $U_{\\max} = I_{\\max} R_{\\text{总}} = 0.5\\text{ A} \\times 30\\text{ }\\Omega = 15\\text{ V}$。验算：$U_{\\text{乙}} = 0.5 \\times 24 = 12\\text{ V}$（恰好正常发光），$U_{\\text{甲}} = 0.5 \\times 6 = 3\\text{ V} < 6\\text{ V}$（偏暗但安全），$12 + 3 = 15\\text{ V}$，所以选 D。',
    pitfall_summary:
      'A 把两灯额定电压相加得 $6\\text{ V} + 12\\text{ V} = 18\\text{ V}$。串联时电压比等于电阻比（$6 : 24 = 1 : 4$），乙灯分到 $12\\text{ V}$ 时，甲灯只有 $3\\text{ V}$，不能同时达到额定电压。C 把并联时取较小额定电压的办法用到了串联上。',
    core_understanding:
      '①两灯串联，电流相同 $\\Rightarrow$ 取较小的额定电流 $I_{\\max} = \\min(I_{\\text{额1}}, I_{\\text{额2}})$，再算 $U_{\\max} = I_{\\max}(R_1 + R_2)$。②两灯并联，电压相同 $\\Rightarrow$ 取较小的额定电压 $U_{\\max} = \\min(U_{\\text{额1}}, U_{\\text{额2}})$。',
    extension_tip:
      '如果把这道题里的甲灯（$6\\text{ V } 6\\text{ W}$）和乙灯（$12\\text{ V } 6\\text{ W}$）改成并联在可调电源两端，且保证两灯都不烧坏，电源最大能调到几伏？哪只灯能正常发光？（答：并联电压相等，要照顾额定电压较小的甲灯，电源最大只能调到 $6\\text{ V}$，此时甲灯正常发光。）',
    math_check: {
      kind: 'rational_eval',
      expression: '(6 / 12) * ((6 * 6 / 6) + (12 * 12 / 6))',
      expected: '15',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.phy.electric-power.7',
    topic_id: 'phy.electric-power',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【纠错】某家用双挡位电热水壶接在恒为 $220\\text{ V}$ 的家庭电路中，内部有两根电热丝 $R_1 = 44\\text{ }\\Omega$ 和 $R_2 = 176\\text{ }\\Omega$。挡位一：只闭合总开关 $S_1$ 时，$R_1$ 与 $R_2$ 串联工作；挡位二：同时闭合总开关 $S_1$ 和温控开关 $S_2$ 时，$R_2$ 被局部短路，电路中只有 $R_1$ 一根电热丝工作。小敏分析说：“虽然挡位二只有 $R_1$ 一根电热丝工作，但此时电路总电阻更小，由 $P = \\dfrac{U^2}{R}$ 可知总发热功率反而更大，所以挡位二是高温快烧挡！”小敏的分析对吗？',
    correct_boolean: true,
    misconception_hint: '家庭电路电源电压 U = 220 V 恒定不变。比较不同挡位的总功率应该用 P = U²/R总，看看分母上的总电阻变小时，总功率是变大还是变小？',
    solving_tip:
      '家庭电路电压 $U = 220\\text{ V}$ 不变。用 $P = \\dfrac{U^2}{R_{\\text{总}}}$ 看总功率，电阻越小，功率越大，不能只数有几根电热丝在工作。',
    explanation:
      '①挡位一里 $R_1$ 和 $R_2$ 串联，总电阻 $R_{\\text{串}} = R_1 + R_2 = 44\\text{ }\\Omega + 176\\text{ }\\Omega = 220\\text{ }\\Omega$，加热功率 $P_1 = \\dfrac{U^2}{R_{\\text{串}}} = \\dfrac{(220\\text{ V})^2}{220\\text{ }\\Omega} = 220\\text{ W}$。\n' +
      '②挡位二里 $R_2$ 被短接，只有 $R_1$ 工作，总电阻 $R_{\\text{单}} = R_1 = 44\\text{ }\\Omega$，加热功率 $P_2 = \\dfrac{U^2}{R_1} = \\dfrac{(220\\text{ V})^2}{44\\text{ }\\Omega} = 1100\\text{ W}$。\n' +
      '③比较可得 $P_2 = 1100\\text{ W} > P_1 = 220\\text{ W}$，挡位二的功率是挡位一的 $5$ 倍。只有 $R_1$ 工作的挡位二是高温快烧挡，两根串联的挡位一是低温保温挡，小敏说得对。',
    pitfall_summary:
      '两根电热丝一定比一根加热快吗？并联时总电阻小，功率大。串联时总电阻变大，电流减小，总功率反而变小。',
    core_understanding:
      '电压 $U = 220\\text{ V}$ 不变，由 $P = \\dfrac{U^2}{R_{\\text{总}}}$ 可知，电阻越小功率越大。总电阻从小到大是：两根并联（高温挡）$\\rightarrow$ 单根工作（中温挡）$\\rightarrow$ 两根串联（保温挡）。',
    extension_tip:
      '如果工程师改用另一种设计，让两根电热丝 $R_1 = 44\\text{ }\\Omega$ 和 $R_2 = 176\\text{ }\\Omega$ 并联接在 $220\\text{ V}$ 电路中作为新高温挡，这时的总发热功率能达到多少瓦？（答：并联时两根各自独立满压发热，$P_{\\text{并}} = \\dfrac{220^2}{44} + \\dfrac{220^2}{176} = 1100\\text{ W} + 275\\text{ W} = 1375\\text{ W}$。）',
    math_check: {
      kind: 'order_compare',
      left: '(220 * 220) / 44',
      op: '>',
      right: '(220 * 220) / (44 + 176)',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.phy.electric-power.8',
    topic_id: 'phy.electric-power',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '一只标有“$8\\text{ V}\\quad 4\\text{ W}$”的小灯泡，要接在电压恒为 $12\\text{ V}$ 的电源上正常发光（忽略灯丝电阻随温度的变化），需要给它串联一个合适的定值电阻 $R$。小灯泡正常发光时，这个定值电阻 $R$ 消耗的电功率是多少瓦？',
    unit: 'W',
    input_hint: '只填数字',
    correct_value: '2',
    solving_tip:
      '“正常发光”就是灯两端电压等于额定电压、电流等于额定电流。先由铭牌用 $I_{\\text{额}} = \\dfrac{P_{\\text{额}}}{U_{\\text{额}}}$ 求出电流，再用串联分压求电阻 $R$ 两端的电压，最后用 $P = UI$ 求它的功率。',
    explanation:
      '①小灯泡正常发光时 $I = I_{\\text{额}} = \\dfrac{P_{\\text{额}}}{U_{\\text{额}}} = \\dfrac{4\\text{ W}}{8\\text{ V}} = 0.5\\text{ A}$（灯丝电阻 $R_L = \\dfrac{(8\\text{ V})^2}{4\\text{ W}} = 16\\text{ }\\Omega$）。\n' +
      '②灯两端电压 $U_L = 8\\text{ V}$，所以 $U_R = U - U_L = 12\\text{ V} - 8\\text{ V} = 4\\text{ V}$。串联电流处处相等，$I_R = 0.5\\text{ A}$（顺便可求 $R = \\dfrac{4\\text{ V}}{0.5\\text{ A}} = 8\\text{ }\\Omega$）。\n' +
      '③$P_R = U_R I_R = 4\\text{ V} \\times 0.5\\text{ A} = 2\\text{ W}$。验算：电路总功率 $P_{\\text{总}} = U I = 12\\text{ V} \\times 0.5\\text{ A} = 6\\text{ W} = 4\\text{ W} + 2\\text{ W}$，完全吻合，所以填 $2$。',
    pitfall_summary:
      '①用电源电压 $12\\text{ V}$ 会算出 $12 \\times 0.5 = 6\\text{ W}$，那是总功率。②串联只保证电流相同，功率不一定相同，不能直接填 $4$。③算出电阻 $8\\text{ }\\Omega$ 后不能填 $8$，题目问的是功率（W），不是电阻（Ω）。',
    core_understanding:
      '“正常发光”是用电器问题的关键信号：$U_{\\text{实}} = U_{\\text{额}}$、$I_{\\text{实}} = I_{\\text{额}}$、$P_{\\text{实}} = P_{\\text{额}}$。串联电路电流相等，各元件电功率之比等于电压之比（$P_L : P_R = U_L : U_R = 8 : 4 = 2 : 1$）。',
    extension_tip:
      '如果电源电压换成 $10\\text{ V}$，要让这只‘$8\\text{ V } 4\\text{ W}$’的灯泡仍正常发光，需要串联多大的电阻？（答：$U_R = 10\\text{ V} - 8\\text{ V} = 2\\text{ V}$，$R = 2\\text{ V} \\div 0.5\\text{ A} = 4\\text{ }\\Omega$。）',
    math_check: {
      kind: 'rational_eval',
      expression: '(12 - 8) * (4 / 8)',
      expected: '2',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.phy.electric-power.9',
    topic_id: 'phy.electric-power',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '现有甲灯标有“$12\\text{ V}\\quad 12\\text{ W}$”、乙灯标有“$12\\text{ V}\\quad 6\\text{ W}$”（忽略灯丝电阻随温度的变化）。将它们按左侧四种不同方式接入电路并闭合开关，请把每种工作情形与右侧对应的实际电功率数值准确配对：',
    left_items: [
      {
        id: 'l1',
        label: '将甲灯单独接在恒为 $6\\text{ V}$ 的电源两端时，甲灯的实际电功率',
      },
      {
        id: 'l2',
        label: '将甲、乙两灯并联接在恒为 $12\\text{ V}$ 的电源两端时，两灯消耗的总电功率',
      },
      {
        id: 'l3',
        label: '将甲、乙两灯串联接在恒为 $12\\text{ V}$ 的电源两端时，两灯消耗的总电功率',
      },
      {
        id: 'l4',
        label: '将甲、乙两灯串联接在可调电源两端，保证两灯均不超额定值损坏时电路允许的最大总电功率',
      },
    ],
    right_options: [
      {
        id: 'r1',
        label: '$4\\text{ W}$',
      },
      {
        id: 'r2',
        label: '$9\\text{ W}$',
      },
      {
        id: 'r3',
        label: '$3\\text{ W}$',
      },
      {
        id: 'r4',
        label: '$6\\text{ W}$',
      },
      {
        id: 'r5',
        label: '$18\\text{ W}$',
      },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r5' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r2' },
    ],
    misconception_hint:
      '甲灯电阻 12 Ω、额定电流 1 A，乙灯电阻 24 Ω、额定电流 0.5 A。看到 6 W 先想一想，甲灯电压减半，功率也会减半到 6 W 吗？',
    solving_tip:
      '先用铭牌算出两灯的电阻和额定电流（$R_{\\text{甲}} = 12\\text{ }\\Omega, I_{\\text{额甲}} = 1\\text{ A}$；$R_{\\text{乙}} = 24\\text{ }\\Omega, I_{\\text{额乙}} = 0.5\\text{ A}$）。再看每种接法下的电压或电流有没有超过额定值。',
    explanation:
      '①根据铭牌，甲灯的电阻和额定电流是 $R_{\\text{甲}} = \\dfrac{(12\\text{ V})^2}{12\\text{ W}} = 12\\text{ }\\Omega$、$I_{\\text{额甲}} = \\dfrac{12\\text{ W}}{12\\text{ V}} = 1\\text{ A}$，乙灯的是 $R_{\\text{乙}} = \\dfrac{(12\\text{ V})^2}{6\\text{ W}} = 24\\text{ }\\Omega$、$I_{\\text{额乙}} = \\dfrac{6\\text{ W}}{12\\text{ V}} = 0.5\\text{ A}$。\n' +
      '②甲灯单接 $6\\text{ V}$（l1 $\\rightarrow$ r3），电压变为额定电压的 $\\dfrac{1}{2}$，功率就是额定功率的 $\\dfrac{1}{4}$，即 $P_1 = \\dfrac{(6\\text{ V})^2}{12\\text{ }\\Omega} = 3\\text{ W}$，不是减半得到的 $6\\text{ W}$。\n' +
      '③两灯并联接到 $12\\text{ V}$ 电源上（l2 $\\rightarrow$ r5），各支路电压都等于额定电压 $12\\text{ V}$。两灯正常发光，总功率 $P_{\\text{并}} = 12\\text{ W} + 6\\text{ W} = 18\\text{ W}$。\n' +
      '④两灯串联接到 $12\\text{ V}$ 或可调电源上（l3 $\\rightarrow$ r1，l4 $\\rightarrow$ r2），总电阻 $R_{\\text{串}} = 12\\text{ }\\Omega + 24\\text{ }\\Omega = 36\\text{ }\\Omega$。接 $12\\text{ V}$ 时，总功率 $P_{\\text{串}} = \\dfrac{(12\\text{ V})^2}{36\\text{ }\\Omega} = 4\\text{ W}$。电源可调时，电流不能超过较小的额定电流 $I_{\\max} = 0.5\\text{ A}$，最大总功率 $P_{\\max} = I_{\\max}^2 R_{\\text{串}} = (0.5\\text{ A})^2 \\times 36\\text{ }\\Omega = 9\\text{ W}$。',
    pitfall_summary:
      '这三种算法都会误选 r4（$6\\text{ W}$）。①l1 把电压减半当成功率减半，得到 $12 \\div 2 = 6\\text{ W}$。②l3 用 $12\\text{ W} - 6\\text{ W} = 6\\text{ W}$ 相减，而总功率应相加。③l4 只算了乙灯的 $6\\text{ W}$，漏了甲灯的 $0.5^2 \\times 12 = 3\\text{ W}$。',
    core_understanding:
      '两个纯电阻为 $R_1, R_2$。不管串联还是并联，总功率都是实际功率之和（$P_{\\text{总}} = P_{1\\text{实}} + P_{2\\text{实}}$）。接同一个电源 $U$，$P_{\\text{并总}} = \\dfrac{U^2}{R_{\\text{并}}}$ 比 $P_{\\text{串总}} = \\dfrac{U^2}{R_1 + R_2}$ 大得多（本题 $18\\text{ W} = 4.5 \\times 4\\text{ W}$）。',
    extension_tip:
      '在 l3（甲、乙两灯串联接在 $12\\text{ V}$ 电源上，总功率 $4\\text{ W}$）的情形下，甲灯和乙灯各自消耗的实际功率分别是多少瓦？（答：串联电流相同，功率比等于电阻比 $12 : 24 = 1 : 2$，把 $4\\text{ W}$ 按 $1 : 2$ 分配，甲灯为 $\\dfrac{4}{3}\\text{ W}$，乙灯为 $\\dfrac{8}{3}\\text{ W}$，乙灯更亮。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'R_jia = 12^2/12 = 12 Ω (I_rated = 1 A), R_yi = 12^2/6 = 24 Ω (I_rated = 0.5 A). l1: 6^2/12 = 3 W (r3); l2: 12 + 6 = 18 W (r5); l3: 12^2/(12+24) = 144/36 = 4 W (r1); l4: I_max = 0.5 A => 0.5^2 * 36 = 9 W (r2). 6 W (r4) is the linear-halving distractor.',
    },
    verify: V_EXTRA,
  },
];

export const SLICE_EXPANSION: SeedSliceExpansion = {
  sliceId: 'physics-elec',
  topicIds: [
    'phy.circuit-series-parallel',
    'phy.current-voltage-rules',
    'phy.resistance-rheostat',
    'phy.ohms-law',
    'phy.electric-power',
  ],
  enrichments: ENRICHMENTS,
  extraQuestions: EXTRA_QUESTIONS,
};
