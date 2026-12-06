import type {
  Dependency,
  Question,
  RootTraceDataset,
  Topic,
  VerifyStatus,
} from '../schema/index.ts';

export interface TopicQuestionPair {
  primary: Question;
  confirm: Question;
  extras: Question[];
}

export interface IndexedGraph {
  readonly strictSignedOnly: boolean;
  readonly topics: ReadonlyMap<string, Topic>;
  readonly incomingHard: ReadonlyMap<string, Dependency[]>;
  readonly incomingSoft: ReadonlyMap<string, Dependency[]>;
  readonly outgoingHard: ReadonlyMap<string, Dependency[]>;
  readonly outgoingSoft: ReadonlyMap<string, Dependency[]>;
  readonly questionsByTopic: ReadonlyMap<string, TopicQuestionPair>;
}

export function isVerifyEligible(status: VerifyStatus, strictSignedOnly: boolean): boolean {
  if (status === 'unverified') return false;
  if (strictSignedOnly) return status === 'teacher_signed';
  return status === 'teacher_signed' || status === 'blind_solved';
}

export function buildIndexedGraph(
  dataset: RootTraceDataset,
  strictSignedOnly: boolean = false,
): IndexedGraph {
  const rawQuestionsByTopic = new Map<string, Question[]>();
  for (const q of dataset.questions) {
    if (!isVerifyEligible(q.verify.status, strictSignedOnly)) continue;
    const list = rawQuestionsByTopic.get(q.topic_id) ?? [];
    list.push(q);
    rawQuestionsByTopic.set(q.topic_id, list);
  }

  const topics = new Map<string, Topic>();
  const questionsByTopic = new Map<string, TopicQuestionPair>();

  for (const t of dataset.topics) {
    if (!isVerifyEligible(t.verify.status, strictSignedOnly)) continue;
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
    if (!isVerifyEligible(dep.verify.status, strictSignedOnly)) continue;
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
    strictSignedOnly,
    topics,
    incomingHard,
    incomingSoft,
    outgoingHard,
    outgoingSoft,
    questionsByTopic,
  };
}

/**
 * Returns all proper ancestors of `topicId` reachable strictly backwards along `hard` edges.
 * Soundness rule: NEVER traverse `soft` edges when computing ancestor pruning sets.
 */
export function getProperHardAncestors(graph: IndexedGraph, topicId: string): Set<string> {
  const result = new Set<string>();
  const queue: string[] = [];
  for (const dep of graph.incomingHard.get(topicId) ?? []) {
    queue.push(dep.from);
  }
  while (queue.length > 0) {
    const cur = queue.shift()!;
    if (result.has(cur)) continue;
    result.add(cur);
    for (const dep of graph.incomingHard.get(cur) ?? []) {
      if (!result.has(dep.from)) {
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
