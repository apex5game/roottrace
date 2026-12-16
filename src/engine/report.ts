import type {
  Question,
  RootTraceDataset,
  VerifyStatus,
} from '../schema/index.ts';
import { getMinimalWeakFrontier } from './engine.ts';
import {
  buildIndexedGraph,
  getProperHardAncestors,
  selectRetestQuestions,
  topologicalSortSubset,
} from './graph.ts';
import type {
  AnsweredQuestionReview,
  AnswerSubmission,
  DiagnosticReport,
  DiagnosticSession,
  EvidenceItem,
  NodeEvaluationStatus,
  RemediationStep,
  TraceGraphEdge,
  TraceGraphNode,
} from './types.ts';

function formatGradeLabel(grade: number, stage: string): string {
  const cnNums: Record<number, string> = {
    1: '一',
    2: '二',
    3: '三',
    4: '四',
    5: '五',
    6: '六',
    7: '七',
    8: '八',
    9: '九',
  };
  return `${stage}${cnNums[grade] ?? grade}年级`;
}

export function formatStudentSubmission(question: Question, sub: AnswerSubmission): string {
  switch (sub.kind) {
    case 'skip':
      return '暂时不会（主动跳过）';
    case 'flag_question':
      return `反映题目不清楚${sub.reason ? `（${sub.reason}）` : ''}`;
    case 'numeric':
      return sub.rawInput.trim() || '（未填写）';
    case 'fill_blank':
      return sub.rawInput.trim() || '（未填写）';
    case 'true_false':
      return sub.selectedBoolean ? '判断为：对（✓）' : '判断为：错（✗）';
    case 'choice': {
      if (question.question_type === 'choice') {
        const opt = question.options.find((o) => o.key === sub.selectedOption);
        return opt ? `${opt.key}. ${opt.label}` : sub.selectedOption;
      }
      return sub.selectedOption;
    }
    case 'multi_choice': {
      if (question.question_type === 'multi_choice') {
        if (sub.selectedOptions.length === 0) return '（未勾选）';
        return sub.selectedOptions
          .map((k) => {
            const opt = question.options.find((o) => o.key === k);
            return opt ? `${opt.key}. ${opt.label}` : k;
          })
          .join('；');
      }
      return sub.selectedOptions.join('、');
    }
    case 'step_order': {
      if (question.question_type === 'step_order') {
        return sub.orderedIds
          .map((id, i) => {
            const item = question.items.find((it) => it.id === id);
            return `${i + 1}) ${item?.label ?? id}`;
          })
          .join(' → ');
      }
      return sub.orderedIds.join(' → ');
    }
    case 'match_pairs': {
      if (question.question_type === 'match_pairs') {
        if (sub.pairs.length === 0) return '（未完成配对）';
        return sub.pairs
          .map((p) => {
            const l = question.left_items.find((x) => x.id === p.left_id)?.label ?? p.left_id;
            const r = question.right_options.find((x) => x.id === p.right_id)?.label ?? p.right_id;
            return `${l} ⇔ ${r}`;
          })
          .join('；');
      }
      return sub.pairs.map((p) => `${p.left_id}⇔${p.right_id}`).join('；');
    }
    case 'error_spot': {
      if (question.question_type === 'error_spot') {
        const sIdx = question.steps.findIndex((s) => s.id === sub.selectedStepId);
        const sLabel = sIdx >= 0 ? `第${sIdx + 1}步出错` : sub.selectedStepId;
        const opt = question.correction_options.find((o) => o.key === sub.selectedCorrection);
        const cLabel = opt ? `${opt.key}. ${opt.label}` : sub.selectedCorrection;
        return `${sLabel}；订正选 ${cLabel}`;
      }
      return `${sub.selectedStepId} -> ${sub.selectedCorrection}`;
    }
  }
}

/**
 * Unified, parent-friendly formatter for displaying the canonical answer of any question type.
 */
