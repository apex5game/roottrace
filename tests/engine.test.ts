import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { LINEAR_PARALLELS } from '../scripts/seed/math-linear-parallels.ts';
import { GEOGRAPHY_RETEST_DRAFTS } from '../scripts/seed/geography-retest-drafts.ts';
import approvals from '../scripts/seed/math-linear-approvals.json';
import { approvalList, approvedQuestions, reviewIndex } from '../scripts/linear-review.ts';
import { auditQuestionKatexAndOptions } from '../scripts/seed/validate-slice.ts';
import { auditDataset } from '../scripts/audit-readability.ts';
import {
  ALL_SUBJECT_IDS,
  ManifestSchema,
  TopicSchema,
  DependencySchema,
  DiagramSchema,
  QuestionSchema,
  verifyQuestionMath,
  type Question,
  type RootTraceDataset,
} from '../src/schema/index.ts';
import {
  MODULE_META,
  SUBJECT_META,
  VISIBLE_SUBJECT_IDS,
  subjectsForDiagnosis,
  DATASET,
} from '../src/web/dataset.ts';
import {
  QUESTION_INDEX,
  ensureQuestionsLoaded,
  ensureSubjectsLoaded,
  isSubjectLoaded,
  isSubjectQuestionsLoaded,
} from '../src/web/questionBank.ts';
import {
  buildQuestionIndex,
  splitQuestionsBySubject,
  stripStudyGuides,
  studyGuidesForSubject,
  QUESTION_TEXT_FIELDS,
  questionTexts,
  stripQuestionTexts,
} from '../scripts/vite-question-bank-plugin.ts';
import {
  buildDiagnosticReport,
  buildIndexedGraph,
  compareWithPreviousReport,
  createDiagnosticSession,
  gradeQuestionSubmission,
  getCurrentQuestion,
  getProperHardAncestors,
  isFreshDiagnosticPair,
  isVerifyEligible,
  resumeDiagnosticSession,
  selectDiagnosticQuestions,
  selectRetestQuestions,
  submitDiagnosticAnswer,
  type AnswerSubmission,
  type QuestionExposure,
} from '../src/engine/index.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, '../data');

function loadRealDataset(): RootTraceDataset {
  return {
    manifest: ManifestSchema.parse(
      JSON.parse(fs.readFileSync(path.join(dataDir, 'manifest.json'), 'utf-8')),
    ),
    topics: z
      .array(TopicSchema)
      .parse(JSON.parse(fs.readFileSync(path.join(dataDir, 'topics.json'), 'utf-8'))),
    dependencies: z
      .array(DependencySchema)
      .parse(JSON.parse(fs.readFileSync(path.join(dataDir, 'dependencies.json'), 'utf-8'))),
    questions: z
      .array(QuestionSchema)
      .parse(JSON.parse(fs.readFileSync(path.join(dataDir, 'questions.json'), 'utf-8'))),
  };
}

function makeCorrectAnswer(q: Question, responseMs = 8000): AnswerSubmission {
  switch (q.question_type) {
    case 'choice':
      return { kind: 'choice', selectedOption: q.correct_option, responseMs };
    case 'multi_choice':
      return { kind: 'multi_choice', selectedOptions: [...q.correct_options], responseMs };
    case 'numeric_or_fraction':
      return { kind: 'numeric', rawInput: q.correct_value, responseMs };
    case 'fill_blank':
      return { kind: 'fill_blank', rawInput: q.accepted_answers[0], responseMs };
    case 'true_false':
      return { kind: 'true_false', selectedBoolean: q.correct_boolean, responseMs };
    case 'step_order':
      return { kind: 'step_order', orderedIds: [...q.correct_order], responseMs };
    case 'match_pairs':
      return { kind: 'match_pairs', pairs: q.correct_pairs.map((p) => ({ ...p })), responseMs };
    case 'error_spot':
      return {
        kind: 'error_spot',
        selectedStepId: q.error_step_id,
        selectedCorrection: q.correct_option,
        responseMs,
      };
  }
}

function makeWrongAnswer(q: Question, responseMs = 9000): AnswerSubmission {
  switch (q.question_type) {
    case 'choice': {
      const wrongOpt = q.options.find((o) => o.key !== q.correct_option)!;
      return { kind: 'choice', selectedOption: wrongOpt.key, responseMs };
    }
    case 'multi_choice':
      return { kind: 'multi_choice', selectedOptions: [q.correct_options[0]], responseMs };
    case 'numeric_or_fraction':
      return { kind: 'numeric', rawInput: '99999', responseMs };
    case 'fill_blank':
      return { kind: 'fill_blank', rawInput: '__wrong_answer__', responseMs };
    case 'true_false':
      return { kind: 'true_false', selectedBoolean: !q.correct_boolean, responseMs };
    case 'step_order':
      return { kind: 'step_order', orderedIds: [...q.correct_order].reverse(), responseMs };
    case 'match_pairs': {
      const rotated = q.correct_pairs.map((p, idx) => ({
        left_id: p.left_id,
        right_id: q.correct_pairs[(idx + 1) % q.correct_pairs.length].right_id,
      }));
      return { kind: 'match_pairs', pairs: rotated, responseMs };
    }
    case 'error_spot': {
      const wrongOpt = q.correction_options.find((o) => o.key !== q.correct_option)!;
      return {
        kind: 'error_spot',
        selectedStepId: q.error_step_id,
        selectedCorrection: wrongOpt.key,
        responseMs,
      };
    }
  }
}

function runSimulatedStudent(
  dataset: RootTraceDataset,
  entryTopicId: string,
  latentRootIds: string[],
  exposure: QuestionExposure = {},
) {
  const graph = buildIndexedGraph(dataset);
  const brokenTopics = new Set<string>(latentRootIds);
  for (const tId of graph.topics.keys()) {
    const ancs = getProperHardAncestors(graph, tId);
    if (latentRootIds.some((r) => ancs.has(r))) {
      brokenTopics.add(tId);
    }
  }

  let session = createDiagnosticSession(dataset, entryTopicId, {}, undefined, exposure);
  let guard = 0;
  while (session.status === 'active' && guard < 60) {
    guard += 1;
    const q = getCurrentQuestion(dataset, session)!;
    const isTopicBroken = brokenTopics.has(q.topic_id);
    const sub = isTopicBroken ? makeWrongAnswer(q) : makeCorrectAnswer(q);
    session = submitDiagnosticAnswer(dataset, session, sub);
  }

  const report = buildDiagnosticReport(dataset, session);
  return { session, report };
}

