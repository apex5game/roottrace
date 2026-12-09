# RootTrace · 溯源诊断（中小学跨年级查漏补缺与精讲平台）

> **孩子新课总出错，别急着罚抄重刷整章——先花 8 分钟顺着知识链找到“最早卡壳的那一步”，缺哪补哪。**  
> An auditable, local-first, parent-friendly K12 prerequisite diagnostic & micro-learning platform (Math · English · Physics).

[![Online Live](https://img.shields.io/badge/🚀%20在线直接使用-apex5game.github.io%2Froottrace-059669)](https://apex5game.github.io/roottrace/)
[![License: Code MIT](https://img.shields.io/badge/Code-MIT-0f766e.svg)](./LICENSE)
[![License: Data CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-0284c7.svg)](./LICENSE-DATA)
[![Architecture: Pure Static](https://img.shields.io/badge/Backend-Zero%20Server%20%2F%20100%25%20Local-f59e0b.svg)](#四-部署指南含-github-actions-自动部署详细步骤)

---

## 🚀 在线直接使用（无需下载与部署）

不想自己折腾环境或部署的家长、同学和老师，**直接点开下方官方在线网址即可免费使用**（手机、平板、电脑及微信内打开均已适配）：

👉 **立即打开使用：[https://apex5game.github.io/roottrace/](https://apex5game.github.io/roottrace/)**

- **零门槛**：点开即测、即看讲义与全题库详解，无需安装任何软件、无需注册账号。
- **隐私安心**：网站为纯静态页面，孩子的答题记录与报告仅保存在您自己的手机/电脑本地，绝不上传任何服务器。

---

**RootTrace（溯源诊断）** 是一款完全开源、纯静态零后端的中小学跨学段查漏补缺与自学精讲工具。很多时候孩子初中题反复做错，真正的病根藏在一两年前的某个前置基础上（例如：*初二一次函数不会，病根在小学五年级异分母通分；初三宾语从句总错，病根在小学没分清 `be` 动词和助动词 `do`；初二压强浮力发懵，病根在面积体积单位换算*）。

本项目通过**可解释的先修图谱回溯引擎**帮孩子在 8–10 分钟内定位底层病根，并为**每一个知识点配备「七步结构化自学教案（大白话原理 · 必背口诀 · 标准步骤 · 分步例题 · 正误对比 · 易错与家长妙招 · 自我检查问答）」**，为**每一道题配备「标准答案 + 审题破题口 + 分步详解与验算 + 干扰项与易错排雷 + 底层核心理解 + 举一反三追问」全套深度精讲**。

---

## 目录

- [一、 核心特性与题库规模](#一-核心特性与题库规模)
- [二、 使用说明（家长怎么用 · 孩子怎么学 · 老师怎么审）](#二-使用说明家长怎么用--孩子怎么学--老师怎么审)
- [三、 本地开发与常用命令](#三-本地开发与常用命令)
- [四、 部署指南（含 GitHub Actions 自动部署详细步骤）](#四-部署指南含-github-actions-自动部署详细步骤)
- [五、 项目目录与架构说明](#五-项目目录与架构说明)
- [六、 如何扩充新知识点与题目](#六-如何扩充新知识点与题目)
- [七、 开源许可证与数据洁净声明](#七-开源许可证与数据洁净声明)

---

## 一、 核心特性与题库规模

### 1. 三大学科跨学段全覆盖图谱（共 145 讲 · 314 条先修连线 · 1,305 道深度精讲题）

| 学科 | 覆盖学段 | 核心知识链条 | 规模统计 |
| :--- | :--- | :--- | :--- |
| **数学** | 小学一–六年级 → 初中七–九年级 | **数与代数函数链**：20/100以内加减与表内乘除余数/多位数乘除与万以上大数/常见量 → 四则运算律/小数乘除/因数质数/生活中的负数/字母与百分数 → 分数初步/公因数公倍数/分数四则/比与正反比例及比例尺 → 有理数/实数根式/整式与幂运算 → 一元一次方程/方程组/不等式组 → 函数的概念与一次函数 → 乘法公式因式分解/分式方程 → 二次根式/一元二次方程与韦达定理 → 反比例与二次函数建模<br>**几何与统计概率链**：长方圆体与面积体积/图形运动（轴对称·平移·90°旋转）/数对与方向距离 → 平行垂直/三线八角/线段度分秒 → 全等/轴对称将军饮马/等腰勾股 → 多边形与平行四边形/矩形菱形正方形 → 旋转与中心对称/相似/圆与切线长内切圆正多边形/锐角三角函数/投影与三视图 + 平均数统计图 → 统计调查与频数分布直方图 → 数据的分析（方差、四分位数与箱线图） → 概率初步（列表法与树状图） | **76 讲 · 684 题** |
| **英语** | 小学三/四–六年级 → 初中七–九年级 | **语音词法与句型链**：自然拼读音素辨析 → 冠词/指示代词/数词序数词/所有格/时间方位介词 → 人称/物主/反身/不定代词 → 可数不可数名词 → 祈使句/`be` 与助动词 `do` 分工/频度副词与选择疑问句/`There be` → 简单句骨架/分词形容词与构词法/比较等级 → 主谓一致<br>**时态语态与复合句链**：现在进行/一般现在/一般过去/一般将来/过去进行/现在完成六大核心时态 → 被动语态/非谓语/情态推测/`used to` 三维辨析 → 5W1H 疑问词与陈述语序 → 形式主语宾语 `It`（含 `It is/was ... that ...` 主语从句） → 感叹句/结果目的/时间条件状语从句/宾语从句/定语从句 → 简单句·并列句·复合句综合辨析 | **37 讲 · 333 题** |
| **物理** | 初中八–九年级（全 22 章满覆盖） | **测量、声光与热学主线**：单位换算与刻度尺停表天平读数/参照物 → 声现象三特性与波形 → 温度计/熔化沸腾与六种物态变化 → 光的直线传播反射平面镜折射 → 凸透镜成像与视力矫正 → 分子动理论/内能与比热容 $Q=cm\Delta t$ → 四冲程热机与热值热效率<br>**力学、电磁与现代物理主线**：速度与 $s\text{-}t$ 图 → 质量密度 → 力的作用效果三要素与弹簧测力计 → 重力弹力摩擦力 → 牛顿第一定律与惯性 → 二力平衡与二力合成 → 固液大气与流体压强 → 浮力阿基米德 → 功功率机械能与杠杆滑轮效率 + 两种电荷与电流方向 → 串并联/电阻变阻器/欧姆定律 → 电功率/焦耳热/伏安法实验 → 生活用电（相线/中性线/保护线） → 电磁感应电机与电磁波核能 | **32 讲 · 288 题** |

### 2. 八种互动题型、七步结构化教案与五维深度精讲配套
- **8 种防瞎猜互动题型**：诊断单选题（每个错误项绑定具体错因）、多选概念辨析题、计算/分数触控键盘题（内置手机友好的分数线 `/` 与负号 `-` 面板）、关键词/词形填空题、**判断正误正误判断题**、**步骤/英语语序点按排序题**、**概念/条件一对一配对题**、**分步找错与订正辨析题**。
- **七步结构化微教案**：145 讲全部配齐 **💡 大白话原理 + 📌 核心公式与规则 + ✅ 标准做题步骤 + ✏️ 原创分步例题示范 + 🔍 错误与正确写法对比（❌ 常见错写 vs ✅ 正确写法） + ⚠️ 易错坑与家长陪练妙招 + 🎯 自我检查快问快答（点击揭晓答案）**。
- **凡有题必有五维深度精讲**：1,305 道题（每节 9 道多角度递进题）全部配齐 **✅ 标准答案 + 🔍 审题破题口（第一眼抓什么） + 📝 分步推导与自检验算 + 🧭 干扰项逐一排雷与高频易错提醒 + 💡 底层核心理解 + 🚀 举一反三·家长追问检验**；单选正确项在 A–D 间均匀分布、判断题对错大致各半，避免孩子“找规律猜题”。
- **隐私零上传架构**：不注册、不登录、无后端数据库、无第三方统计追踪，所有公式字体（KaTeX）与矢量配图（分数条、数轴、直角坐标系）100% 本地同源打包，数据仅保存在用户本机浏览器 `localStorage`，支持一键清空。

---

## 二、 使用说明（家长怎么用 · 孩子怎么学 · 老师怎么审）

### 1. 给家长的「三步省心用法」
1. **选学科与起点（找漏洞）**：
   - 打开顶部导航 **「找漏洞（选起点）」**，先切换 **数学 / 英语 / 物理**。
   - 挑孩子最近作业或小测丢分最多的那一节点击 **「测这一节」**；若拿不准从哪测起，直接点击页面上方的 **「推荐起点」** 按钮即可顺着整条知识链往下摸底。
2. **孩子答题时的「三不原则」（最关键！）**：
   - 孩子做题期间（约 8–10 分钟，最多不超过 24 题），请家长务必做到 **不提示、不催促、不责备**。
   - 遇到没学过或想不起来的题，鼓励孩子直接点击 **「这题不会，看答案解析」**——如果家长在旁边提示帮孩子选对了，系统会误判这节已经掌握并自动跳过底下关联的基础，反而漏掉真正的病根。
   - 答题页默认开启 **「每题答完立刻看答案与解析」**（也可在右上角取消勾选切换为全部答完统一复盘），中途有事可随时点左上角 **「先存起来，待会儿接着做」**。
3. **看报告卡，按顺序每天 15 分钟顺藤补漏**：
   - 测完自动生成 **「补学报告卡」**：看清一句话病根结论，**不要直接重刷最难的那一章**，而是严格按报告排好的 **「第 1 步（最底层的病根）→ 第 2 步 → …」** 由浅入深补。
   - 每一步都内嵌了 **「一分钟讲义」** 和 **「家长陪练小妙招」**（告诉您问孩子哪一句话就能检验真懂假懂），学完当场做下面的 **「过关验收题」**（点击即可展开标准答案与详解）。
   - 点击右上角 **「保存报告长图」** 可生成高清长图（手机/微信内长按图片即可存相册打印或发给家人），也可点击 **「保存备份文件」** 导出 `.json` 档案。

### 2. 给孩子的「四步轻松搞懂法」
1. **直接去「学讲义 · 看题库详解」自主预习或复习**：不用先做测试，随时可在左侧挑选任意一节。
2. **先读七步结构化教案**：从「大白话原理」「核心公式口诀」「例题示范」到「❌/✅ 错误与正确写法对比」，先点开「自我检查快问快答」测测自己懂没懂。
3. **动手练透本节 9 道配套题**：每节均配齐「基础理解 + 变式确认 + 7 道多角度举一反三」（涵盖生活情境、逆向思维、概念配对、分步找错订正与步骤拆解；家长陪读也可点右上角 **「展开本节全部答案与解析」**）。
4. **看懂「底层核心理解」与「举一反三追问」当小老师**：读懂解析下方的核心规律后，由爸爸妈妈照着卡片最底部的 **「家长追问检验」** 问一句变式题——能答上来并讲明白，就是真学会了。

### 3. 「知识关系地图」与「老师审题入口」用法
- **知识关系地图**：可视化展示小学到初中的先修依赖网络（实线 = 必会前置基础，虚线 = 辅助巩固基础）。点击任意方框即可高亮它的完整前置链与后续链，并在右侧同步阅读讲义与题目详解；做完测试后还可切换 **「叠加刚才的测试结果」** 直观查看红/黄/绿掌握分布。
- **老师审题入口（独立盲解工作台）**：专为一线教师与学科志愿者设计。在提交作答前完全隐藏预设答案（真·盲解），做完自动比对标准答案并一键导出结构化审题签字单（Markdown / JSON），无需配置 Git 即可参与开源题库把关署名。

---

## 三、 本地开发与常用命令

### 环境准备
- **Node.js** `>= 20.0.0`（推荐 Node 22 LTS）
- **pnpm** `>= 9.0.0`（如未安装可执行 `npm install -g pnpm`）

### 三步本地运行

```bash
# 1. 克隆仓库并安装依赖
git clone https://github.com/apex5game/roottrace.git
cd roottrace
pnpm install

# 2. 启动本地热更新开发服务器（默认访问 http://localhost:5173）
pnpm dev

# 3. 构建生产静态站点并本地预览生产包
pnpm run build
pnpm preview
```

### 全部工程脚本说明

| 命令 | 作用说明 |
| :--- | :--- |
| `pnpm dev` | 启动 Vite 本地开发服务器 |
| `pnpm run build:data` | 从 `scripts/seed/*.ts` 模块重新生成并校验 `data/*.json` 四份静态数据文件（加 `--check` 参数即 `pnpm exec tsx scripts/build-dataset.ts --check`，只校验不写文件） |
| `pnpm run verify:data` | 运行图谱 Schema、唯一 ID、DAG 无环、必填先修理由、精确有理数答案自动验算，并统计答案分布（防止“总选 B”之类的规律猜题） |
| `pnpm run typecheck` | 执行 `tsconfig.engine.json`（强制引擎零 DOM 依赖）与全仓严格 TypeScript 类型检查 |
| `pnpm test` | 运行 Vitest 校验器单测与数学/英语/物理模拟学生答题轨迹回归测试 |
| `pnpm run build` | 类型检查通过后打包生成纯静态 `dist/` 目录（代码与 KaTeX 字体自动分块打包） |
| `pnpm run check` | **一键全检流水线**：依次执行 `verify:data` → `typecheck` → `test` → `build` |

---

## 四、 部署指南（含 GitHub Actions 自动部署详细步骤）

RootTrace 是 **100% 纯静态前端应用（零后端、零数据库、零环境变量要求）**，且已在 [`vite.config.ts`](./vite.config.ts) 中配置 `base: './'` 相对路径打包 + 纯页内状态导航。这意味着构建产出的 `dist/` 文件夹无论部署在**域名根目录**还是 **`/<仓库名>/` 二级子路径**下，均不会出现白屏、刷新 404 或字体丢失。

### 方式一：GitHub Actions 自动部署到 GitHub Pages（推荐 · 免费全自动）

仓库已内置两条开箱即用的 GitHub Actions 工作流：
- **质量门禁 CI**（[`.github/workflows/ci.yml`](./.github/workflows/ci.yml)）：每次 Push 或提交 PR 自动校验图谱无环、数学答案正确性、零 DOM 类型约束、回归测试与构建。
- **自动发布 Pages**（[`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml)）：每当代码合入或推送至 `main` 分支，自动执行数据核验与测试，通过后打包 `./dist` 并发布到 GitHub Pages。

#### 首次开启只需 3 步：

**第 1 步：将代码推送到你的 GitHub 仓库 `main` 分支**

```bash
git add .
git commit -m "feat: initial release of RootTrace multi-subject diagnostic platform"
git branch -M main
git push -u origin main
```

**第 2 步：在 GitHub 仓库网页开启 Pages 的 Actions 部署源（关键步骤！）**

1. 打开你的 GitHub 仓库页面，点击顶部导航栏的 **`Settings`**（设置）。
2. 在左侧菜单栏找到并点击 **`Pages`**（位于 *Code and automation* 分组下）。
3. 在 **`Build and deployment`** -> **`Source`** 下拉框中，将默认的 `Deploy from a branch` 修改为 **`GitHub Actions`**（无需选择分支或保存，选中即刻生效）。

**第 3 步：触发并查看线上地址**

1. 点击仓库顶部的 **`Actions`** 标签页：
   - 如果你在第 2 步之前就已经推送过代码，可点击左侧 **`Deploy Static Site to GitHub Pages`**，再点击右侧 **`Run workflow`** -> **`Run workflow`** 手动触发首次部署；
   - 此后每次 `git push` 到 `main` 分支都会**全自动触发构建与上线**！
2. 等待约 40–60 秒图标变为绿色 `✓` 后，在 `deploy` 任务卡片下方（或 `Settings -> Pages` 顶部）即可看到线上访问地址：
   - 默认二级路径地址：`https://<你的GitHub用户名>.github.io/<仓库名>/`（例如 `https://apex5game.github.io/roottrace/`）
   - 如需绑定自定义域名，直接在 `Settings -> Pages -> Custom domain` 填入域名即可，无需改动任何代码。

> **常见排错提示**：
> - 若 Actions 报错 `Error: Get Pages site failed / HttpError: Not Found`：说明还没完成上方「第 2 步」，请前往 `Settings -> Pages -> Source` 切换为 **`GitHub Actions`** 后重新运行即可。
> - 若 Fork 仓库后 Actions 默认未启用：进入仓库 `Actions` 页面点击绿色按钮 `I understand my workflows, go ahead and enable them` 即可。

---

### 方式二：Cloudflare Pages / Vercel / Netlify 部署（国内访问速度更佳）

登录 Cloudflare Pages、Vercel 或 Netlify 控制台，连接你的 GitHub 仓库，填入以下构建参数即可一键自动部署：

| 配置项 | 填写值 |
| :--- | :--- |
| **Framework Preset（框架预设）** | `Vite` |
| **Build Command（构建命令）** | `pnpm run build`（或 `pnpm run check` 附带自动验题） |
| **Build Output Directory（输出目录）** | `dist` |
| **Node.js Version（环境变量 `NODE_VERSION`）** | `22` |

---

### 方式三：自有服务器 / 校园内网 Nginx 离线静态部署

因为所有公式字体与题库均已本地打包进 `dist/`，非常适合学校机房或家庭局域网零外网离线部署：

```bash
# 1. 在本地或构建机生成静态文件
pnpm install --frozen-lockfile
pnpm run build

# 2. 将生成的 dist/ 目录上传至服务器，例如 /var/www/roottrace
```

配套 `Nginx` 配置示例（`/etc/nginx/conf.d/roottrace.conf`）：

```nginx
server {
    listen 80;
    server_name roottrace.your-school.edu.cn;

    root /var/www/roottrace;
    index index.html;

    # 开启 gzip 加速静态资源传输
    gzip on;
    gzip_types text/plain text/css application/json application/javascript font/woff2 image/svg+xml;

    # 带哈希指纹的静态资源长效缓存
    location /assets/ {
        expires 365d;
        add_header Cache-Control "public, immutable";
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

---

## 五、 项目目录与架构说明

```text
roottrace/
├─ data/                       # [CC BY 4.0] 标准纯静态 JSON 数据层（外部工具可直接导入）
│  ├─ manifest.json            # 数据版本号、学科描述与许可元信息
│  ├─ topics.json              # 145 个细粒度知识点（含课标引用、过关标准与七步结构化教案 study_guide）
│  ├─ dependencies.json        # 314 条有向先修边（区分 hard 必会 / soft 辅助，每条必含教学 reason）
│  └─ questions.json           # 1305 道八题型原创深度精讲题（每节 9 道；含矢量配图、五维解析与自动验算断言）
├─ src/
│  ├─ schema/                  # Zod 数据模型、BigInt 精确有理数/代数验算器、DAG 有向无环检测器
│  ├─ engine/                  # [零 DOM 依赖纯函数包] 自适应回溯诊断引擎与家长报告卡生成器
│  └─ web/                     # Vite + React 19 + Tailwind CSS v4 + KaTeX + Cytoscape.js 前端视图
│     ├─ components/
│     │  ├─ HomeView.tsx                   # 首页：三学科切换、家长/孩子使用指南、章节入口与本地记录管理
│     │  ├─ QuizView.tsx                   # 答题端：边测边学即时解析、防秒选拦截、跳过与单题存疑保护
│     │  ├─ StudyCenterView.tsx            # 自学与题库精讲中心：七步结构化教案 + 九题递进训练 + 一键全解
│     │  ├─ ReportCardView.tsx             # 家长一页报告卡：病根定位、内嵌讲义、验收题详解、高清长图导出
│     │  ├─ GraphExplorerView.tsx          # 知识关系地图：Cytoscape 层级图、前置/后续链路高亮
│     │  ├─ WorkbenchView.tsx              # 老师审题工作台：隐藏答案独立盲解、生成签字回执
│     │  ├─ QuestionInteractiveControls.tsx # 八种互动题型统一输入、配对/分步找错面板与触控数字板组件
│     │  ├─ QuestionSolutionCard.tsx       # 标准答案 + 破题口 + 分步详解 + 选项/易错排雷 + 核心理解 + 变式追问卡片
│     │  └─ StudyGuideBox.tsx              # 知识点七步结构化教案（含例题示范、正误对比与自我检查）卡片
├─ scripts/
│  ├─ seed/                    # 按学科模块拆分的题库与深度解析源码（含 validate-slice.ts 分片核验器）
│  ├─ build-dataset.ts         # 合并校验并生成 data/*.json 的构建脚本
│  └─ verify-data.ts           # CI 数据完整性、图无环与数学答案精确核验 CLI
├─ tests/                      # Vitest 数据校验器单测与跨学科模拟学生轨迹回归测试
├─ docs/                       # 数据规范 · 原创出题版权三道关 · 教师审核指南 · 全学段官方教材大纲与缺失清单 (curriculum/)
├─ .github/                    # GitHub Actions (ci.yml / deploy-pages.yml) 与 Issue / PR 模板
├─ LICENSE                     # MIT 许可证（全部软件源码）
└─ LICENSE-DATA                # CC BY 4.0 许可证（data/ 下全部图谱、讲义与原创题库）
```

---

## 六、 如何扩充新知识点与题目

1. 在 `scripts/seed/` 下对应学科文件（或新建学科文件并在 [`scripts/build-dataset.ts`](./scripts/build-dataset.ts) 中引入）添加：
   - **知识点（`Topic`）**：填写稳定的英文语义 ID、学段年级、过关标准及完整的七步 `study_guide`（大白话原理、必背口诀 `core_rules`、做题步骤 `steps`、例题示范 `worked_example`、正误对比 `mistake_contrast`、易错坑与家长妙招、自我检查 `quick_checks`）。
   - **先修连线（`Dependency`）**：明确 `hard`（缺了后面无法学会，允许引擎向上安全剪枝）或 `soft`（辅助巩固，绝不跨边剪枝），并写明教学理由 `reason`。
   - **配套精讲题（`Question`）**：每节建议配齐 `primary`、`confirm` 与 7 道多角度 `practice` 原创题（涵盖 8 类题型中的至少 5 类，且含 `match_pairs` 或 `error_spot`），写明五维解析字段（`solving_tip`、`explanation`、`pitfall_summary`、`core_understanding`、`extension_tip`）与能真实验算答案的 `math_check` 断言；单选正确项在 A–D 间均匀分布，排序题卡片与配对题右栏须打乱编写。
2. 运行以下命令重新生成 `data/*.json` 并执行全套自动核验：
   ```bash
   pnpm run build:data
   pnpm run check
   ```
3. 更多细节请查阅：
   - [数据格式与互导规范 (`docs/data-spec.md`)](./docs/data-spec.md)
   - [原创出题与版权三道关 (`docs/question-authoring-guide.md`)](./docs/question-authoring-guide.md)
   - [教师三级审核指南 (`docs/teacher-review-guide.md`)](./docs/teacher-review-guide.md)

---

## 七、 开源许可证与数据洁净声明

- **双许可证架构**：
  - 仓库内所有软件源码、诊断算法、校验脚本与前端组件采用 **[MIT License](./LICENSE)**；
  - `data/` 目录下的全部知识图谱、先修关系、自学讲义与原创诊断题采用 **[CC BY 4.0（署名 4.0 国际）](./LICENSE-DATA)**，欢迎学校、教师与教育开发者在保留署名的前提下自由复用、改编与集成。
- **Clean-Room 原创声明**：本项目未导入任何带 `NC`（非商业）限制的第三方图谱数据，所有题目与讲义均基于公开课程标准知识框架独立原创编写，并经自动化脚本精确验算核对。
