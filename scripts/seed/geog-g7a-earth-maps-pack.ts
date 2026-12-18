import type { Dependency, Question, Topic, VerifyMetadata } from '../../src/schema/index.ts';
import type { SeedTopicPack } from './validate-slice.ts';

const V: VerifyMetadata = {
  status: 'confirmed',
  reviewer: 'RootTrace 课程扩充教研组（逐题确认）',
  date: '2026-12-10',
};

const TOPICS: Topic[] = [
  {
    id: 'geog.earth-latlon-hemispheres',
    subject: 'geography',
    name: '地球的宇宙环境、地球仪与经纬网判读',
    grade: 7,
    stage: '初中',
    module: 'geo_earth_maps',
    standard:
      '运用资料描述地球所处的宇宙环境、地球的形状与大小，在地球仪和经纬网上判读经纬度、高中低纬及南北、东西半球',
    curriculum_ref:
      '《义务教育地理课程标准（2022年版）》认识全球·地球的宇宙环境与地球仪；人教版（2024审定）七年级上册第一章《地球》第一节《地球的宇宙环境》、第二节《地球与地球仪》（P6–20）',
    mastery:
      '能准确说出太阳系八颗行星顺序、地球生命条件与我国太空探索成就，牢记地球大小核心数据，并在经纬网上准确写出任意地点的经纬度、高中低纬及南北、东西半球归属',
    verify: V,
    study_guide: {
      concept_plain:
        '救援人员知道船的经纬度，就能在茫茫大海上找到它。地球仪是按比例缩小的地球模型。连接南北两极的半圆是经线，指示南北方向。赤道和与它平行的圆圈是纬线，指示东西方向。经线和纬线交织成经纬网，两条线的交点就能告诉我们船在哪里。',
      core_rules: [
        '太阳系里离太阳最近的是水星，接着是金星、地球、火星、木星、土星、天王星和海王星。地球上适宜的温度、液态水和大气为生命提供了条件。',
        '地球是个不规则的球体，平均半径约6371千米，表面积约5.1亿平方千米。赤道是最长的纬线，长约4万千米。',
        '纬度从赤道往南北两极各增加到90°。南北纬各自以30°和60°为界，从赤道到两极依次是低纬度、中纬度、高纬度地区。',
        '经度从0°经线向东、向西各增加到180°。划分东西半球却要用另外两条经线，即西经20°和东经160°。',
      ],
      steps: [
        '找出纬度增大的方向。向北增大就是北纬（N），在北半球；向南增大就是南纬（S），在南半球。',
        '找出经度增大的方向。向东增大是东经（E），向西增大是西经（W）。',
        '沿赤道从西经20°向东找到东经160°。两条经线之间经过0°经线的这半个地球是东半球，另一半是西半球。',
        '拿纬度与30°、60°比较。比如南纬45°在这两条纬线之间，属于中纬度地区。',
      ],
      pitfall:
        '别看图上哪条线画得长就说它在赤道上。地图可能把纬线画得一样长，地球仪上的纬线却从赤道向两极逐渐缩短，到极点缩成一个点。',
      parent_tip:
        '画一条横线，从左到右标出西经 20°、0° 和东经 160°。问“西经 5° 放在哪儿？”它在西经 20° 和 0° 之间。虽然名字里有个“西”，这里却属于东半球。',
      worked_example: {
        problem:
          '一幅局部经纬网图上，两条纬线从南到北依次标着30°、40°。两条经线从西到东依次标着175°、165°。甲地在40°纬线和165°经线的交点。写出它的经纬度，判断它在哪两个半球，属于哪个纬度地区。',
        walkthrough: [
          '第一步：往北看，纬度从30°增到40°。所以甲地在北纬40°，属于北半球。',
          '第二步：往西看，经度从165°增到175°。所以甲地在西经165°，从西经20°向西走到180°会经过这里，属于西半球。',
          '第三步：把40°与30°和60°比一比。40°在两者之间，所以甲地在中纬度地区。',
        ],
        answer: '甲地在北纬40°、西经165°，位于北半球、西半球，属于中纬度地区。',
      },
      mistake_contrast: {
        wrong: '东经165°带着一个“东”字，肯定在东半球。',
        correct: '东经165°在西半球。',
        analysis:
          '从0°经线向东走，走到东经160°就到了半球分界线。再向东走5°，虽然仍是东经，却已经进入西半球。',
      },
      quick_checks: [
        { question: '为什么不用0°和180°经线划分东西半球？', answer: '0°经线穿过欧洲和非洲。改用西经20°和东经160°，能少把一些国家分到两个半球。' },
        { question: '从北极点出发，第一步能往哪个方向走？', answer: '只能向南。北极点是地球最北的地方，从这里沿任何一条经线走都是向南。' },
      ],
    },
  },
  {
    id: 'geog.earth-motions-seasons',
    subject: 'geography',
    name: '地球的自转与公转、昼夜长短及五带',
    grade: 7,
    stage: '初中',
    module: 'geo_earth_maps',
    standard:
      '运用地球仪或软件演示地球的自转和公转运动，说出自转与公转的方向、周期及产生的地理现象，结合二分二至日解释四季、昼夜长短与五带划分',
    curriculum_ref:
      '《义务教育地理课程标准（2022年版）》认识全球·地球的运动；人教版（2024审定）七年级上册第一章《地球》第三节《地球的运动》（P21–26）',
    mastery:
      '能准确区分地球自转与公转产生的现象，根据二分二至日太阳直射点位置推导南北半球季节、昼夜长短、极昼极夜与正午物影变化，并熟记五带界线与特征',
    verify: V,
    study_guide: {
      concept_plain:
        '北京每天都有白天和黑夜，可夏天的白天比冬天长。地球绕着地轴旋转，叫自转，地轴是假想的穿过南北两极的轴。自转使我们每天经历昼夜交替。地球还绕着太阳运行，叫公转。地球斜着身子公转，地轴倾斜的方向保持不变，各地受到的阳光照射就有了季节变化。',
      core_rules: [
        '地球自转和公转都是自西向东。自转一周约一天，公转一周约一年。',
        '太阳光垂直照到地面的地方叫太阳直射点。春分和秋分时它在赤道，北半球夏至时在北回归线，冬至时在南回归线。',
        '北半球的夏季是南半球的冬季。比如7月北京白天长、夜晚短，悉尼却是白天短、夜晚长。',
        '按获得太阳光热的多少，地球表面分为五带。南北回归线之间是热带，回归线和同半球的极圈之间是温带，极圈以内是寒带。',
      ],
      steps: [
        '看题目在比同一天的不同时间，还是一年里的不同季节。前者先想自转，后者先想公转。',
        '找出当地在哪个半球，再对照日期，看看太阳直射点在赤道哪一边。',
        '比较白天和黑夜的长短。比如太阳直射北半球时，北京昼长夜短；直射点继续向北移时，北京的白天还会变长。',
        '想想正午太阳在天空中的位置。同一根竖直的杆子，太阳越高，影子越短。',
      ],
      pitfall:
        '正午的影子最短，不表示影子消失了。只有太阳正好在头顶时，竖直杆子在水平地面上才没有伸出去的影子。北京在北回归线以北，不会有太阳直射。',
      parent_tip:
        '把铅笔竖在桌上，用手电筒从侧上方照它。慢慢把光源移到铅笔正上方，问“影子变长了还是变短了？”光照越接近竖直，影子越短。再想想一天里什么时候影子比较短。',
      worked_example: {
        problem:
          '12月22日前后的冬至日，上海（北纬约31°）的白昼和黑夜与一年中其他日子相比有什么特点。学校旗杆的正午影子有什么特点？新西兰惠灵顿（南纬约41°）是什么季节？',
        walkthrough: [
          '第一步：找到冬至日太阳直射的地方。这时太阳直射南回归线，也就是南纬约23.5°的纬线。',
          '第二步：看上海。上海在北半球，这一天白昼最短，黑夜最长。正午太阳在一年中最低，旗杆的正午影子就最长。',
          '第三步：看惠灵顿。它在南半球，和上海季节相反，上海过冬时那里正过夏天。',
        ],
        answer: '上海昼最短、夜最长，旗杆正午的影子全年最长。惠灵顿是夏季。',
      },
      mistake_contrast: {
        wrong: '7月初北京白天比夜晚长，所以白天还在变长。',
        correct: '7月初北京昼长夜短，但白天已经在变短了。',
        analysis:
          '先把当天的白天和黑夜比，再把今天的白天和昨天比。夏至后太阳直射点开始南移，到秋分前仍在北半球，所以北京白天虽长，却在逐渐变短。',
      },
      quick_checks: [
        { question: '为什么北京冬天正午的阳光能从南窗照到屋子更深处？', answer: '冬天正午太阳低，阳光斜着照进来，能照得更远。' },
        { question: '我国大部分地区在哪一带？有寒带吗？', answer: '大部分在北温带，南部有些地方在热带。我国没有寒带。' },
      ],
    },
  },
  {
    id: 'geog.maps-contour-topography',
    subject: 'geography',
    name: '地图三要素与等高线地形图判读',
    grade: 7,
    stage: '初中',
    module: 'geo_earth_maps',
    standard:
      '在地图上辨别方向、判读经度和纬度、量算距离、识别图例，在等高线地形图和分层设色地形图上识别山体部位与五种基本陆地地形，并能根据需要选择常用地图与数字地图',
    curriculum_ref:
      '《义务教育地理课程标准（2022年版）》地理工具与地理实践·地图；人教版（2024审定）七年级上册第二章《地图》第一节《地图的阅读》、第二节《地形图的判读》、第三节《地图的选择和应用》（P27–42）',
    mastery:
      '能熟练运用三类定向法与比例尺公式进行量算与详略对比，计算海拔与相对高度，准确识别等高线五大山体部位与五种陆地地形，并解决爬山、修坝、泥石流避险与数字地图选图问题',
    verify: V,
    study_guide: {
      concept_plain:
        '去山里徒步，怎么知道路有多远、坡有多陡？地图上的方向告诉我们往哪走，图例说明符号代表什么。比例尺是图上距离与实地水平距离的比，能帮我们算路程。等高线把海拔相同的点连起来，看它的疏密和弯曲方向就能了解山坡的样子。',
      core_rules: [
        '有指向标就看箭头指的北方，有经纬网就看经线和纬线。两者都没有时，通常按上北下南、左西右东读图。',
        '比例尺为1∶50000，图上1厘米就代表实地50000厘米。图幅一样大时，比例尺越大，画出的范围越小，内容通常越详细。',
        '海拔是一个地点高出海平面的垂直距离。两地海拔相差多少米，相对高度就是多少米。',
        '同一幅等高线地形图上，相邻两条等高线的高度差叫等高距。等高距相同时，线越密，走同样的水平距离升降得越多，坡就越陡。',
      ],
      steps: [
        '找出图例和方向，认清出发地、目的地和道路。',
        '量出图上距离，按比例尺换成实地距离。把厘米换成千米时，要除以100000。',
        '读出两个地点的海拔，用较大的数减去较小的数。',
        '看等高线弯向哪里。向海拔高处凸出的是山谷，水容易汇集；向低处凸出的是山脊，水往两侧流。',
        '找出相邻两座山峰之间较低的地方，叫鞍部。多条等高线重叠的地方是陡崖。',
      ],
      pitfall:
        '别把图上两点间的直线距离当成沿山路要走的路程。山路有弯道，还有上下坡。选路线时除了量距离，还要看沿途的等高线。',
      parent_tip:
        '在同一张纸上画两组等高线，一组挤得近，另一组隔得远。相邻两条线的高度都相差 10 米。问“走哪边更费劲？”线密的那边，走很短的水平距离就升高 10 米，坡更陡。',
      worked_example: {
        problem:
          '一幅山地地图的比例尺是1∶100000。主峰海拔760米，营地海拔260米，图上相距2.5厘米。求两地的相对高度和实地水平直线距离。甲、乙两段步道都垂直穿过等高线，甲段线密，乙段线疏，哪段坡缓？丙处等高线向高处凸出，可能有小溪吗？',
        walkthrough: [
          '第一步：比较两地的海拔。主峰比营地高760－260＝500米。',
          '第二步：把图上距离换成实地距离。2.5×100000＝250000厘米，再算250000÷100000＝2.5千米。',
          '第三步：比较两段步道。升高同样的高度，乙段要走的水平距离更长，所以坡更缓。',
          '第四步：看丙处等高线弯向哪边。它向高处凸出，说明这里是山谷，水容易汇到一起，可能有小溪。',
        ],
        answer: '相对高度500米，实地水平直线距离2.5千米。乙段坡缓，丙处可能有小溪。',
      },
      mistake_contrast: {
        wrong: '遇到泥石流，我就沿着山谷往下跑。',
        correct: '要迅速向沟谷两侧的高处跑，逃离沟道。',
        analysis:
          '泥石流沿沟谷往下冲，顺沟跑仍在它经过的路上。要横着跑，方向与泥石流的流向垂直，别沿沟往上或往下跑。',
      },
      quick_checks: [
        { question: '在手机地图上放大路口，比例尺怎么变？', answer: '变大。同一段路在屏幕上变长了，实地距离却没变。' },
        { question: '只看地形，为什么水库大坝常选在上游宽、出口窄的地方？', answer: '上游宽，有地方蓄水。出口窄，坝可以修得短些。' },
      ],
    },
  },
];