describe('RootTrace Multi-Subject & 8-Question-Type Diagnostic Engine', () => {
  const dataset = loadRealDataset();

  it('Grades all 8 question types accurately (choice, multi_choice, numeric, fill_blank, true_false, step_order, match_pairs, error_spot)', () => {
    for (const q of dataset.questions) {
      const okRes = gradeQuestionSubmission(q, makeCorrectAnswer(q, 5000), 2500);
      expect(okRes.isCorrect, `Expected correct answer on ${q.id} to pass`).toBe(true);

      const badRes = gradeQuestionSubmission(q, makeWrongAnswer(q, 5000), 2500);
      expect(badRes.isCorrect, `Expected wrong answer on ${q.id} to fail`).toBe(false);
    }
  });

  it('Math Trajectory: Grade 8 linear function failure traced back to Grade 5 通分 with full study guide & answer key', () => {
    const { session, report } = runSimulatedStudent(dataset, 'func.intersection-application', [
      'frac.common-denominator',
    ]);

    expect(session.status).toBe('completed');
    expect(report.subject).toBe('math');
    expect(report.isCompleteLocalization).toBe(true);
    expect(report.stats.questionsAnswered).toBeLessThanOrEqual(24);
    expect(report.rootWeakTopicIds).toContain('frac.common-denominator');
    expect(report.remediationSteps[0].topicId).toBe('frac.common-denominator');
    expect(report.remediationSteps[0].studyGuide).toBeDefined();
    expect(report.remediationSteps[0].retestQuestionAnswerLabel.length).toBeGreaterThan(0);
    expect(report.remediationSteps[0].retestQuestionExplanation.length).toBeGreaterThan(5);
  });

  it('English Trajectory: Grade 9 Object Clause failure traced back to Grade 5 be动词与助动词分工', () => {
    const { session, report } = runSimulatedStudent(dataset, 'eng.object-clause', [
      'eng.be-vs-aux-do',
    ]);

    expect(session.status).toBe('completed');
    expect(report.subject).toBe('english');
    expect(report.rootWeakTopicIds).toContain('eng.be-vs-aux-do');
    expect(report.remediationSteps[0].topicId).toBe('eng.be-vs-aux-do');
  });

  it('Physics Trajectory: Grade 8 Buoyancy failure traced back to 面积体积单位换算 (phy.unit-conversion)', () => {
    const { session, report } = runSimulatedStudent(dataset, 'phy.buoyancy-archimedes', [
      'phy.unit-conversion',
    ]);

    expect(session.status).toBe('completed');
    expect(report.subject).toBe('physics');
    expect(report.rootWeakTopicIds).toContain('phy.unit-conversion');
    expect(report.remediationSteps[0].topicId).toBe('phy.unit-conversion');
  });

  it('Cross-Stage Capstone Trajectories: Grade 9 Math/English/Physics trace cleanly to Primary/Early-Junior roots', () => {
    // 1. Grade 9 Similar Triangles -> Grade 6 Ratio & Proportion
    const simGeo = runSimulatedStudent(dataset, 'geo.similar-triangles', ['frac.ratio-proportion']);
    expect(simGeo.report.rootWeakTopicIds).toContain('frac.ratio-proportion');
    expect(simGeo.report.remediationSteps[0].topicId).toBe('frac.ratio-proportion');

    // 2. Grade 8 Exclamative What/How -> Grade 4 Countable/Uncountable Nouns
    const simEng = runSimulatedStudent(dataset, 'eng.exclamative-and-conjunctions', [
      'eng.nouns-count-plural',
    ]);
    expect(simEng.report.rootWeakTopicIds).toContain('eng.nouns-count-plural');
    expect(simEng.report.remediationSteps[0].topicId).toBe('eng.nouns-count-plural');

    // 3. Grade 9 Household Circuit Safety -> Series/Parallel Circuit Recognition
    const simPhy = runSimulatedStudent(dataset, 'phy.household-safety', [
      'phy.circuit-series-parallel',
    ]);
    expect(simPhy.report.rootWeakTopicIds).toContain('phy.circuit-series-parallel');
    expect(simPhy.report.remediationSteps[0].topicId).toBe('phy.circuit-series-parallel');
  });

  it('Newly Supplemented Curriculum Chains: Math Data Analysis -> G4 Ops Laws, English Ordinals -> G4 Phonics, Physics Heat Engine -> G8 Unit Conversion', () => {
    // 1. Grade 8 Data Analysis (boxplot & variance) -> Grade 6 Stat -> Grade 6 Percent -> Grade 5 Decimals -> Grade 4 Operations Laws
    const simMathNew = runSimulatedStudent(dataset, 'stat.data-analysis', [
      'num.int-ops-laws',
    ]);
    expect(simMathNew.report.rootWeakTopicIds).toContain('num.int-ops-laws');
    expect(simMathNew.report.remediationSteps[0].topicId).toBe('num.int-ops-laws');

    // 1b. Grade 9 Probability -> Grade 6 Fraction multiplication & division
    const simProb = runSimulatedStudent(dataset, 'stat.probability', ['frac.mul-div']);
    expect(simProb.report.rootWeakTopicIds).toContain('frac.mul-div');
    expect(simProb.report.remediationSteps[0].topicId).toBe('frac.mul-div');

    // 2. Grade 5 Numbers/Ordinals/Possessives -> Grade 4 Articles -> Grade 4 Phonics Vowels & Sound Discrimination
    const simEngNew = runSimulatedStudent(dataset, 'eng.numbers-ordinals-possessive', [
      'eng.phonics-vowels-combos',
    ]);
    expect(simEngNew.report.rootWeakTopicIds).toContain('eng.phonics-vowels-combos');
    expect(simEngNew.report.remediationSteps[0].topicId).toBe('eng.phonics-vowels-combos');

    // 3. Grade 9 Heat Engine Efficiency -> Internal Energy -> Six Phase Changes -> Melting/Boiling -> Length/Temp Reading -> Unit Conversion
    const simPhyNew = runSimulatedStudent(dataset, 'phy.heat-engine-efficiency', [
      'phy.unit-conversion',
    ]);
    expect(simPhyNew.report.rootWeakTopicIds).toContain('phy.unit-conversion');
    expect(simPhyNew.report.remediationSteps[0].topicId).toBe('phy.unit-conversion');
  });

  it('P0/P1 Textbook Gap Closure Chains: G8 Function -> G6 Ordered Pairs, G4 Ops -> G1 Add/Sub, G9 Sentence Types -> G6 Skeleton, G8 Balance -> Force & Spring Scale', () => {
    // 1. Grade 8 Linear Function Graph -> General Function -> Coord Point -> Grade 6 Ordered Pairs & Direction
    const simFuncPos = runSimulatedStudent(dataset, 'func.graph-properties', [
      'geo.ordered-pairs-direction',
    ]);
    expect(simFuncPos.report.rootWeakTopicIds).toContain('geo.ordered-pairs-direction');
    expect(simFuncPos.report.remediationSteps[0].topicId).toBe('geo.ordered-pairs-direction');

    // 2. Grade 4 Bracketed Ops Laws -> G3 Multidigit Mul/Div -> G1 Add/Sub within 100
    const simPrimBase = runSimulatedStudent(dataset, 'num.int-ops-laws', [
      'num.add-sub-within-100',
    ]);
    expect(simPrimBase.report.rootWeakTopicIds).toContain('num.add-sub-within-100');
    expect(simPrimBase.report.remediationSteps[0].topicId).toBe('num.add-sub-within-100');

    // 3. Grade 9 English Sentence Types Synthesis -> Grade 6 Sentence Skeleton
    const simEngSent = runSimulatedStudent(dataset, 'eng.sentence-types-synthesis', [
      'eng.sentence-skeleton',
    ]);
    expect(simEngSent.report.rootWeakTopicIds).toContain('eng.sentence-skeleton');
    expect(simEngSent.report.remediationSteps[0].topicId).toBe('eng.sentence-skeleton');

    // 4. Grade 8 Two-Force Balance -> Newton's First Law & Gravity/Friction -> Force Effects & Spring Scale
    const simPhyForce = runSimulatedStudent(dataset, 'phy.two-force-balance', [
      'phy.force-effects-spring-scale',
    ]);
    expect(simPhyForce.report.rootWeakTopicIds).toContain('phy.force-effects-spring-scale');
    expect(simPhyForce.report.remediationSteps[0].topicId).toBe('phy.force-effects-spring-scale');
  });

  it('New Junior-High Subjects (Chemistry · Biology · Geography · History): root-cause localization & chronological soft-edge pruning soundness work end-to-end', () => {
    // 1. Chemistry: Grade 9 Salts & Metathesis -> Acids/Bases & Valence/Formulas -> Molecules/Atoms
    const simChem = runSimulatedStudent(dataset, 'chem.salts-metathesis-fertilizers', [
      'chem.molecules-atoms-ions',
    ]);
    expect(simChem.session.status).toBe('completed');
    expect(simChem.report.subject).toBe('chemistry');
    expect(simChem.report.rootWeakTopicIds).toContain('chem.molecules-atoms-ions');
    expect(simChem.report.remediationSteps[0].topicId).toBe('chem.molecules-atoms-ions');

    // 2. Biology: Grade 8 Mendelian Genetics -> Grade 7 Cell Division & Hierarchy -> Cell Structure & Life
    const simBio = runSimulatedStudent(dataset, 'bio.genes-inheritance-mendel', [
      'bio.cell-structure-life',
    ]);
    expect(simBio.session.status).toBe('completed');
    expect(simBio.report.subject).toBe('biology');
    expect(simBio.report.rootWeakTopicIds).toContain('bio.cell-structure-life');
    expect(simBio.report.remediationSteps[0].topicId).toBe('bio.cell-structure-life');

    // 3. Geography: Grade 8 Qinling-Huaihe & Northern China -> China Terrain/Climate -> China Territory -> Lat/Lon & Hemispheres
    const simGeog = runSimulatedStudent(dataset, 'geog.china-divide-north', [
      'geog.earth-latlon-hemispheres',
    ]);
    expect(simGeog.session.status).toBe('completed');
    expect(simGeog.report.subject).toBe('geography');
    expect(simGeog.report.rootWeakTopicIds).toContain('geog.earth-latlon-hemispheres');
    expect(simGeog.report.remediationSteps[0].topicId).toBe('geog.earth-latlon-hemispheres');

    // 4a. Chinese History: chronological soft edges prevent unsound pruning of earlier dynasties when later era is mastered,
    // while failing an era probes its 1-hop soft prerequisite without blaming Ancient History
    const simHistMastered = runSimulatedStudent(dataset, 'hist.new-era-national-rejuvenation', []);
    expect(simHistMastered.session.status).toBe('completed');
    expect(simHistMastered.report.inferredMasteredTopicIds).toHaveLength(0);

    const simHistCn = runSimulatedStudent(dataset, 'hist.reform-opening-socialism-road', [
      'hist.reform-opening-socialism-road',
      'hist.prc-founding-socialist-system',
      'hist.socialist-construction-exploration',
    ]);
    expect(simHistCn.session.status).toBe('completed');
    expect(simHistCn.report.subject).toBe('history');
    expect(simHistCn.report.rootWeakTopicIds).toContain('hist.reform-opening-socialism-road');
    // Its soft prerequisites (unit 1 and unit 2 of 八下) are probed, never pruned as mastered.
    const cnProbed = ['hist.prc-founding-socialist-system', 'hist.socialist-construction-exploration'].map(
      (id) => simHistCn.session.nodeStates[id]?.status,
    );
    expect(cnProbed).toContain('weak');
    expect(cnProbed).not.toContain('inferred_mastered');

    // 4b. World History: failing Cold War localizes cleanly and probes the Depression/WWII unit via soft edge without pruning Ancient World
    const simHistWorld = runSimulatedStudent(dataset, 'hist.cold-war-multipolar-modern', [
      'hist.cold-war-multipolar-modern',
      'hist.world-wars-interwar-order',
      'hist.depression-wwii',
    ]);
    expect(simHistWorld.session.status).toBe('completed');
    expect(simHistWorld.report.subject).toBe('history');
    expect(simHistWorld.report.rootWeakTopicIds).toContain('hist.cold-war-multipolar-modern');
    const worldProbed = ['hist.world-wars-interwar-order', 'hist.depression-wwii'].map(
      (id) => simHistWorld.session.nodeStates[id]?.status,
    );
    expect(worldProbed).toContain('weak');
    expect(worldProbed).not.toContain('inferred_mastered');
  });

  it('Rapid guessing (< 2.5s) never triggers ancestor pruning, and pruning never crosses soft edges', () => {
    let rapidSession = createDiagnosticSession(dataset, 'phy.electric-power');
    rapidSession = submitDiagnosticAnswer(
      dataset,
      rapidSession,
      makeCorrectAnswer(getCurrentQuestion(dataset, rapidSession)!, 400),
    );
    rapidSession = submitDiagnosticAnswer(
      dataset,
      rapidSession,
      makeCorrectAnswer(getCurrentQuestion(dataset, rapidSession)!, 500),
    );
    expect(rapidSession.nodeStates['phy.electric-power'].status).toBe('unstable');
    expect(
      Object.values(rapidSession.nodeStates).filter((s) => s.status === 'inferred_mastered'),
    ).toHaveLength(0);

    // Soft-edge non-pruning check: eq.alg-expr-combine has rat.add-sub (hard) and rat.mixed-ops (soft)
    let softSession = createDiagnosticSession(dataset, 'eq.alg-expr-combine');
    softSession = submitDiagnosticAnswer(
      dataset,
      softSession,
      makeCorrectAnswer(getCurrentQuestion(dataset, softSession)!, 6000),
    );
    softSession = submitDiagnosticAnswer(
      dataset,
      softSession,
      makeCorrectAnswer(getCurrentQuestion(dataset, softSession)!, 6000),
    );
    expect(softSession.nodeStates['rat.add-sub'].status).toBe('inferred_mastered');
    expect(softSession.nodeStates['rat.mixed-ops'].status).toBe('untested');
  });
});

