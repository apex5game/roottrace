import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { approvedQuestions, mergeReview, reviewIndex } from '../scripts/linear-review.ts';
import { LINEAR_PARALLELS } from '../scripts/seed/math-linear-parallels.ts';
import { type Question } from '../src/schema/index.ts';

const originals: Question[] = JSON.parse(readFileSync('data/questions.json', 'utf8'));
const index = reviewIndex(originals, LINEAR_PARALLELS);
const [choice, numeric, returned, pending] = [...index.values()];
const item = ({ q, sha256 }: typeof choice, answer: string, decision = '通过') =>
  ({ id: q.id, sha256, answer, decision, note: 'private comment' });
const batch = {
  reviewer: 'test fixture', exportedAt: '2026-12-16T17:00:00.000Z',
  items: [item(choice, 'ｃ'), item(numeric, '53'), item(returned, '', '退回修改'), item(pending, '', '待核对')],
};

describe('human math review import', () => {
  it('publishes only accepted slots without copying notes or mutating draft seeds', () => {
    const result = mergeReview(index, [], batch);
    expect(result.added.map((r) => r.id)).toEqual([choice.q.id, numeric.q.id]);
    expect(result.returned).toEqual([returned.q.id]);
    expect(JSON.stringify(result.approvals)).not.toContain('private comment');
    const published = approvedQuestions(index, result.approvals);
    expect(published[0].verify).toEqual({ status: 'confirmed', reviewer: batch.reviewer, date: '2026-12-17' });
    expect(published[1].diagnostic_parallel_of).toBe('primary');
    expect(choice.q.verify.status).toBe('unverified');
    expect(mergeReview(index, result.approvals, batch).added).toEqual([]);
    expect(() => mergeReview(index, result.approvals, { ...batch, items: [item(choice, '', '退回修改')] })).toThrow(/复审/);
  });

  it('rejects a stale original or changed candidate even after approval', () => {
    const { approvals } = mergeReview(index, [], batch);
    const changed = (q: Question): Question => ({ ...q, explanation: q.explanation + '变更' });
    const newDrafts = reviewIndex(originals, [changed(choice.q), numeric.q]);
    const newOriginals = reviewIndex(originals.map(changed), LINEAR_PARALLELS);
    for (const stale of [newDrafts, newOriginals]) {
      expect(() => approvedQuestions(stale, approvals)).toThrow(/变化/);
      expect(() => mergeReview(stale, [], batch)).toThrow(/变化/);
    }
  });

  it.each([
    { reviewer: '  ' }, { exportedAt: '2026-02-30T00:00:00Z' }, { reviewedOn: '2026-12-18' },
    { items: [item(choice, '')] }, { items: [item(choice, 'A')] }, { items: [item(numeric, '52')] },
    { items: [item(choice, 'C', 'yes')] }, { items: [item(choice, 'C'), item(choice, 'C')] },
    { items: [item(choice, 'C'), { ...item(numeric, '53'), id: 'unknown' }] },
    { items: [{ ...item(choice, 'C'), sha256: '0'.repeat(64) }] },
  ])('rejects invalid batches without merging valid rows: %#', (change) => {
    expect(() => mergeReview(index, [], { ...batch, ...change })).toThrow();
  });

  it('uses the normal fraction grading rule', () => {
    const fraction = [...index.values()].find((r) => r.q.id === 'q.frac.meaning.10')!;
    expect(() => mergeReview(index, [], { ...batch, items: [item(fraction, '0.625')] })).toThrow();
    expect(mergeReview(index, [], { ...batch, items: [item(fraction, '5/8')] }).added).toHaveLength(1);
  });
});
