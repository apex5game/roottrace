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
import { TOPIC_PACK as MATH_PRIM_SPACE_PACK } from './seed/math-prim-space-pack.ts';
import { TOPIC_PACK as MATH_PRIM_GEO1_PACK } from './seed/math-prim-geo1-pack.ts';
import { TOPIC_PACK as MATH_PRIM_GEO2_PACK } from './seed/math-prim-geo2-pack.ts';
import { TOPIC_PACK as MATH_PRIM_MODEL_STAT_PACK } from './seed/math-prim-model-stat-pack.ts';
import { TOPIC_PACK as MATH_PRIM_STAT_PROB_PACK } from './seed/math-prim-stat-prob-pack.ts';
import { TOPIC_PACK as MATH_MID7_REAL_INEQ_PACK } from './seed/math-mid7-real-ineq-pack.ts';
import { TOPIC_PACK as MATH_MID78_GEO_PACK } from './seed/math-mid78-geo-pack.ts';
import { TOPIC_PACK as MATH_MID8_ALG_PACK } from './seed/math-mid8-alg-pack.ts';
import { TOPIC_PACK as MATH_MID8_QUADRILATERAL_PACK } from './seed/math-mid8-quadrilateral-pack.ts';
import { TOPIC_PACK as MATH_MID9_CIRCLE_TRIG_PACK } from './seed/math-mid9-circle-trig-pack.ts';
import { TOPIC_PACK as MATH_MID9_QUAD_STAT_PACK } from './seed/math-mid9-quad-stat-pack.ts';
import { TOPIC_PACK as ENG_FOUND_EXTRA_PACK } from './seed/english-found-extra-pack.ts';
import { TOPIC_PACK as ENG_CLAUSE_EXTRA_PACK } from './seed/english-clause-extra-pack.ts';
import { TOPIC_PACK as ENG_PRIM_PHONICS_ART_PACK } from './seed/english-prim-phonics-art-pack.ts';
import { TOPIC_PACK as ENG_G3_FOUNDATION_PACK } from './seed/english-g3-foundation-pack.ts';
import { TOPIC_PACK as ENG_PRIM_RULES_NUM_PACK } from './seed/english-prim-rules-num-pack.ts';
import { LEARNING_SEQUENCE } from './seed/learning-order.ts';
import { DIAGNOSTIC_PARALLELS } from './seed/diagnostic-parallels.ts';
import { GEOGRAPHY_CONTOUR_PRACTICE } from './seed/geography-contour-practice.ts';
import { applyProbeLimits } from './seed/math-probe-limits.ts';
import { LINEAR_PARALLELS } from './seed/math-linear-parallels.ts';
import { approvalList, approvedQuestions, mergeReview, reviewIndex } from './linear-review.ts';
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
import { TOPIC_PACK as MATH_PRIM_G24_BRIDGE_PACK } from './seed/math-prim-g24-bridge-pack.ts';
import { TOPIC_PACK as MATH_PRIM_G34_MULTIDIGIT_PACK } from './seed/math-prim-g34-multidigit-pack.ts';
import { TOPIC_PACK as MATH_PRIM_G3_UNITS_FRAC_PACK } from './seed/math-prim-g3-units-frac-pack.ts';
import { TOPIC_PACK as MATH_PRIM_G56_MOTION_POS_PACK } from './seed/math-prim-g56-motion-pos-pack.ts';
import { TOPIC_PACK as MATH_PRIM_G6_NEG_PROP_PACK } from './seed/math-prim-g6-neg-prop-pack.ts';
import { TOPIC_PACK as MATH_MID78_STAT_FUNC_PACK } from './seed/math-mid78-stat-func-pack.ts';
import { TOPIC_PACK as MATH_MID9_ROT_CIRCLE_PACK } from './seed/math-mid9-rot-circle-pack.ts';
import { TOPIC_PACK as MATH_MID9_PROJECTION_VIEWS_PACK } from './seed/math-mid9-projection-views-pack.ts';
import { TOPIC_PACK as ENG_MID79_FREQ_SENT_PACK } from './seed/english-mid79-freq-sent-pack.ts';
import { TOPIC_PACK as PHY_MECH8B_FORCE_NEWTON1_PACK } from './seed/physics-mech8b-force-newton1-pack.ts';
// Chemistry packs (8)
import { TOPIC_PACK as CHEM_U1_U2_PACK } from './seed/chem-u1-u2-pack.ts';
import { TOPIC_PACK as CHEM_U2B_U3A_PACK } from './seed/chem-u2b-u3a-pack.ts';
import { TOPIC_PACK as CHEM_U3B_U4A_PACK } from './seed/chem-u3b-u4a-pack.ts';
import { TOPIC_PACK as CHEM_U4B_U5_PACK } from './seed/chem-u4b-u5-pack.ts';
import { TOPIC_PACK as CHEM_U6_U7_PACK } from './seed/chem-u6-u7-pack.ts';
import { TOPIC_PACK as CHEM_U8_PACK } from './seed/chem-u8-pack.ts';
import { TOPIC_PACK as CHEM_U9_U10A_PACK } from './seed/chem-u9-u10a-pack.ts';
import { TOPIC_PACK as CHEM_U10B_U11_PACK } from './seed/chem-u10b-u11-pack.ts';
// Biology packs (9)
import { TOPIC_PACK as BIO_G7A_CELLS_PACK } from './seed/bio-g7a-cells-pack.ts';
import { TOPIC_PACK as BIO_G7A_HIERARCHY_PLANTS_PACK } from './seed/bio-g7a-hierarchy-plants-pack.ts';
import { TOPIC_PACK as BIO_G7A_ANIMALS_MICROBES_PACK } from './seed/bio-g7a-animals-microbes-pack.ts';
import { TOPIC_PACK as BIO_G7B_PLANT_LIFE_PACK } from './seed/bio-g7b-plant-life-pack.ts';
import { TOPIC_PACK as BIO_G7B_HUMAN_NUTR_CIRC_PACK } from './seed/bio-g7b-human-nutr-circ-pack.ts';
import { TOPIC_PACK as BIO_G7B_EXCR_G8A_NERVOUS_PACK } from './seed/bio-g7b-excr-g8a-nervous-pack.ts';
import { TOPIC_PACK as BIO_G8A_HEALTH_ECO_PACK } from './seed/bio-g8a-health-eco-pack.ts';
import { TOPIC_PACK as BIO_G8B_REPRO_GENETICS_PACK } from './seed/bio-g8b-repro-genetics-pack.ts';
import { TOPIC_PACK as BIO_G8B_EVOL_BIODIV_PACK } from './seed/bio-g8b-evol-biodiv-pack.ts';
// Geography packs (7)
import { TOPIC_PACK as GEOG_G7A_EARTH_MAPS_PACK } from './seed/geog-g7a-earth-maps-pack.ts';
import { TOPIC_PACK as GEOG_G7A_WORLD_GENERAL_PACK } from './seed/geog-g7a-world-general-pack.ts';
import { TOPIC_PACK as GEOG_G7B_ASIA_NEIGHBORS_PACK } from './seed/geog-g7b-asia-neighbors-pack.ts';
import { TOPIC_PACK as GEOG_G7B_HEMISPHERES_POLAR_PACK } from './seed/geog-g7b-hemispheres-polar-pack.ts';
import { TOPIC_PACK as GEOG_G8A_CHINA_LAND_ENV_PACK } from './seed/geog-g8a-china-land-env-pack.ts';
import { TOPIC_PACK as GEOG_G8A_RESOURCES_ECONOMY_PACK } from './seed/geog-g8a-resources-economy-pack.ts';
import { TOPIC_PACK as GEOG_G8B_REGIONS_PACK } from './seed/geog-g8b-regions-pack.ts';
// History packs (9)
import { TOPIC_PACK as HIST_G7A_ANCIENT1_PACK } from './seed/hist-g7a-ancient1-pack.ts';
import { TOPIC_PACK as HIST_G7AB_ANCIENT2_PACK } from './seed/hist-g7ab-ancient2-pack.ts';
import { TOPIC_PACK as HIST_G7B_ANCIENT3_PACK } from './seed/hist-g7b-ancient3-pack.ts';
import { TOPIC_PACK as HIST_G8A_MODERN1_PACK } from './seed/hist-g8a-modern1-pack.ts';
import { TOPIC_PACK as HIST_G8A_MODERN2_PACK } from './seed/hist-g8a-modern2-pack.ts';
import { TOPIC_PACK as HIST_G8B_CONTEMPORARY1_PACK } from './seed/hist-g8b-contemporary1-pack.ts';
import { TOPIC_PACK as HIST_G8B9A_NEWERA_WORLD1_PACK } from './seed/hist-g8b9a-newera-world1-pack.ts';
import { TOPIC_PACK as HIST_G9AB_WORLD2_PACK } from './seed/hist-g9ab-world2-pack.ts';
import { TOPIC_PACK as HIST_G9B_WORLD3_PACK } from './seed/hist-g9b-world3-pack.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, '../data');