describe('Evidence required for localization', () => {
  const dataset = loadRealDataset();
  const graph = buildIndexedGraph(dataset);

  it('keeps all uncertain prerequisites visible instead of declaring the entry the root', () => {
    let cases = 0;
    for (const id of graph.topics.keys()) {
      const ancestors = [...getProperHardAncestors(graph, id)];
      if (ancestors.length !== 1) continue;
      cases++;
      const [parent] = ancestors;
      let session = createDiagnosticSession(dataset, id);
      while (session.status === 'active') {
        const q = getCurrentQuestion(dataset, session)!;
        const wrong = q.topic_id === id || (q.topic_id === parent && q.role === 'confirm');
        session = submitDiagnosticAnswer(dataset, session, wrong ? makeWrongAnswer(q) : makeCorrectAnswer(q));
      }
      const report = buildDiagnosticReport(dataset, session);
      expect(report.weakTopicIds, id).toContain(id);
      expect(report.unstableTopicIds, id).toContain(parent);
      expect(report.isCompleteLocalization, id).toBe(false);
      expect(report.rootWeakTopicIds, id).toEqual([]);
      expect(report.traceNodes.some((n) => n.isRootWeakness), id).toBe(false);
      expect(report.remediationSteps[0].topicId, id).toBe(parent);
      expect(report.summaryDetail, id).toContain(graph.topics.get(parent)!.name);
    }
    expect(cases).toBe(27);
  });

  it.each([
    [{ maxQuestions: 2 }, 'question_limit_reached', '题量'],
    [{ maxDurationSec: 9 }, 'time_limit_reached', '时间'],
  ] as const)('does not claim a root at the limit %j', (config, reason, label) => {
    let s = createDiagnosticSession(dataset, 'func.intersection-application', config);
    while (s.status === 'active') s = submitDiagnosticAnswer(dataset, s, makeWrongAnswer(getCurrentQuestion(dataset, s)!));
    const report = buildDiagnosticReport(dataset, s);
    expect(report.terminationReason).toBe(reason);
    expect(report.isCompleteLocalization).toBe(false);
    expect(report.rootWeakTopicIds).toEqual([]);
    expect(report.headline).toContain(label);
  });

  it('does not turn two rapid wrong answers or a skip into a known weakness', () => {
    for (const skip of [true, false]) {
      let s = createDiagnosticSession(dataset, 'num.add-sub-within-100');
      while (s.status === 'active') {
        s = submitDiagnosticAnswer(dataset, s, skip
          ? { kind: 'skip', responseMs: 5000 } : makeWrongAnswer(getCurrentQuestion(dataset, s)!, 300));
      }
      const report = buildDiagnosticReport(dataset, s);
      expect(report.unstableTopicIds).toContain(s.entryTopicId);
      expect(report.rootWeakTopicIds).toEqual([]);
      expect(report.isCompleteLocalization).toBe(false);
    }
  });

  it('keeps independent failures on both branches of the function graph', () => {
    const roots = ['frac.common-denominator', 'geo.ordered-pairs-direction'];
    const { report } = runSimulatedStudent(dataset, 'func.intersection-application', roots);
    expect(report.rootWeakTopicIds.sort()).toEqual(roots);
  });

  it('recovers each single root in the 0.1.0-beta hard graph under ideal answers', () => {
    let cases = 0;
    for (const subject of ALL_SUBJECT_IDS) {
      const topics = dataset.topics.filter((t) => t.subject === subject);
      const ids = new Set(topics.map((t) => t.id));
      const slice = {
        ...dataset, topics,
        questions: dataset.questions.filter((q) => ids.has(q.topic_id)),
        dependencies: dataset.dependencies.filter((d) => ids.has(d.to)),
      };
      for (const { id } of topics) {
        for (const root of [id, ...getProperHardAncestors(graph, id)]) {
          const { report } = runSimulatedStudent(slice, id, [root]);
          expect(report.rootWeakTopicIds, id + ' → ' + root).toEqual([root]);
          expect(report.isCompleteLocalization, id + ' → ' + root).toBe(true);
          expect(report.stats.questionsAnswered).toBeLessThanOrEqual(24);
          cases++;
        }
      }
    }
    expect(cases).toBe(1495);
  }, 90_000);
});

