import type {
  Dependency,
  Question,
  RootTraceDataset,
  Topic,
  VerifyStatus,
} from '../schema/index.ts';
import type { QuestionExposure } from './types.ts';

export interface TopicQuestionPair {
  primary: Question;
  confirm: Question;
  extras: Question[];
}

export interface IndexedGraph {
  readonly topics: ReadonlyMap<string, Topic>;
  readonly incomingHard: ReadonlyMap<string, Dependency[]>;
  readonly incomingSoft: ReadonlyMap<string, Dependency[]>;
  readonly outgoingHard: ReadonlyMap<string, Dependency[]>;
  readonly outgoingSoft: ReadonlyMap<string, Dependency[]>;
  readonly questionsByTopic: ReadonlyMap<string, TopicQuestionPair>;
}

export function isVerifyEligible(status: VerifyStatus): boolean {
  return status === 'confirmed';
}

export function buildIndexedGraph(
  dataset: RootTraceDataset,
): IndexedGraph {
  const rawQuestionsByTopic = new Map<string, Question[]>();
  for (const q of dataset.questions) {
    if (!isVerifyEligible(q.verify.status)) continue;
    const list = rawQuestionsByTopic.get(q.topic_id) ?? [];
    list.push(q);
    rawQuestionsByTopic.set(q.topic_id, list);
  }

  const topics = new Map<string, Topic>();
  const questionsByTopic = new Map<string, TopicQuestionPair>();

  for (const t of dataset.topics) {
    if (!isVerifyEligible(t.verify.status)) continue;
    const qs = rawQuestionsByTopic.get(t.id) ?? [];
    const primary = qs.find((q) => q.role === 'primary');
    const confirm = qs.find((q) => q.role === 'confirm');
    if (!primary || !confirm) continue;
    const extras = qs.filter((q) => q.id !== primary.id && q.id !== confirm.id);
    topics.set(t.id, t);
    questionsByTopic.set(t.id, { primary, confirm, extras });
  }

  const incomingHard = new Map<string, Dependency[]>();
  const incomingSoft = new Map<string, Dependency[]>();
  const outgoingHard = new Map<string, Dependency[]>();
  const outgoingSoft = new Map<string, Dependency[]>();

  for (const id of topics.keys()) {
    incomingHard.set(id, []);
    incomingSoft.set(id, []);
    outgoingHard.set(id, []);
    outgoingSoft.set(id, []);
  }

  for (const dep of dataset.dependencies) {
    if (!isVerifyEligible(dep.verify.status)) continue;
    if (!topics.has(dep.from) || !topics.has(dep.to)) continue;
    if (dep.strength === 'hard') {
      incomingHard.get(dep.to)!.push(dep);
      outgoingHard.get(dep.from)!.push(dep);
    } else {
      incomingSoft.get(dep.to)!.push(dep);
      outgoingSoft.get(dep.from)!.push(dep);
    }
  }

  // Sort adjacency lists deterministically (closest higher grade first when backtracking)
  const sortDeps = (deps: Dependency[]) =>
    deps.sort((a, b) => {
      const ga = topics.get(a.from)?.grade ?? 0;
      const gb = topics.get(b.from)?.grade ?? 0;
      if (gb !== ga) return gb - ga;
      return a.from.localeCompare(b.from);
    });

  for (const list of incomingHard.values()) sortDeps(list);
  for (const list of incomingSoft.values()) sortDeps(list);

  return {
    topics,
    incomingHard,
    incomingSoft,
    outgoingHard,
    outgoingSoft,
    questionsByTopic,
  };
}

/**
 * Ranks a topic's questions for re-use: least-seen first, then (optionally) non-true/false first,
 * then original authoring order. The sort is stable, so with an empty exposure map the original
 * order is kept exactly.
 */