export function formatCorrectAnswer(question: Question): string {
  switch (question.question_type) {
    case 'numeric_or_fraction':
      return question.unit ? `${question.correct_value} ${question.unit}` : question.correct_value;
    case 'choice': {
      const opt = question.options.find((o) => o.key === question.correct_option);
      return opt ? `${opt.key}. ${opt.label}` : question.correct_option;
    }
    case 'multi_choice': {
      return question.correct_options
        .map((k) => {
          const opt = question.options.find((o) => o.key === k);
          return opt ? `${opt.key}. ${opt.label}` : k;
        })
        .join('；');
    }
    case 'fill_blank':
      return question.accepted_answers.join(' 或 ');
    case 'true_false':
      return question.correct_boolean ? '对（说法/解法正确 ✓）' : '错（说法/解法有误 ✗）';
    case 'step_order':
      return question.correct_order
        .map((id, i) => {
          const item = question.items.find((it) => it.id === id);
          return `第${i + 1}步：${item?.label ?? id}`;
        })
        .join(' → ');
    case 'match_pairs':
      return question.correct_pairs
        .map((cp) => {
          const l = question.left_items.find((x) => x.id === cp.left_id)?.label ?? cp.left_id;
          const r = question.right_options.find((x) => x.id === cp.right_id)?.label ?? cp.right_id;
          return `${l} ⇔ ${r}`;
        })
        .join('；');
    case 'error_spot': {
      const errIdx = question.steps.findIndex((s) => s.id === question.error_step_id);
      const stepTag = errIdx >= 0 ? `第${errIdx + 1}步（${question.steps[errIdx].label}）最先出错` : question.error_step_id;
      const opt = question.correction_options.find((o) => o.key === question.correct_option);
      return `${stepTag}；正确订正为 ${opt ? `${opt.key}. ${opt.label}` : question.correct_option}`;
    }
  }
}

export interface RootProgressItem {
  topicId: string;
  topicName: string;
}

/**
 * How the root weaknesses found by an earlier report on the same entry look in a newer report.
 * When the earlier run found no confirmed root (e.g. the child pressed "这题不会" on everything, which
 * marks topics unstable rather than weak), the topics of its remediation steps are compared instead.
 */
export interface RootProgressComparison {
  previousReportId: string;
  previousGeneratedAtIso: string;
  /** Old roots now confirmed mastered (directly, or pruned because a later topic was mastered). */
  resolved: RootProgressItem[];
  /** Old roots still weak or unstable this time. */
  remaining: RootProgressItem[];
  /** Old roots the new diagnosis did not reach (e.g. stopped early). */
  unchecked: RootProgressItem[];
}

export function compareWithPreviousReport(
  previous: DiagnosticReport,
  current: DiagnosticReport,
): RootProgressComparison | null {
  if (previous.entryTopicId !== current.entryTopicId) {
    return null;
  }
  const trackedIds =
    previous.rootWeakTopicIds.length > 0
      ? previous.rootWeakTopicIds
      : [...new Set(previous.remediationSteps.map((s) => s.topicId))];
  if (trackedIds.length === 0) {
    return null;
  }
  const masteredNow = new Set([...current.masteredTopicIds, ...current.inferredMasteredTopicIds]);
  const stillWeakNow = new Set([
    ...current.rootWeakTopicIds,
    ...current.weakTopicIds,
    ...current.unstableTopicIds,
  ]);
  const nameOf = (id: string) =>
    previous.traceNodes.find((n) => n.topicId === id)?.name ??
    previous.remediationSteps.find((s) => s.topicId === id)?.topicName ??
    id;

  const comparison: RootProgressComparison = {
    previousReportId: previous.reportId,
    previousGeneratedAtIso: previous.generatedAtIso,
    resolved: [],
    remaining: [],
    unchecked: [],
  };
  for (const id of trackedIds) {
    const item = { topicId: id, topicName: nameOf(id) };
    // Mastering a later topic prunes its hard ancestors to inferred_mastered, so those count as fixed too.
    if (masteredNow.has(id)) {
      comparison.resolved.push(item);
    } else if (stillWeakNow.has(id)) {
      comparison.remaining.push(item);
    } else {
      comparison.unchecked.push(item);
    }
  }
  return comparison;
}