describe('Re-diagnosis question rotation & remediation loop', () => {
  const dataset = loadRealDataset();
  const graph = buildIndexedGraph(dataset);
  const exposureOf = (ids: string[]): Record<string, number> =>
    Object.fromEntries(ids.map((id) => [id, 1]));

  it('rotates the marked diagnostic parallels in first and keeps them out of report-card retests', () => {
    let checked = 0;
    for (const [topicId, pair] of graph.questionsByTopic) {
      const pP = pair.extras.find((q) => q.diagnostic_parallel_of === 'primary');
      const pC = pair.extras.find((q) => q.diagnostic_parallel_of === 'confirm');
      if (!pP || !pC) continue;
      checked += 1;
      const pairIds = [pair.primary.id, pair.confirm.id];
      const [c, d] = selectDiagnosticQuestions(pair, exposureOf(pairIds));
      expect([c.id, d.id], topicId).toEqual([pP.id, pC.id]);

      const { retest, alternates } = selectRetestQuestions(pair, new Set(pairIds), {}, 2);
      const nonParallelFresh = pair.extras.filter((q) => q.diagnostic_parallel_of === undefined);
      if (nonParallelFresh.length >= 3) {
        for (const q of [retest, ...alternates]) {
          expect(q.diagnostic_parallel_of, `${topicId}: retest used parallel ${q.id}`).toBeUndefined();
        }
      }
      // After the report-card retests were answered, re-diagnosis still gets the parallels.
      const seen = exposureOf([...pairIds, retest.id, ...alternates.map((q) => q.id)]);
      const [e, f] = selectDiagnosticQuestions(pair, seen);
      expect([e.id, f.id], topicId).toEqual([pP.id, pC.id]);
    }
    expect(checked).toBeGreaterThan(0);
  });

  it('uses the curated primary/confirm pair when nothing has been seen, and unseen non-true/false questions after', () => {
    for (const [topicId, pair] of graph.questionsByTopic) {
      const [a, b] = selectDiagnosticQuestions(pair, {});
      expect([a.id, b.id], topicId).toEqual([pair.primary.id, pair.confirm.id]);

      const [c, d] = selectDiagnosticQuestions(pair, exposureOf([pair.primary.id, pair.confirm.id]));
      expect(c.id).not.toBe(d.id);
      for (const q of [c, d]) {
        expect([pair.primary.id, pair.confirm.id], topicId).not.toContain(q.id);
        expect(q.question_type, `${topicId} rotated in a true/false probe`).not.toBe('true_false');
        expect(q.topic_id).toBe(topicId);
      }
    }
  });

  it('a second diagnosis on the same entry asks fresh questions yet localizes the same root', () => {
    const first = runSimulatedStudent(dataset, 'func.intersection-application', [
      'frac.common-denominator',
    ]);
    const seen = first.session.answers.map((a) => a.questionId);
    const second = runSimulatedStudent(
      dataset,
      'func.intersection-application',
      ['frac.common-denominator'],
      exposureOf(seen),
    );

    const seenSet = new Set(seen);
    expect(second.session.answers.some((a) => seenSet.has(a.questionId))).toBe(false);
    expect(second.report.rootWeakTopicIds).toEqual(first.report.rootWeakTopicIds);
    expect(second.report.isCompleteLocalization).toBe(true);
  });

  it('report-card retests avoid questions asked in the session and offer distinct same-topic alternates', () => {
    const { session, report } = runSimulatedStudent(dataset, 'eng.object-clause', [
      'eng.be-vs-aux-do',
    ]);
    const asked = new Set(session.answers.map((a) => a.questionId));
    expect(report.remediationSteps.length).toBeGreaterThan(0);
    for (const step of report.remediationSteps) {
      const ids = [step.retestQuestionId, ...(step.retestAlternateIds ?? [])];
      expect(new Set(ids).size).toBe(ids.length);
      expect(step.retestAlternateIds?.length ?? 0).toBeGreaterThan(0);
      for (const id of ids) {
        expect(asked.has(id), `${step.topicId}: retest ${id} was already asked`).toBe(false);
        expect(dataset.questions.find((q) => q.id === id)?.topic_id).toBe(step.topicId);
      }
      expect(step.retestQuestion.question_type).not.toBe('true_false');
    }
  });

  it('compares a follow-up report with the previous one on the same entry', () => {
    const before = runSimulatedStudent(dataset, 'func.intersection-application', [
      'frac.common-denominator',
    ]).report;
    const seen = before.allQuestionReviews.map((r) => r.question.id);

    const fixed = runSimulatedStudent(dataset, 'func.intersection-application', [], exposureOf(seen));
    const fixedCmp = compareWithPreviousReport(before, fixed.report)!;
    expect(fixedCmp.resolved).toEqual([]);
    expect(fixedCmp.unchecked.map((r) => r.topicId)).toEqual(['frac.common-denominator']);
    expect(fixed.report.inferredMasteredTopicIds).toEqual([]);
    expect(fixed.report.skippedTopicIds).toHaveLength(30);
    expect(fixed.report.stats.nodesPrunedByMastery).toBe(0);
    expect(fixed.report.summaryDetail).toContain('未直接测');
    expect(fixedCmp.remaining).toHaveLength(0);

    const stillBroken = runSimulatedStudent(
      dataset,
      'func.intersection-application',
      ['frac.common-denominator'],
      exposureOf(seen),
    );
    const brokenCmp = compareWithPreviousReport(before, stillBroken.report)!;
    expect(brokenCmp.remaining.map((r) => r.topicId)).toEqual(['frac.common-denominator']);
    expect(brokenCmp.resolved).toHaveLength(0);

    const otherEntry = runSimulatedStudent(dataset, 'eng.object-clause', []).report;
    expect(compareWithPreviousReport(before, otherEntry)).toBeNull();
  });

  it('keeps disputed paths available to probe but does not infer across them', () => {
    const limits = dataset.dependencies.filter((d) => d.probe_only);
    expect(limits).toHaveLength(11);
    for (const { from, to } of limits) {
      expect(getProperHardAncestors(graph, to).has(from)).toBe(true);
      const { report } = runSimulatedStudent(dataset, to, []);
      if (getProperHardAncestors(graph, to, 'infer').has(from)) continue; // alternative supported path
      expect(report.skippedTopicIds, from).toContain(from);
      expect(report.inferredMasteredTopicIds).not.toContain(from);
    }
    expect(getProperHardAncestors(graph, 'rat.mixed-ops', 'infer').has('frac.common-denominator')).toBe(false);
    expect(getProperHardAncestors(graph, 'num.negative-numbers-intro', 'infer').size).toBe(0);
  });

  it('compares against the remediation steps when the previous run skipped everything (no confirmed root)', () => {
    const entry = 'num.mul-table-div-remainder';
    let session = createDiagnosticSession(dataset, entry, {}, undefined, {});
    let guard = 0;
    while (session.status === 'active' && guard < 60) {
      guard += 1;
      session = submitDiagnosticAnswer(dataset, session, { kind: 'skip', responseMs: 5000 });
    }
    const skipped = buildDiagnosticReport(dataset, session);
    expect(skipped.rootWeakTopicIds).toHaveLength(0);
    const stepIds = skipped.remediationSteps.map((s) => s.topicId);
    expect(stepIds.length).toBeGreaterThan(0);

    const seen = skipped.allQuestionReviews.map((r) => r.question.id);
    seen.push(...graph.questionsByTopic.get(entry)!.extras.filter((q) => q.diagnostic_parallel_of).map((q) => q.id));
    const fixed = runSimulatedStudent(dataset, entry, [], exposureOf(seen)).report;
    const cmp = compareWithPreviousReport(skipped, fixed)!;
    expect(cmp).not.toBeNull();
    expect(cmp.remaining).toHaveLength(0);
    expect([...cmp.limited, ...cmp.inferred].map((r) => r.topicId).sort()).toEqual([...stepIds].sort());
    expect(cmp.resolved).toEqual([]);
  });

  it('requires two fresh slots for direct confirmation and preserves older reports', () => {
    const id = 'func.intersection-application';
    const before = runSimulatedStudent(dataset, id, [id]).report;
    const seen = exposureOf(before.allQuestionReviews.map((r) => r.question.id));
    const { report } = runSimulatedStudent(dataset, id, [], seen);
    expect(report.allQuestionReviews.map((r) => r.question.id)).toEqual(['q.' + id + '.3', 'q.' + id + '.7']);
    expect(compareWithPreviousReport(before, report)!.resolved[0].topicId).toBe(id);
    const legacy = { ...report, verifiedPairTopicIds: undefined };
    expect(compareWithPreviousReport(before, legacy)!.limited[0].topicId).toBe(id);
    const repeated = runSimulatedStudent(dataset, id, []).report;
    expect(compareWithPreviousReport(before, repeated)!.resolved).toEqual([]);
    const pair = graph.questionsByTopic.get(id)!;
    const partial = selectDiagnosticQuestions(pair, exposureOf([pair.primary.id]));
    expect(partial.map((q) => q.id)).toEqual(['q.' + id + '.3', pair.confirm.id]);
  });

  it('keeps unanswered roots through an entry pass and a targeted check of just one branch', () => {
    const entry = 'func.intersection-application';
    const roots = ['frac.common-denominator', 'geo.ordered-pairs-direction'];
    const first = runSimulatedStudent(dataset, entry, roots).report;
    const second = runSimulatedStudent(dataset, entry, []).report;
    second.comparison = compareWithPreviousReport(first, second)!;
    const third = runSimulatedStudent(dataset, entry, []).report;
    expect(compareWithPreviousReport(second, third)!.unchecked.map((r) => r.topicId).sort()).toEqual(roots);
    let session = createDiagnosticSession(dataset, roots[0], { maxQuestions: 2 });
    session.targetedRetest = {
      reportId: second.reportId, generatedAtIso: second.generatedAtIso, dataVersion: second.dataVersion,
      pending: second.comparison.unchecked, seenIds: first.allQuestionReviews.map((r) => r.question.id),
    };
    while (session.status === 'active') {
      session = submitDiagnosticAnswer(dataset, session, makeCorrectAnswer(getCurrentQuestion(dataset, session)!));
    }
    const result = buildDiagnosticReport(dataset, session);
    expect(result.comparison!.limited.map((r) => r.topicId)).toEqual([roots[0]]);
    expect(result.comparison!.unchecked.map((r) => r.topicId)).toEqual([roots[1]]);
    expect(result.comparison!.resolved).toEqual([]);
    session.targetedRetest!.dataVersion = '0.0.1-beta';
    expect(buildDiagnosticReport(dataset, session).comparison).toBeUndefined();
    expect(compareWithPreviousReport({ ...first, dataVersion: '0.0.1-beta' }, second)).toBeNull();
    expect(compareWithPreviousReport({ ...first, generatedAtIso: '2099-12-31T00:00:00Z' }, second)).toBeNull();
  });

  it.each(['fresh', 'repeated', 'rapid', 'wrong', 'skipped'] as const)('targeted check: %s', (mode) => {
    const id = 'func.intersection-application';
    const all = dataset.questions.filter((q) => q.topic_id === id);
    const exposure = exposureOf(all.filter((q) => mode === 'repeated' || q.role !== 'practice').map((q) => q.id));
    let s = createDiagnosticSession(dataset, id, { maxQuestions: 2 }, undefined, exposure);
    s.targetedRetest = { reportId: 'prior', generatedAtIso: '2026-12-01T00:00:00Z' };
    while (s.status === 'active') {
      const q = getCurrentQuestion(dataset, s)!;
      expect(q.topic_id).toBe(id);
      s = submitDiagnosticAnswer(dataset, s, mode === 'skipped' ? { kind: 'skip', responseMs: 5000 } :
        mode === 'wrong' ? makeWrongAnswer(q) : makeCorrectAnswer(q, mode === 'rapid' ? 350 : 5000));
    }
    const result = buildDiagnosticReport(dataset, s);
    expect(result.stats.questionsAnswered).toBeLessThanOrEqual(2);
    expect(result.comparison!.resolved).toHaveLength(mode === 'fresh' ? 1 : 0);
    expect(result.comparison!.limited).toHaveLength(mode === 'repeated' ? 1 : 0);
    expect(result.comparison!.previousReportId).toBe('prior');
  });
});


