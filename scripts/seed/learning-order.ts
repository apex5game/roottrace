/**
 * Recommended learning order inside each grade (the order the study list shows).
 *
 * - Grades always go up: this list only decides the order WITHIN one grade.
 * - It follows the 人教版 textbook term order (上册 → 下册) where that makes the
 *   difficulty climb; a few topics are moved on purpose (noted below).
 * - It is a tie-break only: build-dataset.ts still runs a topological sort, so a
 *   prerequisite is always placed before the topic that needs it, even if this
 *   list says otherwise.
 * - Every topic must appear here exactly once (build fails otherwise), so a new
 *   pack has to decide where its topics belong.
 */
export const LEARNING_SEQUENCE: readonly string[] = [
  // ── 数学 · 小学 ──
  // G1–G3：认识图形 → 加减 → 乘除 → 常见量 → 多位数乘除 → 分数小数初步 → 周长面积（三下）→ 统计表
  'geo.shapes-intro',
  'num.add-sub-within-100',
  'num.mul-table-div-remainder',
  'num.within-10000-add-sub',
  'num.units-length-mass-time',
  'num.multidigit-mul-div-1digit',
  'frac.intro-fractions-decimals',
  'geo.rect-perim-area',
  'stat.classify-tables',
  // G4：四上（大数、角、平行与垂直）→ 四下（除数是两位数的除法、观察物体、运算律）
  'num.large-numbers-mul-2digit',
  'geo.angle-measure',
  'geo.perp-parallel-triangle4',
  'num.div-2digit',
  'geo.observe-views',
  'num.int-ops-laws',
  // G5：五上（小数乘除、多边形面积、图形运动）→ 鸡兔同笼 → 五下（因数倍数、分数）
  'num.decimals-meaning-ops',
  'geo.area-triangle-quad',
  'geo.motion-sym-trans-rot',
  'num.classic-models-chicken-tree',
  'stat.possibility',
  'num.factors-primes',
  'frac.meaning',
  'frac.factors-lcm',
  'frac.basic-property-simplify',
  'frac.common-denominator',
  'frac.decimal-convert',
  'frac.add-sub-unlike',
  // G6：六上（位置、分数乘除、比、圆、百分数、扇形图）→ 六下（负数、圆柱圆锥、比例）
  'geo.ordered-pairs-direction',
  'frac.mul-div',
  'frac.ratio-proportion',
  'geo.trapezoid-circle-area',
  'num.letters-percent',
  'stat.avg-bar-line-pie',
  'num.negative-numbers-intro',
  'geo.solids-cuboid-cylinder',
  'frac.direct-inverse-proportion',

  // ── 数学 · 初中 ──
  // G7 上：有理数 → 整式加减 → 一元一次方程 → 几何图形初步
  'rat.number-line-sign',
  'rat.abs-value',
  'rat.add-sub',
  'rat.mul-div',
  'rat.mixed-ops',
  'eq.alg-expr-combine',
  'eq.transpose-solve',
  'eq.clear-denominator',
  'eq.word-problem-linear',
  'eq.abs-value-linear', // 七上方程的拓展，紧跟一元一次方程
  'geo.segments-angle-bisector',
  'geo.comp-supp-angles',
  // G7 下：平行线 → 实数 → 坐标系 → 方程组 → 不等式 → 统计
  'geo.parallel-lines',
  'rat.sci-notation-real-roots', // 科学记数法在七上，平方根在七下；以七下为准
  'func.coord-point',
  'eq.system-2var',
  'eq.linear-inequality',
  'eq.inequality-system',
  'stat.survey-histogram',
  // G8 上：三角形 → 全等 → 轴对称 → 等腰 → 整式乘法与因式分解 → 分式
  'geo.triangle-angles',
  'geo.congruent-triangles',
  'geo.symmetry-perp-bisector',
  'alg.powers-poly-mul',
  'alg.mul-formulas-factor',
  // 勾股定理在八下，与等腰三角形合讲；翻折题要展开完全平方式，所以排在乘法公式之后
  'geo.isosceles-pythagorean',
  'alg.rational-expr-eq',
  // G8 下：二次根式 → 四边形 → 函数 → 一次函数 → 数据分析
  'alg.quad-radicals-pure',
  'geo.polygon-parallelogram',
  'geo.rect-rhombus-square',
  'func.general-concept-graph',
  'func.concept-eval',
  'func.graph-properties',
  'func.find-formula',
  'func.intersection-application',
  'func.piecewise-linear',
  'stat.data-analysis',
  // G9 上：一元二次方程 → 二次函数/反比例 → 旋转 → 圆
  'alg.radicals-quadratic-eq',
  'func.inverse-quadratic',
  'alg.vieta-quad-modeling',
  'geo.rotation-central-symmetry',
  'geo.circle-chord-tangent',
  'geo.incircle-regular-polygon',
  // G9 下：相似 → 锐角三角函数 → 投影与视图 → 概率
  'geo.similar-triangles',
  'geo.trig-right-triangle',
  'geo.projection-three-views',
  'stat.probability',

  // ── 英语 ──
  // G4：拼读 → 名词复数 → 祈使句
  'eng.letters-case-sounds',
  'eng.greetings-be-intro',
  'eng.numbers-1-20-how-many',
  'eng.phonics-vowels-combos',
  'eng.nouns-count-plural',
  'eng.imperatives-and-rules',
  // G5：代词 → be 与 do → 冠词指示代词 → There be → 数词 → 介词 → 一般现在时
  'eng.pronouns-cases',
  'eng.be-vs-aux-do',
  'eng.articles-demonstratives',
  'eng.there-be-quantifiers',
  'eng.numbers-ordinals-possessive',
  'eng.prepositions-time-place',
  'eng.present-simple-3sg',
  // G6：句子骨架 → 现在进行时 → 一般过去时 → 一般将来时与情态动词
  'eng.sentence-skeleton',
  'eng.present-continuous',
  'eng.past-simple-irregular',
  'eng.future-and-modals',
  // G7：疑问词 → 频度副词与选择疑问句 → 动词搭配
  'eng.wh-family-questions',
  'eng.adverbs-freq-alt-questions',
  'eng.verb-patterns-starter',
  // G8 上：不定代词 → 比较级 → 感叹句与连词 → 不定式 → 条件状语从句 → 构词
  'eng.indefinite-pronouns',
  'eng.adj-adv-comparative',
  'eng.exclamative-and-conjunctions',
  'eng.non-finite-verbs',
  'eng.adverbial-clause',
  'eng.participle-adj-word-form',
  // G8 下：反身代词 → 过去进行时 → 结果目的从句 → 现在完成时
  'eng.reflexive-pronouns',
  'eng.past-continuous-when-while',
  'eng.result-purpose-clauses',
  'eng.present-perfect',
  // G9 上：It 句型 → 问句改陈述语序 → 宾语从句 → 被动语态 → 定语从句 → 主谓一致 → 情态推测
  'eng.formal-it-structures',
  // 9 道题都是把问句放进 know / tell / wonder 后面（九上 Unit 4），所以放在九年级、紧挨宾语从句之前
  'eng.wh-question-order',
  'eng.object-clause',
  'eng.passive-voice',
  // 课本在九上 Unit 2，但 It is said that… 要用到宾语从句的语序和被动语态，所以后移
  'eng.it-that-subject-clauses',
  'eng.relative-clause',
  'eng.subject-verb-agreement',
  'eng.modals-inference-polite',
  // G9 综合：used to 辨析 → 句子类型总复习（九下 Unit 1）
  'eng.used-to-habit-contrast',
  'eng.sentence-types-synthesis',

  // ── 物理 ──
  // G8 上：单位与测量 → 运动 → 声 → 物态变化 → 光 → 透镜 → 质量与密度
  'phy.unit-conversion',
  'phy.length-time-relativity',
  'phy.speed-ratio',
  'phy.sound-properties-control',
  'phy.temp-melting-boiling',
  'phy.phase-six-changes',
  'phy.light-reflection-refraction',
  'phy.convex-lens-eye',
  'phy.mass-density',
  // G8 下：力 → 运动和力 → 压强 → 浮力 → 功和机械能 → 简单机械
  'phy.force-effects-spring-scale',
  'phy.force-gravity-friction',
  'phy.newton-first-law-inertia',
  'phy.two-force-balance',
  'phy.pressure-solid-liquid',
  'phy.force-synthesis-atm-fluid',
  'phy.buoyancy-archimedes',
  'phy.work-power-mech',
  'phy.kinetic-potential-energy',
  'phy.lever-pulley-efficiency',
  // G9：内能 → 热机 → 电荷 → 电路 → 电流电压 → 电阻 → 欧姆定律 → 电功率 → 电学实验 → 焦耳定律 → 生活用电 → 电与磁 → 电磁波与能源
  'phy.internal-energy-specific-heat',
  'phy.heat-engine-efficiency',
  'phy.charge-current-direction',
  'phy.circuit-series-parallel',
  'phy.current-voltage-rules',
  'phy.resistance-rheostat',
  'phy.ohms-law',
  'phy.electric-power',
  'phy.va-experiment-bulb-curve', // 含“测小灯泡电功率”，放在电功率之后
  'phy.joules-law-heat',
  'phy.household-safety',
  'phy.electromagnetism-motor-gen',
  'phy.em-waves-nuclear-energy',

  // ── 化学 ──
  // G9 上：实验与变化 → 空气氧气 → 制氧气 → 分子原子离子 → 元素与周期表 → 水的净化电解 → 化合价化学式 → 质量守恒与方程式 → 碳和碳氧化物 → 燃烧与能源
  'chem.changes-and-lab-basics',
  'chem.air-oxygen-properties',
  'chem.oxygen-lab-preparation',
  'chem.molecules-atoms-ions',
  'chem.elements-periodic-intro',
  'chem.water-purification-electrolysis',
  'chem.valence-chemical-formulas',
  'chem.mass-conservation-equations',
  'chem.carbon-oxides-co2-prep',
  'chem.combustion-fuels-energy',
  // G9 下：金属活动性 → 炼铁与防锈 → 溶液溶解度与质量分数 → 酸碱与中和 → 盐复分解与化肥 → 化学健康材料与可持续发展
  'chem.metals-activity-series',
  'chem.iron-smelting-rust-protection',
  'chem.solutions-solubility-percent',
  'chem.acids-bases-neutralization',
  'chem.salts-metathesis-fertilizers',
  'chem.health-materials-sustainability',

  // ── 生物 ──
  // G7 上：生物特征与显微镜 → 细胞结构生活 → 分裂分化与结构层次 → 藻类与植物类群 → 动物类群 → 微生物与生物分类
  'bio.characteristics-microscope',
  'bio.cell-structure-life',
  'bio.cell-division-hierarchy',
  'bio.algae-plants-groups',
  'bio.invertebrates-vertebrates',
  'bio.microbes-classification',
  // G7 下：被子植物的一生 → 蒸腾光合呼吸 → 人的生殖与营养 → 人体呼吸与血液循环 → 泌尿与废物排出
  'bio.seed-growth-flowering',
  'bio.transpiration-photosynthesis-respiration',
  'bio.human-reproduction-nutrition',
  'bio.human-respiration-circulation',
  'bio.human-excretion-urinary',
  // G8 上：眼耳神经与运动 → 激素传染病与免疫 → 生态系统与生态安全
  'bio.sensory-nervous-movement',
  'bio.hormones-infectious-immunity',
  'bio.ecosystem-foodchain-biosphere',
  // G8 下：无性与有性生殖 → 基因显隐性遗传与性别决定 → 生命起源进化与自然选择 → 生物多样性与保护
  'bio.reproduction-asexual-sexual',
  'bio.genes-inheritance-mendel',
  'bio.origin-evolution-selection',
  'bio.biodiversity-conservation',

  // ── 地理 ──
  // G7 上：地球宇宙环境与经纬网 → 自转公转节气五带 → 地图与等高线 → 大洲大洋与板块运动 → 天气气温降水与世界气候 → 人口城乡文化与发展合作
  'geog.earth-latlon-hemispheres',
  'geog.earth-motions-seasons',
  'geog.maps-contour-topography',
  'geog.continents-oceans-plates',
  'geog.weather-climate-types',
  'geog.population-culture-development',
  // G7 下：亚洲 → 邻近国家（日·东南亚·印·俄） → 东半球其他地区（西亚·欧西·撒南非洲·澳） → 西半球（美·巴）与极地
  'geog.asia-environment-human',
  'geog.neighbors-jp-sea-in-ru',
  'geog.east-hemisphere-regions',
  'geog.west-hemisphere-polar',
  // G8 上：中国疆域政区人口民族 → 地形气候与长江黄河 → 自然资源（土·水·矿·海） → 经济发展与建设美丽中国
  'geog.china-territory-population',
  'geog.china-terrain-climate-rivers',
  'geog.china-natural-resources',
  'geog.china-economy-beautiful',
  // G8 下：秦岭—淮河与北方地区 → 南方地区（长三角·港澳·台湾） → 西北地区、青藏地区与奋进中的中国
  'geog.china-divide-north',
  'geog.china-south-delta-hmt',
  'geog.china-northwest-qinghai-tibet',

  // ── 历史 ──
  // G7 上：史前与夏商周春秋战国 → 秦汉大一统与丝绸之路 → 三国两晋南北朝政权分立与民族交融
  'hist.prehistory-xia-shang-zhou',
  'hist.qin-han-unification-silkroad',
  'hist.three-kingdoms-ethnic-fusion',
  // G7 下：隋唐繁荣开放 → 辽宋夏金元经济科技 → 明清君主专制强化与边疆治理
  'hist.sui-tang-prosperity-openness',
  'hist.song-yuan-economy-tech',
  'hist.ming-qing-consolidation',
  // G8 上：鸦片战争至八国联军与早期现代化 → 辛亥革命新文化五四与中共诞生 → 北伐井冈山与长征 → 抗日战争与人民解放战争
  'hist.opium-wars-early-modernization',
  'hist.xinhai-mayfourth-ccp-birth',
  'hist.united-front-jinggangshan-longmarch',
  'hist.anti-japanese-liberation-wars',
  // G8 下：新中国成立与社会主义制度建立探索 → 十一届三中全会与改革开放 → 中国特色社会主义新时代与祖国统一
  'hist.prc-founding-socialist-system',
  'hist.socialist-construction-exploration',
  'hist.reform-opening-socialism-road',
  'hist.socialism-into-21st-century',
  'hist.new-era-national-rejuvenation',
  'hist.modernization-new-journey',
  // G9 上 & 下：世界古代与中古史 → 文艺复兴新航路与英美法资产阶级革命 → 两次工业革命马克思主义与资本主义扩展 → 两次世界大战十月革命与罗斯福新政 → 冷战亚非拉与现代多极化世界
  'hist.world-ancient-medieval',
  'hist.renaissance-bourgeois-revolutions',
  'hist.industrial-rev-capitalism-expansion',
  'hist.colonial-resistance-second-industrial',
  'hist.world-wars-interwar-order',
  'hist.depression-wwii',
  'hist.cold-war-multipolar-modern',
  'hist.peace-development-world',
];
