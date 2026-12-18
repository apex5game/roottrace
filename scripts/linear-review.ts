import { createHash } from 'node:crypto';
import { z } from 'zod';
import { gradeQuestionSubmission } from '../src/engine/index.ts';
import { QuestionSchema, type Question } from '../src/schema/index.ts';

const hash = z.string().regex(/^[a-f0-9]{64}$/);
const name = z.string().trim().min(1).max(100);
const date = z.string().date();
const approval = z.object({ id: z.string(), sha256: hash, reviewer: name, date }).strict();
export const approvalList = z.array(approval);
export type Approval = z.infer<typeof approval>;
const review = z.object({
  reviewer: name,
  exportedAt: z.string().datetime(),
  reviewedOn: date.optional(),
  items: z.array(z.object({
    id: z.string(), sha256: hash, answer: z.string().trim(),
    decision: z.enum(['通过', '退回修改', '待核对']), note: z.string(),
  }).strict()).min(1),
}).strict();

export function originalId(q: Question) {
  return 'q.' + q.topic_id + (q.diagnostic_parallel_of === 'primary' ? '.1' : '.2');
}

// Keep the exact hash format used by previously exported worksheets. Candidate
// metadata remains unchanged in the source. Approvals are attached at build time.
export function fingerprint(original: Question, candidate: Question): string {
  return createHash('sha256')
    .update(JSON.stringify([QuestionSchema.parse(original), candidate])).digest('hex');
}

export function reviewIndex(originals: Question[], candidates: Question[]) {
  const byId = new Map(originals.map((q) => [q.id, q]));
  const index = new Map<string, { q: Question; sha256: string }>();
  const slots = new Set<string>();
  for (const q of candidates) {
    const original = byId.get(originalId(q));
    if (!original || original.role !== q.diagnostic_parallel_of || original.topic_id !== q.topic_id ||
        q.verify.status !== 'unverified' || index.has(q.id) || slots.has(original.id)) {
      throw Error('候选题编号、状态或对应原题冲突 ' + q.id);
    }
    slots.add(original.id);
    index.set(q.id, { q, sha256: fingerprint(original, q) });
  }
  return index;
}

type Index = ReturnType<typeof reviewIndex>;

function checked(index: Index, item: { id: string; sha256: string }) {
  const row = index.get(item.id);
  if (!row) throw Error('未知候选题 ' + item.id);
  if (row.sha256 !== item.sha256) throw Error('题目已变化，请重新审核 ' + item.id);
  return row.q;
}

export function approvedQuestions(index: Index, approved: Approval[]): Question[] {
  const seen = new Set<string>();
  return approvalList.parse(approved).map((item) => {
    const q = checked(index, item);
    if (seen.has(q.id)) throw Error('重复确认 ' + q.id);
    seen.add(q.id);
    return { ...q, verify: { status: 'confirmed', reviewer: item.reviewer, date: item.date } };
  });
}

export function mergeReview(index: Index, approved: Approval[], raw: unknown) {
  const batch = review.parse(raw);
  const prior = new Set(approvedQuestions(index, approved).map((q) => q.id));
  const seen = new Set<string>();
  const added: Approval[] = [];
  const returned: string[] = [];
  const exported = new Date(batch.exportedAt);
  // Older worksheets only recorded UTC export time. Use the calendar date in China.
  const localDate = new Date(exported.getTime() + 8 * 3600000).toISOString().slice(0, 10);
  const reviewedOn = batch.reviewedOn ?? localDate;
  if (reviewedOn > localDate) throw Error('审核日期不能晚于导出日期');
  for (const item of batch.items) {
    if (seen.has(item.id)) throw Error('记录中题号重复 ' + item.id);
    seen.add(item.id);
    const q = checked(index, item);
    if (item.decision === '待核对') continue;
    if (item.decision === '退回修改') {
      if (prior.has(q.id)) throw Error('已确认题目收到退回意见，请单独复审 ' + q.id);
      returned.push(q.id);
      continue;
    }
    const answer = item.answer.normalize('NFKC').toUpperCase();
    const correct = q.question_type === 'choice'
      ? answer === q.correct_option
      : q.question_type === 'numeric_or_fraction' &&
        gradeQuestionSubmission(q, { kind: 'numeric', rawInput: answer, responseMs: 0 }, 0).isCorrect;
    if (!correct) throw Error('通过项的独立作答为空或不一致 ' + q.id);
    if (!prior.has(q.id)) {
      added.push({ id: q.id, sha256: item.sha256, reviewer: batch.reviewer, date: reviewedOn });
    }
  }
  return { approvals: [...approved, ...added], added, returned };
}