/** `--check`: validate seed modules and fail if data/*.json differs from what they generate, without writing */
const checkOnly = process.argv.includes('--check');
const args = process.argv.slice(2).filter((arg) => arg !== '--');
const importing = args[0] === '--review';
const applyReview = importing && args[2] === '--apply';
if (importing && (!args[1] || args[1].startsWith('-') || args.length !== (applyReview ? 3 : 2))) {
  throw Error('用法 pnpm run review:import -- <审核记录.json> [--apply]');
}
if (!importing && args.some((arg) => arg !== '--check')) throw Error('未知的构建参数');

const allPacks: SeedTopicPack[] = [
  // Mathematics packs (22)
  MATH_PRIM_G12_BASE_PACK,
  MATH_PRIM_G24_BRIDGE_PACK,
  MATH_PRIM_G34_MULTIDIGIT_PACK,
  MATH_PRIM_G3_UNITS_FRAC_PACK,
  MATH_PRIM_OPS_PACK,
  MATH_PRIM_ALG_NUM_PACK,
  MATH_PRIM_SPACE_PACK,
  MATH_PRIM_GEO1_PACK,
  MATH_PRIM_GEO2_PACK,
  MATH_PRIM_G56_MOTION_POS_PACK,
  MATH_PRIM_G6_NEG_PROP_PACK,
  MATH_PRIM_MODEL_STAT_PACK,
  MATH_PRIM_STAT_PROB_PACK,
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
  ENG_G3_FOUNDATION_PACK,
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
  // Chemistry packs (8)
  CHEM_U1_U2_PACK,
  CHEM_U2B_U3A_PACK,
  CHEM_U3B_U4A_PACK,
  CHEM_U4B_U5_PACK,
  CHEM_U6_U7_PACK,
  CHEM_U8_PACK,
  CHEM_U9_U10A_PACK,
  CHEM_U10B_U11_PACK,
  // Biology packs (9)
  BIO_G7A_CELLS_PACK,
  BIO_G7A_HIERARCHY_PLANTS_PACK,
  BIO_G7A_ANIMALS_MICROBES_PACK,
  BIO_G7B_PLANT_LIFE_PACK,
  BIO_G7B_HUMAN_NUTR_CIRC_PACK,
  BIO_G7B_EXCR_G8A_NERVOUS_PACK,
  BIO_G8A_HEALTH_ECO_PACK,
  BIO_G8B_REPRO_GENETICS_PACK,
  BIO_G8B_EVOL_BIODIV_PACK,
  // Geography packs (7)
  GEOG_G7A_EARTH_MAPS_PACK,
  GEOG_G7A_WORLD_GENERAL_PACK,
  GEOG_G7B_ASIA_NEIGHBORS_PACK,
  GEOG_G7B_HEMISPHERES_POLAR_PACK,
  GEOG_G8A_CHINA_LAND_ENV_PACK,
  GEOG_G8A_RESOURCES_ECONOMY_PACK,
  GEOG_G8B_REGIONS_PACK,
  // History packs (9)
  HIST_G7A_ANCIENT1_PACK,
  HIST_G7AB_ANCIENT2_PACK,
  HIST_G7B_ANCIENT3_PACK,
  HIST_G8A_MODERN1_PACK,
  HIST_G8A_MODERN2_PACK,
  HIST_G8B_CONTEMPORARY1_PACK,
  HIST_G8B9A_NEWERA_WORLD1_PACK,
  HIST_G9AB_WORLD2_PACK,
  HIST_G9B_WORLD3_PACK,
];

