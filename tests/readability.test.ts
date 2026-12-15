import { describe, expect, it } from 'vitest';
import { auditText, sentenceUnits } from '../scripts/audit-readability.ts';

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
