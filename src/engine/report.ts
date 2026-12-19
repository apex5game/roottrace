import type {
  Question,
  RootTraceDataset,
} from '../schema/index.ts';
import { getMinimalWeakFrontier } from './engine.ts';
import {
  buildIndexedGraph,
  getProperHardAncestors,
  isFreshDiagnosticPair,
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

const RAPID_RESPONSE_NOTE = '（这题答得比较快。可以再做一道同类题，确认是否掌握。）';
const FAMILY_REPORT_ADVICE = '这次只看这几道题里的表现。想接着练，可以从报告里的建议开始。';
const LEGACY_RAPID_RESPONSE_NOTE = '（点选过快，可能靠猜）';
const LEGACY_FAMILY_REPORT_ADVICE =
  '写给家长：一次小测试只看“眼下哪一步卡住了”，请不要拿结果给孩子贴“粗心”或“笨”的标签。';

/** Update fixed older report text only when displaying it; back-ups retain the original record. */
export function reportAnswerLabelForDisplay(label: string): string {
  return label.endsWith(LEGACY_RAPID_RESPONSE_NOTE)
    ? label.slice(0, -LEGACY_RAPID_RESPONSE_NOTE.length) + RAPID_RESPONSE_NOTE
    : label;
}

export function reportAdviceForDisplay(advice: string): string {
  return advice === LEGACY_FAMILY_REPORT_ADVICE ? FAMILY_REPORT_ADVICE : advice;
}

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
  /** Two independently answered, fresh questions covering both diagnostic slots. */
  resolved: RootProgressItem[];
  inferred: RootProgressItem[];
  limited: RootProgressItem[];
  /** Old roots still weak or unstable this time. */
  remaining: RootProgressItem[];
  /** Old roots the new diagnosis did not reach (e.g. stopped early). */
  unchecked: RootProgressItem[];
}

export function pendingChecks(comparison?: RootProgressComparison): RootProgressItem[] {
  if (!comparison) return [];
  return [...comparison.inferred, ...comparison.unchecked, ...comparison.limited, ...comparison.remaining];
}

export function compareWithPreviousReport(
  previous: DiagnosticReport,
  current: DiagnosticReport,
): RootProgressComparison | null {
  if (previous.entryTopicId !== current.entryTopicId || previous.dataVersion !== current.dataVersion ||
      Date.parse(previous.generatedAtIso) > Date.parse(current.generatedAtIso)) {
    return null;
  }
  const trackedIds =
    previous.rootWeakTopicIds.length > 0
      ? previous.rootWeakTopicIds
      : [...new Set(previous.remediationSteps.map((s) => s.topicId))];
  const topics = new Map(pendingChecks(previous.comparison).map((item) => [item.topicId, item]));
  for (const id of trackedIds) {
    topics.set(id, {
      topicId: id,
      topicName: previous.traceNodes.find((n) => n.topicId === id)?.name ??
        previous.remediationSteps.find((s) => s.topicId === id)?.topicName ?? id,
    });
  }
  if (!topics.size) return null;
  const previouslySeen = new Set([
    ...(previous.previouslySeenIds ?? []),
    ...(previous.allQuestionReviews ?? []).map((r) => r.question.id),
  ]);
  return compareTopics(previous, current, [...topics.values()], previouslySeen);
}

