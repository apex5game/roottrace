import { z } from 'zod';

/**
 * Two-step review status. `unverified` = a draft that has only passed the programmatic checks;
 * `confirmed` = every answer, distractor and explanation was checked one by one. Only confirmed
 * topics, links and questions enter a diagnosis. Mistakes found later come in through the
 * in-app feedback links (GitHub issues) and are fixed in place.
 */
export const VerifyStatusSchema = z.enum(['unverified', 'confirmed']);
export type VerifyStatus = z.infer<typeof VerifyStatusSchema>;

const IsoDateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const VerifyMetadataSchema = z
  .object({
    status: VerifyStatusSchema,
    reviewer: z.string().min(1).optional(),
    date: z.string().regex(IsoDateRegex, 'date must be YYYY-MM-DD').optional(),
    notes: z.string().optional(),
  })
  .superRefine((val, ctx) => {
    if (val.status !== 'unverified') {
      if (!val.reviewer || val.reviewer.trim().length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['reviewer'],
          message: `reviewer is required when verify.status is "${val.status}"`,
        });
      }
      if (!val.date) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['date'],
          message: `date (YYYY-MM-DD) is required when verify.status is "${val.status}"`,
        });
      }
    }
  });
export type VerifyMetadata = z.infer<typeof VerifyMetadataSchema>;

export const ALL_SUBJECT_IDS = [
  'math',
  'english',
  'physics',
  'chemistry',
  'biology',
  'geography',
  'history',
] as const;
export const SubjectSchema = z.enum(ALL_SUBJECT_IDS);
export type SubjectId = z.infer<typeof SubjectSchema>;

export const ChainModuleSchema = z.enum([
  // Mathematics
  'num_dec_ops',
  'fraction',
  'rational',
  'linear_eq',
  'linear_func',
  'quad_func_alg',
  'geometry',
  'stat_prob',
  // English
  'eng_foundation',
  'eng_tense_voice',
  'eng_clauses',
  // Physics
  'phy_mechanics',
  'phy_electricity',
  'phy_optics_waves',
  'phy_thermal_energy',
  // Chemistry
  'chem_matter_micro',
  'chem_elements_reactions',
  'chem_metals_solutions',
  'chem_acids_bases_society',
  // Biology
  'bio_cells_diversity',
  'bio_plants_ecology',
  'bio_human_health',
  'bio_genetics_evolution',
  // Geography
  'geo_earth_maps',
  'geo_world_general',
  'geo_world_regions',
  'geo_china',
  // History
  'hist_ancient_china',
  'hist_modern_china',
  'hist_contemporary_china',
  'hist_world',
]);
export type ChainModule = z.infer<typeof ChainModuleSchema>;

export const StageSchema = z.enum(['小学', '初中']);
export type Stage = z.infer<typeof StageSchema>;

/**
 * Fully worked demonstration problem inside the micro-lesson ("例题示范").
 * Shows the steps of the guide applied once, end-to-end, before the child practises alone.
 */
export const WorkedExampleSchema = z.object({
  /** Original example problem (not copied from any copyrighted source) */
  problem: z.string().min(6),
  /** 2-5 narrated solving steps that mirror `study_guide.steps` */
  walkthrough: z.array(z.string().min(4)).min(2).max(5),
  /** Final answer stated plainly */
  answer: z.string().min(1),
});
export type WorkedExample = z.infer<typeof WorkedExampleSchema>;

/**
 * Side-by-side wrong vs. right demonstration inside the micro-lesson ("正误对比门诊").
 */
export const MistakeContrastSchema = z.object({
  /** Typical faulty student expression, step, or sentence */
  wrong: z.string().min(3),
  /** Correct expression, step, or sentence */
  correct: z.string().min(3),
  /** Concise explanation of why the wrong form fails and how to spot it */
  analysis: z.string().min(8),
});
export type MistakeContrast = z.infer<typeof MistakeContrastSchema>;