const rawTopicsPool: Topic[] = [
  ...MATH_TOPICS_PART1,
  ...MATH_TOPICS_PART2,
  ...ENGLISH_TOPICS,
  ...PHYSICS_TOPICS,
  ...allPacks.flatMap((p) => p.topics),
];

const MODULE_ORDER: ChainModule[] = [
  // Mathematics (76 topics)
  'num_dec_ops',
  'fraction',
  'rational',
  'linear_eq',
  'linear_func',
  'quad_func_alg',
  'geometry',
  'stat_prob',
  // English (37 topics)
  'eng_foundation',
  'eng_tense_voice',
  'eng_clauses',
  // Physics (32 topics)
  'phy_mechanics',
  'phy_optics_waves',
  'phy_thermal_energy',
  'phy_electricity',
  // Chemistry (16 topics)
  'chem_matter_micro',
  'chem_elements_reactions',
  'chem_metals_solutions',
  'chem_acids_bases_society',
  // Biology (18 topics)
  'bio_cells_diversity',
  'bio_plants_ecology',
  'bio_human_health',
  'bio_genetics_evolution',
  // Geography (17 topics)
  'geo_earth_maps',
  'geo_world_general',
  'geo_world_regions',
  'geo_china',
  // History (18 topics)
  'hist_ancient_china',
  'hist_modern_china',
  'hist_contemporary_china',
  'hist_world',
];

