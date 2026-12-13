import type {
  Question,
  QuestionDeepExplanation,
  VerifyMetadata,
} from '../../src/schema/index.ts';
import type { SeedSliceExpansion } from './validate-slice.ts';

const V_EXTRA: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 英语教研扩充组（双人核验）',
  date: '2026-12-07',
};

const ENRICHMENTS: Record<string, QuestionDeepExplanation> = {
  // =========================================================================
  // 1. eng.pronouns-cases (人称代词与物主代词)
  // =========================================================================
  'q.eng.pronouns-cases.1': {
    solving_tip:
      '先圈出两处空格前后的核心动词：第一空紧跟在动词 teaches（教）后面，是动作承受者；第二空在后半句动词 like（喜欢）前面，是发出动作的主角。',
    explanation:
      '① 先理解句意：“李老师教我们英语，我们都非常喜欢她的课。”\n' +
      '② 判断第一空：固定结构 teach sb. sth. 表示“教某人某事（双宾语）”，空格跟在动词 teaches 后面当宾语（动作的对象），必须用宾格 us；如果误选 our，our English 就变成了“只教我们的英语”而缺了被教的人。\n' +
      '③ 判断第二空：and 连接后半个并列分句，空格位于谓语动词 like 前面当主语，必须用主格 we（all 是同位语）。\n' +
      '④ 综合两空得出“us; we”，正确选项为 D。自检：把句子拆成 Miss Li teaches us. 和 We like her classes. 读一遍，自然通顺。',
    pitfall_summary:
      '受中文“教我们英语”和“我们都喜欢”都说“我们”的影响，孩子容易两空填同一个词（全填 we 或全填 us），或看到后面有 English 就条件反射填形容词性物主代词 our。',
    core_understanding:
      '英语代词讲“站位决定身份”：站在动词前发号施令当主语用主格（I/we/they），站在动词或介词后接受动作用宾格（me/us/them）；这一主宾位置意识是初中学习宾语从句和定语从句关系代词（who/whom）的基石。',
    extension_tip:
      '家长追问：“如果把句中的‘我们’全都换成‘他们’，这两个空分别该填哪个英文词？”——答案：Miss Li teaches them English, and they all like her classes.（检验孩子能否把主前宾后的规则同步迁移到 them 与 they）。',
  },
  'q.eng.pronouns-cases.2': {
    solving_tip:
      '先看空格后面紧跟着什么词：空格后直接是系动词 is，没有任何名词跟在后面，说明这个词要独自顶替“我的雨伞”两个词的功能。',
    explanation:
      '① 先理解对话句意：“——这把红色的雨伞是你的吗？——不，不是。我的（雨伞）是蓝色的。”\n' +
      '② 分析空格周围结构：空格放在句首作主语，后面直接跟系动词 is，没有出现名词 umbrella。\n' +
      '③ 套用物主代词规则：“有名用形，无名用名”——如果后面有 umbrella 要写 My umbrella；现在省去了重复的名词 umbrella，就必须用名词性物主代词 Mine（相当于 My umbrella）。\n' +
      '④ 自检还原法：把 Mine 拆回 My umbrella 代入原句变成“My umbrella is blue.”，句意与语法完全吻合，且位于句首注意首字母大写 Mine。',
    pitfall_summary:
      '中文常省略名词直接说“我的是蓝色的”，孩子按字面直译极易只填 My，忽略了 my 就像“粘人精”，后面不跟名词绝对不能单独站立。',
    core_understanding:
      '牢记等式“名词性物主代词 = 形容词性物主代词 + 上文提过的名词”（mine = my + 名词，yours = your + 名词）。掌握这种省略替代机制，能帮孩子在初中阅读指代题和双重所有格（a friend of mine）中一眼看清指代对象。',
    extension_tip:
      '家长追问：“如果把答句改成‘我的雨伞是蓝色的’，把 umbrella 写出来，空格填什么？”——填 My（My umbrella is blue.），对比感受“有名用形，无名用名”。',
  },
  'q.eng.pronouns-cases.3': {
    solving_tip:
      '先圈出句首的关键词 between（在……之间）：它是一个介词，只要在介词管辖的范围内，后面不管并列几个代词，身份统统是介词宾语。',
    explanation:
      '① 先理解句意：“就咱俩私下说说（在你我之间），这个计划还需要更多时间。”\n' +
      '② 定位语法管家：between 是介词，英语规定所有介词（to, for, with, between, about 等）后面的代词都必须用宾格。\n' +
      '③ 逐个检查并列代词：between 后面用 and 连接了两个代词——you 的主格和宾格长相一样，仍是 you；但 I 是主格，不能跟在介词后面，必须换成宾格 me。\n' +
      '④ 自检遮挡法：哪怕口语里常听错成 you and I，按语法规范也必须改为“Just between you and me”，因此原句判断为错误（false）。',
    pitfall_summary:
      '因为平时经常练习主语结构“You and I are good friends”，孩子形成了“you and I”的顺口溜惯性，一旦前面换成了介词 between 或 for，也忘了把 I 改成宾格 me。',
    core_understanding:
      '并列连词 and 就像“天平”：左右两边地位完全平等。一旦整组“A and B”跟在动词或介词后面当宾语，A 和 B 都得用宾格（between you and me / for him and her），这与初中并列结构一致性的要求一脉相承。',
    extension_tip:
      '家长追问：“‘妈妈给我和姐姐买了一些草莓’里，for my sister and ______ 填 I 还是 me？”——填 me（遮住 my sister and，剩 for me，一秒听出对错）。',
  },
  'q.eng.pronouns-cases.4': {
    solving_tip:
      '遇到两个空都表示“她的”时，不要凭感觉猜，用手指挨个指着每一空后面的第一个词：看清后面到底有没有跟着具体的物品名词。',
    explanation:
      '① 先理解对话句意：“——这是谁的书包？是露西的吗？——是的，是她的（书包）。看，她的名字在上面呢。”\n' +
      '② 分析第一空：it’s ______ 后面直接打句号结束了，没有任何名词，这里表示“露西的书包（her schoolbag）”，无名词跟随，必须用名词性物主代词 hers（排除 A、D）。\n' +
      '③ 分析第二空：空格后面紧跟着名词 name（名字），表示“她的名字”，有名词跟随，必须用形容词性物主代词 her（排除 C）。\n' +
      '④ 自检代入：第一空 hers 展开成 her schoolbag（Yes, it’s her schoolbag.），第二空 her name is on it，完全通顺，故选 B。',
    pitfall_summary:
      'she（主格“她”）、her（宾格“她”/形容词性“她的”）、hers（名词性“她的东西”）三兄弟长得太像，孩子最容易在句末漏写 s（写成 It’s her），或者在名词前多加 s（写成 hers name）。',
    core_understanding:
      '口诀“有名用形（her + 名词），无名用名（hers 单独站）”。注意 her 身兼“宾格”和“形容词性物主代词”两职，而加了 -s 的 hers / ours / yours / theirs 内部已经打包了名词，后面绝不再接名词。',
    extension_tip:
      '家长追问：“‘我们的教室比他们的（教室）更大’：Our classroom is bigger than ______，空格填 their 还是 theirs？”——答案填 theirs（相当于 their classroom，因为后面不再重复写名词 classroom）。',
  },
  'q.eng.pronouns-cases.5': {
    solving_tip:
      '先圈出谓语动词 asked（要求、让）：看清“Tom and me”站在 asked 的后面，再用“遮挡法”把“Tom and”挡住，只读剩下的单人句子。',
    explanation:
      '① 先理解句意：“老师让汤姆和我去擦黑板。”\n' +
      '② 分析句子结构：主语是 The teacher（发出动作的人），谓语动词是 asked，后面的 Tom and me 是动作要求的对象，属于宾语位置（ask sb. to do sth.）。\n' +
      '③ 检查代词格：在动词 asked 后面作宾语，人名 Tom 没有主宾格变化，而“我”必须用宾格 me；同时把别人（Tom）放在前、自己（me）放在后也符合英语礼貌习惯。\n' +
      '④ 自检遮挡法：用手遮住“Tom and”，句子变成“The teacher asked me to clean the blackboard.”（绝不会说 asked I），完全正确，故判断为 true。',
    pitfall_summary:
      '单个人时孩子绝不会写出“asked I”，但只要加上“Tom and”组成双人团伙，孩子就容易误以为这组人是后面动作 clean 的主语，于是误把句子改成“Tom and I”。',
    core_understanding:
      '面对“某人和我”的并列代词题，最好用的方法就是“去同伴留自己”：挡住另一个人，如果单说 I 通顺就用“某人 and I”（主语），如果单说 me 通顺就用“某人 and me”（宾语），到初中复合宾语（宾语 + 宾补）句型中依然百试百灵。',
    extension_tip:
      '家长追问：“如果改成‘汤姆和我昨天擦了黑板’，开头该说 Tom and I 还是 Tom and me？”——说 Tom and I cleaned the blackboard.（遮住 Tom and，剩 I cleaned，作主语用主格）。',
  },

  // =========================================================================
  // 2. eng.nouns-count-plural (可数与不可数名词及复数变化)
  // =========================================================================
  'q.eng.nouns-count-plural.1': {
    solving_tip:
      '先确定四个选项里的核心名词 paper（纸）：在动笔前先问自己一句——“paper 表示纸张时在英语里能不能按张直接数？”定好可数性再筛选项。',
    explanation:
      '① 先理解句意：“妈妈，我能拿一些白纸来画画吗？”\n' +
      '② 判定核心词属性：paper（纸、纸张）在英语中是典型的物质类不可数名词——既不能直接加不定冠词 a，也没有复数词尾 -s。\n' +
      '③ 逐项排查：A 项多了不定冠词 a（不可数名词前不能直接加 a/an）；B 项错误地加了复数 -s（表示“纸张”时不能写 papers）；D 项用了 many（many 只能修饰可数名词复数）；C 项用 some（既可接可数复数也可接不可数名词，且在希望得到肯定回答的请求句 Can I have...? 中保留 some）修饰 white paper，完全正确。\n' +
      '④ 自检替换：若想表达“一张白纸”，必须借用量词说 a piece of white paper，故选 C。',
    pitfall_summary:
      '中文里常说“一张白纸、许多张白纸”，孩子容易把中文的“一张”直接等同于英语的 a，或把“许多纸”译成 many + papers，陷入中英可数性差异的误区。',
    core_understanding:
      '英语不可数名词遵守“三不原则”：前面不直接加 a/an，词尾不加复数 -s，前面不用 many 修饰（改用 some / much / a lot of）。熟记 paper（纸）、bread（面包）、milk（牛奶）、homework（家庭作业）等高频不可数名词，需要计数时借用量词 piece / glass / bottle。',
    extension_tip:
      '家长追问：“如果只想向妈妈要‘一张白纸’，英语怎么说才地道？”——a piece of white paper（借用量词 piece 来计数；如果是两张白纸，只把 piece 变复数：two pieces of white paper）。',
  },
  'q.eng.nouns-count-plural.2': {
    solving_tip:
      '先圈出句首的数字 Three（三个）和后面的系动词 are：确定空格必须填复数名词，再回忆 child 属不属于直接加 -s 的普通名词。',
    explanation:
      '① 先理解句意：“三个孩子正在图书馆里看书。”\n' +
      '② 确认单复数需求：空格前有明确大于 1 的基数词 Three，且谓语动词是复数 are，因此括号提示词 child 必须变为复数形式。\n' +
      '③ 调用不规则复数变形：child（孩子）是英语中最核心的不规则复数名词之一，不能按常规在词尾加 -s，而是要在词尾加 -ren 变成 children。\n' +
      '④ 自检拼写：c-h-i-l-d-r-e-n（注意不要在 children 后面画蛇添足再加 s 写成 childrens），代入句中“Three children are reading...”完全正确。',
    pitfall_summary:
      '一类错误是机械套用规则直接写成 childs；另一类更隐蔽的错误是知道 children，却误以为还没变复数又在末尾多加 s 写成 childrens（尤其在所有格 children’s Day 里混淆）。',
    core_understanding:
      '小学至初中必背的“七大核心不规则人体与人物复数”：child → children，man → men，woman → women，tooth → teeth，foot → feet，mouse → mice，person → people。它们变复数不走“-s 通道”，变所有格时直接在复数词尾加 ’s（如 Children’s Day）。',
    extension_tip:
      '家长追问：“‘儿童节’的正确英语写法是 Child’s Day、Childs’ Day 还是 Children’s Day？”——答案是 Children’s Day（不规则复数词尾本来没有 s，变名词所有格时直接在词尾加 ’s）。',
  },
  'q.eng.nouns-count-plural.3': {
    solving_tip:
      '拿到多选题先圈出每句的主角名词：A 的 bread、B 的 milk、C 的 children、D 的 sheeps，逐一用“可不可数？复数规不规则？”两把尺子量一量。',
    explanation:
      '① 检查 A 项：bread（面包）是不可数名词，前面不能直接加不定冠词 a（与可数的 an apple 并列时极易顺嘴带出 a），应改为“some bread”或“a piece of bread”，故 A 错。\n' +
      '② 检查 B 项：“新鲜牛奶对我们的健康有好处”，milk（牛奶）是不可数名词，没有复数形式，作主语时谓语动词一律用单数 is，故 B 正确。\n' +
      '③ 检查 C 项：“两个孩子正在扫地”，前面有数词 Two，child（孩子）的不规则复数是 children（后接复数谓语 are sweeping），故 C 正确。\n' +
      '④ 检查 D 项：sheep（绵羊）是“单复数同形”名词，五只绵羊仍是 five sheep，不能加 -s，故 D 错。综上正确选项为 B、C。',
    pitfall_summary:
      '两个最容易看走眼的陷阱：一是 A 项前面刚写了可数的 an apple，后面遇到不可数的 bread 也顺手加上了 a；二是 D 项看到数词 five 就习惯性给单复同形的 sheep 加上 -s。',
    core_understanding:
      '小学名词单复数必过三关：① 不可数饮食与日常词（bread 面包、milk 牛奶、water 水、paper 纸、homework 作业）前不加 a/an、后不加 -s、作主语配单数谓语 is；② 核心不规则复数（child → children，tooth → teeth，foot → feet）；③ 数量变多长相不变的“单复数同形词”（sheep 绵羊、deer 鹿）。',
    extension_tip:
      '家长追问：“‘山上有三只小鹿和四个孩子’里，deer 和 child 分别怎么变复数？”——three deer（单复同形，不加 -s）and four children（不规则复数，不写 childs）。',
  },
  'q.eng.nouns-count-plural.4': {
    solving_tip:
      '先给右侧踢走一眼假的“不可数名词加 -s”错项；再按左侧四句的场景线索（摘蔬菜做汤、口渴喝饮品、农场吃草+复数 are、早餐盘+单数 is/it）逐一对位！',
    explanation:
      '① 第 1 句配 three tomatoes（r4）：奶奶在菜园摘蔬菜做鸡蛋汤，tomato（西红柿）是以字母 o 结尾需加 -es 变复数的核心可数名词，配 three tomatoes。\n' +
      '② 第 2 句配 two glasses of milk（r5）：体育课后口渴想喝饮品，milk（牛奶）是不可数液体名词，借容器 glass 计数时“只把量词变复数 glasses，牛奶原形绝不加 -s”（直接淘汰语法错误干扰项 r3 two glasses of milks）。\n' +
      '③ 第 3 句配 many sheep（r2）：李叔叔农场的绿山坡上正在吃草的动物，且前面有复数存现结构 There are，sheep（绵羊）单复数同形不加 -s，配 many sheep。\n' +
      '④ 第 4 句配 some fresh bread（r1）：早餐盘里的食物，前面配单数系动词 There is，后半句用单数代词 it 指代“闻起来又暖又香甜”，只有不可数名词短语 some fresh bread 完全吻合。',
    pitfall_summary:
      '两大高频误区：一是第 2 句看到“两杯”就误选了前后都加 -s 的干扰项 two glasses of milks；二是第 3 句看见 many 后面 sheep 没带 -s 就怀疑它不是复数，不敢与前面的 There are 配对。',
    core_understanding:
      '一张配对表串起小学名词四大核心基本功：① 以 o 结尾的果蔬代表 tomato / potato 变复数加 -es；② 单复数同形动物代表 sheep / deer / fish（条数）配复数谓语不加 -s；③ 不可数食物（bread, milk）单数谓语代词用 is / it；④ 容器计量口诀“量词变复数，物质保原形”。',
    extension_tip:
      '家长追问：“如果把第 1 句里的‘三个西红柿’换成‘三张家庭照片（photo）’，词尾是加 -es 还是直接加 -s？”——答案：直接加 -s 写 three family photos！（以 o 结尾的名词大多数直接加 -s，小学重点记牢 tomatoes 和 potatoes 加 -es 即可）。',
  },
  'q.eng.nouns-count-plural.5': {
    solving_tip:
      '先判断核心食物 bread（面包）是不可数名词，再盯紧“数词 + 量词 + of + 不可数名词”这条公式里，到底该给谁加复数 -s。',
    explanation:
      '① 先理解对话句意：“——妈妈，我饿了。你能给我两片面包吗？——当然可以，给你。”\n' +
      '② 排除直接计数的错误：bread 在英语里按物质材料看待，属于不可数名词，绝不能直接跟数字或加 -s，立刻排除 B（two breads）和 D（末尾写成了 breads）。\n' +
      '③ 检查量词的单复数：不可数名词要借用可数的单位词 piece（片、块）来计数；因为前面数字是 two（大于 1），单位词 piece 本身是可数的，必须变复数为 pieces，排除 C（two piece）。\n' +
      '④ 自检口诀：“量词变复数，物质不加 s”，得出 two pieces of bread，故选 A。',
    pitfall_summary:
      '孩子最容易犯“顾头不顾尾”的错：要么光记得 bread 不可数，连前面的 piece 也不敢加 s（选了 C）；要么觉得“两片面包”两边都是两个，写出了 two pieces of breads（选了 D）。',
    core_understanding:
      '不可数名词的“容器/单位计量法”：数字管的是“容器/单位”（cup, glass, bottle, piece, pair），所以数字大于 1 时只把容器变复数，of 后面的不可数名词永远保持原形。到了初中主谓一致题中，Two pieces of bread are... 谓语也是看复数量词 pieces 用 are！',
    extension_tip:
      '家长追问：“‘三杯温水’和‘一张白纸’用英语量词结构分别该怎么说？”——答案：三杯水说 three glasses of warm water（量词 glass 加 -es，water 不变）；一张纸说 a piece of white paper（单数量词用 a piece）。',
  },

  // =========================================================================
  // 3. eng.be-vs-aux-do (be 动词与实义动词/助动词分工)
  // =========================================================================
  'q.eng.be-vs-aux-do.1': {
    solving_tip:
      '先看句子里有没有表示具体动作的“实义动词”：句中有 ride（骑车），有实义动词坐镇时，一般现在时绝不能请 am/is/are 出场。',
    explanation:
      '① 先分析中文意图：“你每天骑自行车上学吗？”时间词 every day 表示日常习惯，用一般现在时；核心动作是 ride a bike（骑自行车）。\n' +
      '② 遵循“一山不容二虎”原则：简单句的一般现在时里，实义动词 ride 和系动词 are 不能同时直接当谓语，因此包含 Are...ride 或 Do...are ride 的 B、C、D 全部犯了双谓语错误（D 还在 you 后面误加了 -s）。\n' +
      '③ 正确变疑问句：主语是第二人称 you，句中有实义动词 ride，变一般疑问句请出助动词 Do 放在句首，后面紧跟主语 you 和动词原形 ride。\n' +
      '④ 自检还原：把疑问句还原为陈述句“You ride a bike to school every day.”，语法严丝合缝，故选 A。',
    pitfall_summary:
      '初学英语最顽固的病句就是把 Are you...? 当成通用疑问开头，不管后面是形容词（Are you happy?）还是动作动词，统统套成“Are you ride...?”。',
    core_understanding:
      '英语句子的第一条规则——“be 动词与实义动词原形水火不容”：句中没动作（只有形容词、名词、介词短语）才由 Am/Is/Are 亲自上阵提问；句中已有动作（ride/like/go/have），必须请“工具人”助动词 Do/Does/Did 帮忙提问和否定。',
    extension_tip:
      '家长追问：“如果把主语‘你（you）’换成‘你哥哥（your brother）’，这句问话该怎么改？”——Does your brother ride a bike to school every day?（主语变三单，Do 升级为 Does，ride 仍保持原形）。',
  },
  'q.eng.be-vs-aux-do.2': {
    solving_tip:
      '看到句中的 like 先停一秒辨认身份：在这里它是实义动词“喜欢”，而不是介词“像……一样”，看看前面的否定词 isn’t 用得对不对。',
    explanation:
      '① 先核对目标句意：题目想表达“我弟弟不喜欢打篮球”，这里的“喜欢（like）”是表示心理活动的实义动词。\n' +
      '② 检查否定方式：主语 My brother 是第三人称单数，否定实义动词 like 必须请出助动词 doesn’t，正确句子应为“My brother doesn’t like playing basketball.”。\n' +
      '③ 剖析原句错因：原句写成了 isn’t like，在英语里“be like”中的 like 是介词，意思是“像……”，整句话意思歪曲成了“我弟弟不像打篮球”，既语法错位又语义荒谬。\n' +
      '④ 因此原句表达错误，判断为 false。',
    pitfall_summary:
      '孩子受中文“不是喜欢”或平时背过“What is he like?（他性格怎么样/长什么样）”的干扰，把动词 like（喜欢）和介词短语 be like（像）混为一谈，写出 I’m not like / He isn’t like。',
    core_understanding:
      '一词双身要靠“搭档”区分：don’t / doesn’t + like 表示“不喜欢”（like 是动词）；isn’t / aren’t + like 表示“不像”（like 是介词）。分清实义动词和介词，能帮孩子在初中轻松拿下 What does he like?（他喜欢什么）与 What is he like?（他是个怎样的人）的经典辨析。',
    extension_tip:
      '家长追问：“‘这只小猫看起来不像老虎’和‘这只小猫不喜欢鱼’，哪句用 isn’t like，哪句用 doesn’t like？”——不像老虎用 isn’t like a tiger；不喜欢鱼用 doesn’t like fish。',
  },
  'q.eng.be-vs-aux-do.3': {
    solving_tip:
      '做这种对比填空题，最稳的诀窍是“往空格后面看”：看看空格后面到底有没有跟着一个动词原形！有动词原形和没动词原形完全走两条路。',
    explanation:
      '① 先理解对话句意：“——旅行结束后你姐姐累吗？——不，她一点儿也不觉得累。”\n' +
      '② 破译第一空：“______ your sister tired after the trip?”主语 your sister 后面直接是形容词 tired（疲惫的）和介词短语 after the trip，全句没有任何动词原形！缺谓语时必须由 be 动词补位，三单主语用 Is（排除 A、C）。\n' +
      '③ 破译第二空：“she ______ feel tired at all.”空格后面出现了系动词原形 feel（感觉），feel 不是 be 动词，它的否定必须像实义动词一样借助助动词 doesn’t（排除 B）。\n' +
      '④ 自检对比：Is she tired?（be + 形容词）对比 She doesn’t feel tired.（doesn’t + 动词原形 feel），故选 D。',
    pitfall_summary:
      '两句都在讲“累不累（tired）”，孩子只盯着 tired 是形容词，很容易在第二空忽略了前面多出来的动词 feel，顺手选成“Is; isn’t”（B 项）。',
    core_understanding:
      '判断填 be（am/is/are）还是助动词（do/does）的标尺：只看主语/空格后面有没有“动词原形”（be 以外的实义动词或感官动词 feel/look/sound）。没有动词原形 → 必填 be；已有动词原形 → 必填 do/does/did。',
    extension_tip:
      '家长追问：“如果把答句里的 feel 删掉，变成‘No, she ______ tired at all.’，这时空格该填 doesn’t 还是 isn’t？”——删掉 feel 后没了动词原形，就要改填 isn’t！',
  },
  'q.eng.be-vs-aux-do.4': {
    solving_tip:
      '逐句给五个选项做“动词体检”：先把每句里的实义动词（如 have、like）圈出来；圈不出来的句子说明只有名词、形容词或地点短语，必须归 be 动词管。',
    explanation:
      '① 检查 A 项：句中只有名词 a doctor（一名医生），没有实义动词，三单主语 your mother 用 Is 提问完全正确。\n' +
      '② 检查 B 项：hungry（饿的）是形容词，不是动词，不能用 Do，更不能 Do 和 are 叠罗汉，应改为“Are you hungry?”，故 B 错。\n' +
      '③ 检查 C 项：have（有、养）是实义动词，否定句不能用 am not，必须借助助动词改为“I don’t have a pet dog.”，故 C 错。\n' +
      '④ 检查 D 项：like 是实义动词，三单主语 My sister 否定用 doesn’t + 原形 like，完全正确。\n' +
      '⑤ 检查 E 项：句中只有地点介词短语 at home（在家）和时间状语，无实义动词，主语 We 配系动词 are 完全正确。综上选 A、D、E。',
    pitfall_summary:
      '两大中文负迁移重灾区：一是把形容词“饿”当成动词或写出 Do you are hungry；二是受“我没有……”影响写出 I am not have...，忘了 have 表“拥有”时是实实在在的实义动词。',
    core_understanding:
      '把简单句分成两大阵营：①“状态/身份/位置阵营”（be + 名词 a doctor / 形容词 hungry / 介词短语 at home），否定疑问全靠 am/is/are 自己变；②“动作/拥有阵营”（have/like/go 等实义动词），否定疑问全靠 do/does/did 来帮忙。',
    extension_tip:
      '家长追问：“怎么用英语说‘我今天不忙’和‘我今天没有空’？”——不忙（busy 是形容词）：I’m not busy today.；没有空（have free time 有动词 have）：I don’t have free time today.',
  },
  'q.eng.be-vs-aux-do.5': {
    solving_tip:
      '先看句中的动词 like 和答句线索“Yes, they do.”，确定要用助动词；再数一数主语“Lily and her brother”到底是几个人，不要只看第一个词 Lily！',
    explanation:
      '① 先理解对话句意：“——莉莉和她弟弟喜欢游泳吗？——是的，他们喜欢。”\n' +
      '② 确定词类（be 还是 do）：问句中有实义动词原形 like（喜欢），且答句用了“Yes, they do.”首尾呼应，因此句首必须填助动词，不能填 Are。\n' +
      '③ 确定单复数（Do 还是 Does）：主语不是单独的 Lily，而是由 and 连接的“Lily and her brother”（莉莉和她弟弟），合起来是两个人（相当于答句里的复数代词 they），所以助动词用原形 Do，不能用三单的 Does。\n' +
      '④ 自检问答一致：“Do they like... — Yes, they do.”问答完全匹配，句首首字母大写填 Do。',
    pitfall_summary:
      '许多孩子一看到空格后面紧挨着单数人名 Lily，眼睛还没往后扫完“and her brother”，手就已经写下了 Does，犯了“只看局部不看完整主语”的粗心错误。',
    core_understanding:
      '一般疑问句有两条规则：①“怎么问就怎么答”——答句的 Yes, they do. 其实是逆向验算问句主语（they = 复数）和助动词（do）的天然答案提示器；②“A and B”并列两个人或物作主语时，按复数处理。',
    extension_tip:
      '家长追问：“如果把问句主语改成只有莉莉一个人‘______ Lily like swimming?’，问句开头和肯定答句分别要怎么改？”——答案：Does Lily like swimming? — Yes, she does.（单数主语助动词同步换成 Does）。',
  },

  // =========================================================================
  // 4. eng.sentence-skeleton (简单句基本骨架与词性对位)
  // =========================================================================
  'q.eng.sentence-skeleton.1': {
    solving_tip:
      '分别圈出前半句的动词 smelled（闻起来）和后半句的动词 drank（喝）：先辨认哪个是描述状态的“感官系动词”，哪个是具体动作的“实义动词”。',
    explanation:
      '① 先理解句意：“这锅汤闻起来香极了，孩子们开心地把它喝了。”\n' +
      '② 分析第一空：smelled 是感官系动词 smell（闻起来）的过去式，构成“主语（The soup）+ 系动词（smelled）+ 表语”结构，用来说明主语汤的特征，后面必须接形容词 delicious，不能接加 -ly 的副词（排除 A、D）。\n' +
      '③ 分析第二空：后半句主干是“the children drank it”（主谓宾结构），空格用来修饰实义动作 drank（怎么喝？开心地喝），修饰动作动词必须用副词 happily（排除 C）。\n' +
      '④ 自检替换：把 smelled 换成 was → The soup was delicious（通顺），说明填形容词对；故选 B。',
    pitfall_summary:
      '中文里“闻起来很香地……”或“喝得很开心”听起来差不多，孩子要么把两空都选成形容词（C），要么误以为只要跟在动词后面就统统得加 -ly，把系动词后面也错填成 deliciously（A）。',
    core_understanding:
      '“主系表”与“主谓宾”的词性分水岭：五官感官系动词（look 看起来、sound 听起来、smell 闻起来、taste 尝起来、feel 摸起来/觉得）本质上和 be 动词是一家，后面接形容词说明主语“是什么样”；而实义动词表示具体动作，要用 -ly 副词修饰“做得怎么样”。',
    extension_tip:
      '家长追问：“如果把前半句换成‘妈妈做的蛋糕尝起来很甜’，sweet 后面要不要加 -ly？”——不加！The cake tastes sweet.（taste 是感官系动词，后接形容词 sweet）。',
  },
  'q.eng.sentence-skeleton.2': {
    solving_tip:
      '先找空格要修饰的对象：空格前面是动词短语 listen to the teacher（听老师讲课），问问自己——这里是在描述“怎样听”这个动作吗？',
    explanation:
      '① 先理解句意：“上课时请认真听老师讲课。”这是一个以 Please 开头的祈使句（省略了主语 you）。\n' +
      '② 分析句子骨架：谓语动作是 listen to（听），the teacher 是介词宾语，in class 是地点/时间状语；空格补充说明“听”这个动作的方式（认真地听）。\n' +
      '③ 转换词性：括号里给出的 careful（认真的、仔细的）是形容词，不能直接修饰实义动词 listen；必须在词尾加 -ly 变成方式副词 carefully。\n' +
      '④ 自检拼写：careful 本身有一个 l，加 -ly 后变成双 l（c-a-r-e-f-u-l-l-y），不要漏写一个 l！',
    pitfall_summary:
      '一类错误是直接照抄形容词原形 careful（和 Be careful! 混淆了，Be careful 里前面是系动词 Be 才用形容词）；另一类高频拼写错是写成 carefuly，少写了一个字母 l。',
    core_understanding:
      '对比记忆最深刻：“Be careful!”是“系动词 + 形容词（表状态）”；“Listen carefully!”是“实义动词 + 副词（表动作方式）”。分清形容词和副词的岗位分工，到初中做语法填空和完形词性辨析题时就能一秒定乾坤。',
    extension_tip:
      '家长追问：“‘他是一个认真的男孩，他写作业很认真’——这两处‘认真’分别用 careful 还是 carefully？”——He is a careful boy（修饰名词 boy 用形容词）, and he does his homework carefully（修饰动作 does his homework 用副词）。',
  },
  'q.eng.sentence-skeleton.3': {
    solving_tip:
      '连词成句切忌按中文语序排！先抓出“谁（主语）+ 干了什么（谓语宾语）”摆在最前面，再按“方式（怎么干）→ 地点（在哪干）→ 时间（何时干）”依次往后挂。',
    explanation:
      '① 先找句子主干（谁 + 做了什么）：主角主语是 w1“The children”（孩子们），核心动作与宾语及方式副词绑在词块 w2“flew kites happily”（开心地放了风筝），主干排在最前：w1 → w2。\n' +
      '② 再排句末状语（地点 vs 时间）：剩下的 w3“in the park”（在公园里）是地点状语，w4“yesterday”（昨天）是时间状语。\n' +
      '③ 遵循英语“先地点、后时间”的语序规律：in the park 排在 yesterday 前面，即 w3 → w4。\n' +
      '④ 连起来通读验算：“The children flew kites happily in the park yesterday.”（顺序 w1 → w2 → w3 → w4），结构地道自然。',
    pitfall_summary:
      '受中文“孩子们【昨天】【在公园里】开心地放风筝”的母语习惯干扰，孩子最容易把时间 yesterday 和地点 in the park 塞到主语后面、动词前面，或者把时间排在地点前面。',
    core_understanding:
      '中英文句子结构的最大差异在于“重心位置”：中文习惯先把时间、地点铺垫完再说动作；英语则是“开门见山先亮主谓宾主干”，然后按“方式（Manner）→ 地点（Place）→ 时间（Time）”把修饰语挂在句尾（简称 MPT 顺序）。',
    extension_tip:
      '家长追问：“把‘我每天早上在房间里大声朗读英语’按英语语序排一排？”——I read English（主谓宾）aloud（方式）in my room（地点）every morning（时间）.',
  },
  'q.eng.sentence-skeleton.4': {
    solving_tip:
      '看到 look 先别急着套“感官系动词 + 形容词”！定睛看清楚后面有没有跟着介词 at——“look”和“look at”的语法身份完全不同！',
    explanation:
      '① 先核对句意：“她生气地看着我。”\n' +
      '② 辨认动词真实身份：句中不是单独的 looked，而是动词短语 looked at me（看着我）。一旦加上介词 at 并接了宾语 me，look at 就不再是表示“看起来……”的系动词，而是实实在在表示眼神投射动作的实义动词短语！\n' +
      '③ 检查修饰词词性：既然 looked at 是实义动作，说明“带着怎样的神态去看着我”，就必须用副词：把形容词 angry（以辅音 + y 结尾）变 y 为 i 加 -ly 成为副词 angrily。\n' +
      '④ 词性搭配和拼写完全无误，因此原句判断为正确（true）。',
    pitfall_summary:
      '很多孩子刚背熟“look 是感官系动词，后面要接形容词 angry”，就成了机械套公式，一看见 looked 后面出现了 -ly 结尾的 angrily 就误判为病句，忽略了中间关键的介词 at。',
    core_understanding:
      '英语里有一批“双面动词”（look, taste, smell, feel）：① 单独接表语、意思带“……起来”时是系动词，配形容词（She looked angry. 她看起来很生气）；② 带上宾语表具体动作时是实义动词，配副词（She looked at me angrily. 她生气地看着我）。',
    extension_tip:
      '家长追问：“对比翻译：‘厨师仔细地尝了尝汤，汤尝起来很棒’——两处 taste 后面分别跟什么词？”——The chef tasted the soup carefully（动作+副词）, and it tasted great（系动词+形容词）.',
  },
  'q.eng.sentence-skeleton.5': {
    solving_tip:
      '抓出四个选项的谓语动词逐个过筛子：找一找哪一句的动词能被替换成 is / are 而句子骨架依然成立，还要小心别把“be + doing 进行时”误认成主系表！',
    explanation:
      '① 分析 A 项：“The boy kicked the ball hard.”中 kicked（踢）是实义动作，the ball 是宾语，hard 是副词作状语，属于“主谓宾（SVO）”结构。\n' +
      '② 分析 B 项：“The milk tastes a little sour.”（牛奶尝起来有点酸）中，tastes 是感官系动词，sour（酸的）是形容词作表语（a little 修饰 sour），说明主语牛奶的状态特征，换成“The milk is sour”依然成立，属于标准的“主语 + 系动词 + 表语（SVC）”结构。\n' +
      '③ 分析 C 项：“is sleeping”是现在进行时（正在睡觉），这里的 is 是帮 sleeping 构成时态的助动词，sleeping 是实义动作，属于“主谓（SV）”结构，绝不是主系表！\n' +
      '④ 分析 D 项：reads（读）是实义动词，newspapers 是宾语，属于“主谓宾（SVO）”结构。故选 B。',
    pitfall_summary:
      'C 选项是全题最大的迷惑项！孩子一看见句子里有 is，就立刻以为是“主系表”，分不清“is + 形容词/名词（系动词作主系表）”和“is + 动词-ing（助动词构成现在进行时）”。',
    core_understanding:
      '识别“主系表”的通用试金石：① 谓语必须是 be 动词、感官系动词（look/sound/taste/smell/feel）或变化系动词（become/get/turn）；② 后面跟的表语用来回答主语“是什么/怎么样”（通常是形容词或名词），而不是正在做的动作（be doing 是进行时谓语）。',
    extension_tip:
      '家长追问：“‘树叶在秋天变黄了（Leaves turn yellow in autumn.）’是主谓宾还是主系表？”——主系表！（turn 在这里意为“变得”，是变化系动词，yellow 是形容词作表语）。',
  },

  // =========================================================================
  // 5. eng.present-simple-3sg (一般现在时与第三人称单数变化)
  // =========================================================================
  'q.eng.present-simple-3sg.1': {
    solving_tip:
      '先圈出时间标志词 every day（每天）确定一般现在时，再圈出两个分句的主语 Tom 和 he（都是单个人），同时分清第一空是实义动词“做作业”还是助动词！',
    explanation:
      '① 先理解句意：“汤姆每天晚饭后马上做作业，所以他不熬夜。”every day 表明是日常规律性习惯，全句用一般现在时。\n' +
      '② 分析第一空：固定搭配 do one’s homework 中的 do 是实义动词“做”；主语 Tom 是第三人称单数（不是你、不是我、只有一个人），肯定句中实义动词 do 要加 -es 变为 does（排除 A、D）。\n' +
      '③ 分析第二空：后半句主语 he 同样是第三人称单数，要对实义动词短语 stay up late（熬夜）进行否定，必须请出三单否定助动词 doesn’t，后面紧跟动词原形 stay（排除 B）。\n' +
      '④ 自检两处身份：前一个 does = 实义动词“做”，后一个 doesn’t = 否定助动词，故选 C。',
    pitfall_summary:
      '很多孩子平时只把 do / does 当成提问或否定的“助动词工具人”，一看到肯定句“Tom ______ his homework”就犯迷糊，误以为肯定句里不能出现 does 而错选了原形 do。',
    core_understanding:
      '务必帮孩子理清 do / does 的“双重角色”：① 作实义动词时意为“做、干”（如 do homework / do housework），三单肯定句变 does，三单否定句甚至会出现“He doesn’t do his homework”（前助后实）的奇妙组合！② 作助动词时本身无词义，专门帮其他动词变否定和疑问。',
    extension_tip:
      '家长追问：“把‘汤姆每天做作业’改成否定句‘汤姆周日不做作业’，怎么说才不漏词？”——Tom doesn’t do his homework on Sundays.（不要漏掉后面那个表示“做”的原形 do！）。',
  },
  'q.eng.present-simple-3sg.2': {
    solving_tip:
      '先圈出时间词 every weekend（每周末）和主语 My cousin（我的堂/表兄妹，单数），确定要用三单形式；再盯住 study 末尾的“字母 d + y”决定怎么变形。',
    explanation:
      '① 先理解句意：“我的表哥（或表姐/妹）每个周末学一个小时数学。”\n' +
      '② 判定时态与人称：every weekend 表示规律性习惯，用一般现在时；主语 My cousin 指单个人，属于第三人称单数，谓语动词必须变为三单形式。\n' +
      '③ 检查词尾变形规则：study 以字母 y 结尾，往左看一位是字母 d——d 不在五个元音字母（a, e, i, o, u）之列，属于“辅音字母 + y”结尾，必须把 y 改为 i 再加 -es，写成 studies。\n' +
      '④ 自检对比：play 是“元音字母 a + y”直接加 s（plays），而 study 是“辅音字母 d + y”改 y 为 i 加 es（studies），拼写无误。',
    pitfall_summary:
      '孩子最常见的拼写失误有两种：一是偷懒直接在 y 后面加 s 写成 studys；二是只把 y 改成了 i 却忘了加 es，或把 play 也错改成 plaies。',
    core_understanding:
      '以 y 结尾的词变形（无论是名词变复数 family → families 还是动词变三单 study → studies、过去式 studied）共享同一条底层拼写规则：“辅音 + y 改 i 加 es/ed；元音（a/e/i/o/u）+ y 直接加 s/ed”（如 plays, buys, enjoys, stays）。',
    extension_tip:
      '家长追问：“fly（飞翔）和 buy（购买）同样以字母 y 结尾，变成第三人称单数时拼写有什么不同？”——答案：fly 是辅音字母 l + y，改 y 为 i 加 es 变 flies；buy 是元音字母 u + y，直接加 s 变 buys。',
  },
  'q.eng.present-simple-3sg.3': {
    solving_tip:
      '一眼先抓住句首的大写助动词 Does！只要“照妖镜”Does 已经在句首亮了相，立刻往后找实义动词，检查它有没有乖乖脱掉 -s/-es 外套变回原形。',
    explanation:
      '① 先理解句意：“你爸爸是坐地铁去上班的吗？”\n' +
      '② 检查一般疑问句分工：主语 your father 是第三人称单数，变一般疑问句时已经在句首请出了三单助动词 Does。\n' +
      '③ 找出重复变形错误：助动词 Does 已经把体现第三人称单数的“-es 标志”扛在了自己肩上，后面的实义动词就必须还原成动词原形 go，原句写成了 goes 属于“双重三单”病句。\n' +
      '④ 正确句子应为“Does your father go to work by subway?”，因此原句判断为错误（false）。',
    pitfall_summary:
      '孩子在写疑问句和否定句时，眼睛紧挨着三单主语 your father，手就会不由自主地写出 father goes，忘了句首的 Does 已经替它完成了三单变形。',
    core_understanding:
      '在同一组谓语（助动词与实义动词之间）里，第三人称单数的 -s/-es 标志只出现一次：肯定句没有助动词时，-s/-es 加在实义动词上（father goes）；疑问句或否定句请出 Does / doesn’t 后，-es 被助动词收走，后面的实义动词立即还原为原形（Does father go / father doesn’t go）。注意：若同一三单主语带有并列的多个实义动词谓语，则每个并列谓语动词都要用三单（如 He gets up early and goes to school.）。',
    extension_tip:
      '家长追问：“把这句改成否定句‘我爸爸不坐地铁上班’，go 要不要加 -es？”——不加！My father doesn’t go to work by subway.（doesn’t 后同样还原为 go）。',
  },
  'q.eng.present-simple-3sg.4': {
    solving_tip:
      '排一般疑问句先背出四步骨架口令：“助动词打头阵 → 主语紧跟上 → 动词原形排第三 → 宾语和时间放最后”，按号入座绝不乱！',
    explanation:
      '① 第一步找句首助动词：一般疑问句没有特殊疑问词时，大写开头的助动词 s1“Does”必须排在第一位。\n' +
      '② 第二步找句子的主角（主语）：谁弹钢琴？是“你哥哥”s2“your brother”，紧跟在 Does 后面（s1 → s2）。\n' +
      '③ 第三步放核心动作与宾语：Does 后面接动词原形 s3“play”，弹奏西洋乐器要加定冠词 the，接宾语 s4“the piano”（play the piano 弹钢琴）。\n' +
      '④ 第四步挂时间状语与问号：带问号的时间词块 s5“on Sundays?”（每个星期天）放在句尾。连读验算：“Does your brother play the piano on Sundays?”（s1 → s2 → s3 → s4 → s5），完全正确。',
    pitfall_summary:
      '孩子容易犯两类语序错误：一是把 Does 和 play 粘在一起写成“Does play your brother...”，忘了主语必须夹在助动词和实义动词中间；二是把时间 on Sundays 塞到动词 play 前面。',
    core_understanding:
      '英语一般疑问句的核心密码是“助主谓结构”（Auxiliary + Subject + Base Verb）：助动词（Do/Does/Did/Will/Can）站在主语前，实义动词原形站在主语后，两人像左右护法一样把主语夹在正中间。初中宾语从句要“恢复陈述语序”时，正是把助动词撤走、让三单 -s 回到动词身上！',
    extension_tip:
      '家长追问：“为什么弹钢琴说 play the piano（有 the），打篮球却说 play basketball（没有 the）？”——英语习惯：西洋乐器前加 the，球类与棋类运动前不加冠词。',
  },
  'q.eng.present-simple-3sg.5': {
    solving_tip:
      '先圈出时间词 every day 确定一般现在时；再把动词前面的完整主语“Tom and Jim”整块框起来数一数人数，不要只盯着离空格最近的 Jim！',
    explanation:
      '① 先理解句意：“汤姆和吉姆每天骑自行车去上学。”every day 表示每天重复的日常习惯，用一般现在时（排除表示正在进行的 C 项和不能单独作谓语的 D 项）。\n' +
      '② 精准核定主语单复数：句子的主语不是单个人 Jim，而是由并列连词 and 把两个人连起来的“Tom and Jim”（汤姆和吉姆），总人数是 2 人，可以用复数代词 they 来替换！\n' +
      '③ 匹配动词形式：一般现在时中，只有“第三人称单数（1 个人/物）”动词才加 -s/-es；复数主语（they）后面的实义动词一律用原形 go（排除三单形式 B 项 goes）。\n' +
      '④ 自检替换：Tom and Jim = They → They go to school by bike every day. 故选 A。',
    pitfall_summary:
      '孩子做题求快时习惯“就近看一眼”——看到空格左边紧挨着单数人名 Jim，就顺手选了三单 goes（B 项），落入了“把并列复数主语误判为单数”的经典圈套。',
    core_understanding:
      '判断主谓一致不能只看“邻居”，必须框出“整个主语团队”：由 and 连接两个不同的人或物（A and B）作主语时，相当于复数 they，动词用原形；到了初中还会对比“A with B / A as well as B”（主语只算 A，谓语看 A），先打牢 and 表复数的根基至关重要。',
    extension_tip:
      '家长追问：“如果把 and 换成 with，变成‘Tom with his brother ______ to school every day’，主语算谁？”——with his brother 只是伴随修饰，真正主语只有 Tom 一个人，这时就要填 goes！',
  },

  // =========================================================================
  // 6. eng.past-simple-irregular (一般过去时与不规则动词过去式)
  // =========================================================================
  'q.eng.past-simple-irregular.1': {
    solving_tip:
      '先圈出问句末尾的过去时间地标 last Sunday（上周日）确定一般过去时；再分别看问句（有助动词帮忙）和答句（肯定句无助动词）里 go 该穿哪套衣服。',
    explanation:
      '① 先理解对话句意：“——上周日你去哪儿了？——我和爸爸去了科技馆。”last Sunday 是明确的过去时间标志，问答两句都必须用一般过去时（立刻排除一般现在时的 A 项）。\n' +
      '② 分析问句第一空：问句“Where ______ you go...?”后面已经有实义动词原形 go，特殊疑问句必须请出过去时的助动词 did（不能用系动词 were，否则 were 和 go 双动词冲突，排除 C 项）。\n' +
      '③ 分析答句第二空：答句“I ______ to the Science Museum...”是肯定陈述句，没有助动词 did，谓语动词 go 必须亲自变成不规则过去式 went（排除仍用原形的 B 项）。\n' +
      '④ 自检问答配对：“Where did you go? — I went...”，一问一答严丝合缝，故选 D。',
    pitfall_summary:
      '孩子最容易在答句上栽跟头：看到问句里写的是原形 go，回答时也顺手照抄成“I go...”（选了 B），忘了问句用原形是因为有 did 顶着，答句撤掉了 did 动词就得变回过去式 went！',
    core_understanding:
      '一般过去时对话的“接力棒原理”：问句中助动词 did 接过了“过去时接力棒”，所以实义动词休息用原形（Where did you go?）；肯定答句中助动词退场，实义动词必须亲自接棒变成过去式（I went...）。这是整个K12听说读写与情景交际的核心基本功。',
    extension_tip:
      '家长追问：“用同样的规律回答：‘What did you see in the museum?（你在博物馆看到了什么？）’——回答‘我看到了一个机器人’该用 see 还是 saw？”——用过去式 saw：I saw a robot.',
  },
  'q.eng.past-simple-irregular.2': {
    solving_tip:
      '先圈出句尾的过去时间标志 two days ago（两天前），确认填过去式；再回忆 buy（买）的过去式拼写，特别小心别跟长得很像的“带来（bring）”多写一个字母 r！',
    explanation:
      '① 先理解句意：“妈妈两天前给我买了一双新跑鞋。”\n' +
      '② 判定句子时态：句末的“一段时间 + ago”（two days ago 两天前）是一般过去时的铁杆标志词，且不管主语 Mum 是不是三单，过去时一律只用动词过去式。\n' +
      '③ 写出不规则过去式：buy（买）是不规则动词，不能直接加 -ed 写 buyed，它的过去式是 bought。\n' +
      '④ 自检易混词拼写：buy 原形里没有字母 r，所以过去式 b-o-u-g-h-t 里也绝对没有字母 r（有 r 的 brought 是 bring“带来”的过去式），核对无误。',
    pitfall_summary:
      'bought（买）和 brought（带来）是小学高年级到中考错误率最高的一对“孪生拼写陷阱”，很多孩子背熟了 -ought 结尾，下笔时却稀里糊涂多塞进一个 r 写成 brought。',
    core_understanding:
      '巧用“字母基因溯源法”彻底分清这对双胞胎：看原形有没有字母 r！buy（买，无 r）→ bought（无 r）；bring（带来，第二位就是 r）→ brought（第二位保留 r）。顺带把 think → thought、fight → fought 归入“-ought 家族”一网打尽。',
    extension_tip:
      '家长追问：“‘爸爸昨天给我买（buy）了一本书，今天我把它带（bring）到了学校’——两个过去式分别怎么拼？”——买是 bought（无 r），带来是 brought（有 r）！',
  },
  'q.eng.past-simple-irregular.3': {
    solving_tip:
      '先圈出两个破题线索：时间词 just now（刚才）和并列动词 walked out（走了出去）——两边时态必须一致！再想想 put 变过去式到底加不加 -ed。',
    explanation:
      '① 先理解句意：“他刚才把书放在书桌上，然后走了出去。”\n' +
      '② 确定句子时态：句中的 just now（刚才，相当于 a moment ago）以及 and 后面并列的过去式 walked out，双重证明前半句动作发生在过去，必须用一般过去时（排除一般现在时三单 B 项 puts 和非谓语 D 项 putting）。\n' +
      '③ 识别同形不规则过去式：put（放）属于“AAA 型（原形、过去式、过去分词三态完全同形）”的不规则动词，它的过去式依然是 put，英语里根本不存在 putted 这个词（排除 C 项）。\n' +
      '④ 逆向验算：主语 He 是三单，如果是现在时肯定得加 -s 写 puts；这里偏偏用不加 -s 的 put，恰恰证明它是过去式！故选 A。',
    pitfall_summary:
      '一半孩子看到过去时间 just now，想当然地双写 t 加 -ed 造出假词 putted（选 C）；另一半孩子只看到主语 He 是三单，没注意 just now 和 walked，条件反射选了 puts（选 B）。',
    core_understanding:
      '牢记一组高频“AAA 不变身动词”：put（放）、read（读，过去式拼写不变但读音变 /red/）、cut（切）、hurt（弄伤）、cost（花费）、let（让）、hit（击打）、set（放置）——它们的过去式与原形拼写一模一样，绝不加 -ed！在中考阅读与改错里，“He + put/cut/read/hurt（无 -s）”就是一般过去时的隐形信号灯。',
    extension_tip:
      '家长追问：“‘He cut his finger yesterday.’里的 cut 是现在时还是过去时？你是怎么看出来的？”——是过去时：一是有 yesterday；二是主语 He 是三单，如果是一般现在时必须写 cuts，这里没加 -s，说明 cut 是过去式（cut - cut - cut 同形）。',
  },
  'q.eng.past-simple-irregular.4': {
    solving_tip:
      '注意逗号前后的时间对比！前半句有 last year（去年），后半句是 now（现在），我们填的是前半句，确定一般过去时后回忆 teach 的不规则变化。',
    explanation:
      '① 先理解句意：“王老师去年教我们英语，现在他在另一所学校工作。”\n' +
      '② 区分前后时态：这是一个“今昔对比”并列句——后半句有 now，所以用一般现在时三单 works；前半句有明确的过去时间标志 last year（去年），必须用一般过去时。\n' +
      '③ 写出正确过去式：teach（教）是不规则动词，不能直接加 -ed 写成 teached，它的过去式是 taught（拼写：t-a-u-g-h-t）。\n' +
      '④ 自检拼写陷阱：注意中间是元音组合 au（taught），不要受 bought / thought 的影响错拼成 tought！',
    pitfall_summary:
      '两个高频错误：一是把 teach 当成规则动词直接加 -ed 写成 teached；二是背过了 -ought 家族后混淆了 a 和 o，把 taught 错拼成 tought，或者反过来把 thought（想）错拼成 thaught。',
    core_understanding:
      '把“-aught 与 -ought”家族按“原形有没有字母 a”分组记忆，永不串台：① 原形里带字母 a 的，过去式才用 -aught：teach（有 a）→ taught，catch（抓，有 a）→ caught；② 原形里没有 a 的，一律用 -ought：buy → bought，bring → brought，think → thought。',
    extension_tip:
      '家长追问：“按照‘原形有 a 用 aught’的规律，catch（抓住、赶上）的过去式怎么拼？”——caught（c-a-u-g-h-t，比如 caught a cold 感冒了 / caught the bus 赶上公交车）。',
  },
  'q.eng.past-simple-irregular.5': {
    solving_tip:
      '遇到“前半句肯定、后半句否定”的过去时病句题，做“一句两查”：一查前半句 fall 的过去式拼对没有，二查后半句 didn’t 后面的动词还原成原形没有。',
    explanation:
      '① 先理解句意：“昨天我小弟弟从自行车上摔了下来，但他没有哭。”句首的 Yesterday 统领全句，前后两个分句都属于一般过去时。\n' +
      '② 一查前半句肯定过去式：短语 fall off 表示“从……摔下来”，fall 是不规则动词，过去式是把 a 变成 e，即 fell（注意区分 feel“感觉”的过去式 felt），此处 fell off 完全正确。\n' +
      '③ 二查后半句否定结构：过去时否定实义动词 cry（哭），请出助动词 didn’t，后面紧跟动词原形 cry（没有误写成 didn’t cried），完全正确。\n' +
      '④ 前肯后否两处考点全部过关，故原句判断为正确（true）。',
    pitfall_summary:
      '孩子极易把 fall（摔倒，过去式 fell）和 feel（感觉，过去式 felt）弄混，误以为 fell 是“感觉”而判错；或者没注意 didn’t 后面必须接原形，反而以为 cry 没变 cried 是错的。',
    core_understanding:
      '并列过去时句子的“双轨检查法”：肯定分句动词要“变身”（变成过去式 fell），否定分句动词要“卸妆”（didn’t 扛下过去时标志，实义动词还原为 cry）。同时把“fall（掉落）→ fell → fallen”和“feel（感觉）→ felt → felt”成对贴在错题本上对比强化。',
    extension_tip:
      '家长追问：“‘摔倒后他感觉（feel）有点疼，但没哭’——这里的‘感觉’过去式还能写 fell 吗？”——不能！feel 的过去式是 felt（He felt a little pain, but he didn’t cry.）。',
  },

  // =========================================================================
  // 7. eng.future-and-modals (一般将来时与情态动词)
  // =========================================================================
  'q.eng.future-and-modals.1': {
    solving_tip:
      '翻译“某处将有某物”时，警钟先敲响：英语里表示“存在有”是 There be 句型，绝对禁止让 have 混进 There 开头的大门！',
    explanation:
      '① 先分析句子结构与时间：“下周五（next Friday）”是将来时间，“我们学校有一场运动会”表示“某地存在某事/某物”，必须用 There be 句型的一般将来时。\n' +
      '② 逐项排查：A 项“There will have”是最典型的中式英语错误（There be 和表所属的 have 水火不容）；B 项“There going to be”漏掉了 going 前面必不可少的系动词 is；D 项“There will is”违背了情态助动词 will 后面必须接动词原形 be 的规则。\n' +
      '③ 确定正确结构：There + will + 动词原形 be + 主语（There will be a sports meeting...），C 项完全规范。\n' +
      '④ 补充等价说法：本题若用 be going to 结构，应写为“There is going to be a sports meeting...”，故选 C。',
    pitfall_summary:
      '中文里不管是“我有一本书”还是“学校有一场运动会”都用一个“有”字，导致中国学生从小学到高中最顽固的造句错误第一名就是“There will have...”和“There is going to have...”。',
    core_understanding:
      '彻底划清英语两个“有”的楚河汉界：① have / has 表示“某人拥有某物”（主语通常是人或物，如 Our school will have a sports meeting.）；② There be 表示“某处存在某物”（句首是引导词 There）。一旦用 There 开头，任何时态里核心动词只能是 be 的变形（There is/was/will be/has been），永远不能出现 have 表存在！',
    extension_tip:
      '家长追问：“如果不用 There 开头，直接用 Our school 作主语，能不能用 will have？”——完全可以！Our school will have a sports meeting next Friday.（主语是学校，就能用 will have，但绝不能和 There 混搭）。',
  },
  'q.eng.future-and-modals.2': {
    solving_tip:
      '先读懂答句后半句的情境提示“You can hand it in tomorrow.（你可以明天再交）”——想想老师是在说“禁止你今天交”，还是“你不必今天交”？',
    explanation:
      '① 先理解对话情境：“——我必须今天交报告吗？——不，你不必（今天交）。你可以明天交。”\n' +
      '② 辨析核心情态动词词义：A 项 mustn’t 并不是“不必”的意思，而是语气极强的“禁止、绝对不许”（如果选 A，就变成“绝对禁止你今天交报告”，与常理和后句完全矛盾！）；B 项 can’t 表“没能力/不允许”；C 项 shouldn’t 表“不应该”。\n' +
      '③ 确定正确否定回答：以 Must I / Must we...? 开头询问“是否必须做某事”时，肯定回答用“Yes, you must.”，否定回答表示“不必、没必要”，必须用“No, you needn’t.”或“No, you don’t have to.”。\n' +
      '④ 代入 D 项 needn’t，语义自然得体，故选 D。',
    pitfall_summary:
      '英语里绝大多数一般疑问句都是“用谁问就用谁答”（Can you → can’t；Is he → isn’t），唯独 Must I...? 是个大例外！孩子按惯性顺口答出“No, you mustn’t”，意思瞬间从“不用急”变成了“严厉禁止”。',
    core_understanding:
      '情态动词问答必背“不对称配对”：① Must I...?（必须吗？）→ 否定答 No, you needn’t / don’t have to.（不必）；记住 mustn’t 专职表示“禁止、严禁”（如违反交规、危险行为）。② May I...?（我可以……吗？）→ 否定答 No, you can’t / mustn’t.（不可以/禁止）。',
    extension_tip:
      '家长追问：“在博物馆看到‘禁止拍照’的警示牌，用英语该说 You needn’t take photos 还是 You mustn’t take photos？”——必须说 You mustn’t take photos!（表严令禁止用 mustn’t）。',
  },
  'q.eng.future-and-modals.3': {
    solving_tip:
      '先看空格前面的固定结构“is going to”：这里的 to 不是介词，而是接动词的不定式符号，就像 will 一样，后面永远只欢迎动词原形！',
    explanation:
      '① 先理解句意：“看那些乌云！马上就要下雨了。”\n' +
      '② 体会 be going to 的精准用法：前半句“Look at the dark clouds!”给出了眼前清晰可见的客观迹象，英语中根据眼前迹象预测“眼看就要发生某事”时，最地道的选择就是 be going to 结构。\n' +
      '③ 确定空格动词形式：在“be（am/is/are）+ going to + 动词原形”结构中，be 动词已经随主语 It 变成了 is，后面的动词 rain（下雨）必须保持原汁原味的原形，不加 -s 也不加 -ing。\n' +
      '④ 自检语法：It is going to rain soon. 切勿受前面 Look! 的迷惑把 rain 写成 raining，故填 rain。',
    pitfall_summary:
      '不少孩子平时做惯了“看到 Look! / Listen! 就填现在进行时 -ing”，没看清前面已经有“is going to”，顺手把 rain 写成了 raining（变成 is going to raining 的病句），或者因为主语是 It 而错写成 rains。',
    core_understanding:
      '区分 Look! 引出的两种时态：① 动作此时此刻正在发生 → 现在进行时（Look! It is raining outside. 看，外面正在下雨）；② 看到某种征兆，动作即将发生还没发生 → 一般将来时（Look at the dark clouds! It is going to rain. 看乌云，要下雨了）。且 be going to 后永远接动词原形！',
    extension_tip:
      '家长追问：“对比两句话：‘Look! The boy ______ (swim) in the pool.’和‘Look at his swimsuit! He is going to ______ (swim).’分别填什么？”——第一句正在游填 is swimming；第二句准备去游、跟在 going to 后填原形 swim。',
  },
  'q.eng.future-and-modals.4': {
    solving_tip:
      '先圈出将来时间词 this Sunday（本周日）和主语 They（他们，复数）：检查“be + going + to”三块积木是不是一块没少，且 be 和主语配不配对！',
    explanation:
      '① 先理解句意：“他们打算这周日在公园里野餐。”表示事先商量好的周末计划、打算，适合用“be going to + 动词原形（have）”。\n' +
      '② 逐项检查积木完整性与主谓一致：A 项“is going to”犯了主谓不一致错误（复数主语 They 不能配单数 is）；B 项“going to”漏掉了核心的助动词/系动词 are（-ing 形式绝不能单独作谓语）；D 项“will going to”把两套将来时公式（will do 和 be going to do）强行拼凑在一起，完全错误。\n' +
      '③ 确定正确选项：复数主语 They 配 are going to，后面接原形 have，C 项完全正确。\n' +
      '④ 自检替换：本句若改用 will，只能直接说“They will have a picnic...”，绝不能加 going to，故选 C。',
    pitfall_summary:
      '口语连读时 are 常弱读成 /ə/，孩子写句子时极易把 be 动词漏掉直接写成“They going to have...”；或者贪多求全，写出“will going to”这种重复叠加的混搭病句。',
    core_understanding:
      '一般将来时的“两条平行车道”各走各路，绝不并线：① 车道一：will + 动词原形（所有人称一律用 will）；② 车道二：am / is / are + going to + 动词原形（三件套缺一不可，且 be 必须随主语变身：I am / 单数 is / 复数与 you 用 are）。',
    extension_tip:
      '家长追问：“把句中的主语 They 换成 My family and I（我和家人），be going to 里的 be 用 am 还是 are？”——用 are！（My family and I 合起来是多个人，属于复数第一人称 we，配 are going to）。',
  },
  'q.eng.future-and-modals.5': {
    solving_tip:
      '用“助动词/情态动词照妖镜”逐句扫描 A 到 E：找到每句里的 can、should、must、is going to、Will，看它们身后紧跟的动词是不是干干净净的原形！',
    explanation:
      '① 检查 A 项：情态动词 can 后面必须接动词原形，哪怕主语是三单 She 也绝不加 -s，应改为“She can speak three languages.”，故 A 错。\n' +
      '② 检查 B 项：情态动词 should（应该）本身就能直接带原形，中间绝不能插入 to（不要和 ought to 混淆），应改为“We should protect...”，故 B 错。\n' +
      '③ 检查 C 项：“骑电动车时必须戴头盔”，情态动词 must 后直接跟动词原形 wear，时间状语从句也规范，故 C 正确。\n' +
      '④ 检查 D 项：is going to 后面必须接动词原形 rain，不能加 -s 写 rains，故 D 错。\n' +
      '⑤ 检查 E 项：将来时一般疑问句把 Will 提到主语 you 前，后面紧跟动词原形 come，时间词 tomorrow 匹配，故 E 正确。综上选 C、E。',
    pitfall_summary:
      '三大高频失误全在这道题里：看到三单主语 She/It 就忍不住给 can 或 going to 后面的动词加 -s（A、D）；受中文“应该去做”或 want to do 的影响，在 should/must 后面画蛇添足塞进一个 to（B）。',
    core_understanding:
      '情态动词家族（can/could, may/might, must, should, will/would）遵守“两大规则”：① 自身无人称变化（She can，绝没有 cans）；② 身后紧接“裸不定式（即不带 to 的动词原形）”。只有 have to（不得不）和 be going to / ought to 词组自带 to，后面接的依然是动词原形。',
    extension_tip:
      '家长追问：“‘他不得不早起’说 He has to get up early，为什么这里又有三单 has 又有 to？”——因为 have to 不是纯情态动词，它要随三单主语变 has to，否定也要请助动词 doesn’t have to！',
  },
};

