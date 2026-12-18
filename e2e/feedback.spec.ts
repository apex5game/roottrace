import { expect, test } from '@playwright/test';

test('the feedback page opens a pre-filled GitHub issue for a question', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: /错题反馈/ }).first().click();
  await expect(page.getByRole('heading', { name: '发现题目有错？告诉我们' })).toBeVisible();

  const firstQuestionLink = page.getByRole('link', { name: '反馈这道题' }).first();
  await expect(firstQuestionLink).toBeVisible();
  const href = (await firstQuestionLink.getAttribute('href')) ?? '';
  expect(href).toContain('https://github.com/apex5game/roottrace/issues/new?title=');
  const title = new URL(href).searchParams.get('title') ?? '';
  expect(title).toMatch(/^\[错题反馈\] q\.[\w.-]+ \(v[\w.-]+\)$/);

  // The answer stays folded until asked for, and the card inside does not repeat the link.
  const firstCard = page.locator('details').first();
  await firstCard.locator('summary').click();
  await expect(firstCard.getByText(/标准答案|正确答案/).first()).toBeVisible();
  const questionId = title.split(' ')[1];
  await expect.poll(() => page.evaluate((id) =>
    JSON.parse(localStorage.getItem('roottrace.question_exposure.v1') ?? '{}')[id], questionId,
  )).toBe(1);
  await expect(firstCard.getByRole('link', { name: /这道题有错/ })).toHaveCount(0);

  // Markdown bold in prompts renders as bold, never as literal asterisks.
  expect(await page.locator('main').innerText()).not.toContain('**');

  // Lessons load a few at a time so phones are not handed a whole module at once.
  const lessonLinks = page.getByRole('link', { name: /反馈这一节/ });
  const before = await lessonLinks.count();
  await page.getByRole('button', { name: /^再显示 \d+ 节/ }).click();
  await expect(lessonLinks).toHaveCount(before + 3);
});

test('explanation cards elsewhere carry a feedback link to the question', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: /知识关系地图/ }).first().click();
  const link = page.getByRole('link', { name: /这道题有错？去反馈/ }).first();
  await expect(link).toBeVisible();
  expect(await link.getAttribute('href')).toContain('/issues/new?title=');
});