/**
 * Interactive Feynman oral self-check Q&A inside the micro-lesson ("费曼自检快问快答").
 */
export const QuickCheckItemSchema = z.object({
  question: z.string().min(6),
  answer: z.string().min(4),
});
export type QuickCheckItem = z.infer<typeof QuickCheckItemSchema>;

/**
 * Actionable child study micro-lesson & parent coaching guide attached to every topic.
 */
export const StudyGuideSchema = z.object({
  /** Plain-language explanation a child and parent can understand in 1 minute */
  concept_plain: z.string().min(8),
  /** 2-4 crisp core formulas, grammar templates, or memory rhymes ("核心公式与必背口诀") */
  core_rules: z.array(z.string().min(6)).min(2).max(4).optional(),
  /** 2-5 concrete step-by-step action rules for solving problems in this topic */
  steps: z.array(z.string().min(4)).min(2).max(5),
  /** Common trap / mistake alert */
  pitfall: z.string().min(6),
  /** Concrete 1-sentence tip for parents on how to check understanding without lecturing */
  parent_tip: z.string().min(8),
  /** One fully worked example applying the steps ("例题示范") */
  worked_example: WorkedExampleSchema.optional(),
  /** Side-by-side wrong vs. right contrast ("正误对比门诊") */
  mistake_contrast: MistakeContrastSchema.optional(),
  /** 1-3 click-to-reveal oral self-check Q&A items ("费曼自检快问快答") */
  quick_checks: z.array(QuickCheckItemSchema).min(1).max(3).optional(),
});
export type StudyGuide = z.infer<typeof StudyGuideSchema>;

export const TopicIdRegex = /^[a-z][a-z0-9_]*\.[a-z0-9-]+$/;

export const TopicSchema = z.object({
  id: z.string().regex(TopicIdRegex, 'Topic ID must follow <namespace>.<kebab-name>'),
  subject: SubjectSchema.default('math'),
  name: z.string().min(2),
  grade: z.number().int().min(1).max(9),
  stage: StageSchema,
  module: ChainModuleSchema,
  standard: z.string().min(4),
  curriculum_ref: z.string().min(4),
  mastery: z.string().min(6),
  study_guide: StudyGuideSchema.optional(),
  anchor: z.boolean().optional(),
  verify: VerifyMetadataSchema,
});
export type Topic = z.infer<typeof TopicSchema>;

export const EdgeStrengthSchema = z.enum(['hard', 'soft']);
export type EdgeStrength = z.infer<typeof EdgeStrengthSchema>;

export const DependencySchema = z.object({
  from: z.string().regex(TopicIdRegex, 'Invalid source topic ID'),
  to: z.string().regex(TopicIdRegex, 'Invalid target topic ID'),
  strength: EdgeStrengthSchema,
  reason: z
    .string()
    .trim()
    .min(6, 'Every prerequisite edge must state a clear pedagogical reason (>= 6 chars)'),
  dispute_note: z.string().optional(),
  /** May guide a follow-up probe, but passing the child cannot establish this prerequisite. */
  probe_only: z.boolean().optional(),
  verify: VerifyMetadataSchema,
});
export type Dependency = z.infer<typeof DependencySchema>;

/**
 * Declarative vector diagrams.
 */
export const FractionBarDiagramSchema = z.object({
  kind: z.literal('fraction_bar'),
  caption: z.string().optional(),
  bars: z
    .array(
      z.object({
        label: z.string().optional(),
        totalParts: z.number().int().min(2).max(24),
        shadedParts: z.number().int().min(0).max(24),
        highlightColor: z.enum(['teal', 'amber', 'indigo']).optional(),
      }),
    )
    .min(1)
    .max(4),
});

