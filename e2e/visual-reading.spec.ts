import { expect, test, type Page } from '@playwright/test';
import { quizCard, topicById } from './helpers.ts';

async function openStudyTopic(page: Page, subject: RegExp, topicId: string) {
  await page.goto('./');
  await page.getByRole('button', { name: '学讲义 · 看题库详解' }).click();
  await page.getByRole('button', { name: subject }).click();
  const topic = topicById(topicId);
  await page.getByPlaceholder('搜知识点名称…').fill(topic.name);
  await page.locator('aside').getByRole('button', { name: new RegExp(topic.name) }).click();
}

test('reads each paper strip on the actual ruler and scores lengths in cm', async ({ page }) => {
  await openStudyTopic(page, /^物理（\d+ 讲/, 'phy.length-time-relativity');

  for (const [suffix, rightTick, answer, wrong] of [
    [10, 34, '3.40', '34'],
    [11, 27, '2.7', '0.27'],
  ] as const) {
    const card = page.locator(`[data-question-id="q.phy.length-time-relativity.${suffix}"]`);
    await expect(card.getByText('自学练习')).toBeVisible();
    const figure = card.getByRole('img', { name: /每厘米分成10小格/ });
    await expect(figure).toBeVisible();
    await expect(figure).not.toHaveAttribute('aria-label', /3\.4|2\.7/);
    await expect(figure.locator('[data-ruler-tick-mm]')).toHaveCount(41);
    for (const [end, tick] of [['left', 0], ['right', rightTick]] as const) {
      const mark = await figure.locator(`[data-ruler-tick-mm="${tick}"]`).getAttribute('x1');
      await expect(figure.locator(`[data-object-endpoint="${end}"]`)).toHaveAttribute('x1', mark!);
    }
    await expect(card.getByText('刻度尺 · 单位：厘米')).toBeVisible();
    const input = card.locator('input[type=text]');
    await input.fill(wrong);
    await card.getByRole('button', { name: '提交核对答案' }).click();
    await expect(card.getByText('这次的答案还没对上。可以对照下面的解题过程。')).toBeVisible();
    await card.getByRole('button', { name: '重新做这题' }).click();
    await input.fill(answer);
    await card.getByRole('button', { name: '提交核对答案' }).click();
    await expect(card.getByText('答对了。可以看看下面的解题过程。')).toBeVisible();
  }
});

test('reads original contour diagrams and distinguishes a valley from a ridge', async ({ page }) => {
  await openStudyTopic(page, /^地理（\d+ 讲/, 'geog.maps-contour-topography');

  for (const [suffix, values, answer, wrong] of [
    [14, [180, 200, 220], '山谷', '山脊'],
    [15, [320, 290, 260], '山脊', '山谷'],
  ] as const) {
    const card = page.locator(`[data-question-id="q.geog.maps-contour-topography.${suffix}"]`);
    await expect(card.getByText('自学练习')).toBeVisible();
    const figure = card.getByRole('img', { name: /三条等高线/ });
    await expect(figure).toBeVisible();
    await expect(figure).not.toHaveAttribute('aria-label', /山谷|山脊|沟谷|向较高|向较低/);
    await expect(figure.locator('[data-contour-elevation]')).toHaveCount(3);
    for (const value of values) await expect(figure.getByText(String(value), { exact: true })).toBeVisible();
    await expect(figure.getByText('甲', { exact: true })).toBeVisible();
    const input = card.getByPlaceholder('填地形部位');
    await input.fill(wrong);
    await card.getByRole('button', { name: '提交核对答案' }).click();
    await expect(card.getByText('这次的答案还没对上。可以对照下面的解题过程。')).toBeVisible();
    await card.getByRole('button', { name: '重新做这题' }).click();
    await input.fill(answer);
    await card.getByRole('button', { name: '提交核对答案' }).click();
    await expect(card.getByText('答对了。可以看看下面的解题过程。')).toBeVisible();
  }
});

test('restarts only the outdated unfinished session from the same lesson', async ({ page }) => {
  const topicId = 'phy.length-time-relativity';
  await openStudyTopic(page, /^物理（\d+ 讲/, topicId);
  const reportsBefore = await page.evaluate(() => localStorage.getItem('roottrace.saved_reports.v1'));
  await page.getByRole('button', { name: '从这一节开始查漏洞' }).click();
  await expect(quizCard(page)).toHaveAttribute('data-question-id', `q.${topicId}.1`);
  const key = 'roottrace.active_session.v1';
  const prior = await page.evaluate((storageKey) => {
    const item = JSON.parse(localStorage.getItem(storageKey)!);
    const dataVersion = item.dataVersion;
    localStorage.setItem(storageKey, JSON.stringify({ ...item, dataVersion: '0.2.1-beta' }));
    return { sessionId: item.sessionId, dataVersion };
  }, key);
  await page.reload();
  await expect(page.getByText('题库已更新', { exact: true })).toBeVisible();
  await expect(quizCard(page)).toHaveCount(0);
  await expect(page.getByRole('button', { name: '继续做题' })).toHaveCount(0);
  await expect.poll(async () => (await page.evaluate(
    (storageKey) => JSON.parse(localStorage.getItem(storageKey)!).sessionId, key,
  ))).toBe(prior.sessionId);

  await page.getByRole('button', { name: '重新测这一节' }).click();
  await expect(quizCard(page)).toHaveAttribute('data-question-id', `q.${topicId}.1`);
  const next = await page.evaluate((storageKey) => JSON.parse(localStorage.getItem(storageKey)!), key);
  expect(next.dataVersion).toBe(prior.dataVersion);
  expect(next.sessionId).not.toBe(prior.sessionId);
  expect(next.entryTopicId).toBe(topicId);
  expect(next.answers).toEqual([]);
  expect(await page.evaluate(() => localStorage.getItem('roottrace.saved_reports.v1'))).toBe(reportsBefore);
});