function rankByExposure(
  candidates: readonly Question[],
  exposure: QuestionExposure,
  demoteTrueFalse: boolean,
): Question[] {
  const seen = (q: Question) => exposure[q.id] ?? 0;
  const tfPenalty = (q: Question) => (demoteTrueFalse && q.question_type === 'true_false' ? 1 : 0);
  return candidates
    .map((q, index) => ({ q, index }))
    .sort((a, b) => seen(a.q) - seen(b.q) || tfPenalty(a.q) - tfPenalty(b.q) || a.index - b.index)
    .map((x) => x.q);
}

const isParallel = (q: Question) => q.diagnostic_parallel_of !== undefined;

/** Parallels of primary, then of confirm (see `diagnostic_parallel_of`). */
function parallelsOf(pair: TopicQuestionPair): Question[] {
  return (['primary', 'confirm'] as const).flatMap((slot) =>
    pair.extras.filter((q) => q.diagnostic_parallel_of === slot),
  );
}

/**
 * Picks the two questions used to probe a topic during diagnosis.
 *
 * - Nothing seen yet → the curated `primary` + `confirm` pair (classic behaviour).
 * - On re-diagnosis → the least-seen questions win, so a child who memorised last time's answers
 *   gets fresh questions. Among equally unseen ones, the marked diagnostic parallels come first
 *   (same skill, same or lower difficulty), then the other practice items in authoring order.
 *   True/false practice items are never rotated in (50% guess rate is too weak as evidence).
 */
export function selectDiagnosticQuestions(
  pair: TopicQuestionPair,
  exposure: QuestionExposure = {},
): [Question, Question] {
  // With partial exposure, keep one fresh question per skill slot when possible.
  const fresh = (slot: 'primary' | 'confirm') =>
    [pair[slot], ...pair.extras.filter((q) => q.diagnostic_parallel_of === slot)]
      .find((q) => !exposure[q.id]);
  const primary = fresh('primary');
  const confirm = fresh('confirm');
  if (primary && confirm) return [primary, confirm];
  const pool = [
    pair.primary,
    pair.confirm,
    ...parallelsOf(pair),
    ...pair.extras.filter((q) => q.question_type !== 'true_false' && !isParallel(q)),
  ];
  const [first, second] = rankByExposure(pool, exposure, false);
  return [first, second];
}

export function isFreshDiagnosticPair(questions: Question[], exposure: QuestionExposure): boolean {
  return questions.length === 2 && questions.every((q) => !exposure[q.id]) &&
    ['primary', 'confirm'].every((slot) =>
      questions.some((q) => (q.diagnostic_parallel_of ?? q.role) === slot));
}

/**
 * Picks the report-card verification question for a remediation step plus a few alternates for
 * "换一道同类题再试". Questions asked in this diagnosis are excluded whenever possible; among the
 * rest, least-seen first and true/false last. Diagnostic parallels go after the other practice
 * items so they stay unseen for the re-diagnosis that decides whether the root is fixed.
 */
export function selectRetestQuestions(
  pair: TopicQuestionPair,
  askedInSession: ReadonlySet<string>,
  exposure: QuestionExposure = {},
  alternateCount = 3,
): { retest: Question; alternates: Question[] } {
  const all = [
    ...pair.extras.filter((q) => !isParallel(q)),
    ...parallelsOf(pair),
    pair.confirm,
    pair.primary,
  ];
  const fresh = all.filter((q) => !askedInSession.has(q.id));
  const ranked = rankByExposure(fresh.length > 0 ? fresh : all, exposure, true);
  return { retest: ranked[0], alternates: ranked.slice(1, 1 + alternateCount) };
}

/**
 * Returns all proper ancestors of `topicId` reachable strictly backwards along `hard` edges.
 * Soundness rule: NEVER traverse `soft` edges when computing ancestor pruning sets.
 */