export const NumberLineDiagramSchema = z.object({
  kind: z.literal('number_line'),
  caption: z.string().optional(),
  min: z.number(),
  max: z.number(),
  step: z.number().positive(),
  points: z.array(
    z.object({
      value: z.number(),
      label: z.string().min(1),
      showValue: z.boolean().optional(),
      color: z.enum(['red', 'blue', 'teal']).optional(),
    }),
  ),
  arrows: z
    .array(
      z.object({
        from: z.number(),
        to: z.number(),
        label: z.string().optional(),
      }),
    )
    .optional(),
});

export const CartesianPlotDiagramSchema = z.object({
  kind: z.literal('cartesian_plot'),
  caption: z.string().optional(),
  xRange: z.tuple([z.number(), z.number()]),
  yRange: z.tuple([z.number(), z.number()]),
  lines: z.array(
    z.object({
      slope: z.number(),
      intercept: z.number(),
      label: z.string().optional(),
      style: z.enum(['solid', 'dashed']).optional(),
      color: z.enum(['teal', 'indigo', 'rose']).optional(),
    }),
  ),
  points: z
    .array(
      z.object({
        x: z.number(),
        y: z.number(),
        label: z.string().optional(),
        showCoords: z.boolean().optional(),
      }),
    )
    .optional(),
});

export const MetricRulerDiagramSchema = z.object({
  kind: z.literal('metric_ruler'),
  max_cm: z.number().int().min(3).max(6),
  start_mm: z.number().int().nonnegative(),
  end_mm: z.number().int().positive(),
});

export const ContourBendsDiagramSchema = z.object({
  kind: z.literal('contour_bends'),
  elevations_m: z.tuple([z.number().int(), z.number().int(), z.number().int()]),
  bends_to: z.enum(['left', 'right']),
});

export const DiagramSchema = z.discriminatedUnion('kind', [
  FractionBarDiagramSchema,
  NumberLineDiagramSchema,
  CartesianPlotDiagramSchema,
  MetricRulerDiagramSchema,
  ContourBendsDiagramSchema,
]).superRefine((diagram, ctx) => {
  if (diagram.kind === 'metric_ruler' &&
      (diagram.start_mm >= diagram.end_mm || diagram.end_mm > 10 * diagram.max_cm)) {
    ctx.addIssue({ code: 'custom', path: ['end_mm'], message: '纸条两端须从左到右落在尺的刻度内。' });
  }
  if (diagram.kind === 'contour_bends') {
    const [a, b, c] = diagram.elevations_m;
    if (b === a || b - a !== c - b) {
      ctx.addIssue({ code: 'custom', path: ['elevations_m'], message: '三条等高线的标高须等距递增或递减。' });
    }
  }
});
export type Diagram = z.infer<typeof DiagramSchema>;

/**
 * Machine-verifiable mathematical or rule proof attached to every diagnostic question.
 */
export const MathCheckSchema = z.discriminatedUnion('kind', [
  z.object({
    kind: z.literal('rational_eval'),
    expression: z.string().min(1),
    expected: z.string().min(1),
  }),
  z.object({
    kind: z.literal('linear_root'),
    lhs: z.string().min(1),
    rhs: z.string().min(1),
    root: z.string().min(1),
  }),
  z.object({
    kind: z.literal('linear_func_eval'),
    slope: z.string().min(1),
    intercept: z.string().min(1),
    checks: z
      .array(
        z.object({
          x: z.string().min(1),
          y: z.string().min(1),
        }),
      )
      .min(1),
  }),
  z.object({
    kind: z.literal('order_compare'),
    left: z.string().min(1),
    op: z.enum(['<', '>', '=']),
    right: z.string().min(1),
  }),
  z.object({
    kind: z.literal('rule_verified'),
    rule_note: z.string().min(4),
  }),
]);
export type MathCheck = z.infer<typeof MathCheckSchema>;

export const ChoiceKeySchema = z.enum(['A', 'B', 'C', 'D', 'E']);
export type ChoiceKey = z.infer<typeof ChoiceKeySchema>;