const DEPENDENCIES: Dependency[] = [
  {
    from: 'geog.earth-latlon-hemispheres',
    to: 'geog.earth-motions-seasons',
    strength: 'hard',
    reason:
      '分析太阳直射点在南北回归线（23.5°N～23.5°S）间移动、南北半球季节相反及五带纬度界线，必须先掌握赤道、回归线、极圈与南北纬判读',
    verify: V,
  },
  {
    from: 'geog.earth-latlon-hemispheres',
    to: 'geog.maps-contour-topography',
    strength: 'soft',
    reason:
      '在经纬网地图上依据“经线指示南北、纬线指示东西”定向及估算跨纬度实地距离，直接依赖经纬线形状与方向性质',
    verify: V,
  },
];

const QUESTIONS: Question[] = [
  // ==================== Topic 1: geog.earth-latlon-hemispheres ====================
  {
    id: 'q.geog.earth-latlon-hemispheres.1',
    topic_id: 'geog.earth-latlon-hemispheres',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '局部经纬网图上，甲地所在的纬线标着25°，附近的纬度向北增大。甲地所在的经线标着15°，附近的经度向西增大。哪一项把甲地的位置说对了？',
    options: [
      {
        key: 'A',
        label: '坐标 $(25^\\circ\\text{N}, 15^\\circ\\text{W})$，位于北半球、西半球、低纬度',
        misconception: '看到W表示西经，就以为这里一定在西半球。',
      },
      {
        key: 'B',
        label: '坐标 $(25^\\circ\\text{N}, 15^\\circ\\text{W})$，位于北半球、东半球、低纬度',
      },
      {
        key: 'C',
        label: '坐标 $(25^\\circ\\text{S}, 15^\\circ\\text{E})$，位于南半球、东半球、中纬度',
        misconception: '把度数变小的方向当成了判断南北纬和东西经的依据。',
      },
      {
        key: 'D',
        label: '坐标 $(25^\\circ\\text{N}, 15^\\circ\\text{W})$，位于北半球、东半球、中纬度',
        misconception: '以为过了北回归线就到了中纬度地区。',
      },
    ],
    correct_option: 'B',
    solving_tip:
      '先看纬度和经度分别往哪边增大，再判断半球和纬度地区。',
    explanation:
      '①纬度向北增大是北纬，经度向西增大是西经。甲在北纬25°、西经15°，C把方向写反了。②甲在赤道以北，属于北半球。西经15°在西经20°和0°经线之间，属于东半球，所以A不对。③25°小于30°，属于低纬度地区，不是D说的中纬度地区。选B。',
    pitfall_summary:
      '看到西经就选西半球，会漏掉西经20°到0°经线之间的这一小段。',
    core_understanding:
      '经度的起点是0°经线，东西半球的分界却是西经20°和东经160°。',
    extension_tip:
      '如果甲地改在南纬35°、西经15°呢？（答：在南半球、东半球，属于中纬度地区。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '25°N>0°为北半球且<30°为低纬；15°W<20°W位于20°W以东至160°E之间的东半球',
    },
    verify: V,
  },
  {
    id: 'q.geog.earth-latlon-hemispheres.2',
    topic_id: 'geog.earth-latlon-hemispheres',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '太平洋上一个观测点的经度是170°E。按通常的东西半球划分方法，它在____半球（填“东”或“西”）。',
    accepted_answers: ['西', '西半球'],
    placeholder: '填“东”或“西”',
    misconception_hint: '从0°经线沿赤道向东走，走到东经多少度才跨过半球分界线？',
    solving_tip:
      '先把170°E读作东经170°，再找东经一侧的半球分界线。',
    explanation:
      '①从0°经线沿赤道向东走，起初在东半球。走到东经160°，就到了东西半球的分界线。②再向东走170°－160°＝10°，就到了观测点所在的经线。③这里已经越过分界线，进入西半球，所以填“西”。',
    pitfall_summary:
      '东经的“东”表示从0°经线向东量度，不表示一定在东半球。判断半球还要与东经160°比较。',
    core_understanding:
      '从东经160°向东到180°经线之间，虽然用东经表示位置，却在西半球。',
    extension_tip:
      '沿赤道从东经150°向东走到东经170°，跨过哪条半球分界线？（答：东经160°。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '东半球经度范围为20°W向东至160°E，170°E>160°E，严格属于西半球',
    },
    verify: V,
  },
  {
    id: 'q.geog.earth-latlon-hemispheres.3',
    topic_id: 'geog.earth-latlon-hemispheres',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '关于地球在宇宙中的位置、生命存在的条件和我国的航天成就，哪一项正确？',
    options: [
      {
        key: 'A',
        label: '八颗行星离太阳由近到远依次是金星、水星、地球、火星、木星、土星、天王星、海王星',
        misconception: '记得水星和金星离太阳最近，却把金星排在了前面。',
      },
      {
        key: 'B',
        label: '我国探月工程叫“天问”，行星探测工程叫“嫦娥”',
        misconception: '记得两个项目都要去太空，把各自的探测目标记反了。',
      },
      {
        key: 'C',
        label: '太阳系包含银河系，已知的宇宙就是太阳系',
        misconception: '觉得太阳系已经很大了，以为银河系也在它里面。',
      },
      {
        key: 'D',
        label: '日地距离适中有助于地球保持适宜的温度。液态水和适合呼吸的大气也有利于人类生存。“天宫”是我国的空间站',
      },
    ],
    correct_option: 'D',
    solving_tip:
      '先找离太阳最近的行星，再想想我国的探月工程叫什么。',
    explanation:
      '①离太阳最近的是水星，第二近才是金星，A把它们排反了。“嫦娥”探月，“天问”探测行星，B也说反了。②太阳系只是银河系的一小部分，银河系又只是宇宙的一小部分，C不对。③适宜的温度、液态水和大气有利于人类生存。“天宫”确实是我国的空间站，选D。',
    pitfall_summary:
      '别因两个项目都发射探测器就混淆名字。想想“嫦娥奔月”的故事，就能记起探月工程。',
    core_understanding:
      '地球是绕太阳运行的行星，和太阳的距离适中，有利于地球保持适宜的温度。',
    extension_tip:
      '我国哪辆火星车在2021年着陆火星？（答：“祝融号”火星车。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '依据人教版2024审定七上第一章第一节P6-10：水金地火木土天王海王，生命三条件，嫦娥探月、天问探火、天宫空间站',
    },
    verify: V,
  },
  {
    id: 'q.geog.earth-latlon-hemispheres.4',
    topic_id: 'geog.earth-latlon-hemispheres',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '判断正误：赤道是南北半球的分界线。按通常的划分方法，0°经线和180°经线合起来就是东西半球的分界线。',
    correct_boolean: false,
    misconception_hint: '赤道和本初子午线分别是纬度和经度的起点。它们也都是半球分界线吗？',
    solving_tip:
      '先分开看两句话，尤其要弄清“经度的起点”和“半球的分界”是不是一回事。',
    explanation:
      '①赤道是0°纬线，确实把地球分成南北两个半球。②0°经线又叫本初子午线，是东经和西经的起点。它和180°经线能围成一圈，却不是通常用来划分东西半球的那一圈。③通常用西经20°和东经160°划分东西半球，所以这段话是错的。',
    pitfall_summary:
      '赤道既是纬度起点又是半球分界，不能照搬到0°经线上。要分别记住两组分界。',
    core_understanding:
      '两条相对的经线合起来能把地球平分，但划分东西半球有约定的分界线。',
    extension_tip:
      '0°经线经过的地方在东半球还是西半球？（答：除两极外，在东半球。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '东西半球分界线为20°W与160°E组成的经线圈，而非0°与180°经线圈',
    },
    verify: V,
  },
  {
    id: 'q.geog.earth-latlon-hemispheres.5',
    topic_id: 'geog.earth-latlon-hemispheres',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '关于地球的形状、大小和地球仪上的经纬线，哪些说法正确？',
    options: [
      {
        key: 'A',
        label: '地球是不规则的球体，平均半径约6371千米，表面积约5.1亿平方千米',
      },
      {
        key: 'B',
        label: '地球仪上各条纬线一样长，经线从0°经线向两侧越来越短',
        misconception: '看平面图上纬线画得一样长，以为地球仪上也一样。',
      },
      {
        key: 'C',
        label: '麦哲伦船队的环球航行证明了地球是球体，卫星影像让我们能直接看到地球的形状',
      },
      {
        key: 'D',
        label: '地球仪上的经线连接南北两极，指示南北方向。纬线互相平行，指示东西方向',
      },
    ],
    correct_options: ['A', 'C', 'D'],
    misconception_hint: '想想看，越靠近北极，绕地球仪一圈的纬线会怎样变化？',
    solving_tip:
      '先在脑中转一转地球仪，看看靠近两极的纬线和赤道是不是一样长。',
    explanation:
      '①地球不是正球体，平均半径约6371千米，表面积约5.1亿平方千米，A对。②地球仪上经线是等长的半圆，纬线从赤道向两极越来越短，B说反了。③船队环球航行和卫星影像都能说明地球是球体，C对。经线指示南北，纬线指示东西，D也对，选A、C、D。',
    pitfall_summary:
      '有的地图把纬线画成一样长的直线。判断真实的长短关系，要看地球仪。',
    core_understanding:
      '地球仪上的经线都连接南北两极，纬线则围着地球仪绕圈，赤道这一圈最长。',
    extension_tip:
      '北纬30°和南纬30°的纬线，在地球仪上哪条长？（答：它们到赤道一样远，两条一样长。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '核验地球平均半径6371km、表面积5.1亿km²、麦哲伦环球航行与卫星照片、经纬线形状长度方向性质均准确',
    },
    verify: V,
  },
  {
    id: 'q.geog.earth-latlon-hemispheres.6',
    topic_id: 'geog.earth-latlon-hemispheres',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '赤道全长约40000千米，一圈共360°。在地球仪上，从赤道上的甲点（西经20°）沿赤道向东，第一次到达乙点（东经70°）。这段弧线代表的实地距离约是多少千米？',
    correct_value: '10000',
    unit: '千米',
    input_hint: '先从西经20°走到0°经线，再从那里走到东经70°。',
    solving_tip:
      '先在赤道上标出0°经线，把从甲到乙的弧线分成两段。',
    explanation:
      '①从西经20°向东到0°经线，跨了20°，再到东经70°又跨了70°。两段合起来是20°＋70°＝90°。②赤道一圈是360°，这段占全圈的90÷360＝1/4。③用赤道周长乘这个分数，得到40000×1/4＝10000千米，所以填10000。',
    pitfall_summary:
      '直接用70减20会漏算一段。这里跨过了0°经线，两段度数要相加。',
    core_understanding:
      '沿赤道走过的经度占一圈的几分之几，走过的距离就占赤道全长的几分之几。',
    extension_tip:
      '沿赤道向东走过180°，约走了多少千米？（答：走了半圈，约20000千米。）',
    math_check: {
      kind: 'rational_eval',
      expression: '((20 + 70) / 360) * 40000',
      expected: '10000',
    },
    verify: V,
  },
  {
    id: 'q.geog.earth-latlon-hemispheres.7',
    topic_id: 'geog.earth-latlon-hemispheres',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '把这四颗行星按离太阳从近到远的顺序排列。',
    items: [
      { id: 's1', label: '地球' },
      { id: 's2', label: '海王星' },
      { id: 's3', label: '金星' },
      { id: 's4', label: '木星' },
    ],
    correct_order: ['s3', 's1', 's4', 's2'],
    misconception_hint: '先写出全部八颗行星的顺序，再圈出题里的四颗。',
    solving_tip:
      '先从最靠近太阳的行星开始数，遇到题目没有给出的行星就跳过。',
    explanation:
      '①按离太阳从近到远数，开头是水星、金星、地球。题里没有水星，所以先排金星，再排地球。②接下来是火星、木星、土星、天王星、海王星。这里要留下木星和海王星。③把两段接起来，顺序就是金星、地球、木星、海王星。',
    pitfall_summary:
      '木星个头大，不表示离太阳最远。题目问的是距离，别按大小排。',
    core_understanding:
      '地球排在太阳系八颗行星中的第三位，比金星离太阳远，比火星离太阳近。',
    extension_tip:
      '在这四颗行星中再加上火星，应该插在哪里？（答：地球和木星之间。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '太阳系八大行星距日序位：金星(2) < 地球(3) < 木星(5) < 海王星(8)，顺序严格唯一',
    },
    verify: V,
  },
  {
    id: 'q.geog.earth-latlon-hemispheres.8',
    topic_id: 'geog.earth-latlon-hemispheres',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '把地理界线和我国的航天项目分别与对应的说明配对。',
    left_items: [
      { id: 'l1', label: '西经20°和东经160°组成的经线圈' },
      { id: 'l2', label: '“嫦娥”工程和“天问”系列' },
      { id: 'l3', label: '南北纬30°和60°的纬线' },
      { id: 'l4', label: '赤道' },
    ],
    right_options: [
      { id: 'r1', label: '分别与我国的月球探测和行星探测有关' },
      { id: 'r2', label: '最长的纬线，也是南北半球的分界线' },
      { id: 'r3', label: '通常用来划分东西半球' },
      { id: 'r4', label: '划分低、中、高纬度地区的界线' },
      { id: 'r5', label: '东经和西经的起点，即本初子午线' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r1' },
      { left_id: 'l3', right_id: 'r4' },
      { left_id: 'l4', right_id: 'r2' },
    ],
    misconception_hint: '先找哪条线把北半球和南半球分开，再找划分东西半球的线。',
    solving_tip:
      '先把地理界线和航天项目分开，再看各条线分别划分什么。',
    explanation:
      '①西经20°和东经160°组成的经线圈划分东西半球。赤道是最长的纬线，划分南北半球。②从赤道向两极，过了30°就进入中纬度地区，过了60°进入高纬度地区，所以这两组纬线用来划分纬度地区。③“嫦娥”探测月球，“天问”探测行星。剩下的本初子午线是0°经线，不和这四项配对。',
    pitfall_summary:
      '经度和纬度都有0°，很容易连错。先看是连接两极的半圆，还是绕地球一周的赤道。',
    core_understanding:
      '按半球分和按纬度高低分，用的界线不同。比如赤道分南北，南北纬30°分低纬度和中纬度。',
    extension_tip:
      '北纬55°向北走到北纬65°，跨过哪条纬线就进入高纬度地区？（答：北纬60°。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '四组核心概念与人教版2024审定七上第一章第1-2节定义严格一一对应',
    },
    verify: V,
  },
  {
    id: 'q.geog.earth-latlon-hemispheres.9',
    topic_id: 'geog.earth-latlon-hemispheres',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '局部经纬网图上，三条纬线从南到北依次标着50°、65°、80°，三条经线从西到东依次标着15°、10°、5°。P点在65°纬线和10°经线的交点。下面最早错在哪一步？应该怎么改？',
    steps: [
      {
        id: 's1',
        label: '第一步：向北看，纬度从50°增到80°。P点在北纬65°，属于北半球。',
      },
      {
        id: 's2',
        label: '第二步：65°在60°和90°之间，所以P点在高纬度地区。',
      },
      {
        id: 's3',
        label: '第三步：向西看，经度从5°增到15°。P点在西经10°，只要是西经就属于西半球。',
      },
      {
        id: 's4',
        label: '第四步：P点在北纬65°、西经10°，位于北半球、西半球和高纬度地区。',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label: '第三步应改为：西经10°在西经20°与0°经线之间，属于东半球',
      },
      {
        key: 'B',
        label: '第三步应改为：经度向东减小，所以P点在东经10°，属于东半球',
        misconception: '看到从西向东读图，就以为读到的一定是东经。',
      },
      {
        key: 'C',
        label: '第二步应改为：70°才是高纬度地区的起点，65°属于中纬度地区',
        misconception: '把高纬度地区的起点记成了70°。',
      },
      {
        key: 'D',
        label: '第一步应改为：纬度向北增大，所以P点在南纬65°',
        misconception: '看到南边的纬度更小，反而把这一带当成了南纬。',
      },
    ],
    correct_option: 'A',
    misconception_hint: '经度后面的W说明什么？它能直接告诉你在哪个半球吗？',
    solving_tip:
      '把每一步里的结论分开检查，尤其看从西经能不能直接推出西半球。',
    explanation:
      '①纬度向北增大，P点在北纬65°。65°超过60°，属于高纬度地区，所以第一、二步都对，C和D都改错了地方。②经度向西增大，读作西经10°，不是B说的东经10°。③西经10°在西经20°与0°之间，属于东半球。第三步最先出错，选A。',
    pitfall_summary:
      '第三步把经度读对了，但半球判错了。遇到一句里有两个判断，要分开检查。',
    core_understanding:
      '判断一个点在东半球还是西半球，要看它与西经20°、东经160°的位置关系。',
    extension_tip:
      '如果P点沿纬线向西走到西经25°，哪些结论要改？（答：经度改变，进入西半球，仍在北半球和高纬度地区。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 's1(65°N,北半球)与s2(60°~90°高纬)均正确；s3中10°W<20°W应属东半球，为最早出错步骤',
    },
    verify: V,
  },
  {
    id: 'q.geog.earth-latlon-hemispheres.10',
    topic_id: 'geog.earth-latlon-hemispheres',
    role: 'practice',
    question_type: 'choice',
    prompt: '北京的位置大约是北纬 $40^\\circ$、东经 $116^\\circ$。北京位于（  ）',
    options: [
      { key: 'A', label: '北半球、东半球、中纬度地区' },
      {
        key: 'B',
        label: '北半球、西半球、中纬度地区',
        misconception: '东经 $116^\\circ$ 在西经 $20^\\circ$ 和东经 $160^\\circ$ 之间，属于东半球，不是西半球。',
      },
      {
        key: 'C',
        label: '南半球、东半球、高纬度地区',
        misconception: '北纬说明在赤道以北，是北半球；$40^\\circ$ 在 $30^\\circ$～$60^\\circ$ 之间，是中纬度。',
      },
      {
        key: 'D',
        label: '北半球、东半球、低纬度地区',
        misconception: '低纬度是 $0^\\circ$～$30^\\circ$。北京在北纬 $40^\\circ$，属于中纬度。',
      },
    ],
    correct_option: 'A',
    solving_tip: '分三步判断：看纬度是北纬还是南纬；看经度在不在东半球的范围里；再看纬度数值属于低、中、高哪一段。',
    explanation:
      '①北京在北纬，位于赤道以北，属于北半球。②东半球的范围是西经 $20^\\circ$ 向东到东经 $160^\\circ$，东经 $116^\\circ$ 在这个范围里，属于东半球。③$0^\\circ$～$30^\\circ$ 是低纬度，$30^\\circ$～$60^\\circ$ 是中纬度，$60^\\circ$～$90^\\circ$ 是高纬度。④北纬 $40^\\circ$ 属于中纬度，所以选A。',
    pitfall_summary: '东西半球不是简单按东经、西经来分，要用西经 $20^\\circ$ 和东经 $160^\\circ$ 这两条线来判断。',
    core_understanding: '用经纬度可以确定任何地点的位置，还能判断它在哪个半球、属于哪个纬度地区。',
    extension_tip: '追问：东经 $170^\\circ$ 的地方在哪个半球？（答：超过了东经 $160^\\circ$，属于西半球。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版（2024）七上第一章：北纬在北半球；西经20°至东经160°为东半球；30°～60°为中纬度。北京约40°N、116°E',
    },
    verify: V,
  },
  {
    id: 'q.geog.earth-latlon-hemispheres.11',
    topic_id: 'geog.earth-latlon-hemispheres',
    role: 'practice',
    question_type: 'true_false',
    prompt: '判断正误：在地球仪上，所有的经线都一样长，每条经线都是连接南北两极的半圆。',
    correct_boolean: true,
    solving_tip: '拿起地球仪看一看：经线都从北极出发到南极结束，它们的长度会不会不同？',
    explanation:
      '①经线是连接南北两极、和纬线垂直相交的线。②每条经线都从北极出发，到南极结束，是一个半圆。③因为都是从北极到南极，所以所有经线一样长。④纬线就不同了，赤道最长，越往两极越短。所以这句话是正确的。',
    pitfall_summary: '经线一样长，纬线不一样长。不要把经线和纬线的特点弄混。',
    core_understanding: '经线都是半圆，长度相等，指示南北方向；纬线都是圆，赤道最长，指示东西方向。',
    extension_tip: '追问：两条相对的经线合起来是什么形状？（答：一个经线圈，能把地球分成两个半球。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版（2024）七上第一章地球仪：经线连接南北两极，均为半圆且长度相等；纬线为圆，赤道最长',
    },
    verify: V,
  },
  {
    id: 'q.geog.earth-latlon-hemispheres.12',
    topic_id: 'geog.earth-latlon-hemispheres',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '把地球仪上的特殊经纬线和它的说明配对。',
    left_items: [
      { id: 'l1', label: '本初子午线' },
      { id: 'l2', label: '北回归线' },
      { id: 'l3', label: '南极圈' },
      { id: 'l4', label: '180°经线' },
    ],
    right_options: [
      { id: 'r4', label: '东经和西经在这里相遇，是东西经的分界' },
      { id: 'r2', label: '约23.5°N，太阳直射能到达的最北位置' },
      { id: 'r5', label: '约66.5°N，以北地区有极昼和极夜' },
      { id: 'r1', label: '0°经线，东经和西经从这里开始算' },
      { id: 'r3', label: '约66.5°S，以南地区有极昼和极夜' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r1' },
      { left_id: 'l2', right_id: 'r2' },
      { left_id: 'l3', right_id: 'r3' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint: 'r5说的是北极圈，不是南极圈。看清是N（北纬）还是S（南纬）。',
    solving_tip: '先分清哪些是经线、哪些是纬线，再看是北纬还是南纬。',
    explanation:
      '①本初子午线就是 $0^\\circ$ 经线，东经和西经从这里开始算（l1配r1）。②北回归线约在北纬 $23.5^\\circ$，太阳直射最北到这里（l2配r2）。③南极圈约在南纬 $66.5^\\circ$，以南有极昼和极夜（l3配r3）。④$180^\\circ$ 经线是东经和西经相遇的地方（l4配r4）。⑤r5是北极圈，不选。',
    pitfall_summary: '北极圈和南极圈度数一样，都是 $66.5^\\circ$，区别只在北纬还是南纬。',
    core_understanding: '本初子午线和180°经线分东西经；回归线和极圈是划分五带的界线。',
    extension_tip: '追问：本初子午线经过哪个国家的哪座天文台？（答：英国伦敦的格林尼治天文台旧址。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版（2024）七上第一章：本初子午线为0°经线；北回归线约23.5°N；南极圈约66.5°S；180°经线为东西经分界',
    },
    verify: V,
  },

  // ==================== Topic 2: geog.earth-motions-seasons ====================
  {
    id: 'q.geog.earth-motions-seasons.1',
    topic_id: 'geog.earth-motions-seasons',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '6月21日前后是北半球的夏至日。关于这一天北京（北纬约40°）和其他地方的情况，哪一项正确？',
    options: [
      {
        key: 'A',
        label: '北京昼短夜长，旗杆正午的影子全年最长',
        misconception: '记得有一天白昼最短，却把冬至记成了夏至。',
      },
      {
        key: 'B',
        label: '太阳直射南回归线，北极圈内出现极夜',
        misconception: '以为北半球过夏至时太阳直射的是南回归线。',
      },
      {
        key: 'C',
        label: '北京昼最长、夜最短，旗杆正午的影子全年最短。澳大利亚的悉尼正值冬季',
      },
      {
        key: 'D',
        label: '北京正午太阳就在头顶，竖直的旗杆在水平地面上没有影子',
        misconception: '把正午太阳在一年中最高理解成了太阳就在头顶。',
      },
    ],
    correct_option: 'C',
    solving_tip:
      '先想夏至日太阳直射哪条纬线，再比较北京与这条纬线的位置。',
    explanation:
      '①北半球夏至日，太阳直射北回归线，北极圈内有极昼，也就是一天里太阳都不落下去，B错。②北京昼最长、夜最短，正午太阳最高，杆影最短，A说反了。北京在北回归线以北，太阳不会到正头顶，D错。③悉尼在南半球，此时是冬季，所以选C。',
    pitfall_summary:
      '把“太阳最高”当成“太阳直射”，会以为影子消失了。先看北京是否在两条回归线之间。',
    core_understanding:
      '同一地点正午太阳越高，竖直杆子的影子越短。太阳直射时才会照在正头顶。',
    extension_tip:
      '北半球夏至日，南极圈内会有什么现象？（答：极夜，也就是一天里太阳都不升起来。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '夏至日直射23.5°N，40°N北京昼最长夜最短、正午影最短但>0，南半球澳大利亚为冬季',
    },
    verify: V,
  },
  {
    id: 'q.geog.earth-motions-seasons.2',
    topic_id: 'geog.earth-motions-seasons',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '地球自西向东自转。从南极上空向下看，地球自转的方向是____（填“顺时针”或“逆时针”）。',
    accepted_answers: ['顺时针', '顺时针方向', '顺时针旋转', '顺时针转动', '按顺时针方向'],
    placeholder: '填“顺时针”或“逆时针”',
    misconception_hint: '用手转一下地球仪，再从轴的两端分别看它怎么转。',
    solving_tip:
      '先分清从地轴的哪一端看，再想钟表上指针转动的方向。',
    explanation:
      '①让地球仪自西向东转，从北极上方看，转动方向和钟表指针相反，叫逆时针。②保持地球仪转动方向不变，换到南极那一端去看，看到的转动方向正好反过来。③这时看到的方向和钟表指针一致，所以填“顺时针”。',
    pitfall_summary:
      '别把从北极上空看到的方向直接写下来。换到地轴另一端看，看到的转向会相反。',
    core_understanding:
      '地球始终自西向东自转，从南北两极上空看到的方向不同，是因为观察位置不同。',
    extension_tip:
      '从北极上空看地球自转，方向和钟表指针一样吗？（答：不一样，是逆时针。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '地球自西向东自转，极点俯视规律为“北逆南顺”，南极上空俯视为顺时针',
    },
    verify: V,
  },
  {
    id: 'q.geog.earth-motions-seasons.3',
    topic_id: 'geog.earth-motions-seasons',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '下面哪种现象主要是地球自转造成的？',
    options: [
      {
        key: 'A',
        label: '同一场比赛直播时，伦敦是下午，北京已是深夜',
      },
      {
        key: 'B',
        label: '我国北方夏天天亮得早、天黑得晚，白昼比冬季长',
        misconception: '看见白天和黑夜，就把白昼长短随季节变化也归给了自转。',
      },
      {
        key: 'C',
        label: '北京同一间教室，冬季正午阳光从南窗照进来的距离比夏季正午远',
        misconception: '只注意到正午有阳光，没看出题里比的是冬夏两季。',
      },
      {
        key: 'D',
        label: '南京的梧桐树春季发芽，夏季枝叶茂盛，秋冬落叶',
        misconception: '觉得树每天晒太阳，就把一年里的生长变化当成了自转的结果。',
      },
    ],
    correct_option: 'A',
    solving_tip:
      '先看各项是在比同一时刻的两个地方，还是在比一年里的不同季节。',
    explanation:
      '①地球自西向东转，偏东的地方先迎来白天。伦敦和北京经度不同，同一时刻两地的时间有差异，A符合。②B比的是冬夏的白昼长短，C比的是冬夏正午阳光照进屋里的远近，都与地球公转有关。③D说的是树木随四季变化的样子，也不是一天内的变化，所以选A。',
    pitfall_summary:
      '别看见“白昼”就选自转。一天里昼夜交替和一年里白昼长短变化是两件事。',
    core_understanding:
      '地球自转使不同经度的地方先后迎来正午，地球斜着身子公转则使季节发生变化。',
    extension_tip:
      '北京每天从清晨到傍晚，太阳看起来从东往西走，主要是什么原因？（答：地球自西向东自转。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '东西经度时间差异由地球自转产生；昼夜长短变化、正午太阳高度季节变化、四季更替均由地球公转产生',
    },
    verify: V,
  },
  {
    id: 'q.geog.earth-motions-seasons.4',
    topic_id: 'geog.earth-motions-seasons',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '判断正误：地球是不透明的球体，本身不发光，太阳只能照亮它的一半，因此有了昼和夜。地球不停自转，使大多数地方大约每24小时经历一次昼夜交替。',
    correct_boolean: true,
    misconception_hint: '用手电筒照一个静止的球，看看不转时有没有亮面和暗面。',
    solving_tip:
      '用灯照一个球，先让球不动，再转动它，观察球上同一个小点。',
    explanation:
      '①球不动时，朝向灯的一半亮，背向灯的一半暗。地球也一样，向着太阳的一面是昼，背着太阳的一面是夜。②转动球，球面上的小点会从亮面转到暗面，又转回亮面。③地球自转一周约一天，大多数地方就这样经历昼夜交替，所以说法正确。',
    pitfall_summary:
      '球不转时也有亮面和暗面。不要把“有昼夜”和“同一地点昼夜交替”当成同一件事。',
    core_understanding:
      '地球挡住了太阳光，才有了昼和夜。地球自转，让大多数地方轮流朝向和背向太阳。',
    extension_tip:
      '手电筒照着静止的球，背光面的小点会自己转到亮面吗？（答：不会，球和灯都没动。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '不发光不透明球体产生昼夜现象，地球自转产生周期约24小时的昼夜更替现象，因果表述完全准确',
    },
    verify: V,
  },
  {
    id: 'q.geog.earth-motions-seasons.5',
    topic_id: 'geog.earth-motions-seasons',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '按获得太阳光热的多少，地球表面分为五带。关于五带的分界和特点，哪些说法正确？',
    options: [
      {
        key: 'A',
        label: '回归线分开温带和寒带，极圈分开热带和温带',
        misconception: '知道有两组分界线，却把靠近赤道和靠近两极的弄反了。',
      },
      {
        key: 'B',
        label: '热带在南北回归线之间，有太阳直射现象，获得的太阳光热多',
      },
      {
        key: 'C',
        label: '南北温带内部既没有太阳直射，也没有极昼和极夜，四季变化通常比较明显',
      },
      {
        key: 'D',
        label: '北极圈以北和南极圈以南分别是北寒带和南寒带，有极昼和极夜现象',
      },
    ],
    correct_options: ['B', 'C', 'D'],
    misconception_hint: '从赤道往北走，先经过北回归线还是北极圈？',
    solving_tip:
      '从赤道向北极走一遍，看看先后经过哪两条重要纬线。',
    explanation:
      '①从赤道向北，过了北回归线才进北温带，过了北极圈才进北寒带，A把两条界线说反了。②南北回归线之间有太阳直射，属于热带。温带内部没有太阳直射，也没有极昼和极夜，B、C对。③南北极圈内有整天太阳不落或不升的现象，分别叫极昼和极夜，D也对。选B、C、D。',
    pitfall_summary:
      '回归线离赤道较近，极圈靠近两极。记反了位置，就会把它们分开的带也弄反。',
    core_understanding:
      '回归线是太阳能直射到的最北和最南界线，极圈是出现极昼和极夜的界线。',
    extension_tip:
      '南纬45°在南回归线和南极圈之间，属于哪一带？（答：南温带。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '回归线23.5°分热温带，极圈66.5°分温寒带；热带直射炎热、温带无直射无极昼夜四季分明、寒带极昼夜严寒',
    },
    verify: V,
  },
  {
    id: 'q.geog.earth-motions-seasons.6',
    topic_id: 'geog.earth-motions-seasons',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '按经度确定的时间叫地方时。经度每差15°，地方时相差1小时，东边比西边先到正午。当东经120°的地方时为20时，东经30°的地方时是同一天的几时？按24小时制填整数。',
    correct_value: '14',
    unit: '时',
    input_hint: '先求两地相差多少度，再想东经30°的地方是否已经到了20时。',
    solving_tip:
      '先求两条东经线相差多少度，再看哪条经线上的人先过正午。',
    explanation:
      '①两条经线都在0°经线以东，经度相差120°－30°＝90°。②按题目给的关系，每差15°相差1小时，所以两地相差90÷15＝6小时。③东经30°在东经120°以西，要再过6小时才到20时。现在是20－6＝14时，填14。',
    pitfall_summary:
      '“东边先到正午”不是说东边钟面上的数更小。求西边的地方时，要从东边的时刻减去时差。',
    core_understanding:
      '地球自西向东转，东边先迎来正午。比较地方时时，要先看两地谁在东边。',
    extension_tip:
      '东经120°地方时为20时，东经105°呢？（答：相差15°，西边少1小时，是19时。）',
    math_check: {
      kind: 'rational_eval',
      expression: '20 - (120 - 30) / 15',
      expected: '14',
    },
    verify: V,
  },
  {
    id: 'q.geog.earth-motions-seasons.7',
    topic_id: 'geog.earth-motions-seasons',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '从北半球的春分日开始，把一年里的春分、秋分、夏至、冬至按先后顺序排列。',
    items: [
      { id: 's1', label: '秋分日：太阳直射点从北向南回到赤道' },
      { id: 's2', label: '春分日：太阳直射点从南向北回到赤道' },
      { id: 's3', label: '冬至日：太阳直射南回归线' },
      { id: 's4', label: '夏至日：太阳直射北回归线' },
    ],
    correct_order: ['s2', 's4', 's1', 's3'],
    misconception_hint: '先找3月的节气，再按月份往后排。',
    solving_tip:
      '从春分太阳直射赤道开始，想象直射点先向北移，再往南返回。',
    explanation:
      '①3月21日前后是春分，太阳直射点从南往北经过赤道。6月21日前后到达北回归线，是夏至。②随后直射点南移，9月23日前后再过赤道，是秋分。12月22日前后到达南回归线，是冬至。③从春分算起，顺序就是春分、夏至、秋分、冬至。',
    pitfall_summary:
      '春分和秋分都直射赤道，只看地点分不清。再看移动方向，向北经过赤道的是春分。',
    core_understanding:
      '太阳直射点在两条回归线之间往返，一年经过赤道两次，到达每条回归线各一次。',
    extension_tip:
      '从冬至到第二年春分，太阳直射点怎样移动？（答：从南回归线向北移到赤道。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '自3月21日春分起一年内时间顺序严格为：春分（3月）→夏至（6月）→秋分（9月）→冬至（12月）',
    },
    verify: V,
  },
  {
    id: 'q.geog.earth-motions-seasons.8',
    topic_id: 'geog.earth-motions-seasons',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '根据各地的纬度，把地点与所在的温度带及当地的日照或季节特点配对。',
    left_items: [
      { id: 'l1', label: '海口（约20°N）' },
      { id: 'l2', label: '北京（约40°N）' },
      { id: 'l3', label: '我国北极黄河站（约79°N）' },
      { id: 'l4', label: '澳大利亚悉尼（约34°S）' },
    ],
    right_options: [
      { id: 'r1', label: '北寒带，6月21日前后有极昼' },
      { id: 'r2', label: '热带，一年中有两次太阳直射' },
      { id: 'r3', label: '南寒带，6月21日前后有极夜' },
      { id: 'r4', label: '北温带，没有太阳直射，北半球冬至日正午杆影最长' },
      { id: 'r5', label: '南温带，12月至次年2月是夏季' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r2' },
      { left_id: 'l2', right_id: 'r4' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r5' },
    ],
    misconception_hint: '先用N和S分清南北纬，再把纬度与回归线和极圈的纬度比较。',
    solving_tip:
      '先看N还是S，再和回归线约23.5°、极圈约66.5°的纬度比较。',
    explanation:
      '①海口在北回归线以南、赤道以北，属于热带，太阳直射点每年经过两次。②北京在北回归线和北极圈之间，属北温带，冬至日正午杆影最长。黄河站在北极圈内，属北寒带，6月夏至前后有极昼。③悉尼在南回归线和南极圈之间，属南温带，12月至次年2月是夏季。四地都不在南寒带。',
    pitfall_summary:
      '悉尼和北京都在温带，但一个标S，一个标N。漏看字母就会把两地的季节配反。',
    core_understanding:
      '判断五带既要看纬度离赤道有多远，还要分清南北半球，才能说准当地的季节。',
    extension_tip:
      '南纬75°的考察站在6月21日前后会看到极昼吗？（答：不会，那里是南寒带，这时有极夜。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '20°N<23.5°热带(r2)，23.5°<40°N<66.5°北温带(r4)，79°N>66.5°北寒带(r1)，23.5°<34°S<66.5°南温带(r5)',
    },
    verify: V,
  },
  {
    id: 'q.geog.earth-motions-seasons.9',
    topic_id: 'geog.earth-motions-seasons',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '武汉（北纬约30°）的小华想知道10月1日至7日白昼和正午旗杆影长怎样变化。下面的分析最早错在哪一步？应该怎么改？',
    steps: [
      {
        id: 's1',
        label: '第一步：10月1日在秋分（9月23日前后）和冬至（12月22日前后）之间。',
      },
      {
        id: 's2',
        label: '第二步：秋分后，太阳直射点从赤道进入北半球，继续向北回归线移动。',
      },
      {
        id: 's3',
        label: '第三步：因此武汉10月1日昼长夜短，这七天里白天还会一天比一天长。',
      },
      {
        id: 's4',
        label: '第四步：正午太阳越来越高，操场旗杆正午的影子也会一天比一天短。',
      },
    ],
    error_step_id: 's2',
    correction_options: [
      {
        key: 'A',
        label: '第一步应改为：10月1日在夏至和秋分之间',
        misconception: '觉得十月初还有点热，就以为秋分还没到。',
      },
      {
        key: 'B',
        label: '第二步应改为：直射点留在赤道，到了冬至才跳到南回归线，所以这七天武汉昼夜等长',
        misconception: '只记得几个节气当天的位置，以为直射点会突然跳过去。',
      },
      {
        key: 'C',
        label: '第二步应改为：秋分后直射点进入南半球，继续向南回归线移动。武汉白天比夜晚短，白天渐短，正午杆影渐长',
      },
      {
        key: 'D',
        label: '第二步没错，第三步应改为：太阳直射北半球时，武汉昼短夜长',
        misconception: '以为直射点在北半球时武汉夜更长，也没检查秋分后的移动方向。',
      },
    ],
    correct_option: 'C',
    misconception_hint: '从秋分到冬至，太阳直射点要从赤道走到哪里？',
    solving_tip:
      '先把10月1日放在秋分和冬至之间，再想直射点从哪里移向哪里。',
    explanation:
      '①10月1日晚于秋分，早于冬至，第一步正确，A不对。②秋分后直射点从赤道连续向南移，不会停在赤道，B不对。第二步已经把方向写反了，D说第三步才错也不对。③这七天武汉昼短夜长，白天越来越短，正午太阳越来越低，杆影越来越长。应改第二步，选C。',
    pitfall_summary:
      '别用天气还热不热来猜直射点的位置。找出前后两个节气，看直射点从哪儿移到哪儿。',
    core_understanding:
      '秋分到冬至，太阳直射点从赤道移向南回归线，北温带的白昼逐渐缩短。',
    extension_tip:
      '10月初武汉正午的杆影比秋分时长还是短？（答：更长，因为正午太阳比秋分时低。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '10月1日介于秋分(9.23,0°)与冬至(12.22,23.5°S)之间，s1正确；直射点在南半球且向南移，s2最早出错',
    },
    verify: V,
  },
  {
    id: 'q.geog.earth-motions-seasons.10',
    topic_id: 'geog.earth-motions-seasons',
    role: 'practice',
    question_type: 'choice',
    prompt: '地球一边自转，一边绕着太阳公转。下面关于地球公转的说法，正确的是（  ）',
    options: [
      {
        key: 'A',
        label: '公转的方向是自东向西',
        misconception: '地球公转和自转的方向一样，都是自西向东。',
      },
      {
        key: 'B',
        label: '公转一周大约需要一天',
        misconception: '自转一周约一天，公转一周约一年，两者不要弄混。',
      },
      {
        key: 'C',
        label: '公转时地轴和公转轨道面垂直',
        misconception: '地轴是倾斜的，不和公转轨道面垂直。正是因为地轴倾斜，才有了四季。',
      },
      { key: 'D', label: '公转一周约一年，方向自西向东，地轴是倾斜的' },
    ],
    correct_option: 'D',
    solving_tip: '记住“两个都是自西向东”：自转和公转方向相同；再区分“一天”和“一年”。',
    explanation:
      '①地球绕太阳公转的方向是自西向东，和自转方向相同，A错。②公转一周大约是一年，一天是自转一周的时间，B错。③公转时地轴是倾斜的，北极始终指向北极星附近，C错。④所以D正确。地轴倾斜加上公转，才让太阳直射点来回移动，形成四季。',
    pitfall_summary: '自转和公转都是自西向东，但周期不同：自转约一天，公转约一年。',
    core_understanding: '地球公转周期约一年，方向自西向东，地轴倾斜，因此产生了四季变化和昼夜长短变化。',
    extension_tip: '追问：如果地轴不倾斜，还会有四季吗？（答：不会。太阳会一直直射赤道，各地一年的光热变化很小。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版（2024）七上第一章地球的运动：公转方向自西向东，周期约一年，地轴倾斜且北极指向北极星附近',
    },
    verify: V,
  },
  {
    id: 'q.geog.earth-motions-seasons.11',
    topic_id: 'geog.earth-motions-seasons',
    role: 'practice',
    question_type: 'true_false',
    prompt: '判断正误：北京是冬季的时候，澳大利亚的悉尼正是夏季。',
    correct_boolean: true,
    solving_tip: '先看两座城市分别在哪个半球，再想一想南北半球的季节是什么关系。',
    explanation:
      '①北京在北半球，悉尼在南半球。②北京冬季时（12月前后），太阳直射点在南半球。③这时南半球获得的太阳光热多，正是夏季。④南北半球季节正好相反，所以这句话是正确的。',
    pitfall_summary: '南北半球季节相反，但东西半球季节不一定相反。要看的是南北，不是东西。',
    core_understanding: '太阳直射点在哪个半球，哪个半球就是夏季；所以南北半球的季节正好相反。',
    extension_tip: '追问：悉尼的人过圣诞节（12月25日）时，天气是冷还是热？（答：热，那时是悉尼的夏季。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版（2024）七上第一章地球的公转：南北半球季节相反，北京（北半球）冬季时悉尼（南半球）为夏季',
    },
    verify: V,
  },
  {
    id: 'q.geog.earth-motions-seasons.12',
    topic_id: 'geog.earth-motions-seasons',
    role: 'practice',
    question_type: 'step_order',
    prompt: '请把北京下面四天的白昼时间，按从长到短的顺序排列。',
    items: [
      { id: 's1', label: '3月21日（春分）' },
      { id: 's2', label: '12月22日（冬至）' },
      { id: 's3', label: '6月22日（夏至）' },
      { id: 's4', label: '5月1日' },
    ],
    correct_order: ['s3', 's4', 's1', 's2'],
    misconception_hint: '春分时昼夜大致等长，冬至时北半球白昼最短。',
    solving_tip: '想一想每天太阳直射点在哪里：直射点越靠北，北京的白昼越长。',
    explanation:
      '①夏至日太阳直射北回归线，北京白昼最长（s3）。②5月1日直射点在北半球，但还没到北回归线，北京昼比夜长，但比夏至短（s4）。③春分日直射赤道，北京昼夜大致等长，约12小时（s1）。④冬至日直射南回归线，北京白昼最短（s2）。顺序是 s3→s4→s1→s2。',
    pitfall_summary: '容易把5月1日排到夏至前面。直射点越接近北回归线，北京白天越长，夏至最长。',
    core_understanding: '对北半球来说，太阳直射点越往北，白昼越长；直射点在南半球时，昼短夜长。',
    extension_tip: '追问：北京一年中白昼最短的是哪一天前后？（答：冬至日，12月22日前后。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版（2024）七上第一章地球的公转：北半球白昼随直射点北移而增长，夏至最长、春秋分昼夜等长、冬至最短',
    },
    verify: V,
  },

  // ==================== Topic 3: geog.maps-contour-topography ====================
  {
    id: 'q.geog.maps-contour-topography.1',
    topic_id: 'geog.maps-contour-topography',
    role: 'primary',
    question_type: 'choice',
    prompt:
      '一幅山区地形图的等高距是100米。甲处有一圈600米的等高线，圈内山顶标高650米。乙处等高线向低处凸出，丙处向高处凸出。丁处200米、300米和400米三条等高线重叠。哪一项说法正确？',
    options: [
      {
        key: 'A',
        label: '乙处是山谷，雨水会从两侧汇到中间',
        misconception: '看到等高线向低处伸，就觉得伸出去的地方一定是沟底。',
      },
      {
        key: 'B',
        label: '丙处是山脊，雨水会流向两侧',
        misconception: '以为线弯向高处的地方本身就比两侧高。',
      },
      {
        key: 'C',
        label: '从甲处山顶向下看，等高线最密的一侧坡最缓',
        misconception: '看图上线挨得近，以为走的路短就一定省力。',
      },
      {
        key: 'D',
        label: '丙处是山谷，可能有溪流。丁处是陡崖',
      },
    ],
    correct_option: 'D',
    solving_tip:
      '先看等高线弯向高处还是低处，再分清线很密和线重叠有什么不同。',
    explanation:
      '①乙处等高线向低处凸出，是山脊，雨水向两侧流，A错。丙处向高处凸出，是山谷，雨水往中间汇集，B错。②同一幅图上，等高线越密，坡就越陡，不是越缓，C错。③丙处可能有溪流，丁处多条等高线重叠，表示陡崖，所以选D。',
    pitfall_summary:
      '容易把等高线凸出的方向当成水流的方向。山谷里的等高线向高处弯，水却向低处流。',
    core_understanding:
      '山谷比两侧低，容易汇水；山脊比两侧高，雨水会从这里流向两边。',
    extension_tip:
      '如果两处等高距相同、比例尺也相同，哪处坡更缓？（答：等高线较疏的地方。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '同图等高线密处坡陡，向低处凸为山脊，向高处凸为山谷，多条等高线重叠为陡崖。',
    },
    verify: V,
  },
  {
    id: 'q.geog.maps-contour-topography.2',
    topic_id: 'geog.maps-contour-topography',
    role: 'confirm',
    question_type: 'fill_blank',
    prompt:
      '地图上，一组等高线向海拔高处凸出。下雨时，水从两侧汇到中间，可能形成小溪。这个山体部位叫____（填课本中的两个字）。',
    accepted_answers: ['山谷', '沟谷'],
    placeholder: '填两个字山体部位名称',
    misconception_hint: '想象雨水从两侧坡面流到中间，那里比两侧高还是低？',
    solving_tip:
      '先想雨水为什么能从两侧流到中间，再看等高线向哪边弯。',
    explanation:
      '①水从高处往低处流。雨水从两边流到中间，说明中间的地势比两侧低。②在这种地方，要往山上多走一段才达到两侧同样的海拔，所以等高线会向高处凸出。③这种夹在两侧山坡之间的低处叫山谷，填“山谷”。',
    pitfall_summary:
      '看到线向高处凸就以为中间高。先看水往哪里流，能汇水的地方才是低处。',
    core_understanding:
      '同一条等高线上的点海拔相同，线在谷底向山的高处弯，在山脊向低处弯。',
    extension_tip:
      '如果等高线向低处凸出，雨水流向两侧，是什么部位？（答：山脊。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '等高线向海拔高处凸出（凸高为谷）且集水发育河流的山体部位唯一对应“山谷”',
    },
    verify: V,
  },
  {
    id: 'q.geog.maps-contour-topography.3',
    topic_id: 'geog.maps-contour-topography',
    role: 'practice',
    question_type: 'choice',
    prompt:
      '景区图上，指向标的北箭头朝纸面正右方。古塔在湖心亭的正上方。古塔和湖心亭所在地的海拔分别为580米和160米。下面哪一项正确？',
    options: [
      {
        key: 'A',
        label: '古塔位于湖心亭的正北方，两地的相对高度为 $580\\text{ m}$',
        misconception: '习惯把上方当北方，又把古塔的海拔当成了两地的高度差。',
      },
      {
        key: 'B',
        label: '古塔位于湖心亭的正西方，两地相对高度为 $420\\text{ m}$；在手机导航上放大画面查看步道细节时比例尺变大',
      },
      {
        key: 'C',
        label: '古塔位于湖心亭的正东方，两地相对高度为 $420\\text{ m}$；在手机导航上放大画面时比例尺变小',
        misconception: '把纸面上方当成朝北时的右手边，还以为放大后比例尺变小。',
      },
      {
        key: 'D',
        label: '古塔位于湖心亭的正西方，两地的相对高度为 $740\\text{ m}$',
        misconception: '觉得两处都有高度，就把两个海拔数加了起来。',
      },
    ],
    correct_option: 'B',
    solving_tip:
      '先把图转到北箭头朝上，看看古塔在湖心亭哪边，再算高度差。',
    explanation:
      '①把图逆时针转四分之一圈，北箭头朝上，古塔就到了湖心亭左边，也就是正西方。A说正北、C说正东都不对。②相对高度是580－160＝420米，不是A中的580米，也不是D相加得到的740米。③放大地图后，同一条步道在屏幕上变长，比例尺变大，C也把这点说反了。选B。',
    pitfall_summary:
      '别一看上方就认作北方。有指向标时，先让北箭头朝上，再按左西右东判断。',
    core_understanding:
      '相对高度比较两地的海拔差，比例尺比较图上距离与实地距离，两种比较用的量不同。',
    extension_tip:
      '原图中湖心亭在古塔的什么方向？（答：正东方，两地交换位置，方向正好相反。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '指向标向右为北则上方为西；相对高度580-160=420m；同屏幕放大画面范围缩小对应比例尺变大',
    },
    verify: V,
  },
  {
    id: 'q.geog.maps-contour-topography.4',
    topic_id: 'geog.maps-contour-topography',
    role: 'practice',
    question_type: 'true_false',
    prompt:
      '判断正误：同样大的图幅上，一幅画整个中国，一幅只画北京市。中国地图表示的实地范围更大，所以比例尺更大，内容也更详细。',
    correct_boolean: false,
    misconception_hint: '想把全国和北京市分别画在一样大的纸上，哪张图要缩得更多？',
    solving_tip:
      '想把全国和北京市分别画在同样大的纸上，哪一幅得缩得更多？',
    explanation:
      '①全国的实地范围比北京市大得多，要画在一样大的纸上，全国地图就要缩得更多。②这样，中国地图上的1厘米代表的实地距离更长，图上距离与实地距离的比就更小。③中国地图的比例尺更小，内容通常也更简略，题目把这两点说反了，所以判断为错。',
    pitfall_summary:
      '实地范围大，不是比例尺大。比较前先看图幅是否一样大，再想哪张图缩得更多。',
    core_understanding:
      '图幅相同时，比例尺越大，能画下的地方越小，也就越有空间画出细节。',
    extension_tip:
      '要找北京市内的一条小街，这两张图优先看哪张？（答：北京市地图，因为比例尺更大。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '同图幅下实地范围越大则分母越大、比例尺越小、内容越简略，中国地图比例尺小于北京市地图',
    },
    verify: V,
  },
  {
    id: 'q.geog.maps-contour-topography.5',
    topic_id: 'geog.maps-contour-topography',
    role: 'practice',
    question_type: 'multi_choice',
    prompt:
      '关于陆地地形和水库选址，哪些说法正确？选坝址时只考虑地形，假设其他条件相同。',
    options: [
      {
        key: 'A',
        label: '平原一般海拔在200米以下，地面宽广平坦。在用不同颜色表示海拔高低的分层设色地形图上，平原通常用绿色表示',
      },
      {
        key: 'B',
        label: '高原和山地的海拔一般在500米以上。高原面积较大，外围陡、内部起伏较和缓，山地有高耸的山峰和陡峭的山坡',
      },
      {
        key: 'C',
        label: '丘陵一般海拔在500米以上，四周高、中间低，相对高度普遍超过500米',
        misconception: '把盆地的外形和山地的高度都记到了丘陵身上。',
      },
      {
        key: 'D',
        label: '上游宽阔、出口狭窄的山谷有利于建水库。上游有空间蓄水，在窄口筑坝能缩短坝长',
      },
    ],
    correct_options: ['A', 'B', 'D'],
    misconception_hint: '除了看海拔，还要看地表起伏大不大、中间和四周哪里高。',
    solving_tip:
      '判断地形要看海拔和地面起伏。选坝址还要看看坝后有没有地方蓄水。',
    explanation:
      '①平原一般海拔低、地面平坦，分层设色地形图上常用绿色，A对。②高原内部起伏较缓，山地有陡坡和高峰，B对。丘陵一般低于500米，四周高、中间低说的是盆地，C错。③上游宽有利于蓄水，出口窄能缩短坝长，D对。选A、B、D。',
    pitfall_summary:
      '不能只看海拔就把高处都叫山地。还要看内部是比较平缓，还是有高峰和陡坡。',
    core_understanding:
      '海拔说的是地面比海平面高多少，地面起伏说的是附近各处高低相差多少。',
    extension_tip:
      '某地中间低、四周高，能只凭中间海拔超过500米就说是高原吗？（答：不能，这种外形更像盆地。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '平原<200m平坦(绿)，高原与山地>500m(内缓vs峰陡)，丘陵<500m起伏和缓，盆地四周高中间低，水库大坝选口袋口均准确',
    },
    verify: V,
  },
  {
    id: 'q.geog.maps-contour-topography.6',
    topic_id: 'geog.maps-contour-topography',
    role: 'practice',
    question_type: 'numeric_or_fraction',
    prompt:
      '景区地图的比例尺是1∶50000。图上索道两站之间的直线距离是3.6厘米。两站的实地水平直线距离是多少千米？',
    correct_value: '1.8',
    unit: '千米',
    input_hint: '先算出实地距离是多少厘米，再除以100000换成千米。',
    solving_tip:
      '先把比例尺读成“图上1厘米代表实地多少厘米”，再看题目要填什么单位。',
    explanation:
      '①比例尺1∶50000表示图上1厘米代表实地50000厘米。②图上两站相距3.6厘米，实地水平距离就是3.6×50000＝180000厘米。③1千米等于100000厘米，所以180000÷100000＝1.8千米，填1.8。',
    pitfall_summary:
      '乘完50000得到的还是厘米，不能直接填。先在结果旁写单位，再换成千米。',
    core_understanding:
      '图上距离乘比例尺的分母，得到的是相同单位的实地水平距离，不是倾斜索道的长度。',
    extension_tip:
      '在这幅地图上，图上2厘米代表实地多少千米？（答：2×50000＝100000厘米，也就是1千米。）',
    math_check: {
      kind: 'rational_eval',
      expression: '(3.6 * 50000) / 100000',
      expected: '1.8',
    },
    verify: V,
  },
  {
    id: 'q.geog.maps-contour-topography.7',
    topic_id: 'geog.maps-contour-topography',
    role: 'practice',
    question_type: 'step_order',
    prompt:
      '四幅地图图幅一样大，都把所示地区完整地画满图幅。请按比例尺从大到小排列。',
    items: [
      { id: 's1', label: '《北京市政区图》' },
      { id: 's2', label: '《世界政区图》' },
      { id: 's3', label: '《北京市某中学校园平面图》' },
      { id: 's4', label: '《中国政区图》' },
    ],
    correct_order: ['s3', 's1', 's4', 's2'],
    misconception_hint: '先找表示范围最小的一幅图，看它是不是缩得最少。',
    solving_tip:
      '先按校园、城市、国家和世界各自的范围排队，再想哪幅图缩得最少。',
    explanation:
      '①四幅图一样大，校园范围最小，画在图上缩得最少，所以校园平面图比例尺最大。②北京市的范围比校园大，又比全国小，因此北京市政区图排第二，中国政区图排第三。③世界范围最大，比例尺最小。由大到小就是校园、北京市、中国、世界。',
    pitfall_summary:
      '别把世界地图排在最前面。它画的地方最多，反而要把每个地方缩得最小。',
    core_understanding:
      '比较比例尺时，只有先把图幅大小这个条件看清楚，才能用实地范围来判断。',
    extension_tip:
      '图幅相同，画整个校园和只画操场，哪张图比例尺更大？（答：只画操场的图。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '同图幅下实地面积：校园(s3) < 北京市(s1) < 中国(s4) < 世界(s2)，故比例尺由大到小严格为 s3 -> s1 -> s4 -> s2',
    },
    verify: V,
  },
  {
    id: 'q.geog.maps-contour-topography.8',
    topic_id: 'geog.maps-contour-topography',
    role: 'practice',
    question_type: 'match_pairs',
    prompt:
      '把等高线的样子或地形特点与相应的地形及用途配对。',
    left_items: [
      { id: 'l1', label: '等高线闭合，四周高、中间低' },
      { id: 'l2', label: '相邻两个山峰之间较低的部位' },
      { id: 'l3', label: '多条等高线重叠，有溪流从上方跌落' },
      { id: 'l4', label: '海拔多在300至400米，有连片的小山，坡度较缓' },
    ],
    right_options: [
      { id: 'r1', label: '陡崖，水流从这里跌落可形成瀑布' },
      { id: 'r2', label: '丘陵，气候和土壤合适时可发展果园' },
      { id: 'r3', label: '盆地或洼地，内部低处容易积水' },
      { id: 'r4', label: '山峰，四周较低，中心较高' },
      { id: 'r5', label: '鞍部，翻越山岭的公路常从这里通过' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r3' },
      { left_id: 'l2', right_id: 'r5' },
      { left_id: 'l3', right_id: 'r1' },
      { left_id: 'l4', right_id: 'r2' },
    ],
    misconception_hint: '先找两个山峰之间较低的部位，再看哪里出现了等高线重叠。',
    solving_tip:
      '先找四周高、中间低的地方，再找有两座山峰和有溪流跌落的两项。',
    explanation:
      '①闭合的等高线四周高、中间低，表示盆地或洼地。山峰恰好相反，中间比四周高。②两座山峰之间较低的地方像马鞍，叫鞍部。多条等高线重叠是陡崖，有水从上面跌落就可能形成瀑布。③最后一处是连片的小山，海拔多在300至400米，坡度较缓，配丘陵。',
    pitfall_summary:
      '看见一圈圈闭合的线就选山峰，会把洼地也认成山峰。要先读出哪一圈数值更大。',
    core_understanding:
      '等高线的形状要和线上标的海拔一起读，才能分清中心是凸起来还是凹下去。',
    extension_tip:
      '公路为什么常从鞍部翻过山岭？（答：鞍部比两旁的山峰低，往往不必爬那么高。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '闭合外高内低为盆地(r3)，两山峰间为鞍部(r5)，多线重叠有水为陡崖瀑布(r1)，<500m和缓为丘陵(r2)',
    },
    verify: V,
  },
  {
    id: 'q.geog.maps-contour-topography.9',
    topic_id: 'geog.maps-contour-topography',
    role: 'practice',
    question_type: 'error_spot',
    prompt:
      '小亮在比例尺为1∶200000的地图上量得甲、乙两镇相距4厘米。他想算出实地直线距离，再比较两幅地图。下面最早错在哪一步？应该怎么改？',
    steps: [
      {
        id: 's1',
        label: '第一步：1∶200000表示图上1厘米代表实地200000厘米。',
      },
      {
        id: 's2',
        label: '第二步：图上4厘米代表实地4×200000＝800000厘米。',
      },
      {
        id: 's3',
        label: '第三步：把厘米换成千米要除以1000，因此两镇相距800千米。',
      },
      {
        id: 's4',
        label: '第四步：换成同样图幅的1∶20000地图，比例尺变大，能画下的范围更小，内容通常更详细。',
      },
    ],
    error_step_id: 's3',
    correction_options: [
      {
        key: 'A',
        label: '第二步应改为：实地距离是4÷200000厘米',
        misconception: '看到比例尺写成一个比，就以为还原实地距离要除以分母。',
      },
      {
        key: 'B',
        label: '第三步应改为：1千米等于100000厘米，800000厘米是8千米',
      },
      {
        key: 'C',
        label: '第三步应改为：1千米等于10000厘米，800000厘米是80千米',
        misconception: '把1米记成了10厘米，换成千米时少乘了一个10。',
      },
      {
        key: 'D',
        label: '第三步没错，第四步应改为：分母变小，比例尺也变小，图上表示的范围更大',
        misconception: '只比较两个分母的大小，以为分母小的分数也小。',
      },
    ],
    correct_option: 'B',
    misconception_hint: '先把1千米换成米，再把米换成厘米。',
    solving_tip:
      '先检查图上4厘米能换成多少实地厘米，再把1千米逐级换成厘米。',
    explanation:
      '①图上1厘米代表实地200000厘米，4厘米代表4×200000＝800000厘米。前两步正确，A不对。②1千米＝1000米＝100000厘米，所以800000÷100000＝8千米。第三步先错了，C也少算了一个0。③1∶20000的分母更小，比例尺更大，第四步没错，D不对。选B。',
    pitfall_summary:
      '把厘米当成米才会只除以1000。别忘了1米有100厘米，还要再除以100。',
    core_understanding:
      '比例尺两边用同一个单位。算出实地距离后，要另做一次单位换算才能按题意作答。',
    extension_tip:
      '这张1∶200000的地图上，1厘米代表实地多少千米？（答：200000÷100000＝2千米。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: 's1、s2(4*200000=800000cm)与s4均正确；s3将cm换算km误除以1000（应除以100000得8千米），为最早且唯一错误步',
    },
    verify: V,
  },
  {
    id: 'q.geog.maps-contour-topography.10',
    topic_id: 'geog.maps-contour-topography',
    role: 'practice',
    question_type: 'choice',
    prompt: '一幅地图上既没有指向标，也没有经纬网。在这幅图上，通常怎样判断方向？（  ）',
    options: [
      {
        key: 'A',
        label: '上南下北，左东右西',
        misconception: '方向说反了。一般地图是上北下南，左西右东。',
      },
      {
        key: 'B',
        label: '没有指向标和经纬网，就无法判断方向',
        misconception: '没有指向标和经纬网时，可以用一般定向法：上北下南，左西右东。',
      },
      { key: 'C', label: '上北下南，左西右东' },
      {
        key: 'D',
        label: '上北下南，左东右西',
        misconception: '上北下南对了，但左右说反了。面朝北方时，左手边是西，右手边是东。',
      },
    ],
    correct_option: 'C',
    solving_tip: '想象自己面朝北站着：前面是北，后面是南，左手是西，右手是东。',
    explanation:
      '①地图上判断方向有三种方法：看指向标、看经纬网、用一般定向法。②没有指向标和经纬网时，就用一般定向法。③一般定向法是“上北下南，左西右东”，C正确。④A全部说反了，D左右说反了，B说无法判断也不对。',
    pitfall_summary: '有指向标时要按指向标判断，不能都用“上北下南”。只有两者都没有时，才用一般定向法。',
    core_understanding: '判断地图方向：有指向标看指向标，有经纬网看经纬网，都没有就用“上北下南，左西右东”。',
    extension_tip: '追问：有经纬网的地图上，怎样判断方向？（答：经线指示南北方向，纬线指示东西方向。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版（2024）七上第一章地图：无指向标和经纬网时用一般定向法，上北下南、左西右东',
    },
    verify: V,
  },
  {
    id: 'q.geog.maps-contour-topography.11',
    topic_id: 'geog.maps-contour-topography',
    role: 'practice',
    question_type: 'true_false',
    prompt: '判断正误：在同一幅等高线地形图上，等高线越密集，表示坡度越陡。',
    correct_boolean: true,
    solving_tip: '想一想：在很短的水平距离里，要爬升同样的高度，坡是陡还是缓？',
    explanation:
      '①相邻两条等高线之间的高度差是一样的。②等高线越密，说明在很短的水平距离里就升高了同样的高度。③这样的坡就很陡。④等高线稀疏的地方，坡就比较缓。所以这句话是正确的。',
    pitfall_summary: '不要以为等高线密的地方就是山高。等高线疏密反映的是坡陡还是坡缓，不是海拔高低。',
    core_understanding: '等高线密集处坡陡，稀疏处坡缓；登山时选等高线稀疏的路线比较省力。',
    extension_tip: '追问：如果要修一条好走的登山步道，应该选等高线密的地方还是疏的地方？（答：选等高线稀疏的地方，坡比较缓。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版（2024）七上第一章等高线地形图：同一幅图等高距相同，等高线密集处坡陡，稀疏处坡缓',
    },
    verify: V,
  },
  {
    id: 'q.geog.maps-contour-topography.12',
    topic_id: 'geog.maps-contour-topography',
    role: 'practice',
    question_type: 'match_pairs',
    prompt: '做不同的事要选不同的地图。请把每件事和最合适的地图配对。',
    left_items: [
      { id: 'l1', label: '到陌生城市，想知道坐哪路公交车' },
      { id: 'l2', label: '登山前，想看哪条路坡比较缓' },
      { id: 'l3', label: '想知道我国各省的位置和省会' },
      { id: 'l4', label: '想了解一个地区一年的气温和降水' },
    ],
    right_options: [
      { id: 'r2', label: '等高线地形图' },
      { id: 'r4', label: '气候图' },
      { id: 'r5', label: '世界人口分布图' },
      { id: 'r1', label: '城市交通图' },
      { id: 'r3', label: '中国政区图' },
    ],
    correct_pairs: [
      { left_id: 'l1', right_id: 'r1' },
      { left_id: 'l2', right_id: 'r2' },
      { left_id: 'l3', right_id: 'r3' },
      { left_id: 'l4', right_id: 'r4' },
    ],
    misconception_hint: '世界人口分布图和这四件事都不对应，是干扰项。',
    solving_tip: '先想清楚要查什么信息：路线、坡度、行政区，还是天气？再找能显示这类信息的地图。',
    explanation:
      '①找公交线路要看城市交通图（l1配r1）。②判断坡缓坡陡要看等高线地形图（l2配r2）。③查各省位置和省会要看中国政区图（l3配r3）。④了解气温和降水要看气候图（l4配r4）。⑤世界人口分布图是干扰项。',
    pitfall_summary: '没有一幅地图能回答所有问题。要根据需要选择合适的地图。',
    core_understanding: '地图种类很多，要根据用途选择合适的地图，这是生活中很实用的地理本领。',
    extension_tip: '追问：手机导航地图放大后，比例尺变大还是变小？（答：变大，显示的范围更小，内容更详细。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '人教版（2024）七上第一章地图的选择：交通图查线路，地形图看坡度，政区图查行政区，气候图看气温降水',
    },
    verify: V,
  },
];

export const TOPIC_PACK: SeedTopicPack = {
  packId: 'geog-g7a-earth-maps-pack',
  topics: TOPICS,
  dependencies: DEPENDENCIES,
  questions: QUESTIONS,
};
