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
        "cat 和 cake 都有 a，为什么读起来不一样？读单词时，除了看元音字母，还要看它前后有哪些字母。cat 里的 a 读短音 /æ/，cake 末尾的 e 不发音，a 读 /eɪ/。有些字母还会合起来发一个音，比如 book 里的 oo。",
      core_rules: [
        '重读开音节里的元音字母常读字母本身的音，如 cake、he、bike、home、cute。重读闭音节以辅音收尾，元音常读短音，如 cat、bed、big、box、bus。',
        'th 在 three、thin、maths 里读 /θ/，在 this、that、mother 里读 /ð/。wh 在 who、whose 里读 /h/，在 what、where、when 里读 /w/。',
        'oo 有长短两种常见读音。good、foot、look、book、cook 里读短音 /ʊ/，food、room、zoo、school 里常读长音 /uː/。',
        '同样是 ea，tea、clean 里读 /iː/，head、bread、weather、healthy 里读 /e/。ow 在 snow、window、yellow 里读 /əʊ/，在 cow、flower、down 里读 /aʊ/。',
      ],
      steps: [
        '第一步：看清要比的是一个字母，还是像 th、oo 这样的一组字母。',
        '第二步：找一找词尾有没有不发音的 e。把 cake 和 cat 对着读，听听 a 的区别。',
        '第三步：遇到字母组合，想一个读音熟悉的词来比，比如用 book 和 food 来比 oo。',
        '第四步：读出各词中要比的音，再看题目要找相同的还是不同的。',
      ],
      pitfall:
        '不要看见同样的字母就以为读音相同，比如 bread 和 tea。也别看见词尾有 e 就把元音读成字母本身的音，have 的 a 读 /æ/，come 的 o 读 /ʌ/。',
      parent_tip:
        "让孩子把手轻放在喉咙上，单独读 thin 和 mother 里的 th，再读 book 和 food。能听出 book 的 oo 短、food 的 oo 长，并感觉到 mother 的 th 会让喉咙振动，就分清了。",
      worked_example: {
        problem:
          '找出每组单词中画线部分读音与其他三个不同的一项：① A. name  B. cake  C. bag  D. face 　② A. look  B. good  C. book  D. zoo 　③ A. what  B. who  C. where  D. when',
        walkthrough: [
          '第一步：读第一组的 a。name、cake、face 末尾的 e 都不发音，a 读 /eɪ/。bag 里的 a 读 /æ/，选 C。',
          '第二步：读第二组的 oo。look、good、book 里都读短音 /ʊ/，zoo 里读长音 /uː/，选 D。',
          '第三步：读第三组的 wh。what、where、when 里读 /w/，who 里读 /h/，选 B。',
        ],
        answer: '① C　② D　③ B',
      },
      mistake_contrast: {
        wrong: 'bread、clean、tea 都有 ea，所以 ea 读音一样。',
        correct: 'clean 和 tea 里的 ea 读长音 /iː/，bread 里的 ea 读短音 /e/。',
        analysis:
          '字母相同不一定读音相同。把 bread 和 head 放在一起读，再把 clean 和 tea 放在一起读，就能听出两组 ea 的不同。',
      },
      quick_checks: [
        {
          question: 'cute、use 里的 u 和 bus、duck 里的 u 为什么读得不一样？',
          answer:
            'cute、use 末尾的 e 不发音，u 读 /juː/。bus、duck 是重读闭音节，u 读短音 /ʌ/。',
        },
        {
          question: 'what、where、when、who、whose 里，哪两个词开头读 /h/？',
          answer:
            'who 和 whose。这五个词里，只有它们的 wh 后面紧跟着 o，其余三个读 /w/。',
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
        "想说“一把伞”，英语说 an umbrella；想说“一套校服”，却说 a uniform。两个词都以 u 开头，但第一个音不同。再提到刚才那把伞，就可以说 the umbrella。指给别人看时，还要分清是近处还是远处，是一个还是好几个。",
      core_rules: [
        '说“一个”时，听后面那个词的第一个音。元音开头用 an，如 an hour；辅音开头用 a，如 a useful book。',
        '说双方都知道的事物，或说太阳、月亮等，常用 the。序数词、最高级和表示演奏的乐器名前也常用 the，如 play the piano。',
        '日常说吃三餐、打球、下棋或学某门学科，一般不加冠词。名词前已有 my、this 或 Lucy’s，也不用再加冠词。',
        '近处一个用 this，多个用 these。远处一个用 that，多个用 those。按课本的答法，指一件东西用 it 回答，指多件用 they。',
      ],
      steps: [
        '第一步：看名词能不能数，是一个还是多个。已有 my、this 等词时，不再加冠词。',
        '第二步：想想是不是刚提到的东西，再看看有没有 play the violin 或 play chess 这样的搭配。',
        '第三步：要说“一个”时，读紧跟在空后的那个词，听第一个音选 a 或 an。',
        '第四步：检查问句和答句。this、that 配 is，回答用 it；these、those 配 are，回答用 they。',
      ],
      pitfall:
        '别只看第一个字母。hour 的 h 不发音，要说 an hour；uniform 以辅音 /j/ 开头，要说 a uniform。打篮球说 play basketball，弹钢琴才说 play the piano。',
      parent_tip:
        "请孩子说“一套校服”和“一个小时”，再问为什么选的词不同。能说出 a uniform、an hour，并解释“听第一个音，不是看第一个字母”，就掌握了。",
      worked_example: {
        problem:
          '用 a、an、the、“/”（表示零冠词）或恰当代词填空：① There is ______ university near our home, and my elder sister reads ______ useful storybook for ______ hour every night. ② After ______ breakfast, Leo plays ______ violin, while his dad plays ______ chess. ③ —What are these in the box? —______ are strawberries.',
        walkthrough: [
          '第一步：university 和 useful 都以辅音 /j/ 开头，前面都填 a。hour 的 h 不发音，以元音 /aʊ/ 开头，填 an。',
          '第二步：吃早饭和下棋不用冠词，第一空和第三空写 /。拉小提琴说 play the violin，中间填 the。',
          '第三步：问的是盒子里这些东西是什么。these 指多个，答句用 They 开头。',
        ],
        answer: '① a；a；an　② /；the；/　③ They',
      },
      mistake_contrast: {
        wrong: 'This is a my new uniform. My brother plays the basketball for a hour every afternoon.',
        correct: 'This is my new uniform. My brother plays basketball for an hour every afternoon.',
        analysis:
          'my 已经说明校服是谁的，前面不要再加 a。打篮球不用 the。hour 的 h 不发音，所以要把 a hour 改成 an hour。',
      },
      quick_checks: [
        {
          question: 'umbrella 和 uniform 都以 u 开头，为什么前面用的冠词不同？',
          answer:
            'umbrella 开头是元音 /ʌ/，用 an。uniform 开头是辅音 /j/，用 a。',
        },
        {
          question: '别人问“Is that your violin?”和“What are those?”，回答时分别用哪个代词？',
          answer:
            'that 指一个，用 it。those 指多个，用 they。',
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
        misconception: '只看见两个 a，没注意到 cake 末尾的 e。',
      },
      {
        key: 'B',
        label: 'sh[e] — b[e]d',
        misconception: '以为 e 都读 /iː/，其实 bed 里的 e 读 /e/。',
      },
      {
        key: 'C',
        label: 'h[o]me — n[o]se',
      },
      {
        key: 'D',
        label: 'b[i]ke — p[i]g',
        misconception: '以为 i 都像 bike 里那样读 /aɪ/，但 pig 里读 /ɪ/。',
      },
    ],
    correct_option: 'C',
    solving_tip: '先看看词尾，再读一读方括号里的字母。',
    explanation:
      '①A 的 cake 末尾有不发音的 e，a 读 /eɪ/。cat 的 a 读短音 /æ/。\n②B 的 she 以 e 结尾，e 读 /iː/。bed 的 e 后有 d，读 /e/。\n③C 的 home 和 nose 都以“o + 辅音字母 + 不发音的 e”结尾，o 都读 /əʊ/。\n④D 的 bike 和 pig 里的 i 分别读 /aɪ/ 和 /ɪ/。只有 C 读音相同，选 C。',
    pitfall_summary: '两个词都有 a，读音却不一定相同。试着把 cake 和 cat 连着读一遍。',
    core_understanding: '在重读开音节里，元音字母常读字母本身的音。在重读闭音节里，元音字母常读短音。',
    extension_tip: 'box 和 dog 里的 o 读音一样吗？（答：一样，都读短音 /ɒ/。）',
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
        misconception: '可能把 th 后面的 r 也算进去了。three 的 th 和 thin 的一样。',
      },
      {
        key: 'B',
        label: 'mother（妈妈）',
      },
      {
        key: 'C',
        label: 'thin（瘦的）',
        misconception: 'thin 和 this 很像，但 thin 的 th 和 three 的一样。',
      },
      {
        key: 'D',
        label: 'maths（数学）',
        misconception: 'maths 的 th 不在词头，但仍和 thin 一样读 /θ/。',
      },
    ],
    correct_option: 'B',
    solving_tip: '把手轻放在喉咙上，单独读每个词里的 th，感觉一下喉咙有没有振动。',
    explanation:
      '①A 的 three、C 的 thin 和 D 的 maths 里，th 都读 /θ/。只读这个音时，喉咙不振动。\n②B 的 mother 里，th 读 /ð/。只读这个音时，喉咙会振动。\n③只有 mother 的 th 不同，选 B。',
    pitfall_summary: '读整个词时，元音也会让喉咙振动。要单独比较 th 的音。',
    core_understanding: 'th 可以读清辅音 /θ/，也可以读浊辅音 /ð/。读浊辅音时声带会振动。',
    extension_tip: 'this 和 thin 开头的 th 一样吗？（答：不一样，this 读 /ð/，thin 读 /θ/。）',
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
        misconception: '看到 oo 就想到了 book，没听出 school 的 oo 读得更长。',
      },
      { key: 'C', label: 'f[oo]t（脚）' },
      { key: 'D', label: 'c[oo]k（做饭；厨师）' },
    ],
    correct_options: ['A', 'C', 'D'],
    misconception_hint: '把 good、foot、look、book、cook 连起来读，再读 school，听听有什么不同。',
    solving_tip: '先读 book，再找出 oo 和它读音一样的词。',
    explanation:
      '①oo 常读短音 /ʊ/ 或长音 /uː/。这次要找短音。\n②A 的 book、C 的 foot 和 D 的 cook 里的 oo 都读 /ʊ/，和 good、look 一样。\n③B 的 school 里的 oo 和 food、zoo 里的一样，读 /uː/。所以选 A、C、D。',
    pitfall_summary: 'food 和 foot 只差最后一个字母，但 food 的 oo 长，foot 的 oo 短。',
    core_understanding: '同样是 oo，有的词读短音，有的词读长音。可以把读音相同的词放在一起记。',
    extension_tip: 'good 和 food 里的 oo 一样吗？（答：不一样，good 读 /ʊ/，food 读 /uː/。）',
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
    misconception_hint: '想想“雪”和“奶牛”用英语怎么说。flower 的 ow 更像哪一个？',
    solving_tip: '把 snow、window、flower 读一遍，只听 ow 的声音。',
    explanation:
      '①snow 和 window 里的 ow 都读 /əʊ/，和 home 里的 o 一样。\n②flower 里的 ow 读 /aʊ/，和 cow、down 里的一样。\n③前两个词读音相同，第三个不同，所以题目的说法不对。',
    pitfall_summary: '看到三个 ow 就以为读音一样。把 flower 和 cow 放在一起读，就能听出区别。',
    core_understanding: 'ow 有两种常见读音，如 snow 里的 /əʊ/ 和 cow 里的 /aʊ/。',
    extension_tip: '把 flower 换成 yellow 呢？（答：三个词的 ow 就都读 /əʊ/ 了。）',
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
    misconception_hint: '哪个词的 u 后面有一个辅音字母和一个不发音的 e？',
    solving_tip: '先读一读箭头两边的单词，听听元音怎么变。',
    explanation:
      '①cat、big、dog 里的元音都读短音。换成 cake、bike、nose，元音就读字母本身的音了。\n②bus 和 duck 里的 u 都读短音 /ʌ/，不能放在箭头右边。\n③use 末尾的 e 不发音，u 读 /juː/，和 cute 里的一样。填 use。',
    pitfall_summary: 'duck 换了开头和结尾，但 u 和 bus 里的读音一样。要换的是元音的读音。',
    core_understanding: '在 use、cute 这样的重读开音节里，u 读字母本身的音 /juː/。',
    extension_tip: '“一本有用的书”用 a 还是 an？（答：用 a，写作 a useful book。useful 开头的 /j/ 是辅音。）',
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
    misconception_hint: '试着说 Who are you? 和 What is this? 两句话的第一个音一样吗？',
    solving_tip: '读一读这五个问词，听开头像 hi 还是像 we。',
    explanation:
      '①who 和 whose 里的 w 不发音，wh 读 /h/，开头和 hi 一样。\n②what、where 和 when 里的 h 不发音，wh 读 /w/，开头和 we 一样。\n③两组都说对了，所以题目的说法正确。',
    pitfall_summary: '五个词都以 wh 开头，但不能都读 /w/。注意 who 和 whose 里的 o。',
    core_understanding: '在这五个问词中，wh 后紧跟 o 时读 /h/，其余三个读 /w/。',
    extension_tip: 'white 和 whose 开头的音一样吗？（答：不一样，white 以 /w/ 开头，whose 以 /h/ 开头。）',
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
    misconception_hint: '先找读 /eɪ/ 的 a 和读 /iː/ 的 e，再比较 duck 和 cow。',
    solving_tip: '先读每张卡片上的词，再按给出的四个音排队。',
    explanation:
      '①name 末尾的 e 不发音，a 读 /eɪ/，先放 s2。\n②he 末尾的 e 读 /iː/，第二张是 s4。\n③duck 里的 u 读短音 /ʌ/，第三张是 s3。\n④cow 里的 ow 和 flower 里的一样读 /aʊ/，最后放 s1。顺序是 s2 → s4 → s3 → s1。',
    pitfall_summary: '看到 he 末尾的 e 可能以为它不发音。但 he 只有这一个元音字母，e 读 /iː/。',
    core_understanding: '排读音时，要听题目指定的字母或字母组合，不是按字母表排序。',
    extension_tip: '第二个音改成 /e/，he 要换成 pen 还是 she？（答：换成 pen。she 的 e 还是读 /iː/。）',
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
    misconception_hint: '读 this 的 th 时喉咙会振动，读 thin 的 th 时不会。哪一个和 mother 一样？',
    solving_tip: '先找出两组 ea，听哪组和 bed 里的 e 一样。',
    explanation:
      '①L1 的 bread、head、weather 里的 ea 都读 /e/，配 R3。\n②L2 的 tea、clean 和动词原形 read 里的 ea 都读 /iː/，配 R1。\n③L3 的 this、that、mother 里的 th 都读 /ð/，配 R5。R4 的 /θ/ 是 thin 里的音。\n④L4 的 bike、five、kite 末尾都有不发音的 e，i 都读 /aɪ/，配 R2。',
    pitfall_summary: '看到 ea 就想选 /iː/，容易把 bread 和 tea 放错组。先把两词读一遍。',
    core_understanding: '同一组字母可以有不同读音。先记住一个熟词，再用它来比较别的词。',
    extension_tip: 'read 的原形和过去式读音相同吗？（答：不同。原形读 /riːd/，过去式读 /red/。）',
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
        misconception: '只记得 healthy 读短音，就把 tea 和 clean 也改成了短音。',
      },
      {
        key: 'B',
        label: '第三步订正：tea 和 healthy 中的 ea 发长音 /iː/，只有 clean 中的 ea 发短音 /e/。',
        misconception: '把 clean 和 healthy 记反了。clean 里的 ea 和 tea 里的一样。',
      },
      {
        key: 'C',
        label: '第三步订正：tea、clean、healthy 中的 ea 都发双元音 /eɪ/（与 cake 同音）。',
        misconception: '想到了 great 里的 /eɪ/，但这里没有一个 ea 读这个音。',
      },
      {
        key: 'D',
        label: '第三步订正：tea、clean 中的 ea 发长音 /iː/，但 healthy（健康的）与 bread、head、weather 一样，画线 ea 发短音 /e/。',
      },
    ],
    correct_option: 'D',
    misconception_hint: '把 healthy 和 head、bread、weather 放在一起读一遍。',
    solving_tip: '从第一步开始，把每一组词读出来，找最先分错组的词。',
    explanation:
      '①前两步分得对。cake、home、bike、cute 的元音读字母本身的音，cat、box、big、bus 的元音读短音。\n②第三步里，tea、clean 的 ea 读 /iː/，healthy 的 ea 却和 bread 一样读 /e/。\n③A 把三个都读成短音，B 把 clean 和 healthy 的读音弄反了。C 的 /eɪ/ 是 great 里 ea 的音，这三个词都不这样读。\n④第四步里 good 和 food、snow 和 cow 的读音也分对了。最先错的是第三步，选 D。',
    pitfall_summary: '看到 tea 和 clean 读音相同，就以为 healthy 也一样。可以用 head 帮忙记 healthy。',
    core_understanding: '判断一组词是不是同音，要把每个词都读一读。',
    extension_tip: 'healthy 和 heavy 里的 ea 一样吗？（答：一样，都读 /e/。）',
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
        misconception: '按字母选了 a hour 和 an useful book，没听开头的音。',
      },
      {
        key: 'C',
        label: 'an; an; a; an',
        misconception: '以为两个 u 的读音一样。umbrella 以 /ʌ/ 开头，useful 以 /j/ 开头。',
      },
      {
        key: 'D',
        label: 'a; an; an; a',
        misconception: '看到 h 就选 a，没注意 hour 的 h 不发音。',
      },
    ],
    correct_option: 'A',
    solving_tip: '把每个空后面的第一个词读出声，听开头是元音还是辅音。',
    explanation:
      '①hour 的 h 不发音，第一个音是元音 /aʊ/。半小时说 half an hour，所以第一空填 a 的 B、D 都不对。\n②old 的第一个音是元音 /əʊ/，要说 an old tree。\n③umbrella 以元音 /ʌ/ 开头，要说 an umbrella。C 在这里用了 a。\n④useful 虽然以 u 开头，第一个音却是辅音 /j/，要说 a useful book。四空依次是 an、an、an、a，选 A。',
    pitfall_summary: '只看第一个字母，容易把 hour 和 useful 前的冠词选反。先读出第一个音。',
    core_understanding: '表示“一个”时，后一个词以元音开头用 an，以辅音开头用 a。',
    extension_tip: '“一套校服”怎么说？（答：a uniform。uniform 的第一个音也是 /j/。）',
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
        misconception: '把早餐当成“一份早餐”，又给篮球加了 the。这里说日常吃饭和运动，都不用冠词。',
      },
      {
        key: 'B',
        label: 'Can your sister play violin, or can she play the chess?',
        misconception: '把拉小提琴和下棋的说法弄反了，只有 violin 前要加 the。',
      },
      {
        key: 'C',
        label: 'Look at a sun in the sky! That is a my father’s favourite photo.',
        misconception: '把太阳说成了某一个太阳，还在 my father’s 前多加了 a。',
      },
      {
        key: 'D',
        label: 'I bought an English book yesterday. The book teaches me how to play the erhu.',
      },
    ],
    correct_option: 'D',
    solving_tip: '先找吃饭、运动和演奏乐器的说法，再看说的是不是前面提过的东西。',
    explanation:
      '①A 说吃早餐和打篮球，都不加冠词。应该是 has breakfast 和 plays basketball。\n②B 把乐器和棋类弄反了。应该说 play the violin 和 play chess。\n③C 说的是天上的太阳，要用 the sun。照片前已有 my father’s，不能再加 a。\n④D 第一次说“一本英语书”，用 an English book。再说这本书用 The book，拉二胡说 play the erhu，所以选 D。',
    pitfall_summary: 'play 后面不总加 the。先想想说的是演奏乐器还是参加运动。',
    core_understanding: '第一次说某一本书，用 a 或 an。再说这本书时，双方都知道是哪本，就用 the。',
    extension_tip: '“弹吉他”和“踢足球”怎么说？（答：play the guitar 和 play football。）',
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
        misconception: '只看见 man 和 club 以辅音开头，没看见空后紧跟的是 old 和 English。',
      },
      { key: 'D', label: '______ university near ______ small lake（小湖旁的一所大学）' },
    ],
    correct_options: ['A', 'B', 'D'],
    misconception_hint: '先把空后的词圈出来，不要跳过形容词。',
    solving_tip: '有的选项有两个空，两个空都要试着读一遍。',
    explanation:
      '①A 的 useful 以辅音 /j/ 开头，说 a useful dictionary。\n②B 的 uniform 和 useful 都以 /j/ 开头，两处都用 a。\n③C 的 old 和 English 分别以元音 /əʊ/ 和 /ɪ/ 开头，两处都用 an。\n④D 的 university 以 /j/ 开头，small 以 /s/ 开头，都是辅音。两处都用 a，所以选 A、B、D。',
    pitfall_summary: '看到 u 就填 an，容易漏掉三项。读读 useful、uniform、university，它们都以 /j/ 开头。',
    core_understanding: '选 a 还是 an，要听紧跟在空后面的词的第一个音。',
    extension_tip: '为什么说 an umbrella，却说 a university？（答：umbrella 以元音 /ʌ/ 开头，university 以辅音 /j/ 开头。）',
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
    misconception_hint: 'geese 是 goose 的复数。答句该用 It 还是 They？',
    solving_tip: '先看问的是一个还是好几个，再看空后是 is 还是 are。',
    explanation:
      '①What are those near the river? 问的是“河边那些是什么”。\n②those 指好几个，按课本的答法用 they 代替。口语中也能听到 “Those are...”。\n③后面的 are 和 white geese（白鹅）也说明不止一只。句首要大写，填 They。',
    pitfall_summary: '容易照着问句抄 Those。这题要用人称代词，复数用 They。',
    core_understanding: '回答这类问题时，this、that 指一个，用 it；these、those 指多个，用 they。',
    extension_tip: '改问 What is that near the river? 怎么答？（答：It is a white goose.）',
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
    misconception_hint: '读一读 a useful book。再想想 Is this...? 的简短回答用哪个代词。',
    solving_tip: '先读 useful 的第一个音，再看简短回答里的主语。',
    explanation:
      '①useful 的第一个音是辅音 /j/，不能说 an useful dictionary，要说 a useful dictionary。\n②问 Is that...? 时，简短的肯定回答是 “Yes, it is.”，不是“Yes, that is.”。\n③问句和答句各有一处错，所以这段对话不对。',
    pitfall_summary: '不要一见 u 就用 an，也不要把问句里的 that 直接抄到简短回答里。',
    core_understanding: '冠词要听读音来选。用 this 或 that 问一件东西时，简短回答用 it。',
    extension_tip: '改好后整段对话怎么说？（答：—Is that a useful dictionary on your desk? —Yes, it is.）',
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
    misconception_hint: '先把 children 换成两个孩子的名字，想想该用 This 还是 These。',
    solving_tip: '先看 These 后面是不是复数，再看哪些词前面有 the。',
    explanation:
      '①children 是 child 的复数，These children 就是“这些孩子”，说得对。\n②下棋说 play chess，晚饭前说 before dinner，都不用冠词。\n③拉二胡说 play the erhu。这里说的是夜空中的月亮，用 the moon。\n④这几处都对，所以题目的说法正确。',
    pitfall_summary: 'children 没有加 s，但已经是复数，不能改成 This children。',
    core_understanding: '棋类和日常三餐前通常不加冠词。说演奏某种乐器时，课本里常用 play the 加乐器名。',
    extension_tip: '把“这些孩子”改成“那个孩子”呢？（答：That child。）',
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
    misconception_hint: '哪张卡片以大写字母开头？哪张有句号？',
    solving_tip: '先找出谁喜欢做什么事，再找每晚做多久。',
    explanation:
      '①s2 的 That clever girl 指“那个聪明的女孩”，放在句首。已经有 That，不再加 a。\n②一个女孩用 likes，接 s4 的 likes playing。\n③拉小提琴说 playing the violin，接 s1。末尾的 for 提醒我们接着说多长时间。\n④s3 的 an hour every evening 表示“每晚一小时”。顺序是 s2 → s4 → s1 → s3，连起来是 That clever girl likes playing the violin for an hour every evening.',
    pitfall_summary: '看到 for 不知道往哪放时，找表示时长的 an hour，把它们连起来。',
    core_understanding: 'for 后面可以接一段时间，如 for an hour（持续一小时）。',
    extension_tip: '主语改成“那些聪明的女孩”时，句子开头怎么变？（答：Those clever girls like playing...）',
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
    misconception_hint: '说说“拉二胡”和“打篮球”，哪一个要加 the？',
    solving_tip: '前两组听开头的音，后两组看 play 后面接的是什么。',
    explanation:
      '①L1 的 university 以辅音 /j/ 开头，说 a university student，配 R3。\n②L2 的 hour 不读 h，以元音 /aʊ/ 开头。半小时说 half an hour，配 R4。\n③L3 的二胡是乐器，拉二胡说 play the erhu，配 R1。\n④L4 的篮球是球类，打篮球说 play basketball，配 R5。R2 的 these 表示“这些”，四处都不合适。',
    pitfall_summary: 'university 的 u 和 hour 的 h 容易让人选反。先听开头的音再填。',
    core_understanding: 'a 和 an 看读音来选。play 后面用不用 the，要看说的是乐器还是球类。',
    extension_tip: '“一所历史悠久的大学”怎么说？（答：an old university，因为紧跟着的是 old。）',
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
        misconception: '改对了 They，却没注意 my shoes 前不能加 a。',
      },
      {
        key: 'B',
        label: '第三步订正：—What is those under the chair? —It is my new shoe.',
        misconception: '把鞋子当成了一个东西，但 those 指的是多个，不能接 is。',
      },
      {
        key: 'C',
        label: '第三步订正：—What are those under the chair? —They are my new shoes.',
      },
      {
        key: 'D',
        label: '第三步订正：—What are these under the chair? —These are my new shoes.',
        misconception: '以为换成 these 就行了。这样会把“那些”变成“这些”。',
      },
    ],
    correct_option: 'C',
    misconception_hint: '第一步用 it 代替 this。第三步能用哪个词代替 those？',
    solving_tip: '从第一步开始，检查冠词和问答中指东西的词。',
    explanation:
      '①umbrella 以元音开头，用 an umbrella。Is this...? 用 Yes, it is. 回答，第一步对。\n②太阳用 the sun，Lucy’s 前不再加冠词，old 前用 an。第二步也对。\n③第三步问 “What are those...?”，按课本的答法说“They are my new shoes.”。日常对话里也能听到“Those are...”，这里按课本的答法来选。\n④A 在 my 前多加了 a，B 把复数 those 和 is 放在了一起。D 把“那些”改成了“这些”，也没换成人称代词。\n⑤第四步的 After lunch、plays the piano 和 plays football 都对。最先要改的是第三步，选 C。',
    pitfall_summary: '只看 are 和 shoes 都是复数，容易漏掉答句里要用的人称代词。',
    core_understanding: '答句里用 it 指一件东西，用 they 指多件东西。',
    extension_tip: 'Are those your new shoes? 怎么作否定回答？（答：No, they aren’t.）',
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