export const ChoiceOptionSchema = z.object({
  key: ChoiceKeySchema,
  label: z.string().min(1),
  math_value: z.string().optional(),
  misconception: z.string().optional(),
});
export type ChoiceOption = z.infer<typeof ChoiceOptionSchema>;

export const QuestionRoleSchema = z.enum(['primary', 'confirm', 'practice']);
export type QuestionRole = z.infer<typeof QuestionRoleSchema>;

const BaseQuestionFields = {
  id: z.string().regex(/^q\.[a-z][a-z0-9_]*\.[a-z0-9-]+\.[1-9]\d*$/),
  topic_id: z.string().regex(TopicIdRegex),
  role: QuestionRoleSchema,
  prompt: z.string().min(6),
  diagram: DiagramSchema.optional(),
  /** Optional next step shown after a correct response; describes only what was checked. */
  correct_feedback: z.string().trim().min(1).max(160).optional(),
  /** First-glance entry angle: what keyword/signal to spot and how to start thinking */
  solving_tip: z.string().min(8).optional(),
  /** Detailed step-by-step derivation, reasoning, and verification check */
  explanation: z.string().min(8),
  /** Summary of the most common student traps and how to avoid them */
  pitfall_summary: z.string().min(8).optional(),
  /** Underlying principle, rule of thumb, or cross-grade conceptual takeaway */
  core_understanding: z.string().min(6).optional(),
  /** Transferable follow-up variant or 1-sentence parent check-in question with answer */
  extension_tip: z.string().min(8).optional(),
  math_check: MathCheckSchema,
  verify: VerifyMetadataSchema,
  /**
   * Set on a practice question that probes the same skill as the topic's `primary` (or `confirm`)
   * question at the same or lower difficulty. Re-diagnosis rotates these in first, so a child
   * retested on a fixed root gets a fair parallel question rather than a harder practice item.
   * Maintained in scripts/seed/diagnostic-parallels.ts.
   */
  diagnostic_parallel_of: z.enum(['primary', 'confirm']).optional(),
};

export interface QuestionDeepExplanation {
  solving_tip: string;
  explanation: string;
  pitfall_summary: string;
  core_understanding: string;
  extension_tip: string;
}

/** 1. Single-choice diagnostic question */
export const ChoiceQuestionSchema = z.object({
  ...BaseQuestionFields,
  question_type: z.literal('choice'),
  options: z.array(ChoiceOptionSchema).min(3).max(5),
  correct_option: ChoiceKeySchema,
});

/** 2. Multi-choice concept discrimination question */
export const MultiChoiceQuestionSchema = z.object({
  ...BaseQuestionFields,
  question_type: z.literal('multi_choice'),
  options: z.array(ChoiceOptionSchema).min(4).max(5),
  correct_options: z.array(ChoiceKeySchema).min(2).max(4),
  misconception_hint: z.string().optional(),
});

/** 3. Exact numeric or fraction input question */
export const NumericQuestionSchema = z.object({
  ...BaseQuestionFields,
  question_type: z.literal('numeric_or_fraction'),
  correct_value: z.string().min(1),
  unit: z.string().optional(),
  input_hint: z.string().optional(),
  require_simplified: z.boolean().optional(),
  /** When true, a decimal input (e.g. 0.75 for 3/4) is graded wrong: the topic is about fraction form itself */
  require_fraction_form: z.boolean().optional(),
});

/** 4. Keyword / word-form / expression fill-in-the-blank question */
export const FillBlankQuestionSchema = z.object({
  ...BaseQuestionFields,
  question_type: z.literal('fill_blank'),
  accepted_answers: z.array(z.string().min(1)).min(1),
  case_sensitive: z.boolean().optional(),
  placeholder: z.string().optional(),
  misconception_hint: z.string().optional(),
});

/** 5. True/False error-clinic diagnostic question ("错题门诊判断") */
export const TrueFalseQuestionSchema = z.object({
  ...BaseQuestionFields,
  question_type: z.literal('true_false'),
  correct_boolean: z.boolean(),
  misconception_hint: z.string().optional(),
});