describe('Textbook evidence and geography retest semantics', () => {
  const real = loadRealDataset();
  const graph = buildIndexedGraph(real);

  it.each(['geog.maps-contour-topography', 'geog.weather-climate-types'])(
    'keeps the old questions as practice without granting a matched result for %s',
    (topicId) => {
      const pair = graph.questionsByTopic.get(topicId)!;
      expect([pair.primary.id, pair.confirm.id]).toEqual([`q.${topicId}.1`, `q.${topicId}.2`]);
      for (const number of [3, 10]) {
        const question = pair.extras.find((q) => q.id === `q.${topicId}.${number}`)!;
        expect(question.role).toBe('practice');
        expect(question.diagnostic_parallel_of).toBeUndefined();
        expect(question.verify.status).toBe('confirmed');
      }
      expect(pair.extras.some((q) => q.diagnostic_parallel_of)).toBe(false);
      const seen = { [pair.primary.id]: 1, [pair.confirm.id]: 1 };
      const fallback = selectDiagnosticQuestions(pair, seen);
      expect(isFreshDiagnosticPair(fallback, seen)).toBe(false);

      let s = createDiagnosticSession(real, topicId, { maxQuestions: 2 }, undefined, seen);
      s.targetedRetest = { reportId: 'prior', generatedAtIso: '2026-12-01T00:00:00Z', dataVersion: real.manifest.data_version };
      while (s.status === 'active') {
        const current = getCurrentQuestion(real, s)!;
        expect(current.role).toBe('practice');
        s = submitDiagnosticAnswer(real, s, makeCorrectAnswer(current));
      }
      const result = buildDiagnosticReport(real, s);
      expect(result.verifiedPairTopicIds).not.toContain(topicId);
      expect(result.comparison!.resolved).toEqual([]);
      expect(result.comparison!.limited.map((item) => item.topicId)).toEqual([topicId]);

      s.targetedRetest = { ...s.targetedRetest!, dataVersion: '0.2.0-beta' };
      expect(buildDiagnosticReport(real, s).comparison).toBeUndefined();
    },
  );

  it('checks both authored geography drafts locally without loading them into the question bank', () => {
    const errors: string[] = [];
    expect(GEOGRAPHY_RETEST_DRAFTS).toHaveLength(2);
    for (const [candidate, answer, wrong] of [
      [GEOGRAPHY_RETEST_DRAFTS[0], '山谷', '山脊'],
      [GEOGRAPHY_RETEST_DRAFTS[1], '地中海气候', '温带海洋性气候'],
    ] as const) {
      const parsed = QuestionSchema.parse(candidate);
      expect(verifyQuestionMath(parsed)).toBeNull();
      auditQuestionKatexAndOptions(candidate.id, candidate, errors);
      expect(candidate.verify.status).toBe('unverified');
      expect(real.questions.some((q) => q.id === candidate.id)).toBe(false);
      expect(gradeQuestionSubmission(parsed, { kind: 'fill_blank', rawInput: answer, responseMs: 5000 }, 0).isCorrect)
        .toBe(true);
      expect(gradeQuestionSubmission(parsed, { kind: 'fill_blank', rawInput: wrong, responseMs: 5000 }, 0).isCorrect)
        .toBe(false);
    }
    expect(errors).toEqual([]);
  });

  it('checks the two table values for the drawing practice, not the paper graph', () => {
    const q = real.questions.find((item) => item.id === 'q.func.graph-properties.11')!;
    expect(q.question_type).toBe('fill_blank');
    expect(q.verify.status).toBe('unverified');
    expect(q.diagnostic_parallel_of).toBeUndefined();
    expect(verifyQuestionMath(q)).toBeNull();
    expect(graph.questionsByTopic.get(q.topic_id)!.extras.map((item) => item.id)).not.toContain(q.id);
    for (const rawInput of ['-2,1', '-2, 1', '−2， １', '-2 , 1']) {
      expect(gradeQuestionSubmission(q, { kind: 'fill_blank', rawInput, responseMs: 5000 }, 0).isCorrect)
        .toBe(true);
    }
    for (const rawInput of ['1,-2', '-2', '2,1', '(0,-2),(2,1)']) {
      expect(gradeQuestionSubmission(q, { kind: 'fill_blank', rawInput, responseMs: 5000 }, 0).isCorrect)
        .toBe(false);
    }
  });
});

