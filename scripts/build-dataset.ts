import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateRawDataset, type Manifest } from '../src/schema/index.ts';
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

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, '../data');

/** `--check`: validate seed modules only, without writing data/*.json */
const checkOnly = process.argv.includes('--check');

const topics = [
  ...MATH_TOPICS_PART1,
  ...MATH_TOPICS_PART2,
  ...ENGLISH_TOPICS,
  ...PHYSICS_TOPICS,
];

const dependencies = [
  ...MATH_DEPENDENCIES,
  ...ENGLISH_DEPENDENCIES,
  ...PHYSICS_DEPENDENCIES,
];

const questions = [
  ...MATH_QUESTIONS_PART1,
  ...MATH_QUESTIONS_PART2,
  ...ENGLISH_QUESTIONS,
  ...PHYSICS_QUESTIONS,
];

const manifest: Manifest = {
  dataset_id: 'roottrace-k12-multi-subject',
  data_version: '0.0.2-beta',
  updated_at: '2026-12-06',
  license: 'CC-BY-4.0',
  chain_name: '中小学跨学段先修溯源图谱（数学 · 英语 · 物理）',
  description: `覆盖中小学数学（数与代数函数链 + 几何推理链）、英语（词法句法 → 时态语态与三大从句）、物理（测量运动 → 压强浮力 + 欧姆定律电功率）共 ${topics.length} 个核心知识点，每个知识点配一分钟自学讲义与家长陪练提示，另附 ${questions.length} 道六种题型的原创精讲题。`,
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
