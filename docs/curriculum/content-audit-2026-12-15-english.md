# 英语讲义与解析大白话改写记录（2026-12-15）

> 改写对象：英语全部 37 讲（14 个种子文件：`english-data.ts`、`english-part1-extra.ts`、`english-part2-extra.ts` 与 11 个 `english-*-pack.ts`）。
> 本次修改都写在 `scripts/seed/` 里，`data/*.json` 由 `pnpm run build:data` 重新生成。
> 数据版本：`0.0.6-beta`。全库 214 讲、440 条先修边、2,133 道题，题目数量与答案均未改动。

---

## 一、做了什么

| 工作 | 内容 |
| :--- | :--- |
| 统一写法 | 按 [writing-style.md](./writing-style.md) 改写英语全部教案（`study_guide`）和每道题的讲解文字：`explanation`、`solving_tip`、`pitfall_summary`、`core_understanding`、`extension_tip`、`misconception_hint` 与错误选项的 `misconception`。写法与 v0.0.6 改写后的化学、生物、地理、历史一致：去掉“① 读懂句意：”“② 剖析词性：”这类步骤标签，保留 ①②③ 分步，每步用一两句白话说清在做什么。 |
| 保留内容 | 每个错误选项仍逐一说明错在哪、孩子为什么会这么选；现在完成时、宾语从句、被动语态等课本术语保留，第一次出现时用半句话解释。 |
| 不改动的部分 | 题干、选项、答案、可接受答案、排序与配对、找错步骤、`math_check`、`verify`、先修边与知识点元数据。 |

## 二、校验结果

| 检查 | 结果 |
| :--- | :--- |
| `scripts/check-prose-only-diff.ts`（对比改写前的 `ae2551e`） | 1,919 个讲解字段有改动；**只改了讲解文字**，答案、选项、题干与验算断言完全一致；单选、多选和找错题的解析仍覆盖原来讲到的每个选项字母；0 处公式改动 |
| `pnpm run audit:readability` | 英语 步骤标签 **407 → 0**、术语腔 **76 → 0**、超过 90 单位的长句 **9 → 0**；基线已同步下调，之后只降不升 |
| `pnpm run build:data` / `build-dataset.ts --check` | 通过，种子源码与 `data/*.json` 一致 |
| 人工抽查 | 随机抽取 5 题与 1 讲教案通读：语法判断正确、错误选项均有说明、无“他/她”指代孩子 |

## 三、改写中发现、留待单独修正的题目

改写只动讲解文字，下列题目涉及题干或答案本身，**本次没有改动**，留待单独核对修正：

| 位置 | 问题 |
| :--- | :--- |
| `q.eng.articles-demonstratives.9`（找错题） | 把“—What are those under the chair? —Those are my new shoes.”判为错误步骤。这句话在语法上是对的，课本只是更推荐用 They are... 回答。把正确句子当成错误，容易误导孩子，建议换一个真正有错的步骤。 |
| `q.eng.present-perfect.1` | 前半句默认“到现在为止去过三次”，但如果语境是已经结束的一段过去时间，went three times 也说得通。建议在题干里补一句限定语境。 |
| `q.eng.indefinite-pronouns.5` | 如果剩下的苹果只有一部分是绿的，用 others 也合乎语法；标准答案默认剩下的全是绿的。建议题干写明“其余的都是”。 |
| `q.eng.past-continuous-when-while.9` | 选项 C（While Dad watched...）在自然英语里也能成立，只是 B 更明确表达“正在进行”。建议调整 C 让答案唯一。 |
| 情态动词推测题（`english-mid9-it-modals-pack.ts` 中关于物品归属的推断） | “Linda 生病在家”并不能逻辑上排除她把东西落在别处。解析已改为“说话人的判断”，题干可考虑补充条件。 |

## 四、后续修正（2026-12-16）

上表 5 处已逐一修正，答案字母均不变：

| 位置 | 修正 |
| :--- | :--- |
| `q.eng.articles-demonstratives.9` | 第三步改为真正有错的“—What are those under the chair? —It is my new shoes.”（问句是复数 those，答句却用 It is），订正仍选 C（They are my new shoes.），解析与错因同步改写。 |
| `q.eng.present-perfect.1` | 题干加上 So far（到目前为止），前半空只能用现在完成时，D（went; went）错得明确。 |
| `q.eng.indefinite-pronouns.5` | 题干写明“篮子里的苹果只有红色和绿色两种”，剩下的 18 个全是绿的，必须用 the others。 |
| `q.eng.past-continuous-when-while.9` | 选项 C 改为两个时态对调的 While Dad watched the news, the phone was suddenly ringing.，与正确答案 B 区分清楚。 |
| `q.eng.modals-inference-polite.9` | 第 2 步把“确凿证据”改为“说话人作出判断的理由”，不再把“生病在家”说成逻辑上的绝对证明。 |