describe('Linear function pilot', () => {
  const live = loadRealDataset();
  const approved = approvedQuestions(reviewIndex(live.questions, LINEAR_PARALLELS), approvalList.parse(approvals));
  const pending = LINEAR_PARALLELS.filter((q) => !approved.some((item) => item.id === q.id));
  const staged = { ...live, questions: [...live.questions, ...pending] };

  it('checks the candidate bank before any human review is recorded', () => {
    expect(LINEAR_PARALLELS).toHaveLength(32);
    for (const item of approved) expect(live.questions.find((q) => q.id === item.id)).toEqual(QuestionSchema.parse(item));
    expect(new Set(staged.questions.map((q) => q.id)).size).toBe(staged.questions.length);
    const errors: string[] = [];
    for (const candidate of LINEAR_PARALLELS) {
      const q = QuestionSchema.parse(candidate);
      expect(verifyQuestionMath(q), q.id).toBeNull();
      auditQuestionKatexAndOptions(q.id, q, errors);
      expect(q.explanation.length, q.id).toBeGreaterThanOrEqual(75);
      expect(q.extension_tip?.length, q.id).toBeGreaterThanOrEqual(22);
      for (const field of [q.core_understanding, q.pitfall_summary, q.solving_tip]) {
        expect(field?.length, q.id).toBeGreaterThanOrEqual(18);
      }
      const original = live.questions.find((item) =>
        item.topic_id === q.topic_id && item.role === q.diagnostic_parallel_of)!;
      expect(original.id, q.id).toBeDefined();
      expect(q.prompt, q.id).not.toBe(original.prompt);
      expect(q.question_type).toBe(original.question_type === 'true_false' ? 'numeric_or_fraction' : original.question_type);
      if (q.question_type === 'choice') {
        for (const opt of q.options) {
          if (opt.key !== q.correct_option) expect(opt.misconception?.length, q.id).toBeGreaterThanOrEqual(8);
        }
      }
      if (q.question_type === 'numeric_or_fraction' && original.question_type === 'numeric_or_fraction') {
        expect(gradeQuestionSubmission(q, makeCorrectAnswer(original), 2500).isCorrect, q.id).toBe(false);
      }
      expect(gradeQuestionSubmission(q, makeCorrectAnswer(q), 2500).isCorrect, q.id).toBe(true);
      expect(gradeQuestionSubmission(q, makeWrongAnswer(q), 2500).isCorrect, q.id).toBe(false);
    }
    expect(errors).toEqual([]);
    expect(auditDataset([], LINEAR_PARALLELS).findings).toEqual([]);
  });

  it('excludes pending items from public data, diagnosis and step verification', () => {
    const graph = buildIndexedGraph(staged);
    for (const q of pending) {
      expect(live.questions.some((item) => item.id === q.id)).toBe(false);
      const pair = graph.questionsByTopic.get(q.topic_id)!;
      expect(pair.extras.some((item) => item.id === q.id)).toBe(false);
    }
  });

  it('simulates rotation after approval of both slots on every pilot topic', () => {
    // The approval below is confined to this in-memory fixture.
    const preview: RootTraceDataset = { ...live, questions: [...live.questions,
      ...pending.map((q) => ({ ...q, verify: { status: 'confirmed' as const, reviewer: 'test fixture', date: '2026-12-17' } })),
    ] };
    const graph = buildIndexedGraph(preview);
    const entry = 'func.intersection-application';
    const ids = [entry, ...getProperHardAncestors(graph, entry)];
    expect(ids).toHaveLength(31);
    for (const id of ids) {
      const pair = graph.questionsByTopic.get(id)!;
      const extras = pair.extras.filter((q) => q.diagnostic_parallel_of);
      expect(extras, id).toHaveLength(2);
      expect([pair.primary, pair.confirm, ...pair.extras].filter((q) => q.question_type === 'choice').length, id).toBeLessThanOrEqual(4);
      const exposure = { [pair.primary.id]: 1, [pair.confirm.id]: 1 };
      const { retest } = selectRetestQuestions(pair, new Set(Object.keys(exposure)), exposure);
      expect(retest.diagnostic_parallel_of, id).toBeUndefined();
      const { report } = runSimulatedStudent(preview, id, [], { ...exposure, [retest.id]: 1 });
      expect(report.allQuestionReviews.map((r) => r.question.diagnostic_parallel_of), id).toEqual(['primary', 'confirm']);
      expect(report.verifiedPairTopicIds, id).toEqual([id]);
    }
  });
});

describe('Textbook visual reading and question-bank upgrades', () => {
  const real = loadRealDataset();
  const graph = buildIndexedGraph(real);

  it('rejects invalid physical diagrams before they can render', () => {
    expect(DiagramSchema.safeParse({ kind: 'metric_ruler', max_cm: 4, start_mm: 0, end_mm: 41 }).success).toBe(false);
    expect(DiagramSchema.safeParse({ kind: 'metric_ruler', max_cm: 4, start_mm: 27, end_mm: 15 }).success).toBe(false);
    expect(DiagramSchema.safeParse({ kind: 'contour_bends', elevations_m: [180, 200, 200], bends_to: 'right' }).success).toBe(false);
    expect(DiagramSchema.safeParse({ kind: 'contour_bends', elevations_m: [220, 200, 180], bends_to: 'left' }).success).toBe(true);
  });

  it('grades the four diagrams in self-study without inserting their ids into diagnosis', () => {
    const cases = [
      ['q.phy.length-time-relativity.10', 'metric_ruler', 'numeric', ['3.4', '3.40'], '34'],
      ['q.phy.length-time-relativity.11', 'metric_ruler', 'numeric', ['2.7', '2.70'], '0.27'],
      ['q.geog.maps-contour-topography.14', 'contour_bends', 'fill_blank', ['山谷', '沟谷'], '山脊'],
      ['q.geog.maps-contour-topography.15', 'contour_bends', 'fill_blank', ['山脊'], '山谷'],
    ] as const;
    for (const [id, diagram, kind, answers, wrong] of cases) {
      const q = QuestionSchema.parse(real.questions.find((item) => item.id === id));
      expect(q.role, id).toBe('practice');
      expect(q.verify.status, id).toBe('unverified');
      expect(q.diagram?.kind, id).toBe(diagram);
      expect(q.diagnostic_parallel_of, id).toBeUndefined();
      if (q.question_type === 'numeric_or_fraction') expect(q.unit).toBe('cm');
      expect(verifyQuestionMath(q), id).toBeNull();
      for (const answer of answers) {
        expect(gradeQuestionSubmission(q, { kind, rawInput: answer, responseMs: 5000 }, 0).isCorrect, id).toBe(true);
      }
      expect(gradeQuestionSubmission(q, { kind, rawInput: wrong, responseMs: 5000 }, 0).isCorrect, id).toBe(false);
      expect(graph.questionsByTopic.get(q.topic_id)?.extras.map((item) => item.id)).not.toContain(id);
    }
    expect(real.questions.filter((q) =>
      q.topic_id === 'geog.maps-contour-topography' && q.verify.status === 'confirmed')).toHaveLength(12);
  });

  it('keeps unmatched chemistry and physics practice out of directly verified repeats', () => {
    for (const [topicId, ordinaryIds] of [
      ['chem.oxygen-lab-preparation', ['.3', '.10']],
      ['phy.length-time-relativity', ['.8']],
    ] as const) {
      const pair = graph.questionsByTopic.get(topicId)!;
      const original = selectDiagnosticQuestions(pair);
      expect(original.map((q) => q.id)).toEqual([`q.${topicId}.1`, `q.${topicId}.2`]);
      for (const suffix of ordinaryIds) {
        const q = pair.extras.find((item) => item.id === `q.${topicId}${suffix}`);
        expect(q?.role).toBe('practice');
        expect(q?.diagnostic_parallel_of).toBeUndefined();
      }
      const seen = Object.fromEntries(original.map(({ id }) => [id, 1]));
      expect(isFreshDiagnosticPair(selectDiagnosticQuestions(pair, seen), seen)).toBe(false);
    }
    const legacy = real.questions.find((item) => item.id === 'q.phy.length-time-relativity.8')!;
    expect(gradeQuestionSubmission(legacy, { kind: 'fill_blank', rawInput: '4.00', responseMs: 5000 }, 0).isCorrect).toBe(true);
    expect(gradeQuestionSubmission(legacy, { kind: 'fill_blank', rawInput: '4', responseMs: 5000 }, 0).isCorrect).toBe(false);
  });

  it('requires a fresh session after a dataset upgrade and still resumes the current version', () => {
    const session = createDiagnosticSession(real, 'phy.length-time-relativity');
    expect(resumeDiagnosticSession(real, session, {}).sessionId).toBe(session.sessionId);
    expect(() => resumeDiagnosticSession(real, { ...session, dataVersion: '0.2.1-beta' }, {})).toThrow();
  });
});