function compareTopics(
  previous: Pick<DiagnosticReport, 'reportId' | 'generatedAtIso'>,
  current: DiagnosticReport,
  topics: RootProgressItem[],
  previouslySeen: ReadonlySet<string>,
): RootProgressComparison {
  const stillWeakNow = new Set([
    ...current.rootWeakTopicIds,
    ...current.weakTopicIds,
    ...current.unstableTopicIds,
  ]);

  const comparison: RootProgressComparison = {
    previousReportId: previous.reportId,
    previousGeneratedAtIso: previous.generatedAtIso,
    resolved: [],
    inferred: [],
    limited: [],
    remaining: [],
    unchecked: [],
  };
  for (const item of topics) {
    const id = item.topicId;
    if (current.masteredTopicIds.includes(id)) {
      const repeated = current.allQuestionReviews?.some(
        (r) => r.topicId === id && previouslySeen.has(r.question.id),
      );
      if (current.verifiedPairTopicIds?.includes(id) && !repeated) comparison.resolved.push(item);
      else comparison.limited.push(item);
    } else if (current.inferredMasteredTopicIds.includes(id)) {
      comparison.inferred.push(item);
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
  const graph = buildIndexedGraph(dataset);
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
  // A mixed result anywhere below a candidate leaves the origin unresolved.
  // Keep the weak node in the study plan, never promote it to a root by default.
  const effectiveRoots = session.targetedRetest ? [] : minimalWeakIds.filter((id) =>
    [...getProperHardAncestors(graph, id)].every((ancestor) => {
      const status = hardWeakStates[ancestor]?.status;
      return status === 'mastered' || status === 'inferred_mastered' || status === 'skipped';
    }),
  );
  const isCompleteLocalization =
    session.terminationReason === 'entry_mastered' ||
    (!session.targetedRetest && session.terminationReason === 'localized_roots' &&
      minimalWeakIds.length > 0 &&
      effectiveRoots.length === minimalWeakIds.length &&
      !Object.values(hardWeakStates).some((node) => node.status === 'unstable'));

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
  const skippedTopicIds: string[] = [];

  for (const [id, st] of effectiveStatus.entries()) {
    if (session.nodeStates[id]?.probedViaSoftFrom) continue;
    if (st === 'weak') weakTopicIds.push(id);
    else if (st === 'unstable') unstableTopicIds.push(id);
    else if (st === 'mastered') masteredTopicIds.push(id);
    else if (st === 'inferred_mastered') inferredMasteredTopicIds.push(id);
    else if (st === 'skipped') skippedTopicIds.push(id);
  }

  const verifiedPairTopicIds = masteredTopicIds.filter((id) => {
    const pair = graph.questionsByTopic.get(id)!;
    const asked = session.nodeStates[id].questionIdsAsked;
    const questions = [pair.primary, pair.confirm, ...pair.extras].filter((q) => asked.includes(q.id));
    return isFreshDiagnosticPair(questions, session.questionExposure ?? {});
  });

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
      if (st === 'inferred_mastered' || st === 'mastered' || st === 'skipped') {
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
          reason: dep.dispute_note ?? dep.reason,
          probe_only: dep.probe_only,
          verify: dep.verify,
        });
      }
    }
  }

  let headline = '';
  let summaryDetail = '';
  const terminationReason = session.terminationReason ?? 'localized_roots';

  const namesOf = (ids: string[]) =>
    ids.map((id) => `「${graph.topics.get(id)!.name}」`).join('、');
  const pending = sortedTraceIds.filter((id) => unstableTopicIds.includes(id));
  if (terminationReason === 'entry_mastered') {
    headline = `「${entryTopic.name}」这次两题都答对了。`;
    const prerequisites = getProperHardAncestors(graph, entryTopic.id).size;
    summaryDetail = prerequisites
      ? `还有 ${prerequisites} 个前置知识点未直接测。请结合平时的作业，单独复测有疑问的部分。`
      : '本次只检查了这一节的两道题，可以隔天再试一道同类题。';
    if (!verifiedPairTopicIds.includes(session.entryTopicId)) {
      summaryDetail += '可以先看这次的作答，再用没做过的同类题确认这一节。';
    }
  } else if (session.targetedRetest) {
    headline = `「${entryTopic.name}」本次定向复测尚未通过。`;
    summaryDetail = '本次只检查了这一节。请对照下方作答记录复习，需要排查前置基础时可以重新诊断。';
  } else if (terminationReason === 'question_limit_reached' || terminationReason === 'time_limit_reached') {
    headline = `已到${terminationReason === 'time_limit_reached' ? '时间' : '题量'}上限，本次尚未完成定位。`;
    summaryDetail = `已作答 ${session.answers.length} 题。` +
      (minimalWeakIds.length ? `${namesOf(minimalWeakIds)}的两道题都没答对。` : '') +
      (pending.length ? `休息后建议先确认${namesOf(pending.slice(0, 1))}。` : '建议休息后再测。');
  } else if (pending.length) {
    headline = minimalWeakIds.length
      ? `${namesOf(minimalWeakIds)}的两道题都没答对，还有知识点待确认。`
      : `「${entryTopic.name}」还需要再确认。`;
    summaryDetail = `${namesOf(pending.slice(0, 2))}的作答证据不足。建议先换题确认${namesOf(pending.slice(0, 1))}，再决定从哪里补起。`;
  } else if (effectiveRoots.length && isCompleteLocalization) {
    const roots = effectiveRoots.map((id) => {
      const t = graph.topics.get(id)!;
      return `${formatGradeLabel(t.grade, t.stage)}的「${t.name}」`;
    });
    headline = `本次建议先补${roots.join('与')}。`;
    summaryDetail = '这些知识点各有两题没答对。请先看下方的答题记录，再按顺序补学和验收。';
  } else {
    headline = `「${entryTopic.name}」尚未完成定位。`;
    summaryDetail = '建议结合答题记录，先确认前置知识点。';
  }

  if (skippedTopicIds.length && terminationReason !== 'entry_mastered') {
    summaryDetail += `另有 ${skippedTopicIds.length} 个前置点没有测试，不能据此判断是否掌握。`;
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
      ? `${formatStudentSubmission(question, ans.submission)}${RAPID_RESPONSE_NOTE}`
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
    if (!session.nodeStates[id]?.probedViaSoftFrom &&
        (st === 'weak' || st === 'inferred_affected' || st === 'unstable')) {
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
      ? relevantEdge.dispute_note ??
        `${relevantEdge.reason}（先打通这一步，下一节「${graph.topics.get(relevantEdge.to)?.name ?? ''}」才学得顺）`
      : '先看讲义，再用下面的验收题检查这一步，隔天可以换题复测。';

    if (st === 'unstable') {
      whyThisStep = '这次作答还不足以判断掌握情况。先独立做一道同类题，再决定是否需要补学。';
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
    FAMILY_REPORT_ADVICE,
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

  const report: DiagnosticReport = {
    reportId: `rep-${session.sessionId}`,
    verifiedPairTopicIds,
    previouslySeenIds: Object.keys(session.questionExposure ?? {}),
    subject: entryTopic.subject,
    dataVersion: session.dataVersion,
    generatedAtIso,
    entryTopicId: session.entryTopicId,
    entryTopicName: entryTopic.name,
    terminationReason,
    isCompleteLocalization: isCompleteLocalization &&
      (terminationReason !== 'entry_mastered' || verifiedPairTopicIds.includes(entryTopic.id)),
    headline,
    summaryDetail,
    rootWeakTopicIds: effectiveRoots,
    weakTopicIds,
    unstableTopicIds,
    softHintTopicIds,
    masteredTopicIds,
    inferredMasteredTopicIds,
    skippedTopicIds,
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
  const target = session.targetedRetest;
  if (target && (!target.dataVersion || target.dataVersion === report.dataVersion) &&
      Date.parse(target.generatedAtIso) <= Date.parse(generatedAtIso)) {
    const topics = new Map(target.pending?.map((item) => [item.topicId, item]));
    topics.set(entryTopic.id, { topicId: entryTopic.id, topicName: entryTopic.name });
    report.comparison = compareTopics(target, report, [...topics.values()], new Set(target.seenIds));
    report.previouslySeenIds = [...new Set([...report.previouslySeenIds!, ...(target.seenIds ?? [])])];
  }
  return report;
}