/** 6. Step-ordering / word-ordering interactive sequence question */
export const StepOrderItemSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
});
export type StepOrderItem = z.infer<typeof StepOrderItemSchema>;

export const StepOrderQuestionSchema = z.object({
  ...BaseQuestionFields,
  question_type: z.literal('step_order'),
  items: z.array(StepOrderItemSchema).min(3).max(6),
  correct_order: z.array(z.string().min(1)).min(3).max(6),
  misconception_hint: z.string().optional(),
});

/** 7. Concept / case / formula pair-matching diagnostic question ("配对题") */
export const MatchPairItemSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
});
export type MatchPairItem = z.infer<typeof MatchPairItemSchema>;

export const MatchPairMappingSchema = z.object({
  left_id: z.string().min(1),
  right_id: z.string().min(1),
});
export type MatchPairMapping = z.infer<typeof MatchPairMappingSchema>;

export const MatchPairsQuestionSchema = z.object({
  ...BaseQuestionFields,
  question_type: z.literal('match_pairs'),
  left_items: z.array(MatchPairItemSchema).min(3).max(5),
  right_options: z.array(MatchPairItemSchema).min(3).max(6),
  correct_pairs: z.array(MatchPairMappingSchema).min(3).max(5),
  misconception_hint: z.string().optional(),
});

/** 8. Multi-step derivation bug-spotting & correction question ("分步找错门诊题") */
export const ErrorSpotStepSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
});
export type ErrorSpotStep = z.infer<typeof ErrorSpotStepSchema>;

export const ErrorSpotQuestionSchema = z.object({
  ...BaseQuestionFields,
  question_type: z.literal('error_spot'),
  steps: z.array(ErrorSpotStepSchema).min(3).max(5),
  /** ID of the FIRST step where the student's derivation/sentence/calculation goes wrong */
  error_step_id: z.string().min(1),
  /** 3-4 candidate ways to fix that faulty step */
  correction_options: z.array(ChoiceOptionSchema).min(3).max(4),
  correct_option: ChoiceKeySchema,
  misconception_hint: z.string().optional(),
});

export const QuestionSchema = z.discriminatedUnion('question_type', [
  ChoiceQuestionSchema,
  MultiChoiceQuestionSchema,
  NumericQuestionSchema,
  FillBlankQuestionSchema,
  TrueFalseQuestionSchema,
  StepOrderQuestionSchema,
  MatchPairsQuestionSchema,
  ErrorSpotQuestionSchema,
]);

export type Question = z.infer<typeof QuestionSchema>;
export type ChoiceQuestion = z.infer<typeof ChoiceQuestionSchema>;
export type MultiChoiceQuestion = z.infer<typeof MultiChoiceQuestionSchema>;
export type NumericQuestion = z.infer<typeof NumericQuestionSchema>;
export type FillBlankQuestion = z.infer<typeof FillBlankQuestionSchema>;
export type TrueFalseQuestion = z.infer<typeof TrueFalseQuestionSchema>;
export type StepOrderQuestion = z.infer<typeof StepOrderQuestionSchema>;
export type MatchPairsQuestion = z.infer<typeof MatchPairsQuestionSchema>;
export type ErrorSpotQuestion = z.infer<typeof ErrorSpotQuestionSchema>;

export const ManifestSchema = z.object({
  dataset_id: z.string().min(3),
  data_version: z.string().regex(/^\d+\.\d+\.\d+(-[a-z0-9.]+)?$/),
  updated_at: z.string().regex(IsoDateRegex),
  license: z.literal('CC-BY-4.0'),
  chain_name: z.string().min(4),
  description: z.string().min(6),
});
export type Manifest = z.infer<typeof ManifestSchema>;

export interface RootTraceDataset {
  manifest: Manifest;
  topics: Topic[];
  dependencies: Dependency[];
  questions: Question[];
}

export * from './rational.ts';
export * from './validator.ts';
