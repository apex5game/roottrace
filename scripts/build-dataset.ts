import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  validateRawDataset,
  type ChainModule,
  type Dependency,
  type Manifest,
  type Question,
  type QuestionDeepExplanation,
  type Topic,
} from '../src/schema/index.ts';
import { MATH_TOPICS_PART1, MATH_QUESTIONS_PART1 } from './seed/math-part1.ts';
import {
  MATH_TOPICS_PART2,
  MATH_QUESTIONS_PART2,
  MATH_DEPENDENCIES,
} from './seed/math-part2.ts';
import {
  ENGLISH_TOPICS,
  ENGLISH_DEPENDENCIES,
  ENGLISH_QUESTIONS,
} from './seed/english-data.ts';
import {
  PHYSICS_TOPICS,
  PHYSICS_DEPENDENCIES,
  PHYSICS_QUESTIONS,
} from './seed/physics-data.ts';
import {
  validateSliceExpansion,
  validateTopicPack,
  type SeedSliceExpansion,
  type SeedTopicPack,
} from './seed/validate-slice.ts';
import { SLICE_EXPANSION as MATH_FRAC_SLICE } from './seed/math-frac-extra.ts';
import { SLICE_EXPANSION as MATH_RAT_EQ1_SLICE } from './seed/math-rat-eq1-extra.ts';
import { SLICE_EXPANSION as MATH_EQ2_FUNC_SLICE } from './seed/math-eq2-func-extra.ts';
import { SLICE_EXPANSION as MATH_GEO_SLICE } from './seed/math-geo-extra.ts';
import { SLICE_EXPANSION as ENGLISH_PART1_SLICE } from './seed/english-part1-extra.ts';
import { SLICE_EXPANSION as ENGLISH_PART2_SLICE } from './seed/english-part2-extra.ts';
import { SLICE_EXPANSION as PHYSICS_MECH_SLICE } from './seed/physics-mech-extra.ts';
import { SLICE_EXPANSION as PHYSICS_ELEC_SLICE } from './seed/physics-elec-extra.ts';
import { TOPIC_PACK as MATH_ALG8_PACK } from './seed/math-alg8-pack.ts';
import { TOPIC_PACK as MATH_QUAD9_PACK } from './seed/math-quad9-pack.ts';
import { TOPIC_PACK as MATH_GEO9_PACK } from './seed/math-geo9-pack.ts';
import { TOPIC_PACK as MATH_PRIM_OPS_PACK } from './seed/math-prim-ops-pack.ts';
import { TOPIC_PACK as MATH_PRIM_ALG_NUM_PACK } from './seed/math-prim-alg-num-pack.ts';
import { TOPIC_PACK as MATH_PRIM_GEO1_PACK } from './seed/math-prim-geo1-pack.ts';
import { TOPIC_PACK as MATH_PRIM_GEO2_PACK } from './seed/math-prim-geo2-pack.ts';
import { TOPIC_PACK as MATH_PRIM_MODEL_STAT_PACK } from './seed/math-prim-model-stat-pack.ts';
import { TOPIC_PACK as MATH_MID7_REAL_INEQ_PACK } from './seed/math-mid7-real-ineq-pack.ts';
import { TOPIC_PACK as MATH_MID78_GEO_PACK } from './seed/math-mid78-geo-pack.ts';
import { TOPIC_PACK as MATH_MID8_ALG_PACK } from './seed/math-mid8-alg-pack.ts';
import { TOPIC_PACK as MATH_MID8_QUADRILATERAL_PACK } from './seed/math-mid8-quadrilateral-pack.ts';
import { TOPIC_PACK as MATH_MID9_CIRCLE_TRIG_PACK } from './seed/math-mid9-circle-trig-pack.ts';
import { TOPIC_PACK as MATH_MID9_QUAD_STAT_PACK } from './seed/math-mid9-quad-stat-pack.ts';
import { TOPIC_PACK as ENG_FOUND_EXTRA_PACK } from './seed/english-found-extra-pack.ts';
import { TOPIC_PACK as ENG_CLAUSE_EXTRA_PACK } from './seed/english-clause-extra-pack.ts';
import { TOPIC_PACK as ENG_PRIM_PHONICS_ART_PACK } from './seed/english-prim-phonics-art-pack.ts';
import { TOPIC_PACK as ENG_PRIM_RULES_NUM_PACK } from './seed/english-prim-rules-num-pack.ts';
import { TOPIC_PACK as ENG_PRIM_PREP_WH_PACK } from './seed/english-prim-prep-wh-pack.ts';
import { TOPIC_PACK as ENG_MID7_CONT_PACK } from './seed/english-mid7-cont-pack.ts';
import { TOPIC_PACK as ENG_MID8_PRONOUNS_PACK } from './seed/english-mid8-pronouns-pack.ts';
import { TOPIC_PACK as ENG_MID8_RESULT_WORD_PACK } from './seed/english-mid8-result-word-pack.ts';
import { TOPIC_PACK as ENG_MID9_IT_MODALS_PACK } from './seed/english-mid9-it-modals-pack.ts';
import { TOPIC_PACK as ENG_MID9_SVA_USEDTO_PACK } from './seed/english-mid9-sva-usedto-pack.ts';
import { TOPIC_PACK as PHY_WORK_PACK } from './seed/physics-work-pack.ts';
import { TOPIC_PACK as PHY_HEAT_SAFETY_PACK } from './seed/physics-heat-safety-pack.ts';
import { TOPIC_PACK as PHY_MEAS_SOUND_PACK } from './seed/physics-meas-sound-pack.ts';
import { TOPIC_PACK as PHY_PHASE_THERMAL1_PACK } from './seed/physics-phase-thermal1-pack.ts';
import { TOPIC_PACK as PHY_OPTICS_LENS_PACK } from './seed/physics-optics-lens-pack.ts';
import { TOPIC_PACK as PHY_MECH8B_EXTRA_PACK } from './seed/physics-mech8b-extra-pack.ts';
import { TOPIC_PACK as PHY_HEAT9_ENGINE_PACK } from './seed/physics-heat9-engine-pack.ts';
import { TOPIC_PACK as PHY_ELEC9_CHARGE_EXP_PACK } from './seed/physics-elec9-charge-exp-pack.ts';
import { TOPIC_PACK as PHY_MAG9_MODERN_PACK } from './seed/physics-mag9-modern-pack.ts';
import { TOPIC_PACK as MATH_PRIM_G12_BASE_PACK } from './seed/math-prim-g12-base-pack.ts';
import { TOPIC_PACK as MATH_PRIM_G34_MULTIDIGIT_PACK } from './seed/math-prim-g34-multidigit-pack.ts';
import { TOPIC_PACK as MATH_PRIM_G3_UNITS_FRAC_PACK } from './seed/math-prim-g3-units-frac-pack.ts';
import { TOPIC_PACK as MATH_PRIM_G56_MOTION_POS_PACK } from './seed/math-prim-g56-motion-pos-pack.ts';
import { TOPIC_PACK as MATH_PRIM_G6_NEG_PROP_PACK } from './seed/math-prim-g6-neg-prop-pack.ts';
import { TOPIC_PACK as MATH_MID78_STAT_FUNC_PACK } from './seed/math-mid78-stat-func-pack.ts';
import { TOPIC_PACK as MATH_MID9_ROT_CIRCLE_PACK } from './seed/math-mid9-rot-circle-pack.ts';
import { TOPIC_PACK as MATH_MID9_PROJECTION_VIEWS_PACK } from './seed/math-mid9-projection-views-pack.ts';
import { TOPIC_PACK as ENG_MID79_FREQ_SENT_PACK } from './seed/english-mid79-freq-sent-pack.ts';
import { TOPIC_PACK as PHY_MECH8B_FORCE_NEWTON1_PACK } from './seed/physics-mech8b-force-newton1-pack.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, '../data');

