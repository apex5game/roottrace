import { expect, test } from '@playwright/test';
import { topicById } from './helpers.ts';

test('the chapter 7 proposition drafts can be answered from the parallel-lines study lesson', async ({ page }) => {
  await page.goto('./');
  const lesson = page.locator('li').filter({ hasText: topicById('geo.parallel-lines').name });
  await lesson.getByRole('button', { name: '学讲义' }).click();
  const matching = page.locator('[data-question-id="q.geo.parallel-lines.10"]');
  await expect(matching.getByText('自学练习')).toBeVisible();
  // The next unpaired item is automatically selected after picking a right-hand option.
  for (const key of [/^C\s/, /^B\s/, /^D\s/, /^A\s/]) {
    await matching.getByRole('button', { name: key }).click();
  }
  await matching.getByRole('button', { name: '提交核对答案' }).click();
  await expect(matching.getByText(/答对了/)).toBeVisible();

  const counterexample = page.locator('[data-question-id="q.geo.parallel-lines.11"]');
  await expect(counterexample.getByText('自学练习')).toBeVisible();
  await counterexample.getByRole('button', { name: /第\s*3\s*步/ }).click();
  await counterexample.getByRole('button', { name: /有一个符合题设却不符合结论的例子/ }).click();
  await counterexample.getByRole('button', { name: '提交核对答案' }).click();
  await expect(counterexample.getByText(/答对了/)).toBeVisible();
});