describe('Unconfirmed drafts', () => {
  const real = loadRealDataset();

  it('requires confirmation for all material except the named study drafts', () => {
    for (const t of real.topics) expect(t.verify.status, t.id).toBe('confirmed');
    for (const d of real.dependencies) expect(d.verify.status, `${d.from} -> ${d.to}`).toBe('confirmed');
    const studyDrafts = new Set([
      'q.geo.parallel-lines.10', 'q.geo.parallel-lines.11', 'q.func.graph-properties.11',
      'q.phy.length-time-relativity.10', 'q.phy.length-time-relativity.11',
      'q.geog.maps-contour-topography.14', 'q.geog.maps-contour-topography.15',
    ]);
    for (const q of real.questions) {
      expect(q.verify.status, q.id).toBe(studyDrafts.has(q.id) ? 'unverified' : 'confirmed');
    }
  });

  // A future draft pack ships as `unverified` until it is checked question by question.
  const DRAFT = { status: 'unverified' as const, notes: 'test draft' };
  const draftTopicId = 'eng.letters-case-sounds';
  const draftExtraTopicId = 'geo.similar-triangles';
  const draftExtraId = 'q.geo.similar-triangles.10';
  const dataset: RootTraceDataset = {
    ...real,
    topics: real.topics.map((t) => (t.id === draftTopicId ? { ...t, verify: DRAFT } : t)),
    dependencies: real.dependencies.map((d) =>
      d.from === draftTopicId || d.to === draftTopicId ? { ...d, verify: DRAFT } : d,
    ),
    questions: real.questions.map((q) =>
      q.topic_id === draftTopicId || q.id === draftExtraId ? { ...q, verify: DRAFT } : q,
    ),
  };

  it('a draft topic stays out of formal diagnosis: not an entry, not in the graph', () => {
    const graph = buildIndexedGraph(dataset);
    expect(() => createDiagnosticSession(dataset, draftTopicId)).toThrow(/not eligible/);
    expect(graph.topics.has(draftTopicId)).toBe(false);
    expect(graph.questionsByTopic.has(draftTopicId)).toBe(false);
    for (const deps of [...graph.incomingHard.values(), ...graph.incomingSoft.values()]) {
      for (const d of deps) {
        expect(d.from).not.toBe(draftTopicId);
        expect(d.to).not.toBe(draftTopicId);
      }
    }
  });

  it('a draft practice question inside a confirmed topic never reaches a diagnosis or a retest', () => {
    const graph = buildIndexedGraph(dataset);
    const pair = graph.questionsByTopic.get(draftExtraTopicId);
    expect(pair).toBeDefined();
    const served = [pair!.primary, pair!.confirm, ...pair!.extras].map((x) => x.id);
    expect(served).not.toContain(draftExtraId);
    expect(served.length).toBeGreaterThanOrEqual(9);
  });
});

describe('Per-subject lazy question bank', () => {
  const dataset = loadRealDataset();

  it('splits every question into exactly one subject chunk matching its topic', () => {
    const chunks = splitQuestionsBySubject(dataset.questions, dataset.topics);
    const subjectOf = new Map(dataset.topics.map((t) => [t.id, t.subject]));
    let total = 0;
    for (const [subject, qs] of chunks) {
      total += qs.length;
      for (const q of qs) expect(subjectOf.get(q.topic_id), q.id).toBe(subject);
    }
    expect(total).toBe(dataset.questions.length);
    expect([...chunks.keys()].sort()).toEqual([...VISIBLE_SUBJECT_IDS].sort());
  });

  it('serves a static count index identical to the real data (home page needs no download)', () => {
    const expected = buildQuestionIndex(dataset.questions, dataset.topics);
    expect(QUESTION_INDEX).toEqual(expected);
    expect(QUESTION_INDEX.total).toBe(dataset.questions.length);
    for (const t of dataset.topics) expect(QUESTION_INDEX.byTopic[t.id] ?? 0).toBeGreaterThan(0);
  });

  it('loads every subject a diagnosis can reach, so the engine graph is never truncated', () => {
    for (const entry of dataset.topics.filter((t) => isVerifyEligible(t.verify.status))) {
      const subjects = new Set(subjectsForDiagnosis(entry.id));
      expect(subjects.has(entry.subject)).toBe(true);
      const partial: RootTraceDataset = {
        ...dataset,
        questions: dataset.questions.filter((q) =>
          subjects.has(dataset.topics.find((t) => t.id === q.topic_id)!.subject),
        ),
      };
      const full = createDiagnosticSession(dataset, entry.id);
      const lazy = createDiagnosticSession(partial, entry.id);
      expect(Object.keys(lazy.nodeStates).sort(), entry.id).toEqual(
        Object.keys(full.nodeStates).sort(),
      );
    }
  });
});

describe('Per-subject lazy lessons (study_guide)', () => {
  const dataset = loadRealDataset();

  it('splits the lessons out of topics without losing or duplicating any', () => {
    const skeleton = stripStudyGuides(dataset.topics);
    expect(skeleton).toHaveLength(dataset.topics.length);
    for (const [i, t] of skeleton.entries()) {
      expect('study_guide' in t, t.id).toBe(false);
      const { study_guide: _omit, ...rest } = dataset.topics[i];
      expect(t).toEqual(rest);
    }
    const merged = Object.assign(
      {},
      ...VISIBLE_SUBJECT_IDS.map((s) => studyGuidesForSubject(dataset.topics, s)),
    );
    const withGuide = dataset.topics.filter((t) => t.study_guide);
    expect(Object.keys(merged).sort()).toEqual(withGuide.map((t) => t.id).sort());
    for (const t of withGuide) expect(merged[t.id]).toEqual(t.study_guide);
  });

  it('fills topic.study_guide on the web dataset once the subject chunk has loaded', async () => {
    const original = new Map(dataset.topics.map((t) => [t.id, t.study_guide]));
    const english = DATASET.topics.filter((t) => t.subject === 'english');
    // Subjects load once per process, so only assert "missing" for one nobody loaded yet.
    const history = DATASET.topics.filter((t) => t.subject === 'history');
    expect(history.every((t) => t.study_guide === undefined)).toBe(true);

    await ensureSubjectsLoaded(['english']);
    for (const t of english) expect(t.study_guide, t.id).toEqual(original.get(t.id));
    expect(history.every((t) => t.study_guide === undefined)).toBe(true);
  });
});

describe('Per-subject lazy explanation texts', () => {
  const dataset = loadRealDataset();
  const withoutMathCheck = (q: Question) => {
    const { math_check: _omit, ...rest } = q;
    return rest;
  };

  it('splits explanation texts out of questions without losing anything but math_check', () => {
    const core = stripQuestionTexts(dataset.questions);
    const texts = questionTexts(dataset.questions);
    expect(Object.keys(texts)).toHaveLength(dataset.questions.length);
    for (const [i, q] of core.entries()) {
      const original = dataset.questions[i];
      for (const field of [...QUESTION_TEXT_FIELDS, 'math_check'] as const) {
        expect(field in q, `${q.id}.${field}`).toBe(false);
      }
      expect({ ...q, ...texts[q.id] }).toEqual(withoutMathCheck(original));
    }
  });

  it('starts a diagnosis on questions only, then merges the texts into the same question objects', async () => {
    await ensureQuestionsLoaded(['geography']);
    expect(isSubjectQuestionsLoaded('geography')).toBe(true);
    const geoTopics = new Set(dataset.topics.filter((t) => t.subject === 'geography').map((t) => t.id));
    const geo = DATASET.questions.filter((q) => geoTopics.has(q.topic_id));
    expect(geo.length).toBe(QUESTION_INDEX.bySubject.geography);

    await ensureSubjectsLoaded(['geography']);
    expect(isSubjectLoaded('geography')).toBe(true);
    const original = new Map(dataset.questions.map((q) => [q.id, q]));
    for (const q of geo) expect(q, q.id).toEqual(withoutMathCheck(original.get(q.id)!));
  });
});