export function buildDiagnosticReport(
  dataset: RootTraceDataset,
  session: DiagnosticSession,
  generatedAtIso: string = new Date().toISOString(),
): DiagnosticReport {
  const graph = buildIndexedGraph(dataset, session.config.strictSignedOnly);
  const entryTopic = graph.topics.get(session.entryTopicId);
  if (!entryTopic) {
    throw new Error(`Entry topic "${session.entryTopicId}" missing from eligible graph`);
  }

  const effectiveStatus = new Map<string, NodeEvaluationStatus>();
  for (const [id, st] of Object.entries(session.nodeStates)) {
    effectiveStatus.set(id, st.status === 'testing' ? 'unstable' : st.status);
  }

  const softHintTopicIds: string[] = [];
  const hardWeakStates: Record<string, (typeof session.nodeStates)[string]> = {};

  for (const [id, st] of Object.entries(session.nodeStates)) {
    const eff = effectiveStatus.get(id)!;
    if (st.probedViaSoftFrom) {
      if (eff === 'weak' || eff === 'unstable') {
        softHintTopicIds.push(id);
      }
    } else {
      hardWeakStates[id] = { ...st, status: eff };
    }
  }

  const minimalWeakIds = getMinimalWeakFrontier(graph, hardWeakStates);
  const rootWeakTopicIds = minimalWeakIds.filter((w) => {
    const incoming = graph.incomingHard.get(w) ?? [];
    return incoming.every((dep) => effectiveStatus.get(dep.from) !== 'untested');
  });

  const effectiveRoots = rootWeakTopicIds.length > 0 ? rootWeakTopicIds : minimalWeakIds;
  const isCompleteLocalization =
    session.terminationReason === 'entry_mastered' ||
    (session.terminationReason === 'localized_roots' &&
      rootWeakTopicIds.length === minimalWeakIds.length);

  if (effectiveRoots.length > 0) {
    const ancOfEntryOrWeak = new Set<string>();
    for (const [id, st] of effectiveStatus.entries()) {
      if (st === 'weak' && !session.nodeStates[id]?.probedViaSoftFrom) {
        for (const a of getProperHardAncestors(graph, id)) {
          ancOfEntryOrWeak.add(a);
        }
      }
    }

    for (const [id, st] of effectiveStatus.entries()) {
      if (st !== 'untested' || !ancOfEntryOrWeak.has(id)) continue;
      const ancs = getProperHardAncestors(graph, id);
      const hasWeakRootBelow = effectiveRoots.some((r) => ancs.has(r));
      if (hasWeakRootBelow) {
        effectiveStatus.set(id, 'inferred_affected');
      }
    }
  }

  const weakTopicIds: string[] = [];
  const unstableTopicIds: string[] = [];
  const masteredTopicIds: string[] = [];
  const inferredMasteredTopicIds: string[] = [];

  for (const [id, st] of effectiveStatus.entries()) {
    if (session.nodeStates[id]?.probedViaSoftFrom) continue;
    if (st === 'weak') weakTopicIds.push(id);
    else if (st === 'unstable') unstableTopicIds.push(id);
    else if (st === 'mastered') masteredTopicIds.push(id);
    else if (st === 'inferred_mastered') inferredMasteredTopicIds.push(id);
  }

  const traceSet = new Set<string>([session.entryTopicId]);
  for (const [id, st] of effectiveStatus.entries()) {
    if (
      st === 'weak' ||
      st === 'unstable' ||
      st === 'mastered' ||
      st === 'inferred_affected' ||
      softHintTopicIds.includes(id)
    ) {
      traceSet.add(id);
    }
  }
  for (const r of effectiveRoots) {
    for (const dep of graph.incomingHard.get(r) ?? []) {
      const st = effectiveStatus.get(dep.from);
      if (st === 'inferred_mastered' || st === 'mastered') {
        traceSet.add(dep.from);
      }
    }
  }

  const sortedTraceIds = topologicalSortSubset(graph, traceSet);
  const traceNodes: TraceGraphNode[] = sortedTraceIds.map((id) => {
    const t = graph.topics.get(id)!;
    return {
      topicId: id,
      name: t.name,
      grade: t.grade,
      stage: t.stage,
      status: effectiveStatus.get(id) ?? 'untested',
      isRootWeakness: effectiveRoots.includes(id),
      isSoftHint: softHintTopicIds.includes(id),
      isEntry: id === session.entryTopicId,
      verify: t.verify,
    };
  });

  const traceEdges: TraceGraphEdge[] = [];
  for (const u of sortedTraceIds) {
    const outAll = [
      ...(graph.outgoingHard.get(u) ?? []),
      ...(graph.outgoingSoft.get(u) ?? []),
    ];
    for (const dep of outAll) {
      if (traceSet.has(dep.to)) {
        traceEdges.push({
          from: dep.from,
          to: dep.to,
          strength: dep.strength,
          reason: dep.reason,
          verify: dep.verify,
        });
      }
    }
  }

  let signedCount = 0;
  let blindSolvedCount = 0;
  let lowestTierUsed: VerifyStatus = 'teacher_signed';
  for (const n of traceNodes) {
    if (n.verify.status === 'teacher_signed') {
      signedCount += 1;
    } else if (n.verify.status === 'blind_solved') {
      blindSolvedCount += 1;
      if (lowestTierUsed === 'teacher_signed') {
        lowestTierUsed = 'blind_solved';
      }
    } else {
      lowestTierUsed = 'unverified';
    }
  }

  let headline = '';
  let summaryDetail = '';
  const terminationReason = session.terminationReason ?? 'localized_roots';

  if (terminationReason === 'entry_mastered') {
    headline = `太棒了！「${entryTopic.name}」掌握得很扎实，前面的基础也没有漏洞。`;
    summaryDetail = `孩子连续答对了「${entryTopic.name}」的两道测试题，系统据此确认底下 ${inferredMasteredTopicIds.length} 个前置基础点也已过关，不用再花时间重复刷旧题。`;
  } else if (effectiveRoots.length > 0) {
    const rootNames = effectiveRoots.map((id) => {
      const t = graph.topics.get(id)!;
      return `${formatGradeLabel(t.grade, t.stage)}的「${t.name}」`;
    });
    if (isCompleteLocalization) {
      headline =
        effectiveRoots.length === 1 && effectiveRoots[0] === session.entryTopicId
          ? `前面的基础都挺稳，孩子只是卡在当前这一节「${entryTopic.name}」本身。`
          : `「${entryTopic.name}」总出错，根源在${rootNames.join('与')}。`;
      summaryDetail =
        effectiveRoots[0] === session.entryTopicId
          ? `顺着知识链往下查了一圈，前面的必备基础孩子都已掌握。不用翻出低年级课本从头补，直接看下方「${entryTopic.name}」的一分钟讲义，把这一节练透即可。`
          : `顺着前置基础一层层往下查发现：更早的基础是稳的，但从${rootNames.join('、')}这一步开始没吃透，后面的新课就像盖楼缺了地基。先别急着刷「${entryTopic.name}」，按下面排好的顺序从第 1 步往上补，事半功倍。`;
    } else {
      headline = `本次已追查到${rootNames.join('、')}，建议休息一下再从这一步继续往下测。`;
      summaryDetail = `为了不让孩子太累，做满 ${session.answers.length} 题后已自动结束本轮测试；目前已排除 ${masteredTopicIds.length + inferredMasteredTopicIds.length} 个没问题的基础点。`;
    }
  } else if (unstableTopicIds.length > 0) {
    const uNames = unstableTopicIds
      .slice(0, 2)
      .map((id) => `「${graph.topics.get(id)?.name ?? id}」`);
    headline = `${uNames.join('、')}时对时错（发挥不太稳），先别急着当成“没学会”。`;
    summaryDetail = `测试中出现了“两道题一对一错”、跳过或作答过快的情况，多半是审题不仔细或一时没想起来。没有发现明显的旧知识断层，看一眼下方讲义里的避坑提醒，换一天再测一次就好。`;
  } else {
    headline = `已完成「${entryTopic.name}」排查。`;
    summaryDetail = `共完成 ${session.answers.length} 道题。`;
  }

  const questionLookup = new Map<string, Question>();
  for (const q of dataset.questions) {
    questionLookup.set(q.id, q);
  }

  const evidenceItems: EvidenceItem[] = [];
  const allQuestionReviews: AnsweredQuestionReview[] = [];

  session.answers.forEach((ans, idx) => {
    const topic = graph.topics.get(ans.topicId);
    const question = questionLookup.get(ans.questionId);
    if (!topic || !question) return;

    const studentLabel = ans.isRapidGuess
      ? `${formatStudentSubmission(question, ans.submission)}（点选过快，可能靠猜）`
      : formatStudentSubmission(question, ans.submission);
    const correctLabel = formatCorrectAnswer(question);

    allQuestionReviews.push({
      orderIndex: idx + 1,
      topicId: topic.id,
      topicName: topic.name,
      grade: topic.grade,
      isCorrect: ans.isCorrect && !ans.isRapidGuess,
      isSkippedOrFlagged:
        ans.submission.kind === 'skip' || ans.submission.kind === 'flag_question',
      question,
      studentAnswerLabel: studentLabel,
      correctAnswerLabel: correctLabel,
      misconception: ans.misconception,
      explanation: question.explanation,
      coreUnderstanding: question.core_understanding,
    });

    if (ans.isCorrect && !ans.isRapidGuess) return;
    const st = effectiveStatus.get(ans.topicId);
    if (st !== 'weak' && st !== 'unstable') return;

    evidenceItems.push({
      topicId: topic.id,
      topicName: topic.name,
      grade: topic.grade,
      nodeStatus: st,
      questionId: question.id,
      question,
      prompt: question.prompt,
      studentAnswerLabel: studentLabel,
      correctAnswerLabel: correctLabel,
      misconception: ans.misconception,
      explanation: question.explanation,
      coreUnderstanding: question.core_understanding,
    });
  });

  const remediationCandidateSet = new Set<string>();
  for (const id of sortedTraceIds) {
    const st = effectiveStatus.get(id);
    if (
      st === 'weak' ||
      st === 'inferred_affected' ||
      (st === 'unstable' && !session.nodeStates[id]?.probedViaSoftFrom)
    ) {
      remediationCandidateSet.add(id);
    }
  }

  const orderedRemediationIds = topologicalSortSubset(graph, remediationCandidateSet);
  const askedInSession = new Set(session.answers.map((a) => a.questionId));
  const remediationSteps: RemediationStep[] = orderedRemediationIds.map((id, idx) => {
    const topic = graph.topics.get(id)!;
    const pair = graph.questionsByTopic.get(id)!;
    const st = effectiveStatus.get(id)!;

    // Verify with a question the child has not seen in this diagnosis (nor, if possible, before).
    const { retest: retestQ, alternates } = selectRetestQuestions(
      pair,
      askedInSession,
      session.questionExposure,
    );

    const outHard = graph.outgoingHard.get(id) ?? [];
    const relevantEdge = outHard.find((d) => remediationCandidateSet.has(d.to));

    let roleInPath: RemediationStep['roleInPath'] = 'weak_link';
    if (effectiveRoots.includes(id)) roleInPath = 'root_weakness';
    else if (st === 'unstable') roleInPath = 'unstable_check';
    else if (st === 'inferred_affected') roleInPath = 'affected_bridge';
    else if (id === session.entryTopicId) roleInPath = 'entry_retest';

    let whyThisStep = relevantEdge
      ? `${relevantEdge.reason}（先打通这一步，下一节「${graph.topics.get(relevantEdge.to)?.name ?? ''}」才学得顺）`
      : `这是最初测的目标章节，把前面的铺垫补好后，做对下面这道验收题就算彻底过关啦！`;

    if (st === 'unstable') {
      whyThisStep = `孩子在这一节一会做对一会做错，基础其实差不多有了，花 5 分钟看看下面的避坑提醒就能稳住。`;
    }

    return {
      stepNumber: idx + 1,
      topicId: id,
      topicName: topic.name,
      grade: topic.grade,
      stage: topic.stage,
      roleInPath,
      whyThisStep,
      masteryStandard: topic.mastery,
      studyGuide: topic.study_guide,
      retestQuestion: retestQ,
      retestQuestionId: retestQ.id,
      retestQuestionPrompt: retestQ.prompt,
      retestQuestionAnswerLabel: formatCorrectAnswer(retestQ),
      retestQuestionExplanation: retestQ.explanation,
      retestQuestionCoreUnderstanding: retestQ.core_understanding,
      retestAlternateIds: alternates.map((q) => q.id),
      verify: topic.verify,
    };
  });

  const retestAdvice: string[] = [
    `写给家长：一次小测试只看“眼下哪一步卡住了”，请不要拿结果给孩子贴“粗心”或“笨”的标签。`,
    `补学节奏：每天只做补学清单里的 1 小步（看一分钟讲义 + 做 1 道验收题，不超过 15 分钟），稳扎稳打最有效。`,
  ];
  if (unstableTopicIds.length > 0) {
    const names = unstableTopicIds.map((id) => `「${graph.topics.get(id)?.name ?? id}」`).join('、');
    retestAdvice.push(
      `发挥波动：${names} 这次表现不太稳定，建议隔一两天、精神好的时候单独重测一次。`,
    );
  }
  if (softHintTopicIds.length > 0) {
    const sNames = softHintTopicIds.map((id) => `「${graph.topics.get(id)?.name ?? id}」`).join('、');
    retestAdvice.push(
      `顺带巩固：相关知识点 ${sNames} 也有点生疏，学完主路线后可以顺手看一眼。`,
    );
  }

  const nodesDirectlyTested = Object.values(session.nodeStates).filter(
    (s) => s.questionIdsAsked.length > 0,
  ).length;

  return {
    reportId: `rep-${session.sessionId}`,
    subject: entryTopic.subject,
    dataVersion: session.dataVersion,
    generatedAtIso,
    entryTopicId: session.entryTopicId,
    entryTopicName: entryTopic.name,
    terminationReason,
    isCompleteLocalization,
    trustSummary: {
      lowestTierUsed,
      signedCount,
      blindSolvedCount,
    },
    headline,
    summaryDetail,
    rootWeakTopicIds: effectiveRoots,
    weakTopicIds,
    unstableTopicIds,
    softHintTopicIds,
    masteredTopicIds,
    inferredMasteredTopicIds,
    traceNodes,
    traceEdges,
    evidenceItems,
    allQuestionReviews,
    remediationSteps,
    retestAdvice,
    stats: {
      questionsAnswered: session.answers.length,
      elapsedSec: session.elapsedSec,
      nodesDirectlyTested,
      nodesPrunedByMastery: inferredMasteredTopicIds.length,
    },
  };
}