const EXTRA_QUESTIONS: Question[] = [
  // =========================================================================
  // 1. eng.pronouns-cases (.6, .7, .8, .9)
  // =========================================================================
  {
    id: 'q.eng.pronouns-cases.6',
    topic_id: 'eng.pronouns-cases',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '选择正确的代词填空：Our crayons are at home, so the twins kindly share ______ with Lily and ______.',
    options: [
      { key: 'A', label: 'theirs; me' },
      {
        key: 'B',
        label: 'their; me',
        misconception:
          '第一空后面直接是介词 with，没有重复写名词 crayons，不能用形容词性物主代词 their，必须用名词性物主代词 theirs。',
      },
      {
        key: 'C',
        label: 'theirs; I',
        misconception:
          '第二空跟在介词 with 后面（with Lily and ___），介词后面的并列人称代词必须用宾格 me，不能用主格 I。',
      },
      {
        key: 'D',
        label: 'their; I',
        misconception:
          '两空均错：第一空后面无名词需用名词性物主代词 theirs；第二空在介词 with 后作宾语需用宾格 me。',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '两空分别用两条看家口诀破题：第一空往后看有没有紧跟名词（“无名用名”）；第二空往前看介词 with，再用“遮住同伴法”试读！',
    explanation:
      '① 先理解句意：“我们的蜡笔落在家里了，所以那对双胞胎好心地把他们的（蜡笔）分享给莉莉和我。”\n' +
      '② 破译第一空：空格指代“双胞胎的蜡笔（their crayons）”，但为了避免重复，空格后面直接跟了介词 with 而没有名词 crayons；根据“有名用形、无名用名”原则，必须填名词性物主代词 theirs（排除 B、D）。\n' +
      '③ 破译第二空：with 是介词，“Lily and ______”整体作介词 with 的并列宾语；用手遮住“Lily and”单独试读——只能说 share with me，绝不能说 share with I，因此填宾格 me（排除 C）。\n' +
      '④ 两空合起来为“theirs; me”，故选 A。',
    pitfall_summary:
      '孩子最容易在第一空漏掉词尾 -s 误选 their（忘了 their 后面不能没有名词单独站立），以及在第二空受“Lily and I”作主语的顺口溜惯性影响，忽略了前面的介词 with 而错选主格 I。',
    core_understanding:
      '把“物主代词省名词”与“介词后并列宾格”合在一句里过关：① theirs = their + 前文出现过的名词（crayons）；② 凡在介词（with / for / to / between）后面，无论单人还是“某人 and 我”，人称代词一律用宾格（me / him / her / us / them）。',
    extension_tip:
      '家长追问：“如果反过来，改成‘双胞胎的蜡笔在家里，所以我们把我们的（蜡笔）分享给他们’，share ______ with ______ 两空该填什么？”——答案：share ours with them！（第一空无名词用 ours = our crayons，第二空在介词 with 后用宾格 them）。',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'nominal possessive theirs (= their crayons) without following noun; objective case me after preposition with (with Lily and me)',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.pronouns-cases.7',
    topic_id: 'eng.pronouns-cases',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '根据句意，用括号内代词的恰当形式填空（限填一词）：My skipping rope is green, and Amy’s rope is pink—so that pink one on the chair is ______ (she).',
    accepted_answers: ['hers'],
    case_sensitive: false,
    placeholder: '输入一个英文单词',
    misconception_hint:
      '空格表示“她的（跳绳）”，而且直接站在句末句号前、后面没有任何名词，应该填形容词性物主代词 her 还是名词性物主代词？',
    solving_tip:
      '先明确句意是“椅子上那根粉色跳绳是【她的（跳绳）】”，再盯紧空格后面直接是句号、没有任何名词——套用“无名用名”口诀变身！',
    explanation:
      '① 先理解句意：“我的跳绳是绿色的，艾米的跳绳是粉色的——所以椅子上那根粉色的（跳绳）是她的。”\n' +
      '② 区分“她”与“她的”：括号内给出的主格 she 意为“她（人）”，而椅子上的粉色跳绳不可能“是艾米这个人”，而是“艾米的跳绳”，因此需要用物主代词。\n' +
      '③ 判断“形容词性物主代词”还是“名词性物主代词”：空格位于系动词 is 之后、句末句号之前，后面不再重复写名词 skipping rope；根据“有名用形（her rope），无名用名（hers）”规则，必须在 her 词尾加 -s 填名词性物主代词 hers。\n' +
      '④ 自检等式还原：把 hers 拆回 her skipping rope 代入句末，语义与语法完全匹配，故填 hers。',
    pitfall_summary:
      '小学阶段最常见的两类失误：一是按中文“是她的”漏写末尾字母 s 只填了 her；二是多此一举在 hers 后面加撇号写成 her’s（记住英语所有物主代词永远不带撇号 ’）！',
    core_understanding:
      '名词性物主代词拼写规律超好记：除了 mine（我的）大变样、his（他的）天生带 s 同形外，其余四个全部是在形容词性物主代词词尾直接加一个字母 -s（your → yours，her → hers，our → ours，their → theirs），且统统不加撇号！',
    extension_tip:
      '家长追问：“如果把句子里的艾米（Amy）换成男孩迈克（Mike），括号提示变成 (he)，句末‘是他的（跳绳）’该填什么？”——答案：填 his！（his 的形容词性和名词性物主代词长相完全一样，都是 his）。',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'standalone predicate possessive referring to Amy’s skipping rope without following noun → nominal possessive hers',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.pronouns-cases.8',
    topic_id: 'eng.pronouns-cases',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '下列句子中，人称代词（主格/宾格）与物主代词使用**完全正确**的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label: 'My brother and I often help Mum wash the dishes after dinner.',
      },
      {
        key: 'B',
        label: 'The little cat is drinking warm milk from it’s yellow bowl.',
        misconception:
          'it’s（带撇号）是 it is 的缩写，意为“它是”；修饰名词 bowl 表示“它的黄色碗”，必须用不带撇号的形容词性物主代词 its。',
      },
      {
        key: 'C',
        label: 'Aunt Mary bought some sweet grapes for my cousin and me.',
      },
      {
        key: 'D',
        label: 'This blue pencil box is your, and that green one is mine.',
        misconception:
          '前半句 your 后面直接是逗号、没有名词 pencil box，不能用形容词性物主代词 your，必须改为名词性物主代词 yours。',
      },
    ],
    correct_options: ['A', 'C'],
    misconception_hint:
      '逐句排查小学代词四大高频考点：① 句首并列主语格与礼貌顺序；② its 与 it’s 的撇号陷阱；③ 介词 for 后的并列宾格；④ 后面无名词时的物主代词形式。',
    solving_tip:
      '给四句话逐一做“站位体检”：A 查动词 help 前面的主语格，B 把带撇号的 it’s 拆成 it is 读一读，C 查介词 for 后面的宾格，D 查 your 后面有没有名词！',
    explanation:
      '① 检查 A 项：“我和哥哥晚饭后经常帮妈妈洗碗。”在谓语动词 help 前面作并列主语，用主格 I，且把别人（My brother）排在前、自己（I）排在后符合英语礼貌习惯，A 完全正确。\n' +
      '② 检查 B 项：带撇号的 it’s = it is，代入句中变成“from it is yellow bowl”完全讲不通！表示“它的碗”必须用不带撇号的物主代词 its yellow bowl，故 B 错。\n' +
      '③ 检查 C 项：“玛丽阿姨给表弟和我买了一些甜葡萄。”介词 for 后面接并列宾语，遮住“my cousin and”试读为 bought grapes for me，用宾格 me 完全正确，故 C 正确。\n' +
      '④ 检查 D 项：前半句 is 后面没有重复写名词 pencil box（对比后半句正确的 is mine），“无名用名”，应把 your 改为名词性物主代词 yours，故 D 错。综上选 A、C。',
    pitfall_summary:
      'B 项的“it’s vs its”是小学高年级最隐蔽的书写易错点——孩子学过 Amy’s bowl（人名加 ’s 表“某人的”），就误以为 it 加 ’s 也是“它的”；D 项则是受后半句 mine 正确的影响，眼睛滑过了前半句漏加 -s 的 your。',
    core_understanding:
      '小学代词三条规则：① 主宾格看动词与介词——动词前当主语用主格（… and I），动词和介词后当宾语用宾格（for … and me）；② 物主代词看名词——有名用形（my/your/its + 名词），无名用名（mine/yours 单独站）；③ 物主代词家族（its/hers/ours/yours/theirs）永远不带撇号！',
    extension_tip:
      '家长追问：“怎么在一秒钟内判断该写 its 还是 it’s？”——教孩子“拆开试读法”：凡是不确定时，都把它读成两个词 it is，句子通顺（如 It’s a cute cat.）才打撇号，不通顺就一律写无撇号的 its！',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'A (compound subject My brother and I before help) and C (objective me after preposition for) are correct; B confuses it’s with its; D uses determiner your without following noun instead of yours',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.pronouns-cases.9',
    topic_id: 'eng.pronouns-cases',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '同一组“他们”代词在不同位置要穿不同的“语法制服”。请把左侧 4 个句子空白处与右侧唯一正确的代词配对（右侧有 1 个多余干扰项）：',
    left_items: [
      {
        id: 'l1',
        label: 'The twins love music, and ______ sing in the school choir.',
      },
      {
        id: 'l2',
        label: 'My cousins arrived at noon, and Mum cooked noodles for ______.',
      },
      {
        id: 'l3',
        label: 'Our team wore blue T-shirts, while ______ team wore yellow ones.',
      },
      {
        id: 'l4',
        label: 'Our classroom is on the first floor, and ______ is on the third floor.',
      },
    ],
    right_options: [
      { id: 'r1', label: 'theirs' },
      { id: 'r2', label: 'themselves' },
      { id: 'r3', label: 'they' },
      { id: 'r4', label: 'their' },
      { id: 'r5', label: 'them' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r5' },
      { left_id: 'l3', right_id: 'r4' },
      { left_id: 'l4', right_id: 'r1' },
    ],
    misconception_hint:
      '先看空格站在动词前、介词后，还是名词前；第 4 句后面直接接单数 is，想想哪个词自带“他们的教室”且算单数，同时警惕主宾异人时不能误用反身代词 themselves。',
    solving_tip:
      '四个空都和“他们”有关，破题口令只有八个字：“主前宾后，有名用形，无名用名”——挨个看空格前后的邻居词是谁！',
    explanation:
      '① 第 1 句配 they（r3）：and 连接后半个分句，空格站在谓语动词 sing 前面作主语，必须用主格 they。\n' +
      '② 第 2 句配 them（r5）：空格紧跟在介词 for 后面作介词宾语，且本分句主语是单数 Mum（主宾不是同一拨人，不能用反身代词 themselves），必须用宾格 them。\n' +
      '③ 第 3 句配 their（r4）：空格后面紧跟着名词 team（队伍），“有名用形”，用形容词性物主代词 their。\n' +
      '④ 第 4 句配 theirs（r1）：空格后面直接是单数系动词 is，没有重复写名词 classroom，“无名用名”，用名词性物主代词 theirs（相当于 their classroom，因此谓语配单数 is；若填复数主格 they 则与 is 主谓冲突）。干扰项 themselves 无处可配。',
    pitfall_summary:
      '最容易配反的是第 3、4 句（混淆 their 与 theirs，在单数 is 前误配 their 或 they），以及在第 2 句看到复数 cousins 就盲目选反身代词 themselves，忽略了做面条的主语其实是 Mum。',
    core_understanding:
      '同一人称的“代词五兄弟”（they / them / their / theirs / themselves）各司其职：主格管主语、宾格管动介宾语、形容词性物主代词贴紧名词、名词性物主代词独立顶替“形容词性物主代词 + 名词”（单复数随所代名词而定）、反身代词只在“主语和宾语是同一人/同一群人”时出场。',
    extension_tip:
      '家长追问：“怎么改写第 2 句，才能让多余的干扰项 themselves 派上用场？”——改成 My cousins cooked noodles for themselves.（当做饭的人和吃面的人都是表兄妹自己时，就必须用 themselves 了！）。',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'l1 subject before sing → they (r3); l2 object of preposition for with distinct subject Mum → them (r5); l3 before noun team → their (r4); l4 standalone subject before singular verb is (= their classroom) → theirs (r1); themselves (r2) is unused distractor',
    },
    verify: V_EXTRA,
  },

  // =========================================================================
  // 2. eng.nouns-count-plural (.6, .7, .8, .9)
  // =========================================================================
  {
    id: 'q.eng.nouns-count-plural.6',
    topic_id: 'eng.nouns-count-plural',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '农场名词复数辨析：On Grandpa’s farm, we saw twelve white ______ on the grass and picked a basket of fresh red ______.',
    options: [
      {
        key: 'A',
        label: 'sheeps; tomatoes',
        misconception:
          'sheep（绵羊）属于“单复数同形”名词，十二只绵羊依然写原形 sheep，词尾绝不能加 -s。',
      },
      { key: 'B', label: 'sheep; tomatoes' },
      {
        key: 'C',
        label: 'sheep; tomatos',
        misconception:
          'tomato（西红柿）是以字母 o 结尾且需加 -es 变复数的小学核心词汇，正确复数拼写为 tomatoes，不能只加 -s。',
      },
      {
        key: 'D',
        label: 'sheeps; tomatos',
        misconception:
          '两空均错：sheep 单复数同形不加 -s，而 tomato 变复数必须在词尾加 -es 写成 tomatoes。',
      },
    ],
    correct_option: 'B',
    solving_tip:
      '两空都是大于 1 的复数农场事物（十二只白绵羊、一篮子红西红柿），分别回忆“单复同形小动物名单”和“以 o 结尾加 -es 的蔬菜双胞胎”！',
    explanation:
      '① 先理解句意：“在爷爷的农场上，我们在草地上看到了十二只白绵羊，还摘了一篮子新鲜的红西红柿。”\n' +
      '② 分析第一空（单复数同形动物）：前面有数词 twelve（十二），应填复数；但 sheep（绵羊）在英语中单数和复数长相完全一样（a sheep / twelve sheep），词尾绝对不加 -s（排除 A、D）。\n' +
      '③ 分析第二空（以 -o 结尾的名词复数）：a basket of fresh red...（一篮子新鲜红西红柿）表示不止一个；tomato 以字母 o 结尾，属于需要加 -es 变复数的核心词，应写作 tomatoes（排除漏写 e 的 C）。\n' +
      '④ 两空合起来为“sheep; tomatoes”，故选 B。',
    pitfall_summary:
      '孩子逛“英语农场”最常犯两个相反的错误：该保持不变的 sheep 忍不住给它加上了 -s（写成 sheeps）；该加 -es 的 tomato / potato 却偷懒只加了一个 -s（写成 tomatos / potatos）。',
    core_understanding:
      '把小学 PEP 农场与日常高频特殊复数对照记牢：① 动物单复同形三伙伴——sheep（绵羊）、deer（小鹿）、fish（指数几条鱼时，如 three fish）；② 以 o 结尾的名词：小学重点记牢 tomatoes（西红柿）、potatoes（土豆）加 -es（初中再加 heroes 英雄），其余常见词如 photos（照片）、zoos（动物园）、pianos（钢琴）、radios（收音机）直接加 -s！',
    extension_tip:
      '家长追问：“我们在动物园给两只小鹿和一些土豆拍了照片：two ______ (deer), some ______ (potato) and many ______ (photo)，三个词分别怎么变？”——答案：two deer（单复同形）、some potatoes（加 -es）、many photos（直接加 -s）！',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'zero-plural animal noun: twelve white sheep (no -s); -o vegetable plural: fresh red tomatoes (-es)',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.nouns-count-plural.7',
    topic_id: 'eng.nouns-count-plural',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【病句辨析】判断句子是否正确：“We don’t have many homeworks on weekends, so we can play football in the park.”',
    correct_boolean: false,
    misconception_hint:
      'homework（家庭作业）在英语里可数还是不可数？能不能加 -s 和用 many 修饰？',
    solving_tip:
      '先圈出核心名词 homeworks 和它前面的修饰词 many：立刻调出脑海里的“小学高频不可数名词清单”，查查 homework 在不在榜上！',
    explanation:
      '① 先理解句意：“我们周末没有很多家庭作业，所以可以去公园踢足球。”\n' +
      '② 找出第一处错误（词尾误加 -s）：homework（家庭作业）和 housework（家务）、paper（纸）、weather（天气）、bread（面包）一样，是小学阶段最常考的不可数名词，永远没有复数形式 homeworks！\n' +
      '③ 找出第二处错误（限定词误用 many）：many 只能修饰可数名词复数；在否定句中修饰不可数名词 homework，要把 many 改成 much 或 a lot of / lots of。\n' +
      '④ 正确句子应改为“We don’t have much / a lot of homework on weekends, so we can play football in the park.”，故原句判断为错误（false）。',
    pitfall_summary:
      '中文说“很多项作业、好几门作业”，孩子很容易把“家庭作业”想象成一件件可以数的东西，接连犯下“many + 不可数名词”和“不可数名词加 -s”两处错误。',
    core_understanding:
      '把小学阶段最容易误当成可数的日常不可数名词编成口诀锁死：“作业（homework）家务（housework）和天气（weather），纸张（paper）面包（bread）加牛奶（milk）——前不加 a 后无 s，不用 many 用 much/some/a lot of！”',
    extension_tip:
      '家长追问：“如果改成肯定句‘今天我们有很多家庭作业’，怎么说最自然？”——答案：We have a lot of / lots of homework today.（肯定句常用 a lot of / lots of 修饰 homework，词尾同样绝不加 -s；否定句和疑问句常用 much homework。）',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'homework is uncountable: cannot take plural -s or determiner many (use much / a lot of homework in negative sentence)',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.nouns-count-plural.8',
    topic_id: 'eng.nouns-count-plural',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '用括号内名词的正确复数形式填空：In autumn, many yellow ______ (leaf) fall from the tall trees in our schoolyard.',
    accepted_answers: ['leaves'],
    case_sensitive: false,
    placeholder: '输入复数形式',
    misconception_hint:
      '前面有 many 且谓语动词是复数原形 fall，说明要填复数；仔细观察 leaf 以字母 f 结尾，变复数能不能直接在 f 后面加 -s？',
    solving_tip:
      '先圈出数量词 many 确定可数名词复数；再盯住 leaf 末尾的字母 f，调用“以 f 或 fe 结尾改 f/fe 为 v 再加 -es”的变形口诀！',
    explanation:
      '① 先理解句意：“秋天里，许多黄叶从我们校园的高树上飘落下来。”\n' +
      '② 确认复数需求：空格前有明确修饰可数名词复数的限定词 many（许多），且句子的谓语动词是复数原形 fall（而不是第三人称单数 falls），因此可数名词 leaf（树叶）必须变为复数。\n' +
      '③ 套用 -f/-fe 结尾变形规则：以字母 f 或 fe 结尾的常见名词（如 leaf 树叶、knife 小刀、shelf 书架、wolf 狼），变复数时不能直接加 -s，必须先把末尾的 f（或 fe）改为字母 v，再加 -es，因此 leaf 变为 leaves。\n' +
      '④ 自检拼写：l-e-a-v-e-s（绝不是 leafs），代入句中“many yellow leaves fall...”读音与拼写均准确无误。',
    pitfall_summary:
      '拼写填空最常见的失分就是把 leaf 当成普通名词直接加 -s 写成 leafs，或者把 f 改成了 v 却只加 s 漏掉了字母 e。',
    core_understanding:
      '熟记小学到初一最高频的“-f / -fe 改 -ves 五朵金花”：leaf → leaves（树叶）、knife → knives（餐刀/小刀）、wolf → wolves（狼）、shelf → shelves（书架）、half → halves（一半）。（发音也同步从清辅音 /f/ 浊化成了好听的 /vz/！）',
    extension_tip:
      '家长追问：“餐桌上摆着两把餐刀和两把叉子：two ______ (knife) and two forks，餐刀的复数怎么拼？”——答案：two knives！（knife 以 fe 结尾，把 fe 一起改成 v 再加 -es，即 k-n-i-v-e-s）。',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'plural determiner many + plural verb fall requires plural of -f noun leaf → leaves (change f to v + es)',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.nouns-count-plural.9',
    topic_id: 'eng.nouns-count-plural',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '小宇在翻译“妈妈买回了两盒草莓、三瓶纯牛奶和一把新餐刀”时，写下了以下 4 步名词单复数推导。请找出他**最早出错**的那一步，并选出正确的修改方案：',
    steps: [
      {
        id: 's1',
        label:
          '第 1 步（译“两盒草莓”）：box 以 x 结尾加 -es，strawberry 是可数名词，以“辅音字母 + y”结尾改 y 为 i 加 -es，写作 two boxes of strawberries。',
      },
      {
        id: 's2',
        label:
          '第 2 步（译“三瓶纯牛奶”）：bottle 变复数 bottles；既然共有三瓶，仿照第 1 步把后面的牛奶也一起变复数，写作 three bottles of milks。',
      },
      {
        id: 's3',
        label:
          '第 3 步（译“一把新餐刀”）：knife 是单数可数名词，形容词 new 以辅音音素开头，前面加不定冠词 a，写作 a new knife。',
      },
      {
        id: 's4',
        label:
          '第 4 步（合成为完整句）：Mum bought two boxes of strawberries, three bottles of milks, and a new knife.',
      },
    ],
    error_step_id: 's2',
    correction_options: [
      {
        key: 'A',
        label: '把第 2 步改为 three bottle of milk（量词和不可数名词都不加 -s）',
        misconception:
          'bottle（瓶子）本身是可数的容器单位词，前面有大于 1 的数词 three，量词必须变复数为 bottles。',
      },
      {
        key: 'B',
        label: '把第 2 步改为 three bottles of milk（只把量词 bottle 变复数，不可数名词 milk 保持原形）',
      },
      {
        key: 'C',
        label: '把第 2 步改为 three milks（去掉量词 bottles of，直接用数词修饰 milks）',
        misconception:
          'milk 是不可数物质名词，既不能直接用基数词 three 计数，词尾也绝不能加复数 -s。',
      },
      {
        key: 'D',
        label: '第 2 步没错，应把第 1 步改为 two boxes of strawberry（of 后面的名词一律不加 -s）',
        misconception:
          'strawberry（草莓）是可数名词，“两盒草莓”里有许多颗草莓，of 后接可数名词表多颗时必须用复数 strawberries。',
      },
    ],
    correct_option: 'B',
    misconception_hint:
      '同样是“数词 + 容器量词 + of + 名词”，仔细区分 of 后面装的是“一颗颗可数的草莓”还是“不可数的液体牛奶”！',
    solving_tip:
      '对比第 1 步和第 2 步里 of 后面的主角：草莓能一颗一颗数，牛奶能一滴一滴按“个”数吗？抓住不可数名词“词尾永不加 -s”规则即可破案！',
    explanation:
      '① 核查第 1 步（正确）：box → boxes 符合以 x 结尾加 -es 规则；strawberry（草莓）是可数名词，两盒里装的是许多颗草莓，因此 of 后面必须用复数 strawberries（two boxes of strawberries 完全规范）。\n' +
      '② 定位最早错步——第 2 步（s2）：milk（牛奶）是液体类不可数名词！不可数名词借用容器计数时遵守“只变量词、不变物质”原则，bottle 要随 three 变为 bottles，但 milk 绝不能仿照可数名词加 -s，写 milks 错误。\n' +
      '③ 核查第 3 步与修正联动：第 3 步单数 a new knife 完全正确（若买两把则是 two new knives）；把第 2 步修正为 three bottles of milk（B 项）后，第 4 步整句也随之正确。',
    pitfall_summary:
      '很多孩子把“数词 + 量词 + of + 名词”背成了死模板：要么看到 two boxes of strawberries 都加了 s，就误推导出 three bottles of milks；要么反过来记了 three bottles of milk，就把两盒草莓也错写成 two boxes of strawberry。',
    core_understanding:
      '彻底打通“量词 + of + 名词”的双轨规则：① 容器/单位词（box, bottle, cup, piece, basket）本身永远可数，数字大于 1 必变复数；② of 后面的名词变不变，全看它自己的“户口”——若是不可数名词（milk, bread, paper）永远保持原形；若是可数名词（strawberries, apples, eggs）则正常用复数！',
    extension_tip:
      '家长追问：“如果第 3 步改成‘两把新餐刀’，knife 变复数怎么拼写？”——以 fe 结尾的名词改 fe 为 v 再加 -es：two new knives（不要直接写成 knifes！）。',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'Step s1 (two boxes of strawberries: countable plural after container) is correct; first error is step s2 pluralizing uncountable milk as milks → fix to three bottles of milk (option B)',
    },
    verify: V_EXTRA,
  },

  // =========================================================================
  // 3. eng.be-vs-aux-do (.6, .7, .8, .9)
  // =========================================================================
  {
    id: 'q.eng.be-vs-aux-do.6',
    topic_id: 'eng.be-vs-aux-do',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '小心“花费”的词性：This canvas bag ______ cost much, and it ______ very strong and light.',
    options: [
      {
        key: 'A',
        label: 'isn’t; is',
        misconception:
          'cost（花费、值……钱）是实义动词，不是形容词 expensive，否定三单实义动词必须用助动词 doesn’t，不能用 isn’t。',
      },
      {
        key: 'B',
        label: 'doesn’t; does',
        misconception:
          '后半句只有形容词 strong and light（结实又轻便），没有实义动词，必须用系动词 is 作谓语，不能用助动词 does。',
      },
      { key: 'C', label: 'doesn’t; is' },
      {
        key: 'D',
        label: 'don’t; is',
        misconception:
          '前半句主语 This canvas bag（这个帆布包）是单数物品（第三人称单数），否定助动词要用 doesn’t，不能用 don’t。',
      },
    ],
    correct_option: 'C',
    solving_tip:
      '先看第一空后面的单词 cost（花费、价钱为）：它到底是个形容词还是实义动词？再看第二空后面只有形容词 strong and light（结实又轻便），两空一对比答案立现！',
    explanation:
      '① 先理解句意：“这个帆布包花不了多少钱（不贵），而且它既结实又轻便。”\n' +
      '② 破译第一空：很多同学在中文里把“不贵”和“不花多少钱”混为一谈——如果是形容词 expensive（昂贵的），才说 isn’t expensive；但句中给出的是实义动词原形 cost（花费）！主语 This canvas bag 是第三人称单数，否定实义动词原形 cost 必须请出助动词 doesn’t（排除 A、D）。\n' +
      '③ 破译第二空：后半句“it ______ very strong and light”中，strong（结实的）和 light（轻的）都是形容词，句中没有其他动词，属于主系表结构，三单主语 it 必须配系动词 is（排除 B）。\n' +
      '④ 自检对比：It doesn’t cost much.（助动词 + 动词原形）= It isn’t expensive.（系动词 + 形容词），故选 C。',
    pitfall_summary:
      '中文说“这包不值多少钱/不贵”，孩子脑子里想的是形容词“不贵（isn’t expensive）”，眼睛没注意句中写的是动词 cost，顺手就选了 isn’t cost much（A 项），造成系动词与实义动词原形硬碰硬的语法事故。',
    core_understanding:
      '英语里表达同一个意思往往有“动词版”和“形容词版”两套装备，选 be 还是 do 只认词性不认中文翻译：① 动词版（cost 花费 / have 拥有 / agree 同意 / matter 要紧）→ 否定一律用 don’t / doesn’t；② 形容词版（expensive 贵的 / free 空闲的 / right 对的）→ 否定一律用 am not / isn’t / aren’t。',
    extension_tip:
      '家长追问：“想表达‘我不同意你的看法’，agree 是实义动词，该说 I’m not agree with you 还是 I don’t agree with you？”——必须说 I don’t agree with you!（agree 是实义动词，绝不能配 am not）。',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'cost is a lexical verb → negated with 3sg auxiliary doesn’t; strong and light are adjectives → linking verb is',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.be-vs-aux-do.7',
    topic_id: 'eng.be-vs-aux-do',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【病句辨析】判断句子是否正确：“This quiet town isn’t famous, and it doesn’t have an airport.”',
    correct_boolean: true,
    misconception_hint:
      '前半句 famous（著名的）是什么词性？后半句 have（有）是什么词性？两半句的否定工具选对了吗？',
    solving_tip:
      '把并列句从 and 劈成左右两半分别验算：左边看 isn’t 后面接的是不是形容词/名词，右边看 doesn’t 后面接的是不是实义动词原形！',
    explanation:
      '① 先理解句意：“这座安静的小镇并不出名，而且它没有机场。”\n' +
      '② 检查前半句：“This quiet town isn’t famous”中，famous（著名的）是形容词，整分句没有实义动词，属于“主语 + 系动词 + 表语”结构；主语 This quiet town 是单数，否定直接在 is 后加 not 缩写为 isn’t，完全正确。\n' +
      '③ 检查后半句：“it doesn’t have an airport”中，have（有、拥有）是实义动词，不能用 isn’t have 来否定；三单主语 it 请出助动词 doesn’t，后面紧跟动词原形 have（没有误写成 has），同样完全正确。\n' +
      '④ 一句之内精准展示了“be 管形容词、doesn’t 管实义动词 have”的分工，故原句判断为正确（true）。',
    pitfall_summary:
      '基础不牢的孩子看到同一句话里一会儿 isn’t、一会儿 doesn’t，反而心里发慌以为前后不一致是错句；或者误以为“没有机场”应该说 isn’t have / hasn’t an airport（现代美式与课标标准用法中，实义动词 have 表“拥有”的否定统一用 don’t / doesn’t have）。',
    core_understanding:
      '牢记 have 的“双面身份”：① 在一般现在时里表“拥有、吃、上（课）”时，它是 100% 的实义动词，否定和疑问必须请 do/does（doesn’t have，Does it have...?）；② 只有到初中学习现在完成时（have/has + 过去分词，如 hasn’t finished）时，have 才充当助动词直接加 not。',
    extension_tip:
      '家长追问：“把后半句改成一般疑问句‘这座小镇有机场吗？’，开头用 Is 还是 Does？后面的 have 变不变？”——Does this town have an airport?（用 Does 开头，后面保留原形 have）。',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'isn’t + adjective famous (linking verb negation) and doesn’t + base verb have (lexical verb negation) are both grammatically sound',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.be-vs-aux-do.8',
    topic_id: 'eng.be-vs-aux-do',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '连词成句：“这张音乐会门票要花多少钱？”请把下列词块排成语法正确的特殊疑问句：',
    items: [
      { id: 'c3', label: 'this concert ticket' },
      { id: 'c1', label: 'How much' },
      { id: 'c4', label: 'cost?' },
      { id: 'c2', label: 'does' },
    ],
    correct_order: ['c1', 'c2', 'c3', 'c4'],
    misconception_hint:
      '特殊疑问词组排第一，接下来应该先放助动词还是先放主语“这张门票”？',
    solving_tip:
      '排特殊疑问句套用“疑问词领头 + 一般疑问句语序（助动词 + 主语 + 动词原形）”四步公式，不要按中文顺序把动词 cost 排到主语前面！',
    explanation:
      '① 第一步放特殊疑问词组：询问价格“多少钱”用 c1“How much”，排在句首第一位。\n' +
      '② 第二步放助动词：句末有实义动词原形 cost（花费），且主语“这张音乐会门票”是第三人称单数，疑问词后面必须紧跟助动词 c2“does”（注意不是 is！）。\n' +
      '③ 第三步放主语：被询问价格的主角是 c3“this concert ticket”（这张音乐会门票），紧跟在助动词 does 后面。\n' +
      '④ 第四步放实义动词原形与问号：带问号的动词原形 c4“cost?”放在句尾。连起来通读验算：“How much does this concert ticket cost?”（顺序 c1 → c2 → c3 → c4），地道准确。',
    pitfall_summary:
      '学生问价钱时背熟了“How much is this ticket?”（没有 cost 时用 is），一旦题目里多出了实义动词 cost，就极易排错顺序或口头说出“How much is this ticket cost?”这种 be 与实义动词混搭的经典错句。',
    core_understanding:
      '问价格的两条标准句式正好把 be 和 do 的分工照得一清二楚：① 无实义动词版：How much + is / are + 商品？（如 How much is this ticket?）；② 有实义动词 cost 版：How much + does / do + 商品 + cost？（有了动词原形 cost，is/are 必须让位给助动词 does/do！）。',
    extension_tip:
      '家长追问：“如果买的是两张门票（these two tickets），这句问话里的 does 和 cost 要怎么调？”——把 does 换成复数助动词 do，cost 依然用原形：How much do these two tickets cost?',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'Wh-question with lexical verb cost: How much (Wh) + does (3sg aux) + this concert ticket (subject) + cost? (base verb)',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.be-vs-aux-do.9',
    topic_id: 'eng.be-vs-aux-do',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '一般疑问句句首到底该派 Is、Are 还是 Does、Do 出场？请先检查句中有无实义动词原形，再核对主语单复数，把左侧 4 个问句与右侧唯一正确的句首词配对（右侧有 1 个多余干扰项）：',
    left_items: [
      {
        id: 'l1',
        label: '______ your new maths teacher strict with the class?',
      },
      {
        id: 'l2',
        label: '______ your grandparents grow vegetables in the yard?',
      },
      {
        id: 'l3',
        label: '______ the new library have a quiet reading room?',
      },
      {
        id: 'l4',
        label: '______ the keys to the bike inside your coat pocket?',
      },
    ],
    right_options: [
      { id: 'r1', label: 'Does' },
      { id: 'r2', label: 'Are' },
      { id: 'r3', label: 'Has' },
      { id: 'r4', label: 'Is' },
      { id: 'r5', label: 'Do' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r4' },
      { left_id: 'l2', right_id: 'r5' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r2' },
    ],
    misconception_hint:
      '两步筛查：① 找主语后有没有动词原形（grow / have 是实义动词，strict 是形容词，inside... 是介词短语）；② 第 4 句真正的主语是复数 keys 而不是旁边的 bike，第 3 句已有原形 have 绝不能用 Has 提问！',
    solving_tip:
      '用“二维坐标法”逐句定位：第一维看句中有没有实义动词原形（无动词归 Is/Are，有动词归 Does/Do）；第二维看核心主语是单数还是复数！',
    explanation:
      '① 第 1 句配 Is（r4）：主语后面只有形容词短语 strict with the class（对班级要求严格），无实义动词，归 be 动词管；主语 your new maths teacher 是单数，故填 Is。\n' +
      '② 第 2 句配 Do（r5）：主语后面有实义动词原形 grow（种植），归助动词管；主语 your grandparents 是复数，故填 Do。\n' +
      '③ 第 3 句配 Does（r1）：句中已有实义动词原形 have（有），一般现在时提问必须请助动词，主语 the new library 是三单，故填 Does（干扰项 Has 后不能跟动词原形 have）。\n' +
      '④ 第 4 句配 Are（r2）：主语后只有方位介词短语 inside your coat pocket（在你外套口袋里），无实义动词，归 be 动词管；主语核心词是复数 the keys（to the bike 只是修饰语），故填 Are。',
    pitfall_summary:
      '两大经典失分点：一是第 3 句看见 have 表“拥有”就误选干扰项 Has（拼出 Has...have 的病句）；二是第 4 句被紧挨着 inside 的单数词 bike 迷惑而错配 Is，没看清真正被询问位置的主语是复数 keys。',
    core_understanding:
      '把一般现在时疑问句首词总结成一张“2×2 决策表”：① 无实义动词（接形容词 strict / 名词 / 介词短语 inside...）→ 单数用 Is，复数用 Are；② 有实义动词原形（grow / have / cost）→ 单数用 Does，复数用 Do。先定行（be 还是 do），再定列（单还是复），永不混搭！',
    extension_tip:
      '家长追问：“把第 1 句和第 3 句分别作简略否定回答，结尾用的词一样吗？”——不一样！第 1 句用 Is 问就用 isn’t 答（No, he/she isn’t.）；第 3 句用 Does 问就用 doesn’t 答（No, it doesn’t.）。',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '2x2 be-vs-do agreement matrix: l1 (singular + adj strict) → Is (r4); l2 (plural + verb grow) → Do (r5); l3 (singular + verb have) → Does (r1); l4 (plural head noun keys + prep phrase inside...) → Are (r2); Has (r3) is ungrammatical distractor',
    },
    verify: V_EXTRA,
  },

  // =========================================================================
  // 4. eng.sentence-skeleton (.6, .7, .8, .9)
  // =========================================================================
  {
    id: 'q.eng.sentence-skeleton.6',
    topic_id: 'eng.sentence-skeleton',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '易混副词辨析：It rained ______ last night, so the drivers could ______ see the road ahead.',
    options: [
      {
        key: 'A',
        label: 'hardly; hard',
        misconception:
          '两空彻底填反了：hard 本身就可直接作副词表示“猛烈地、努力地”，而 hardly 并不是“努力地/猛烈地”，它的真实意思是“几乎不”。',
      },
      {
        key: 'B',
        label: 'hardly; hardly',
        misconception:
          '第一空修饰动词 rained 表示“雨下得很大”，要用副词 hard；若填 hardly 就变成了“昨晚几乎没下雨”，与后半句看不清路自相矛盾。',
      },
      {
        key: 'C',
        label: 'hard; hard',
        misconception:
          '第二空在情态动词 could 与动词 see 之间，表示因为雨太大司机“几乎看不见”前方的路，要用半否定副词 hardly（几乎不）。',
      },
      { key: 'D', label: 'hard; hardly' },
    ],
    correct_option: 'D',
    solving_tip:
      '别被 -ly 尾巴骗了！做题前先默念口诀：“hard 本身兼两职（既当形容词也当副词），hardly 意思是几乎不”，再放回“昨晚雨大 → 司机看不清路”的因果逻辑里核对。',
    explanation:
      '① 先梳理因果句意：“昨晚雨下得很大（很猛），所以司机们几乎看不清前方的路。”\n' +
      '② 分析第一空：修饰实义动词 rained（下雨），表示“雨下得大/猛烈”，英语用副词 hard 或 heavily；注意 hard 是一个“形副同形”词——作形容词是“硬的、难的”，直接作副词就是“努力地、猛烈地”，不能加 -ly（排除 A、B）。\n' +
      '③ 分析第二空：既然雨下得很大，结果自然是“几乎看不见”路。hardly 虽然长着 -ly 尾巴，却和“努力/猛烈”毫无关系，它是频度/程度半否定副词，意为“几乎不、简直不”，常放在情态动词 could 之后、实义动词 see 之前（排除 C）。\n' +
      '④ 代入验算：“rained hard（雨下得猛）”导致“could hardly see（几乎看不见）”，逻辑与语法都正确，故选 D。',
    pitfall_summary:
      '孩子学完“形容词加 -ly 变副词（quick → quickly，heavy → heavily）”后最容易过度类推：一看到动词 rained 或 work，就满世界找带 -ly 的词，结果误把“几乎不（hardly）”当成“猛烈地/努力地”填进去，把勤奋好学写成了“几乎不学习（study hardly）”的笑话！',
    core_understanding:
      '英语中有四组著名的“加不加 -ly 意思大变样”的副词对子，越早分清越受益：① hard（努力地/猛烈地）vs hardly（几乎不）；② late（晚/迟到，arrive late）vs lately（最近）；③ high（具体跳得高/飞得高）vs highly（高度评价，抽象）；④ near（在附近）vs nearly（几乎、差不多）。且初中反义疑问句中，句含 hardly 视为否定句！',
    extension_tip:
      '家长追问：“‘汤姆学习很努力’和‘汤姆几乎不学习’，用英语分别怎么说？”——学习很努力：Tom studies hard.；几乎不学习：Tom hardly studies.（差两个字母 ly，意思天壤之别！）。',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'rained hard (adverb hard = heavily); could hardly see (adverb hardly = almost not)',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.sentence-skeleton.7',
    topic_id: 'eng.sentence-skeleton',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '用括号内单词的适当形式填空：Tina plays the violin very ______ (good), and her music always sounds wonderful.',
    accepted_answers: ['well'],
    case_sensitive: false,
    placeholder: '输入一个英文单词',
    misconception_hint:
      '空格用来修饰实义动作“拉小提琴（plays the violin）”，形容词 good 对应的副词是什么？',
    solving_tip:
      '先看空格要修饰谁：前半句不是“系动词 + 表语”，而是主谓宾结构“Tina plays the violin（蒂娜拉小提琴）”——说明动作“拉得好”，必须把形容词变成副词！',
    explanation:
      '① 先理解句意：“蒂娜小提琴拉得非常好，而且她的乐曲听起来总是很美妙。”\n' +
      '② 对比前后两半句的骨架：后半句“sounds wonderful”是“感官系动词 + 形容词”；而前半句的主干是“Tina（主语）+ plays（实义动词）+ the violin（宾语）”，空格修饰动作 plays（拉得怎么样）。\n' +
      '③ 完成不规则词性转换：括号内给出的 good（好的）是形容词，只能修饰名词（a good violinist）或跟在系动词后（sounds good）；修饰实义动词必须换成它对应的不规则副词 well（注意英语里没有 goodly 这种常规副词！）。\n' +
      '④ 自检搭配：play the violin very well / speak English well，地道无误，故填 well。',
    pitfall_summary:
      '孩子常犯两个反向错误：在实义动词后忘了变形直接填 good（如 play basketball good）；反过来到了感官系动词 sound / look / taste 后面又矫枉过正写成了 That sounds well（应为 sounds good）。',
    core_understanding:
      '掌握 good 与 well 的分工地图：① good 专职当形容词——放名词前（good music）或系动词后（sounds good）；② well 主业当副词——修饰一切实义动作（plays well / sleeps well / goes well）；③ well 唯一的形容词兼职只表示“身体健康的”（如 I don’t feel well today. 我今天身体不舒服）。',
    extension_tip:
      '家长追问：“为什么‘她歌唱得好’说 She sings well，而‘她的嗓音听起来很好’却说 Her voice sounds good？”——因为 sings 是实义动作用副词 well；sounds 是感官系动词用形容词 good！',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'irregular adverb well modifies action verb plays (plays the violin very well)',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.sentence-skeleton.8',
    topic_id: 'eng.sentence-skeleton',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '下列句子中，形容词与副词（搭配系动词或实义动词）用法完全正确的有哪些？（多选）',
    options: [
      {
        key: 'A',
        label: 'Grandma looked happily at her grandson when he won the prize.',
      },
      {
        key: 'B',
        label: 'Your weekend camping plan sounds really well!',
        misconception:
          'sound（听起来）是感官系动词，后面应接形容词 good 作表语；well 作形容词只指“身体健康的”，不能形容计划好。',
      },
      {
        key: 'C',
        label: 'Emma works hard every day and never arrives late for class.',
      },
      {
        key: 'D',
        label: 'The freshly baked cookies in the kitchen smell wonderfully.',
        misconception:
          'smell 在此意为“闻起来”，是感官系动词，后面必须接形容词 wonderful 作表语，不能用 -ly 副词。',
      },
    ],
    correct_options: ['A', 'C'],
    misconception_hint:
      '每句先给核心动词定性：looked...at 是系动词还是动作？sounds 和 smell 是系动词还是动作？hard 和 late 能直接当副词吗？',
    solving_tip:
      '先抓动词再判词性：看到 look 先找有没有介词 at；看到 sound / smell 确认是“……起来”的系动词；看到 work / arrive 检查后面跟的是不是形副同形词 hard / late。',
    explanation:
      '① 检查 A 项：句中有介词 at 接宾语 her grandson，构成实义动作短语“look at sb.（看着某人）”，表示“奶奶开心地看着孙子”，修饰动作用副词 happily 完全正确！（若无 at her grandson，说“奶奶看起来很开心”则是 Grandma looked happy.）\n' +
      '② 检查 B 项：sounds（听起来）是感官系动词，形容露营计划很棒必须用形容词 good（sounds really good!），不能用 well，故 B 错。\n' +
      '③ 检查 C 项：works（学习/工作）和 arrives（到达）都是实义动词；hard（努力地）和 late（晚、迟）都是天生“形副同形”的副词，不加 -ly 直接修饰动作完全正确！\n' +
      '④ 检查 D 项：smell（闻起来）是感官系动词，主语 cookies 后面没有宾语，表语应用形容词 wonderful，不能用 wonderfully，故 D 错。综上选 A、C。',
    pitfall_summary:
      '这道题专治“只认 -ly 标签”的机械做题习惯：A 项的 looked 隔着 happily 才出现 at，粗心的孩子没往后看到 at 就误判 A 错；C 项的 hard 和 late 没有 -ly，孩子又容易误以为不是副词而漏选 C。',
    core_understanding:
      '简单句词性对位的最高境界是“看结构，不迷信 -ly”：① 紧盯“look + 形容词”与“look (adv.) + at + 宾语”的结构分野，哪怕副词插在 look 和 at 中间，只要有 at + 宾语它就是实义动作；② 熟记 fast, hard, late, early 四个“形副同形”词——它们不是由形容词加 -ly 变来的，本身既是形容词又是副词（early 虽然以 -ly 结尾，也属于这一类）；而 friendly, lovely 虽带 -ly 却是形容词！',
    extension_tip:
      '家长追问：“friendly（友好的）末尾也有 -ly，它是副词吗？能直接说 Miss Li speaks friendly 吗？”——不能！名词加 -ly（friend → friendly，love → lovely）是形容词，修饰动作要说 in a friendly way。',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'A (look at + obj modified by adverb happily) and C (same-form adverbs hard, late modifying works, arrives) are correct; B and D misuse adverbs after linking verbs sound/smell',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.sentence-skeleton.9',
    topic_id: 'eng.sentence-skeleton',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '小琳在把“昨天下午同学们在阅览室里保持安静，并且安静地读了杂志”译成英文时，写下了以下 4 步句型与词性推导。请找出她**最早出错**的那一步，并选出正确的修改方案：',
    steps: [
      {
        id: 's1',
        label:
          '第 1 步（定时态与主语）：时间是“昨天下午（yesterday afternoon）”，全句用一般过去时，主语写作 The students。',
      },
      {
        id: 's2',
        label:
          '第 2 步（搭前半句“保持安静”）：keep 在此是系动词（保持某种状态），过去式为 kept，后面接形容词作表语，写作 The students kept quiet。',
      },
      {
        id: 's3',
        label:
          '第 3 步（搭后半句“安静地读了杂志”）：read 的过去式仍是 read；既然前后两处都表示“安静”，直接沿用同一个词 quiet，写作 and read magazines quiet。',
      },
      {
        id: 's4',
        label:
          '第 4 步（排句尾状语语序）：把地点 in the reading room 和时间 yesterday afternoon 按英语“先地点、后时间”的顺序依次挂在句末。',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label: '第 3 步不用改，应把第 2 步的 kept quiet 改成 kept quietly',
        misconception:
          'keep 表示“保持……状态”时属于系动词（主系表结构），后面必须接形容词 quiet 作表语，不能改用副词 quietly。',
      },
      {
        key: 'B',
        label: '把第 3 步中的过去式 read 改为 readed，末尾仍保留形容词 quiet',
        misconception:
          'read 的过去式拼写与原形相同（读作 /red/），不存在 readed，且修饰实义动词 read 必须用副词 quietly。',
      },
      {
        key: 'C',
        label: '把第 3 步末尾修饰动作的形容词 quiet 改为方式副词 quietly（and read magazines quietly）',
      },
      {
        key: 'D',
        label: '把第 3 步改为 and quiet read magazines（把形容词移到实义动词前面修饰动作）',
        misconception:
          '形容词 quiet 只能修饰名词或作表语，无论放在实义动词前还是后都不能修饰动作 read，必须换成副词 quietly。',
      },
    ],
    correct_option: 'C',
    misconception_hint:
      '前半句 kept（保持）是说明状态的系动词，后半句 read magazines（读杂志）是实义动作——同一个中文词“安静”在这两种骨架里能用同一个词性吗？',
    solving_tip:
      '别看中文都带“安静”二字！逐句拆骨架：前半句“主语 + 系动词 kept + 表语”，后半句“主语 + 实义动词 read + 宾语 + 方式状语”，按各自岗位核对形容词与副词！',
    explanation:
      '① 核查第 1、2 步（均正确）：yesterday afternoon 确定一般过去时；keep 表“保持某种状态”是典型的持续系动词（与 stay / remain 同类），过去式 kept 后接形容词 quiet 构成标准“主系表”结构（The students kept quiet）。\n' +
      '② 定位最早错步——第 3 步（s3）：后半句核心动词换成了实义动作动词 read（过去式同形，接宾语 magazines），属于“主谓宾”结构！用来说明“怎样读”必须使用方式副词 quietly，不能直接照搬形容词 quiet。\n' +
      '③ 核查第 4 步与整句验算：第 4 步“先地点 in the reading room、后时间 yesterday afternoon”符合英语 MPT 状语顺序；按 C 项修正第 3 步后，整句为“The students kept quiet and read magazines quietly in the reading room yesterday afternoon.”。',
    pitfall_summary:
      '中文里“保持安静”和“安静地看书”核心字眼都是“安静”，孩子极易偷懒一词到底，要么全写形容词 quiet，要么矫枉过正把系动词后面也错改成 kept quietly（误选 A）。',
    core_understanding:
      '英语句型骨架决定词性分工：系动词家族不仅有 be 和五官感官词（look/sound/taste/smell/feel），还包括状态持续系动词（keep/stay + 形容词，如 keep quiet / stay healthy）和变化系动词（become/turn/get + 形容词）；一旦切换到实义动作（read/walk/speak），修饰词必须立刻切换为副词（quietly）！',
    extension_tip:
      '家长追问：“用同样的规律对比填空：‘Please keep ______ (quiet / quietly) in the hospital, and walk ______ (quiet / quietly).’两空分别填什么？”——第一空接在系动词 keep 后填形容词 quiet；第二空修饰动作 walk 填副词 quietly！',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'Steps s1 and s2 (linking verb kept + adjective quiet) are correct; first error is step s3 using adjective quiet instead of manner adverb quietly to modify action verb read → fix with option C',
    },
    verify: V_EXTRA,
  },

  // =========================================================================
  // 5. eng.present-simple-3sg (.6, .7, .8, .9)
  // =========================================================================
  {
    id: 'q.eng.present-simple-3sg.6',
    topic_id: 'eng.present-simple-3sg',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '自然规律与不可数主语：The sun ______ in the east, and fresh milk ______ good for growing children.',
    options: [
      {
        key: 'A',
        label: 'rise; is',
        misconception:
          '前半句主语 The sun（太阳）是世上独一无二的第三人称单数，陈述自然规律用一般现在时，动词必须加 -s 变为 rises。',
      },
      { key: 'B', label: 'rises; is' },
      {
        key: 'C',
        label: 'rises; are',
        misconception:
          '后半句主语 fresh milk（新鲜牛奶）是不可数名词，不可数名词作主语时一律视为第三人称单数，系动词必须用单数 is 而不能用 are。',
      },
      {
        key: 'D',
        label: 'is rising; are',
        misconception:
          '陈述“太阳从东方升起”这一客观自然规律固定用一般现在时 rises（不用现在进行时），且不可数名词 fresh milk 不能配复数 are。',
      },
    ],
    correct_option: 'B',
    solving_tip:
      '先判整句说的是“永恒的自然规律与科学常识”，确定一般现在时；再分别给两个主语 The sun（独一无二单数）和 fresh milk（不可数名词）定准三单身份！',
    explanation:
      '① 先理解句意：“太阳从东方升起，新鲜牛奶对正在长身体的孩子有好处。”前后两个并列分句陈述的都是自然界客观规律和普遍生活事实，统一使用一般现在时（排除混入现在进行时的 D 项）。\n' +
      '② 分析第一空：主语 The sun（太阳）不是你、不是我，是世上独一无二的单数天体，属于典型的第三人称单数，肯定句中实义动词 rise（升起，以不发音 e 结尾）直接加 -s 变为 rises（排除 A 项）。\n' +
      '③ 分析第二空：后半句主语 fresh milk（新鲜牛奶）是液体类不可数名词；英语规定一切不可数名词单独作主语时，语法身份一律按第三人称单数处理，系动词必须用单数 is（排除 C 项）。\n' +
      '④ 两空合起来为“rises; is”，故选 B。',
    pitfall_summary:
      '两个小学常考盲区：一是只记住了 every day / often 用一般现在时，看到没带时间词的自然规律句忘了用一般现在时三单；二是看到 fresh milk 前面没有冠词 a，误以为不是单数而选了复数谓语 are。',
    core_understanding:
      '同时打通一般现在时的“用法边界”与“三单名单”：① 一般现在时不仅管日常习惯，还专管自然规律与客观真理（太阳东升西落、冬天天气寒冷）；② 第三人称单数主语除了 he / she / it 和单个人名外，还包括“独一无二的事物（the sun / the earth）”以及“所有不可数名词（milk / water / weather / news）”！',
    extension_tip:
      '家长追问：“照着前半句的规律，‘太阳在傍晚从西方落下：The sun ______ (set) in the west in the evening.’空格怎么填？如果说‘牛奶尝起来很新鲜：Fresh milk ______ (taste) nice.’又怎么填？”——答案：分别填 sets 和 tastes（两个主语都是三单，动词都加 -s）！',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'general truth & natural law take present simple: unique singular subject The sun → rises; uncountable subject fresh milk → singular copula is',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.present-simple-3sg.7',
    topic_id: 'eng.present-simple-3sg',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【病句辨析】判断句子是否正确：“Everyone in our class enjoy reading science fiction stories.”',
    correct_boolean: false,
    misconception_hint:
      'Everyone 中文意思是“班里的每一个人、大家”，但在英语语法户口本上，它算复数还是第三人称单数？',
    solving_tip:
      '先把介词短语“in our class”括号括起来暂时不看，直接盯住句首真正的主语 Everyone（人人、每个人）：回忆一下 every- / some- / any- / no- 组成的复合不定代词算单数还是复数！',
    explanation:
      '① 先理解句意：“我们班里的每个人都喜欢读科幻故事。”句子描述全班同学平时的阅读喜好，属于一般现在时。\n' +
      '② 确定核心主语：中间的“in our class（在我们班里）”只是修饰主语的介词短语，句子的真正主语是句首的复合不定代词 Everyone。\n' +
      '③ 核对主谓一致规则：虽然中文把 Everyone 翻译成“大家、所有人”（听起来有好几十个人），但在英语语法里，它是把集体里的成员“一个一个（every + one）”单独拎出来看，语法身份永远是第三人称单数！\n' +
      '④ 因此后面的实义动词 enjoy（元音字母 o + y 结尾，直接加 -s）必须变成三单形式 enjoys，原句用原形 enjoy 错误，故判断为 false。',
    pitfall_summary:
      '这是最典型的中英文思维冲突：孩子心里想着“全班四五十个人呢，怎么可能是单数？”，把 Everyone 等同于复数的 All the students，结果后面动词一律漏加 -s（写 enjoy / like / have / are）。',
    core_understanding:
      '一条规则就能判断小学至高中主谓一致题——“四个前缀配三个后缀（every- / some- / any- / no- + -one / -body / -thing）”组成的 12 个复合不定代词（如 everyone, somebody, anything, nobody, everything），作主语时谓语动词 100% 用第三人称单数（Everything goes well. / Nobody knows.）！',
    extension_tip:
      '家长追问：“如果想用复数动词 enjoy，主语可以怎么换？如果主语换成 Everything（一切事物），be 动词用 is 还是 are？”——用 All the students in our class enjoy...（复数）；Everything 作主语必须用单数：Everything is ready!',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'indefinite pronoun Everyone is grammatically 3rd-person singular → requires enjoys, not base form enjoy',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.present-simple-3sg.8',
    topic_id: 'eng.present-simple-3sg',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '用括号内动词的第三人称单数形式填空：My little sister always ______ (carry) a yellow water bottle to school every morning.',
    accepted_answers: ['carries'],
    case_sensitive: false,
    placeholder: '输入一个英文单词',
    misconception_hint:
      '主语 My little sister 是第三人称单数；仔细看 carry 末尾的 y 前面是辅音字母 r 还是元音字母，变三单能不能直接加 -s？',
    solving_tip:
      '先圈出频度副词 always 和时间词 every morning 确定一般现在时，确认主语 My little sister 是三单；再看 carry 末尾“辅音字母 r + y”按规则变形！',
    explanation:
      '① 先理解句意：“我小妹妹每天早上上学总是带着一个黄色的水壶。”\n' +
      '② 判定时态与主语单复数：句中有频度副词 always（总是）和时间状语 every morning（每天早上），表明是日常规律性习惯，用一般现在时；主语 My little sister 指小妹妹一个人，属于第三人称单数，谓语动词必须用三单形式。\n' +
      '③ 套用“-y 结尾”拼写规则：动词 carry（携带）以字母 y 结尾，往左看一位是辅音字母 r（不属于 a, e, i, o, u 五个元音字母），构成“辅音字母 + y”结尾；变三单时必须先把 y 改为 i，再加 -es，拼写为 carries。\n' +
      '④ 自检拼写：c-a-r-r-i-e-s（注意原词有两个 r，不要漏掉一个 r，更不能直接加 s 写成 carrys）。',
    pitfall_summary:
      '五年级三单拼写题里错误率最高的就是 y 结尾家族：要么忘了改 y 直接写成 carrys / flys；要么记混规则把“元音 + y”的 stays / enjoys 也错改成了 staies / enjoies。',
    core_understanding:
      '把五年级常考的“-y 结尾动词第三人称单数形式双通道”对比记死：① 辅音字母 + y → 改 y 为 i 加 -es（carry → carries 携带，fly → flies 飞/放风筝，worry → worries 担心，try → tries 尝试）；② 元音字母（a/e/i/o/u）+ y → 直接加 -s（play → plays，stay → stays，buy → buys，enjoy → enjoys）！',
    extension_tip:
      '家长追问：“同样以 y 结尾，‘这只小鸟飞得很高：The little bird ______ (fly) high.’和‘我哥哥每周六买水果：My brother ______ (buy) fruit on Saturdays.’分别怎么拼写？”——答案：fly 是辅音 l + y，变 flies；buy 是元音 u + y，直接加 s 变 buys！',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        '3sg subject My little sister + habitual always/every morning → present simple 3sg; consonant + y verb carry → carries',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.present-simple-3sg.9',
    topic_id: 'eng.present-simple-3sg',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '围绕动词 watch（观看），一般现在时的肯定、否定与疑问句有着截然不同的变形。请把左侧 4 个句子与右侧唯一正确的动词形式配对（右侧有 1 个错误形式干扰项）：',
    left_items: [
      {
        id: 'l1',
        label: 'Does your grandpa ______ sports news on TV after dinner?',
      },
      {
        id: 'l2',
        label: 'Leo loves basketball, so he always ______ games on Saturday mornings.',
      },
      {
        id: 'l3',
        label: 'Emma goes to bed early, so she ______ late-night shows at all.',
      },
      {
        id: 'l4',
        label: 'My parents are busy on weekdays, so they ______ any TV shows at night.',
      },
    ],
    right_options: [
      { id: 'r1', label: 'watches' },
      { id: 'r2', label: 'doesn’t watches' },
      { id: 'r3', label: 'don’t watch' },
      { id: 'r4', label: 'watch' },
      { id: 'r5', label: 'doesn’t watch' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r4' },
      { left_id: 'l2', right_id: 'r1' },
      { left_id: 'l3', right_id: 'r5' },
      { left_id: 'l4', right_id: 'r3' },
    ],
    misconception_hint:
      '紧盯两条规则：① 句中只要出现助动词 Does 或 doesn’t，后面的实义动词必须脱掉 -es 变回原形（警惕双重三单干扰项！）；② 肯定句三单主语 he 后，以 ch 结尾的 watch 要加 -es。',
    solving_tip:
      '先看句子类型（疑问、肯定还是否定），再查主语是三单（your grandpa / he / she）还是复数（they）：牢记“助动词 Does / doesn’t 和后面的实义动词之间，三单标志 -es 只出现一次”！',
    explanation:
      '① 第 1 句配 watch（r4）：句首已经请出了三单助动词 Does，“照妖镜”后实义动词必须还原为动词原形 watch。\n' +
      '② 第 2 句配 watches（r1）：前半句说里奥热爱篮球，后半句为肯定句；主语 he 是第三人称单数，watch 以 ch 结尾，变三单加 -es 为 watches。\n' +
      '③ 第 3 句配 doesn’t watch（r5）：早睡所以“根本不看（not...at all）”深夜节目；主语 she 是三单，否定请出 doesn’t，后面紧跟动词原形 watch（绝不能选双重三单错项 r2 doesn’t watches）。\n' +
      '④ 第 4 句配 don’t watch（r3）：句中有用于否定句的 any，主语 they（指代复数 My parents）不是三单，否定用 don’t + 原形 watch。',
    pitfall_summary:
      '最危险的诱饵是干扰项 r2（doesn’t watches）和第 1 句：很多孩子看到主语是 she 或 your grandpa，就习惯性给 watch 穿上 -es，忘了前面的 doesn’t 和句首的 Does 已经替它扛下了三单标志。',
    core_understanding:
      '把一般现在时动词变形浓缩为“三单守恒公式”：① 三单肯定句（无助动词）→ 动词亲自加 -s/-es（he watches）；② 三单否定/疑问句（有 doesn’t / Does）→ 助动词收走 -es，实义动词归零回原形（she doesn’t watch / Does grandpa watch）；③ 非三单主语（I / you / we / they）→ 肯定用原形，否定用 don’t + 原形。',
    extension_tip:
      '家长追问：“如果把第 2 句里的动词 watch 换成 wash（洗）或 fix（修理），主语仍是三单 he，词尾加 -s 还是 -es？”——都加 -es！（washes / fixes，因为以 s, x, ch, sh, o 结尾的动词变三单统一加 -es）。',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'l1 (Does + 3sg subject) → base watch (r4); l2 (3sg affirmative he always...) → watches (r1); l3 (3sg negative with NPI at all) → doesn’t watch (r5); l4 (plural negative they ... any) → don’t watch (r3); doesn’t watches (r2) is ungrammatical double-3sg distractor',
    },
    verify: V_EXTRA,
  },

  // =========================================================================
  // 6. eng.past-simple-irregular (.6, .7, .8, .9)
  // =========================================================================
  {
    id: 'q.eng.past-simple-irregular.6',
    topic_id: 'eng.past-simple-irregular',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '过去时 was/were 与 did 辨析：— ______ you busy with the school art show yesterday afternoon?  — Yes, so I ______ go to football practice.',
    options: [
      { key: 'A', label: 'Were; didn’t' },
      {
        key: 'B',
        label: 'Did; didn’t',
        misconception:
          '问句中 busy（忙碌的）是形容词，全句没有任何实义动词原形，过去时提问必须用系动词 Were，不能用助动词 Did。',
      },
      {
        key: 'C',
        label: 'Were; wasn’t',
        misconception:
          '答句空格后面紧跟着实义动词原形 go，过去时否定实义动词必须借助助动词 didn’t，不能用 wasn’t。',
      },
      {
        key: 'D',
        label: 'Are; don’t',
        misconception:
          '问句末尾有明确的过去时间标志 yesterday afternoon（昨天下午），整组对话都在谈论昨天的事，必须用一般过去时。',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '先圈出 yesterday afternoon（昨天下午）把整道题锁进“一般过去时”；再把平时练的“be 动词 vs 助动词 do”法则升级到过去时——往空格后面看有没有动词原形！',
    explanation:
      '① 先理解对话句意：“——昨天下午你在忙学校艺术展的事吗？——是的，所以我没去参加足球训练。”yesterday afternoon 表明两句都发生在过去，排除现在时的 D 项。\n' +
      '② 破译第一空：“______ you busy with...?”主语 you 后面直接是形容词短语 busy with...（忙于……），没有一丁点儿实义动词！过去时的主系表结构，主语是第二人称 you，系动词必须用 Were（不能用 Did，排除 B 项）。\n' +
      '③ 破译第二空：“so I ______ go to football practice.”空格后面清清楚楚站着实义动词原形 go！过去时否定实义动词，不论主语是谁，一律请出助动词 didn’t（不能用 wasn’t，排除 C 项）。\n' +
      '④ 自检升级对应：现在时“Are you busy? / I don’t go” → 过去时完美升级为“Were you busy? / I didn’t go”，故选 A。',
    pitfall_summary:
      '学了一般过去时后，很多孩子把 Did 当成了过去时提问的“唯一关键”，一看到 yesterday 开头就无脑填 Did you busy...? / Did you at home last night?，把 be 动词在过去时的领地（was/were）忘得一干二净！',
    core_understanding:
      '一般过去时同样严格遵守“be 与助动词分家治国”的底层秩序：① 句子无实义动词（只有形容词 busy、名词、地点 at home）→ 由 was（配 I 和三单）或 were（配 you 和复数）全权负责肯定、否定和提问；② 句子有实义动词原形（go/stay/see）→ 由 did / didn’t（不挑人称，全员通用）负责提问和否定！',
    extension_tip:
      '家长追问：“用英语问‘昨晚你在家吗？’，用 at home（无动词）和 stay at home（有动词 stay）两种说法，句首第一个词分别是什么？”——Were you at home last night? 对比 Did you stay at home last night?',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'past simple: Were + you + adjective phrase busy with... (no lexical verb); didn’t + base verb go',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.past-simple-irregular.7',
    topic_id: 'eng.past-simple-irregular',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '【病句辨析】判断句子是否正确：“Yesterday afternoon, Mum cut a watermelon in the kitchen, and my sister read a story to me.”',
    correct_boolean: true,
    misconception_hint:
      '句首有 Yesterday afternoon（昨天下午），为什么三单主语 Mum 和 my sister 后面的 cut 和 read 既没加 -s 也没加 -ed？',
    solving_tip:
      '先圈出句首的过去时间 Yesterday afternoon，再盯紧两个核心动词 cut（切）和 read（读）：仔细回想它们俩是不是“过去式和原形长得一模一样”的特殊成员！',
    explanation:
      '① 先理解句意：“昨天下午，妈妈在厨房切了一个西瓜，姐姐给我读了一个故事。”句首的 Yesterday afternoon 决定了前后两个并列分句都必须用一般过去时。\n' +
      '② 检查前半句动词 cut：cut（切、割）是不规则动词，它的原形、过去式、过去分词三态同形（cut - cut - cut），绝不能加 -ed 写成 cutted！\n' +
      '③ 检查后半句动词 read：read（读）同样是拼写三态同形的不规则动词（read - read - read，注意过去式拼写不变，但读音从 /riːd/ 变成跟红色 red 一样的 /red/），绝不能写成 readed！\n' +
      '④ 反向检验：Mum 和 my sister 都是第三人称单数，如果是一般现在时必须写 cuts 和 reads；这里都没加 -s，恰恰说明它们已经是地道的一般过去式！故原句完全正确（true）。',
    pitfall_summary:
      '这道题是检验不规则动词真功夫的试金石：不熟悉“AAA 同形不规则动词”的孩子，要么以为过去时漏加了 -ed（想改成 cutted 和 readed），要么看到 Mum 和 my sister 是三单却没加 -s 而误判原句是病句！',
    core_understanding:
      '把小学到初中最高频的 6 个“拼写零变化（AAA 型）不规则过去式”一次锁死：cut（切）、put（放）、read（读，唯独读音变 /red/）、hurt（弄伤）、cost（花费）、let（让）（外加 hit 击打 / set 设置 / shut 关闭）。在考试阅读或完形中，只要看到“He / She / Mum + cut / put / read / hurt（没加 -s）”，就能一判断定整件事发生在过去！',
    extension_tip:
      '家长追问：“让孩子大声朗读这句里的‘my sister read a story’——这里的 read 该读 /riːd/（像茶 tea 的元音）还是 /red/（像红色 red）？”——过去式必须读 /red/！拼写不变读音变，听力考试常考。',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'irregular verbs cut (cut-cut-cut) and read (read-read-read, pronounced /red/) have past forms identical in spelling to base forms',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.past-simple-irregular.8',
    topic_id: 'eng.past-simple-irregular',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '连词成句：“上周末你们一家人在乡下做了什么？”请把下列词块排成语法正确的一般过去时特殊疑问句：',
    items: [
      { id: 'w4', label: 'do' },
      { id: 'w6', label: 'last weekend?' },
      { id: 'w2', label: 'did' },
      { id: 'w5', label: 'in the countryside' },
      { id: 'w1', label: 'What' },
      { id: 'w3', label: 'your family' },
    ],
    correct_order: ['w1', 'w2', 'w3', 'w4', 'w5', 'w6'],
    misconception_hint:
      '分清句中两个“do/did”的不同岗位：哪个是站在主语前面帮过去时提问的助动词，哪个是站在主语后面表示“做”的实义动词原形？句尾地点和时间谁先谁后？',
    solving_tip:
      '套用过去时特殊疑问句骨架：“疑问词（What）→ 过去助动词（did）→ 主语（谁）→ 实义动词原形（做）→ 先地点、后时间”依次拼装！',
    explanation:
      '① 第一步排疑问词与过去时助动词：询问“做了什么”由首字母大写的疑问词 w1“What”打头阵；一般过去时特殊疑问句必须紧跟过去时助动词 w2“did”（w1 → w2）。\n' +
      '② 第二步排主语与实义动词原形：助动词 did 后面放主语 w3“your family”（你们一家人）；因为助动词 did 已经扛下了过去时标志，后面表示具体动作“做”的实义动词必须用原形 w4“do”（绝不能把 do 和 did 的前后位置颠倒！即 w3 → w4）。\n' +
      '③ 第三步排句末地点与时间状语：按照英语“先地点、后时间”的语序习惯，先放地点 w5“in the countryside”（在乡下），最后放带问号的过去时间标志 w6“last weekend?”收尾。\n' +
      '④ 通读验算：“What did your family do in the countryside last weekend?”（顺序 w1 → w2 → w3 → w4 → w5 → w6），结构严密地道。',
    pitfall_summary:
      '六年级学生排这道题最容易在两处翻车：一是看见句里同时有 did 和 do 就犯迷糊，把它们排反成 What do your family did… 或漏掉其中一个；二是照搬中文“上周末在乡下”的顺序，把时间塞到了主语后面、动词前面。',
    core_understanding:
      '彻底悟透“What did sb. do...?”里的双子星分工：① 前面的 did 是“无词义的过去时助动词”，专门站在主语前负责提问并标明过去时；② 后面的 do 是“有词义的实义动词（做、干）”，受助动词 did 照妖镜影响乖乖保持原形！答句则去掉助动词 did，把实义动词 do 换成具体过去式（如 We picked apples.）。',
    extension_tip:
      '家长追问：“如果用‘我们去钓了鱼并拍了照片（go fishing / take photos）’来回答这句问话，两个动词要变成什么形式？”——答案：肯定答句没有助动词 did，两个不规则动词都要变过去式：We went fishing and took photos!',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'past simple Wh-question word order: What (w1) + past auxiliary did (w2) + subject your family (w3) + lexical base verb do (w4) + place in the countryside (w5) + time last weekend? (w6)',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.past-simple-irregular.9',
    topic_id: 'eng.past-simple-irregular',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '小航在做过去时句型转换与续写题“把 Peter caught a big fish by the lake two hours ago. 改为一般疑问句并作否定回答，再续写一句‘他只在湖边拍了一些照片（take some photos）’”时，写下了以下 4 步。请找出他**最早出错**的那一步，并选出正确的修改方案：',
    steps: [
      {
        id: 's1',
        label:
          '第 1 步（确定时态）：原句末尾有明确的过去时间标志 two hours ago（两小时前），改写与续写都必须使用一般过去时。',
      },
      {
        id: 's2',
        label:
          '第 2 步（改一般疑问句）：caught 是实义动词 catch 的过去式，句首请出助动词 Did，并把 caught 还原为原形 catch：Did Peter catch a big fish by the lake two hours ago?',
      },
      {
        id: 's3',
        label:
          '第 3 步（作简略否定回答）：用人称代词 he 代替单数男性人名 Peter，搭配过去时否定助动词 didn’t，答句写作：No, he didn’t.',
      },
      {
        id: 's4',
        label:
          '第 4 步（续写肯定补充句）：本句是肯定陈述句，没有助动词 did，动词 take 要变过去式，直接按规则去 e 加 -ed 写作：He only taked some photos by the lake.',
      },
    ],
    error_step_id: 's4',
    correction_options: [
      {
        key: 'A',
        label: '把第 4 步中的错词 taked 改为不规则过去式 took（He only took some photos by the lake.）',
      },
      {
        key: 'B',
        label: '因为主语 He 是第三人称单数，把第 4 步中的 taked 改为 takes',
        misconception:
          '整件事发生在两小时前（two hours ago），属于一般过去时，过去时动词不分三单，不能改用一般现在时的 takes。',
      },
      {
        key: 'C',
        label: '像第 2 步一样把动词打回原形，把第 4 步中的 taked 改为原形 take',
        misconception:
          '第 4 步是肯定陈述句，句中没有助动词 Did 或 didn’t 帮忙扛时态，谓语动词不能用原形 take，必须用过去式 took。',
      },
      {
        key: 'D',
        label: '其实第 2 步就已经错了，应把 Did Peter catch 改为 Was Peter catch',
        misconception:
          'catch（抓、钓到）是实义动词，过去时一般疑问句必须借助助动词 Did，绝不能把系动词 Was 和实义动词原形混用。',
      },
    ],
    correct_option: 'A',
    misconception_hint:
      '前 3 步的时态判断、Did 后还原（caught → catch）和简略否定回答都对吗？重点检查第 4 步里高频动词 take 的过去式到底是不是规则加 -ed！',
    solving_tip:
      '按步骤做“过去时逐项检查”：第 1 步看时间词，第 2、3 步查“Did 提问还原 + didn’t 简答”，第 4 步查肯定句里的 take 属不属于不规则动词！',
    explanation:
      '① 核查第 1、2、3 步（全部正确）：two hours ago 是一般过去时标志；实义动词过去式 caught（原形 catch）变一般疑问句用“Did + 主语 + 动词原形 catch?”，否定简答用“No, he didn’t.”，前三步严丝合缝。\n' +
      '② 定位最早错步——第 4 步（s4）：小航正确判断出肯定句没有 did、动词需用过去式，却误把高频不规则动词 take 当成规则动词造出了假词 taked！\n' +
      '③ 落实正确改法：take（拿、拍照片）的过去式是不规则变化 took（过去分词 taken），应改为“He only took some photos by the lake.”，故正确方案选 A。',
    pitfall_summary:
      '孩子在做综合句型题时最容易“前半程谨慎、后半程大意”：前面刚在 Did 后面漂亮地还原了 catch，转头写肯定句时却把 take / make / shake 这类高频不规则词随手加上 -d 写成了 taked / maked / shaked。',
    core_understanding:
      '把这组同韵律的不规则动词打包记忆：“拿走拍照 take → took，摇晃握手 shake → shook（对比制作 make → made）”。同时通过本题完整串联一般过去时的三大句式转换：肯定句直接用不规则过去式（caught / took）→ 疑问句 Did + 主语 + 原形（Did Peter catch...?）→ 否定句 didn’t + 原形。',
    extension_tip:
      '家长追问：“如果把第 4 步改成否定句‘他没有在湖边拍照’，took 又该怎么变？”——请出否定助动词 didn’t，took 立刻还原为原形 take：He didn’t take any photos by the lake.',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'Steps s1, s2 (Did Peter catch...), and s3 (No, he didn’t.) are completely grammatical; first error is step s4 regularizing irregular verb take as taked instead of took → option A',
    },
    verify: V_EXTRA,
  },

  // =========================================================================
  // 7. eng.future-and-modals (.6, .7, .8, .9)
  // =========================================================================
  {
    id: 'q.eng.future-and-modals.6',
    topic_id: 'eng.future-and-modals',
    role: 'practice',
    question_type: 'choice',
    prompt:
      'There be 将来时与单复数：Look at the school notice! There ______ an English singing competition next Tuesday.',
    options: [
      {
        key: 'A',
        label: 'is going to have',
        misconception:
          '中式英语头号陷阱：There be 句型在任何时态下都绝不能与实义动词 have 混搭，没有 There is going to have 的说法。',
      },
      {
        key: 'B',
        label: 'are going to be',
        misconception:
          '虽然记住了 going to be，但后面的真正主语 an English singing competition（一场英语歌唱比赛）是单数，be 动词不能用复数 are。',
      },
      {
        key: 'C',
        label: 'will have',
        misconception:
          '若用 will 构成 There be 的将来时，后面只能接系动词原形 be（There will be），绝不能接 have。',
      },
      { key: 'D', label: 'is going to be' },
    ],
    correct_option: 'D',
    solving_tip:
      '两步精准确定答案：第一步，看到句首的 There，先把所有带 have 的选项全部划掉；第二步，往空格后面看紧挨着的主语是“一场比赛（an...competition）”还是多场，决定用 is 还是 are！',
    explanation:
      '① 先理解句意：“看学校通知！下周二将有一场英语歌唱比赛。”next Tuesday 表示将来时间，There 开头表示“某处/某时存在某活动”。\n' +
      '② 第一轮排查（踢走 have）：There be 句型的核心谓语永远是系动词 be，将来时要么说“There will be”，要么说“There is / are going to be”，绝对不能把最后的 be 偷换成 have！瞬间排除 A 项和 C 项。\n' +
      '③ 第二轮定单复数（就近看主语）：在“There is / are going to be + 主语”结构中，第一个 be 动词（is 还是 are）由后面的真正主语决定，而 going to 后面的第二个 be 永远保持原形 be。本题主语是“an English singing competition”（单数，一场比赛），因此第一个 be 用单数 is，排除 B 项。\n' +
      '④ 连读核对：“There is going to be an English singing competition next Tuesday.”，严丝合缝，故选 D。',
    pitfall_summary:
      '很多孩子已经防住了“There will have”，可一换成“be going to”结构，看到句式变长了，注意力一分散又顺嘴写出了“There is going to have...”（选 A），或者分不清前后两个 be 的分工——记住“前一个 be 随主语变 is/are，后一个 be 跟在 to 后永远写原形 be”！',
    core_understanding:
      '掌握“There is / are going to be...”的双 be 分工法：① 前面那个 be 是助动词性质，负责体现人称单复数（单数/不可数主语用 There is going to be a...；复数主语用 There are going to be two...，并遵守 There be 就近原则）；② 后面那个 be 是真正的存在系动词，跟在不定式 to 后面永远保持原形 be！',
    extension_tip:
      '家长追问：“如果通知上写的是‘下周二将有两场篮球赛（two basketball matches）’，There ______ going to ______ 两个空分别填什么？”——第一空填复数 are，第二空永远填原形 be：There are going to be two basketball matches!',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'future existential with be going to + singular noun phrase (an English singing competition) → There is going to be',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.future-and-modals.7',
    topic_id: 'eng.future-and-modals',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '用 will 的否定形式和括号内的词填空（可用缩写）：Don’t worry, Mum. I ______ (not / be) late for school tomorrow. I will go to bed early tonight.',
    accepted_answers: [
      "won't be",
      'won’t be',
      'will not be',
    ],
    case_sensitive: false,
    placeholder: '输入两到三个英文单词',
    misconception_hint:
      'will 的否定缩写是特殊的 won’t（没有 willn’t），而且 will / won’t 后面的 be 动词必须用原形 be，不能随主语 I 写成 am。',
    solving_tip:
      '先圈出时间词 tomorrow 确定一般将来时；再记牢两点：① will not 的缩写是 won’t；② will / won’t 后面的 be 动词永远是原形 be，不因主语是 I 就变成 am。',
    explanation:
      '① 先理解句意：“别担心，妈妈。我明天上学不会迟到的。今晚我会早点睡。”tomorrow 表示将来，用一般将来时“will + 动词原形”。\n' +
      '② 确定动词形式：be late（迟到）里的 be 是系动词，跟在 will 后面必须保持原形 be；不能因为主语是 I 就写成 will not am，也不能漏掉 be 写成 won’t late（late 是形容词，不能单独作谓语）。\n' +
      '③ 写出否定式：will 的否定直接在后面加 not，即 will not be；它的缩写是特殊形式 won’t，即 won’t be（没有 willn’t 这种写法）。\n' +
      '④ 代入验算：I won’t be late for school tomorrow. / I will not be late for school tomorrow. 两种写法都正确。',
    pitfall_summary:
      '三种高频错误：受主语 I 的影响写成 won’t am；按 isn’t / can’t 的规律自造出 willn’t；或者漏掉 be，把形容词 late 当成动词写成 I won’t late。',
    core_understanding:
      '一般将来时 will 的“三不变”：① 不随人称变（I / he / they 都用 will）；② 后面的动词不变形（一律用原形，be 动词也只能是原形 be）；③ 否定只加 not（will not = won’t）。所以“我将会……（形容词）”永远是 I will be...，否定是 I won’t be...，这和 There be 句型的将来时是 There will be（不是 There will is）是同一个道理。',
    extension_tip:
      '家长追问：“‘明天天气不会冷’怎么用 will 的否定式说？”——It won’t be cold tomorrow.（won’t 后接原形 be，再接形容词 cold；不能说 It won’t is cold 或 It won’t cold）。',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'future negative with will: will not / won’t + base form be (be late is copula + adjective); never willn’t, won’t am, or won’t late',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.future-and-modals.8',
    topic_id: 'eng.future-and-modals',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '连词成句：“明天下午市图书馆将有一场科学讲座吗？”请把下列词块排成正确的一般疑问句：',
    items: [
      { id: 'f3', label: 'a science talk' },
      { id: 'f1', label: 'Is there' },
      { id: 'f5', label: 'tomorrow afternoon?' },
      { id: 'f2', label: 'going to be' },
      { id: 'f4', label: 'in the city library' },
    ],
    correct_order: ['f1', 'f2', 'f3', 'f4', 'f5'],
    misconception_hint:
      '先把陈述句“There is going to be...”在脑海里变一般疑问句（把 Is 提到 there 前），再记住句末“先地点、后时间”的顺序！',
    solving_tip:
      '分两步拼装：第一步先搭“There be 将来时疑问句车头”（Is there + going to be + 什么活动）；第二步按英语“先地点、后时间”规则把图书馆和明天下午挂在车尾！',
    explanation:
      '① 第一步排疑问句开头：陈述句原本是“There is going to be a science talk...”，变一般疑问句只需把第一个系动词 is 提到引导词 there 前面，因此大写开头的 f1“Is there”排第一，紧接着跟上将来时固定部件 f2“going to be”（f1 → f2）。\n' +
      '② 第二步放存在的主体（真正主语）：将要举办什么？是“一场科学讲座”f3“a science talk”，紧接在 going to be 后面（f1 → f2 → f3）。\n' +
      '③ 第三步排地点与时间状语：句末同时有地点 f4“in the city library”（在市图书馆）和时间 f5“tomorrow afternoon?”（明天下午），按英语 MPT（先地点、后时间）语序，地点在前、带问号的时间压轴（f4 → f5）。\n' +
      '④ 通读验算：“Is there going to be a science talk in the city library tomorrow afternoon?”（f1 → f2 → f3 → f4 → f5），结构严谨地道。',
    pitfall_summary:
      '两处常见排序卡壳点：一是搞不清“Is there going to be”内部怎么接，误把主语 a science talk 塞到 Is there 和 going to be 中间（排成 Is there a science talk going to be）；二是按中文“明天下午在市图书馆”把时间排到了地点前面。',
    core_understanding:
      'There be 句型在所有时态下变一般疑问句都共享同一个极简秘诀——“只把紧挨着 There 的那个词（is/are/was/were/will）跟 There 交换位置，后面的 going to be + 主语 + 地点 + 时间原封不动”（There is going to be... → Is there going to be...；There will be... → Will there be...）。',
    extension_tip:
      '家长追问：“对这句‘Is there going to be a science talk...?’作肯定和否定简略回答时，主语该用 it 还是 there？”——答案：以 Is there 开头的问句，回答必须原样用 there：肯定答 Yes, there is.，否定答 No, there isn’t.',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'future existential yes/no question order: Is there + going to be + subject (a science talk) + place (in the city library) + time (tomorrow afternoon?)',
    },
    verify: V_EXTRA,
  },
  {
    id: 'q.eng.future-and-modals.9',
    topic_id: 'eng.future-and-modals',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '将左侧 4 个情态动词或一般将来时句子与右侧唯一正确的表达配对，注意区分“不必”与“严禁”，并避开中式英语陷阱（右侧有 1 个错误表达干扰项）：',
    left_items: [
      {
        id: 'l1',
        label:
          '— Must we wear school uniforms on Saturday’s field trip?  — No, you ______; sportswear is fine.',
      },
      {
        id: 'l2',
        label:
          'Danger! That machine is still running—he ______ put his hand inside it!',
      },
      {
        id: 'l3',
        label:
          'Good news! Experts say ______ two new subway lines in our city in three years.',
      },
      {
        id: 'l4',
        label:
          'My cousin and I have packed our tents, and we ______ camp by the lake this weekend.',
      },
    ],
    right_options: [
      { id: 'r1', label: 'there will be' },
      { id: 'r2', label: 'are going to' },
      { id: 'r3', label: 'needn’t' },
      { id: 'r4', label: 'there will have' },
      { id: 'r5', label: 'mustn’t' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r5' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r2' },
    ],
    misconception_hint:
      '重点区分：回答 Must we...? 表示“没必要”用哪个词？危险警示“严禁把手伸进去”用哪个词？“三年后某地将会有……”不要掉进 there will have 的中式英语陷阱！',
    solving_tip:
      '先按语法结构分两大组：空格后直接跟动词原形（put / camp）或作简答的看情态动词与 be going to；空格后直接跟名词短语（two new subway lines）的确定 There be 将来时！',
    explanation:
      '① 第 1 句配 needn’t（r3）：以 Must we...? 提问“周六研学必须穿校服吗？”，后句提示穿运动服就行，表示“不必、没必要”，否定回答用 needn’t（不能用表严禁的 mustn’t）。\n' +
      '② 第 2 句配 mustn’t（r5）：句首 Danger! 发出安全警告“机器还在运转——严禁他把手伸进去！”，表示严令禁止且后接动词原形 put，用 mustn’t（主语是单数 he，语法上也不可能配复数 are going to）。\n' +
      '③ 第 3 句配 there will be（r1）：句末“in three years（三年后）”是一般将来时标志，空格后是名词短语“两条新地铁线”，表“某地将会有”必须用 there will be，绝不能选干扰项 r4 there will have。\n' +
      '④ 第 4 句配 are going to（r2）：“已经打包好帐篷”说明是事先准备好的周末露营计划，复数主语 we 配 are going to + 动词原形 camp。',
    pitfall_summary:
      '最高频的两处翻车：一是把第 1 句和第 2 句的 needn’t 与 mustn’t 颠倒（顺嘴答出 Must we → No, you mustn’t）；二是第 3 句看到中文“城市里将会有两条新地铁线”，不假思索连向中式英语干扰项 there will have。',
    core_understanding:
      '一张配对表串起本模块三大考点：① 情态动词反差萌——needn’t = 不必（温和豁免），mustn’t = 严禁（禁令）；② 将来时间新标志——“in + 时间段（in three years 三年后）”专配一般将来时（初中用 How soon 提问）；③ 存在句规则——There will be 不分后面名词单复数（a park / two lines 都用 there will be），但永远排斥 have！',
    extension_tip:
      '家长追问：“第 3 句里的 there will be two new subway lines 如果改用 be going to 结构，该说 there is going to be 还是 there are going to be？”——后面紧跟的 two new subway lines 是复数，所以第一个 be 用复数：there are going to be two new subway lines!',
    math_check: {
      kind: 'rule_verified',
      rule_note:
        'l1 (negative reply to Must we...? meaning not necessary) → needn’t (r3); l2 (safety prohibition with singular he + base put) → mustn’t (r5); l3 (future existential with in three years + noun phrase) → there will be (r1); l4 (planned future action we + base camp) → are going to (r2); there will have (r4) is Chinglish distractor',
    },
    verify: V_EXTRA,
  },
];

export const SLICE_EXPANSION: SeedSliceExpansion = {
  sliceId: 'english-part1',
  topicIds: [
    'eng.pronouns-cases',
    'eng.nouns-count-plural',
    'eng.be-vs-aux-do',
    'eng.sentence-skeleton',
    'eng.present-simple-3sg',
    'eng.past-simple-irregular',
    'eng.future-and-modals',
  ],
  enrichments: ENRICHMENTS,
  extraQuestions: EXTRA_QUESTIONS,
};


