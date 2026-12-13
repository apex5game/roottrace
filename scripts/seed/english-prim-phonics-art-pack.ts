import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'blind_solved',
  reviewer: 'RootTrace 课程扩充教研组（双人核验）',
  date: '2026-12-08',
};

const TOPICS: Topic[] = [
  {
    id: 'eng.phonics-vowels-combos',
    subject: 'english',
    name: "自然拼读：元音与字母组合",
    grade: 4,
    stage: '小学',
    module: 'eng_foundation',
    standard: '掌握 a/e/i/o/u 在重读开闭音节中的长短音对应规律，精准辨析 th/wh/ea/oo/ow 五组高频多音字母组合的核心读音',
    curriculum_ref: '义务教育英语课程标准（2022）一级至二级语音知识 & 人教PEP版（2024）三上至六下全套 Phonics 语音板块',
    mastery: '见词能按重读开闭音节判读五大元音长短音（如 cake vs cat、cute vs bus），准确区分 th 清浊音、wh 双音及 ea/oo/ow 长短双音高频词',
    study_guide: {
      concept_plain:
        "元音字母 a、e、i、o、u 在单词里常有两种读音：在重读开音节中（如 cake、bike、home、cute，词尾的 e 不发音；或单词以元音结尾，如 he、she），通常读字母本身的音 /eɪ/、/iː/、/aɪ/、/əʊ/、/juː/；在重读闭音节中（元音后面跟着辅音，如 cat、bed、big、box、bus），通常读短音 /æ/、/e/、/ɪ/、/ɒ/、/ʌ/。th、wh、ea、oo、ow 这些字母组合各有两种常见读音，可以借助代表词来记。这些是常见规律，也有例外。",
      core_rules: [
        '开闭音节口诀：词尾的 e 不发音，前面元音读本名（cake /eɪ/, he /iː/, bike /aɪ/, home /əʊ/, cute /juː/）；辅音关门闭音节，元音改读短促音（cat /æ/, bed /e/, big /ɪ/, box /ɒ/, bus /ʌ/）。',
        'th 与 wh 辨音口诀：th 在数词、形容词、学科名中多发清音 /θ/（three, thin, maths），在代词和亲属词中多发浊音 /ð/（this, that, mother）；wh 遇 o 读 /h/（who, whose），其余常读 /w/（what, where, when）。',
        'oo 长短音速记口诀：“好（good）脚（foot）看（look）书（book）做饭（cook）”全读短音 /ʊ/，其余高频词（food, room, zoo, school）多读长音 /uː/。',
        'ea 与 ow 双音对比：ea 常读长音 /iː/（tea, read, clean），遇“头顶面包看天气保健康”（head, bread, weather, healthy）读短音 /e/；ow 在雪窗黄（snow, window, yellow）读 /əʊ/，在牛花下（cow, flower, down）读 /aʊ/。',
      ],
      steps: [
        '第一步圈准画线目标：先看清题目画线的是单个元音字母（a / e / i / o / u），还是双字母组合（th / wh / ea / oo / ow）。',
        '第二步判开闭音节（单字元音）：观察词尾结构——“元音 + 辅音 + 不发音 e”或单音节词尾重读元音（he, she）判为开音节读字母本名；“元音 + 辅音封尾”判为闭音节读短音。',
        '第三步套高频组合口诀（双字母组合）：wh 先查后面是不是 o（who / whose 读 /h/）；oo 先默念“好脚看书做饭”筛出短音 /ʊ/；ea 重点排查 bread / head / weather / healthy 短音 /e/ 家族。',
        '第四步出声拎音核验：把四个选项画线部分的音素单独拎出来轻读对比（例如摸喉咙区分不震声带的清音 /θ/ 与震声带的浊音 /ð/），确定唯一不同或完全相同的一项。',
      ],
      pitfall:
        '最易踩的两大语音陷阱：① 把相同拼写当成相同读音，误以为 food 与 foot、bread 与 clean、cow 与 window 韵母相同；② 看到词尾有 e 就盲目当成开音节长音，忽略了 have /æ/、come /ʌ/ 等极少数短音特例，或分不清 cute /juː/（开音节）与 duck /ʌ/（闭音节）。',
      parent_tip:
        "让孩子把手轻放在喉咙上，读 thin 和 mother，感受哪个词的 th 会让声带振动（mother）；再读 book 和 food，听哪个 oo 短、哪个长。孩子能说出区别，说明开始用耳朵分辨发音了。",
      worked_example: {
        problem:
          '找出每组单词中画线部分读音与其他三个不同的一项：① A. name  B. cake  C. bag  D. face 　② A. look  B. good  C. book  D. zoo 　③ A. what  B. who  C. where  D. when',
        walkthrough: [
          '第①组看元音字母 a 的音节结构：name、cake、face 都是“a + 辅音 + 不发音 e”的重读开音节，a 读字母本名 /eɪ/；bag 被辅音 g 封尾，是重读闭音节，a 读短音 /æ/，故选 C。',
          '第②组套 oo 长短音口诀：look、good、book 都属于“好脚看书做饭”短音家族，画线 oo 读短音 /ʊ/；zoo 不在短音口诀内，画线 oo 读长音 /uː/，故选 D。',
          '第③组套 wh 见 o 辨音规则：what、where、when 中 wh 后面都不是字母 o，wh 均读 /w/；只有 who 中 wh 紧跟字母 o，wh 读 /h/，故选 B。',
        ],
        answer: '① C　② D　③ B',
      },
      mistake_contrast: {
        wrong: '学生错判：bread、clean、tea 三个单词都含有字母组合 ea，因此画线部分读音完全一致（误判为“相同”）。',
        correct: '正确辨析：clean 和 tea 中的 ea 读长音 /iː/，而 bread（面包）中的 ea 读短音 /e/，三者画线部分读音不相同。',
        analysis:
          '英语拼读最忌“只看字母长相不听实际音素”：字母组合 ea 虽然多数情况读 /iː/（如 tea, clean, read 原形），但在 bread, head, weather, healthy 等高频生活词中固定发短音 /e/，必须结合短音家族口诀逐词核对。',
      },
      quick_checks: [
        {
          question: '同样含有元音字母 u，为什么在 cute 和 use 里读 /juː/，而在 bus 和 duck 里却读 /ʌ/？',
          answer:
            '因为 cute 和 use 是“u + 辅音 + 不发音 e”的重读开音节，u 读字母本名长音 /juː/；bus 和 duck 被辅音封尾，属于重读闭音节，u 改读短促的 /ʌ/。',
        },
        {
          question: '遇到 wh 开头的五个常见疑问词（what, where, when, who, whose），怎样一秒钟分清谁发 /w/、谁发 /h/？',
          answer:
            '只看 wh 后面紧挨的是不是字母 o：紧跟 o 的 who 和 whose 发 /h/ 音（w 不发音）；其余 what、where、when 一律发 /w/ 音（h 不发音）。',
        },
      ],
    },
    verify: V,
  },
  {
    id: 'eng.articles-demonstratives',
    subject: 'english',
    name: '冠词（a / an / the）与指示代词（this / that / these / those）',
    grade: 5,
    stage: '小学',
    module: 'eng_foundation',
    standard: '依据词首音素精准选用不定冠词 a/an，掌握定冠词 the 特指与乐器用法及球类/三餐/限定词零冠词规则，正确运用指示代词及其标准答语',
    curriculum_ref: '义务教育英语课程标准（2022）一级至二级词法 & 人教PEP版（2024）三上至六下（重点含五上 Unit 4 乐器加 the 与球类零冠词，衔接初中七上冠词与指示代词）',
    mastery: '坚持“看音素不看字母”判准 an hour / a useful book 等高频词，分清 play the piano 与 play basketball，并在指示代词疑问句中自觉用 it / they 作答',
    study_guide: {
      concept_plain:
        "表示“一个”时，可数名词单数前用 a 或 an：选哪个要看后面单词开头的发音，而不是字母——开头是元音音素用 an，是辅音音素用 a（如 an hour、a useful book）。特指某个人或物、世界上独一无二的事物、乐器前，用 the。球类、棋类、三餐、学科前，或名词前已有 my、this、Lucy's 等词时，不用冠词。指示代词：近处单数用 this，远处单数用 that，近处复数用 these，远处复数用 those；回答时分别用 it 和 they 代替。",
      core_rules: [
        'a / an 听音不看字规则：元音音素开头用 an（an hour, an umbrella, an English book, an old man, an orange）；辅音音素开头用 a（a useful book, a uniform, a cute dog, a university）。',
        '定冠词 the 必加五场景：特指双方已知或前文提过重提的事物、世上独一无二事物（the sun / earth / moon）、序数词与最高级前、西洋或民族乐器前（play the piano / violin / pipa / erhu）。',
        '零冠词“摘帽”四规则：球类与棋类前不加（play basketball / chess）、一日三餐前不加（have breakfast / lunch）、学科前不加、名词前已有 my / this / that / 名词所有格时绝不叠用冠词。',
        '指示代词配对与答语规则：this（近）/ that（远）配单数名词，Is this/that...? 必用 it 作答；these（近）/ those（远）配复数名词，What are these/those? 必答 They are...（严禁答 These/Those are...）。',
      ],
      steps: [
        '第一步查名词属性与已有门神：先确认中心名词是否可数、是单数还是复数（不可数与复数绝不可加 a / an），再看名词前是否已有 my、this、these、Lucy’s 等限定词（已有则零冠词）。',
        '第二步辨固定搭配与特指语境：排查是否属于“演奏乐器加 the（play the piano / erhu），球棋运动与三餐零冠词（play basketball / have lunch）”，以及是否为前文重提或独一无二事物（the earth）。',
        '第三步读首音素定 a 或 an：凡泛指单数可数名词，轻读紧跟空格那个词的第一个音素——h 不发音（hour）或发元音音素（umbrella /ʌ/, English /ɪ/, old /əʊ/, orange /ɒ/）用 an；发辅音音素 /j/（useful, uniform, university）或普通辅音（cute）用 a。',
        '第四步核对指示代词单复与答语代词：主语是 this / that 配 is 且答句换 it；主语是 these / those 配 are 且答句一律换 they。',
      ],
      pitfall:
        '最高频三大丢分陷阱：① 死背“元音字母 a/e/i/o/u 前用 an”，把 a useful book、a uniform、a university 错写成 an，把 an hour 错写成 a；② 混淆文体搭配写成 play piano 或 play the basketball，甚至写出 a my friend；③ 回答 What are these / those? 时顺嘴照抄问句答成 These / Those are...（必须答 They are...）。',
      parent_tip:
        "问孩子：“一套校服”是 a uniform 还是 an uniform？“一个小时”是 a hour 还是 an hour？能答出 a uniform、an hour，并说出“看第一个音，不看第一个字母”，这一关就过了。",
      worked_example: {
        problem:
          '用 a、an、the、“/”（表示零冠词）或恰当代词填空：① There is ______ university near our home, and my elder sister reads ______ useful storybook for ______ hour every night. ② After ______ breakfast, Leo plays ______ violin, while his dad plays ______ chess. ③ —What are these in the box? —______ are strawberries.',
        walkthrough: [
          '第①题看首音素选 a / an：university 首音素是辅音 /j/ 填 a；useful 首音素也是辅音 /j/ 填 a；hour 首字母 h 不发音，首音素是元音 /aʊ/ 填 an。',
          '第②题辨 the 与零冠词：一日三餐 breakfast 前零冠词填 /；西洋乐器 violin 前必加定冠词填 the；棋类运动 chess 前零冠词填 /。',
          '第③题套指示代词答语规则：问句用复数指示代词 What are these? 提问，答语严禁重复 These are...，必须换成人称代词主格 They。',
        ],
        answer: '① a；a；an　② /；the；/　③ They',
      },
      mistake_contrast: {
        wrong: 'This is a my new uniform. My brother plays the basketball for a hour every afternoon.',
        correct: 'This is my new uniform. My brother plays basketball for an hour every afternoon.',
        analysis:
          '短短两句话连踩三个核心冠词易错点：① 名词 uniform 前已经有物主代词 my，限定词绝不能与冠词 a 叠用（删去 a）；② 球类运动 basketball 前遵循零冠词规则（删去 the）；③ hour 的 h 不发音，以元音音素 /aʊ/ 开头，必须用 an hour 而非 a hour。',
      },
      quick_checks: [
        {
          question: 'umbrella（雨伞）和 uniform（校服）都是元音字母 u 开头的单数名词，为什么一个是 an umbrella，另一个却是 a uniform？',
          answer:
            '因为选 a 还是 an 只看发音首音素：umbrella 首音素是元音 /ʌ/，所以用 an；uniform 开头读 /juː/，首音素 /j/ 属于辅音音素，所以必须用 a。',
        },
        {
          question: '别人指着远处问“Is that your violin?”和“What are those?”时，答语里的主语分别必须换成哪两个词？',
          answer:
            '单数指示代词 this / that 在答语中必须换成 it（Yes, it is. / No, it isn’t.）；复数指示代词 these / those 在答语中必须换成 they（They are...），绝不能重复 that 或 those。',
        },
      ],
    },
    verify: V,
  },
];