export function getProperHardAncestors(
  graph: IndexedGraph,
  topicId: string,
  purpose: 'probe' | 'infer' = 'probe',
): Set<string> {
  const result = new Set<string>();
  const queue: string[] = [];
  for (const dep of graph.incomingHard.get(topicId) ?? []) {
    if (purpose === 'probe' || !dep.probe_only) queue.push(dep.from);
  }
  while (queue.length > 0) {
    const cur = queue.shift()!;
    if (result.has(cur)) continue;
    result.add(cur);
    for (const dep of graph.incomingHard.get(cur) ?? []) {
      if (!result.has(dep.from) && (purpose === 'probe' || !dep.probe_only)) {
        queue.push(dep.from);
      }
    }
  }
  return result;
}

/**
 * Returns all nodes in the backward prerequisite cone of `entryId` (both hard and soft edges),
 * including `entryId` itself.
 */
export function getBackwardCone(graph: IndexedGraph, entryId: string): Set<string> {
  const visited = new Set<string>();
  const queue: string[] = [entryId];
  while (queue.length > 0) {
    const cur = queue.shift()!;
    if (visited.has(cur)) continue;
    visited.add(cur);
    for (const dep of graph.incomingHard.get(cur) ?? []) {
      if (!visited.has(dep.from)) queue.push(dep.from);
    }
    for (const dep of graph.incomingSoft.get(cur) ?? []) {
      if (!visited.has(dep.from)) queue.push(dep.from);
    }
  }
  return visited;
}

/**
 * Longest path depth (in edges) inside a subset `pool` of nodes moving strictly along `hard` edges.
 */
export function getMaxHardDepthInPool(graph: IndexedGraph, pool: ReadonlySet<string>): number {
  const memo = new Map<string, number>();
  const dfs = (u: string): number => {
    const cached = memo.get(u);
    if (cached !== undefined) return cached;
    let best = 0;
    for (const dep of graph.incomingHard.get(u) ?? []) {
      if (pool.has(dep.from)) {
        best = Math.max(best, 1 + dfs(dep.from));
      }
    }
    memo.set(u, best);
    return best;
  };
  let maxDepth = 0;
  for (const id of pool) {
    maxDepth = Math.max(maxDepth, dfs(id));
  }
  return maxDepth;
}

/**
 * Topological sort (foundational prerequisites first, target last) over a subset of node IDs.
 */
export function topologicalSortSubset(
  graph: IndexedGraph,
  subset: ReadonlySet<string>,
): string[] {
  const inDegree = new Map<string, number>();
  const adj = new Map<string, string[]>();

  for (const id of subset) {
    inDegree.set(id, 0);
    adj.set(id, []);
  }

  for (const u of subset) {
    const outEdges = [
      ...(graph.outgoingHard.get(u) ?? []),
      ...(graph.outgoingSoft.get(u) ?? []),
    ];
    for (const dep of outEdges) {
      if (subset.has(dep.to)) {
        adj.get(u)!.push(dep.to);
        inDegree.set(dep.to, (inDegree.get(dep.to) ?? 0) + 1);
      }
    }
  }

  const ready: string[] = [];
  for (const [id, deg] of inDegree.entries()) {
    if (deg === 0) ready.push(id);
  }

  const compareTopicOrder = (a: string, b: string) => {
    const ta = graph.topics.get(a);
    const tb = graph.topics.get(b);
    const ga = ta?.grade ?? 0;
    const gb = tb?.grade ?? 0;
    if (ga !== gb) return ga - gb;
    return a.localeCompare(b);
  };

  ready.sort(compareTopicOrder);

  const ordered: string[] = [];
  while (ready.length > 0) {
    const cur = ready.shift()!;
    ordered.push(cur);
    for (const nxt of adj.get(cur) ?? []) {
      const nextDeg = (inDegree.get(nxt) ?? 1) - 1;
      inDegree.set(nxt, nextDeg);
      if (nextDeg === 0) {
        ready.push(nxt);
        ready.sort(compareTopicOrder);
      }
    }
  }

  return ordered;
}
