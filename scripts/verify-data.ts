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

// Answer-pattern balance: options are rendered in authored order, so a skewed key
// distribution (e.g. "B is usually right") lets children game the diagnosis.
const rawQs = Array.isArray(questions) ? (questions as Array<Record<string, unknown>>) : [];
const keyCounts: Record<string, number> = {};
let tfTrue = 0;
let tfFalse = 0;
for (const q of rawQs) {
  if (q.question_type === 'choice' && typeof q.correct_option === 'string') {
    keyCounts[q.correct_option] = (keyCounts[q.correct_option] ?? 0) + 1;
  } else if (q.question_type === 'true_false') {
    if (q.correct_boolean === true) tfTrue += 1;
    else tfFalse += 1;
  }
}
const choiceTotal = Object.values(keyCounts).reduce((a, b) => a + b, 0);
console.log(
  `Answer Keys    : choice ${['A', 'B', 'C', 'D', 'E']
    .filter((k) => keyCounts[k])
    .map((k) => `${k}=${keyCounts[k]}`)
    .join(' ')} | true_false true=${tfTrue} false=${tfFalse}`,
);
const balanceWarnings: string[] = [];
for (const [k, v] of Object.entries(keyCounts)) {
  if (choiceTotal >= 20 && v / choiceTotal > 0.4) {
    balanceWarnings.push(`correct_option "${k}" accounts for ${Math.round((v / choiceTotal) * 100)}% of choice questions`);
  }
}
const tfTotal = tfTrue + tfFalse;
if (tfTotal >= 10 && (tfTrue / tfTotal < 0.3 || tfTrue / tfTotal > 0.7)) {
  balanceWarnings.push(`true_false answers are skewed (true=${tfTrue}, false=${tfFalse})`);
}
console.log('---------------------------------------------------------');
for (const w of balanceWarnings) {
  console.log(`⚠️ WARN  [ANSWER_PATTERN] ${w}`);
}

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
