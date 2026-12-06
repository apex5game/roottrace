import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import {
  ManifestSchema,
  TopicSchema,
  DependencySchema,
  QuestionSchema,
  type Question,
  type RootTraceDataset,
} from '../src/schema/index.ts';
import {
  buildDiagnosticReport,
  buildIndexedGraph,
  createDiagnosticSession,
  gradeQuestionSubmission,
  getCurrentQuestion,
  getProperHardAncestors,
  submitDiagnosticAnswer,
  type AnswerSubmission,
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
  }
}

function runSimulatedStudent(
  dataset: RootTraceDataset,
  entryTopicId: string,
  latentRootIds: string[],
) {
  const graph = buildIndexedGraph(dataset, false);
  const brokenTopics = new Set<string>(latentRootIds);
  for (const tId of graph.topics.keys()) {
    const ancs = getProperHardAncestors(graph, tId);
    if (latentRootIds.some((r) => ancs.has(r))) {
      brokenTopics.add(tId);
    }
  }

  let session = createDiagnosticSession(dataset, entryTopicId);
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

describe('RootTrace Multi-Subject & 6-Question-Type Diagnostic Engine', () => {
  const dataset = loadRealDataset();

  it('Grades all 6 question types accurately (choice, multi_choice, numeric, fill_blank, true_false, step_order)', () => {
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
  });
});
