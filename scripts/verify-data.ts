import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateRawDataset } from '../src/schema/index.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = process.argv[2]
  ? path.resolve(process.cwd(), process.argv[2])
  : path.resolve(__dirname, '../data');

function readJsonFile(filename: string): unknown {
  const fullPath = path.join(dataDir, filename);
  if (!fs.existsSync(fullPath)) {
    console.error(`❌ Missing required data file: ${fullPath}`);
    process.exit(1);
  }
  return JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
}

const manifest = readJsonFile('manifest.json');
const topics = readJsonFile('topics.json');
const dependencies = readJsonFile('dependencies.json');
const questions = readJsonFile('questions.json');

const result = validateRawDataset({
  manifest,
  topics,
  dependencies,
  questions,
});

console.log('=========================================================');
console.log(' RootTrace Multi-Subject Data, Graph & Math Audit Report');
console.log('=========================================================');
console.log(`Data directory : ${dataDir}`);
console.log(
  `Topics         : ${result.stats.topics.total} total (math=${result.stats.bySubject.math.topics}, english=${result.stats.bySubject.english.topics}, physics=${result.stats.bySubject.physics.topics})`,
);
console.log(
  `Dependencies   : ${result.stats.dependencies.total} total (hard=${result.stats.hardEdges}, soft=${result.stats.softEdges})`,
);
console.log(
  `Questions      : ${result.stats.questions.total} total (math=${result.stats.bySubject.math.questions}, english=${result.stats.bySubject.english.questions}, physics=${result.stats.bySubject.physics.questions})`,
);
console.log(
  `Question Types : ${Object.entries(result.stats.byQuestionType)
    .map(([k, v]) => `${k}=${v}`)
    .join(', ')}`,
);
console.log(`Max Hard Depth : ${result.stats.maxHardChainDepth} hops`);
console.log('---------------------------------------------------------');

if (result.issues.length > 0) {
  for (const issue of result.issues) {
    const icon = issue.severity === 'error' ? '❌ ERROR' : '⚠️ WARN ';
    console.log(`${icon} [${issue.code}] ${issue.location}: ${issue.message}`);
  }
  console.log('---------------------------------------------------------');
}

if (!result.valid) {
  console.error(
    `❌ Dataset validation FAILED with ${result.issues.filter((i) => i.severity === 'error').length} error(s).`,
  );
  process.exit(1);
}

console.log('✅ All schema, DAG acyclicity, reason, study guides, and math checks PASSED!');