/** `--check`: validate seed modules only, without writing data/*.json */
const checkOnly = process.argv.includes('--check');

const allPacks: SeedTopicPack[] = [
  // Mathematics packs (22)
  MATH_PRIM_G12_BASE_PACK,
  MATH_PRIM_G34_MULTIDIGIT_PACK,
  MATH_PRIM_G3_UNITS_FRAC_PACK,
  MATH_PRIM_OPS_PACK,
  MATH_PRIM_ALG_NUM_PACK,
  MATH_PRIM_GEO1_PACK,
  MATH_PRIM_GEO2_PACK,
  MATH_PRIM_G56_MOTION_POS_PACK,
  MATH_PRIM_G6_NEG_PROP_PACK,
  MATH_PRIM_MODEL_STAT_PACK,
  MATH_MID7_REAL_INEQ_PACK,
  MATH_MID78_GEO_PACK,
  MATH_MID78_STAT_FUNC_PACK,
  MATH_MID8_ALG_PACK,
  MATH_ALG8_PACK,
  MATH_MID8_QUADRILATERAL_PACK,
  MATH_QUAD9_PACK,
  MATH_GEO9_PACK,
  MATH_MID9_CIRCLE_TRIG_PACK,
  MATH_MID9_ROT_CIRCLE_PACK,
  MATH_MID9_PROJECTION_VIEWS_PACK,
  MATH_MID9_QUAD_STAT_PACK,
  // English packs (11)
  ENG_PRIM_PHONICS_ART_PACK,
  ENG_PRIM_RULES_NUM_PACK,
  ENG_PRIM_PREP_WH_PACK,
  ENG_FOUND_EXTRA_PACK,
  ENG_MID7_CONT_PACK,
  ENG_MID79_FREQ_SENT_PACK,
  ENG_MID8_PRONOUNS_PACK,
  ENG_MID8_RESULT_WORD_PACK,
  ENG_CLAUSE_EXTRA_PACK,
  ENG_MID9_IT_MODALS_PACK,
  ENG_MID9_SVA_USEDTO_PACK,
  // Physics packs (10)
  PHY_MEAS_SOUND_PACK,
  PHY_PHASE_THERMAL1_PACK,
  PHY_OPTICS_LENS_PACK,
  PHY_MECH8B_FORCE_NEWTON1_PACK,
  PHY_WORK_PACK,
  PHY_MECH8B_EXTRA_PACK,
  PHY_HEAT9_ENGINE_PACK,
  PHY_ELEC9_CHARGE_EXP_PACK,
  PHY_HEAT_SAFETY_PACK,
  PHY_MAG9_MODERN_PACK,
];