describe('Answer-form grading details', () => {
  const dataset = loadRealDataset();
  const byId = (id: string) => dataset.questions.find((q) => q.id === id)!;

  it('rejects a decimal when the fraction topic requires fraction form', () => {
    const q = byId('q.frac.basic-property-simplify.2');
    expect(q.question_type).toBe('numeric_or_fraction');
    const asDecimal = gradeQuestionSubmission(q, { kind: 'numeric', rawInput: '0.75', responseMs: 8000 }, 0);
    expect(asDecimal.isCorrect).toBe(false);
    expect(asDecimal.isUnsimplifiedEquivalent).toBe(true);
    const asFraction = gradeQuestionSubmission(q, { kind: 'numeric', rawInput: '3/4', responseMs: 8000 }, 0);
    expect(asFraction.isCorrect).toBe(true);
  });

  it('normalizes full-width characters and operator spacing in fill-in answers', () => {
    const q = byId('q.frac.factors-lcm.3');
    expect(q.question_type).toBe('fill_blank');
    if (q.question_type !== 'fill_blank') return;
    const fullWidth = q.accepted_answers[0]
      .split('')
      .map((ch) => (/[0-9A-Za-z]/.test(ch) ? String.fromCharCode(ch.charCodeAt(0) + 0xfee0) : ch))
      .join('');
    const res = gradeQuestionSubmission(q, { kind: 'fill_blank', rawInput: ` ${fullWidth} `, responseMs: 8000 }, 0);
    expect(res.isCorrect).toBe(true);

    const ineqQ = byId('q.eq.inequality-system.4');
    expect(
      gradeQuestionSubmission(ineqQ, { kind: 'fill_blank', rawInput: 'm ⩽ 2', responseMs: 8000 }, 0).isCorrect,
    ).toBe(true);
    expect(
      gradeQuestionSubmission(ineqQ, { kind: 'fill_blank', rawInput: 'm≤ 2', responseMs: 8000 }, 0).isCorrect,
    ).toBe(true);

    const dirQ = byId('q.phy.charge-current-direction.3');
    expect(
      gradeQuestionSubmission(dirQ, { kind: 'fill_blank', rawInput: '乙 -> 甲', responseMs: 8000 }, 0).isCorrect,
    ).toBe(true);

    // Outer quotes/guillemets and %-adjacent spacing are normalized cleanly
    const salineQ = byId('q.bio.cell-structure-life.2');
    expect(
      gradeQuestionSubmission(salineQ, { kind: 'fill_blank', rawInput: '0.9% 生理盐水', responseMs: 8000 }, 0)
        .isCorrect,
    ).toBe(true);
    const southSouthQ = byId('q.geog.population-culture-development.2');
    expect(
      gradeQuestionSubmission(southSouthQ, { kind: 'fill_blank', rawInput: '“南南合作”', responseMs: 8000 }, 0)
        .isCorrect,
    ).toBe(true);
    // Corner brackets and a single stray quote on either end are tolerated too
    const xinQingNianQ = byId('q.hist.xinhai-mayfourth-ccp-birth.2');
    for (const rawInput of ['「新青年」', '『新青年』', '“新青年', '新青年”', '《新青年']) {
      expect(
        gradeQuestionSubmission(xinQingNianQ, { kind: 'fill_blank', rawInput, responseMs: 8000 }, 0).isCorrect,
        rawInput,
      ).toBe(true);
    }
    expect(
      gradeQuestionSubmission(xinQingNianQ, { kind: 'fill_blank', rawInput: '“”', responseMs: 8000 }, 0).isCorrect,
    ).toBe(false);
    // A lone trailing apostrophe is meaningful in English (plural possessive) and is NOT stripped
    const possessiveQ = { ...xinQingNianQ, accepted_answers: ["students'"] } as Question;
    expect(
      gradeQuestionSubmission(possessiveQ, { kind: 'fill_blank', rawInput: 'students', responseMs: 8000 }, 0)
        .isCorrect,
    ).toBe(false);
    expect(
      gradeQuestionSubmission(possessiveQ, { kind: 'fill_blank', rawInput: "students'", responseMs: 8000 }, 0)
        .isCorrect,
    ).toBe(true);
    const nh3Q = byId('q.chem.salts-metathesis-fertilizers.2');
    expect(
      gradeQuestionSubmission(nh3Q, { kind: 'fill_blank', rawInput: 'nh3', responseMs: 8000 }, 0).isCorrect,
    ).toBe(false);
    expect(
      gradeQuestionSubmission(nh3Q, { kind: 'fill_blank', rawInput: 'NH3', responseMs: 8000 }, 0).isCorrect,
    ).toBe(true);
  });

  it('keeps textbook-aligned study drafts out of the diagnostic question pool', () => {
    const ids = ['q.geo.parallel-lines.10', 'q.geo.parallel-lines.11'];
    const practice = dataset.questions.filter((q) => ids.includes(q.id));
    expect(practice.map((q) => q.question_type)).toEqual(['match_pairs', 'error_spot']);
    for (const q of practice) {
      expect(q.role).toBe('practice');
      expect(q.verify.status).toBe('unverified');
      expect(q.diagnostic_parallel_of).toBeUndefined();
    }
    const pair = buildIndexedGraph(dataset).questionsByTopic.get('geo.parallel-lines')!;
    expect([pair.primary.id, pair.confirm.id]).toEqual(['q.geo.parallel-lines.1', 'q.geo.parallel-lines.2']);
    for (const id of ids) expect(pair.extras.map((q) => q.id)).not.toContain(id);
  });

  it('provides the base bank plus individually reviewed pilot questions and study drafts with full explanations', () => {
    expect(dataset.topics).toHaveLength(229);
    expect(dataset.questions.filter((q) => q.verify.status === 'confirmed')).toHaveLength(2291 + approvals.length);
    expect(dataset.questions.filter((q) => q.verify.status === 'unverified')).toHaveLength(7);

    const expanded = new Set(['chemistry', 'biology', 'geography', 'history']);
    for (const topic of dataset.topics) {
      const topicQs = dataset.questions.filter((q) => q.topic_id === topic.id);
      const expected = expanded.has(topic.subject) ? 12 : 9;
      // A few topics carry extra practice questions added for coverage gaps (ids .10 and up).
      const base = topicQs.filter((q) => Number(q.id.split('.').pop()) <= expected);
      expect(base.length, `Expected ${expected} questions on ${topic.id}`).toBe(expected);
    }

    for (const q of dataset.questions) {
      expect(q.solving_tip?.trim().length ?? 0, `${q.id} missing solving_tip`).toBeGreaterThanOrEqual(18);
      expect(q.explanation.trim().length, `${q.id} explanation too brief`).toBeGreaterThanOrEqual(75);
      expect(q.pitfall_summary?.trim().length ?? 0, `${q.id} missing pitfall_summary`).toBeGreaterThanOrEqual(18);
      expect(q.core_understanding?.trim().length ?? 0, `${q.id} missing core_understanding`).toBeGreaterThanOrEqual(18);
      expect(q.extension_tip?.trim().length ?? 0, `${q.id} missing extension_tip`).toBeGreaterThanOrEqual(22);
    }
  });

  it('mixes >= 5 question types per topic with <= 4 single-choice, >= 3 interactive/open questions, and match_pairs/error_spot', () => {
    for (const topic of dataset.topics) {
      const topicQs = dataset.questions.filter((q) => q.topic_id === topic.id);
      const types = new Set(topicQs.map((q) => q.question_type));
      const choiceCount = topicQs.filter((q) => q.question_type === 'choice').length;
      const openCount = topicQs.filter((q) =>
        ['numeric_or_fraction', 'fill_blank', 'step_order', 'match_pairs', 'error_spot'].includes(
          q.question_type,
        ),
      ).length;
      expect(types.size, `${topic.id} distinct question types`).toBeGreaterThanOrEqual(5);
      expect(choiceCount, `${topic.id} single-choice count`).toBeLessThanOrEqual(4);
      expect(openCount, `${topic.id} open/interactive count`).toBeGreaterThanOrEqual(3);
      expect(
        types.has('match_pairs') || types.has('error_spot'),
        `${topic.id} must include match_pairs or error_spot`,
      ).toBe(true);
    }
  });

  it('gives every topic a full 7-part structured micro-lesson', () => {
    for (const topic of dataset.topics) {
      const sg = topic.study_guide;
      expect(sg, `${topic.id} study_guide`).toBeDefined();
      expect(sg!.core_rules?.length ?? 0, `${topic.id} core_rules`).toBeGreaterThanOrEqual(2);
      expect(sg!.steps.length, `${topic.id} study_guide.steps`).toBeGreaterThanOrEqual(3);
      expect(sg!.worked_example, `${topic.id} worked_example`).toBeDefined();
      expect(sg!.worked_example!.walkthrough.length).toBeGreaterThanOrEqual(2);
      expect(sg!.mistake_contrast, `${topic.id} mistake_contrast`).toBeDefined();
      expect(sg!.quick_checks?.length ?? 0, `${topic.id} quick_checks`).toBeGreaterThanOrEqual(1);
      const prompts = dataset.questions.filter((q) => q.topic_id === topic.id).map((q) => q.prompt.trim());
      expect(prompts, `${topic.id} worked_example must not copy a question`).not.toContain(
        sg!.worked_example!.problem.trim(),
      );
    }
  });

  it('wires all 7 subjects, recommended entries, and modules cleanly into UI metadata', () => {
    expect(VISIBLE_SUBJECT_IDS).toEqual([...ALL_SUBJECT_IDS]);
    const topicById = new Map(dataset.topics.map((t) => [t.id, t]));
    for (const subId of ALL_SUBJECT_IDS) {
      const meta = SUBJECT_META[subId];
      expect(meta.recommendedEntryIds.length).toBeGreaterThanOrEqual(4);
      for (const rec of meta.recommendedEntryIds) {
        const topic = topicById.get(rec.id);
        expect(topic, `Recommended entry ${rec.id} for ${subId}`).toBeDefined();
        expect(topic!.subject).toBe(subId);
      }
      for (const mod of meta.modules) {
        expect(MODULE_META[mod].subject).toBe(subId);
      }
    }
    for (const topic of dataset.topics) {
      expect(SUBJECT_META[topic.subject].modules).toContain(topic.module);
    }
  });
});