const dependencies: Dependency[] = applyProbeLimits([
  ...MATH_DEPENDENCIES,
  ...ENGLISH_DEPENDENCIES,
  ...PHYSICS_DEPENDENCIES,
  ...allPacks.flatMap((p) => p.dependencies),
]);

/**
 * Learning order shown to students: per subject, a topological order over ALL
 * prerequisite edges (hard + soft) so a prerequisite never appears after the
 * topic that needs it. Ties are broken by grade, then `LEARNING_SEQUENCE`
 * (`scripts/seed/learning-order.ts`), so the list climbs grade by grade and
 * follows the textbook term order within each grade.
 */
function orderTopicsForLearning(pool: Topic[], deps: Dependency[]): Topic[] {
  const moduleRank = new Map(MODULE_ORDER.map((m, i) => [m, i]));
  const baseline = MODULE_ORDER.flatMap((mod) =>
    pool.filter((t) => t.module === mod).sort((a, b) => a.grade - b.grade),
  );
  const baseRank = new Map(baseline.map((t, i) => [t.id, i]));
  const byId = new Map(baseline.map((t) => [t.id, t]));
  const seqRank = new Map(LEARNING_SEQUENCE.map((id, i) => [id, i]));
  const missing = baseline.filter((t) => !seqRank.has(t.id)).map((t) => t.id);
  const unknown = LEARNING_SEQUENCE.filter((id) => !byId.has(id));
  const dupes = LEARNING_SEQUENCE.filter((id, i) => LEARNING_SEQUENCE.indexOf(id) !== i);
  if (missing.length || unknown.length || dupes.length) {
    console.error('❌ scripts/seed/learning-order.ts is out of sync with the topics:');
    if (missing.length) console.error(`  missing: ${missing.join(', ')}`);
    if (unknown.length) console.error(`  unknown: ${unknown.join(', ')}`);
    if (dupes.length) console.error(`  duplicated: ${dupes.join(', ')}`);
    process.exit(1);
  }
  const inDegree = new Map(baseline.map((t) => [t.id, 0]));
  const adj = new Map<string, string[]>();
  for (const d of deps) {
    if (!byId.has(d.from) || !byId.has(d.to)) continue;
    inDegree.set(d.to, (inDegree.get(d.to) ?? 0) + 1);
    adj.set(d.from, [...(adj.get(d.from) ?? []), d.to]);
  }
  const key = (t: Topic) => [
    t.grade,
    seqRank.get(t.id) ?? 9999,
    moduleRank.get(t.module) ?? 99,
    baseRank.get(t.id) ?? 9999,
  ];
  const cmp = (a: string, b: string) => {
    const ka = key(byId.get(a)!);
    const kb = key(byId.get(b)!);
    for (let i = 0; i < ka.length; i += 1) if (ka[i] !== kb[i]) return ka[i] - kb[i];
    return 0;
  };
  const ready = baseline.filter((t) => inDegree.get(t.id) === 0).map((t) => t.id);
  const ordered: Topic[] = [];
  while (ready.length > 0) {
    ready.sort(cmp);
    const cur = ready.shift()!;
    ordered.push(byId.get(cur)!);
    for (const nxt of adj.get(cur) ?? []) {
      const deg = (inDegree.get(nxt) ?? 1) - 1;
      inDegree.set(nxt, deg);
      if (deg === 0) ready.push(nxt);
    }
  }
  if (ordered.length !== baseline.length) {
    console.error('❌ Prerequisite graph has a cycle; cannot build a learning order');
    process.exit(1);
  }
  // Keep subjects in their fixed MODULE_ORDER sequence across all 7 subjects.
  const subjects = [...new Set(baseline.map((t) => t.subject))];
  return subjects.flatMap((s) => ordered.filter((t) => t.subject === s));
}