const rawTopicsPool: Topic[] = [
  ...MATH_TOPICS_PART1,
  ...MATH_TOPICS_PART2,
  ...ENGLISH_TOPICS,
  ...PHYSICS_TOPICS,
  ...allPacks.flatMap((p) => p.topics),
];

const MODULE_ORDER: ChainModule[] = [
  // Mathematics (60 topics)
  'num_dec_ops',
  'fraction',
  'rational',
  'linear_eq',
  'linear_func',
  'quad_func_alg',
  'geometry',
  'stat_prob',
  // English (34 topics)
  'eng_foundation',
  'eng_tense_voice',
  'eng_clauses',
  // Physics (30 topics)
  'phy_mechanics',
  'phy_optics_waves',
  'phy_thermal_energy',
  'phy_electricity',
];

const topics: Topic[] = MODULE_ORDER.flatMap((mod) =>
  rawTopicsPool
    .filter((t) => t.module === mod)
    .sort((a, b) => a.grade - b.grade),
);

const dependencies: Dependency[] = [
  ...MATH_DEPENDENCIES,
  ...ENGLISH_DEPENDENCIES,
  ...PHYSICS_DEPENDENCIES,
  ...allPacks.flatMap((p) => p.dependencies),
];

const baseQuestions: Question[] = [
  ...MATH_QUESTIONS_PART1,
  ...MATH_QUESTIONS_PART2,
  ...ENGLISH_QUESTIONS,
  ...PHYSICS_QUESTIONS,
];

const allSlices: SeedSliceExpansion[] = [
  MATH_FRAC_SLICE,
  MATH_RAT_EQ1_SLICE,
  MATH_EQ2_FUNC_SLICE,
  MATH_GEO_SLICE,
  ENGLISH_PART1_SLICE,
  ENGLISH_PART2_SLICE,
  PHYSICS_MECH_SLICE,
  PHYSICS_ELEC_SLICE,
];

const combinedEnrichments: Record<string, QuestionDeepExplanation> = {};
const allExtraQuestions: Question[] = [];

for (const slice of allSlices) {
  const sliceCheck = validateSliceExpansion(slice, baseQuestions, { requireNine: true });
  for (const w of sliceCheck.warnings) {
    console.warn(`  ⚠️ [SLICE:${slice.sliceId}] ${w}`);
  }
  if (sliceCheck.errors.length > 0) {
    console.error(`❌ Seed slice "${slice.sliceId}" validation failed:`);
    for (const e of sliceCheck.errors) {
      console.error(`  ${e}`);
    }
    process.exit(1);
  }

  for (const [qId, enr] of Object.entries(slice.enrichments)) {
    if (combinedEnrichments[qId]) {
      console.error(`❌ Duplicate enrichment entry for question "${qId}"`);
      process.exit(1);
    }
    combinedEnrichments[qId] = enr;
  }
  allExtraQuestions.push(...slice.extraQuestions);
}

