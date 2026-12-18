import { test, expect, type Page } from '@playwright/test';
import { quizCard, topicById, topicQuestions } from './helpers.ts';

const topic = 'frac.common-denominator';
const first = 'q.' + topic + '.1';
const exposures = (page: Page) => page.evaluate(() =>
  JSON.parse(localStorage.getItem('roottrace.question_exposure.v1') ?? '{}') as Record<string, number>,
);

test('reloading during instant review cannot turn an exposed answer into fresh evidence', async ({ page }) => {
  await page.goto('./');
  await page.locator('li').filter({ hasText: topicById(topic).name })
    .getByRole('button', { name: '测这一节' }).click();
  await quizCard(page).getByRole('button', { name: '这题不会，看答案解析' }).click();
  await expect.poll(() => exposures(page)).toEqual({ [first]: 1 });
  await page.reload();
  await page.getByRole('button', { name: '接着上次继续做' }).click();
  await expect(quizCard(page)).toHaveAttribute('data-question-id', 'q.' + topic + '.5');
});

test('a single reveal survives a reload and rotates in a fresh parallel', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: /学讲义 · 看题库详解/ }).click();
  await page.getByRole('button', { name: '直接看答案与解析' }).first().click();
  await expect.poll(() => exposures(page)).toEqual({ [first]: 1 });
  await page.reload();
  await page.locator('li').filter({ hasText: topicById(topic).name })
    .getByRole('button', { name: '测这一节' }).click();
  await expect(quizCard(page)).toHaveAttribute('data-question-id', 'q.' + topic + '.5');
});

test('expand all counts each visible answer once across topics and warns when exhausted', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: /学讲义 · 看题库详解/ }).click();
  await page.getByRole('button', { name: '直接看答案与解析' }).first().click();
  await page.getByRole('button', { name: '展开本节全部答案与解析' }).click();
  const firstIds = topicQuestions(topic).map((q) => q.id);
  await expect.poll(async () => Object.keys(await exposures(page)).sort()).toEqual(firstIds.sort());
  expect((await exposures(page))[first]).toBe(1);
  await page.locator('aside').getByRole('button', { name: /表内乘除法与有余数的除法/ }).click();
  const secondIds = topicQuestions('num.mul-table-div-remainder').map((q) => q.id);
  await expect.poll(async () => Object.keys(await exposures(page)).sort())
    .toEqual([...firstIds, ...secondIds].sort());
  await page.getByRole('button', { name: '从这一节开始查漏洞' }).click();
  await expect(page.getByText(/本机已做过或展示过/)).toBeVisible();
});
