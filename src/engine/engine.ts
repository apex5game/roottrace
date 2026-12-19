import {
  equalsRational,
  normalizeMathInput,
  parseStudentRational,
  type Question,
  type RootTraceDataset,
} from '../schema/index.ts';
import {
  buildIndexedGraph,
  getBackwardCone,
  getMaxHardDepthInPool,
  getProperHardAncestors,
  selectDiagnosticQuestions,
  type IndexedGraph,
} from './graph.ts';
import type {
  AnswerRecord,
  AnswerSubmission,
  DiagnosticConfig,
  DiagnosticSession,
  NodeEvaluationStatus,
  NodeSessionState,
  QuestionExposure,
} from './types.ts';

export const DEFAULT_DIAGNOSTIC_CONFIG: DiagnosticConfig = {
  maxQuestions: 24,
  maxDurationSec: 720,
  minResponseMs: 2500,
  enableAnchorJump: true,
  probeSoftWhenRooted: true,
};

export interface GradedSubmission {
  isCorrect: boolean;
  isRapidGuess: boolean;
  isUnsimplifiedEquivalent?: boolean;
  misconception?: string;
}

/**
 * Pure grading function supporting all 6 RootTrace question types.
 */
export function gradeQuestionSubmission(
  question: Question,
  submission: AnswerSubmission,
  minResponseMs: number,
): GradedSubmission {
  if (submission.kind === 'skip' || submission.kind === 'flag_question') {
    return { isCorrect: false, isRapidGuess: false };
  }

  const isRapidGuess = minResponseMs > 0 && submission.responseMs < minResponseMs;

  switch (submission.kind) {
    case 'choice': {
      if (question.question_type !== 'choice') {
        throw new Error(`Submission kind "choice" does not match question "${question.id}"`);
      }
      const isCorrect = submission.selectedOption === question.correct_option;
      const chosenOpt = question.options.find((o) => o.key === submission.selectedOption);
      return {
        isCorrect,
        isRapidGuess,
        misconception: !isCorrect ? chosenOpt?.misconception : undefined,
      };
    }

    case 'multi_choice': {
      if (question.question_type !== 'multi_choice') {
        throw new Error(`Submission kind "multi_choice" does not match question "${question.id}"`);
      }
      const chosenSorted = [...new Set(submission.selectedOptions)].sort();
      const expectedSorted = [...question.correct_options].sort();
      const isCorrect =
        chosenSorted.length === expectedSorted.length &&
        chosenSorted.every((val, idx) => val === expectedSorted[idx]);

      if (isCorrect) {
        return { isCorrect: true, isRapidGuess };
      }

      // Collect specific misconceptions of wrongly selected options
      const wrongPickedNotes = submission.selectedOptions
        .filter((k) => !question.correct_options.includes(k))
        .map((k) => question.options.find((o) => o.key === k)?.misconception)
        .filter((m): m is string => Boolean(m));

      let misconception = wrongPickedNotes[0] ?? question.misconception_hint;
      if (!misconception && chosenSorted.every((k) => expectedSorted.includes(k))) {
        misconception = '已选选项正确，但漏选了其他同样符合条件的正确项';
      }

      return {
        isCorrect: false,
        isRapidGuess,
        misconception,
      };
    }

    case 'numeric': {
      if (question.question_type !== 'numeric_or_fraction') {
        throw new Error(`Submission kind "numeric" does not match question "${question.id}"`);
      }
      const expectedParsed = parseStudentRational(question.correct_value);
      const actualParsed = parseStudentRational(submission.rawInput);

      if (!expectedParsed || !actualParsed) {
        return {
          isCorrect: false,
          isRapidGuess,
          misconception: '输入格式无法识别或为空',
        };
      }

      const numericallyEqual = equalsRational(actualParsed.value, expectedParsed.value);
      if (!numericallyEqual) {
        const isOppositeSign =
          actualParsed.value.num === -expectedParsed.value.num &&
          actualParsed.value.den === expectedParsed.value.den &&
          expectedParsed.value.num !== 0n;
        return {
          isCorrect: false,
          isRapidGuess,
          misconception: isOppositeSign
            ? '数字大小算对了，但正负号正好相反（请留意去括号、移项或乘除变号规则）'
            : undefined,
        };
      }

      if (
        question.require_fraction_form &&
        normalizeMathInput(submission.rawInput).includes('.')
      ) {
        return {
          isCorrect: false,
          isRapidGuess,
          isUnsimplifiedEquivalent: true,
          misconception: '数值大小对了，但本题要求写成最简分数（如 3/4），不要写成小数',
        };
      }

      if ((question.require_simplified ?? true) && !actualParsed.isCanonicalSimplified) {
        return {
          isCorrect: false,
          isRapidGuess,
          isUnsimplifiedEquivalent: true,
          misconception: '数值大小相等，但分数尚未约分化为最简形式',
        };
      }

      return { isCorrect: true, isRapidGuess };
    }

    case 'fill_blank': {
      if (question.question_type !== 'fill_blank') {
        throw new Error(`Submission kind "fill_blank" does not match question "${question.id}"`);
      }
      const normalize = (s: string) => {
        // Unify full-width characters (１８ / Ａ / ＋), curly apostrophes, outer quotes/guillemets,
        // and spacing around math operators/% so "3a + 3", "0.9% 生理盐水", and "“南南合作”" grade identically.
        // Double quotes and CJK brackets (“” 《》 「」 『』) are stripped from each end on their own, so a
        // stray "秦岭”" still matches; single quotes only as a matched pair, so "students'" keeps its apostrophe.
        const trimmed = s
          .normalize('NFKC')
          .replace(/[‘’`´]/g, "'")
          .replace(/[−–—]/g, '-')
          .replace(/[⩽≦]/g, '≤')
          .replace(/[⩾≧]/g, '≥')
          .replace(/->/g, '→')
          .trim()
          .replace(/^["“”《「『]+|["“”》」』]+$/g, '')
          .trim()
          .replace(/^'+(.+?)'+$/, '$1')
          .trim()
          .replace(/\s+/g, ' ')
          .replace(/\s*([+\-*/%=×÷()<>≤≥→])\s*/g, '$1');
        return (question.case_sensitive ?? false) ? trimmed : trimmed.toLowerCase();
      };
      const userNorm = normalize(submission.rawInput);
      const isCorrect =
        userNorm.length > 0 && question.accepted_answers.some((ans) => normalize(ans) === userNorm);

      return {
        isCorrect,
        isRapidGuess,
        misconception: !isCorrect ? question.misconception_hint : undefined,
      };
    }

    case 'true_false': {
      if (question.question_type !== 'true_false') {
        throw new Error(`Submission kind "true_false" does not match question "${question.id}"`);
      }
      const isCorrect = submission.selectedBoolean === question.correct_boolean;
      return {
        isCorrect,
        isRapidGuess,
        misconception: !isCorrect ? question.misconception_hint : undefined,
      };
    }

    case 'step_order': {
      if (question.question_type !== 'step_order') {
        throw new Error(`Submission kind "step_order" does not match question "${question.id}"`);
      }
      const isCorrect =
        submission.orderedIds.length === question.correct_order.length &&
        submission.orderedIds.every((id, idx) => id === question.correct_order[idx]);

      return {
        isCorrect,
        isRapidGuess,
        misconception: !isCorrect
          ? (question.misconception_hint ?? '先后顺序颠倒，请对照标准步骤核对每一步的前后逻辑')
          : undefined,
      };
    }

    case 'match_pairs': {
      if (question.question_type !== 'match_pairs') {
        throw new Error(`Submission kind "match_pairs" does not match question "${question.id}"`);
      }
      const submittedMap = new Map<string, string>();
      for (const p of submission.pairs) {
        submittedMap.set(p.left_id, p.right_id);
      }
      const isCorrect =
        submittedMap.size === question.correct_pairs.length &&
        question.correct_pairs.every((cp) => submittedMap.get(cp.left_id) === cp.right_id);

      if (isCorrect) {
        return { isCorrect: true, isRapidGuess };
      }

      const wrongLabels = question.correct_pairs
        .filter((cp) => submittedMap.get(cp.left_id) !== cp.right_id)
        .map((cp) => question.left_items.find((l) => l.id === cp.left_id)?.label ?? cp.left_id);

      const prefix =
        wrongLabels.length > 0 ? `「${wrongLabels.slice(0, 2).join('」「')}」配对有误。` : '';
      return {
        isCorrect: false,
        isRapidGuess,
        misconception: `${prefix}${question.misconception_hint ?? '请逐项对照概念特征与对应条件重新核对'}`,
      };
    }

    case 'error_spot': {
      if (question.question_type !== 'error_spot') {
        throw new Error(`Submission kind "error_spot" does not match question "${question.id}"`);
      }
      const stepRight = submission.selectedStepId === question.error_step_id;
      const corrRight = submission.selectedCorrection === question.correct_option;
      if (stepRight && corrRight) {
        return { isCorrect: true, isRapidGuess };
      }

      if (!stepRight) {
        const pickedIdx = question.steps.findIndex((s) => s.id === submission.selectedStepId);
        const trueIdx = question.steps.findIndex((s) => s.id === question.error_step_id);
        const stepNote =
          pickedIdx >= 0 && trueIdx >= 0
            ? `第 ${pickedIdx + 1} 步并不是最先出错的地方（真正的首处漏洞在第 ${trueIdx + 1} 步）。`
            : '尚未找准最先出错的那一步。';
        return {
          isCorrect: false,
          isRapidGuess,
          misconception: `${stepNote}${question.misconception_hint ?? ''}`.trim(),
        };
      }

      const chosenOpt = question.correction_options.find(
        (o) => o.key === submission.selectedCorrection,
      );
      return {
        isCorrect: false,
        isRapidGuess,
        misconception: `已找准出错步骤，但订正方式有误：${
          chosenOpt?.misconception ?? question.misconception_hint ?? '请对照分步解析核对正确改法'
        }`,
      };
    }
  }
}

function resolveNodeFinalStatus(
  topicAnswers: readonly AnswerRecord[],
): 'mastered' | 'weak' | 'unstable' {
  if (topicAnswers.length < 2) {
    return 'unstable';
  }
  const [a1, a2] = topicAnswers;
  if (
    a1.submission.kind === 'flag_question' ||
    a2.submission.kind === 'flag_question' ||
    a1.submission.kind === 'skip' ||
    a2.submission.kind === 'skip'
  ) {
    return 'unstable';
  }

  if (a1.isRapidGuess || a2.isRapidGuess) return 'unstable';
  if (a1.isCorrect && a2.isCorrect) {
    return 'mastered';
  }

  if (!a1.isCorrect && !a2.isCorrect) {
    return 'weak';
  }

  return 'unstable';
}

export function getMinimalWeakFrontier(
  graph: IndexedGraph,
  nodeStates: Readonly<Record<string, NodeSessionState>>,
): string[] {
  const weakIds = Object.values(nodeStates)
    .filter((s) => s.status === 'weak')
    .map((s) => s.topicId);

  const weakSet = new Set(weakIds);
  return weakIds.filter((w) => {
    const ancestors = getProperHardAncestors(graph, w);
    for (const anc of ancestors) {
      if (weakSet.has(anc)) return false;
    }
    return true;
  });
}

export function selectNextTopicToProbe(
  graph: IndexedGraph,
  session: DiagnosticSession,
): { topicId: string; viaSoftFrom?: string } | null {
  const states = session.nodeStates;
  const isUntested = (id: string) => states[id]?.status === 'untested';

  // A soft hint must never start a second hard search outside the entry's chain.
  const wMin = getMinimalWeakFrontier(graph, Object.fromEntries(
    Object.entries(states).filter(([, state]) => !state.probedViaSoftFrom),
  ));

  if (wMin.length > 0) {
    const unvisitedPool = new Set<string>();
    for (const w of wMin) {
      for (const anc of getProperHardAncestors(graph, w)) {
        if (isUntested(anc)) {
          unvisitedPool.add(anc);
        }
      }
    }

    if (unvisitedPool.size > 0) {
      const maxDepth = getMaxHardDepthInPool(graph, unvisitedPool);

      if (session.config.enableAnchorJump && maxDepth > 4 && unvisitedPool.size >= 5) {
        const targetHalf = unvisitedPool.size / 2;
        let bestId: string | null = null;
        let bestScore = Number.POSITIVE_INFINITY;

        for (const candidate of unvisitedPool) {
          const candAncs = getProperHardAncestors(graph, candidate);
          let countInPool = 0;
          for (const a of candAncs) {
            if (unvisitedPool.has(a)) countInPool += 1;
          }
          if (countInPool === 0) continue;

          const topic = graph.topics.get(candidate);
          const anchorBonus = topic?.anchor ? 0.45 : 0;
          const distFromHalf = Math.abs(countInPool - targetHalf) - anchorBonus;

          if (distFromHalf < bestScore) {
            bestScore = distFromHalf;
            bestId = candidate;
          }
        }

        if (bestId) {
          return { topicId: bestId };
        }
      }

      const directCandidates: string[] = [];
      for (const w of wMin) {
        for (const dep of graph.incomingHard.get(w) ?? []) {
          if (isUntested(dep.from) && !directCandidates.includes(dep.from)) {
            directCandidates.push(dep.from);
          }
        }
      }

      if (directCandidates.length > 0) {
        directCandidates.sort((a, b) => {
          const ga = graph.topics.get(a)?.grade ?? 0;
          const gb = graph.topics.get(b)?.grade ?? 0;
          if (gb !== ga) return gb - ga;
          return a.localeCompare(b);
        });
        return { topicId: directCandidates[0] };
      }

      const fallback = Array.from(unvisitedPool).sort((a, b) => {
        const ga = graph.topics.get(a)?.grade ?? 0;
        const gb = graph.topics.get(b)?.grade ?? 0;
        if (gb !== ga) return gb - ga;
        return a.localeCompare(b);
      });
      return { topicId: fallback[0] };
    }
  }

  const unstableIds = Object.values(states)
    .filter((s) => s.status === 'unstable' && !s.probedViaSoftFrom)
    .map((s) => s.topicId);

  for (const u of unstableIds) {
    for (const dep of graph.incomingHard.get(u) ?? []) {
      if (isUntested(dep.from)) {
        return { topicId: dep.from };
      }
    }
  }

  // A midpoint jump can find a weak prerequisite on one branch while leaving a
  // sibling branch untouched. Check its highest independent node before soft hints.
  if (wMin.length) {
    let branch: string | undefined;
    let bestCoverage = 0;
    for (const id of getProperHardAncestors(graph, session.entryTopicId)) {
      if (!isUntested(id)) continue;
      const ancestors = getProperHardAncestors(graph, id);
      if (wMin.some((root) => ancestors.has(root))) continue;
      const coverage = 1 + [...ancestors].filter(isUntested).length;
      if (coverage > bestCoverage) {
        bestCoverage = coverage;
        branch = id;
      }
    }
    if (branch) return { topicId: branch };
  }

  if (
    session.config.probeSoftWhenRooted &&
    wMin.length > 0 &&
    session.answers.length <= session.config.maxQuestions - 4
  ) {
    const alreadySoftProbed = Object.values(states).filter((s) =>
      Boolean(s.probedViaSoftFrom),
    ).length;
    if (alreadySoftProbed < 1) {
      for (const w of wMin) {
        for (const dep of graph.incomingSoft.get(w) ?? []) {
          if (isUntested(dep.from)) {
            return { topicId: dep.from, viaSoftFrom: w };
          }
        }
      }
    }
  }

  return null;
}

export function createDiagnosticSession(
  dataset: RootTraceDataset,
  entryTopicId: string,
  partialConfig: Partial<DiagnosticConfig> = {},
  nowIso: string = new Date().toISOString(),
  questionExposure: QuestionExposure = {},
): DiagnosticSession {
  const config: DiagnosticConfig = {
    ...DEFAULT_DIAGNOSTIC_CONFIG,
    ...partialConfig,
  };

  const graph = buildIndexedGraph(dataset);
  const entryTopic = graph.topics.get(entryTopicId);
  if (!entryTopic) {
    const rawTopic = dataset.topics.find((t) => t.id === entryTopicId);
    if (!rawTopic) {
      throw new Error(`Entry topic "${entryTopicId}" does not exist in dataset`);
    }
    throw new Error(
      `Entry topic "${entryTopicId}" (${rawTopic.name}) has verify status "${rawTopic.verify.status}" and is not eligible for formal diagnosis`,
    );
  }

  const cone = getBackwardCone(graph, entryTopicId);
  const nodeStates: Record<string, NodeSessionState> = {};
  for (const id of cone) {
    nodeStates[id] = {
      topicId: id,
      status: id === entryTopicId ? 'testing' : 'untested',
      questionIdsAsked: [],
    };
  }

  // Keep only exposure of questions this session can actually ask (bounded localStorage size).
  const sessionExposure: Record<string, number> = {};
  for (const id of cone) {
    const pair = graph.questionsByTopic.get(id);
    if (!pair) continue;
    for (const q of [pair.primary, pair.confirm, ...pair.extras]) {
      const n = questionExposure[q.id];
      if (n && n > 0) sessionExposure[q.id] = n;
    }
  }

  const [firstQuestion] = selectDiagnosticQuestions(
    graph.questionsByTopic.get(entryTopicId)!,
    sessionExposure,
  );
  nodeStates[entryTopicId].questionIdsAsked.push(firstQuestion.id);

  return {
    sessionId: `rt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    subject: entryTopic.subject,
    dataVersion: dataset.manifest.data_version,
    entryTopicId,
    startedAtIso: nowIso,
    elapsedSec: 0,
    config,
    status: 'active',
    currentTopicId: entryTopicId,
    currentQuestionId: firstQuestion.id,
    nodeStates,
    answers: [],
    flaggedQuestionIds: [],
    questionExposure: sessionExposure,
  };
}

/** Fold in answers revealed during a pause without reclassifying already graded work. */
export function resumeDiagnosticSession(
  dataset: RootTraceDataset,
  session: DiagnosticSession,
  seen: QuestionExposure,
): DiagnosticSession {
  if (session.dataVersion !== dataset.manifest.data_version) {
    throw new Error('A session saved with a different dataset version cannot be resumed.');
  }
  const id = session.currentTopicId;
  if (!id || !session.currentQuestionId) return session;
  const answered = new Set(session.answers.map((a) => a.questionId));
  const exposure = { ...session.questionExposure };
  for (const q of dataset.questions) {
    if (session.nodeStates[q.topic_id] && seen[q.id] && !answered.has(q.id)) {
      exposure[q.id] = seen[q.id];
    }
  }
  const pair = buildIndexedGraph(dataset).questionsByTopic.get(id);
  if (!pair) throw new Error('当前章节已调整，请重新选择起点。');
  const next = selectDiagnosticQuestions(pair, exposure).find((q) => !answered.has(q.id))!;
  const state = session.nodeStates[id];
  const questionIdsAsked = [...state.questionIdsAsked.slice(0, -1), next.id];
  return {
    ...session,
    currentQuestionId: next.id,
    questionExposure: exposure,
    nodeStates: { ...session.nodeStates, [id]: { ...state, questionIdsAsked } },
  };
}

export function getCurrentQuestion(
  dataset: RootTraceDataset,
  session: DiagnosticSession,
): Question | null {
  if (session.status !== 'active' || !session.currentQuestionId) return null;
  return dataset.questions.find((q) => q.id === session.currentQuestionId) ?? null;
}

export function submitDiagnosticAnswer(
  dataset: RootTraceDataset,
  session: DiagnosticSession,
  submission: AnswerSubmission,
  elapsedSecOverride?: number,
  nowIso: string = new Date().toISOString(),
): DiagnosticSession {
  if (session.status !== 'active' || !session.currentTopicId || !session.currentQuestionId) {
    return session;
  }

  const graph = buildIndexedGraph(dataset);
  const question = dataset.questions.find((q) => q.id === session.currentQuestionId);
  if (!question) {
    throw new Error(`Current question "${session.currentQuestionId}" not found in dataset`);
  }

  const graded = gradeQuestionSubmission(question, submission, session.config.minResponseMs);
  const nextElapsedSec =
    elapsedSecOverride !== undefined
      ? elapsedSecOverride
      : session.elapsedSec + Math.max(1, Math.round(submission.responseMs / 1000));

  const record: AnswerRecord = {
    questionId: question.id,
    topicId: session.currentTopicId,
    role: question.role,
    submission,
    isCorrect: graded.isCorrect,
    isRapidGuess: graded.isRapidGuess,
    isUnsimplifiedEquivalent: graded.isUnsimplifiedEquivalent,
    misconception: graded.misconception,
    answeredAtIso: nowIso,
  };

  const nextAnswers = [...session.answers, record];
  const nextFlagged =
    submission.kind === 'flag_question' && !session.flaggedQuestionIds.includes(question.id)
      ? [...session.flaggedQuestionIds, question.id]
      : [...session.flaggedQuestionIds];

  const nextNodeStates: Record<string, NodeSessionState> = {};
  for (const [k, v] of Object.entries(session.nodeStates)) {
    nextNodeStates[k] = { ...v, questionIdsAsked: [...v.questionIdsAsked] };
  }

  const curNode = nextNodeStates[session.currentTopicId];
  const topicAnswers = nextAnswers.filter((a) => a.topicId === session.currentTopicId);
  const pair = graph.questionsByTopic.get(session.currentTopicId)!;

  const abortedCurrentNode =
    submission.kind === 'skip' || submission.kind === 'flag_question';

  if (!abortedCurrentNode && topicAnswers.length === 1) {
    if (nextAnswers.length >= session.config.maxQuestions) {
      curNode.status = 'unstable';
      return {
        ...session,
        elapsedSec: nextElapsedSec,
        status: 'completed',
        terminationReason: 'question_limit_reached',
        currentTopicId: null,
        currentQuestionId: null,
        nodeStates: nextNodeStates,
        answers: nextAnswers,
        flaggedQuestionIds: nextFlagged,
      };
    }
    if (nextElapsedSec >= session.config.maxDurationSec) {
      curNode.status = 'unstable';
      return {
        ...session,
        elapsedSec: nextElapsedSec,
        status: 'completed',
        terminationReason: 'time_limit_reached',
        currentTopicId: null,
        currentQuestionId: null,
        nodeStates: nextNodeStates,
        answers: nextAnswers,
        flaggedQuestionIds: nextFlagged,
      };
    }

    const [, confirmQuestion] = selectDiagnosticQuestions(pair, session.questionExposure);
    curNode.questionIdsAsked.push(confirmQuestion.id);
    return {
      ...session,
      elapsedSec: nextElapsedSec,
      currentQuestionId: confirmQuestion.id,
      nodeStates: nextNodeStates,
      answers: nextAnswers,
      flaggedQuestionIds: nextFlagged,
    };
  }

  const resolvedStatus: NodeEvaluationStatus = abortedCurrentNode
    ? 'unstable'
    : resolveNodeFinalStatus(topicAnswers);
  curNode.status = resolvedStatus;

  if (resolvedStatus === 'mastered' && !curNode.probedViaSoftFrom) {
    // Stop searching behind a successful probe to preserve the question budget.
    // Only paths supported by the questions can carry an inference of mastery.
    const hardAncestors = getProperHardAncestors(graph, session.currentTopicId);
    const supported = getProperHardAncestors(graph, session.currentTopicId, 'infer');
    for (const ancId of hardAncestors) {
      const ancState = nextNodeStates[ancId];
      if (ancState && (ancState.status === 'untested' || ancState.status === 'skipped')) {
        ancState.status = supported.has(ancId) ? 'inferred_mastered' : 'skipped';
        ancState.prunedByTopicId = session.currentTopicId;
      }
    }
  }

  if (session.currentTopicId === session.entryTopicId && resolvedStatus === 'mastered') {
    return {
      ...session,
      elapsedSec: nextElapsedSec,
      status: 'completed',
      terminationReason: 'entry_mastered',
      currentTopicId: null,
      currentQuestionId: null,
      nodeStates: nextNodeStates,
      answers: nextAnswers,
      flaggedQuestionIds: nextFlagged,
    };
  }

  const interimSession: DiagnosticSession = {
    ...session,
    elapsedSec: nextElapsedSec,
    nodeStates: nextNodeStates,
    answers: nextAnswers,
    flaggedQuestionIds: nextFlagged,
  };

  const nextProbe = session.targetedRetest ? null : selectNextTopicToProbe(graph, interimSession);
  if (!nextProbe) {
    return {
      ...interimSession,
      status: 'completed',
      terminationReason: 'localized_roots',
      currentTopicId: null,
      currentQuestionId: null,
    };
  }

  if (nextAnswers.length >= session.config.maxQuestions) {
    return {
      ...interimSession,
      status: 'completed',
      terminationReason: 'question_limit_reached',
      currentTopicId: null,
      currentQuestionId: null,
    };
  }

  if (nextElapsedSec >= session.config.maxDurationSec) {
    return {
      ...interimSession,
      status: 'completed',
      terminationReason: 'time_limit_reached',
      currentTopicId: null,
      currentQuestionId: null,
    };
  }

  const nextTopicState = nextNodeStates[nextProbe.topicId];
  const [nextFirstQuestion] = selectDiagnosticQuestions(
    graph.questionsByTopic.get(nextProbe.topicId)!,
    session.questionExposure,
  );
  nextTopicState.status = 'testing';
  if (nextProbe.viaSoftFrom) {
    nextTopicState.probedViaSoftFrom = nextProbe.viaSoftFrom;
  }
  nextTopicState.questionIdsAsked.push(nextFirstQuestion.id);

  return {
    ...interimSession,
    currentTopicId: nextProbe.topicId,
    currentQuestionId: nextFirstQuestion.id,
  };
}