const allPackQuestions: Question[] = [];
for (const pack of allPacks) {
  const externalForPack = topics.filter((t) => !pack.topics.some((pt) => pt.id === t.id));
  const packCheck = validateTopicPack(pack, externalForPack);
  for (const w of packCheck.warnings) {
    console.warn(`  ⚠️ [PACK:${pack.packId}] ${w}`);
  }
  if (packCheck.errors.length > 0) {
    console.error(`❌ Topic pack "${pack.packId}" validation failed:`);
    for (const e of packCheck.errors) {
      console.error(`  ${e}`);
    }
    process.exit(1);
  }
  allPackQuestions.push(...pack.questions);
}

const enrichedBaseQuestions: Question[] = baseQuestions.map((q) => {
  const enr = combinedEnrichments[q.id];
  if (!enr) {
    console.error(`❌ Base question "${q.id}" is missing 5-dimension deep explanation enrichment`);
    process.exit(1);
  }
  return {
    ...q,
    ...enr,
  };
});

const topicOrderIndex = new Map<string, number>();
topics.forEach((t, idx) => topicOrderIndex.set(t.id, idx));

function parseQuestionNumericSuffix(id: string): number {
  const m = /\.(\d+)$/.exec(id);
  return m ? Number(m[1]) : 999;
}

const questions: Question[] = [
  ...enrichedBaseQuestions,
  ...allExtraQuestions,
  ...allPackQuestions,
].sort((a, b) => {
  const ta = topicOrderIndex.get(a.topic_id) ?? 9999;
  const tb = topicOrderIndex.get(b.topic_id) ?? 9999;
  if (ta !== tb) return ta - tb;
  return parseQuestionNumericSuffix(a.id) - parseQuestionNumericSuffix(b.id);
});

const manifest: Manifest = {
  dataset_id: 'roottrace-k12-multi-subject',
  data_version: '0.0.4-beta',
  updated_at: '2026-12-09',
  license: 'CC-BY-4.0',
  chain_name: '中小学跨学段先修溯源图谱（数学 · 英语 · 物理）',
  description: `覆盖义务教育数学（小学一–六年级加减乘除/常见量/分数小数正反比例/图形运动与数对负数 → 初中实数整式/方程不等式组/函数概念与一次反比例二次函数/四边形旋转圆三视图与锐角三角函数/直方图箱线图与树状图概率）、英语（自然拼读/冠词介词代词/频度副词与选择疑问句 → 六大核心时态/被动语态/非谓语与情态推测 → 主谓一致/形式主语It从句/三大从句与句子结构综合）、物理（八九年级全22章：测量与声光透镜 · 物态变化与比热容热机 · 力与牛顿第一定律/压强浮力滑轮 · 欧姆电功率电磁感应与核能）共 ${topics.length} 个核心知识点，每讲配七步结构化自学教案，另附 ${questions.length} 道八种互动题型的原创深度精讲题。`,
};

const validation = validateRawDataset({
  manifest,
  topics,
  dependencies,
  questions,
});

if (!validation.valid) {
  console.error('❌ Seed dataset validation failed:');
  for (const issue of validation.issues) {
    console.error(`  [${issue.code}] ${issue.location}: ${issue.message}`);
  }
  process.exit(1);
}

for (const issue of validation.issues) {
  console.warn(`  ⚠️ [${issue.code}] ${issue.location}: ${issue.message}`);
}

if (checkOnly) {
  console.log(
    `✅ Seed check passed: ${topics.length} topics, ${dependencies.length} edges, ${questions.length} questions (no files written)`,
  );
  process.exit(0);
}

fs.mkdirSync(dataDir, { recursive: true });
fs.writeFileSync(path.join(dataDir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
fs.writeFileSync(path.join(dataDir, 'topics.json'), JSON.stringify(topics, null, 2) + '\n');
fs.writeFileSync(
  path.join(dataDir, 'dependencies.json'),
  JSON.stringify(dependencies, null, 2) + '\n',
);
fs.writeFileSync(path.join(dataDir, 'questions.json'), JSON.stringify(questions, null, 2) + '\n');

console.log(
  `✅ Generated & validated ${topics.length} topics, ${dependencies.length} edges, and ${questions.length} questions in ${dataDir}`,
);
