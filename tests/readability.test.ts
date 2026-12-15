import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import type { Question, Topic } from '../src/schema/index.ts';
import { auditText, sentenceUnits } from '../scripts/audit-readability.ts';
import { compareDatasets } from '../scripts/check-prose-only-diff.ts';

describe('Readability audit rules (docs/curriculum/writing-style.md)', () => {
  it('counts Chinese characters, English words and formulas as one unit each', () => {
    expect(sentenceUnits('分母都是十八')).toBe(6);
    expect(sentenceUnits('Mr. Green has been to Beijing three times')).toBe(8);
    // 因为(2) + formula(1) + 所以选(3) + B(1)
    expect(sentenceUnits('因为 $\\frac{15}{18} > \\frac{14}{18}$ 所以选B')).toBe(7);
  });

  it('does not flag a normal English example sentence as long', () => {
    const text =
      '代入验算：Mr. Green has been to Beijing three times, and he went there again last month，时态吻合。';
    expect(auditText(text).counts.long).toBe(0);
  });

  it('flags a sentence over 90 units and ignores punctuation inside formulas', () => {
    expect(auditText(`${'很'.repeat(91)}。`).counts.long).toBe(1);
    expect(auditText(`${'很'.repeat(50)}$a；b。c$${'很'.repeat(50)}`).counts.long).toBe(1);
    expect(auditText(`${'很'.repeat(50)}。${'很'.repeat(50)}`).counts.long).toBe(0);
  });

  it('flags jargon step labels and banned words, but not plain step phrases', () => {
    expect(auditText('① 审题定标：先看问题').counts.stepLabels).toBe(1);
    expect(auditText('① 第一步要做的：先看问题').counts.stepLabels).toBe(0);
    expect(auditText('这是底层逻辑，也是高频丢分点').counts.jargon).toBe(2);
    expect(auditText('Only English here, no jargon check').counts).toEqual({
      stepLabels: 0,
      jargon: 0,
      long: 0,
    });
  });
});

describe('Prose-only rewrite guard', () => {
  const dataDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../data');
  const topics = JSON.parse(fs.readFileSync(path.join(dataDir, 'topics.json'), 'utf-8')) as Topic[];
  const questions = JSON.parse(fs.readFileSync(path.join(dataDir, 'questions.json'), 'utf-8')) as Question[];

  it('accepts prose-only edits and lists formula changes for review', () => {
    const edited = structuredClone(questions);
    const q = edited.find((x) => x.id === 'q.frac.common-denominator.1')!;
    q.explanation = q.explanation.replace('①', '①先看题目：').replace('$18$', '$9 \\times 2$');
    const t = structuredClone(topics);
    t[0]!.study_guide!.concept_plain = '改写后的大白话。';
    const r = compareDatasets(topics, t, questions, edited);
    expect(r.errors).toEqual([]);
    expect(r.changedFields).toBe(2);
    expect(r.formulaChanges).toEqual(['q.frac.common-denominator.1.explanation']);
  });

  it('rejects changed answers, prompts, options and lost option explanations', () => {
    const edited = structuredClone(questions);
    const choice = edited.find((x) => x.question_type === 'choice')!;
    if (choice.question_type === 'choice') choice.correct_option = choice.correct_option === 'A' ? 'B' : 'A';
    const other = edited.find((x) => x.id !== choice.id)!;
    other.prompt += '（改）';
    const lost = edited.find(
      (x) => x.question_type === 'choice' && x.id !== choice.id && x.id !== other.id && /C/.test(x.explanation),
    )!;
    lost.explanation = lost.explanation.replace(/C/g, '丙');
    const r = compareDatasets(topics, topics, questions, edited);
    expect(r.errors.some((e) => e.startsWith(choice.id))).toBe(true);
    expect(r.errors.some((e) => e.startsWith(other.id))).toBe(true);
    expect(r.errors.some((e) => e.startsWith(`${lost.id}.explanation`) && e.includes('C'))).toBe(true);
  });
});