const topics: Topic[] = orderTopicsForLearning(rawTopicsPool, dependencies);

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

// These two separately reviewed visual drafts do not extend the confirmed 12-item pack.
const contourPracticeIds = new Set(['q.geog.maps-contour-topography.14', 'q.geog.maps-contour-topography.15']);
for (const q of GEOGRAPHY_CONTOUR_PRACTICE) {
  if (!contourPracticeIds.delete(q.id) || q.topic_id !== 'geog.maps-contour-topography' ||
      q.role !== 'practice' || q.verify.status !== 'unverified' || q.diagnostic_parallel_of ||
      q.diagram?.kind !== 'contour_bends') {
    throw new Error(`Unexpected contour study draft: ${q.id}`);
  }
}
if (contourPracticeIds.size) throw new Error('The contour study draft list is incomplete');

const sourceQuestions: Question[] = [
  ...enrichedBaseQuestions,
  ...allExtraQuestions,
  ...allPackQuestions,
  ...GEOGRAPHY_CONTOUR_PRACTICE,
];
const ledgerPath = path.join(__dirname, 'seed/math-linear-approvals.json');
const ledgerText = fs.readFileSync(ledgerPath, 'utf8');
const ledger = approvalList.parse(JSON.parse(ledgerText));
const index = reviewIndex(sourceQuestions, LINEAR_PARALLELS);
const batch = importing
  ? mergeReview(index, ledger, JSON.parse(fs.readFileSync(args[1], 'utf8').replace(/^\uFEFF/, '')))
  : null;
const approved = approvedQuestions(index, batch?.approvals ?? ledger);
const sortedQuestions = [...sourceQuestions, ...approved].sort((a, b) => {
  const ta = topicOrderIndex.get(a.topic_id) ?? 9999;
  const tb = topicOrderIndex.get(b.topic_id) ?? 9999;
  if (ta !== tb) return ta - tb;
  return parseQuestionNumericSuffix(a.id) - parseQuestionNumericSuffix(b.id);
});

// Diagnostic parallels (see scripts/seed/diagnostic-parallels.ts): validate, then tag the questions.
const parallelOf = new Map<string, 'primary' | 'confirm'>();
{
  const byId = new Map(sortedQuestions.map((q) => [q.id, q]));
  const errors: string[] = [];
  for (const q of LINEAR_PARALLELS) {
    const slot = q.diagnostic_parallel_of;
    if (!slot || q.role !== 'practice' || q.question_type === 'true_false' ||
        DIAGNOSTIC_PARALLELS[q.topic_id]?.[slot] !== null) {
      errors.push(`${q.id}: invalid or occupied pilot slot`);
    }
  }
  for (const [topicId, pick] of Object.entries(DIAGNOSTIC_PARALLELS)) {
    if (!topicOrderIndex.has(topicId)) errors.push(`unknown topic ${topicId}`);
    for (const slot of ['primary', 'confirm'] as const) {
      const id = pick[slot];
      if (id === null) continue;
      const q = byId.get(id);
      if (!q) errors.push(`${topicId}.${slot}: unknown question ${id}`);
      else if (q.topic_id !== topicId) errors.push(`${topicId}.${slot}: ${id} belongs to ${q.topic_id}`);
      else if (q.role !== 'practice') errors.push(`${topicId}.${slot}: ${id} is not a practice question`);
      else if (q.verify.status !== 'confirmed') errors.push(`${topicId}.${slot}: ${id} must be confirmed`);
      else if (q.question_type === 'true_false') errors.push(`${topicId}.${slot}: ${id} is true/false`);
      else if (parallelOf.has(id)) errors.push(`${topicId}.${slot}: ${id} is picked twice`);
      else parallelOf.set(id, slot);
    }
  }
  if (errors.length > 0) {
    console.error('❌ Invalid diagnostic parallels (scripts/seed/diagnostic-parallels.ts):');
    for (const e of errors) console.error(`  ${e}`);
    process.exit(1);
  }
}

