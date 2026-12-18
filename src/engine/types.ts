import type {
  ChoiceKey,
  EdgeStrength,
  Question,
  QuestionRole,
  Stage,
  StudyGuide,
  SubjectId,
  VerifyMetadata,
} from '../schema/index.ts';

export interface DiagnosticConfig {
  /** Maximum total questions asked in a single session (default: 24) */
  maxQuestions: number;
  /** Maximum elapsed time in seconds before graceful stop (default: 720s = 12 min) */
  maxDurationSec: number;
  /** Minimum response time in ms; faster correct answers are flagged as rapid guesses (no pruning) */
  minResponseMs: number;
  /** Enable topological midpoint cut-point jumping when unvisited hard chain depth > 4 */
  enableAnchorJump: boolean;
  /** Probe direct soft prerequisites as non-binding hints once hard roots are localized */
  probeSoftWhenRooted: boolean;
}

export type AnswerSubmission =
  | { kind: 'choice'; selectedOption: ChoiceKey; responseMs: number }
  | { kind: 'multi_choice'; selectedOptions: ChoiceKey[]; responseMs: number }
  | { kind: 'numeric'; rawInput: string; responseMs: number }
  | { kind: 'fill_blank'; rawInput: string; responseMs: number }
  | { kind: 'true_false'; selectedBoolean: boolean; responseMs: number }
  | { kind: 'step_order'; orderedIds: string[]; responseMs: number }
  | {
      kind: 'match_pairs';
      pairs: Array<{ left_id: string; right_id: string }>;
      responseMs: number;
    }
  | {
      kind: 'error_spot';
      selectedStepId: string;
      selectedCorrection: ChoiceKey;
      responseMs: number;
    }
  | { kind: 'skip'; responseMs: number }
  | { kind: 'flag_question'; reason?: string; responseMs: number };

export interface AnswerRecord {
  questionId: string;
  topicId: string;
  role: QuestionRole;
  submission: AnswerSubmission;
  isCorrect: boolean;
  isRapidGuess: boolean;
  isUnsimplifiedEquivalent?: boolean;
  misconception?: string;
  answeredAtIso: string;
}

export type NodeEvaluationStatus =
  | 'untested'
  | 'skipped'
  | 'testing'
  | 'mastered'
  | 'inferred_mastered'
  | 'weak'
  | 'inferred_affected'
  | 'unstable';

export interface NodeSessionState {
  topicId: string;
  status: NodeEvaluationStatus;
  prunedByTopicId?: string;
  probedViaSoftFrom?: string;
  questionIdsAsked: string[];
}

export type TerminationReason =
  | 'entry_mastered'
  | 'localized_roots'
  | 'question_limit_reached'
  | 'time_limit_reached';

export interface DiagnosticSession {
  /** A short check of a previously flagged topic, kept separate from step practice. */
  targetedRetest?: {
    reportId: string;
    generatedAtIso: string;
    dataVersion?: string;
    pending?: { topicId: string; topicName: string }[];
    seenIds?: string[];
  };
  sessionId: string;
  subject: SubjectId;
  dataVersion: string;
  entryTopicId: string;
  startedAtIso: string;
  elapsedSec: number;
  config: DiagnosticConfig;
  status: 'active' | 'completed';
  terminationReason?: TerminationReason;
  currentTopicId: string | null;
  currentQuestionId: string | null;
  nodeStates: Record<string, NodeSessionState>;
  answers: AnswerRecord[];
  flaggedQuestionIds: string[];
  /**
   * How many times the child had already seen each question (diagnoses, report-card retests,
   * self-study practice) when this session started. Restricted to questions of the session's
   * backward cone. Missing/empty means "nothing seen" — the classic primary/confirm pair is used.
   */
  questionExposure?: Record<string, number>;
}

/** Map of questionId → number of times the child has already seen that question. */
export type QuestionExposure = Readonly<Record<string, number>>;

export interface TraceGraphNode {
  topicId: string;
  name: string;
  grade: number;
  stage: Stage;
  status: NodeEvaluationStatus;
  isRootWeakness: boolean;
  isSoftHint: boolean;
  isEntry: boolean;
  verify: VerifyMetadata;
}

export interface TraceGraphEdge {
  from: string;
  to: string;
  strength: EdgeStrength;
  reason: string;
  probe_only?: boolean;
  verify: VerifyMetadata;
}

export interface EvidenceItem {
  topicId: string;
  topicName: string;
  grade: number;
  nodeStatus: 'weak' | 'unstable';
  questionId: string;
  question: Question;
  prompt: string;
  studentAnswerLabel: string;
  correctAnswerLabel: string;
  misconception?: string;
  explanation: string;
  coreUnderstanding?: string;
}

export interface AnsweredQuestionReview {
  orderIndex: number;
  topicId: string;
  topicName: string;
  grade: number;
  isCorrect: boolean;
  isSkippedOrFlagged: boolean;
  question: Question;
  studentAnswerLabel: string;
  correctAnswerLabel: string;
  misconception?: string;
  explanation: string;
  coreUnderstanding?: string;
}

export interface RemediationStep {
  stepNumber: number;
  topicId: string;
  topicName: string;
  grade: number;
  stage: Stage;
  roleInPath: 'root_weakness' | 'weak_link' | 'unstable_check' | 'affected_bridge' | 'entry_retest';
  whyThisStep: string;
  masteryStandard: string;
  studyGuide?: StudyGuide;
  retestQuestion: Question;
  retestQuestionId: string;
  retestQuestionPrompt: string;
  retestQuestionAnswerLabel: string;
  retestQuestionExplanation: string;
  retestQuestionCoreUnderstanding?: string;
  /** Further unseen same-topic questions for "换一道同类题再试" after a failed retest (may be absent in older reports). */
  retestAlternateIds?: string[];
  verify: VerifyMetadata;
}

export interface DiagnosticReport {
  /** Missing in older reports, which cannot establish independent retest evidence. */
  verifiedPairTopicIds?: string[];
  /** Previously shown questions relevant to this report, for offline transfer. */
  previouslySeenIds?: string[];
  comparison?: import('./report.ts').RootProgressComparison;
  reportId: string;
  subject: SubjectId;
  dataVersion: string;
  generatedAtIso: string;
  entryTopicId: string;
  entryTopicName: string;
  terminationReason: TerminationReason;
  isCompleteLocalization: boolean;
  headline: string;
  summaryDetail: string;
  rootWeakTopicIds: string[];
  weakTopicIds: string[];
  unstableTopicIds: string[];
  softHintTopicIds: string[];
  masteredTopicIds: string[];
  inferredMasteredTopicIds: string[];
  /** Skipped for brevity, with no inference of mastery across a probe-only dependency. */
  skippedTopicIds?: string[];
  traceNodes: TraceGraphNode[];
  traceEdges: TraceGraphEdge[];
  evidenceItems: EvidenceItem[];
  allQuestionReviews: AnsweredQuestionReview[];
  remediationSteps: RemediationStep[];
  retestAdvice: string[];
  stats: {
    questionsAnswered: number;
    elapsedSec: number;
    nodesDirectlyTested: number;
    nodesPrunedByMastery: number;
  };
}