const DEPENDENCIES: Dependency[] = [
  { from: 'eng.phonics-vowels-combos', to: 'eng.articles-demonstratives', strength: 'hard', reason: '精准选用不定冠词 a 还是 an（如 an hour / an umbrella vs a useful book / a university）完全取决于词首是否为元音音素而非元音字母，自然拼读辨音是冠词判别的底层根基', verify: V },
  { from: 'eng.nouns-count-plural', to: 'eng.articles-demonstratives', strength: 'hard', reason: 'a/an 与 this/that 只能搭配可数名词单数，these/those 搭配可数名词复数，而不可数名词前绝不可加 a/an', verify: V },
  { from: 'eng.articles-demonstratives', to: 'eng.exclamative-and-conjunctions', strength: 'soft', reason: 'What a/an 感叹句中何时加 a、何时加 an（如 What an honest boy vs What a useful dictionary）、何时零冠词直接依赖冠词规则', verify: V },
];

const QUESTIONS: Question[] = [
  // ==================== Topic 1: eng.phonics-vowels-combos (9 questions) ====================
  {
    id: 'q.eng.phonics-vowels-combos.1',
    topic_id: 'eng.phonics-vowels-combos',
    role: 'primary',
    question_type: 'choice',
    prompt: '下列四组单词中，每组两个词的元音字母画线部分读音**完全相同**（同为重读开音节或同为重读闭音节）的一项是？（画线元音依次为各词核心元音字母 a / e / o / i）',
    options: [
      {
        key: 'A',
        label: 'c[a]ke — c[a]t',
        misconception: 'cake 是“a + 辅音 + 不发音 e”的重读开音节读 /eɪ/，而 cat 是重读闭音节读 /æ/，长短音不同。',
      },
      {
        key: 'B',
        label: 'sh[e] — b[e]d',
        misconception: 'she 是以元音结尾的重读开音节读 /iː/，而 bed 是被辅音 d 封尾的重读闭音节读 /e/，读音不同。',
      },
      {
        key: 'C',
        label: 'h[o]me — n[o]se',
      },
      {
        key: 'D',
        label: 'b[i]ke — p[i]g',
        misconception: 'bike 含不发音词尾 e，属于重读开音节读 /aɪ/；pig 属于重读闭音节读短音 /ɪ/，读音不同。',
      },
    ],
    correct_option: 'C',
    solving_tip: '紧盯每个单词的词尾结构：有“元音 + 辅音 + 不发音 e”或单音节词尾元音的是开音节（读字母本名），单辅音封尾的是闭音节（读短音）。',
    explanation:
      '① 分析 A 项：cake 词尾有不发音的 e，元音 a 读本名 /eɪ/；cat 被辅音 t 关门，是闭音节读 /æ/，读音不同。\n② 分析 B 项：she 是绝对开音节，e 读 /iː/；bed 是闭音节，e 读 /e/，读音不同。\n③ 分析 C 项：home 与 nose 均为“o + 辅音 + 不发音 e”的重读开音节，元音字母 o 都读字母本名 /əʊ/，完全相同！\n④ 分析 D 项：bike 中 i 读 /aɪ/，pig 中 i 读 /ɪ/，一长一短不同。因此选 C。',
    pitfall_summary: '切忌只看到两个单词都含有同一个元音字母就认为读音相同，必须先看词尾是否有不发音的 e 来区分开闭音节。',
    core_understanding: '五大元音字母在重读开音节中读“字母本名音”（/eɪ/、/iː/、/aɪ/、/əʊ/、/juː/），在重读闭音节中读对应的短元音（/æ/、/e/、/ɪ/、/ɒ/、/ʌ/）。',
    extension_tip: '变式追问：box 和 dog 中的字母 o 读音相同吗？答案：相同，两者都是重读闭音节，字母 o 均读短音 /ɒ/。',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'home /həʊm/ and nose /nəʊz/ both have vowel o in open magic-e syllable /əʊ/; A, B, D pair open vs closed syllables',
    },
    verify: V,
  },
  {
    id: 'q.eng.phonics-vowels-combos.2',
    topic_id: 'eng.phonics-vowels-combos',
    role: 'confirm',
    question_type: 'choice',
    prompt: '选出下列单词中字母组合 `th` 的读音与其余三项**不同**的一项：',
    options: [
      {
        key: 'A',
        label: 'three（三）',
        misconception: 'three 是数词，词首 th 发清辅音 /θ/，与 thin、maths 的 th 读音相同。',
      },
      {
        key: 'B',
        label: 'mother（妈妈）',
      },
      {
        key: 'C',
        label: 'thin（瘦的）',
        misconception: 'thin 是形容词，词首 th 发清辅音 /θ/，与 three、maths 的 th 读音相同。',
      },
      {
        key: 'D',
        label: 'maths（数学）',
        misconception: 'maths 词尾附近的 th 发清辅音 /θ/，与 three、thin 的 th 读音相同，不是异类项。',
      },
    ],
    correct_option: 'B',
    solving_tip: '遇到字母组合 th 辨音题，立刻调出“数词形名多清音 /θ/，代词亲属多浊音 /ð/”口诀，并用摸喉咙声带震动法验证。',
    explanation:
      '① 逐词核对清浊音：A 项 three /θriː/（数词）、C 项 thin /θɪn/（形容词）、D 项 maths /mæθs/（学科名词）中的字母组合 th 均发清辅音 /θ/（发音时只送气、声带不震动）。\n② 核对 B 项：mother /ˈmʌðə(r)/ 属于家庭亲属核心词（同类还有 father、brother）及指示代词（this、that），其中的 th 发浊辅音 /ð/（声带明显震动）。\n③ 对比四项：A、C、D 均为 /θ/，唯独 B 为 /ð/，故选 B。',
    pitfall_summary: '很多同学发音时把 /θ/ 和 /ð/ 混读成 /s/ 或 /z/，忽略了亲属词（mother / father / brother）与代词（this / that）中 th 固定发浊音 /ð/。',
    core_understanding: 'th 清浊二分法是小学至初中语音常考点：实词首尾常发清音 /θ/，语法功能代词（this/that/these/those/they）及亲属词中间常发浊音 /ð/。',
    extension_tip: '家长追问：this 和 thin 开头的 th 一样吗？答案：不一样，this 是指示代词发浊音 /ð/，thin 是形容词发清音 /θ/。',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'three, thin, maths all have voiceless dental fricative /θ/; mother has voiced /ð/',
    },
    verify: V,
  },
  {
    id: 'q.eng.phonics-vowels-combos.3',
    topic_id: 'eng.phonics-vowels-combos',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '【多选题】下列四个含有字母组合 `oo` 的单词中，画线 `oo` 发**短音 `/ʊ/`** 的有哪些？（请选出所有符合要求的选项）',
    options: [
      { key: 'A', label: 'b[oo]k（书）' },
      {
        key: 'B',
        label: 'sch[oo]l（学校）',
        misconception: 'school 不在“好脚看书做饭”短音家族中，它的 oo 与 food、zoo、room 一样发长音 /uː/。',
      },
      { key: 'C', label: 'f[oo]t（脚）' },
      { key: 'D', label: 'c[oo]k（做饭；厨师）' },
    ],
    correct_options: ['A', 'C', 'D'],
    misconception_hint: '背诵口诀“好（good）脚（foot）看（look）书（book）做饭（cook）”：凡在口诀里的全发短音 /ʊ/，不在里面的 school 发长音 /uː/！',
    solving_tip: '看到字母组合 oo 找短音 /ʊ/，直接默背五字高频口诀“好（good）脚（foot）看（look）书（book）做饭（cook）”逐一打钩。',
    explanation:
      '① 调取 oo 长短音分流规则：英语中 oo 组合常见读音有短音 /ʊ/ 和长音 /uː/ 两种。\n② 匹配短音口诀：“好（good）脚（foot）看（look）书（book）做饭（cook）”五个高频词固定发短音 /ʊ/，因此 A 项 book /bʊk/、C 项 foot /fʊt/、D 项 cook /kʊk/ 全部命中短音 /ʊ/。\n③ 排除干扰项：B 项 school /skuːl/ 与 food、room、zoo 同属长音家族，发长音 /uː/。故正确答案为 A、C、D。',
    pitfall_summary: '最容易混淆的一对形近词是 foot /fʊt/（脚，短音）和 food /fuːd/（食物，长音），以及误把 cook（做饭，k 结尾常短音）当成长音。',
    core_understanding: '字母组合 oo 在字母 k（book, look, cook, took）及少数 d/t 词（good, wood, foot）前发短音 /ʊ/，其余开阔音节或 l/m/n 结尾（school, room, noon, zoo）多发长音 /uː/。',
    extension_tip: '变式追问：good 和 food 的画线 oo 读音相同吗？答案：不同，good 在口诀里读短音 /ʊ/，food 读长音 /uː/。',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'book /bʊk/, foot /fʊt/, cook /kʊk/ have short /ʊ/; school /skuːl/ has long /uː/',
    },
    verify: V,
  },
  {
    id: 'q.eng.phonics-vowels-combos.4',
    topic_id: 'eng.phonics-vowels-combos',
    role: 'practice',
    question_type: 'true_false',
    prompt: '【判断正误】判断下列说法是否正确：“单词 `snow`（雪）、`window`（窗户）和 `flower`（花）都含有字母组合 `ow`，它们画线部分 `ow` 的读音完全相同。”',
    correct_boolean: false,
    misconception_hint: '回想 ow 的双音分化口诀：“雪（snow）窗（window）黄（yellow）”读什么音？“奶牛（cow）鲜花（flower）向下（down）”又读什么音？',
    solving_tip: '遇到字母组合 ow 辨音判断，立刻检查是否混入了“双元音 /əʊ/ 家族”与“双元音 /aʊ/ 家族”的两派单词。',
    explanation:
      '① 拆解前两个词：snow /snəʊ/（雪）和 window /ˈwɪndəʊ/（窗户）（同类还有 yellow）中的字母组合 ow 发双元音 /əʊ/，与重读开音节 home 中字母 o 的读音一致。\n② 拆解第三个词：flower /ˈflaʊə(r)/（花）（同类还有 cow、down、now、how）中的字母组合 ow 发开口更大的双元音 /aʊ/。\n③ 核验结论：前两者发 /əʊ/，flower 发 /aʊ/，三者读音并不相同，因此原题说法错误（false）。',
    pitfall_summary: '受拼写相同误导，把 flower /ˈflaʊə(r)/ 的 ow 读成 /əʊ/，或把 window 的词尾 ow 误判为 /aʊ/。',
    core_understanding: 'ow 是典型的一组双音字母组合：在多音节词的非重读词尾（如 window, yellow, tomorrow）中通常发 /əʊ/；而在单音节或重读音节中 /əʊ/ 和 /aʊ/ 都很常见，需结合代表词群记忆——snow, slow, grow, know, show 等发 /əʊ/，cow, how, now, down, brown, flower 等发 /aʊ/。',
    extension_tip: '变式追问：如果把题干里的 flower 换成 yellow，三个词的 ow 读音相同吗？答案：相同，snow、window、yellow 的 ow 全读 /əʊ/。',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'snow and window have /əʊ/, whereas flower has /aʊ/; pronunciation is not identical -> false',
    },
    verify: V,
  },
  {
    id: 'q.eng.phonics-vowels-combos.5',
    topic_id: 'eng.phonics-vowels-combos',
    role: 'practice',
    question_type: 'fill_blank',
    prompt: '观察“重读闭音节短音 → 重读开音节长音”的配对规律：`cat → cake`，`big → bike`，`dog → nose`。请从括号备选词（`duck` / `use` / `bus`）中选出唯一一个元音字母 `u` 发**开音节本名音 `/juː/`** 的单词填入横线：`bus → ______`',
    accepted_answers: ['use'],
    case_sensitive: false,
    placeholder: '请从备选词中填写一个英文单词',
    misconception_hint: 'duck 和 bus 都是辅音封尾的重读闭音节（u 发短音 /ʌ/）；找词尾有不发音的 e 的重读开音节词！',
    solving_tip: '先看配对箭头方向“闭音节短音 → 开音节本名音”，再在备选词里确定带有“u + 辅音 + 不发音 e”结构的单词。',
    explanation:
      '① 找准题干规律：箭头左侧 cat /æ/、big /ɪ/、dog /ɒ/、bus /ʌ/ 全是重读闭音节短音；箭头右侧 cake /eɪ/、bike /aɪ/、nose /əʊ/ 全是含不发音词尾 e 的重读开音节，元音读字母本名。\n② 逐一筛查备选词：duck /dʌk/ 和 bus /bʌs/ 都是被辅音封尾的重读闭音节，元音 u 发短音 /ʌ/。\n③ 确定唯一正解：use /juːz/（或作名词 /juːs/）符合“u + 辅音 s + 不发音 e”的重读开音节结构（与 cute 同类），元音 u 发字母本名 /juː/，故填 use。',
    pitfall_summary: '容易忽略词尾不发音的 e 对前面元音的“唤醒作用”，误选同样含字母 u 但属于闭音节短音 /ʌ/ 的 duck。',
    core_understanding: '元音字母 u 在重读闭音节（bus, duck, cup）中发短音 /ʌ/，在重读开音节（cute, use, tube）中发 /juː/（或 /uː/），这正是后续判断 an umbrella 与 a useful book 的语音根基。',
    extension_tip: '衔接追问：既然 use / cute 开头读 /juː/，那“一本有用的书”用 a 还是 an？答案：用 a（a useful book），因为 /j/ 是辅音音素！',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'among {duck, use, bus}, only use has open magic-e syllable with vowel u pronounced /juː/',
    },
    verify: V,
  },
  {
    id: 'q.eng.phonics-vowels-combos.6',
    topic_id: 'eng.phonics-vowels-combos',
    role: 'practice',
    question_type: 'true_false',
    prompt: '【判断正误】判断下列语音规律总结是否正确：“在疑问词 `who` 和 `whose` 中，字母组合 `wh` 发 `/h/` 音；而在 `what`、`where`、`when` 中，字母组合 `wh` 发 `/w/` 音。”',
    correct_boolean: true,
    misconception_hint: '默读一遍 who are you 和 what is this：听一听 who 开头是不是和 hi 一样发 /h/，what 开头是不是和 window 一样发 /w/？',
    solving_tip: '紧扣 wh 字母组合的核心分界线：看 wh 后面紧跟的是不是元音字母 o！',
    explanation:
      '① 检验第一组（wh + o）：在疑问词 who /huː/（谁）和 whose /huːz/（谁的）（以及 whole 整个的）中，字母 w 不发音，字母组合 wh 整体发清声门擦音 /h/。\n② 检验第二组（wh + 其他元音）：在疑问词 what /wɒt/、where /weə(r)/、when /wen/（以及 why、which、white）中，字母 h 不发音，字母组合 wh 整体发半元音 /w/。\n③ 综合判定：题干对两组疑问词 wh 发音的归纳完全准确，故判断为正确（true）。',
    pitfall_summary: '初学者常见 wh 就一律发 /w/，误把 who 读成 /wuː/，或者在辨音题里没看出 whose 与 what 的词首辅音完全不同。',
    core_understanding: '“wh 遇 o 发 /h/，其余常发 /w/”是小学四五年级语音板块最稳定的判别规则，一条规律即可通杀所有 wh 疑问词辨音题。',
    extension_tip: '变式追问：white（白色）和 whose（谁的）开头的 wh 读音一样吗？答案：不一样，white 后不是 o 发 /w/，whose 后是 o 发 /h/。',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'who /huː/ and whose /huːz/ pronounce wh as /h/; what, where, when pronounce wh as /w/ -> true',
    },
    verify: V,
  },
  {
    id: 'q.eng.phonics-vowels-combos.7',
    topic_id: 'eng.phonics-vowels-combos',
    role: 'practice',
    question_type: 'step_order',
    prompt: '请将下列四张单词语音卡片，严格按照括号内标注的画线部分实际音素 **① `/eɪ/` → ② `/iː/` → ③ `/ʌ/` → ④ `/aʊ/`** 的先后顺序排列：',
    items: [
      { id: 's1', label: 'c[ow]（奶牛，画线字母组合 ow）' },
      { id: 's2', label: 'n[a]me（名字，画线开音节元音 a）' },
      { id: 's3', label: 'd[u]ck（鸭子，画线闭音节元音 u）' },
      { id: 's4', label: 'h[e]（他，画线绝对开音节元音 e）' },
    ],
    correct_order: ['s2', 's4', 's3', 's1'],
    misconception_hint: '先给每张卡片标出音标：name 是 a 的本名音 /eɪ/，he 是 e 的本名音 /iː/，duck 是闭音节短音 /ʌ/，cow 的 ow 发 /aʊ/！',
    solving_tip: '先把四个目标音标依次翻译成代表规律：① /eɪ/ 找 a 的开音节 → ② /iː/ 找 e 的开音节 → ③ /ʌ/ 找 u 的闭音节 → ④ /aʊ/ 找牛花下的 ow。',
    explanation:
      '① 定位第 1 位 `/eɪ/`：name /neɪm/ 为“a + 辅音 + 不发音 e”的重读开音节，元音 a 读本名 /eɪ/，对应卡片 s2。\n② 定位第 2 位 `/iː/`：he /hiː/ 为单音节词尾重读元音（绝对开音节），元音 e 读本名长音 /iː/，对应卡片 s4。\n③ 定位第 3 位 `/ʌ/`：duck /dʌk/ 为辅音封尾的重读闭音节，元音 u 读短音 /ʌ/，对应卡片 s3。\n④ 定位第 4 位 `/aʊ/`：cow /kaʊ/ 中的 ow 发双元音 /aʊ/（与 flower、down 同族），对应卡片 s1。因此正确顺序为 s2 → s4 → s3 → s1。',
    pitfall_summary: '容易把闭音节短音 /ʌ/（duck）与双元音 /aʊ/（cow）听混，记住 /ʌ/ 是干脆的单元音，而 /aʊ/ 是由 /a/ 滑向 /ʊ/ 的饱满双元音。',
    core_understanding: '熟练建立“拼写结构 ↔ 国际音标”的双向映射，既能见词拼读，又能听音归位，彻底告别死记硬背单词拼写。',
    extension_tip: '变式追问：如果把第 ② 位目标音素换成短音 /e/，那么 he 应该换成 pen 还是 she？答案：换成重读闭音节词 pen /pen/（she 仍读 /iː/）。',
    math_check: {
      kind: 'rule_verified',
      rule_note: 's2 name=/eɪ/, s4 he=/iː/, s3 duck=/ʌ/, s1 cow=/aʊ/ -> unique order [s2, s4, s3, s1]',
    },
    verify: V,
  },
  {
    id: 'q.eng.phonics-vowels-combos.8',
    topic_id: 'eng.phonics-vowels-combos',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '将左侧四组高频代表词中的**画线字母或字母组合**，与右侧对应的**准确音标及发音特征**进行一对一配对（右侧含 1 个干扰项）：',
    left_items: [
      { id: 'L1', label: 'br[ea]d / h[ea]d / w[ea]ther 中的 ea' },
      { id: 'L2', label: 't[ea] / cl[ea]n / r[ea]d（原形）中的 ea' },
      { id: 'L3', label: '[th]is / [th]at / mo[th]er 中的 th' },
      { id: 'L4', label: 'b[i]ke / f[i]ve / k[i]te 中的 i-e' },
    ],
    right_options: [
      { id: 'R1', label: '/iː/（重读长元音，与 she 中 e 同音）' },
      { id: 'R2', label: '/aɪ/（开音节字母本名双元音）' },
      { id: 'R3', label: '/e/（短元音，与 bed 中闭音节 e 同音）' },
      { id: 'R4', label: '/θ/（声带不震动的清辅音）' },
      { id: 'R5', label: '/ð/（声带震动的浊辅音）' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R3' },
      { left_id: 'L2', right_id: 'R1' },
      { left_id: 'L3', right_id: 'R5' },
      { left_id: 'L4', right_id: 'R2' },
    ],
    misconception_hint: '注意区分 ea 的一长一短（tea /iː/ vs bread /e/），以及 this/that/mother 中的 th 是声带震动的浊辅音 /ð/（不是清音 /θ/）！',
    solving_tip: '先用“头顶面包看天气”确定 ea 的短音 /e/，区分出 tea/clean 的长音 /iː/；再摸喉咙判代词 this 的浊音 /ð/，最后配齐开音节 i-e 的 /aɪ/。',
    explanation:
      '① 配对 L1：bread（面包）、head（头）、weather（天气）属于 ea 组合发短音的经典家族，画线 ea 读 /e/（与闭音节 bed 的 e 同音），故 L1 配 R3。\n② 配对 L2：tea（茶）、clean（打扫）、read（读，动词原形）属于 ea 组合最常规的长音家族，画线 ea 读 /iː/，故 L2 配 R1。\n③ 配对 L3：this、that（指示代词）与 mother（亲属词）中的 th 均发声带震动的浊辅音 /ð/，故 L3 配 R5（清辅音 R4 /θ/ 为干扰项）。\n④ 配对 L4：bike、five、kite 均为“i + 辅音 + 不发音 e”的重读开音节，元音 i 读字母本名 /aɪ/，故 L4 配 R2。',
    pitfall_summary: '最易配反的两处：一是把 bread/weather 的 ea 误配给长音 /iː/；二是分不清清音符号 /θ/（像张嘴露舌尖）和浊音符号 /ð/，把 this/mother 误配给 R4。',
    core_understanding: '掌握同一字母组合（如 ea、th）在不同词群里的固定音位分化，并把双字母组合音标与单字开闭音节（如 ea /e/ = bed /e/）打通记忆，效率翻倍。',
    extension_tip: '高阶追问：动词 read 的原形和过去式拼写一模一样，它们的 ea 读音一样吗？答案：不一样！原形 read 读 /riːd/（长音 /iː/），过去式 read 读 /red/（短音 /e/，与 red 同音）！',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'L1->R3 (/e/), L2->R1 (/iː/), L3->R5 (/ð/), L4->R2 (/aɪ/); R4 (/θ/) distractor; scrambled non-aligned',
    },
    verify: V,
  },
  {
    id: 'q.eng.phonics-vowels-combos.9',
    topic_id: 'eng.phonics-vowels-combos',
    role: 'practice',
    question_type: 'error_spot',
    prompt: '小宇在整理四条“自然拼读期末复习笔记”时，其中有一步混入了发音错误的单词。请找出**最早出错的一步**，并选出正确的订正方案：',
    steps: [
      {
        id: 'step1',
        label: '第一步（元音 a 与 o 开闭音节对比）：cake、name 中 a 读 /eɪ/，cat、bag 中 a 读 /æ/；home、nose 中 o 读 /əʊ/，box、dog 中 o 读 /ɒ/。',
      },
      {
        id: 'step2',
        label: '第二步（元音 i 与 u 开闭音节对比）：bike、five 中 i 读 /aɪ/，big、pig 中 i 读 /ɪ/；cute、use 中 u 读 /juː/，bus、duck 中 u 读 /ʌ/。',
      },
      {
        id: 'step3',
        label: '第三步（ea 字母组合归类）：tea、clean、healthy 三个单词都含字母组合 ea，画线 ea 全部发长音 /iː/。',
      },
      {
        id: 'step4',
        label: '第四步（oo 与 ow 双音归类）：good、look 中 oo 读 /ʊ/，food、zoo 中 oo 读 /uː/；snow、yellow 中 ow 读 /əʊ/，cow、down 中 ow 读 /aʊ/。',
      },
    ],
    error_step_id: 'step3',
    correction_options: [
      {
        key: 'A',
        label: '第三步订正：tea、clean、healthy 三个单词中的字母组合 ea 全部发短音 /e/。',
        misconception: 'tea /tiː/ 和 clean /kliːn/ 中的 ea 明明发长音 /iː/，不能连同它们一起改成短音 /e/。',
      },
      {
        key: 'B',
        label: '第三步订正：tea 和 healthy 中的 ea 发长音 /iː/，只有 clean 中的 ea 发短音 /e/。',
        misconception: '刚好记反了：clean /kliːn/ 发长音 /iː/，而 healthy /ˈhelθi/（健康的）由 health 派生而来，其中的 ea 才发短音 /e/。',
      },
      {
        key: 'C',
        label: '第三步订正：tea、clean、healthy 中的 ea 都发双元音 /eɪ/（与 cake 同音）。',
        misconception: '混淆了 ea 的发音体系：仅极少数词（如 great、break）中 ea 发 /eɪ/，tea/clean 发 /iː/，healthy 发 /e/。',
      },
      {
        key: 'D',
        label: '第三步订正：tea、clean 中的 ea 发长音 /iː/，但 healthy（健康的）与 bread、head、weather 一样，画线 ea 发短音 /e/。',
      },
    ],
    correct_option: 'D',
    misconception_hint: '默念 ea 短音家族口诀“头（head）顶面包（bread）看天气（weather）保健康（healthy）”——快速检查哪一步混进了短音卧底！',
    solving_tip: '逐条排查四步笔记中的每一组例词：前两步核对五大元音开闭音节，后两步重点用“ea 短音四词口诀”和“oo 短音五词口诀”抓卧底。',
    explanation:
      '① 核验第一步与第二步：cake/name (/eɪ/) vs cat/bag (/æ/)、home/nose (/əʊ/) vs box/dog (/ɒ/)、bike/five (/aɪ/) vs big/pig (/ɪ/)、cute/use (/juː/) vs bus/duck (/ʌ/) 全部严格符合重读开闭音节规律，正确无误。\n② 找出第三步错误：tea /tiː/ 和 clean /kliːn/ 中的 ea 确实读长音 /iː/，但 healthy /ˈhelθi/（健康的）属于“head / bread / weather / healthy”短音家族，画线 ea 读短音 /e/，归类出错！\n③ 核验第四步：good/look (/ʊ/) vs food/zoo (/uː/) 及 snow/yellow (/əʊ/) vs cow/down (/aʊ/) 完全正确。因此最早出错的是 step3，正确订正选 D。',
    pitfall_summary: '很多同学背熟了 bread 和 head 读 /e/，却漏掉了派生形容词 healthy /ˈhelθi/（健康 health + y）里的 ea 同样读短音 /e/，误将其归入 /iː/。',
    core_understanding: '派生词通常继承词根的重读元音：health /helθ/ 中 ea 读 /e/，加上形容词后缀 -y 变成 healthy /ˈhelθi/ 后，ea 依然保持短音 /e/ 不变。',
    extension_tip: '家长抽查：把 healthy 里的 ea 和 heavy（重的）里的 ea 放在一起比，读音一样吗？答案：一样！heavy /ˈhevi/ 中的 ea 也读短音 /e/。',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'step1, step2, step4 all phonetically accurate; step3 wrongly groups healthy /ˈhelθi/ (/e/) with tea/clean (/iː/) -> D',
    },
    verify: V,
  },

  // ==================== Topic 2: eng.articles-demonstratives (9 questions) ====================
  {
    id: 'q.eng.articles-demonstratives.1',
    topic_id: 'eng.articles-demonstratives',
    role: 'primary',
    question_type: 'choice',
    prompt: '在句子 "My uncle waited for half ______ hour under ______ old tree with ______ umbrella and ______ useful book." 的四处横线上依次填入恰当的不定冠词，完全正确的一项是？',
    options: [
      {
        key: 'A',
        label: 'an; an; an; a',
      },
      {
        key: 'B',
        label: 'a; an; an; an',
        misconception: '误按拼写首字母选冠词：第一空忽略了 hour 首字母 h 不发音（首音素为元音 /aʊ/，应用 an）；第四空误见元音字母 u 就填 an（useful 首音素为辅音 /j/，应用 a）。',
      },
      {
        key: 'C',
        label: 'an; an; a; an',
        misconception: '把两个以元音字母 u 开头的单词音素记反了：umbrella 首音素是短元音 /ʌ/ 必须填 an，而 useful 首音素是辅音 /j/ 必须填 a。',
      },
      {
        key: 'D',
        label: 'a; an; an; a',
        misconception: '后三空判断正确，但第一空受辅音字母 h 误导错填了 a——hour 的首字母 h 不发音，以双元音 /aʊ/ 开头，必须填 an（half an hour）。',
      },
    ],
    correct_option: 'A',
    solving_tip: '牢记“选 a 还是 an，捂住眼睛只用耳朵听第一个发音音素”：不发音的 h 看后面的元音音素，字母 u 开头必须先读出声判断是短元音 /ʌ/ 还是辅音 /j/！',
    explanation:
      '① 第一空 `hour`：hour /ˈaʊə(r)/ 首字母 h 不发音，第一个音素是双元音 /aʊ/，故填 `an`（half an hour 半小时）。\n② 第二空 `old tree`：old /əʊld/ 第一个音素是双元音 /əʊ/，故填 `an`。\n③ 第三空 `umbrella`：umbrella /ʌmˈbrelə/ 在闭音节中首字母 u 发短元音 /ʌ/（元音音素），故填 `an`。\n④ 第四空 `useful book`：useful /ˈjuːsfl/ 虽然以元音字母 u 开头，但第一个音素是半元音（辅音音素）/j/，故必须填 `a`。四空依次为 `an; an; an; a`，选 A。',
    pitfall_summary: '最常见的失分就是死背“见到 a/e/i/o/u 用 an，见到辅音字母用 a”的伪口诀，在 hour、umbrella、useful 面前把 a 和 an 填反。',
    core_understanding: '选 a 还是 an 只看后一个词的首音素：元音音素前用 an（读起来更顺口），辅音音素前用 a；评判标准永远是“发音首音素”而非书面首字母。',
    extension_tip: '变式拓展：把第四空的 useful book 换成 uniform（校服），前面该填 a 还是 an？答案：填 a（a uniform，首音素也是 /j/）！（初中还会遇到 honest /ˈɒnɪst/ 用 an、one-way /ˈwʌnweɪ/ 用 a，规则完全一样。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'hour /ˈaʊə/ -> an; old /əʊld/ -> an; umbrella /ʌm.../ -> an; useful /ˈjuːsfl/ -> a => "an; an; an; a" (A)',
    },
    verify: V,
  },
  {
    id: 'q.eng.articles-demonstratives.2',
    topic_id: 'eng.articles-demonstratives',
    role: 'confirm',
    question_type: 'choice',
    prompt: '下列四个句子中，冠词（`a` / `an` / `the` 或零冠词）的使用**完全正确**的一项是？',
    options: [
      {
        key: 'A',
        label: 'Tom usually has a breakfast at seven and then plays the basketball.',
        misconception: '连违两条零冠词规则：一日三餐（have breakfast）与球类运动（play basketball）前面绝不能加冠词 a 或 the。',
      },
      {
        key: 'B',
        label: 'Can your sister play violin, or can she play the chess?',
        misconception: '把乐器和棋类的冠词规则刚好用反了：西洋乐器 violin 前必须加 the（play the violin），而棋类 chess 前必须零冠词（play chess）。',
      },
      {
        key: 'C',
        label: 'Look at a sun in the sky! That is a my father’s favourite photo.',
        misconception: '世上独一无二的事物 sun 前必须用定冠词 the（the sun）；且 photo 前已有所有格 my father’s，绝不可再叠用冠词 a。',
      },
      {
        key: 'D',
        label: 'I bought an English book yesterday. The book teaches me how to play the erhu.',
      },
    ],
    correct_option: 'D',
    solving_tip: '抓住三组对比逐项排查：① 乐器加 the vs 球棋三餐零冠词；② 独一无二与上文重提加 the；③ 名词前已有 my / Lucy’s 时绝不叠用冠词。',
    explanation:
      '① 排除 A 项：三餐名词前零冠词（应为 has breakfast），球类名词前零冠词（应为 plays basketball）。\n② 排除 B 项：演奏乐器前必加 the（应为 play the violin），下棋前零冠词（应为 play chess）。\n③ 排除 C 项：太阳独一无二必加 the（应为 Look at the sun），已有所有格限定词不可叠加 a（应删去 my 前的 a）。\n④ 验证 D 项：首次泛指“一本英语书”且 English /ˈɪŋɡlɪʃ/ 首音素为元音 /ɪ/，用 `an English book`；后句再次提到这本已知的书用特指 `The book`；演奏中国民族乐器二胡（`play the erhu`）与课本中的弹琵琶（`play the pipa`）、弹钢琴（`play the piano`）规则一致，乐器前必加定冠词 `the`。完全正确，选 D！',
    pitfall_summary: '很多同学知道西洋乐器 play the piano / violin 要加 the，却误以为中国民族乐器“弹琵琶（play the pipa）”“拉二胡（play the erhu）”不加 the——记住无论是西洋乐器还是民族乐器，演奏乐器前一律加 the！',
    core_understanding: '定冠词 the 的核心使命是“确定特定目标或特定文化类别（如乐器类）”，而日常泛化的球棋活动、三餐及已有物主限定词的名词则排斥冠词叠加。',
    extension_tip: '家长追问：“弹吉他”和“踢足球”英语分别怎么说？答案：弹吉他是 play the guitar（乐器加 the），踢足球是 play football（球类零冠词）。',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'D correctly uses "an English book" (first mention, /ɪ/), "The book" (second mention), and "play the erhu" (musical instrument)',
    },
    verify: V,
  },
  {
    id: 'q.eng.articles-demonstratives.3',
    topic_id: 'eng.articles-demonstratives',
    role: 'practice',
    question_type: 'multi_choice',
    prompt: '【多选题】下列四个单数可数名词短语中，横线上应该填入不定冠词 **`a`**（而**不是** `an`）的有哪些？（每项若含两空则两空冠词相同）',
    options: [
      { key: 'A', label: '______ useful dictionary（一本有用的词典）' },
      { key: 'B', label: '______ uniform and ______ useful book（一套校服和一本有用的书）' },
      {
        key: 'C',
        label: '______ old man in ______ English club（一位在英语俱乐部里的老人）',
        misconception: 'old /əʊld/ 以元音音素 /əʊ/ 开头，English /ˈɪŋɡlɪʃ/ 以元音音素 /ɪ/ 开头，两空都必须填 an 而不是 a！',
      },
      { key: 'D', label: '______ university near ______ small lake（小湖旁的一所大学）' },
    ],
    correct_options: ['A', 'B', 'D'],
    misconception_hint: '不要被开头的元音字母 u 骗了！读出第一个音素：凡是开头读 /j/（如“优”）或普通辅音的，统统属于辅音音素，必须用 a！',
    solving_tip: '专治“伪元音字母开头词”：把每个横线后的首词轻读出来，只要发出的第一个音素是辅音（如 /j/、/s/），就果断归入不定冠词 a 阵营！',
    explanation:
      '① 核验 A 项：useful /ˈjuːsfl/ 虽然以元音字母 u 开头，但首音素是半元音（辅音音素）/j/，故填 `a useful dictionary`。\n② 核验 B 项：uniform /ˈjuːnɪfɔːm/ 与 useful /ˈjuːsfl/ 在开音节中首音素均为辅音 /j/，两空均填 `a`。\n③ 排除 C 项：old /əʊld/ 首音素是双元音 /əʊ/，English /ˈɪŋɡlɪʃ/ 首音素是单元音 /ɪ/，两空都必须填 `an`（an old man / an English club）。\n④ 核验 D 项：university /ˌjuːnɪˈvɜːsəti/ 首音素为辅音 /j/，small /smɔːl/ 首音素为辅音 /s/，两空均填 `a`。因此应填 a 的选项为 A、B、D。',
    pitfall_summary: 'useful、uniform、university 是小学高段最高频的“伪元音开头词”：学生看到元音字母 u 在词首就直接选出 an，却忘了它们的读音开头和 you 一样是辅音 /j/！',
    core_understanding: '英语音标中的 /j/ 和 /w/ 被称为“半元音”，在音节划分与冠词搭配上严格归属于**辅音音素**，这是打通自然拼读与冠词语法的关键桥梁。',
    extension_tip: '对比追问：a university 和 an umbrella 为什么一个用 a 一个用 an？答案：university /ˌjuːnɪˈvɜːsəti/ 首音素是辅音 /j/，umbrella /ʌmˈbrelə/ 首音素是元音 /ʌ/。（拓展：初中常见的 European /ˌjʊərəˈpiːən/ 首音素也是 /j/，同样用 a！）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'useful (/j/), uniform & useful (/j/), university (/j/) & small (/s/) all take "a"; old (/əʊ/) & English (/ɪ/) take "an"',
    },
    verify: V,
  },
  {
    id: 'q.eng.articles-demonstratives.4',
    topic_id: 'eng.articles-demonstratives',
    role: 'practice',
    question_type: 'fill_blank',
    prompt: '根据指示代词特殊疑问句的标准答语规则，在横线上填入**唯一恰当的人称代词**（1 个英文单词）：\n`—Mum, look over there! What are those near the river?`\n`—______ are white geese（鹅）.`',
    accepted_answers: ['They'],
    case_sensitive: false,
    placeholder: '请填写一个英文代词',
    misconception_hint: '回答 What are these / those? 时，课本的规范答法不照抄 These / Those，而是换用第三人称复数主格人称代词作答语主语！',
    solving_tip: '盯住问句主语指示代词 `those`（复数）：记住问答转换口诀“单数 this/that 答语换 it，复数 these/those 答语一律换 they”。',
    explanation:
      '① 识别问句结构：问句 `What are those near the river?` 使用了远指复数指示代词 `those` 询问“河边那些是什么”。\n② 套用指示代词答语的规范答法：为避免生硬重复指示词，课本规范是对 `this / that` 提问时答语主语换成单数人称代词 `it`；对 `these / those` 提问时答语主语换成复数人称代词 `they`（句首大写为 `They`）。（口语中也能听到 Those are...，但考试和课本规范答法用 They。）\n③ 核对主谓一致：`They` 搭配后文的系动词 `are` 与复数表语 `white geese` 完全匹配，故填 `They`。',
    pitfall_summary: '受中文“—那些是什么？—那些是白鹅”逐字直译影响，超半数小学生会脱口写出不符合课本规范答法的 `Those are white geese.`。',
    core_understanding: '指示代词（this/that/these/those）负责“第一次把听话人的目光引向目标”，一旦双方视线已经确定，规范的答句就切换为人称代词（it/they）承接指代。',
    extension_tip: '变式追问：如果问句改成单数“What is that near the river?”，答句“______ is a white goose.”该填什么？答案：填 It！',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'standard answer to "What are those/these?" replaces demonstrative with plural personal pronoun "They"',
    },
    verify: V,
  },
  {
    id: 'q.eng.articles-demonstratives.5',
    topic_id: 'eng.articles-demonstratives',
    role: 'practice',
    question_type: 'true_false',
    prompt: '【病句辨析】判断下面这组对话的冠词与代词用法是否完全正确：\n`—Is that an useful dictionary on your desk?`\n`—Yes, that is.`',
    correct_boolean: false,
    misconception_hint: '仔细检查两处细节：① useful 的第一个音素是元音还是 /j/？② Is that...? 的肯定简略回答能说 Yes, that is. 吗？',
    solving_tip: '遇到含指示代词的一般疑问句辨析题，左手查名词前的冠词音素，右手查答句里的主语有没有换成 it / they！',
    explanation:
      '① 找出问句中的冠词错误：`useful` /ˈjuːsfl/ 虽然以元音字母 u 开头，但首音素是辅音性质的半元音 /j/，单数可数名词短语“一本有用的词典”必须说 `a useful dictionary`，不能用 `an`。\n② 找出答句中的代词错误：对一般疑问句 `Is this / that...?` 作简略回答时，主语必须用人称代词 `it` 替换 `this / that`，正确答语只能是 `Yes, it is.`（或 `No, it isn’t.`），严禁答 `Yes, that is.`。\n③ 综合结论：短短一问一答连犯两处典型语法错误，因此判断为错误（false）。',
    pitfall_summary: '很多同学只顾检查其中一处错误——要么改对了 `a useful dictionary` 却漏看了 `Yes, that is.`，要么只改了 `it` 却没听出 useful 首音素是 /j/。',
    core_understanding: '“a useful...（音素判冠词）”与“Is this/that...? → Yes, it is.（指示代词转人称代词）”是小学毕业考与七年级衔接卷最爱捆绑设陷阱的双子考点。',
    extension_tip: '订正练习：把整组对话改成完全正确的句子怎么说？答案：—Is that a useful dictionary on your desk? —Yes, it is.',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'two errors: "an useful" should be "a useful" (/j/), and "Yes, that is" must be "Yes, it is" -> false',
    },
    verify: V,
  },
  {
    id: 'q.eng.articles-demonstratives.6',
    topic_id: 'eng.articles-demonstratives',
    role: 'practice',
    question_type: 'true_false',
    prompt: '【病句辨析】判断下列句子的指示代词与冠词用法是否完全正确：\n`"These children often play chess before dinner, and then they listen to Grandpa play the erhu under the moon."`',
    correct_boolean: true,
    misconception_hint: '逐处核对 5 个考点：These + children（单复数？）、play chess（棋类？）、before dinner（三餐？）、play the erhu（乐器？）、under the moon（独一无二天体？）。',
    solving_tip: '把长句拆成五个短语切片逐一体检：指示代词单复数配对 → 棋类冠词 → 三餐冠词 → 民族乐器冠词 → 独一无二天体冠词。',
    explanation:
      '① 核验 `These children`：children 是 child 的不规则复数，搭配近指复数指示代词 `These`（且没有多余叠用冠词），完全正确。\n② 核验 `play chess` 与 `before dinner`：棋类运动（chess）与一日三餐（dinner）前均严格执行零冠词规则，不加任何冠词，完全正确。\n③ 核验 `play the erhu` 与 `under the moon`：演奏民族乐器（erhu 二胡）前必须加定冠词 `the`；月亮（moon）属于世上独一无二的天体，前面必须加定冠词 `the`。\n④ 五处考点全部无懈可击，故判断为正确（true）。',
    pitfall_summary: '易错在两头：一是没认出 children 是复数而怀疑 These 用错；二是误以为中文拼音民族乐器 erhu 前不加 the 而错判原句有病。',
    core_understanding: '同一个句子里往往交替出现“零冠词（球棋三餐）”与“定冠词 the（乐器、独一无二事物）”，养成按语义类别检索冠词的习惯就能百发百中。',
    extension_tip: '变式追问：如果把句中的 `These children` 改成指代“那一个孩子”，应该写成什么？答案：写成 `That child`（远指单数配单数名词 child）。',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'These+children (plural), play chess (zero), before dinner (zero), play the erhu (instrument), the moon (unique) -> all correct (true)',
    },
    verify: V,
  },
  {
    id: 'q.eng.articles-demonstratives.7',
    topic_id: 'eng.articles-demonstratives',
    role: 'practice',
    question_type: 'step_order',
    prompt: '请将下列四个打乱的英文词块按正确的语法结构排成一句通顺完整的话（注意单数指示代词、乐器冠词与时间音素冠词的衔接）：',
    items: [
      { id: 's1', label: 'the violin for' },
      { id: 's2', label: 'That clever girl' },
      { id: 's3', label: 'an hour every evening.' },
      { id: 's4', label: 'likes playing' },
    ],
    correct_order: ['s2', 's4', 's1', 's3'],
    misconception_hint: '先找首字母大写的单数主语（That clever girl），接着找三单谓语动词（likes playing），再接“乐器宾语 + 介词 for”，最后接“一小时 + 句号”！',
    solving_tip: '连词成句先抓“首尾锚点”（大写开头作主语、句号结尾作时间状语），再用动词搭配 `play the violin` 和介词搭配 `for an hour` 锁死中间两块！',
    explanation:
      '① 确定句首主语：s2 `That clever girl` 首字母大写，远指单数指示代词 `That` 直接修饰单数名词短语 `clever girl`（注意已有 That，故 clever 前不再叠用 a），排在第 1 位。\n② 衔接谓语动词：主语是第三人称单数，后接三单谓语与动名词 s4 `likes playing`，排在第 2 位。\n③ 衔接乐器宾语：演奏西洋乐器小提琴必加定冠词 the，构成 `playing the violin`，且 s1 末尾的介词 `for` 引出持续时长，排在第 3 位。\n④ 衔接时长状语收尾：`for` 后接 `an hour`（hour 的 h 不发音，用 an）及频率状语 `every evening.` 带句号收尾（s3），排在第 4 位。完整句为：`That clever girl likes playing the violin for an hour every evening.`（s2 → s4 → s1 → s3）。',
    pitfall_summary: '观察主语 `That clever girl`：单独说“一个聪明的女孩”是 `a clever girl`，但一旦前面换上了指示代词 `That`，就绝不能写成 `That a clever girl`！',
    core_understanding: '英语名词短语最前端的“中央限定词槽位”只有一个名额：冠词（a/an/the）、指示代词（this/that/these/those）、物主代词（my/Lucy’s）彼此互斥，只能三选一。',
    extension_tip: '改写追问：如果把主语 `That clever girl` 改成复数“那些聪明的女孩们”，主语和动词 likes 该怎么变？答案：改成 `Those clever girls like...`！',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'unique grammatical sentence: "That clever girl (s2) likes playing (s4) the violin for (s1) an hour every evening. (s3)"',
    },
    verify: V,
  },
  {
    id: 'q.eng.articles-demonstratives.8',
    topic_id: 'eng.articles-demonstratives',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '请为左侧四个英语句子的横线处，从右侧配对**唯一正确的冠词或零冠词选项**（右侧含 1 个干扰项）：',
    left_items: [
      { id: 'L1', label: 'My cousin is ______ university student in Shanghai.' },
      { id: 'L2', label: 'Please wait for me! I only need half ______ hour.' },
      { id: 'L3', label: 'Grandpa can play ______ erhu wonderfully at the party.' },
      { id: 'L4', label: 'Our classmates often play ______ basketball after lunch.' },
    ],
    right_options: [
      { id: 'R1', label: '定冠词 the' },
      { id: 'R2', label: '复数指示代词 these' },
      { id: 'R3', label: '不定冠词 a' },
      { id: 'R4', label: '不定冠词 an' },
      { id: 'R5', label: '零冠词（不填任何冠词 /）' },
    ],
    correct_pairs: [
      { left_id: 'L1', right_id: 'R3' },
      { left_id: 'L2', right_id: 'R4' },
      { left_id: 'L3', right_id: 'R1' },
      { left_id: 'L4', right_id: 'R5' },
    ],
    misconception_hint: '重点分辨 L1 与 L2：university 开头读辅音 /j/，hour 开头 h 不发音读元音 /aʊ/；L3 乐器与 L4 球类遵循“乐器加 the、球类零冠词”！',
    solving_tip: '先做对比最鲜明的“文体组合”（L3 乐器 erhu vs L4 球类 basketball），再用“听首音素法”拆解“单数泛指组合”（L1 university vs L2 hour）。',
    explanation:
      '① 配对 L1：表示“一名大学生”（a university student），紧挨冠词的 `university` /ˌjuːnɪˈvɜːsəti/ 首音素是半元音（辅音音素）/j/，必须用不定冠词 `a`，故 L1 配 R3。\n② 配对 L2：表示“半小时”，`hour` /ˈaʊə(r)/ 首字母 h 不发音，首音素是双元音 /aʊ/，必须用不定冠词 `an`（half an hour），故 L2 配 R4。\n③ 配对 L3：`erhu`（二胡）属于乐器名词，演奏中西乐器前一律必加定冠词 `the`（play the erhu），故 L3 配 R1。\n④ 配对 L4：`basketball` 属于球类运动名词，球类运动前严格执行零冠词规则（play basketball），故 L4 配 R5（R2 复数指示代词 these 无法修饰上述单数或球类搭配，为干扰项）。',
    pitfall_summary: '最容易把 L1 和 L2 配反：看到 university 的 u 就配 an，看到 hour 的 h 就配 a——时刻提醒自己“冠词只认耳中音，不认纸上字”。',
    core_understanding: '这四道配对浓缩了冠词考点的四大支柱：辅音音素泛指用 a、元音音素泛指用 an、乐器特指类别用 the、球棋三餐抽象活动用零冠词。',
    extension_tip: '拓展追问：如果把 L1 的空格后面换成 old university（一所历史悠久的大学：______ old university），该配 a 还是 an？答案：改配 an！因为紧挨冠词的词变成了 old /əʊld/（元音音素开头）！',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'L1 university (/j/) -> R3 (a); L2 hour (/aʊ/) -> R4 (an); L3 erhu -> R1 (the); L4 basketball -> R5 (zero); R2 distractor; scrambled',
    },
    verify: V,
  },
  {
    id: 'q.eng.articles-demonstratives.9',
    topic_id: 'eng.articles-demonstratives',
    role: 'practice',
    question_type: 'error_spot',
    prompt: '小美在做“冠词与指示代词四步闯关造句”时，其中有一步踩中了高频语法易错点。请找出**最早出错的一步**，并选出唯一正确的订正写法：',
    steps: [
      {
        id: 'step1',
        label: '第一步（近处单数问答）：—Is this an umbrella? —Yes, it is.',
      },
      {
        id: 'step2',
        label: '第二步（所有格与天体特指）：Look at the sun! Lucy’s uncle is an old doctor.',
      },
      {
        id: 'step3',
        label: '第三步（远处复数问答）：—What are those under the chair? —Those are my new shoes.',
      },
      {
        id: 'step4',
        label: '第四步（乐器与三餐球类）：After lunch, Lucy plays the piano and her brother plays football.',
      },
    ],
    error_step_id: 'step3',
    correction_options: [
      {
        key: 'A',
        label: '第三步订正：—What are those under the chair? —They are a my new shoes.',
        misconception: '虽然把答句主语改成了 They，但 shoes 是复数名词且前面已有物主代词 my，绝不能叠用不定冠词 a。',
      },
      {
        key: 'B',
        label: '第三步订正：—What is those under the chair? —It is my new shoe.',
        misconception: 'those 是复数指示代词，不能与单数系动词 is 搭配；若提问远处单数物品应改为 What is that?。',
      },
      {
        key: 'C',
        label: '第三步订正：—What are those under the chair? —They are my new shoes.',
      },
      {
        key: 'D',
        label: '第三步订正：—What are these under the chair? —These are my new shoes.',
        misconception: '即使把远指 those 换成近指 these，回答 What are these? 时课本的规范答法同样是 They are...，而不是照抄 These are...。',
      },
    ],
    correct_option: 'C',
    misconception_hint: '重点检查两组问答（第一步和第三步）的答句主语：第一步用 it 回答了 Is this...?，那第三步回答 What are those? 能照抄 Those 吗？',
    solving_tip: '按步扫描“冠词音素、所有格互斥、指示代词答语替换、乐器球类对比”四大检查点，尤其盯紧问答句的答语第一个词！',
    explanation:
      '① 核验第一步：`umbrella` 首音素为 /ʌ/（元音音素），用 `an umbrella` 正确；`Is this...?` 肯定答语用 `Yes, it is.` 替换 `this`，完全正确。\n② 核验第二步：独一无二的太阳用 `the sun`；名词前已有所有格 `Lucy’s` 不再加冠词；`old` 首音素为 /əʊ/ 用 `an old doctor`，完全正确。\n③ 找出第三步错误：问句 `What are those under the chair?` 没问题，但答句写成了 `Those are my new shoes.`——没有按课本的规范答法“对 these / those 提问时答语换用人称代词 `They are...`”来写（口语中偶尔也能听到 Those are...，但本题考查的是规范答法）！\n④ 核验第四步：`After lunch`（三餐零冠词）、`plays the piano`（乐器加 the）、`plays football`（球类零冠词）全部正确。故最早出错的是 step3，正确订正为 C。',
    pitfall_summary: '写答句时顺手照搬问句主语（问 What’s this? 答 This is...；问 What are those? 答 Those are...），不符合课本的规范答法，是小学四年级到初中入门最高发的习惯性失分点。',
    core_understanding: '英语问答讲究“指代递进”：问句用指示代词（this/that/these/those）指向空间目标，答句用人称代词（it/they）回指该目标，同时在名词前坚守“my 与冠词不共存”原则。',
    extension_tip: '综合追问：把第三步改成一般疑问句“—Are those your new shoes?”，否定回答该怎么说？答案：—No, they aren’t.（同样必须用 they，不能用 those）！',
    math_check: {
      kind: 'rule_verified',
      rule_note: 'step1, step2, step4 valid; step3 answers "What are those...?" with "Those are..." instead of textbook-standard "They are..." -> fix C',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'english-prim-phonics-art-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
