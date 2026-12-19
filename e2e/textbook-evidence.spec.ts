import { expect, test } from '@playwright/test';
import { reportHeading, runDiagnosis, topicById } from './helpers.ts';

test('checks the graph table online and prompts for drawing the line on paper', async ({ page }) => {
  await page.goto('./');
  const title = topicById('func.graph-properties').name;
  const lesson = page.locator('li').filter({ hasText: title });
  await lesson.getByRole('button', { name: '学讲义' }).click();
  const question = page.locator('[data-question-id="q.func.graph-properties.11"]');
  await expect(question.getByText('自学练习')).toBeVisible();
  await expect(question.getByRole('img', { name: /空白坐标网格/ })).toBeVisible();
  const input = question.getByPlaceholder('第一个 y 值，第二个 y 值');
  await input.fill('1,-2');
  await question.getByRole('button', { name: '提交核对答案' }).click();
  await expect(question.getByText('这次的答案还没对上。可以对照下面的解题过程。')).toBeVisible();
  await question.getByRole('button', { name: '重新做这题' }).click();
  await input.fill('−2， １');
  await question.getByRole('button', { name: '提交核对答案' }).click();
  await expect(question.getByText('这两个 y 值核对好了。接下来，在纸上描出两点，画出过这两点的直线。')).toBeVisible();
});

test('geography fallback practice is not reported as direct confirmation', async ({ page }) => {
  const topic = topicById('geog.maps-contour-topography');
  await page.goto('./');
  await page.getByRole('button', { name: '学讲义 · 看题库详解' }).click();
  await page.getByRole('button', { name: /^地理（\d+ 讲/ }).click();
  await page.getByPlaceholder('搜知识点名称…').fill(topic.name);
  await page.locator('aside').getByRole('button', { name: new RegExp(topic.name) }).click();
  await page.getByRole('button', { name: '从这一节开始查漏洞' }).click();
  await runDiagnosis(page, 'wrong');

  await page.getByRole('button', { name: '选一节做个摸底' }).click();
  await page.locator('li').filter({ hasText: topic.name }).getByRole('button', { name: '测这一节' }).click();
  await expect(page.getByRole('status').filter({ hasText: '这道题用来练习。' })).toBeVisible();
  await runDiagnosis(page, 'correct');
  await expect(page.getByText('答对两题，待同类题确认：')).toBeVisible();
  await expect(page.getByText('本次直接复测通过：')).toHaveCount(0);

  // Previous local reports keep their contents, but old slot tags cannot support new comparisons.
  const historical = await page.evaluate(() => {
    const report = JSON.parse(localStorage.getItem('roottrace.saved_reports.v1')!)[0];
    return {
      ...report,
      dataVersion: '0.2.0-beta',
      comparison: { ...report.comparison, resolved: report.comparison.limited, limited: [] },
    };
  });
  await page.getByRole('button', { name: '选一节做个摸底' }).click();
  await page.locator('input[type=file]').setInputFiles({
    name: 'geography-older-report.json', mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(historical), 'utf8'),
  });
  await expect(reportHeading(page)).toBeVisible();
  await expect(page.getByText('这份报告仍可查看。可以用新版题目从这一节重新测起。')).toBeVisible();
  await expect(page.getByText('本次直接复测通过：')).toHaveCount(0);
});