const questions: Question[] = sortedQuestions.map((q) => {
  const slot = parallelOf.get(q.id);
  return slot ? { ...q, diagnostic_parallel_of: slot } : q;
});

const manifest: Manifest = {
  dataset_id: 'roottrace-k12-multi-subject',
  data_version: '0.2.2-beta',
  updated_at: '2026-12-19',
  license: 'CC-BY-4.0',
  chain_name: '中小学跨学段先修溯源图谱（数学 · 英语 · 物理 · 化学 · 生物 · 地理 · 历史）',
  description: `覆盖义务教育七门学科——数学（小学一–六年级至初中七–九年级）、英语（小学三–六年级至初中七–九年级）、物理（初中八–九年级全22章）、化学（初中九年级上下册全11单元：微观构成 · 方程式 · 金属溶液 · 酸碱盐与化学可持续发展）、生物（初中七–八年级全4册6单元：细胞类群 · 植物生活 · 人体生理 · 生态与遗传进化）、地理（初中七–八年级全4册22章：地球地图 · 世界地理 · 中国地理与四大区域）、历史（初中七–九年级全6册：中国古代史 · 中国近现代史 · 世界历史）共 ${topics.length} 个核心知识点，每讲配七步结构化自学教案，另附 ${questions.length} 道八种互动题型的原创深度精讲题。`,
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

const outputs: Record<string, string> = {
  'manifest.json': JSON.stringify(manifest, null, 2) + '\n',
  'topics.json': JSON.stringify(topics, null, 2) + '\n',
  'dependencies.json': JSON.stringify(dependencies, null, 2) + '\n',
  'questions.json': JSON.stringify(questions, null, 2) + '\n',
};

if (batch) {
  console.log(`新增通过 ${batch.added.length} 题，退回 ${batch.returned.length} 题，累计确认 ${approved.length} 题。`);
  for (const item of batch.added) console.log('通过', item.id, item.reviewer, item.date);
  for (const id of batch.returned) console.log('退回', id);
  if (!applyReview || !batch.added.length) {
    console.log('未写入文件。确认预览后加 --apply 可应用新增通过项。');
    process.exit(0);
  }
  if (fs.readFileSync(ledgerPath, 'utf8') !== ledgerText) throw Error('审核清单已变化，请重新预览');
  const tmp = ledgerPath + '.' + process.pid + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(batch.approvals, null, 2) + '\n', { flag: 'wx' });
  fs.renameSync(tmp, ledgerPath);
}

if (checkOnly) {
  // The app and tests read data/*.json, so the committed files must be exactly
  // what the seeds generate (line endings ignored for Windows checkouts).
  const stale = Object.entries(outputs)
    .filter(([file, expected]) => {
      const p = path.join(dataDir, file);
      if (!fs.existsSync(p)) return true;
      return fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n') !== expected;
    })
    .map(([file]) => file);
  if (stale.length > 0) {
    console.error(
      `❌ data/ is out of sync with the seed sources: ${stale.join(', ')}\n` +
        '   Run `pnpm run build:data` and commit the regenerated files.',
    );
    process.exit(1);
  }
  console.log(
    `✅ Seed check passed: ${topics.length} topics, ${dependencies.length} edges, ${questions.length} questions match data/*.json (no files written)`,
  );
  process.exit(0);
}

fs.mkdirSync(dataDir, { recursive: true });
for (const [file, content] of Object.entries(outputs)) {
  fs.writeFileSync(path.join(dataDir, file), content);
}

console.log(
  `✅ Generated & validated ${topics.length} topics, ${dependencies.length} edges, and ${questions.length} questions in ${dataDir}`,
);
